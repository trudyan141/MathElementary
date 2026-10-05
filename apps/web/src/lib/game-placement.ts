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

export class PlacementOrderError extends Error {}

/** Explicit editor action; caller locks placements before locking the blueprint. */
export async function setGamePlacementOrder(client: Pick<PoolClient, 'query'>, blueprintId: string, regionId: string, gradeLevel: number, order: number) {
  const existing = (await client.query('SELECT * FROM game_level_placements WHERE blueprint_id=$1 ORDER BY placement_id', [blueprintId])).rows;
  if (existing.length > 1) throw new PlacementOrderError('Màn có nhiều placement. Hãy chỉnh từng placement trong trình biên soạn bản đồ.');
  if (existing[0] && existing[0].region_id !== regionId) throw new PlacementOrderError('Đổi thứ tự trong vùng hiện tại trước; chuyển placement sang vùng khác cần thao tác riêng.');
  const rows = (await client.query(`SELECT p.placement_id,p.order_index,v.grade_level,b.lifecycle_status
    FROM game_level_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
    JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
    WHERE p.region_id=$1 ORDER BY p.order_index,p.placement_id`, [regionId])).rows;
  const current = existing[0];
  // Reorder within the selected grade; other grades retain their relative slots.
  const slots = rows.filter(row => row.grade_level === gradeLevel && row.lifecycle_status !== 'deleted');
  const peers = slots.filter(row => row.placement_id !== current?.placement_id);
  const target = Math.min(order, peers.length + 1);
  if (!current) throw new PlacementOrderError('Màn chưa được gắn vào bản đồ. Hãy gắn placement trước khi đổi thứ tự.');
  peers.splice(target - 1, 0, current);
  let next = 0;
  const ordered = rows.map(row => row.grade_level === gradeLevel && row.lifecycle_status !== 'deleted' ? peers[next++] : row);
  // UNIQUE(region_id,order_index) is immediate; park all slots before assigning positives.
  await client.query('UPDATE game_level_placements SET order_index=-order_index WHERE region_id=$1', [regionId]);
  for (const [index, placement] of ordered.entries()) {
    await client.query('UPDATE game_level_placements SET order_index=$2 WHERE placement_id=$1', [placement.placement_id,index + 1]);
  }
  return target;
}
