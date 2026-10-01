import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, recordAdminAudit } from '../../../../../../lib/admin-auth';
import { pool } from '../../../../../../lib/pool';
import { validOrigin } from '../../../../../../lib/access';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
  }

  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  const blueprintId = params.id;

  try {
    const body = await request.json();
    const targetStatus = body.status;

    if (!['published', 'hidden'].includes(targetStatus)) {
      return NextResponse.json({ error: 'Status must be "published" or "hidden"' }, { status: 400 });
    }

    // Nếu muốn chuyển sang 'hidden', kiểm tra xem node này có đang là prerequisite cho node khác trên level path không
    if (targetStatus === 'hidden') {
      const prereqCheck = await pool.query(
        `SELECT p.placement_id, p.region_id, p.order_index 
         FROM game_level_placements p
         WHERE p.prerequisite_placement_id = (SELECT placement_id FROM game_level_placements WHERE blueprint_id = $1)
         LIMIT 1`,
        [blueprintId]
      );

      if (prereqCheck.rows.length > 0) {
        return NextResponse.json({
          error: 'Cannot hide: This game is currently a prerequisite for another active core level'
        }, { status: 409 });
      }
    }

    const updateRes = await pool.query(
      `UPDATE game_blueprints 
       SET lifecycle_status = $1, updated_at = now()
       WHERE blueprint_id = $2 AND lifecycle_status != 'deleted'
       RETURNING blueprint_id, lifecycle_status AS "status"`,
      [targetStatus, blueprintId]
    );

    if (updateRes.rowCount === 0) {
      return NextResponse.json({ error: 'Game not found or has been deleted' }, { status: 404 });
    }

    await recordAdminAudit(
      session.userId,
      targetStatus === 'hidden' ? 'HIDE_GAME' : 'PUBLISH_GAME',
      'game_blueprint',
      blueprintId,
      { newStatus: targetStatus }
    );

    return NextResponse.json({
      success: true,
      blueprintId,
      status: targetStatus
    });
  } catch (error) {
    console.error('[AdminGamesAPI] Toggle visibility failed:', error);
    return NextResponse.json({ error: 'Failed to update visibility' }, { status: 500 });
  }
}
