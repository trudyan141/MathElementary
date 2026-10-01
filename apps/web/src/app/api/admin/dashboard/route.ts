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
    // 1. Thống kê KPI Game Blueprints
    const gamesRes = await pool.query(`
      SELECT 
        COUNT(*) AS total_games,
        COUNT(CASE WHEN lifecycle_status = 'published' THEN 1 END) AS published_games
      FROM game_blueprints;
    `);

    // 2. Thống kê Ingestion Jobs
    const jobsRes = await pool.query(`SELECT COUNT(*) AS total_jobs FROM admin_ingestion_jobs;`);

    // 3. Thống kê Exams & Assignments
    const examsRes = await pool.query(`SELECT COUNT(*) AS total_exams FROM game_exams;`);
    const assignRes = await pool.query(`SELECT COUNT(*) AS total_dispatches FROM game_exam_assignments;`);

    // 4. Thống kê Học viên
    const childrenRes = await pool.query(`SELECT COUNT(*) AS total_children FROM game_child_profiles;`);

    // 5. Nhật ký kiểm toán gần nhất
    const logsRes = await pool.query(`
      SELECT log_id, user_id, action, target_type, target_id, details, created_at
      FROM admin_audit_logs
      ORDER BY created_at DESC
      LIMIT 10;
    `);

    return NextResponse.json({
      kpis: {
        totalGames: Number(gamesRes.rows[0]?.total_games || 0),
        publishedGames: Number(gamesRes.rows[0]?.published_games || 0),
        totalJobs: Number(jobsRes.rows[0]?.total_jobs || 0),
        totalExams: Number(examsRes.rows[0]?.total_exams || 0),
        totalChildren: Number(childrenRes.rows[0]?.total_children || 0),
        totalDispatches: Number(assignRes.rows[0]?.total_dispatches || 0)
      },
      recentLogs: logsRes.rows
    });
  } catch (error) {
    console.error('Error fetching admin dashboard data:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard metrics' }, { status: 500 });
  }
}
