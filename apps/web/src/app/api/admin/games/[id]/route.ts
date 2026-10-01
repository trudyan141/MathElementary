import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, recordAdminAudit } from '../../../../../lib/admin-auth';
import { pool } from '../../../../../lib/pool';
import { validOrigin } from '../../../../../lib/access';

export const dynamic = 'force-dynamic';
export async function GET(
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
    const blueprintRes = await pool.query(
      `SELECT 
        b.blueprint_id AS "blueprintId",
        b.region_id AS "regionId",
        r.name_vi AS "regionNameVi",
        b.mechanic_type AS "mechanicType",
        b.lifecycle_status AS "status",
        b.active_version_id AS "activeVersionId",
        b.source_type AS "sourceType",
        b.created_at AS "createdAt",
        b.updated_at AS "updatedAt"
       FROM game_blueprints b
       LEFT JOIN game_region_catalogs r ON b.region_id = r.region_id
       WHERE b.blueprint_id = $1`,
      [blueprintId]
    );

    if (blueprintRes.rows.length === 0) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    const versionsRes = await pool.query(
      `SELECT 
        version_id AS "versionId",
        version_number AS "versionNumber",
        cognitive_level AS "cognitiveLevel",
        cognitive_label_vi AS "cognitiveLabelVi",
        symbol AS "symbol",
        target_skill_id AS "targetSkillId",
        topic AS "topic",
        topic_number AS "topicNumber",
        name_vi AS "nameVi",
        question_prompt_vi AS "questionPromptVi",
        gameplay_payload AS "gameplayData",
        deterministic_validation AS "deterministicValidation",
        star_thresholds AS "starThresholds",
        created_at AS "createdAt"
       FROM game_blueprint_versions
       WHERE blueprint_id = $1
       ORDER BY version_number DESC`,
      [blueprintId]
    );

    return NextResponse.json({
      blueprint: blueprintRes.rows[0],
      versions: versionsRes.rows
    });
  } catch (error) {
    console.error('[AdminGamesAPI] Get game detail failed:', error);
    return NextResponse.json({ error: 'Failed to fetch game details' }, { status: 500 });
  }
}

export async function DELETE(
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
    // 1. Kiểm tra xem game có đang là prerequisite trên level path không
    const prereqCheck = await pool.query(
      `SELECT p.placement_id, p.region_id, p.order_index 
       FROM game_level_placements p
       WHERE p.prerequisite_placement_id = (SELECT placement_id FROM game_level_placements WHERE blueprint_id = $1)
       LIMIT 1`,
      [blueprintId]
    );

    if (prereqCheck.rows.length > 0) {
      return NextResponse.json({
        error: 'Cannot delete: This game is currently a prerequisite for another core level'
      }, { status: 409 });
    }

    // 2. Thực hiện soft-delete (Không bao giờ hard-delete để bảo vệ bảng game_attempts)
    const updateRes = await pool.query(
      `UPDATE game_blueprints 
       SET lifecycle_status = 'deleted', updated_at = now()
       WHERE blueprint_id = $1 AND lifecycle_status != 'deleted'
       RETURNING blueprint_id`,
      [blueprintId]
    );

    if (updateRes.rowCount === 0) {
      return NextResponse.json({ error: 'Game not found or already deleted' }, { status: 404 });
    }

    // Xóa placement khỏi path nếu có
    await pool.query('DELETE FROM game_level_placements WHERE blueprint_id = $1', [blueprintId]);

    await recordAdminAudit(
      session.userId,
      'SOFT_DELETE_GAME',
      'game_blueprint',
      blueprintId,
      { status: 'deleted' }
    );

    return NextResponse.json({ success: true, blueprintId });
  } catch (error) {
    console.error('[AdminGamesAPI] Soft delete failed:', error);
    return NextResponse.json({ error: 'Failed to delete game' }, { status: 500 });
  }
}
