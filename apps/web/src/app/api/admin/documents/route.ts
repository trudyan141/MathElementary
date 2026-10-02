import { readPage, pageResult, type Page } from '@/src/lib/admin-pagination';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/src/lib/admin-auth';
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
    if (page.cursor) { values.push(page.cursor.at, page.cursor.id); where = 'WHERE (created_at,job_id) < ($1::timestamptz,$2)'; }
    let limit = '';
    if (page.enabled) { values.push(page.limit + 1); limit = 'LIMIT $' + values.length; }
    const res = await pool.query(`WITH page_jobs AS (
      SELECT * FROM admin_ingestion_jobs ${where} ORDER BY created_at DESC, job_id DESC ${limit}
    ) SELECT j.job_id, j.user_id, j.original_filename, j.file_type, j.status, j.source_r2_key,
      j.synthetic,j.error_code,(EXISTS(SELECT 1 FROM admin_source_objects WHERE job_id=j.job_id) AND NOT EXISTS(SELECT 1 FROM admin_source_objects WHERE job_id=j.job_id AND verified_absent_at IS NULL)) AS cleanup_verified,j.created_at::text AS "__cursorAt", j.page_count, j.confidence_avg, j.cleanup_status, j.created_at, j.updated_at,
      q.total_questions, q.approved_count, q.approved_hidden_count, q.discarded_count, q.pending_count
    FROM page_jobs j LEFT JOIN LATERAL (
      SELECT COUNT(*) AS total_questions,
        COUNT(*) FILTER (WHERE disposition='approved') AS approved_count,
        COUNT(*) FILTER (WHERE disposition='approved_hidden') AS approved_hidden_count,
        COUNT(*) FILTER (WHERE disposition='discarded') AS discarded_count,
        COUNT(*) FILTER (WHERE disposition='pending') AS pending_count
      FROM admin_ingestion_questions WHERE job_id=j.job_id
    ) q ON true ORDER BY j.created_at DESC, j.job_id DESC`, values);
    const result = pageResult(res.rows, page, row => ({ at: row.__cursorAt, id: row.job_id }));
    return NextResponse.json({ jobs: result.rows, pagination: result.pagination });
  } catch (error) {
    console.error('Error fetching ingestion jobs:', error);
    return NextResponse.json({ error: 'Failed to fetch ingestion jobs' }, { status: 500 });
  }
}
