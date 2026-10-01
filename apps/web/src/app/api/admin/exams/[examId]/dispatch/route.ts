import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, recordAdminAudit } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';

export const dynamic = 'force-dynamic';

export async function POST(
  request: NextRequest,
  { params }: { params: { examId: string } }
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

  const { examId } = params;

  try {
    const body = await request.json();
    const { audienceType = 'all', selectedChildIds = [] } = body;

    if (audienceType !== 'all' && audienceType !== 'selected') {
      return NextResponse.json({ error: 'audienceType phải là "all" hoặc "selected"' }, { status: 400 });
    }

    if (audienceType === 'selected' && (!Array.isArray(selectedChildIds) || selectedChildIds.length === 0)) {
      return NextResponse.json({ error: 'Vui lòng chọn ít nhất một bé để phát đề' }, { status: 400 });
    }

    // 1. Kiểm tra đề thi và lấy active_version_id
    const examRes = await pool.query(
      `SELECT exam_id, title_vi, active_version_id FROM game_exams WHERE exam_id = $1`,
      [examId]
    );

    if (examRes.rows.length === 0) {
      return NextResponse.json({ error: 'Không tìm thấy đề thi' }, { status: 404 });
    }

    const exam = examRes.rows[0];
    const examVersionId = exam.active_version_id;
    if (!examVersionId) {
      return NextResponse.json({ error: 'Đề thi chưa có phiên bản kích hoạt' }, { status: 400 });
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const dispatchId = `disp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      const dispatchKey = `${examId}_${Date.now()}`;

      // 2. Tạo bản ghi Dispatch
      await client.query(
        `INSERT INTO game_exam_dispatches (dispatch_id, exam_version_id, dispatch_key, audience_type)
         VALUES ($1, $2, $3, $4);`,
        [dispatchId, examVersionId, dispatchKey, audienceType]
      );

      // 3. Xác định danh sách child_id nhận đề
      let targetChildIds: string[] = [];
      if (audienceType === 'all') {
        const allChildrenRes = await client.query(`SELECT child_id FROM game_child_profiles`);
        targetChildIds = allChildrenRes.rows.map(r => r.child_id);
      } else {
        targetChildIds = selectedChildIds;
      }

      // 4. Insert Assignments vào hòm thư các bé
      let assignedCount = 0;
      for (const childId of targetChildIds) {
        const assignmentId = `asgn_${dispatchId}_${childId}`;
        await client.query(
          `INSERT INTO game_exam_assignments (
             assignment_id, dispatch_id, child_id, exam_version_id, status
           ) VALUES ($1, $2, $3, $4, 'unread')
           ON CONFLICT (dispatch_id, child_id) DO NOTHING;`,
          [assignmentId, dispatchId, childId, examVersionId]
        );
        assignedCount++;
      }

      // 5. Ghi Audit Log
      await recordAdminAudit(
        session.userId,
        'DISPATCH_EXAM_TO_INBOX',
        'exam_dispatch',
        dispatchId,
        {
          examId,
          examTitle: exam.title_vi,
          audienceType,
          assignedStudentsCount: assignedCount
        }
      );

      await client.query('COMMIT');

      return NextResponse.json({
        success: true,
        dispatchId,
        examId,
        audienceType,
        assignedStudentsCount: assignedCount
      });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error dispatching exam:', error);
    return NextResponse.json({ error: 'Failed to dispatch exam' }, { status: 500 });
  }
}
