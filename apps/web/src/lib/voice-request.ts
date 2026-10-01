import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { configuredOrigins } from './origin-policy';

export function voiceOriginAllowed(request: NextRequest, write = false) {
  const origin = request.headers.get('origin');
  if (!origin) return !write;
  return origin === new URL(request.url).origin || configuredOrigins().includes(origin);
}
// Per-instance gate; worker additionally bounds queue/concurrency globally.
const callers = new Map<string, { at: number; count: number }>();
export function admitVoiceRequest(request: NextRequest) {
  const key = createHash('sha256').update(request.headers.get('x-forwarded-for')?.split(',')[0] || 'local').digest('hex');
  const now = Date.now();
  for (const [id, entry] of callers) if (now - entry.at > 60_000) callers.delete(id);
  let entry = callers.get(key);
  if (!entry) { if (callers.size >= 2000) return false; entry = { at: now, count: 0 }; callers.set(key, entry); }
  return ++entry.count <= 90;
}
export async function voiceJson(request: NextRequest): Promise<Record<string, any>> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Missing body');
  const chunks: Uint8Array[] = []; let size = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    size += value.length; if (size > 8192) { await reader.cancel(); throw new Error('Request too large'); }
    chunks.push(value);
  }
  const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Invalid body');
  return body;
}
