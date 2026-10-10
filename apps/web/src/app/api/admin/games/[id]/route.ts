import { removeGamePlacements, ORDERED_PLACEMENTS_CTE, setGamePlacementOrder, PlacementOrderError } from '@/src/lib/game-placement';
import { randomUUID } from 'node:crypto';
import { loadVersion, compileContent } from '@/src/lib/content';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied, recordAdminAudit } from '../../../../../lib/admin-auth';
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
      `WITH ${ORDERED_PLACEMENTS_CTE}
       SELECT 
        p.display_order AS "pathOrder",
        p.placement_id AS "placementId",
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
       LEFT JOIN LATERAL (SELECT display_order,placement_id FROM ordered_placements
         WHERE blueprint_id=b.blueprint_id ORDER BY display_order,placement_id LIMIT 1) p ON true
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
        grade_level AS "gradeLevel",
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
        campaign_config AS "campaignConfig",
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
  const denied = await adminDenied(session, 'delete');
  if (denied) return denied;


  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  const blueprintId = params.id;

  try {
    if (blueprintId.startsWith('nf_')) {
      return NextResponse.json({
        error: 'Không thể xóa 10 màn SGK cốt lõi của hệ thống.'
      }, { status: 403 });
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      // Serialize changes to placement order with create/insert operations.
      await client.query('LOCK TABLE game_level_placements IN SHARE ROW EXCLUSIVE MODE');
      const updateRes = await client.query(
        `UPDATE game_blueprints SET lifecycle_status='deleted',updated_at=now()
         WHERE blueprint_id=$1 AND lifecycle_status!='deleted' RETURNING blueprint_id`,
        [blueprintId],
      );
      if (updateRes.rowCount === 0) {
        await client.query('ROLLBACK');
        return NextResponse.json({ error: 'Game không tồn tại hoặc đã bị xóa trước đó.' }, { status: 404 });
      }
      await removeGamePlacements(client, blueprintId);
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }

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

/** Curriculum edits create a new revision; existing exam snapshots and proofs remain pinned. */
export async function PATCH(request:NextRequest,{params}:{params:{id:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const admin=await getAdminSession(request);if(!admin)return NextResponse.json({error:'Unauthorized'},{status:401});
 const denied=await adminDenied(admin,'author');if(denied)return denied;
 if(!pool)return NextResponse.json({error:'Database unavailable'},{status:503});
 const body=await request.json();
 if(typeof body.versionId!=='string'||typeof body.curriculumNodeId!=='string')return NextResponse.json({error:'Chọn phiên bản và tham chiếu SGK, hoặc để trống để bỏ liên kết.'},{status:400});
 const client=await pool.connect();
 try{
  await client.query('BEGIN');
  const b=(await client.query('SELECT * FROM game_blueprints WHERE blueprint_id=$1 FOR UPDATE',[params.id])).rows[0];
  if(!b||b.lifecycle_status==='deleted'){await client.query('ROLLBACK');return NextResponse.json({error:'Game không còn khả dụng.'},{status:404});}
  if(b.active_version_id!==body.versionId){await client.query('ROLLBACK');return NextResponse.json({error:'Chọn phiên bản hiện hành trước khi đổi mục tiêu.'},{status:409});}
  const node=body.curriculumNodeId?(await client.query('SELECT * FROM game_curriculum_nodes WHERE node_id=$1 AND region_id=$2 AND grade_level=$3 FOR SHARE',[body.curriculumNodeId,b.region_id,body.gradeLevel ?? (await loadVersion(client,body.versionId)).grade_level])).rows[0]:undefined;
  if(body.curriculumNodeId&&!node){await client.query('ROLLBACK');return NextResponse.json({error:'Mục tiêu không thuộc vùng của game.'},{status:400});}
  const old=await loadVersion(client,body.versionId),versionId=`${params.id}_${randomUUID()}`;
  const next=(await client.query('SELECT COALESCE(MAX(version_number),0)+1 AS n FROM game_blueprint_versions WHERE blueprint_id=$1',[params.id])).rows[0].n;
  await client.query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds,campaign_config,audio_prompt_vi)
   VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,[versionId,params.id,next,old.cognitive_level,old.cognitive_label_vi,old.symbol,node?.target_skill_id??'unmapped',node?.topic_name_vi??'',node?.topic_number??0,old.name_vi,old.question_prompt_vi,JSON.stringify(old.gameplay_payload),JSON.stringify(old.deterministic_validation),JSON.stringify(old.star_thresholds),JSON.stringify(old.campaign_config||{}),old.audio_prompt_vi]);
  await client.query('UPDATE game_blueprint_versions SET grade_level=$2 WHERE version_id=$1',[versionId,node?.grade_level??old.grade_level]);
  await client.query("UPDATE game_blueprints SET active_version_id=$2,lifecycle_status='draft',updated_at=now() WHERE blueprint_id=$1",[params.id,versionId]);
  await client.query('COMMIT');
  await recordAdminAudit(admin.userId,'UPDATE_GAME_CURRICULUM','game_blueprint',params.id,{versionId,nodeId:node?.node_id??null});
  return NextResponse.json({versionId});
 }catch{await client.query('ROLLBACK');return NextResponse.json({error:'Không lưu được mục tiêu học tập.'},{status:500});}finally{client.release();}
}

export async function PUT(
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
  const denied = await adminDenied(session, 'author');
  if (denied) return denied;

  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  const blueprintId = params.id;
  try {
    const body = await request.json();
    if(body.orderIndex!==undefined && (!Number.isSafeInteger(body.orderIndex)||body.orderIndex<1)) {
      return NextResponse.json({error:'Thứ tự trạm phải là số nguyên từ 1 trở lên.'},{status:400});
    }
    let {
      curriculumNodeId,
      regionId,
      nameVi,
      cognitiveLevel,
      topic,
      topicNumber,
      targetSkillId,
      questionPromptVi,
      gameplayData,
      status
    } = body;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('LOCK TABLE game_level_placements IN SHARE ROW EXCLUSIVE MODE');
      const bRes = await client.query('SELECT * FROM game_blueprints WHERE blueprint_id=$1 FOR UPDATE', [blueprintId]);
      const blueprint = bRes.rows[0];
      if (!blueprint || blueprint.lifecycle_status === 'deleted') {
        await client.query('ROLLBACK');
        return NextResponse.json({ error: 'Game không còn khả dụng hoặc đã bị xóa.' }, { status: 404 });
      }

      const gradeLevel=body.gradeLevel ?? (await loadVersion(client,blueprint.active_version_id)).grade_level;
      if(!Number.isInteger(gradeLevel)||gradeLevel<1||gradeLevel>5){await client.query('ROLLBACK');return NextResponse.json({error:'Chọn lớp từ 1 đến 5.'},{status:400});}
      const oldGradeLevel=(await loadVersion(client,blueprint.active_version_id)).grade_level;
      if(body.orderIndex!==undefined && (gradeLevel!==oldGradeLevel || (regionId && regionId!==blueprint.region_id))){await client.query('ROLLBACK');return NextResponse.json({error:'Đổi thứ tự trong lớp/vùng hiện tại; chuyển placement sang lớp/vùng khác cần thao tác riêng.'},{status:400});}
      const mechanicType = blueprint.mechanic_type;
      const effectiveRegionId = regionId || blueprint.region_id;

      if(!(await client.query('SELECT 1 FROM game_region_catalogs WHERE region_id=$1 AND grade_level=$2 LIMIT 1',[effectiveRegionId,gradeLevel])).rowCount){await client.query('ROLLBACK');return NextResponse.json({error:'Vùng đất chưa được cấu hình cho lớp đã chọn.'},{status:400});}

      // Validate content
      let compiled;
      try {
        compiled = compileContent('draft', mechanicType, gameplayData, questionPromptVi, nameVi);
      } catch (e) {
        await client.query('ROLLBACK');
        return NextResponse.json({ error: (e as Error).message }, { status: 400 });
      }

      if (![1, 2, 3].includes(Number(cognitiveLevel)) || typeof nameVi !== 'string' || nameVi.length > 200 || typeof questionPromptVi !== 'string' || questionPromptVi.length > 600) {
        await client.query('ROLLBACK');
        return NextResponse.json({ error: 'Thông tin siêu dữ liệu không hợp lệ.' }, { status: 400 });
      }

      // Check curriculum node if provided
      if (curriculumNodeId !== undefined && curriculumNodeId) {
        const nodeRes = await client.query('SELECT * FROM game_curriculum_nodes WHERE node_id=$1 AND region_id=$2 AND grade_level=$3 FOR SHARE', [curriculumNodeId, effectiveRegionId, gradeLevel]);
        const node = nodeRes.rows[0];
        if (!node) {await client.query('ROLLBACK');return NextResponse.json({error:'Kỹ năng không thuộc lớp/vùng đã chọn.'},{status:400});}
        if (node) {
          targetSkillId = node.target_skill_id;
          topic = node.topic_name_vi;
          topicNumber = node.topic_number;
        }
      }

      if (curriculumNodeId === '' || (!curriculumNodeId && (gradeLevel !== (await loadVersion(client,blueprint.active_version_id)).grade_level || effectiveRegionId !== blueprint.region_id))) {
        targetSkillId='unmapped';topic='';topicNumber=0;
      }
      if (!targetSkillId) {
        const activeVer = await client.query('SELECT * FROM game_blueprint_versions WHERE version_id=$1', [blueprint.active_version_id]);
        if (activeVer.rows[0]) {
          targetSkillId = activeVer.rows[0].target_skill_id;
          topic = topic || activeVer.rows[0].topic;
          topicNumber = topicNumber !== undefined ? topicNumber : activeVer.rows[0].topic_number;
        } else {
          targetSkillId = 'unmapped';
          topicNumber = 0;
          topic = '';
        }
      }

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

      // Tạo version mới an toàn
      const nextVerRes = await client.query('SELECT COALESCE(MAX(version_number), 0) + 1 AS n FROM game_blueprint_versions WHERE blueprint_id=$1', [blueprintId]);
      const nextVer = nextVerRes.rows[0].n;
      const newVersionId = `${blueprintId}_v${nextVer}`;

      await client.query(
        `INSERT INTO game_blueprint_versions(
          version_id, blueprint_id, version_number, cognitive_level, cognitive_label_vi, symbol,
          target_skill_id, topic, topic_number, name_vi, question_prompt_vi,
          gameplay_payload, deterministic_validation, star_thresholds, campaign_config
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`,
        [
          newVersionId,
          blueprintId,
          nextVer,
          levelNum,
          cognitiveLabelVi,
          symbol,
          targetSkillId,
          topic || '',
          topicNumber || 0,
          nameVi,
          questionPromptVi,
          JSON.stringify(compiled.blueprint.gameplayData),
          JSON.stringify(compiled.blueprint.deterministicValidation),
          JSON.stringify(compiled.blueprint.starThresholds || { threeStarTimeSec: 45, maxMistakesForThreeStars: 0 }),
          JSON.stringify(body.campaignConfig || (await loadVersion(client,blueprint.active_version_id)).campaign_config || {})
        ]
      );

      await client.query('UPDATE game_blueprint_versions SET grade_level=$2 WHERE version_id=$1',[newVersionId,gradeLevel]);

      // Cập nhật blueprint
      const nextStatus = status && ['draft', 'published', 'hidden'].includes(status) ? status : blueprint.lifecycle_status;
      await client.query(
        `UPDATE game_blueprints 
         SET active_version_id = $1, region_id = $2, lifecycle_status = $3, updated_at = now()
         WHERE blueprint_id = $4`,
        [newVersionId, effectiveRegionId, nextStatus, blueprintId]
      );

      const pathOrder=body.orderIndex!==undefined?await setGamePlacementOrder(client,blueprintId,effectiveRegionId,gradeLevel,body.orderIndex):undefined;
      await client.query('COMMIT');

      await recordAdminAudit(
        session.userId,
        'UPDATE_GAME_CONTENT',
        'game_blueprint',
        blueprintId,
        { versionId: newVersionId, versionNumber: nextVer, nameVi, pathOrder }
      );

      return NextResponse.json({
        success: true,
        blueprintId,
        versionId: newVersionId,
        versionNumber: nextVer,
        pathOrder
      });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (error) {
    if(error instanceof PlacementOrderError)return NextResponse.json({error:error.message},{status:400});
    console.error('[AdminGamesAPI] Update game failed:', error);
    return NextResponse.json({ error: (error as Error).message || 'Failed to update game' }, { status: 500 });
  }
}
