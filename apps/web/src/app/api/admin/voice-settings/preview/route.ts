import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied } from '@/src/lib/admin-auth';
import { synthesizeVoice } from '@/src/lib/voice-worker';
import { voiceJson, voiceOriginAllowed } from '@/src/lib/voice-request';
import { normalizeVoiceText, validateVoicePolicy } from '../../../../../../../../packages/shared-types/src/voice';
export const dynamic = 'force-dynamic';
export async function POST(request: NextRequest) {
  if (!voiceOriginAllowed(request, true)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  const admin=await getAdminSession(request);
  if(!admin)return NextResponse.json({error:'Unauthorized'},{status:401});
  const denied=await adminDenied(admin,'settings');if(denied)return denied;
  try {
    const body = await voiceJson(request);
    if (typeof body.text !== 'string' || !body.text.trim() || body.text.length > 600 || !['vieneu', 'edge'].includes(body.provider)) throw new Error('Invalid preview');
    const policy = validateVoicePolicy(body.policy);
    const audio = await synthesizeVoice(normalizeVoiceText(body.text), { revision: 'preview', policy }, request.signal, body.provider);
    return new NextResponse(audio.data, { headers: { 'Content-Type': audio.mime, 'Cache-Control': 'private, no-store',
      'X-Voice-Provider': audio.provider, 'X-Voice-Id': audio.voiceId } });
  } catch (error) {
    console.error('[Preview Voice Error]:', error);
    return NextResponse.json({
      error: 'Preview unavailable. Check worker and selected voice.',
      details: error instanceof Error ? error.message : String(error),
    }, { status: 503 });
  }
}
