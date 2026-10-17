import {readPublishedRegionMap} from './published-region-map';
import type {Pool,PoolClient} from 'pg';
import {compileContent} from '../../../../packages/shared-types/src/content-runtime';
import {inspectMapPublication} from './region-map-publication';
import {isAuthoredMapRegion,isMapAuthoringRegion,validateRegionMap} from '../../../../packages/shared-types/src/region-map';
import {ORDERED_PLACEMENTS_CTE} from './game-placement';
import {RegionMapConflict,RegionMapNotFound} from './region-map-store';
import {MAP_CONTROL_SCHEMA,readMapControl} from './map-release-control';
export const mapImplemented=(grade:number,region:string)=>grade===1&&['number_forest','addition_village','subtraction_river','shape_city','measurement_mountain','time_castle'].includes(region);
export async function listManagedMaps(db:Pool,grade:number){
 const regions=await db.query('SELECT region_id,name_vi,grade_level,is_active FROM game_region_catalogs WHERE grade_level=$1 ORDER BY order_index,region_id',[grade]);
 const heads=await db.query("SELECT to_regclass('game_region_map_heads') AS table_name");
 // Regions are independent; avoid serial network round trips across all six islands.
 return Promise.all(regions.rows.map(async region=>{
  const [control,count,headResult]=await Promise.all([
   readMapControl(db,region.region_id),
   db.query(`SELECT count(*) FILTER(WHERE NOT p.is_boss AND b.lifecycle_status='published')::int AS regular,
   count(*) FILTER(WHERE p.is_boss AND b.lifecycle_status='published')::int AS bosses
   FROM game_level_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
   JOIN game_blueprint_versions v ON v.version_id=b.active_version_id WHERE p.region_id=$1 AND v.grade_level=$2`,[region.region_id,grade]),
   heads.rows[0]?.table_name?db.query('SELECT draft_revision_id,published_revision_id FROM game_region_map_heads WHERE region_id=$1',[region.region_id]):Promise.resolve(null),
  ]);
  const stats=count.rows[0];
  const head=headResult?.rows[0];
  const implemented=mapImplemented(grade,region.region_id);
  const hasPublished=isAuthoredMapRegion(region.region_id)?!!head?.published_revision_id:implemented&&stats.regular>0;
  let available=implemented&&region.is_active&&hasPublished&&stats.regular>0&&stats.bosses===1&&control?.is_open!==false;
  if(available&&isAuthoredMapRegion(region.region_id)){const snapshot=await readPublishedRegionMap(db,region.region_id);available=snapshot.released&&!!snapshot.map&&snapshot.levels.filter(p=>!p.isBoss).length>=10&&snapshot.levels.filter(p=>p.isBoss).length===1;}
  return {regionId:region.region_id,nameVi:region.name_vi,gradeLevel:grade,implemented,authoringAvailable:grade===1&&isMapAuthoringRegion(region.region_id),
   status:!implemented?'unimplemented':available?'published':'closed',regularCount:stats.regular,bossCount:stats.bosses,
   releaseRevision:control?.revision||0,publishedRevisionId:head?.published_revision_id||null,
   hasDraft:!!head?.draft_revision_id,available};
 }));
}
export function validateMapControl(value:unknown){
 const b=value as Record<string,unknown>;
 if(!b||typeof b!=='object'||Array.isArray(b)||Object.keys(b).some(k=>!['action','expectedRevision'].includes(k))||!['publish','close'].includes(b.action as string)||!Number.isInteger(b.expectedRevision)||(b.expectedRevision as number)<0)throw Error('Chọn xuất bản/đóng và phiên bản trạng thái hiện hành.');
 return b as {action:'publish'|'close';expectedRevision:number};
}
/** Explicit Admin release control; never changes blueprint publication, map history or child progress. */
export async function setManagedMapState(db:Pool,grade:number,regionId:string,input:ReturnType<typeof validateMapControl>,userId:string){
 const client=await db.connect();
 try{
  await client.query('BEGIN');
  const region=(await client.query('SELECT region_id,grade_level,is_active FROM game_region_catalogs WHERE region_id=$1 AND grade_level=$2 FOR UPDATE',[regionId,grade])).rows[0];
  if(!region)throw new RegionMapNotFound('Bản đồ không thuộc lớp đã chọn.');
  if(!mapImplemented(grade,regionId))throw Error('Bản đồ chưa triển khai, chưa thể phát hành.');
  await client.query("SELECT pg_advisory_xact_lock(hashtext('game_map_release_controls'))");
  await client.query(MAP_CONTROL_SCHEMA);
  const current=(await client.query('SELECT revision FROM game_map_release_controls WHERE region_id=$1 FOR UPDATE',[regionId])).rows[0];
  if((current?.revision||0)!==input.expectedRevision)throw new RegionMapConflict('Trạng thái đã đổi. Tải lại trước khi thao tác.');
  if(input.action==='publish'){
   if(!region.is_active)throw Error('Vùng chưa sẵn sàng để phát hành.');
   const placements=await client.query(`WITH ${ORDERED_PLACEMENTS_CTE} SELECT p.placement_id AS "placementId",b.blueprint_id AS "levelId",v.version_id AS "contentVersionId",p.display_order AS "order",v.name_vi AS "nameVi",b.lifecycle_status AS status,p.is_boss AS "isBoss",p.prerequisite_placement_id AS "prerequisiteId",b.mechanic_type AS "mechanicType",v.gameplay_payload AS "gameplayData",v.question_prompt_vi AS "questionPromptVi",b.region_id AS "worldId" FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id JOIN game_blueprint_versions v ON v.version_id=b.active_version_id WHERE p.region_id=$1 AND v.grade_level=$2 ORDER BY p.display_order FOR SHARE OF b,v`,[regionId,grade]);
   if(!placements.rows.some(p=>!p.isBoss)||placements.rows.some(p=>p.status!=='published')||placements.rows.filter(p=>p.isBoss).length!==1||!placements.rows.at(-1)?.isBoss)throw Error('Cần game thường đã xuất bản và đúng một boss cuối tuyến.');
   for(const p of placements.rows)compileContent(p.levelId,p.mechanicType,p.gameplayData,p.questionPromptVi,p.nameVi);
   if(isAuthoredMapRegion(regionId)){
    const exists=await client.query("SELECT to_regclass('game_region_map_heads') AS table_name");
    if(!exists.rows[0]?.table_name)throw Error('Review và xuất bản phiên bản bản đồ trước.');
    const row=(await client.query('SELECT v.* FROM game_region_map_heads h JOIN game_region_map_versions v ON v.revision_id=h.published_revision_id WHERE h.region_id=$1',[regionId])).rows[0];
    if(!row)throw Error('Review và xuất bản phiên bản bản đồ trước.');
    const readiness=inspectMapPublication({revisionId:row.revision_id,regionId,gradeLevel:1,config:validateRegionMap(row.config),createdAt:new Date(row.created_at).toISOString()},placements.rows,true,row.revision_id);
    if(!readiness.ready)throw Error(readiness.reasons.join(' '));
   }
  }
  const result=await client.query(`INSERT INTO game_map_release_controls(region_id,grade_level,is_open,revision,updated_by)
   VALUES($1,$2,$3,1,$4) ON CONFLICT(region_id) DO UPDATE SET is_open=EXCLUDED.is_open,revision=game_map_release_controls.revision+1,updated_by=EXCLUDED.updated_by,updated_at=now() RETURNING revision`,[regionId,grade,input.action==='publish',userId]);
  await client.query('COMMIT');return {revision:result.rows[0].revision};
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
}
