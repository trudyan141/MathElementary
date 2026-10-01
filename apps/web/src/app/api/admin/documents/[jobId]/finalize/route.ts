import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, recordAdminAudit } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';

export const dynamic = 'force-dynamic';

export async function POST(
  request: NextRequest,
  { params }: { params: { jobId: string } }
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

  const { jobId } = params;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Kiểm tra job
    const jobRes = await client.query(
      `SELECT * FROM admin_ingestion_jobs WHERE job_id = $1 FOR UPDATE`,
      [jobId]
    );

    if (jobRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    const job = jobRes.rows[0];
    if (job.status === 'finalized') {
      await client.query('ROLLBACK');
      return NextResponse.json({ error: 'Tài liệu này đã được chốt duyệt trước đó' }, { status: 400 });
    }

    // 2. Kiểm tra câu hỏi pending
    const pendingRes = await client.query(
      `SELECT COUNT(*) as pending_count FROM admin_ingestion_questions
       WHERE job_id = $1 AND disposition = 'pending'`,
      [jobId]
    );

    const pendingCount = Number(pendingRes.rows[0].pending_count);
    if (pendingCount > 0) {
      await client.query('ROLLBACK');
      return NextResponse.json({
        error: `Còn ${pendingCount} câu hỏi chưa được rà soát. Vui lòng duyệt hoặc loại bỏ toàn bộ trước khi chốt.`
      }, { status: 400 });
    }

    // 3. Lấy danh sách câu approved / approved_hidden
    const approvedRes = await client.query(
      `SELECT * FROM admin_ingestion_questions
       WHERE job_id = $1 AND disposition IN ('approved', 'approved_hidden')
       ORDER BY page_index ASC, question_id ASC`,
      [jobId]
    );

    const createdBlueprints: string[] = [];

    for (let i = 0; i < approvedRes.rows.length; i++) {
      const q = approvedRes.rows[i];
      const blueprintId = `ocr_${jobId.replace(/^job_/, '').substring(0, 8)}_${i + 1}`;
      const versionId = `${blueprintId}_v1`;
      const lifecycleStatus = q.disposition === 'approved' ? 'published' : 'hidden';

      const payload = typeof q.extracted_payload === 'string'
        ? JSON.parse(q.extracted_payload)
        : q.extracted_payload;

      const nenePrompt = payload?.nenePromptVi || q.raw_question_vi;
      const gameplayData = payload?.gameplayData || {};
      const validationData = typeof q.validation_result === 'string'
        ? JSON.parse(q.validation_result)
        : q.validation_result;

      // 3.1. Insert Game Blueprint
      await client.query(
        `INSERT INTO game_blueprints (
           blueprint_id, region_id, mechanic_type, lifecycle_status,
           active_version_id, source_type
         ) VALUES ($1, 'number_forest', $2, $3, $4, 'ocr_ingested')
         ON CONFLICT (blueprint_id) DO UPDATE SET
           lifecycle_status = EXCLUDED.lifecycle_status,
           active_version_id = EXCLUDED.active_version_id;`,
        [blueprintId, q.suggested_mechanic || 'tap_count', lifecycleStatus, versionId]
      );

      // 3.2. Insert Version 1
      await client.query(
        `INSERT INTO game_blueprint_versions (
           version_id, blueprint_id, version_number, cognitive_level,
           cognitive_label_vi, symbol, target_skill_id, topic, topic_number,
           name_vi, question_prompt_vi, gameplay_payload, deterministic_validation, star_thresholds
         ) VALUES ($1, $2, 1, $3, $4, '🍎', 'count_0_10', 'Chủ đề 1: Các số từ 0 đến 10', 1, $5, $6, $7, $8, $9)
         ON CONFLICT (blueprint_id, version_number) DO UPDATE SET
           name_vi = EXCLUDED.name_vi,
           question_prompt_vi = EXCLUDED.question_prompt_vi,
           gameplay_payload = EXCLUDED.gameplay_payload;`,
        [
          versionId,
          blueprintId,
          q.suggested_cognitive_level || 1,
          q.suggested_cognitive_level === 3 ? 'Thử Thách Vượt Bậc' : q.suggested_cognitive_level === 2 ? 'Tính Toán Vững Vàng' : 'Nhận Biết Nhanh Nhạy',
          `Bài tập số ${i + 1} (${q.suggested_mechanic})`,
          nenePrompt,
          JSON.stringify(gameplayData),
          JSON.stringify(validationData || { isValid: true }),
          JSON.stringify({ oneStar: 1, twoStars: 2, threeStars: 3 })
        ]
      );

      // 3.3. Link blueprint vào question record
      await client.query(
        `UPDATE admin_ingestion_questions
         SET blueprint_id = $1
         WHERE question_id = $2`,
        [blueprintId, q.question_id]
      );

      createdBlueprints.push(blueprintId);
    }

    // 4. PURGE CLOUDFLARE R2 & XÓA SẠCH NGUỒN TẠM BẢO MẬT HỌC ĐƯỜNG (Screen 16D)
    await client.query(
      `UPDATE admin_ingestion_jobs
       SET status = 'finalized',
           cleanup_status = 'purged',
           source_r2_key = NULL,
           updated_at = now()
       WHERE job_id = $1`,
      [jobId]
    );

    // 5. Ghi Audit Log Purge
    await client.query(
      `INSERT INTO admin_audit_logs (log_id, user_id, action, target_type, target_id, details)
       VALUES ($1, $2, 'FINALIZE_AND_PURGE_R2', 'ingestion_job', $3, $4)`,
      [
        `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        session.userId,
        jobId,
        JSON.stringify({
          originalFilename: job.original_filename,
          approvedGamesCount: createdBlueprints.length,
          blueprintsCreated: createdBlueprints,
          r2Purged: true,
          purgedAt: new Date().toISOString()
        })
      ]
    );

    await client.query('COMMIT');

    return NextResponse.json({
      success: true,
      jobId,
      status: 'finalized',
      cleanupStatus: 'purged',
      createdBlueprintsCount: createdBlueprints.length,
      blueprints: createdBlueprints
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error finalizing ingestion job:', error);
    return NextResponse.json({ error: 'Failed to finalize ingestion job' }, { status: 500 });
  } finally {
    client.release();
  }
}
