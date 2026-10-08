import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { pool } from '@/src/lib/pool';
import { listManagedMaps } from '@/src/lib/map-management';
import { readPublishedRegionMap } from '@/src/lib/published-region-map';
import { saveIslandUnlockTap } from '@/src/lib/game-store';
import {isAuthoredMapRegion} from '../../../../../../../packages/shared-types/src/region-map';
export const dynamic = 'force-dynamic';

/** Each completed tap is counted with server time, under the child profile lock. */
export async function POST(request: NextRequest) {
  if (!validOrigin(request)) return NextResponse.json({ success: false }, { status: 403 });
  try {
    const parent = await parentFor(request);
    if (!parent) return NextResponse.json({ success: false }, { status: 401 });
    const body = await request.json();
    if (!body || typeof body.childId !== 'string' || !body.childId || body.childId.length > 150 ||
        typeof body.regionId !== 'string' || body.regionId.length > 100 ||
        typeof body.tapId !== 'string' || !body.tapId || body.tapId.length > 150)
      return NextResponse.json({ success: false }, { status: 400 });
    if (!pool) return NextResponse.json({ success: false }, { status: 503 });
    const target = (await listManagedMaps(pool, 1)).find(region => region.regionId === body.regionId);
    if (!target?.available) return NextResponse.json({ success: false, reason: 'unavailable' }, { status: 409 });
    if (isAuthoredMapRegion(body.regionId)) {
      const snapshot = await readPublishedRegionMap(pool, body.regionId);
      if (!snapshot.released || !snapshot.map || snapshot.levels.filter(level => level.isBoss).length !== 1 ||
          snapshot.levels.filter(level => !level.isBoss).length < 10)
        return NextResponse.json({ success: false, reason: 'unavailable' }, { status: 409 });
    }
    const result = await saveIslandUnlockTap(parent, body.childId, body.regionId, body.tapId);
    if (!result) return NextResponse.json({ success: false }, { status: 404 });
    return NextResponse.json({ success: !result.blocked, ...result, reason: result.blocked ? 'parent-off' : undefined },
      { status: result.blocked ? 403 : 200, headers: { 'Cache-Control': 'no-store' } });
  } catch { return NextResponse.json({ success: false }, { status: 503 }); }
}
