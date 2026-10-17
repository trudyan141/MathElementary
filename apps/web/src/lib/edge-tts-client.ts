import { BROWSER_FALLBACK_VOICE } from '../../../../packages/shared-types/src/voice';
import WebSocket from 'ws';
import { generateSecMsGec } from './edge-tts/gec';
import { randomUUID, createHash } from 'node:crypto';

process.env.WS_NO_BUFFER_UTIL = '1';
process.env.WS_NO_UTF_8_VALIDATE = '1';

// Đảm bảo tương thích hoàn hảo khi Webpack Next.js bundle package ws
// Webpack có thể shim require('bufferutil') thành object rỗng {}, khiến ws/lib/buffer-util gọi bu.mask() bị TypeError.
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const bu = require('bufferutil');
  if (bu && typeof bu === 'object') {
    bu.mask = (source: Buffer, mask: Buffer, output: Buffer, offset: number, length: number) => {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    };
    bu.unmask = (buffer: Buffer, mask: Buffer) => {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    };
  }
} catch {
  // Môi trường Node tiêu chuẩn (không có Webpack shim) sẽ throw Cannot find module, an toàn bỏ qua
}

const TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';

export interface EdgeVoiceInfo {
  id: string;
  name: string;
  locale: string;
  gender: 'Female' | 'Male';
}

export const EDGE_VIETNAMESE_VOICES: EdgeVoiceInfo[] = [
  { id: BROWSER_FALLBACK_VOICE, name: 'Ava (Nữ - Natural đa ngôn ngữ)', locale: 'en-US', gender: 'Female' },
  { id: 'vi-VN-HoaiMyNeural', name: 'Hoài My (Nữ - Truyền cảm)', locale: 'vi-VN', gender: 'Female' },
  { id: 'vi-VN-NamMinhNeural', name: 'Nam Minh (Nam - Ấm áp)', locale: 'vi-VN', gender: 'Male' },
];

// Bộ nhớ đệm LRU in-memory trên Vercel để các câu quen thuộc đọc trong 0ms
const voiceCache = new Map<string, Buffer>();
const MAX_CACHE_ITEMS = 250;

function getCacheKey(text: string, voice: string, rate: number, pitch: number): string {
  return createHash('sha256').update(JSON.stringify([text.trim(), voice, rate, pitch])).digest('hex');
}

/**
 * Tổng hợp giọng đọc tiếng Việt bằng Microsoft Edge TTS trực tiếp trong Node.js
 * Giao thức tương thích rany2/edge-tts; không cần Python/API key. Hosting không mặc nhiên miễn phí.
 */
export async function synthesizeEdgeTts(
  text: string,
  voice: string = 'vi-VN-HoaiMyNeural',
  rate: number = 0,
  pitch: number = 0,
  signal?: AbortSignal
): Promise<Buffer> {
  const cleanText = text.trim();
  if (!cleanText) {
    throw new Error('Văn bản đọc không được để trống');
  }

  const cacheKey = getCacheKey(cleanText, voice, rate, pitch);
  const cached = voiceCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const connectionId = randomUUID().replace(/-/g, '');
  const requestId = randomUUID().replace(/-/g, '');
  const secMsGec = generateSecMsGec();

  const url = `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=2-143.0.3650.75&ConnectionId=${connectionId}`;

  const rateStr = rate >= 0 ? `+${rate}%` : `${rate}%`;
  const pitchStr = pitch >= 0 ? `+${pitch}Hz` : `${pitch}Hz`;

  return new Promise<Buffer>((resolve, reject) => {
    let ws: WebSocket | null = null;
    const audioChunks: Buffer[] = [];
    let completed = false;
    let audioBytes = 0;
    const onAbort = () => { cleanup(); reject(new Error('Yêu cầu đọc giọng đã bị hủy')); };

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error('Microsoft Edge TTS phản hồi quá lâu (quá 8s)'));
    }, 8000);

    const cleanup = () => {
      clearTimeout(timeout);
      signal?.removeEventListener('abort', onAbort);
      if (ws) {
        try {
          ws.removeAllListeners();
          ws.on('error', () => {});
          if (ws.readyState === WebSocket.CONNECTING) ws.terminate();
          else ws.close();
        } catch {
          // Ignore
        }
        ws = null;
      }
    };

    if (signal?.aborted) {
      cleanup();
      return reject(new Error('Yêu cầu đọc giọng đã bị hủy'));
    }

    signal?.addEventListener('abort', onAbort, { once: true });

    try {
      ws = new WebSocket(url, {
        headers: {
          'Pragma': 'no-cache',
          'Cache-Control': 'no-cache',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
          'Origin': 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
          'Accept-Encoding': 'gzip, deflate, br, zstd',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cookie': `muid=${randomUUID().replace(/-/g, '').toUpperCase()};`,
        },
      });
    } catch (err) {
      cleanup();
      return reject(err);
    }

    ws.on('open', () => {
      if (!ws) return;

      const dateStr = new Date().toUTCString().replace('GMT', 'GMT+0000 (Coordinated Universal Time)');
      const configMsg = `X-Timestamp:${dateStr}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
        JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'false' },
                outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
              },
            },
          },
        });
      ws.send(configMsg);

      // Escape XML characters trong text
      const escapedText = cleanText
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

      const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='vi-VN'><voice name='${voice}'><prosody pitch='${pitchStr}' rate='${rateStr}' volume='+0%'>${escapedText}</prosody></voice></speak>`;
      const ssmlMsg = `X-RequestId:${requestId}\r\nX-Timestamp:${dateStr}Z\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n${ssml}`;
      ws.send(ssmlMsg);
    });

    ws.on('message', (data: WebSocket.RawData, isBinary: boolean) => {
      if (isBinary) {
        const buffer = Buffer.isBuffer(data) ? data : Buffer.from(data as ArrayBuffer);
        if (buffer.length > 2) {
          const headerLen = buffer.readUInt16BE(0);
          if (buffer.length > 2 + headerLen) {
            const headerStr = buffer.subarray(2, 2 + headerLen).toString('utf-8');
            if (headerStr.includes('Path:audio')) {
              const audioData = buffer.subarray(2 + headerLen);
              audioBytes += audioData.length;
              if (audioBytes > 4 * 1024 * 1024) { cleanup(); reject(new Error('Edge TTS audio exceeds limit')); return; }
              audioChunks.push(audioData);
            }
          }
        }
      } else {
        const msgStr = data.toString();
        if (msgStr.includes('Path:turn.end')) {
          completed = true;
          cleanup();
          const finalAudio = Buffer.concat(audioChunks);
          if (finalAudio.length < 44) {
            return reject(new Error('Âm thanh nhận về từ Edge TTS rỗng'));
          }

          // Lưu cache
          if (voiceCache.size >= MAX_CACHE_ITEMS) {
            const oldestKey = voiceCache.keys().next().value;
            if (oldestKey) voiceCache.delete(oldestKey);
          }
          voiceCache.set(cacheKey, finalAudio);

          resolve(finalAudio);
        }
      }
    });

    ws.on('error', (err) => {
      cleanup();
      reject(err);
    });

    ws.on('close', () => {
      if (!completed) {
        cleanup();
        reject(new Error('Kết nối Edge TTS bị đóng trước khi hoàn tất'));
      }
    });
  });
}
