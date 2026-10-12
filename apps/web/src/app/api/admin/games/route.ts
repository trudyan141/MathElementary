import {AUTHORING_SET_SCHEMA,bindAuthoringEntry,sameAuthoredPayload,authoringSetRegion,validAuthoringEntry} from '@/src/lib/game-authoring-set';
import { ensureAdditionAdminCatalog } from '@/src/lib/addition-admin-catalog';
import { ORDERED_PLACEMENTS_CTE } from '@/src/lib/game-placement';
import { compileContent } from '@/src/lib/content';
import { readPage, pageResult, type Page } from '@/src/lib/admin-pagination';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied, recordAdminAudit } from '../../../../lib/admin-auth';
import { pool } from '../../../../lib/pool';
import { validOrigin } from '../../../../lib/access';
import {normalizeGameplayPolicy} from '../../../../../../../packages/shared-types/src/gameplay-policy';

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
  const authoringSet=searchParams.get('authoringSet');
  if(authoringSet&&!authoringSetRegion(authoringSet))return NextResponse.json({error:'Invalid authoring set'},{status:400});

  let page: Page;
  try { page = readPage(request.nextUrl.searchParams); }
  catch { return NextResponse.json({ error: 'Invalid pagination' }, { status: 400 }); }

  try {
    // Bootstrap missing tested island games into the author's bank; never overwrite edits.
    const syncCreated=!authoringSet&&!(await adminDenied(session,'author'))?await ensureAdditionAdminCatalog(pool):[];
    if(syncCreated.length)await recordAdminAudit(session.userId,'sync_addition_catalog','region','addition_village',{created:syncCreated,source:'addition-illustrated-v3',status:'published'});
    const summary = searchParams.get('summary') === '1';
    const authoringTable=authoringSet?Boolean((await pool.query("SELECT to_regclass('game_authoring_set_entries') AS present")).rows[0]?.present):false;
    let query = `
      WITH ${ORDERED_PLACEMENTS_CTE}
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
        v.grade_level AS "gradeLevel",
        skill.skill_name_vi AS "skillNameVi",
        v.question_prompt_vi AS "questionPromptVi",
        ${summary ? '' : 'v.gameplay_payload AS "gameplayData", v.deterministic_validation AS "deterministicValidation",'}
        p.order_index AS "pathOrder",
        p.is_boss AS "isBoss"${authoringTable?`, (SELECT e.station_code FROM game_authoring_set_entries e WHERE e.blueprint_id=b.blueprint_id AND e.authoring_set=$1) AS "stationCode"`:""}
      FROM game_blueprints b
      LEFT JOIN game_region_catalogs r ON b.region_id = r.region_id
      LEFT JOIN game_blueprint_versions v ON b.active_version_id = v.version_id
      LEFT JOIN LATERAL (SELECT skill_name_vi FROM game_curriculum_nodes n
        WHERE n.region_id=b.region_id AND n.grade_level=v.grade_level AND n.target_skill_id=v.target_skill_id AND n.topic_number=v.topic_number ORDER BY node_id LIMIT 1) skill ON true
      LEFT JOIN LATERAL (SELECT display_order AS order_index, is_boss FROM ordered_placements
        WHERE blueprint_id = b.blueprint_id ORDER BY order_index, placement_id LIMIT 1) p ON true
      WHERE 1=1
    `;

    const values: any[] = [];
    let idx = 1;

    if(authoringSet){const key=idx++;query+=` AND (v.gameplay_payload->>'authoringSet'=$${key}${authoringTable?` OR EXISTS(SELECT 1 FROM game_authoring_set_entries e WHERE e.blueprint_id=b.blueprint_id AND e.authoring_set=$${key})`:''}) AND b.region_id=$${idx++}`;values.push(authoringSet,authoringSetRegion(authoringSet));}
    if (regionId) {
      query += ` AND b.region_id = $${idx++}`;
      values.push(regionId);
    }
    if (status) {
      query += ` AND b.lifecycle_status = $${idx++}`;
      values.push(status);
    } else if(!authoringSet) {
      // The normal bank excludes deleted games. Setup provenance includes
      // them so a deliberately deleted station never becomes "missing".
      query += ` AND b.lifecycle_status != 'deleted'`;
    }
    if (mechanic) {
      query += ` AND b.mechanic_type = $${idx++}`;
      values.push(mechanic);
    }

    const grade = searchParams.get('gradeLevel'), skillId = searchParams.get('targetSkillId');
    if (grade && (!/^[1-5]$/.test(grade))) return NextResponse.json({error:'Invalid grade'},{status:400});
    if (grade) { query += ` AND v.grade_level=$${idx++}`; values.push(Number(grade)); }
    if (skillId) { query += ` AND v.target_skill_id=$${idx++}`; values.push(skillId); }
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
    return NextResponse.json({ games: result.rows, pagination: result.pagination, additionSync:{created:syncCreated} });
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
  const denied = await adminDenied(session, 'author');
  if (denied) return denied;


  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    const body = await request.json();
    const campaignConfig=normalizeGameplayPolicy(body.campaignConfig,Boolean(body.isBoss));
    let {
      curriculumNodeId,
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

    if (publishImmediately) return NextResponse.json({error:'Save draft, preview exact version, then publish'}, {status:409});
    if(gameplayData.authoringSet&&!validAuthoringEntry(gameplayData.authoringSet,regionId,gameplayData.stationCode))return NextResponse.json({error:'Invalid authoring set station/region'},{status:400});
    let compiled;
    try { compiled=compileContent('draft',mechanicType,gameplayData,questionPromptVi,nameVi); }
    catch(e){return NextResponse.json({error:(e as Error).message},{status:400});}
    if (![1,2,3].includes(cognitiveLevel) || typeof nameVi!=='string' || nameVi.length>200 || typeof questionPromptVi!=='string' || questionPromptVi.length>600 || (topicNumber!==undefined&&(!Number.isInteger(topicNumber)||topicNumber<0||topicNumber>99)))return NextResponse.json({error:'Invalid metadata'},{status:400});
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('LOCK TABLE game_level_placements IN SHARE ROW EXCLUSIVE MODE');
      // Explicit draft-set saves are resumable. The placement lock serializes concurrent
      // requests; immutable revisions, hidden/deleted records and author edits stay intact.
      if(validAuthoringEntry(gameplayData.authoringSet,regionId,gameplayData.stationCode)){
        await client.query(AUTHORING_SET_SCHEMA);
        const assigned=await client.query(`SELECT b.blueprint_id,b.active_version_id,b.lifecycle_status FROM game_authoring_set_entries e JOIN game_blueprints b ON b.blueprint_id=e.blueprint_id WHERE e.authoring_set=$1 AND e.station_code=$2`,[gameplayData.authoringSet,gameplayData.stationCode]);
        if(assigned.rowCount){const row=assigned.rows[0];await client.query('COMMIT');return NextResponse.json({success:true,blueprintId:row.blueprint_id,versionId:row.active_version_id,status:row.lifecycle_status,reused:true});}
        const existing=await client.query(`SELECT b.blueprint_id,b.active_version_id,b.lifecycle_status FROM game_blueprints b JOIN game_blueprint_versions v ON v.blueprint_id=b.blueprint_id WHERE b.region_id=$1 AND v.gameplay_payload->>'authoringSet'=$2 AND v.gameplay_payload->>'stationCode'=$3 ORDER BY v.version_number DESC LIMIT 1`,[regionId,gameplayData.authoringSet,gameplayData.stationCode]);
        if(existing.rowCount){const row=existing.rows[0];await bindAuthoringEntry(client,gameplayData.authoringSet,gameplayData.stationCode,row.blueprint_id);await client.query('COMMIT');return NextResponse.json({success:true,blueprintId:row.blueprint_id,versionId:row.active_version_id,status:row.lifecycle_status,reused:true});}
        if(['measurement_mountain','time_castle'].includes(regionId)){
          const duplicate=await client.query(`SELECT b.blueprint_id FROM game_blueprints b JOIN game_blueprint_versions v ON v.version_id=b.active_version_id WHERE b.region_id=$1 AND v.grade_level=$2 AND (v.gameplay_payload->>'profile'=$3 OR v.name_vi=$4) LIMIT 1`,[regionId,body.gradeLevel??1,gameplayData.profile,nameVi]);
          if(duplicate.rowCount)throw Error(`Đã có game cùng mẫu/nội dung (${duplicate.rows[0].blueprint_id}). Hãy kiểm game đó trước khi tạo thêm; không tự ghi đè hoặc khôi phục.`);
        }
      }
      // Recover only an exact, unique draft created before set provenance was stored separately.
      if(regionId==='shape_city'&&gameplayData.authoringSet==='shape-city-approved-2026-10-07'&&['HK10','HK11','HK13'].includes(gameplayData.stationCode)){
        const candidates=await client.query(`SELECT b.blueprint_id,b.active_version_id,b.lifecycle_status,v.gameplay_payload FROM game_blueprints b JOIN game_blueprint_versions v ON v.version_id=b.active_version_id WHERE b.region_id=$1 AND b.mechanic_type=$2 AND b.source_type='manual' AND v.name_vi=$3 AND v.version_number=1 AND v.grade_level=$4`,[regionId,mechanicType,nameVi,body.gradeLevel??1]);
        const exact=candidates.rows.filter(row=>sameAuthoredPayload(compileContent('draft',mechanicType,row.gameplay_payload).blueprint.gameplayData,compiled.blueprint.gameplayData));
        if(exact.length>1)throw Error('Có nhiều bản nháp trùng nội dung; cần chọn game trước khi nối bộ.');
        if(exact.length===1){const row=exact[0];await bindAuthoringEntry(client,gameplayData.authoringSet,gameplayData.stationCode,row.blueprint_id);await client.query('COMMIT');return NextResponse.json({success:true,blueprintId:row.blueprint_id,versionId:row.active_version_id,status:row.lifecycle_status,reused:true});}
      }
      if(curriculumNodeId!==undefined && curriculumNodeId!==''){
        if(typeof curriculumNodeId!=='string'||!curriculumNodeId){await client.query('ROLLBACK');return NextResponse.json({error:'Chọn mục tiêu học tập hợp lệ.'},{status:400});}
        const nodes=await client.query('SELECT * FROM game_curriculum_nodes WHERE node_id=$1 AND region_id=$2 AND grade_level=$3 FOR SHARE',[curriculumNodeId,regionId,body.gradeLevel ?? 1]);
        const node=nodes.rows[0];if(!node){await client.query('ROLLBACK');return NextResponse.json({error:'Mục tiêu học tập không thuộc vùng đã chọn.'},{status:400});}
        targetSkillId=node.target_skill_id;topic=node.topic_name_vi;topicNumber=node.topic_number;
      }
      if(curriculumNodeId===''||targetSkillId===undefined||!targetSkillId){targetSkillId='unmapped';topicNumber=0;topic='';}

      const gradeLevel = body.gradeLevel ?? 1;
      if(!Number.isInteger(gradeLevel)||gradeLevel<1||gradeLevel>5)throw Error('Chọn lớp từ 1 đến 5.');
      if(curriculumNodeId){const chosen=(await client.query('SELECT grade_level FROM game_curriculum_nodes WHERE node_id=$1',[curriculumNodeId])).rows[0];if(chosen?.grade_level!==gradeLevel)throw Error('Kỹ năng không thuộc lớp đã chọn.');}
      if(!(await client.query('SELECT 1 FROM game_region_catalogs WHERE region_id=$1 AND grade_level=$2 LIMIT 1',[regionId,gradeLevel])).rowCount){await client.query('ROLLBACK');return NextResponse.json({error:'Vùng đất chưa được cấu hình cho lớp đã chọn.'},{status:400});}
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
           gameplay_payload, deterministic_validation, star_thresholds, campaign_config
         ) VALUES ($1, $2, 1, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
        [
          versionId, blueprintId, levelNum, cognitiveLabelVi, symbol,
          targetSkillId, topic || '',
          topicNumber ?? 0, nameVi, questionPromptVi || '',
          JSON.stringify(compiled.blueprint.gameplayData),
          JSON.stringify(compiled.blueprint.deterministicValidation),
          JSON.stringify(starThresholds || { threeStarTimeSec: 45, maxMistakesForThreeStars: 0 }), JSON.stringify(campaignConfig)
        ]
      );

      await client.query('UPDATE game_blueprint_versions SET grade_level=$2 WHERE version_id=$1',[versionId,gradeLevel]);

      // 3. Quản lý Vị trí Trạm chơi trên Bản đồ (Level Placement)
      let targetOrder = Number(body.orderIndex);
      if (!Number.isInteger(targetOrder) || targetOrder <= 0) {
        const maxOrderRes = await client.query(
          `SELECT COALESCE(MAX(order_index), 0) + 1 AS next_order FROM game_level_placements WHERE region_id = $1`,
          [regionId]
        );
        targetOrder = Number(maxOrderRes.rows[0]?.next_order) || 1;
      } else {
        // Dịch chuyển các trạm sau lên 1 nấc bằng chỉ số âm tạm thời để tránh xung đột UNIQUE
        await client.query(
          `UPDATE game_level_placements 
           SET order_index = -order_index 
           WHERE region_id = $1 AND order_index >= $2`,
          [regionId, targetOrder]
        );
        await client.query(
          `UPDATE game_level_placements 
           SET order_index = (-order_index) + 1 
           WHERE region_id = $1 AND order_index < 0`,
          [regionId]
        );
      }

      const placementId = `pl_${blueprintId}`;
      await client.query(
        `INSERT INTO game_level_placements (placement_id, region_id, order_index, blueprint_id, is_boss)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (region_id, order_index) DO UPDATE SET blueprint_id = EXCLUDED.blueprint_id, is_boss = EXCLUDED.is_boss`,
        [placementId, regionId, targetOrder, blueprintId, Boolean(body.isBoss)]
      );

      // Đồng bộ số lượng trạm của vùng
      await client.query(
        `UPDATE game_region_catalogs 
         SET total_core_levels = (SELECT count(*) FROM game_level_placements WHERE region_id = $1)
         WHERE region_id = $1`,
        [regionId]
      );

      if(validAuthoringEntry(gameplayData.authoringSet,regionId,gameplayData.stationCode))await bindAuthoringEntry(client,gameplayData.authoringSet,gameplayData.stationCode,blueprintId);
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
    const dbError = error as { code?: string; constraint?: string };
    // Keep database internals out of the response while making incomplete
    // gameplay migrations/catalog seeds diagnosable from the Admin form.
    if (dbError.code === '42703' || dbError.code === '42P01') {
      console.error('[AdminGamesAPI] Create game failed: schema migration required', { code: dbError.code });
      return NextResponse.json({
        error: 'Cơ sở dữ liệu Admin chưa được cập nhật theo gameplay hiện tại. Cần chạy migration Phase 2 trước khi tạo game.',
        code: 'ADMIN_SCHEMA_OUT_OF_DATE',
      }, { status: 503 });
    }
    if (dbError.code === '23503') {
      console.error('[AdminGamesAPI] Create game failed: catalog reference missing', { code: dbError.code, constraint: dbError.constraint });
      return NextResponse.json({
        error: 'Danh mục vùng/lớp chưa đồng bộ với dữ liệu gameplay. Hãy chạy migration và seed Phase 2 rồi thử lại.',
        code: 'ADMIN_CATALOG_OUT_OF_SYNC',
      }, { status: 409 });
    }
    if (dbError.code === '23505') {
      console.error('[AdminGamesAPI] Create game failed: placement conflict', { code: dbError.code, constraint: dbError.constraint });
      return NextResponse.json({
        error: 'Thứ tự trạm vừa được thay đổi ở nơi khác. Tải lại kho game để lấy thứ tự mới rồi thử lại.',
        code: 'GAME_PLACEMENT_CONFLICT',
      }, { status: 409 });
    }
    console.error('[AdminGamesAPI] Create game failed', { code: dbError.code || 'UNKNOWN' });
    return NextResponse.json({ error: 'Không thể tạo game lúc này. Mã lỗi: GAME_CREATE_FAILED', code: 'GAME_CREATE_FAILED' }, { status: 500 });
  }
}
