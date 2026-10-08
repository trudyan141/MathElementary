import assert from 'node:assert/strict';
import {publishAndOpenMap} from '../apps/web/src/lib/map-publication-client';
import {mapReviewPreset} from '../packages/shared-types/src/region-map-presets';
const config=mapReviewPreset('shape_city')!;
const draft={revisionId:'m1',regionId:'shape_city' as const,gradeLevel:1 as const,config,createdAt:'2026-10-09T00:00:00Z'};
const input={regionId:'shape_city' as const,active:false,available:false,releaseRevision:4,draft:null,config,publishedRevisionId:null,catalogFingerprint:'live-catalog'};
function mock(failAt=-1){const calls:{url:string;method?:string;body:any}[]=[];return {calls,request:async(r:{url:string;init:RequestInit})=>{calls.push({url:r.url,method:r.init.method,body:JSON.parse(r.init.body as string)});if(calls.length===failAt)throw Error('conflict');return Response.json({draft});}};}
async function main(){
 const fresh=mock();await publishAndOpenMap(fresh.request,input);
 assert.deepEqual(fresh.calls.map(c=>c.method),['PATCH','POST','POST','PATCH']);
 assert.equal(fresh.calls[0].body.action,'enable-authoring');assert.equal(fresh.calls[2].body.expectedDraftRevisionId,'m1');assert.equal(fresh.calls[2].body.expectedCatalogFingerprint,'live-catalog');assert.equal(fresh.calls[3].body.expectedRevision,4);
 const retry=mock();await publishAndOpenMap(retry.request,{...input,active:true,draft,publishedRevisionId:'m1'});assert.equal(retry.calls.length,1);assert.equal(retry.calls[0].url,'/api/admin/maps/1/shape_city');
 const update=mock();await publishAndOpenMap(update.request,{...input,active:true,available:true,draft,publishedRevisionId:'m1',config:{...config,layout:{...config.layout,firstX:310}}});assert.deepEqual(update.calls.map(c=>c.method),['POST','POST']);
 for(const stage of [1,2,3,4]){const failed=mock(stage);await assert.rejects(publishAndOpenMap(failed.request,input),/conflict/);assert.equal(failed.calls.length,stage,'Failure stops later writes; retry uses refreshed heads/control');}
 console.log('PASS: single-action enable/save/publish/open sequencing, draft/catalog/release CAS payloads, reopen without republishing, update without changing release, failures stop subsequent writes. Mock requests only.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
