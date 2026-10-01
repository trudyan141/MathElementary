import { readPage, pageResult, type Page } from '@/src/lib/admin-pagination';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, recordAdminAudit } from '../../../../lib/admin-auth';
import { pool } from '../../../../lib/pool';
import { validOrigin } from '../../../../lib/access';

export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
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

  const { searchParams } = new URL(request.url);
  const regionId = searchParams.get('regionId');
  const status = searchParams.get('status');
  const mechanic = searchParams.get('mechanic');

  let page: Page;
  try { page = readPage(request.nextUrl.searchParams); }
  catch { return NextResponse.json({ error: 'Invalid pagination' }, { status: 400 }); }

  try {
    const summary = searchParams.get('summary') === '1';
    let query = `
      SELECT 
        b.blueprint_id AS "blueprintId",
        b.region_id AS "regionId",
        r.name_vi AS "regionNameVi",
        b.mechanic_type AS "mechanicType",
        b.lifecycle_status AS "status",
        b.source_type AS "sourceType",
        b.active_version_id AS "activeVersionId",
        b.updated_at AS "updatedAt", b.updated_at::text AS "__cursorAt",
        v.version_number AS "versionNumber",
        v.name_vi AS "nameVi",
        v.cognitive_level AS "cognitiveLevel",
        v.cognitive_label_vi AS "cognitiveLabelVi",
        v.symbol AS "symbol",
        v.topic AS "topic",
        v.topic_number AS "topicNumber",
        v.target_skill_id AS "targetSkillId",
        v.question_prompt_vi AS "questionPromptVi",
        ${summary ? '' : 'v.gameplay_payload AS "gameplayData", v.deterministic_validation AS "deterministicValidation",'}
        p.order_index AS "pathOrder",
        p.is_boss AS "isBoss"
      FROM game_blueprints b
      LEFT JOIN game_region_catalogs r ON b.region_id = r.region_id
      LEFT JOIN game_blueprint_versions v ON b.active_version_id = v.version_id
      LEFT JOIN LATERAL (SELECT order_index, is_boss FROM game_level_placements
        WHERE blueprint_id = b.blueprint_id ORDER BY order_index, placement_id LIMIT 1) p ON true
      WHERE 1=1
    `;

    const values: any[] = [];
    let idx = 1;

    if (regionId) {
      query += ` AND b.region_id = $${idx++}`;
      values.push(regionId);
    }
    if (status) {
      query += ` AND b.lifecycle_status = $${idx++}`;
      values.push(status);
    } else {
      // Mặc định không trả về game đã xóa mềm
      query += ` AND b.lifecycle_status != 'deleted'`;
    }
    if (mechanic) {
      query += ` AND b.mechanic_type = $${idx++}`;
      values.push(mechanic);
    }

    if (page.cursor) {
      const start = values.length + 1;
      query += ` AND (COALESCE(p.order_index,999) > $${start} OR (COALESCE(p.order_index,999) = $${start}
        AND (b.updated_at,b.blueprint_id) < ($${start+1}::timestamptz,$${start+2})))`;
      values.push(page.cursor.rank ?? 999, page.cursor.at, page.cursor.id);
    }
    query += ` ORDER BY COALESCE(p.order_index,999), b.updated_at DESC, b.blueprint_id DESC LIMIT $${values.length+1}`;
    values.push(page.enabled ? page.limit + 1 : 100);
    const res = await pool.query(query, values);
    const result = pageResult(res.rows, page, row => ({ at: row.__cursorAt, id: row.blueprintId, rank: row.pathOrder ?? 999 }));
    return NextResponse.json({ games: result.rows, pagination: result.pagination });
  } catch (error) {
    console.error('[AdminGamesAPI] Error fetching games:', error);
    return NextResponse.json({ error: 'Failed to fetch games' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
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

  try {
    const body = await request.json();
    const {
      regionId,
      mechanicType,
      nameVi,
      cognitiveLevel,
      topic,
      topicNumber,
      targetSkillId,
      questionPromptVi,
      gameplayData,
      deterministicValidation,
      starThresholds,
      publishImmediately
    } = body;

    if (!regionId || !mechanicType || !nameVi || !gameplayData) {
      return NextResponse.json({ error: 'Missing required game fields' }, { status: 400 });
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const blueprintId = `gm_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const versionId = `${blueprintId}_v1`;
      const status = publishImmediately ? 'published' : 'draft';

      const cognitiveLabels: Record<number, string> = {
        1: 'Nhận Biết Nhanh Nhạy',
        2: 'Tính Toán Vững Vàng',
        3: 'Thử Thách Thông Minh'
      };
      const cognitiveSymbols: Record<number, string> = {
        1: 'leaf',
        2: 'branch',
        3: 'star'
      };

      const levelNum = Number(cognitiveLevel) || 1;
      const cognitiveLabelVi = cognitiveLabels[levelNum] || 'Nhận Biết Nhanh Nhạy';
      const symbol = cognitiveSymbols[levelNum] || 'leaf';

      // 1. Tạo Blueprint
      await client.query(
        `INSERT INTO game_blueprints (blueprint_id, region_id, mechanic_type, lifecycle_status, active_version_id, source_type)
         VALUES ($1, $2, $3, $4, $5, 'manual')`,
        [blueprintId, regionId, mechanicType, status, versionId]
      );

      // 2. Tạo Version 1
      await client.query(
        `INSERT INTO game_blueprint_versions (
           version_id, blueprint_id, version_number, cognitive_level, cognitive_label_vi,
           symbol, target_skill_id, topic, topic_number, name_vi, question_prompt_vi,
           gameplay_payload, deterministic_validation, star_thresholds
         ) VALUES ($1, $2, 1, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
        [
          versionId, blueprintId, levelNum, cognitiveLabelVi, symbol,
          targetSkillId || 'general_math', topic || 'Chủ đề SGK Lớp 1',
          Number(topicNumber) || 1, nameVi, questionPromptVi || '',
          JSON.stringify(gameplayData),
          JSON.stringify(deterministicValidation || { isValid: true }),
          JSON.stringify(starThresholds || { threeStarTimeSec: 45, maxMistakesForThreeStars: 0 })
        ]
      );

      await client.query('COMMIT');

      await recordAdminAudit(
        session.userId,
        'CREATE_GAME_MANUAL',
        'game_blueprint',
        blueprintId,
        { nameVi, regionId, mechanicType, status }
      );

      return NextResponse.json({
        success: true,
        blueprintId,
        versionId,
        status
      }, { status: 201 });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('[AdminGamesAPI] Create game failed:', error);
    return NextResponse.json({ error: 'Failed to create game' }, { status: 500 });
  }
}
