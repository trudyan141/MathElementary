import { NextRequest, NextResponse } from 'next/server';
import { publishedVoiceConfig } from '@/src/lib/voice-settings';
import { voiceOriginAllowed } from '@/src/lib/voice-request';
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  if (!voiceOriginAllowed(request)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  // Config read failure never prevents the child entering the game.
  let config;
  try { config = await publishedVoiceConfig(); } catch { return NextResponse.json({ error: 'Configuration temporarily unavailable' }, { status: 503 }); }
  const etag = '"voice-' + config.revision + '"';
  const headers = { ETag: etag, 'Cache-Control': 'private, no-cache' };
  if (request.headers.get('if-none-match') === etag) return new NextResponse(null, { status: 304, headers });
  return NextResponse.json(config, { headers });
}
