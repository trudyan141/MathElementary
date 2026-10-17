import { isPreviewWindow } from './pinnedRuntime';
import { normalizeVoiceText } from '../../../../packages/shared-types/src/voice';
import { isMobileDevice } from './mobileFullscreen';

/**
 * Browser Text-to-Speech (Web Speech API) tối ưu cho tiếng Việt trên trình duyệt & thiết bị.
 */
const STORAGE_KEY = 'tts_voice_uri';
let cachedVoice: SpeechSynthesisVoice | null = null;
let speechTimer: ReturnType<typeof setTimeout> | undefined;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let voicesLoadedPromise: Promise<SpeechSynthesisVoice[]> | null = null;

export function scoreVoice(v: SpeechSynthesisVoice, preferLocal = false): number {
  const n = (v.name || '').toLowerCase();
  let s = 0;
  if (/natural|neural/.test(n)) s += 100;       // Edge: Microsoft HoaiMy/NamMinh Online (Natural)
  if (/premium|enhanced/.test(n)) s += 60;      // iOS/macOS bản tải thêm
  if (/hoaimy|namminh/.test(n)) s += 20;
  if (/google/.test(n)) s += 40;                // Chrome / Android
  if (/linh/.test(n)) s += 30;                  // Safari iOS/macOS (Giọng Linh chuẩn của macOS)
  if (n.includes('compact')) s -= 20;
  if (preferLocal && v.localService) s += 200;  // Ưu tiên giọng local = phản hồi nhanh
  return s;
}

/**
 * Quét đồng bộ danh sách voices hiện có và gán giọng tiếng Việt tốt nhất
 */
export function pickBestVoice(voices?: SpeechSynthesisVoice[], preferLocal = false): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const list = voices || window.speechSynthesis.getVoices() || [];
  if (!list.length) return cachedVoice;

  const vi = list.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith('vi') || /vietnamese|tiếng việt|linh/i.test(v.name));
  if (!vi.length) return cachedVoice;

  let saved: string | null = null;
  try { saved = isPreviewWindow()?null:localStorage.getItem(STORAGE_KEY); } catch {}
  const savedVoice = saved ? vi.find(v => v.voiceURI === saved) : undefined;
  cachedVoice = savedVoice || [...vi].sort((a, b) => scoreVoice(b, preferLocal) - scoreVoice(a, preferLocal))[0] || null;
  return cachedVoice;
}

export function loadVoices(timeout = 2000): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return Promise.resolve([]);
  if (voicesLoadedPromise) return voicesLoadedPromise;

  voicesLoadedPromise = new Promise(resolve => {
    const synth = window.speechSynthesis;
    if (!synth) return resolve([]);
    try {
      const got = synth.getVoices();
      if (got && got.length) {
        pickBestVoice(got);
        return resolve(got);
      }
    } catch {
      return resolve([]);
    }

    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      try {
        const list = synth.getVoices() || [];
        pickBestVoice(list);
        resolve(list);
      } catch {
        resolve([]);
      }
    };

    try {
      synth.addEventListener('voiceschanged', done, { once: true });
    } catch {
      synth.onvoiceschanged = done;
    }
    setTimeout(done, timeout);
  });

  return voicesLoadedPromise;
}

export async function getViVoices(): Promise<SpeechSynthesisVoice[]> {
  const voices = await loadVoices();
  return voices.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith('vi') || /vietnamese|tiếng việt|linh/i.test(v.name));
}

export async function initVoice({ preferLocal = false } = {}): Promise<SpeechSynthesisVoice | null> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const vi = await getViVoices();
  if (!vi.length) {
    pickBestVoice(undefined, preferLocal);
    return cachedVoice;
  }

  let saved: string | null = null;
  try { saved = isPreviewWindow()?null:localStorage.getItem(STORAGE_KEY); } catch {}
  const savedVoice = saved ? vi.find(v => v.voiceURI === saved) : undefined;
  cachedVoice = savedVoice || [...vi].sort((a, b) => scoreVoice(b, preferLocal) - scoreVoice(a, preferLocal))[0] || null;
  return cachedVoice;
}

export function setVoiceByURI(uri: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices() || [];
  const found = voices.find(v => v.voiceURI === uri);
  if (found) cachedVoice = found;
  try {
    !isPreviewWindow() && localStorage.setItem(STORAGE_KEY, uri);
  } catch {}
}

