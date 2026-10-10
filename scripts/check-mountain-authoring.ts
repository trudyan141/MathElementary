import assert from 'node:assert/strict';
import {mountainDraftSet,MOUNTAIN_DRAFT_SET} from '../apps/web/src/lib/mountain-draft-set';
import {authoringSetRegion,validAuthoringEntry} from '../apps/web/src/lib/game-authoring-set';
import {compileContent} from '../packages/shared-types/src/content-runtime';
import {validatePublishedBossPreview} from '../packages/shared-types/src/boss-preview';
async function main(){
 const proposals=mountainDraftSet();assert.equal(proposals.length,13);assert.deepEqual(proposals.map(p=>p.stationCode),Array.from({length:13},(_,i)=>'DL'+String(i+3).padStart(2,'0')));
 assert.equal(authoringSetRegion(MOUNTAIN_DRAFT_SET),'measurement_mountain');
 for(const p of proposals){assert(validAuthoringEntry(MOUNTAIN_DRAFT_SET,p.regionId,p.stationCode));assert(!p.publishImmediately);assert.equal(p.targetSkillId,'unmapped');assert.equal(p.curriculumNodeId,'');assert.equal(p.campaignConfig.playsRequired,p.isBoss?1:2);assert.equal(p.orderIndex,Number(p.stationCode.slice(2)));assert.equal(p.campaignConfig.replay.acorns,0);assert.equal(compileContent('test',p.mechanicType,p.gameplayData).questions.length,p.isBoss?10:1);}
 for(const station of ['DL01','DL02','DL16','DL99','HK03'])assert(!validAuthoringEntry(MOUNTAIN_DRAFT_SET,'measurement_mountain',station));assert(!validAuthoringEntry(MOUNTAIN_DRAFT_SET,'shape_city','DL03'));
 const boss=compileContent('boss','review_manifest',proposals.at(-1)!.gameplayData).blueprint;boss.worldId='measurement_mountain';boss.gradeLevel=1;
 assert.equal(boss.gameplayData.bossSourceProfiles.length,11);assert.equal(boss.gameplayData.bossSelection,'published_region');
 assert(!boss.gameplayData.bossSourceProfiles.includes('mountain-plank-sort'));assert(!boss.gameplayData.bossSourceProfiles.includes('mountain-label-match'));assert(!boss.gameplayData.bossSourceProfiles.includes('mountain-estimate-measure'));
 const children=boss.gameplayData.questions.map((item:any,i:number)=>{const c=compileContent('source'+i,'measure_length',item.gameplayData);return {...c.blueprint,worldId:'measurement_mountain',gradeLevel:1,contentVersionId:'published'+i};});
 const rounds=children.map((child:any)=>({levelId:child.levelId,contentVersionId:child.contentVersionId,answers:Object.fromEntries(compileContent(child.levelId,child.mechanicType,child.gameplayData).questions.map(q=>[q.id,q.expected]))})),answers=Object.assign({},...rounds.map((r:any)=>r.answers));
 await validatePublishedBossPreview(boss,rounds,answers,async id=>children.find((c:any)=>c.contentVersionId===id));
 await assert.rejects(()=>validatePublishedBossPreview(boss,rounds,answers,async id=>({...children.find((c:any)=>c.contentVersionId===id),gameplayData:{...children[0].gameplayData,profile:'mountain-plank-sort'}})));
 assert.deepEqual(mountainDraftSet(),proposals,'Authoring proposals are deterministic');
 console.log('PASS: 13 deterministic Admin-only proposals, DL01/DL02 exclusion, strict authoring-set boundaries, optional SGK, normal2/boss1 policies, 11-profile boss pool and published proof rejects excluded games. No live Admin/DB/browser.');
}
void main();
