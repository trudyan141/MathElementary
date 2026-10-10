import assert from 'node:assert/strict';
import { validateRegionMap, newRiverMapDraft, authoredMapPoints, mapPathExtent, mapPathScrollLimit } from '../packages/shared-types/src/region-map';
import { saveMapDraft, readMapAuthoring, enableRiverAuthoring, RegionMapConflict, RegionMapNotFound } from '../apps/web/src/lib/region-map-store';
import {mapPreviewStates,mapLayoutGuidePlacements} from '../packages/shared-types/src/region-map-preview';
import {mapReviewPreset} from '../packages/shared-types/src/region-map-presets';
import {getResponsiveGameDimensions} from '../apps/game/src/services/mobileViewport';
import type { Pool } from 'pg';
const config=newRiverMapDraft();
assert.deepEqual(validateRegionMap(config),config);
// Initial bridge layout keeps disc and standard below-node nameplate within the approved deck band.
for(const y of config.layout.heightPattern){assert.ok(y-58>=1080*.49);assert.ok(y+80+23<=1080*.78);}

for (const invalid of [
 {...config,regionId:'unknown'}, {...config,gradeLevel:2}, {...config,backgroundAssetId:'https://example.com/bg.png'},
 {...config,extra:true}, {...config,layout:{...config.layout,heightPattern:[]}},
 {...config,layout:{...config.layout,heightPattern:[320,820]}},
 {...config,layout:{...config.layout,heightPattern:[500,500,NaN]}},
 {...config,layout:{...config.layout,spacingX:90}}, {...config,layout:{...config.layout,firstX:Infinity}},
 {...config,layout:{...config.layout,hopArc:10.5}},
]) assert.throws(()=>validateRegionMap(invalid));
const placements=Array.from({length:23},(_,i)=>({placementId:`p${i}`,levelId:`gm_${i}`,contentVersionId:`v${i}`,nameVi:`Trạm ${i}`,status:'published',order:i+1,isBoss:i===5}));
const points=authoredMapPoints(config,[...placements].reverse(),540);
assert.equal(points.length,23);assert.equal(points[0].levelId,'gm_0');assert.equal(points[5].isBoss,true);assert.equal(points[22].isBoss,false);
assert.equal(points[0].y,300);assert.ok(Math.max(...points.map(p=>p.y))-Math.min(...points.map(p=>p.y))>=55);assert.equal(points[22].x,config.layout.firstX+22*config.layout.spacingX);
assert.deepEqual(authoredMapPoints(config,[],1080),[]);assert.deepEqual(authoredMapPoints(config,placements,0),[]);

// Short/empty maps must not gain scrollable distance from a large seamless background.
for(const count of [0,1,14,23]){
 const stations=authoredMapPoints(config,placements.slice(0,count),1080);
 const extent=mapPathExtent(stations,config.layout.tailBuffer);
 assert.equal(extent,count?Math.max(560,stations.at(-1)!.x+config.layout.tailBuffer):0);
 for(const viewport of [540,1080,1920,2560]){
  const limit=mapPathScrollLimit(stations,viewport,config.layout.tailBuffer);
  assert.equal(limit,Math.max(0,extent-viewport));
  const clamped=Math.max(0,Math.min(limit,100000));
  assert.equal(clamped,limit);
  if(count&&extent>viewport)assert.equal(stations.at(-1)!.x-clamped,viewport-config.layout.tailBuffer);
 }
}
// Reorder/shrink/review refresh recalculates bounds from the current station snapshot.
assert.equal(mapPathExtent([...points].reverse(),320),mapPathExtent(points,320));
assert.ok(mapPathScrollLimit(points.slice(0,14),1920,320)<mapPathScrollLimit(points,1920,320));

