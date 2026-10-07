import type {ChildProfile} from '@math-for-kids/shared-types';
import {pool} from './pool';
import {readPublishedRegionMap} from './published-region-map';
import {hasIslandEasterEggAccess} from '../../../../packages/shared-types/src/island-easter-egg';
export async function hasRiverAccess(profile:ChildProfile){
 if(!pool)return false;
 const snapshot=await readPublishedRegionMap(pool,'subtraction_river');
 if(!snapshot.released||snapshot.levels.filter(p=>p.isBoss).length!==1||snapshot.levels.filter(p=>!p.isBoss).length<10)return false;
 if(profile.isFastTrackEnabled||hasIslandEasterEggAccess(profile,'subtraction_river'))return true;
 const bosses=await pool.query(`SELECT b.blueprint_id FROM game_level_placements p
   JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
   JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
   WHERE p.region_id='addition_village' AND b.region_id=p.region_id AND p.is_boss=true
   AND b.lifecycle_status='published' AND v.grade_level=1`);
 return bosses.rows.some(row=>profile.completedLevels.includes(row.blueprint_id));
}
