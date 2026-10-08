import { randomUUID } from 'node:crypto';
import type { Pool, PoolClient } from 'pg';
import { isMapRegionId, isAuthoredMapRegion, validateRegionMap, type RegionMapRevision } from '../../../../packages/shared-types/src/region-map';
import { ORDERED_PLACEMENTS_CTE } from './game-placement';

export class RegionMapConflict extends Error {}
export class RegionMapNotFound extends Error {}
export const REGION_MAP_SCHEMA = `
CREATE TABLE IF NOT EXISTS game_region_map_versions (
  revision_id text PRIMARY KEY,
  region_id text NOT NULL REFERENCES game_region_catalogs(region_id),
  grade_level int NOT NULL CHECK (grade_level = 1),
  config jsonb NOT NULL,
  created_by text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS game_region_map_heads (
  region_id text PRIMARY KEY REFERENCES game_region_catalogs(region_id),
  draft_revision_id text REFERENCES game_region_map_versions(revision_id),
  published_revision_id text REFERENCES game_region_map_versions(revision_id)
);`;
/** An explicit authoring save provisions only this additive map schema. No existing content is seeded/edited. */
async function prepare(client: PoolClient) {
  await client.query("SELECT pg_advisory_xact_lock(hashtext('game_region_map_schema'))");
  await client.query(REGION_MAP_SCHEMA);
}
function revision(row: any): RegionMapRevision | null {
  return row?.revision_id ? {revisionId: row.revision_id, regionId: row.region_id, gradeLevel: 1,
    config: validateRegionMap(row.config), createdAt: new Date(row.created_at).toISOString()} : null;
}
export async function readMapAuthoring(db: Pool, regionId: string) {
  if (!isMapRegionId(regionId)) throw new RegionMapNotFound('Không có vùng bản đồ này.');
  const region = await db.query('SELECT region_id,name_vi,grade_level,is_active FROM game_region_catalogs WHERE region_id=$1 AND grade_level=1', [regionId]);
  if (!region.rowCount) throw new RegionMapNotFound('Vùng Lớp 1 chưa được cấu hình trong Admin.');
  // GET does not provision schema or activate the region.
  const exists = await db.query("SELECT to_regclass('game_region_map_heads') AS table_name");
  let draft: RegionMapRevision | null = null, publishedRevisionId: string | null = null;
  if (exists.rows[0]?.table_name) {
    const result = await db.query(`SELECT v.*,h.published_revision_id FROM game_region_map_heads h
      LEFT JOIN game_region_map_versions v ON v.revision_id=h.draft_revision_id WHERE h.region_id=$1`, [regionId]);
    draft = revision(result.rows[0]); publishedRevisionId = result.rows[0]?.published_revision_id || null;
  }
  const placements = await db.query(`WITH ${ORDERED_PLACEMENTS_CTE}
    SELECT p.placement_id AS "placementId",b.blueprint_id AS "levelId",v.version_id AS "contentVersionId",
      p.display_order AS "order",v.name_vi AS "nameVi",b.lifecycle_status AS status,p.is_boss AS "isBoss",
      p.prerequisite_placement_id AS "prerequisiteId",b.mechanic_type AS "mechanicType",v.gameplay_payload AS "gameplayData",
      v.question_prompt_vi AS "questionPromptVi",b.region_id AS "worldId"
    FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
    JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
    WHERE p.region_id=$1 AND v.grade_level=1 ORDER BY p.display_order`, [regionId]);
  return {region: region.rows[0], draft, publishedRevisionId, placements: placements.rows};
}
/** Explicit editor action only: authoring availability does not release the runtime. */
export async function enableRiverAuthoring(db: Pool, regionId: string) {
  if (!isAuthoredMapRegion(regionId)) throw new RegionMapNotFound('Vùng chưa triển khai biên soạn bản đồ.');
  const result = await db.query(`UPDATE game_region_catalogs SET is_active=true
    WHERE region_id=$1 AND grade_level=1 RETURNING region_id,is_active`, [regionId]);
  if (!result.rowCount) throw new RegionMapNotFound('Vùng Lớp 1 chưa được cấu hình trong Admin.');
  return result.rows[0];
}
export async function saveMapDraft(db: Pool, regionId: string, body: unknown, userId: string) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Thiếu cấu hình bản đồ.');
  const input = body as Record<string, unknown>;
  if (Object.keys(input).some(k => !['config', 'expectedRevisionId'].includes(k))) throw new Error('Chỉ được lưu cấu hình bản nháp.');
  const config = validateRegionMap(input.config);
  if (config.regionId !== regionId) throw new Error('Cấu hình không thuộc vùng đang sửa.');
  if (input.expectedRevisionId !== null && typeof input.expectedRevisionId !== 'string') throw new Error('Thiếu revision gốc để tránh ghi đè thay đổi.');
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    // Lock the existing region first: serializes first save + DDL without a duplicate head race.
    const found = await client.query('SELECT region_id FROM game_region_catalogs WHERE region_id=$1 AND grade_level=1 FOR UPDATE', [regionId]);
    if (!found.rowCount) throw new RegionMapNotFound('Vùng Lớp 1 chưa được cấu hình trong Admin.');
    await prepare(client);
    const current = await client.query('SELECT draft_revision_id FROM game_region_map_heads WHERE region_id=$1 FOR UPDATE', [regionId]);
    const expected = current.rows[0]?.draft_revision_id || null;
    if (expected !== input.expectedRevisionId) throw new RegionMapConflict('Bản đồ đã được sửa ở phiên khác. Tải lại trước khi lưu.');
    const id = randomUUID();
    const inserted = await client.query(`INSERT INTO game_region_map_versions(revision_id,region_id,grade_level,config,created_by)
      VALUES($1,$2,1,$3::jsonb,$4) RETURNING *`, [id, regionId, JSON.stringify(config), userId]);
    await client.query(`INSERT INTO game_region_map_heads(region_id,draft_revision_id) VALUES($1,$2)
      ON CONFLICT(region_id) DO UPDATE SET draft_revision_id=EXCLUDED.draft_revision_id`, [regionId,id]);
    await client.query('COMMIT');
    return revision(inserted.rows[0])!;
  } catch (error) { await client.query('ROLLBACK'); throw error; }
  finally { client.release(); }
}
