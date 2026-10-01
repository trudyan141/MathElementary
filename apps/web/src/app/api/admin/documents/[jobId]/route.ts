import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';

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
