import { isPreviewWindow } from './pinnedRuntime';
import { readVoiceAudio, writeVoiceAudio } from './voiceStorage';
import { apiUrl } from './apiUrl';
import { BROWSER_FALLBACK_VERSION, DEFAULT_VOICE_CONFIG, normalizeVoiceText, validateVoicePolicy, type VoiceConfig } from '../../../../packages/shared-types/src/voice';

export interface PreparedVoice { data: ArrayBuffer; provider: string; config: VoiceConfig }
/** Small local cache. Audio/config never goes into the public static service-worker cache. */
export class VoiceClient {
  config: VoiceConfig = DEFAULT_VOICE_CONFIG;
  private checkedAt = 0;
  private refreshPending?: Promise<void>;
  private pending = new Map<string, Promise<PreparedVoice | null>>();
  private cache = new Map<string, PreparedVoice>();
  private failed = new Map<string, number>();
  private bytes = 0;
  constructor() {
    if(isPreviewWindow())return;
    try { const c = JSON.parse(localStorage.getItem('math_kids_voice_config') || 'null');
      if (typeof c?.revision === 'string') this.config = { revision: c.revision, policy: validateVoicePolicy(c.policy) };
    } catch { /* Offline first launch uses the safe default. */ }
  }
  async refresh(force = false): Promise<void> {
    if(isPreviewWindow())return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    if (this.refreshPending) return this.refreshPending;
    if (!force && this.checkedAt && Date.now() - this.checkedAt < 60_000) return;
    this.checkedAt = Date.now();
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 1200);
    this.refreshPending = (async () => {
      try {
        const response = await fetch(apiUrl('/api/voice/config'), { cache: 'no-cache', signal: controller.signal,
          headers: { 'If-None-Match': '"voice-' + this.config.revision + '"' } });
        if (response.status === 304 || !response.ok) return;
        const data = await response.json();
        if (typeof data.revision !== 'string' || data.revision.length > 100) return;
        this.config = { revision: data.revision, policy: validateVoicePolicy(data.policy) };
        try { !isPreviewWindow() && localStorage.setItem('math_kids_voice_config', JSON.stringify(this.config)); } catch {}
      } catch { /* Keep last-known-good config; launch/gameplay never waits for this. */ }
      finally { clearTimeout(timer); this.refreshPending = undefined; }
    })();
    return this.refreshPending;
  }
  prepare(text: string, config = this.config, browserFallback = false): Promise<PreparedVoice | null> {
    if(isPreviewWindow())return Promise.resolve(null);
    if (!browserFallback && config?.policy?.secondary?.enabled === false) return Promise.resolve(null);
    const normalized = normalizeVoiceText(text);
    if (!normalized || normalized.length > 600) return Promise.resolve(null);
    const key = JSON.stringify([config.revision, normalized, config.policy, browserFallback ? BROWSER_FALLBACK_VERSION : null]);
    const cached = this.cache.get(key);
    if (cached) { this.cache.delete(key); this.cache.set(key, cached); return Promise.resolve(cached); }
    const inflight = this.pending.get(key); if (inflight) return inflight;
    if ((this.failed.get(key) || 0) > Date.now() || this.pending.size >= 3) return Promise.resolve(null);
    const timeoutMs = config.policy.deadlineMs || 6000;
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), timeoutMs);
    const task = (async () => {
      try {
        let storageTimer: ReturnType<typeof setTimeout>;
        const stored = await Promise.race([readVoiceAudio(key), new Promise<undefined>(resolve => { storageTimer = setTimeout(() => resolve(undefined), 250); })]).finally(() => clearTimeout(storageTimer));
        if (stored) { const entry = {...stored, config}; this.remember(key, entry); return entry; }
        if (typeof navigator !== 'undefined' && !navigator.onLine) return null;
        const response = await fetch(apiUrl('/api/voice'), { method: 'POST', cache: 'no-store', signal: controller.signal,
          headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: normalized, revision: config.revision, browserFallback }) });
        if (!response.ok) { if (response.status === 409) void this.refresh(true); throw new Error('Voice unavailable'); }
        if (!/^audio\/(wav|x-wav|mpeg)(;|$)/.test(response.headers.get('content-type') || '')) throw new Error('Invalid audio');
        const data = await response.arrayBuffer();
        if (data.byteLength > 4 * 1024 * 1024 || data.byteLength < 44) throw new Error('Invalid audio');
        const entry = { data, config, provider: response.headers.get('x-voice-provider') || 'edge' };
        this.remember(key, entry); void writeVoiceAudio(key, entry);
        return entry;
      } catch { this.failed.set(key, Date.now() + 5000); if (this.failed.size > 64) this.failed.delete(this.failed.keys().next().value!); return null; }
      finally { clearTimeout(timer); this.pending.delete(key); }
    })();
    this.pending.set(key, task); return task;
  }
  private remember(key: string, entry: PreparedVoice) {
    this.cache.set(key, entry); this.bytes += entry.data.byteLength;
    while (this.bytes > 12 * 1024 * 1024 || this.cache.size > 16) {
      const oldest = this.cache.keys().next().value!; this.bytes -= this.cache.get(oldest)!.data.byteLength; this.cache.delete(oldest);
    }
  }
  /** Only an explicitly approved, currently installed Vietnamese voice may be used. */
  browserVoice(config = this.config): SpeechSynthesisVoice | undefined {
    if (!config?.policy?.browser?.enabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    const voices = window.speechSynthesis.getVoices();
    for (const name of config.policy.browser.approvedNames) {
      const voice = voices.find(v => /^vi(?:-|$)/i.test(v.lang) && (v.name === name || v.voiceURI === name));
      if (voice) return voice;
    }
  }
}

export const voiceClient = new VoiceClient();
