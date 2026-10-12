import {isMapExplicitlyClosed} from './map-release-control';
import {createHash} from 'node:crypto';
import type {Pool} from 'pg';
import {isMapRegionId,validateRegionMap,isMapBackgroundReady,type MapRegionId} from '../../../../packages/shared-types/src/region-map';
import {validateRegionMapSnapshot,type RegionMapSnapshot,type PublishedMapLevel} from '../../../../packages/shared-types/src/region-map-snapshot';
import {RegionMapNotFound} from './region-map-store';
import {ORDERED_PLACEMENTS_CTE} from './game-placement';
/** A runtime release capability, independent of authoring-region active and child unlock. */
export const REGION_MAP_RUNTIME_RELEASED:Readonly<Partial<Record<MapRegionId,boolean>>>={subtraction_river:true,shape_city:true,measurement_mountain:true,time_castle:true};
function snapshot(regionId:MapRegionId,map:RegionMapSnapshot['map'],levels:PublishedMapLevel[]):RegionMapSnapshot{
 const catalogRevisionId=createHash('sha256').update(JSON.stringify({regionId,gradeLevel:1,mapRevisionId:map?.revisionId||null,levels})).digest('hex');
 return validateRegionMapSnapshot({schemaVersion:1,source:'database',regionId,gradeLevel:1,released:!!map,map,catalogRevisionId,levels},regionId);
}
/** One repeatable-read snapshot for map and live published placements. GET never provisions/repairs/publishes. */
export async function readPublishedRegionMap(db:Pool,regionId:string):Promise<RegionMapSnapshot>{
 if(!isMapRegionId(regionId))throw new RegionMapNotFound('Vùng bản đồ không hợp lệ.');
 const client=await db.connect();
 try{
  await client.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
  const region=await client.query('SELECT region_id,is_active FROM game_region_catalogs WHERE region_id=$1 AND grade_level=1',[regionId]);
  if(!region.rowCount)throw new RegionMapNotFound('Vùng Lớp 1 chưa có trong Admin.');
  let result=snapshot(regionId,null,[]);
  if(region.rows[0].is_active&&REGION_MAP_RUNTIME_RELEASED[regionId]&&!await isMapExplicitlyClosed(client,regionId)){
   const exists=await client.query("SELECT to_regclass('game_region_map_heads') AS table_name");
   if(exists.rows[0]?.table_name){
    const head=await client.query(`SELECT v.* FROM game_region_map_heads h JOIN game_region_map_versions v ON v.revision_id=h.published_revision_id WHERE h.region_id=$1 AND v.region_id=$1 AND v.grade_level=1`,[regionId]);
    const row=head.rows[0];
    if(row){
     const config=validateRegionMap(row.config);
     if(config.regionId!==regionId)throw Error('Published map region mismatch');
     if(isMapBackgroundReady(config.backgroundAssetId)){
      const map={revisionId:row.revision_id,regionId,gradeLevel:1 as const,config,createdAt:new Date(row.created_at).toISOString()};
      const levels=await client.query(`WITH ${ORDERED_PLACEMENTS_CTE}
       SELECT p.placement_id AS "placementId",b.blueprint_id AS "levelId",v.version_id AS "contentVersionId",p.region_id AS "worldId",
       p.display_order AS "order",v.name_vi AS "nameVi",p.is_boss AS "isBoss",b.lifecycle_status AS status,
       v.grade_level AS "gradeLevel",v.version_number AS version,v.cognitive_level AS "cognitiveLevel",v.cognitive_label_vi AS "cognitiveLabelVi",v.symbol,v.topic,v.topic_number AS "topicNumber",v.target_skill_id AS "targetSkillId",
       b.mechanic_type AS "mechanicType",v.question_prompt_vi AS "questionPromptVi",v.gameplay_payload AS "gameplayData",
       v.campaign_config AS "campaignConfig",v.star_thresholds AS "starThresholds",v.deterministic_validation AS "deterministicValidation",p.prerequisite_placement_id AS "prerequisiteId"
       FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
       WHERE p.region_id=$1 AND b.region_id=$1 AND v.grade_level=1 AND b.lifecycle_status='published' ORDER BY p.display_order`,[regionId]);
      // Empty is an authoritative success: never resurrect hidden/deleted games or source seeds.
      result=snapshot(regionId,map,levels.rows);
     }
    }
   }
  }
  await client.query('COMMIT');return result;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
