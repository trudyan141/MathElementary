import { normalizeVoiceText } from '../../../../packages/shared-types/src/voice';

/**
 * Browser Text-to-Speech (Web Speech API) tối ưu cho tiếng Việt trên trình duyệt & thiết bị.
 */
const STORAGE_KEY = 'tts_voice_uri';
let cachedVoice: SpeechSynthesisVoice | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let voicesLoadedPromise: Promise<SpeechSynthesisVoice[]> | null = null;

export function loadVoices(timeout = 2000): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return Promise.resolve([]);
  if (voicesLoadedPromise) return voicesLoadedPromise;

  voicesLoadedPromise = new Promise(resolve => {
    const synth = window.speechSynthesis;
    if (!synth) return resolve([]);
    try {
      const got = synth.getVoices();
      if (got && got.length) return resolve(got);
    } catch {
      return resolve([]);
    }

    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      try {
        resolve(synth.getVoices() || []);
      } catch {
        resolve([]);
      }
    };

    try {
      synth.addEventListener('voiceschanged', done, { once: true });
    } catch {
      // Fallback cho môi trường không hỗ trợ addEventListener trên speechSynthesis
      synth.onvoiceschanged = done;
    }
    setTimeout(done, timeout);
  });

  return voicesLoadedPromise;
}

export function scoreVoice(v: SpeechSynthesisVoice, preferLocal = false): number {
  const n = (v.name || '').toLowerCase();
  let s = 0;
  if (/natural|neural/.test(n)) s += 100;       // Edge: Microsoft HoaiMy/NamMinh Online (Natural)
  if (/premium|enhanced/.test(n)) s += 60;      // iOS/macOS bản tải thêm
  if (/hoaimy|namminh/.test(n)) s += 20;
  if (/google/.test(n)) s += 40;                // Chrome / Android
  if (/linh/.test(n)) s += 30;                  // Safari iOS/macOS
  if (n.includes('compact')) s -= 20;
  if (preferLocal && v.localService) s += 200;  // Ưu tiên giọng local = phản hồi nhanh
  return s;
}

export async function getViVoices(): Promise<SpeechSynthesisVoice[]> {
  const voices = await loadVoices();
  return voices.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith('vi'));
}

export async function initVoice({ preferLocal = false } = {}): Promise<SpeechSynthesisVoice | null> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const vi = await getViVoices();
  if (!vi.length) {
    cachedVoice = null;
    return null;
  }

  // Người chơi đã tự chọn giọng trước đó thì ưu tiên
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {}

  const savedVoice = saved ? vi.find(v => v.voiceURI === saved) : undefined;
  cachedVoice = savedVoice || [...vi].sort((a, b) => scoreVoice(b, preferLocal) - scoreVoice(a, preferLocal))[0];
  return cachedVoice;
}

export function setVoiceByURI(uri: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices() || [];
  const found = voices.find(v => v.voiceURI === uri);
  if (found) cachedVoice = found;
  try {
    localStorage.setItem(STORAGE_KEY, uri);
  } catch {}
}

export function getCurrentVoice(): SpeechSynthesisVoice | null {
  return cachedVoice;
}

/**
 * iOS/Safari/Chrome cần gọi trong sự kiện user click/touch đầu tiên để mở khóa TTS.
 */
export function unlockTTS(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.resume();
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    window.speechSynthesis.speak(u);
  } catch {}
}

export function stopTTS(): void {
  activeUtterance = null;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {}
}

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  volume?: number;
  onEnd?: () => void;
  onError?: (error: unknown) => void;
}

export function speak(text: string, { rate = 0.95, pitch = 1, volume = 1, onEnd, onError }: SpeakOptions = {}): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const synth = window.speechSynthesis;
  if (!synth) return false;

  try {
    synth.cancel(); // Click mới hoặc câu mới thì ngắt câu cũ ngay
    if (synth.paused) synth.resume();

    const normalized = normalizeVoiceText(text);
    if (!normalized) return false;

    const u = new SpeechSynthesisUtterance(normalized);
    u.lang = 'vi-VN'; // Bắt buộc kể cả khi đã gán voice
    if (cachedVoice) u.voice = cachedVoice;
    u.rate = rate;
    u.pitch = pitch;
    u.volume = Math.max(0, Math.min(1, volume));

    // Giữ tham chiếu ở module level để tránh bị Garbage Collector của Chrome dọn rác giữa chừng
    activeUtterance = u;

    u.onend = () => {
      if (activeUtterance === u) activeUtterance = null;
      onEnd?.();
    };

    // Giọng online bị lỗi (mất mạng) thì rơi về giọng local
    u.onerror = async e => {
      if (activeUtterance === u) activeUtterance = null;
      if (e.error === 'canceled' || e.error === 'interrupted') return;
      onError?.(e);

      try {
        const vi = await getViVoices();
        const local = vi.find(v => v.localService);
        if (local && local !== cachedVoice) {
          cachedVoice = local;
          speak(text, { rate, pitch, volume, onEnd, onError });
        }
      } catch {}
    };

    synth.speak(u);
    return true;
  } catch (error) {
    activeUtterance = null;
    onError?.(error);
    return false;
  }
}
