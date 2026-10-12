import {mapReviewPreset,validateMapReviewConfig} from '../packages/shared-types/src/region-map-presets';
import {MAP_PREVIEW_ASSETS,isMapAuthoringRegion,isAuthoredMapRegion,isMapBackgroundReady,MAP_GROUND_BANDS} from '../packages/shared-types/src/region-map';
import seed from '../docs/seed-levels-phase1.json';
import assert from 'node:assert/strict';
import type {Pool} from 'pg';
import {mapImplemented,setManagedMapState,validateMapControl} from '../apps/web/src/lib/map-management';
import {isMapExplicitlyClosed} from '../apps/web/src/lib/map-release-control';
import {RegionMapConflict,RegionMapNotFound} from '../apps/web/src/lib/region-map-store';
assert(mapImplemented(1,'number_forest'));assert(mapImplemented(1,'addition_village'));assert(mapImplemented(1,'subtraction_river'));
for(const grade of [2,3,4,5])assert(!mapImplemented(grade,'subtraction_river'));
assert(mapImplemented(1,'shape_city'));assert(mapImplemented(1,'measurement_mountain'));assert(mapImplemented(1,'time_castle'));
for(const body of [null,{}, {action:'delete',expectedRevision:0},{action:'close',expectedRevision:-1},{action:'close',expectedRevision:0,grade:2}])assert.throws(()=>validateMapControl(body));
for(const region of ['number_forest','addition_village','subtraction_river','shape_city']){
 const preset=mapReviewPreset(region)!;assert.deepEqual(validateMapReviewConfig(preset),preset);assert(MAP_PREVIEW_ASSETS[preset.backgroundAssetId]);
 if(region==='number_forest'||region==='addition_village')assert.throws(()=>validateMapReviewConfig({...preset,layout:{...preset.layout,spacingX:333}}));
}
assert.equal(mapReviewPreset('shape_city')?.regionId,'shape_city');
// Review and draft availability must never grant release to an unfinished island.
assert(isMapAuthoringRegion('measurement_mountain'));assert(isAuthoredMapRegion('measurement_mountain'));
assert(isMapAuthoringRegion('time_castle'));assert(isAuthoredMapRegion('time_castle'));assert(!isMapAuthoringRegion('unknown'));
const mountain=mapReviewPreset('measurement_mountain')!;
assert.deepEqual(validateMapReviewConfig(mountain),mountain);assert(MAP_PREVIEW_ASSETS[mountain.backgroundAssetId]);
assert(isMapBackgroundReady(mountain.backgroundAssetId));
assert(!isMapBackgroundReady('measurement_mountain_path_tile_v1'));
for(const y of mountain.layout.heightPattern){const ground=MAP_GROUND_BANDS.measurement_mountain;assert(y-58>=1080*ground.top);assert(y+80+34<=1080*ground.bottom);}
function db({grade=1,revision=0,exists=true,validPool=false}:{grade?:number;revision?:number;exists?:boolean;validPool?:boolean}={}){
 const calls:{sql:string;args?:unknown[]}[]=[];let released=false;
 const query=async(sql:string,args?:unknown[])=>{
  calls.push({sql,args});
  if(sql.startsWith('SELECT region_id'))return {rows:exists&&args?.[1]===grade?[{region_id:args[0],grade_level:grade,is_active:true}]:[]};
  if(sql.startsWith('SELECT revision'))return {rows:revision?[{revision}]:[]};
  if(sql.startsWith('INSERT INTO game_map_release_controls'))return {rows:[{revision:revision+1}]};
  if(sql.startsWith('WITH'))return {rows:validPool?[seed.levels.find(p=>p.levelId==='nf_001'),seed.levels.find(p=>p.levelId==='nf_010')].map((p:any,i)=>({placementId:'p'+i,levelId:p.levelId,contentVersionId:'v'+i,order:i+1,nameVi:p.nameVi,status:'published',isBoss:i===1,prerequisiteId:null,mechanicType:p.mechanicType,gameplayData:p.gameplayData,questionPromptVi:p.questionPromptVi,worldId:'number_forest'})):[]};
  if(sql.includes('to_regclass'))return {rows:[{table_name:'game_map_release_controls'}]};
  if(sql.startsWith('SELECT * FROM game_map_release_controls'))return {rows:[{is_open:false}]};
  return {rows:[]};
 };
 return {calls,pool:{query,connect:async()=>({query,release:()=>{released=true;}})} as unknown as Pool,get released(){return released;}};
}
async function main(){
 const unfinished=db();await assert.rejects(setManagedMapState(unfinished.pool,1,'measurement_mountain',{action:'publish',expectedRevision:0},'admin'));
 assert.equal(unfinished.calls.at(-1)?.sql,'ROLLBACK');assert(!unfinished.calls.some(c=>c.sql.startsWith('INSERT')||c.sql.startsWith('UPDATE')));
 const closed=db();assert.deepEqual(await setManagedMapState(closed.pool,1,'subtraction_river',validateMapControl({action:'close',expectedRevision:0}),'admin'),{revision:1});
 assert.equal(closed.calls.at(-1)?.sql,'COMMIT');assert(closed.released);
 assert(!closed.calls.some(c=>/DELETE|UPDATE game_blueprints|UPDATE child|UPDATE game_region_map_heads|UPDATE game_region_catalogs/.test(c.sql)));
 assert(await isMapExplicitlyClosed(closed.pool,'subtraction_river'));
 const opened=db({validPool:true});await setManagedMapState(opened.pool,1,'number_forest',{action:'publish',expectedRevision:0},'admin');assert.equal(opened.calls.find(c=>c.sql.startsWith('INSERT INTO game_map_release_controls'))?.args?.[2],true);assert.equal(opened.calls.at(-1)?.sql,'COMMIT');
 const conflict=db({revision:2});await assert.rejects(setManagedMapState(conflict.pool,1,'addition_village',{action:'close',expectedRevision:1},'admin'),RegionMapConflict);assert.equal(conflict.calls.at(-1)?.sql,'ROLLBACK');
 const wrong=db();await assert.rejects(setManagedMapState(wrong.pool,2,'number_forest',{action:'close',expectedRevision:0},'admin'),RegionMapNotFound);
 const future=db({grade:2});await assert.rejects(setManagedMapState(future.pool,2,'future_map',{action:'publish',expectedRevision:0},'admin'));assert(!future.calls.some(c=>c.sql.startsWith('INSERT')));
 const missing=db();await assert.rejects(setManagedMapState(missing.pool,1,'number_forest',{action:'publish',expectedRevision:0},'admin'));assert.equal(missing.calls.at(-1)?.sql,'ROLLBACK');
 console.log('PASS: class scope 1–5, unimplemented release blocked, explicit close preserves map/game/profile history, release CAS, rollback/release, invalid input and missing published pool rejected. Mock DB only.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
