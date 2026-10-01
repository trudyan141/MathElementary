"""Server-only Vietnamese voice adapters. No dotenv loading, raw text logging or disk audio cache.

CPU ONNX fp32 by default. One model instance, bounded synthesis/cache, Edge backup.
Run on a persistent host; never place this model in the browser or a Next request.
"""
from __future__ import annotations
import asyncio
from collections import OrderedDict
from contextlib import asynccontextmanager
import hashlib
import io
import json
import os
import secrets
import time
from urllib.parse import quote

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import Response
from pydantic import BaseModel, Field

SDK_REVISION = "vieneu-3.8.3-v3turbo-fp32"
EDGE_REVISION = "edge-tts-7.2.7"
MAX_CACHE_BYTES = 32 * 1024 * 1024


class SpeechRequest(BaseModel):
    text: str = Field(min_length=1, max_length=600)
    policy: dict
    provider: str | None = None


class VoiceEngine:
    def __init__(self):
        self.model = None
        self.presets = []
        self.edge_voices = []
        self.cache = OrderedDict()
        self.cache_bytes = 0
        self.inflight = {}
        self.breakers = {}
        self.primary_lock = asyncio.Semaphore(1)
        self.edge_lock = asyncio.Semaphore(2)
        self.admitted = 0
        self.actual_revision = SDK_REVISION
        self.last_used = {}

    def load(self):
        from vieneu import Vieneu
        # Optional pre-downloaded immutable model snapshot. No latest-model fetch on requests.
        model_dir = os.environ.get("VIENEU_ONNX_DIR")
        kwargs = {"backend": "onnx", "precision": "fp32"}
        if model_dir:
            kwargs["onnx_dir"] = model_dir
        self.model = Vieneu(**kwargs)
        self.presets = [{"id": name, "name": name, "locale": "vi-VN"}
                        for name, _voice_id in self.model.list_preset_voices()]
        self.actual_revision = SDK_REVISION + ":" + os.environ.get("VOICE_MODEL_REVISION", "unpinned")
        # Warm a supported preset; first child never pays for ONNX initialization.
        if self.presets:
            self.model.infer("Xin chào bạn nhỏ.", voice=self.presets[0]["id"])

    async def refresh_edge(self):
        import edge_tts
        try:
            voices = await asyncio.wait_for(edge_tts.list_voices(), 8)
            self.edge_voices = [{"id": v["ShortName"], "name": v["FriendlyName"],
                                 "locale": v["Locale"], "gender": v.get("Gender", "")}
                                for v in voices if v["Locale"] == "vi-VN"]
        except Exception:
            pass  # Preserve the last known catalog; never print endpoint credentials/text.

    def catalog(self):
        return {"vieneu": {"available": self.model is not None and bool(self.presets),
                            "revision": self.actual_revision, "voices": self.presets},
                "edge": {"available": bool(self.edge_voices), "revision": EDGE_REVISION,
                         "voices": self.edge_voices}}

    def validate(self, policy):
        primary, edge = policy.get("primary", {}), policy.get("secondary", {})
        total, budget = policy.get("deadlineMs"), policy.get("primaryBudgetMs")
        if not isinstance(total, (int, float)) or not 1200 <= total <= 8000 or not isinstance(budget, (int, float)) or not 400 <= budget <= total - 400:
            raise HTTPException(400, "Invalid deadline")
        if not isinstance(primary.get("voiceId"), str) or not isinstance(edge.get("voiceId"), str):
            raise HTTPException(400, "Invalid voice")
        if not -30 <= edge.get("rate", 0) <= 20 or not -10 <= edge.get("pitch", 0) <= 10:
            raise HTTPException(400, "Invalid speech settings")

    def key(self, provider, text, policy):
        settings = policy["primary" if provider == "vieneu" else "secondary"]
        revision = self.actual_revision if provider == "vieneu" else EDGE_REVISION
        return hashlib.sha256(json.dumps([provider, revision, text, settings], ensure_ascii=False, sort_keys=True).encode()).hexdigest()

    def remember(self, key, value):
        data, _mime, _provider, _voice = value
        if len(data) > 4 * 1024 * 1024:
            return
        if key in self.cache:
            self.cache_bytes -= len(self.cache.pop(key)[0])
        self.cache[key] = value
        self.cache_bytes += len(data)
        while self.cache_bytes > MAX_CACHE_BYTES or len(self.cache) > 128:
            _, old = self.cache.popitem(last=False)
            self.cache_bytes -= len(old[0])

    def wav(self, text, voice):
        import soundfile as sf
        import numpy as np
        audio = self.model.infer(text, voice=voice)
        stream = io.BytesIO()
        sf.write(stream, np.asarray(audio), 48000, format="WAV", subtype="PCM_16")
        return stream.getvalue()

    async def generate(self, provider, text, policy, key):
        try:
            voice = policy["primary" if provider == "vieneu" else "secondary"]["voiceId"]
            if provider == "vieneu":
                if self.model is None or voice not in {v["id"] for v in self.presets}:
                    raise RuntimeError("Primary unavailable")
                async with self.primary_lock:
                    # Shield prevents a timed-out caller releasing the model lock while its
                    # underlying inference thread is still running. The shared task owns it.
                    data = await asyncio.to_thread(self.wav, text, voice)
                mime = "audio/wav"
            else:
                import edge_tts
                if voice not in {v["id"] for v in self.edge_voices}:
                    raise RuntimeError("Edge voice unavailable")
                async with self.edge_lock:
                    opts = policy["secondary"]
                    chunks = []
                    length = 0
                    communicate = edge_tts.Communicate(text, voice, rate=f'{opts.get("rate", 0):+g}%', pitch=f'{opts.get("pitch", 0):+g}Hz')
                    async with asyncio.timeout(8):
                        async for chunk in communicate.stream():
                            if chunk["type"] == "audio":
                                length += len(chunk["data"])
                                if length > 4 * 1024 * 1024: raise RuntimeError("Audio too large")
                                chunks.append(chunk["data"])
                    data, mime = b"".join(chunks), "audio/mpeg"
            if len(data) < 44: raise RuntimeError("Empty audio")
            value = data, mime, provider, voice
            self.remember(key, value)
            self.breakers.pop(provider, None)
            return value
        except Exception:
            count, _until = self.breakers.get(provider, (0, 0))
            self.breakers[provider] = (count + 1, time.monotonic() + 20 if count >= 2 else 0)
            raise RuntimeError("Provider unavailable") from None
        finally:
            self.inflight.pop(key, None)

    async def attempt(self, provider, text, policy, timeout):
        key = self.key(provider, text, policy)
        if key in self.cache:
            self.cache.move_to_end(key)
            return self.cache[key]
        if self.breakers.get(provider, (0, 0))[1] > time.monotonic():
            raise RuntimeError("Circuit open")
        task = self.inflight.get(key)
        if task is None:
            if len(self.inflight) >= 6: raise RuntimeError("Queue full")
            task = asyncio.create_task(self.generate(provider, text, policy, key))
            self.inflight[key] = task
            task.add_done_callback(lambda t: t.exception() if not t.cancelled() else None)
        return await asyncio.wait_for(asyncio.shield(task), max(.01, timeout))

    async def speech(self, request):
        self.validate(request.policy)
        if request.provider not in (None, "vieneu", "edge"):
            raise HTTPException(400, "Invalid provider")
        if self.admitted >= 12: raise HTTPException(429, "Queue full")
        self.admitted += 1
        started = time.monotonic()
        total = request.policy["deadlineMs"] / 1000
        providers = [request.provider] if request.provider else ["vieneu", "edge"]
        try:
            for provider in providers:
                if provider == "edge" and not request.provider and not request.policy["secondary"].get("enabled", True): continue
                remaining = total - (time.monotonic() - started)
                if remaining <= 0: break
                budget = remaining if request.provider or provider == "edge" else min(remaining, request.policy["primaryBudgetMs"] / 1000)
                try: return await self.attempt(provider, request.text, request.policy, budget)
                except (RuntimeError, asyncio.TimeoutError): continue
            raise HTTPException(503, "Voice unavailable")
        finally:
            self.admitted -= 1


