import {mapReviewPreset} from '../packages/shared-types/src/region-map-presets';
import assert from 'node:assert/strict';
import type {Pool} from 'pg';
import {newRiverMapDraft,RIVER_MAP_ASSETS} from '../packages/shared-types/src/region-map';
import {validateRegionMapSnapshot,type RegionMapSnapshot} from '../packages/shared-types/src/region-map-snapshot';
import {readPublishedRegionMap,REGION_MAP_RUNTIME_RELEASED} from '../apps/web/src/lib/published-region-map';
import {RegionMapSnapshotClient} from '../apps/game/src/services/regionMapSnapshot';
const region='subtraction_river',config={...newRiverMapDraft(),backgroundAssetId:'subtraction_river_path_tile_v4'};
const level={placementId:'p1',levelId:'g1',contentVersionId:'v1',worldId:region,order:1,nameVi:'Trạm',isBoss:false,gradeLevel:1 as const,version:1,status:'published' as const,mechanicType:'story',questionPromptVi:'Còn mấy?',gameplayData:{},campaignConfig:{},starThresholds:{},deterministicValidation:{},prerequisiteId:null};
const ready:RegionMapSnapshot={schemaVersion:1,source:'database',regionId:region,gradeLevel:1,released:true,map:{revisionId:'map-published',regionId:region,gradeLevel:1,config,createdAt:'2026-10-05T00:00:00Z'},catalogRevisionId:'cat1',levels:[level]};
const empty={...ready,catalogRevisionId:'cat2',levels:[]};
const closed:RegionMapSnapshot={...ready,released:false,map:null,levels:[]};
function db({active=true,map=true,levels=[level],error=false,closedByAdmin=false,mapConfig=config}: {mapConfig?:typeof config;closedByAdmin?:boolean;active?:boolean;map?:boolean;levels?:any[];error?:boolean}={}){
 const calls:string[]=[];let released=0;
 const query=async(sql:string)=>{calls.push(sql);if(error&&sql.startsWith('SELECT'))throw Error('storage');
  if(sql.startsWith('SELECT region_id'))return {rowCount:1,rows:[{region_id:region,is_active:active}]};
  if(sql.includes('to_regclass'))return {rows:[{table_name:'game_region_map_heads'}]};
  if(sql.startsWith('SELECT * FROM game_map_release_controls'))return {rows:closedByAdmin?[{is_open:false}]:[]};
  if(sql.includes('JOIN game_region_map_versions'))return {rows:map?[{revision_id:'map-published',config:mapConfig,created_at:ready.map!.createdAt}]:[]};
  if(sql.startsWith('WITH'))return {rows:levels};return {rows:[]};
 };
 return {pool:{connect:async()=>({query,release:()=>released++})} as unknown as Pool,calls,get released(){return released;}};
}
async function main(){
 // Released capability still requires a real published map and respects Admin close.
 const mountain=db({mapConfig:mapReviewPreset('measurement_mountain')!,levels:[{...level,worldId:'measurement_mountain'}]});
 const mountainSnapshot=await readPublishedRegionMap(mountain.pool,'measurement_mountain');
 assert.equal(mountainSnapshot.released,true);assert.equal(mountainSnapshot.map!.config.regionId,'measurement_mountain');assert.equal(mountainSnapshot.levels[0].contentVersionId,'v1');
 const missingMountain=db({map:false});assert.equal((await readPublishedRegionMap(missingMountain.pool,'measurement_mountain')).released,false);
 const closedMountain=db({closedByAdmin:true});assert.equal((await readPublishedRegionMap(closedMountain.pool,'measurement_mountain')).released,false);
 assert(!mountain.calls.some(sql=>/INSERT|UPDATE|CREATE|DELETE|ALTER/.test(sql)));
 assert.deepEqual(validateRegionMapSnapshot(ready,region),ready);
 for(const invalid of [{...ready,source:'seed'},{...ready,gradeLevel:2},{...ready,map:{...ready.map,regionId:'number_forest'}},{...closed,levels:[level]},{...ready,levels:[level,{...level,placementId:'p2'}]},{...ready,levels:[{...level,gradeLevel:2}]}])assert.throws(()=>validateRegionMapSnapshot(invalid,region));
 const capability=REGION_MAP_RUNTIME_RELEASED as Record<string,boolean>,originalRuntime=capability[region];capability[region]=false;
 const locked=db();assert.equal((await readPublishedRegionMap(locked.pool,region)).released,false);assert.ok(!locked.calls.some(s=>s.includes('JOIN game_region_map_versions')));
 capability[region]=true;
 try{
  const seam=db();assert.equal((await readPublishedRegionMap(seam.pool,region)).released,false);assert.ok(!seam.calls.some(s=>s.startsWith('WITH')));
  RIVER_MAP_ASSETS[config.backgroundAssetId].nativeSeamReady=true;
  try{
   const adminClosed=db({closedByAdmin:true});assert.equal((await readPublishedRegionMap(adminClosed.pool,region)).released,false);assert(!adminClosed.calls.some(s=>s.includes('JOIN game_region_map_versions')));
   const enabled=db();const a=await readPublishedRegionMap(enabled.pool,region);assert.equal(a.released,true);assert.equal(a.map!.revisionId,'map-published');assert.equal(a.levels[0].contentVersionId,'v1');
   assert.equal(enabled.calls[0],'BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');assert.equal(enabled.calls.at(-1),'COMMIT');assert.equal(enabled.released,1);
   assert.ok(enabled.calls.some(s=>s.includes("b.lifecycle_status='published'")));assert.ok(!enabled.calls.some(s=>/INSERT|UPDATE|CREATE|DELETE|ALTER/.test(s)));
   const removed=db({levels:[]});const b=await readPublishedRegionMap(removed.pool,region);assert.equal(b.levels.length,0);assert.notEqual(a.catalogRevisionId,b.catalogRevisionId);
   const repeat=db();assert.equal(a.catalogRevisionId,(await readPublishedRegionMap(repeat.pool,region)).catalogRevisionId);
   const draftOnly=db({map:false});assert.equal((await readPublishedRegionMap(draftOnly.pool,region)).released,false);
   const inactive=db({active:false});assert.equal((await readPublishedRegionMap(inactive.pool,region)).released,false);
   const broken=db({error:true});await assert.rejects(readPublishedRegionMap(broken.pool,region));assert.equal(broken.calls.at(-1),'ROLLBACK');assert.equal(broken.released,1);
  }finally{RIVER_MAP_ASSETS[config.backgroundAssetId].nativeSeamReady=false;}
 }finally{capability[region]=originalRuntime;}
 const cityConfig=mapReviewPreset('shape_city')!,cityAsset=RIVER_MAP_ASSETS[cityConfig.backgroundAssetId],oldCitySeam=cityAsset.nativeSeamReady,oldApproval=cityAsset.repeatApproved;
 cityAsset.nativeSeamReady=false;cityAsset.repeatApproved=false;
 assert(!(await readPublishedRegionMap(db({mapConfig:cityConfig}).pool,'shape_city')).released,'City candidate cannot deliver a released snapshot');
 cityAsset.repeatApproved=true;assert.equal(cityAsset.nativeSeamReady,false,'Approval does not certify identical edges');
 try{
  const cityLevel={...level,worldId:'shape_city'};
  const city=await readPublishedRegionMap(db({mapConfig:cityConfig,levels:[cityLevel]}).pool,'shape_city');
  assert(city.released);assert.equal(city.map?.config.regionId,'shape_city');assert.equal(city.levels[0].contentVersionId,'v1');
  const removed=await readPublishedRegionMap(db({mapConfig:cityConfig,levels:[]}).pool,'shape_city');
  assert.equal(removed.levels.length,0);assert.notEqual(removed.catalogRevisionId,city.catalogRevisionId,'Removal is authoritative and changes fingerprint');
  assert(!(await readPublishedRegionMap(db({mapConfig:cityConfig,closedByAdmin:true}).pool,'shape_city')).released);
 }finally{cityAsset.nativeSeamReady=oldCitySeam;cityAsset.repeatApproved=oldApproval;}
 const castleConfig=mapReviewPreset('time_castle')!;
 const castle=await readPublishedRegionMap(db({mapConfig:castleConfig,levels:[{...level,worldId:'time_castle'}]}).pool,'time_castle');
 assert(castle.released);assert.equal(castle.map?.config.regionId,'time_castle');assert.equal(castle.levels[0].contentVersionId,'v1');
 assert(! (await readPublishedRegionMap(db({mapConfig:castleConfig,map:false}).pool,'time_castle')).released,'Source capability cannot substitute for a published head');
 assert(! (await readPublishedRegionMap(db({mapConfig:castleConfig,closedByAdmin:true}).pool,'time_castle')).released,'Admin close remains authoritative');
 const emptyCastle=await readPublishedRegionMap(db({mapConfig:castleConfig,levels:[]}).pool,'time_castle');
 assert.equal(emptyCastle.levels.length,0);assert.notEqual(emptyCastle.catalogRevisionId,castle.catalogRevisionId);
 const disk=new Map<string,string>(),storage={getItem:(k:string)=>disk.get(k)||null,setItem:(k:string,v:string)=>{disk.set(k,v);},removeItem:(k:string)=>{disk.delete(k);}};
 let now=0,calls=0,resolve!:(v:unknown)=>void;
 const client=new RegionMapSnapshotClient(async()=>{calls++;return new Promise(r=>{resolve=r;});},storage,()=>now);
 const p=client.read(region),q=client.read(region);await Promise.resolve();assert.equal(calls,1);resolve(ready);assert.deepEqual(await p,ready);await q;
 let fresh:RegionMapSnapshot|undefined;const cached=await client.read(region,{alive:()=>true,fresh:v=>{fresh=v;}});assert.deepEqual(cached,ready);resolve(empty);await new Promise(r=>setTimeout(r,0));assert.equal(fresh!.levels.length,0);assert.equal(client.peek(region)!.levels.length,0);
 const reload=new RegionMapSnapshotClient(async()=>closed,storage,()=>now);assert.equal(reload.peek(region)!.levels.length,0);await reload.read(region);await new Promise(r=>setTimeout(r,0));assert.equal(reload.peek(region)!.released,false);
 let freshResolved=false;
 const forceFresh=new RegionMapSnapshotClient(async()=>new Promise(r=>{resolve=r;}),storage,()=>now);
 assert.equal(forceFresh.peek(region)!.released,false);
 const waiting=forceFresh.read(region,{alive:()=>true,waitForFresh:true}).then(value=>{freshResolved=true;return value;});
 await Promise.resolve();assert.equal(freshResolved,false,'Unlock waits instead of returning a cached closed snapshot');
 resolve(ready);assert.equal((await waiting).released,true,'Fresh publication replaces the stale negative');
 now=30001;assert.equal(reload.peek(region),null);assert.equal(new RegionMapSnapshotClient(async()=>ready,storage,()=>now).peek(region),null);
 const stale=new RegionMapSnapshotClient(async()=>new Promise(r=>{resolve=r;}),storage,()=>now);const old=stale.read(region);await Promise.resolve();stale.clear();resolve(ready);await assert.rejects(old);assert.equal(stale.peek(region),null);assert.equal(disk.size,0);
 let alive=true,observed=0;now=0;const guarded=new RegionMapSnapshotClient(async()=>ready,storage,()=>now);await guarded.read(region);const guardedCached=guarded.read(region,{alive:()=>alive,fresh:()=>observed++});alive=false;await guardedCached;await new Promise(r=>setTimeout(r,0));assert.equal(observed,0);
 const corrupt=new RegionMapSnapshotClient(async()=>({...ready,regionId:'number_forest'}),storage,()=>now);assert.deepEqual(corrupt.peek(region),ready);await corrupt.read(region);await new Promise(r=>setTimeout(r,0));assert.deepEqual(corrupt.peek(region),ready);
 let timeoutSignal:AbortSignal|undefined;const timeout=new RegionMapSnapshotClient(async(_r,signal)=>{timeoutSignal=signal;return new Promise(()=>{});});await assert.rejects(timeout.read(region),/timed out/);assert.equal(timeoutSignal!.aborted,true);
 console.log('PASS: public read-only repeatable-read/published pointer/release and seam gates, stable catalog fingerprint/authoritative empty/rollback; Admin provenance, 30s memory+disk TTL, dedupe, empty replacement, unrelease replacement, scene guard, clear-epoch protection, corrupt-response preservation and actual8s abort timeout. Mock DB/network only.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
