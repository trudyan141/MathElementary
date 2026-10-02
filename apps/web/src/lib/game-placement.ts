import type { PoolClient } from 'pg';

/** Caller holds a transaction and the placement lock; identities/history stay stable. */
export async function removeGamePlacements(client: Pick<PoolClient, 'query'>, blueprintId: string) {
  const placements = await client.query(
    'SELECT placement_id, region_id, prerequisite_placement_id FROM game_level_placements WHERE blueprint_id=$1 ORDER BY region_id,order_index',
    [blueprintId],
  );
  for (const placement of placements.rows) {
    await client.query(
      'UPDATE game_level_placements SET prerequisite_placement_id=$1 WHERE prerequisite_placement_id=$2',
      [placement.prerequisite_placement_id, placement.placement_id],
    );
    await client.query('DELETE FROM game_level_placements WHERE placement_id=$1', [placement.placement_id]);
  }
  const regions = [...new Set<string>(placements.rows.map(p => p.region_id))];
  for (const regionId of regions) {
    // Temporary negatives avoid the immediate UNIQUE(region_id,order_index) constraint.
    await client.query(`WITH ranked AS (
      SELECT placement_id, ROW_NUMBER() OVER (ORDER BY order_index,placement_id)::int AS ordinal
      FROM game_level_placements WHERE region_id=$1
    ) UPDATE game_level_placements p SET order_index=-ranked.ordinal
      FROM ranked WHERE p.placement_id=ranked.placement_id`, [regionId]);
    await client.query('UPDATE game_level_placements SET order_index=-order_index WHERE region_id=$1', [regionId]);
    await client.query(`UPDATE game_region_catalogs SET total_core_levels=(
      SELECT count(*) FROM game_level_placements WHERE region_id=$1
    ) WHERE region_id=$1`, [regionId]);
  }
}

/** One ordinal for Admin and Game; rank before publication/filter/pagination. */
export const ORDERED_PLACEMENTS_CTE = `ordered_placements AS (
  SELECT p.*, ROW_NUMBER() OVER (PARTITION BY p.region_id,v.grade_level ORDER BY p.order_index,p.placement_id)::int AS display_order
  FROM game_level_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
  JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
  WHERE b.lifecycle_status!='deleted'
)`;
