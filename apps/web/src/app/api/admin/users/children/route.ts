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

  const search = request.nextUrl.searchParams.get('search')?.trim() || '';
  if (search.length > 200) {
    return NextResponse.json({ error: 'Search too long' }, { status: 400 });
  }

  const page = Math.max(1, parseInt(request.nextUrl.searchParams.get('page') || '1', 10));
  const limit = Math.min(50, Math.max(1, parseInt(request.nextUrl.searchParams.get('limit') || '8', 10)));
  const offset = (page - 1) * limit;

  try {
    const conditions: string[] = ["p.parent_id != 'usr_parent_demo'"];
    const values: any[] = [];

    if (search) {
      values.push('%' + search.replace(/[\\%_]/g, '\\$&') + '%');
      const idx = values.length;
      conditions.push(`(
        p.child_id ILIKE $${idx} OR 
        p.parent_id ILIKE $${idx} OR 
        COALESCE(p.profile->>'nickname', p.profile->>'name', 'Bé') ILIKE $${idx}
      )`);
    }

    const whereClause = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';

    // Total count
    const countRes = await pool.query(
      `SELECT COUNT(*)::int AS total FROM game_child_profiles p ${whereClause}`,
      values
    );
    const total = countRes.rows[0]?.total || 0;

    // Paged children with attempts stats
    const queryValues = [...values, limit, offset];
    const limitIdx = queryValues.length - 1;
    const offsetIdx = queryValues.length;

    const listRes = await pool.query(
      `SELECT 
        p.child_id,
        p.parent_id,
        p.profile,
        p.updated_at,
        a.total_attempts,
        a.last_played_at
      FROM game_child_profiles p
      LEFT JOIN LATERAL (
        SELECT COUNT(*) AS total_attempts, MAX(happened_at) AS last_played_at
        FROM game_attempts WHERE child_id = p.child_id
      ) a ON true
      ${whereClause}
      ORDER BY p.updated_at DESC, p.child_id DESC
      LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
      queryValues
    );

    const children = listRes.rows.map((row) => {
      const prof = typeof row.profile === 'string' ? JSON.parse(row.profile) : row.profile;
      return {
        childId: row.child_id,
        parentId: row.parent_id,
        name: prof?.nickname || prof?.name || 'Bé',
        avatarId: prof?.chosenAvatarId || 'chibi_bo_superman',
        acorns: Number(prof?.totalAcorns ?? prof?.acorns) || 0,
        stars: Number(prof?.totalStars ?? prof?.stars) || 0,
        completedLevelsCount: Array.isArray(prof?.completedLevels) ? prof.completedLevels.length : 0,
        totalAttempts: Number(row.total_attempts) || 0,
        lastPlayedAt: row.last_played_at ? new Date(Number(row.last_played_at)).toISOString() : null,
        updatedAt: row.updated_at,
      };
    });

    return NextResponse.json({
      children,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
