import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';
import { ensureAdditionRegionOpen } from '@/src/lib/addition-admin-catalog';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const admin = await getAdminSession(request);
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized admin access' }, { status: 401 });
  }

  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    await ensureAdditionRegionOpen(pool);
    // 1. Lấy danh sách 6 vùng canonical
    const regionsRes = await pool.query(
      `SELECT region_id, name_vi, grade_level, total_core_levels, is_active, order_index
       FROM game_region_catalogs
       ORDER BY order_index ASC;`
    );

    // 2. Lấy danh sách nodes trong cây kỹ năng SGK
    const nodesRes = await pool.query(
      `SELECT node_id, region_id, grade_level, topic_number, topic_name_vi,
              target_skill_id, skill_name_vi, is_verified
       FROM game_curriculum_nodes
       ORDER BY region_id, topic_number ASC;`
    );

    // 3. Thống kê số lượng games gán theo skill_id / region_id
    const gameStatsRes = await pool.query(
      `SELECT 
         b.region_id,
         v.grade_level,
         v.target_skill_id,
         COUNT(b.blueprint_id) as total_games,
         COUNT(CASE WHEN b.lifecycle_status = 'published' THEN 1 END) as published_games
       FROM game_blueprints b
       JOIN game_blueprint_versions v ON b.active_version_id = v.version_id
       WHERE b.lifecycle_status!='deleted'
       GROUP BY b.region_id, v.grade_level, v.target_skill_id;`
    );

    return NextResponse.json({
      regions: regionsRes.rows,
      curriculumNodes: nodesRes.rows,
      gameStats: gameStatsRes.rows,
    });
  } catch (error) {
    console.error('Error fetching curriculum tree:', error);
    return NextResponse.json({ error: 'Database query failed' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const admin = await getAdminSession(request);
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized admin access' }, { status: 401 });
  }

  const denied=await adminDenied(admin,'author');
  if(denied)return denied;
  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    const body = await request.json();
    const { nodeId, regionId, gradeLevel = 1, topicNumber, topicNameVi, targetSkillId, skillNameVi, isVerified = false } = body;

    if(!Number.isInteger(gradeLevel)||gradeLevel<1||gradeLevel>5)return NextResponse.json({error:'Chọn lớp từ 1 đến 5.'},{status:400});
    if(isVerified){const denial=await adminDenied(admin,'publish');if(denial)return denial;}
    const regionCheck=await pool.query('SELECT 1 FROM game_region_catalogs WHERE region_id=$1 AND grade_level=$2',[regionId,gradeLevel]);
    if(!regionCheck.rowCount)return NextResponse.json({error:'Vùng đất không thuộc lớp đã chọn.'},{status:400});
    if (!nodeId || !regionId || !topicNumber || !topicNameVi || !targetSkillId || !skillNameVi) {
      return NextResponse.json({ error: 'Missing required curriculum fields' }, { status: 400 });
    }

    await pool.query(
      `INSERT INTO game_curriculum_nodes (
         node_id, region_id, grade_level, topic_number, topic_name_vi,
         target_skill_id, skill_name_vi, is_verified
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (node_id) DO UPDATE SET
         region_id = EXCLUDED.region_id,
         grade_level = EXCLUDED.grade_level,
         topic_number = EXCLUDED.topic_number,
         topic_name_vi = EXCLUDED.topic_name_vi,
         target_skill_id = EXCLUDED.target_skill_id,
         skill_name_vi = EXCLUDED.skill_name_vi,
         is_verified = EXCLUDED.is_verified;`,
      [nodeId, regionId, gradeLevel, topicNumber, topicNameVi, targetSkillId, skillNameVi, isVerified]
    );

    return NextResponse.json({ success: true, nodeId });
  } catch (error) {
    console.error('Error saving curriculum node:', error);
    return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
  }
}


/** Update verification only; never overwrite the skill's identity or teaching metadata. */
export async function PATCH(request: NextRequest) {
  if (!validOrigin(request)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  const admin = await getAdminSession(request);
  if (!admin) return NextResponse.json({ error: 'Unauthorized admin access' }, { status: 401 });
  const denied = await adminDenied(admin, 'publish');
  if (denied) return denied;
  if (!pool) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  let body;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: 'Dữ liệu cập nhật không hợp lệ.' }, { status: 400 }); }
  if (!body || typeof body.nodeId !== 'string' || !body.nodeId.trim() ||
      typeof body.regionId !== 'string' || !body.regionId.trim() ||
      !Number.isInteger(body.gradeLevel) || body.gradeLevel < 1 || body.gradeLevel > 5 ||
      typeof body.isVerified !== 'boolean') {
    return NextResponse.json({ error: 'Cần mã kỹ năng, lớp, vùng và trạng thái đối chiếu hợp lệ.' }, { status: 400 });
  }
  try {
    const updated = await pool.query(
      `UPDATE game_curriculum_nodes SET is_verified=$1
       WHERE node_id=$2 AND region_id=$3 AND grade_level=$4
       RETURNING node_id, is_verified`,
      [body.isVerified, body.nodeId, body.regionId, body.gradeLevel],
    );
    if (!updated.rowCount) return NextResponse.json({ error: 'Kỹ năng không còn tồn tại trong lớp/vùng đã chọn. Hãy tải lại danh sách.' }, { status: 404 });
    return NextResponse.json({ nodeId: updated.rows[0].node_id, isVerified: updated.rows[0].is_verified });
  } catch {
    return NextResponse.json({ error: 'Không lưu được trạng thái đối chiếu. Hãy thử lại.' }, { status: 500 });
  }
}
