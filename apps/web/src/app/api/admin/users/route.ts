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
    const values: any[] = [], conditions: string[] = [];
    const search = request.nextUrl.searchParams.get('search')?.trim() || '';
    if (search.length > 200) return NextResponse.json({ error: 'Search too long' }, { status: 400 });
    if (search) {
      values.push('%' + search.replace(/[\\%_]/g, '\\$&') + '%');
      conditions.push(`(f.parent_id ILIKE $1 OR EXISTS (SELECT 1 FROM game_child_profiles child
        WHERE child.parent_id=f.parent_id AND (child.child_id ILIKE $1 OR
        COALESCE(child.profile->>'nickname',child.profile->>'name','Bé') ILIKE $1)))`);
    }
    if (page.cursor) {
      const start = values.length + 1; values.push(page.cursor.at, page.cursor.id);
      conditions.push(`(f.latest,f.parent_id) < ($${start}::timestamptz,$${start+1})`);
    }
    let limit = '';
    if (page.enabled) { values.push(page.limit + 1); limit = 'LIMIT $' + values.length; }
    const profilesRes = await pool.query(`WITH families AS (
      SELECT parent_id,MAX(updated_at) AS latest FROM game_child_profiles GROUP BY parent_id
    ), family_page AS (SELECT * FROM families f ${conditions.length ? 'WHERE ' + conditions.join(' AND ') : ''}
      ORDER BY f.latest DESC,f.parent_id DESC ${limit})
    SELECT p.child_id,p.parent_id,p.profile,p.updated_at,f.latest::text AS family_updated_at,
      a.total_attempts,a.last_played_at
    FROM family_page f JOIN game_child_profiles p ON p.parent_id=f.parent_id
    LEFT JOIN LATERAL (SELECT COUNT(*) AS total_attempts,MAX(happened_at) AS last_played_at
      FROM game_attempts WHERE child_id=p.child_id) a ON true
    ORDER BY f.latest DESC,f.parent_id DESC,p.updated_at DESC,p.child_id DESC`, values);
    const familyUpdated = new Map<string, string | Date>();

    // 2. Nhóm theo parent_id (tài khoản gia đình)
    const familiesMap = new Map<string, {
      parentId: string;
      profiles: Array<{
        childId: string;
        name: string;
        avatarId: string;
        acorns: number;
        stars: number;
        completedLevelsCount: number;
        totalAttempts: number;
        lastPlayedAt: string | null;
        updatedAt: string;
      }>;
    }>();

    for (const row of profilesRes.rows) {
      familyUpdated.set(row.parent_id, row.family_updated_at);
      const prof = typeof row.profile === 'string' ? JSON.parse(row.profile) : row.profile;
      const childData = {
        childId: row.child_id,
        name: prof?.nickname || prof?.name || 'Bé',
        avatarId: prof?.chosenAvatarId || 'chibi_bo_superman',
        acorns: Number(prof?.totalAcorns ?? prof?.acorns) || 0,
        stars: Number(prof?.totalStars ?? prof?.stars) || 0,
        completedLevelsCount: Array.isArray(prof?.completedLevels) ? prof.completedLevels.length : 0,
        totalAttempts: Number(row.total_attempts) || 0,
        lastPlayedAt: row.last_played_at ? new Date(Number(row.last_played_at)).toISOString() : null,
        updatedAt: row.updated_at
      };

      if (!familiesMap.has(row.parent_id)) {
        familiesMap.set(row.parent_id, {
          parentId: row.parent_id,
          profiles: []
        });
      }
      familiesMap.get(row.parent_id)!.profiles.push(childData);
    }

    const families = Array.from(familiesMap.values());
    const result = pageResult(families, page, family => ({ at: familyUpdated.get(family.parentId)!, id: family.parentId }));
    const counts = page.enabled ? (await pool.query(`SELECT COUNT(*)::int AS children,
      COUNT(DISTINCT parent_id)::int AS families FROM game_child_profiles`)).rows[0] : null;
    return NextResponse.json({ families: result.rows, pagination: result.pagination,
      totalChildren: counts?.children ?? profilesRes.rows.length,
      totalFamilies: counts?.families ?? families.length });
  } catch (error) {
    console.error('Error fetching learners:', error);
    return NextResponse.json({ error: 'Failed to fetch learners data' }, { status: 500 });
  }
}
