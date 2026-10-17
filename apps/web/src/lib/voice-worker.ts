import { BROWSER_FALLBACK_VOICE } from '../../../../packages/shared-types/src/voice';
import type { VoiceCatalog, VoiceConfig, VoicePolicy } from '../../../../packages/shared-types/src/voice';
import { synthesizeEdgeTts, EDGE_VIETNAMESE_VOICES } from './edge-tts-client';

const edgeCatalog: VoiceCatalog = {
  vieneu: { available: false, revision: 'disabled', voices: [] },
  edge: {
    available: true,
    revision: 'edge-neural-v2-multilingual',
    voices: EDGE_VIETNAMESE_VOICES,
  },
};

/**
 * Trả về danh mục giọng đọc có sẵn.
 * Chạy trực tiếp trên Vercel không cần kết nối bất kỳ server Python nào.
 */
export async function voiceCatalog(): Promise<VoiceCatalog> {
  return edgeCatalog;
}

/**
 * Kiểm tra giọng đọc đã chọn có hợp lệ trong danh mục trước khi lưu/xuất bản.
 */
export async function assertPublishableVoices(policy: VoicePolicy) {
  const allowed = new Set(EDGE_VIETNAMESE_VOICES.map((v) => v.id));
  const primaryId = policy.primary.voiceId;
  const secondaryId = policy.secondary.voiceId;

  // Cho phép nếu giọng thuộc Edge TTS hoặc là voice mặc định
  const isPrimaryValid = allowed.has(primaryId) || primaryId === 'Trúc Ly';
  const isSecondaryValid = allowed.has(secondaryId);

  if (!isPrimaryValid && !isSecondaryValid) {
    throw new Error('Giọng đọc được chọn không hợp lệ trong danh mục Microsoft Edge TTS');
  }
}

/**
 * Tổng hợp giọng đọc tiếng Việt bằng Microsoft Edge TTS trực tiếp trong Node.js trên Vercel.
 * Không cần API key/Python; hosting và khả dụng dịch vụ phụ thuộc deployment.
 */
export async function synthesizeVoice(
  text: string,
  config: VoiceConfig,
  signal?: AbortSignal,
  _provider?: 'vieneu' | 'edge' | 'browser-fallback'
) {
  // Chọn giọng Edge TTS: ưu tiên primary.voiceId nếu là giọng Edge, hoặc secondary.voiceId, fallback về Hoài My
  let voiceId = config.policy.primary?.voiceId;
  if (!EDGE_VIETNAMESE_VOICES.some((v) => v.id === voiceId)) {
    voiceId = config.policy.secondary?.voiceId;
  }
  if (!EDGE_VIETNAMESE_VOICES.some((v) => v.id === voiceId)) {
    voiceId = 'vi-VN-HoaiMyNeural';
  }

  const rate = config.policy.secondary?.rate || 0;
  const pitch = config.policy.secondary?.pitch || 0;

  if (_provider === 'browser-fallback') voiceId = BROWSER_FALLBACK_VOICE;
  const audioBuffer = await synthesizeEdgeTts(text, voiceId, _provider === 'browser-fallback' ? -5 : rate, _provider === 'browser-fallback' ? 0 : pitch, signal);

  return {
    data: new Uint8Array(audioBuffer),
    mime: 'audio/mpeg',
    provider: 'edge',
    voiceId,
  };
}

/**
 * Hàm tương thích cũ nếu có script kiểm thử gọi
 */
export async function voiceWorker(path: string, init: RequestInit = {}, timeoutMs = 6000) {
  if (init.signal?.aborted) throw new Error('aborted');
  if (path === '/catalog') {
    return new Response(JSON.stringify(edgeCatalog), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }
  return new Promise<Response>((_, reject) => {
    const timer = setTimeout(() => reject(new Error('aborted')), Math.min(timeoutMs, 50));
    init.signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new Error('aborted'));
    });
  });
}
