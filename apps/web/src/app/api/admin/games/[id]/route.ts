import { randomUUID } from 'node:crypto';
import { loadVersion } from '@/src/lib/content';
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
  const denied = await adminDenied(session, 'delete');
  if (denied) return denied;


  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  const blueprintId = params.id;

  try {
    // 1. Kiểm tra xem game có đang là prerequisite trên level path không
    const prereqCheck = await pool.query(
      `SELECT p.placement_id, p.region_id, p.order_index 
       FROM game_level_placements p
       WHERE p.prerequisite_placement_id IN (SELECT placement_id FROM game_level_placements WHERE blueprint_id = $1)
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

/** Curriculum edits create a new revision; existing exam snapshots and proofs remain pinned. */
export async function PATCH(request:NextRequest,{params}:{params:{id:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const admin=await getAdminSession(request);if(!admin)return NextResponse.json({error:'Unauthorized'},{status:401});
 const denied=await adminDenied(admin,'author');if(denied)return denied;
 if(!pool)return NextResponse.json({error:'Database unavailable'},{status:503});
 const body=await request.json();
 if(typeof body.versionId!=='string'||typeof body.curriculumNodeId!=='string')return NextResponse.json({error:'Chọn phiên bản và mục tiêu học tập.'},{status:400});
 const client=await pool.connect();
 try{
  await client.query('BEGIN');
  const b=(await client.query('SELECT * FROM game_blueprints WHERE blueprint_id=$1 FOR UPDATE',[params.id])).rows[0];
  if(!b||b.lifecycle_status==='deleted'){await client.query('ROLLBACK');return NextResponse.json({error:'Game không còn khả dụng.'},{status:404});}
  if(b.active_version_id!==body.versionId){await client.query('ROLLBACK');return NextResponse.json({error:'Chọn phiên bản hiện hành trước khi đổi mục tiêu.'},{status:409});}
  const node=(await client.query('SELECT * FROM game_curriculum_nodes WHERE node_id=$1 AND region_id=$2 AND grade_level=1 FOR SHARE',[body.curriculumNodeId,b.region_id])).rows[0];
  if(!node){await client.query('ROLLBACK');return NextResponse.json({error:'Mục tiêu không thuộc vùng của game.'},{status:400});}
  const old=await loadVersion(client,body.versionId),versionId=`${params.id}_${randomUUID()}`;
  const next=(await client.query('SELECT COALESCE(MAX(version_number),0)+1 AS n FROM game_blueprint_versions WHERE blueprint_id=$1',[params.id])).rows[0].n;
  await client.query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds)
   VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,[versionId,params.id,next,old.cognitive_level,old.cognitive_label_vi,old.symbol,node.target_skill_id,node.topic_name_vi,node.topic_number,old.name_vi,old.question_prompt_vi,JSON.stringify(old.gameplay_payload),JSON.stringify(old.deterministic_validation),JSON.stringify(old.star_thresholds)]);
  await client.query("UPDATE game_blueprints SET active_version_id=$2,lifecycle_status='draft',updated_at=now() WHERE blueprint_id=$1",[params.id,versionId]);
  await client.query('COMMIT');
  await recordAdminAudit(admin.userId,'UPDATE_GAME_CURRICULUM','game_blueprint',params.id,{versionId,nodeId:node.node_id});
  return NextResponse.json({versionId});
 }catch{await client.query('ROLLBACK');return NextResponse.json({error:'Không lưu được mục tiêu học tập.'},{status:500});}finally{client.release();}
}
