import { NextRequest, NextResponse } from 'next/server';
import { voiceConfigForRevision, VoiceSettingsError } from '@/src/lib/voice-settings';
import { synthesizeVoice } from '@/src/lib/voice-worker';
import { admitVoiceRequest, voiceJson, voiceOriginAllowed } from '@/src/lib/voice-request';
import { normalizeVoiceText } from '../../../../../../packages/shared-types/src/voice';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function POST(request: NextRequest) {
  if (!voiceOriginAllowed(request, true)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  if (!admitVoiceRequest(request)) return NextResponse.json({ error: 'Voice request limit' }, { status: 429, headers: { 'Retry-After': '60' } });
  let body;
  try { body = await voiceJson(request); } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }
  if (typeof body.text !== 'string' || body.text.length > 600 || !body.text.trim() || typeof body.revision !== 'string' || body.revision.length > 100)
    return NextResponse.json({ error: 'Invalid voice text/revision' }, { status: 400 });
  try {
    const config = await voiceConfigForRevision(body.revision);
    if (body.browserFallback !== true && config.policy?.secondary?.enabled === false) {
      return NextResponse.json({ error: 'Edge TTS voice is disabled in current policy' }, { status: 404 });
    }
    const audio = await synthesizeVoice(normalizeVoiceText(body.text), config, request.signal, body.browserFallback === true ? 'browser-fallback' : undefined);
    return new NextResponse(audio.data, { headers: { 'Content-Type': audio.mime, 'Cache-Control': 'private, no-store',
      'X-Voice-Provider': audio.provider, 'X-Voice-Id': audio.voiceId, 'X-Voice-Revision': config.revision } });
  } catch (error) {
    return NextResponse.json({ error: 'Voice unavailable; use approved device voice or visual help' },
      { status: error instanceof VoiceSettingsError ? error.status : 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