engine = VoiceEngine()


@asynccontextmanager
async def lifespan(_app):
    async def startup():
        # Catalog/Edge may serve while the much larger primary initializes.
        await engine.refresh_edge()
        if os.environ.get("VOICE_ENABLE_VIENEU", "1") == "1":
            try: await asyncio.to_thread(engine.load)
            except Exception: pass
    async def refresh():
        while True:
            await asyncio.sleep(300)
            await engine.refresh_edge()
    boot, poll = asyncio.create_task(startup()), asyncio.create_task(refresh())
    yield
    boot.cancel(); poll.cancel()


app = FastAPI(lifespan=lifespan)


@app.middleware("http")
async def authenticate(request: Request, call_next):
    token = os.environ.get("VOICE_WORKER_TOKEN", "")
    # Token is required on every non-loopback request, including catalog/health.
    host = request.client.host if request.client else ""
    if token:
        if not secrets.compare_digest(request.headers.get("authorization", ""), "Bearer " + token):
            return Response(status_code=401)
    elif host not in ("127.0.0.1", "::1"):
        return Response(status_code=401)
    if int(request.headers.get("content-length", "0") or "0") > 8192:
        return Response(status_code=413)
    return await call_next(request)


@app.get("/catalog")
async def catalog():
    return engine.catalog()


@app.post("/speech")
async def speech(request: SpeechRequest):
    data, mime, provider, voice = await engine.speech(request)
    return Response(data, media_type=mime, headers={"X-Voice-Provider": provider,
                    "X-Voice-Id": quote(voice), "Cache-Control": "private, no-store"})


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000, access_log=False)
