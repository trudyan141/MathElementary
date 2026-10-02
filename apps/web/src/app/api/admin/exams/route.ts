import { requirePublishable,loadVersion } from '@/src/lib/content';
import { readPage, pageResult, type Page } from '@/src/lib/admin-pagination';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied, recordAdminAudit } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';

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

  let page: Page;
  try { page = readPage(request.nextUrl.searchParams); }
  catch { return NextResponse.json({ error: 'Invalid pagination' }, { status: 400 }); }

  try {
    const values: any[] = [];
    let where = '';
    if (page.cursor) { values.push(page.cursor.at, page.cursor.id); where = 'WHERE (created_at,exam_id) < ($1::timestamptz,$2)'; }
    let limit = '';
    if (page.enabled) { values.push(page.limit + 1); limit = 'LIMIT $' + values.length; }
    const res = await pool.query(
      `WITH page_exams AS (SELECT * FROM game_exams ${where} ORDER BY created_at DESC,exam_id DESC ${limit}), item_counts AS (
         SELECT exam_version_id, COUNT(*) AS total_items FROM game_exam_items WHERE exam_version_id IN (SELECT active_version_id FROM page_exams) GROUP BY exam_version_id
       ), dispatch_counts AS (
         SELECT exam_version_id, COUNT(*) AS total_dispatches FROM game_exam_dispatches WHERE exam_version_id IN (SELECT active_version_id FROM page_exams) GROUP BY exam_version_id
       ), assignment_counts AS (
         SELECT d.exam_version_id, COUNT(*) AS total_assigned_students,
           COUNT(*) FILTER (WHERE a.status = 'completed') AS total_completed_students
         FROM game_exam_dispatches d JOIN game_exam_assignments a ON a.dispatch_id = d.dispatch_id
         WHERE d.exam_version_id IN (SELECT active_version_id FROM page_exams) GROUP BY d.exam_version_id
       )
       SELECT e.exam_id, e.title_vi, e.description_vi, e.grade_level, e.status,
         e.active_version_id, e.created_at, e.created_at::text AS "__cursorAt", v.version_number, v.reward_config,
         COALESCE(i.total_items, 0)::text AS total_items,
         COALESCE(d.total_dispatches, 0)::text AS total_dispatches,
         COALESCE(a.total_assigned_students, 0)::text AS total_assigned_students,
         COALESCE(a.total_completed_students, 0)::text AS total_completed_students
       FROM page_exams e
       LEFT JOIN game_exam_versions v ON e.active_version_id = v.exam_version_id
       LEFT JOIN item_counts i ON v.exam_version_id = i.exam_version_id
       LEFT JOIN dispatch_counts d ON v.exam_version_id = d.exam_version_id
       LEFT JOIN assignment_counts a ON v.exam_version_id = a.exam_version_id
       ORDER BY e.created_at DESC, e.exam_id DESC;`, values
    );

    const result = pageResult(res.rows, page, row => ({ at: row.__cursorAt, id: row.exam_id }));
    return NextResponse.json({ exams: result.rows, pagination: result.pagination });
  } catch (error) {
    console.error('Error fetching exams:', error);
    return NextResponse.json({ error: 'Failed to fetch exams' }, { status: 500 });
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
  const denied = await adminDenied(session, 'publish');
  if (denied) return denied;


  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    const body = await request.json();
    const {
      titleVi,
      descriptionVi,
      blueprintVersionIds, // Array string các version_id từ Kho Game
      rewardConfig = {
        completionStars: 3,
        completionAcorns: 50,
        awardToken: 'badge_exam_master',
        hasSandTimer: true,
        suggestedTimeMinutes: 15
      }
    } = body;

    if (!titleVi || !Array.isArray(blueprintVersionIds) || blueprintVersionIds.length === 0) {
      return NextResponse.json({ error: 'Tiêu đề và danh sách câu hỏi không được để trống' }, { status: 400 });
    }

    if(!rewardConfig||!['complete','all_correct'].includes(rewardConfig.condition??rewardConfig.rewardCondition??'complete')||rewardConfig.hasSandTimer!=null&&typeof rewardConfig.hasSandTimer!=='boolean'||rewardConfig.suggestedTimeMinutes!=null&&(!Number.isInteger(rewardConfig.suggestedTimeMinutes)||rewardConfig.suggestedTimeMinutes<1||rewardConfig.suggestedTimeMinutes>180)||blueprintVersionIds.some(id=>typeof id!=='string')||!titleVi.trim()||blueprintVersionIds.length>100||new Set(blueprintVersionIds).size!==blueprintVersionIds.length||typeof titleVi!=='string'||titleVi.length>200||['completionStars','completionAcorns'].some(k=>!Number.isSafeInteger(rewardConfig[k])||rewardConfig[k]<0||rewardConfig[k]>1000000))return NextResponse.json({error:'Invalid exam/rewards'},{status:400});
    const examId = `exam_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const examVersionId = `${examId}_v1`;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      for(const id of blueprintVersionIds){await requirePublishable(client,id);const row=await loadVersion(client,id);const state=await client.query('SELECT lifecycle_status FROM game_blueprints WHERE blueprint_id=$1 FOR SHARE',[row.blueprint_id]);if(state.rows[0]?.lifecycle_status!=='published')throw Error('Only published revisions may enter exam');}
      // 1. Insert Exam
      await client.query(
        `INSERT INTO game_exams (
           exam_id, title_vi, description_vi, grade_level, status, active_version_id
         ) VALUES ($1, $2, $3, 1, 'published', $4);`,
        [examId, titleVi.trim(), descriptionVi || null, examVersionId]
      );

      // 2. Insert Exam Version
      await client.query(
        `INSERT INTO game_exam_versions (
           exam_version_id, exam_id, version_number, reward_config
         ) VALUES ($1, $2, 1, $3);`,
        [examVersionId, examId, JSON.stringify(rewardConfig)]
      );

      // 3. Insert Exam Items
      for (let i = 0; i < blueprintVersionIds.length; i++) {
        const itemId = `item_${examId}_${i + 1}`;
        await client.query(
          `INSERT INTO game_exam_items (
             item_id, exam_version_id, order_index, blueprint_version_id
           ) VALUES ($1, $2, $3, $4);`,
          [itemId, examVersionId, i + 1, blueprintVersionIds[i]]
        );
      }

      await client.query(`INSERT INTO admin_audit_logs(log_id,user_id,action,target_type,target_id,details) VALUES($1,$2,'CREATE_EXAM','game_exam',$3,$4)`,[crypto.randomUUID(),session.userId,examId,{itemCount:blueprintVersionIds.length}]);

      await client.query('COMMIT');

      return NextResponse.json({
        success: true,
        examId,
        examVersionId,
        totalItems: blueprintVersionIds.length
      });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error creating exam:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed to create exam' }, { status: 409 });
  }
}
