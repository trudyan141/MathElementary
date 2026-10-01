import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, recordAdminAudit } from '@/src/lib/admin-auth';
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

  try {
    const res = await pool.query(
      `SELECT 
         e.exam_id,
         e.title_vi,
         e.description_vi,
         e.grade_level,
         e.status,
         e.active_version_id,
         e.created_at,
         v.version_number,
         v.reward_config,
         COUNT(DISTINCT i.item_id) AS total_items,
         COUNT(DISTINCT d.dispatch_id) AS total_dispatches,
         COUNT(DISTINCT a.assignment_id) AS total_assigned_students,
         COUNT(CASE WHEN a.status = 'completed' THEN 1 END) AS total_completed_students
       FROM game_exams e
       LEFT JOIN game_exam_versions v ON e.active_version_id = v.exam_version_id
       LEFT JOIN game_exam_items i ON v.exam_version_id = i.exam_version_id
       LEFT JOIN game_exam_dispatches d ON v.exam_version_id = d.exam_version_id
       LEFT JOIN game_exam_assignments a ON d.dispatch_id = a.dispatch_id
       GROUP BY e.exam_id, e.title_vi, e.description_vi, e.grade_level, e.status, e.active_version_id, e.created_at, v.version_number, v.reward_config
       ORDER BY e.created_at DESC;`
    );

    return NextResponse.json({ exams: res.rows });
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

    const examId = `exam_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const examVersionId = `${examId}_v1`;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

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

      // 4. Audit Log
      await recordAdminAudit(
        session.userId,
        'CREATE_EXAM',
        'game_exam',
        examId,
        {
          title: titleVi,
          itemCount: blueprintVersionIds.length
        }
      );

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
    return NextResponse.json({ error: 'Failed to create exam' }, { status: 500 });
  }
}