const start=mapPreviewStates(placements,'start');assert.equal(start.filter(p=>p.current).length,1);assert.equal(start.filter(p=>p.completed).length,0);assert.equal(start.filter(p=>p.locked).length,22);
const middle=mapPreviewStates(placements,'middle');assert.equal(middle.find(p=>p.current)!.placementId,'p11');assert.equal(middle.filter(p=>p.completed).length,11);
const hidden=mapPreviewStates(placements.map((p,i)=>({...p,status:i===22?'hidden':p.status})),'complete');assert.equal(hidden.filter(p=>p.completed).length,22);assert.equal(hidden[22].locked,true);assert.equal(hidden[22].current,false);
assert.deepEqual(mapPreviewStates([],'middle'),[]);assert.deepEqual(mapPreviewStates(placements.map(p=>({...p,status:'draft'})),'complete').filter(p=>p.current||p.completed),[]);
const guide=mapLayoutGuidePlacements();
assert.equal(guide.length,15);assert.equal(guide.filter(p=>p.isBoss).length,1);assert(guide.at(-1)!.isBoss);
assert(guide.every(p=>p.placementId.startsWith('layout-guide-')&&p.contentVersionId==='layout-guide-not-content'&&p.nameVi.includes('minh họa')));
guide[0].nameVi='Changed locally';assert.equal(mapLayoutGuidePlacements()[0].nameVi,'Trạm minh họa 1');
const mountainConfig=mapReviewPreset('measurement_mountain')!;
// Same helper as client and preview. A wide iframe must change logical width,
// while tablet/portrait retain the existing landscape gameplay contract.
const oldWindow=Object.getOwnPropertyDescriptor(globalThis,'window');
const oldDocument=Object.getOwnPropertyDescriptor(globalThis,'document');
let viewportWidth=1920,viewportHeight=1080;
try{
 Object.defineProperty(globalThis,'window',{configurable:true,value:{innerWidth:1920,innerHeight:1080}});
 Object.defineProperty(globalThis,'document',{configurable:true,value:{getElementById:()=>({clientWidth:viewportWidth,clientHeight:viewportHeight})}});
 for(const [w,h,expectedWidth] of [[1920,1080,1920],[780,360,2340],[1024,768,1920],[360,780,2340],[3840,1080,2560]]){
  viewportWidth=w;viewportHeight=h;
  assert.deepEqual(getResponsiveGameDimensions(),{width:expectedWidth,height:1080});
 }
}finally{
 if(oldWindow)Object.defineProperty(globalThis,'window',oldWindow);else Reflect.deleteProperty(globalThis,'window');
 if(oldDocument)Object.defineProperty(globalThis,'document',oldDocument);else Reflect.deleteProperty(globalThis,'document');
}
for(const count of [0,1,15])for(const width of [540,1080,1920,2560]){
 const nodes=authoredMapPoints(mountainConfig,mapLayoutGuidePlacements().slice(0,count),1080);
 assert.equal(mapPathScrollLimit(nodes,width,mountainConfig.layout.tailBuffer),Math.max(0,(count?Math.max(560,nodes.at(-1)!.x+320):0)-width));
}
function database(head:string|null=null,hasRegion=true) {
 const calls:{sql:string;args?:unknown[]}[]=[];let released=0,connected=0;
 const query=async(sql:string,args?:unknown[])=>{
  calls.push({sql,args});
  if(sql.includes('SELECT region_id'))return {rowCount:hasRegion?1:0,rows:hasRegion?[{region_id:'subtraction_river',grade_level:1,is_active:false,name_vi:'Sông Phép Trừ'}]:[]};
  if(sql.includes('to_regclass'))return {rows:[{table_name:null}]};
  if(sql.includes('SELECT draft_revision_id'))return {rows:head?[{draft_revision_id:head}]:[]};
  if(sql.includes('INSERT INTO game_region_map_versions'))return {rows:[{revision_id:args![0],region_id:args![1],config:JSON.parse(args![2] as string),created_at:'2026-10-05T00:00:00Z'}]};
  if(sql.includes('WITH ordered_placements'))return {rows:[]};
  return {rows:[]};
 };
 return {pool:{query,connect:async()=>{connected++;return {query,release:()=>released++};}} as unknown as Pool,calls,get released(){return released;},get connected(){return connected;}};
}
async function main(){
 const mountainDb=database();const mountainDraft=await saveMapDraft(mountainDb.pool,'measurement_mountain',{config:mountainConfig,expectedRevisionId:null},'author');
 assert.equal(mountainDraft.regionId,'measurement_mountain');assert.deepEqual(mountainDraft.config,mountainConfig);
 assert(!mountainDb.calls.some(c=>/INSERT INTO game_level_placements|UPDATE game_blueprints|UPDATE game_region_catalogs|UPDATE child|SET published_revision_id/.test(c.sql)));
 const staleMountain=database(mountainDraft.revisionId);await assert.rejects(saveMapDraft(staleMountain.pool,'measurement_mountain',{config:mountainConfig,expectedRevisionId:null},'author'),RegionMapConflict);
 const activationCalls:any[]=[];
 const authoringDb={query:async(sql:string,args:unknown[])=>{activationCalls.push({sql,args});return {rowCount:1,rows:[{region_id:'subtraction_river',is_active:true}]};}} as unknown as Pool;
 for(let i=0;i<2;i++)assert.equal((await enableRiverAuthoring(authoringDb,'subtraction_river')).is_active,true);
 assert(activationCalls.every(c=>c.sql.includes('grade_level=1')&&c.sql.includes('is_active=true')&&c.args[0]==='subtraction_river'));
 assert(!activationCalls.some(c=>/published_revision_id|game_blueprint|game_level_placements|child_profile/.test(c.sql)),'Authoring cannot publish content or change child progress');
 await assert.rejects(enableRiverAuthoring(authoringDb,'addition_village'),RegionMapNotFound);assert.equal(activationCalls.length,2);
 await assert.rejects(enableRiverAuthoring({query:async()=>({rowCount:0,rows:[]})} as unknown as Pool,'subtraction_river'),RegionMapNotFound);
 const initial=database();const first=await saveMapDraft(initial.pool,'subtraction_river',{config,expectedRevisionId:null},'author');
 assert.ok(first.revisionId);assert.deepEqual(first.config,config);assert.equal(initial.released,1);
 assert.equal(initial.calls.at(-1)?.sql,'COMMIT');
 assert.ok(initial.calls.findIndex(c=>c.sql.includes('FOR UPDATE'))<initial.calls.findIndex(c=>c.sql.includes('CREATE TABLE')),'Lock region before initial schema/head save');
 assert.ok(initial.calls.filter(c=>c.sql.includes('INSERT INTO game_region_map_heads')).every(c=>!c.sql.includes('published_revision_id')),'Draft save never changes published pointer');
 assert.ok(!initial.calls.some(c=>/UPDATE game_blueprints|INSERT INTO game_level_placements|UPDATE game_region_catalogs/.test(c.sql)),'Saving map cannot seed, activate, reorder or overwrite content');
 const edited=database(first.revisionId);const second=await saveMapDraft(edited.pool,'subtraction_river',{config:{...config,layout:{...config.layout,spacingX:310}},expectedRevisionId:first.revisionId},'author');
 assert.notEqual(second.revisionId,first.revisionId);assert.equal(second.config.layout.spacingX,310);
 const stale=database('someone-elses-revision');await assert.rejects(saveMapDraft(stale.pool,'subtraction_river',{config,expectedRevisionId:first.revisionId},'author'),RegionMapConflict);
 assert.equal(stale.calls.at(-1)?.sql,'ROLLBACK');assert.equal(stale.released,1);assert.ok(!stale.calls.some(c=>c.sql.includes('INSERT INTO game_region_map_versions')));
 const absent=database(null,false);await assert.rejects(saveMapDraft(absent.pool,'subtraction_river',{config,expectedRevisionId:null},'author'),RegionMapNotFound);assert.equal(absent.released,1);
 const wrong=database();await assert.rejects(saveMapDraft(wrong.pool,'addition_village',{config,expectedRevisionId:null},'author'));assert.equal(wrong.connected,0);
 await assert.rejects(saveMapDraft(wrong.pool,'subtraction_river',{config,expectedRevisionId:null,published:true},'author'));assert.equal(wrong.connected,0);
 const read=database();const result=await readMapAuthoring(read.pool,'subtraction_river');assert.equal(result.draft,null);assert.deepEqual(result.placements,[]);assert.equal(read.connected,0);assert.ok(!read.calls.some(c=>c.sql.includes('CREATE TABLE')),'Reads do not write schema or content');
 console.log('PASS: finite station-only scroll bounds (empty/short/14/23 stations, mobile/desktop, reorder/shrink), shared client/preview logical viewport (desktop/tablet/wide phone/portrait/2560 cap), safe layout/ranges, dynamic 23-node ordering/boss flags, immutable drafts, concurrent-edit conflict/rollback/release, region scope, no publish/content mutation, empty authoring data; preview start/middle/completed simulation skips hidden/draft, no fake placements. Mock DB only; live Admin/Canvas pending.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
