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
    // Fallback khi chạy dev offline
    return NextResponse.json({
      kpis: {
        totalGames: 10,
        publishedGames: 10,
        totalJobs: 1,
        totalExams: 1,
        totalChildren: 3,
        totalDispatches: 3
      },
      recentLogs: [
        {
          log_id: 'log_01',
          action: 'SEED_PHASE2_CONTENT',
          target_type: 'system',
          target_id: 'number_forest',
          created_at: new Date().toISOString()
        }
      ]
    });
  }

  try {
    // Two bounded database round trips; preserve the existing KPI response contract.
    const [totals, logsRes] = await Promise.all([
      pool.query(`SELECT
        (SELECT COUNT(*) FROM game_blueprints) AS total_games,
        (SELECT COUNT(*) FROM game_blueprints WHERE lifecycle_status = 'published') AS published_games,
        (SELECT COUNT(*) FROM admin_ingestion_jobs) AS total_jobs,
        (SELECT COUNT(*) FROM game_exams) AS total_exams,
        (SELECT COUNT(*) FROM game_exam_assignments) AS total_dispatches,
        (SELECT COUNT(*) FROM game_child_profiles) AS total_children`),
      pool.query(`SELECT log_id, user_id, action, target_type, target_id, details, created_at
        FROM admin_audit_logs ORDER BY created_at DESC, log_id DESC LIMIT 10`),
    ]);
    const counts = totals.rows[0];

    return NextResponse.json({
      kpis: {
        totalGames: Number(counts?.total_games || 0),
        publishedGames: Number(counts?.published_games || 0),
        totalJobs: Number(counts?.total_jobs || 0),
        totalExams: Number(counts?.total_exams || 0),
        totalChildren: Number(counts?.total_children || 0),
        totalDispatches: Number(counts?.total_dispatches || 0)
      },
      recentLogs: logsRes.rows
    });
  } catch (error) {
    console.error('Error fetching admin dashboard data:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard metrics' }, { status: 500 });
  }
}