export function getCurrentVoice(): SpeechSynthesisVoice | null {
  return cachedVoice || pickBestVoice();
}

export function hasViVoice(): boolean {
  if (cachedVoice) return true;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const list = window.speechSynthesis.getVoices() || [];
  return list.some(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith('vi') || /vietnamese|tiếng việt|linh/i.test(v.name));
}

let ttsUnlocked = false;

/**
 * Mở khóa TTS trong user gesture đầu tiên trên Mobile (iOS Safari / Android Chrome).
 * Kích hoạt speech engine một cách an toàn mà không làm kẹt hàng đợi của WebKit.
 */
export function unlockTTS(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    if (synth.paused) synth.resume();
    const voices = synth.getVoices();
    if (voices && voices.length) pickBestVoice(voices);

    if (!ttsUnlocked) {
      ttsUnlocked = true;
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0.01;
      u.onend = () => {
        if (synth.paused) synth.resume();
      };
      u.onerror = () => {};
      synth.speak(u);
    }
  } catch {}
}

export function stopTTS(): void {
  clearTimeout(speechTimer);
  speechTimer = undefined;
  activeUtterance = null;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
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
  if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return false;
  const synth = window.speechSynthesis;
  if (!synth) return false;

  try {
    // Luôn đảm bảo có voice tốt nhất trước khi phát
    if (!cachedVoice) {
      pickBestVoice();
    }

    // Do not let a device without Vietnamese voices silently use an unrelated voice.
    if (!cachedVoice) return false;
    clearTimeout(speechTimer);

    // Desktop Chrome: cần cancel() để đánh thức speech engine nếu đang kẹt
    // Mobile WebKit (iOS): chỉ cancel khi đang nói dở để tránh hủy nhầm câu mới trong cùng tick
    if (!isMobileDevice()) {
      synth.cancel();
    } else if (synth.speaking || synth.pending) {
      synth.cancel();
    }
    if (synth.paused) synth.resume();

    const normalized = normalizeVoiceText(text);
    if (!normalized) return false;

    const u = new SpeechSynthesisUtterance(normalized);
    u.lang = 'vi-VN';
    if (cachedVoice) {
      u.voice = cachedVoice;
      if (cachedVoice.lang) u.lang = cachedVoice.lang;
    }
    u.rate = rate;
    u.pitch = pitch;
    u.volume = Math.max(0, Math.min(1, volume));

    // Giữ tham chiếu ở module level để tránh bị V8 Garbage Collection của Chrome dọn rác
    activeUtterance = u;

    const failed = (error: unknown) => {
      if (activeUtterance !== u) return;
      clearTimeout(speechTimer);
      activeUtterance = null;
      try { synth.cancel(); } catch {}
      onError?.(error);
    };
    // Some TV engines expose the API but never emit start/end/error.
    speechTimer = setTimeout(() => failed(new Error('Browser speech did not start')), 1500);
    u.onstart = () => {
      if (activeUtterance !== u) return;
      clearTimeout(speechTimer);
      speechTimer = setTimeout(() => failed(new Error('Browser speech stalled')), Math.min(60000, Math.max(10000, normalized.length * 200)));
      // Khắc phục lỗi Chrome tự động pause ngay sau khi start
      if (synth.paused) synth.resume();
    };

    u.onend = () => {
      if (activeUtterance !== u) return;
      clearTimeout(speechTimer);
      activeUtterance = null;
      onEnd?.();
    };
    u.onerror = e => {
      // App cancellation clears activeUtterance first; engine cancellation must fall back.
      failed(e);
    };

    synth.speak(u);
    if (synth.paused) synth.resume();

    return true;
  } catch (error) {
    clearTimeout(speechTimer);
    activeUtterance = null;
    onError?.(error);
    return false;
  }
}

// Tự động lắng nghe voiceschanged để cập nhật voice ngay khi trình duyệt nạp xong
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const synth = window.speechSynthesis;
  const updateVoices = () => {
    try {
      const list = synth.getVoices();
      if (list && list.length) pickBestVoice(list);
    } catch {}
  };
  try {
    synth.addEventListener('voiceschanged', updateVoices);
  } catch {
    synth.onvoiceschanged = updateVoices;
  }
  updateVoices();
}
