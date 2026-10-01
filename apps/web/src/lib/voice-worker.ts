import type { VoiceCatalog, VoiceConfig, VoicePolicy } from '../../../../packages/shared-types/src/voice';

const emptyCatalog: VoiceCatalog = { vieneu: { available: false, revision: '', voices: [] }, edge: { available: false, revision: '', voices: [] } };
/** Only a deployment-controlled host is contacted; no URL supplied by a player/Admin. */
export async function voiceWorker(path: string, init: RequestInit = {}, timeoutMs = 6000) {
  const base = process.env.VOICE_WORKER_URL;
  if (!base) throw new Error('Voice worker unavailable');
  const url = new URL(base);
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && ['127.0.0.1', 'localhost', '::1', '[::1]'].includes(url.hostname)))
    throw new Error('Voice worker requires HTTPS');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const abort = () => controller.abort();
  init.signal?.addEventListener('abort', abort, { once: true });
  if (init.signal?.aborted) controller.abort();
  try {
    const headers = new Headers(init.headers);
    if (process.env.VOICE_WORKER_TOKEN) headers.set('Authorization', 'Bearer ' + process.env.VOICE_WORKER_TOKEN);
    return await fetch(new URL(path, url), { ...init, headers, signal: controller.signal, cache: 'no-store' });
  } finally { clearTimeout(timer); init.signal?.removeEventListener('abort', abort); }
}
let catalogCache: { at: number; value: VoiceCatalog } | undefined;
export async function voiceCatalog(): Promise<VoiceCatalog> {
  if (catalogCache && Date.now() - catalogCache.at < 30_000) return catalogCache.value;
  try {
    const response = await voiceWorker('/catalog', {}, 2500);
    if (!response.ok) return emptyCatalog;
    const value = await response.json() as VoiceCatalog;
    if (!value.vieneu?.voices || !value.edge?.voices) return emptyCatalog;
    catalogCache = { at: Date.now(), value }; return value;
  } catch { return emptyCatalog; }
}
export async function assertPublishableVoices(policy: VoicePolicy) {
  const catalog = await voiceCatalog();
  if (!catalog.vieneu.available || !catalog.vieneu.voices.some(v => v.id === policy.primary.voiceId)) throw new Error('Primary voice unavailable. Check worker and preview voice first.');
  if (policy.secondary.enabled && (!catalog.edge.available || !catalog.edge.voices.some(v => v.id === policy.secondary.voiceId))) throw new Error('Edge voice unavailable. Check catalog before publishing.');
}
export async function synthesizeVoice(text: string, config: VoiceConfig, signal?: AbortSignal, provider?: 'vieneu' | 'edge') {
  // A single worker response is buffered for portable MP3/WAV decoding, bounded by a total deadline.
  const response = await voiceWorker('/speech', { method: 'POST', signal, headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, policy: config.policy, provider }) }, config.policy.deadlineMs + 500);
  if (!response.ok) throw new Error('Voice synthesis unavailable');
  const mime = response.headers.get('content-type') || '';
  if (!/^audio\/(wav|x-wav|mpeg)(;|$)/.test(mime)) throw new Error('Invalid voice audio');
  const data = await response.arrayBuffer();
  if (data.byteLength < 44 || data.byteLength > 4 * 1024 * 1024) throw new Error('Invalid voice audio size');
  return { data, mime, provider: response.headers.get('x-voice-provider') || '', voiceId: response.headers.get('x-voice-id') || '' };
}
