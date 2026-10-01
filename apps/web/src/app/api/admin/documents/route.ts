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

  try {
    const res = await pool.query(
      `SELECT 
         j.job_id,
         j.user_id,
         j.original_filename,
         j.file_type,
         j.status,
         j.source_r2_key,
         j.page_count,
         j.confidence_avg,
         j.cleanup_status,
         j.created_at,
         j.updated_at,
         COUNT(q.question_id) AS total_questions,
         COUNT(CASE WHEN q.disposition = 'approved' THEN 1 END) AS approved_count,
         COUNT(CASE WHEN q.disposition = 'approved_hidden' THEN 1 END) AS approved_hidden_count,
         COUNT(CASE WHEN q.disposition = 'discarded' THEN 1 END) AS discarded_count,
         COUNT(CASE WHEN q.disposition = 'pending' THEN 1 END) AS pending_count
       FROM admin_ingestion_jobs j
       LEFT JOIN admin_ingestion_questions q ON j.job_id = q.job_id
       GROUP BY j.job_id
       ORDER BY j.created_at DESC;`
    );

    return NextResponse.json({ jobs: res.rows });
  } catch (error) {
    console.error('Error fetching ingestion jobs:', error);
    return NextResponse.json({ error: 'Failed to fetch ingestion jobs' }, { status: 500 });
  }
}
