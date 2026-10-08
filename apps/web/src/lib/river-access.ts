import type {ChildProfile} from '@math-for-kids/shared-types';
import {pool} from './pool';
import {readPublishedRegionMap} from './published-region-map';
import {hasIslandEasterEggAccess} from '../../../../packages/shared-types/src/island-easter-egg';
import {MAP_PREDECESSORS,type AuthoredMapRegionId} from '../../../../packages/shared-types/src/region-map';
export async function hasAuthoredRegionAccess(profile:ChildProfile,regionId:AuthoredMapRegionId){
 if(!pool)return false;
 const snapshot=await readPublishedRegionMap(pool,regionId);
 if(!snapshot.released||snapshot.levels.filter(p=>p.isBoss).length!==1||snapshot.levels.filter(p=>!p.isBoss).length<10)return false;
 if(profile.isFastTrackEnabled||hasIslandEasterEggAccess(profile,regionId))return true;
 const bosses=await pool.query(`SELECT b.blueprint_id FROM game_level_placements p
   JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
   JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
   WHERE p.region_id=$1 AND b.region_id=p.region_id AND p.is_boss=true
   AND b.lifecycle_status='published' AND v.grade_level=1`,[MAP_PREDECESSORS[regionId]]);
 return bosses.rows.some(row=>profile.completedLevels.includes(row.blueprint_id));
}

/** Compatibility entry point for existing River callers. */
export const hasRiverAccess=(profile:ChildProfile)=>hasAuthoredRegionAccess(profile,'subtraction_river');
