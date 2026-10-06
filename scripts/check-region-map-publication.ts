import assert from 'node:assert/strict';
import type {Pool} from 'pg';
import {newRiverMapDraft,RIVER_MAP_ASSETS,type RegionMapRevision} from '../packages/shared-types/src/region-map';
import {REGION_MAP_RUNTIME_RELEASED} from '../apps/web/src/lib/published-region-map';
import {inspectMapPublication,publishRegionMap,placementFingerprint,validatePublishMapInput,MapPublicationBlocked,type PublicationPlacement} from '../apps/web/src/lib/region-map-publication';
import {RegionMapConflict} from '../apps/web/src/lib/region-map-store';
const region='subtraction_river',config={...newRiverMapDraft(),backgroundAssetId:'subtraction_river_path_tile_v4'};
const draft:RegionMapRevision={revisionId:'map1',regionId:region,gradeLevel:1,config,createdAt:'2026-10-05T00:00:00Z'};
const placements:PublicationPlacement[]=Array.from({length:15},(_,i)=>({placementId:`p${i+1}`,levelId:`g${i+1}`,contentVersionId:`v${i+1}`,order:i+1,nameVi:`Trạm ${i+1}`,status:'published',isBoss:i===14,prerequisiteId:i?`p${i}`:null,mechanicType:'tap_count',gameplayData:{targetCount:3,objectType:'apple'},questionPromptVi:'Đếm quả',worldId:region}));
const input={expectedDraftRevisionId:'map1',expectedPublishedRevisionId:null,expectedCatalogFingerprint:placementFingerprint(placements),manualQaConfirmed:true};
function db({rows=placements,head='map1',serialization=false}: {rows?:PublicationPlacement[];head?:string;serialization?:boolean}={}){
 const calls:string[]=[];let releases=0,connects=0;
 const query=async(sql:string)=>{calls.push(sql);
  if(sql.startsWith('SELECT region_id'))return {rowCount:1,rows:[{region_id:region,is_active:true}]};
  if(sql.includes('to_regclass'))return {rows:[{table_name:'game_region_map_heads'}]};
  if(sql.startsWith('SELECT draft_revision_id'))return {rows:[{draft_revision_id:head,published_revision_id:null}]};
  if(sql.startsWith('SELECT * FROM game_region_map_versions'))return {rows:[{revision_id:'map1',config,created_at:draft.createdAt}]};
  if(sql.startsWith('WITH'))return {rows};
  if(serialization&&sql.startsWith('UPDATE'))throw Object.assign(Error('conflict'),{code:'40001'});
  return {rows:[]};
 };
 return {pool:{connect:async()=>{connects++;return {query,release:()=>releases++};}} as unknown as Pool,calls,get releases(){return releases;},get connects(){return connects;}};
}
async function main(){
 assert.throws(()=>validatePublishMapInput({...input,manualQaConfirmed:false}));
 assert.throws(()=>validatePublishMapInput({...input,activateRegion:true}));
 const invalid=db();await assert.rejects(publishRegionMap(invalid.pool,region,{...input,manualQaConfirmed:false}));assert.equal(invalid.connects,0);
 assert.equal(inspectMapPublication(draft,placements,true,null).ready,false);
 const blocked=db();await assert.rejects(publishRegionMap(blocked.pool,region,input),MapPublicationBlocked);assert.equal(blocked.calls.at(-1),'ROLLBACK');assert.equal(blocked.releases,1);assert.ok(!blocked.calls.some(s=>s.startsWith('UPDATE')));
 const runtime=REGION_MAP_RUNTIME_RELEASED as Record<string,boolean>,originalRuntime=runtime[region];runtime[region]=true;RIVER_MAP_ASSETS[config.backgroundAssetId].nativeSeamReady=true;
 try{
  const before=JSON.stringify(placements);assert.equal(inspectMapPublication(draft,placements,true,null).ready,true);assert.equal(JSON.stringify(placements),before);
  for(const count of [11,14,19]){const rows=Array.from({length:count},(_,i)=>({...placements[0],placementId:'dynamic-'+i,levelId:'dynamic-game-'+i,order:i+1,isBoss:i===count-1,prerequisiteId:i?'dynamic-'+(i-1):null}));assert.equal(inspectMapPublication(draft,rows,true,null).ready,true,'Published catalog size is dynamic');}
  const variants=[placements.slice(0,14),placements.map(p=>({...p,isBoss:false})),placements.map((p,i)=>({...p,status:i===1?'hidden':p.status})),placements.map((p,i)=>({...p,prerequisiteId:i===0?'p2':p.prerequisiteId})),placements.map((p,i)=>({...p,gameplayData:i===0?{targetCount:-1}:p.gameplayData}))];
  for(const rows of variants)assert.equal(inspectMapPublication(draft,rows,true,null).ready,false);
  assert.equal(inspectMapPublication({...draft,config:{...config,layout:{...config.layout,heightPattern:[800]}}},placements,true,null).ready,false);
  assert.equal(inspectMapPublication(draft,placements,false,null).ready,false);
  const stale=db({head:'map2'});await assert.rejects(publishRegionMap(stale.pool,region,input),RegionMapConflict);assert.equal(stale.calls.at(-1),'ROLLBACK');
  const changed=db({rows:placements.map((p,i)=>({...p,contentVersionId:i===2?'new-version':p.contentVersionId}))});await assert.rejects(publishRegionMap(changed.pool,region,input),RegionMapConflict);assert.ok(!changed.calls.some(s=>s.startsWith('UPDATE')));
  const good=db();assert.equal((await publishRegionMap(good.pool,region,input)).mapRevisionId,'map1');assert.equal(good.calls[0],'BEGIN ISOLATION LEVEL SERIALIZABLE');assert.equal(good.calls.at(-1),'COMMIT');assert.equal(good.releases,1);
  const writes=good.calls.filter(s=>/^(UPDATE|INSERT|DELETE|CREATE|ALTER)/.test(s));assert.equal(writes.length,1);assert.ok(writes[0].startsWith('UPDATE game_region_map_heads SET published_revision_id='));
  const concurrent=db({serialization:true});await assert.rejects(publishRegionMap(concurrent.pool,region,input),RegionMapConflict);assert.equal(concurrent.calls.at(-1),'ROLLBACK');assert.equal(concurrent.releases,1);
 }finally{runtime[region]=originalRuntime;RIVER_MAP_ASSETS[config.backgroundAssetId].nativeSeamReady=false;}
 console.log('PASS: publication capability/seam/dynamic-count/minimum-ten-sources/boss/geometry/compiler/prior prerequisite gates, no payload mutation, manual QA validation, draft+catalog CAS, serializable promotion of existing immutable map pointer only, rollback/release/concurrency handling. Mock DB; real Admin publish/manual Canvas pending.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
