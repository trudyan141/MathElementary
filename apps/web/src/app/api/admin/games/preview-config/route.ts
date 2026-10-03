import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/src/lib/admin-auth';
import { validOrigin } from '@/src/lib/access';
import { configuredOrigins } from '@/src/lib/origin-policy';
import { CONTENT_RUNTIME_REVISION } from '../../../../../../../../packages/shared-types/src/content-runtime';

export const dynamic = 'force-dynamic';

/** Read-only bootstrap for the same-origin Admin form's memory-only Phaser preview. */
export async function GET(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
  }

  const gameOrigin = configuredOrigins()[0];
  if (!gameOrigin || !/^https?:\/\//.test(gameOrigin)) {
    return NextResponse.json({ error: 'GAME_ORIGIN is not configured' }, { status: 503 });
  }

  return NextResponse.json(
    { sessionId: randomUUID(), gameOrigin, runtimeRevision: CONTENT_RUNTIME_REVISION },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
