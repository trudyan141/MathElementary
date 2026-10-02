import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';
import { deleteDocument } from '@/src/lib/document-storage';

export const dynamic = 'force-dynamic';

export async function GET(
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

  const jobId = params.jobId;

  try {
    const jobRes = await pool.query(
      `SELECT * FROM admin_ingestion_jobs WHERE job_id = $1`,
      [jobId]
    );

    if (jobRes.rows.length === 0) {
      return NextResponse.json({ error: 'Ingestion job not found' }, { status: 404 });
    }

    const questionsRes = await pool.query(
      `SELECT * FROM admin_ingestion_questions
       WHERE job_id = $1
       ORDER BY page_index ASC, question_id ASC`,
      [jobId]
    );

    return NextResponse.json({
      job: jobRes.rows[0],
      questions: questionsRes.rows
    });
  } catch (error) {
    console.error('Error fetching job details:', error);
    return NextResponse.json({ error: 'Failed to fetch job details' }, { status: 500 });
  }
}

export async function DELETE(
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

  const denied = await adminDenied(session, 'author');
  if (denied) return denied;

  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  const jobId = params.jobId;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const jobRes = await client.query(
      `SELECT * FROM admin_ingestion_jobs WHERE job_id = $1 FOR UPDATE`,
      [jobId]
    );

    if (jobRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return NextResponse.json({ error: 'Ingestion job not found' }, { status: 404 });
    }

    const job = jobRes.rows[0];

    // 1. Lấy danh sách object R2 cần xóa (nếu có)
    const objectsRes = await client.query(
      `SELECT object_key FROM admin_source_objects WHERE job_id = $1`,
      [jobId]
    );

    // 2. Thử xóa file vật lý trên Cloudflare R2 (nếu có)
    if (!job.synthetic && objectsRes.rows.length > 0) {
      for (const row of objectsRes.rows) {
        try {
          await deleteDocument(row.object_key);
        } catch (storageErr) {
          console.warn('[DocDelete] Could not delete R2 object:', row.object_key, storageErr);
        }
      }
    }

    // 3. Xóa các hàng liên quan trong DB
    await client.query(`DELETE FROM admin_source_objects WHERE job_id = $1`, [jobId]);
    await client.query(`DELETE FROM admin_ingestion_questions WHERE job_id = $1`, [jobId]);
    await client.query(`DELETE FROM admin_job_outbox WHERE payload->>'jobId' = $1`, [jobId]);
    await client.query(`DELETE FROM admin_ingestion_jobs WHERE job_id = $1`, [jobId]);

    // 4. Ghi Audit Log
    await client.query(
      `INSERT INTO admin_audit_logs(log_id, user_id, action, target_type, target_id, details)
       VALUES($1, $2, 'DOCUMENT_JOB_DELETE', 'ingestion_job', $3, $4)`,
      [
        crypto.randomUUID(),
        session.userId,
        jobId,
        JSON.stringify({
          filename: job.original_filename,
          synthetic: job.synthetic,
          status: job.status
        })
      ]
    );

    await client.query('COMMIT');
    return NextResponse.json({ success: true, jobId });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error deleting document job:', error);
    return NextResponse.json({ error: 'Failed to delete document job' }, { status: 500 });
  } finally {
    client.release();
  }
}
