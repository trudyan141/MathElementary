import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied } from '@/src/lib/admin-auth';
import { changeVoiceSettings, readVoiceSettings, VoiceSettingsError } from '@/src/lib/voice-settings';
import { assertPublishableVoices, voiceCatalog } from '@/src/lib/voice-worker';
import { voiceJson, voiceOriginAllowed } from '@/src/lib/voice-request';
import { validateVoicePolicy } from '../../../../../../../packages/shared-types/src/voice';
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  if (!voiceOriginAllowed(request)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  if (!await getAdminSession(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const [settings, catalog] = await Promise.all([readVoiceSettings(), voiceCatalog()]);
    return NextResponse.json({ ...settings, catalog }, { headers: { 'Cache-Control': 'no-store' } });
  } catch { return NextResponse.json({ error: 'Voice settings unavailable. Apply database migration first.' }, { status: 503 }); }
}
export async function POST(request: NextRequest) {
  if (!voiceOriginAllowed(request, true)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  const admin = await getAdminSession(request);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const denied=await adminDenied(admin,'settings');if(denied)return denied;
  if (admin.role !== 'admin') return NextResponse.json({ error: 'Admin role required' }, { status: 403 });
  try {
    const body = await voiceJson(request);
    if (!Number.isInteger(body.expectedDraftVersion) || typeof body.expectedRevision !== 'string') throw new VoiceSettingsError(400, 'Missing concurrency version');
    if (body.action === 'publish') {
      try { await assertPublishableVoices(validateVoicePolicy(body.policy)); }
      catch { throw new VoiceSettingsError(400, 'Giọng đọc không hợp lệ. Vui lòng chọn giọng trong danh mục Microsoft Edge TTS trước khi xuất bản.'); }
    }
    const settings = await changeVoiceSettings(admin.userId, body as Parameters<typeof changeVoiceSettings>[1]);
    return NextResponse.json(settings, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof VoiceSettingsError ? error.message : 'Cannot save voice settings' },
      { status: error instanceof VoiceSettingsError ? error.status : 400 });
  }
}
