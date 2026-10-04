import assert from 'node:assert/strict';
import {ADDITION_DRAFT_V3_LEVELS,LEGACY_ADDITION_LEVELS,ILLUSTRATED_V2_ADDITION_LEVELS,additionBlueprintForVersion,additionActivityFamily,selectAdditionBossLevels} from '../packages/shared-types/src/addition-island';
import {validAttempt} from '../apps/web/src/lib/learning-validation';
import {compileContent} from '../packages/shared-types/src/content-runtime';
import {compileArithmeticAdventure,randomArithmeticAdventure} from '../packages/shared-types/src/arithmetic-adventure';
const expected=['av_001','av_002','av_005','av_009','av_010','av_012','av_008','av_014','av_015','av_016','av_018','av_019'];
assert.deepEqual(ADDITION_DRAFT_V3_LEVELS.map(l=>l.levelId),expected);
const rng=(seed:number)=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(const level of ADDITION_DRAFT_V3_LEVELS){
 assert.equal(additionBlueprintForVersion(level.levelId,level.contentVersionId),level);
 assert.equal(additionBlueprintForVersion(level.levelId),LEGACY_ADDITION_LEVELS.find(l=>l.levelId===level.levelId));
 const v2=ILLUSTRATED_V2_ADDITION_LEVELS.find(l=>l.levelId===level.levelId)!;
 assert.equal(additionBlueprintForVersion(level.levelId,v2.contentVersionId),v2);
 assert.equal(additionBlueprintForVersion(level.levelId,'unknown'),undefined);
 for(let seed=0;seed<500;seed++){
  const random=rng(seed),d=randomArithmeticAdventure(level.gameplayData,(min,max)=>min+Math.floor(random()*(max-min+1))),q=compileArithmeticAdventure(level.levelId,d);
  const result=Number(q.at(-1)!.data.result);
  assert(result>=Number(d.resultMin)&&result<=Number(d.resultMax));
  assert(q.every(question=>question.options.includes(question.expected)));
  if(d.journeyVersion===3){assert.equal(q.length,2);assert.equal(q[1].data.a,q[0].expected);assert.equal(q[1].data.stage,1);}
  if(d.activity==='delivery'){assert.equal(q.length,2);assert.notEqual(q[0].expected,q[1].expected);}
 }
}
assert.equal(compileArithmeticAdventure('legacy',ILLUSTRATED_V2_ADDITION_LEVELS.find(l=>l.levelId==='av_015')!.gameplayData).length,1);
const pool=ADDITION_DRAFT_V3_LEVELS.filter(l=>!l.isBoss),families=new Set(pool.map(l=>additionActivityFamily(l.gameplayData)));
assert.equal(families.size,7);
for(let seed=0;seed<500;seed++){
 const selected=selectAdditionBossLevels(pool,10,rng(seed));
 assert.equal(selected.length,10);assert.equal(new Set(selected.map(l=>l.levelId)).size,10);
 assert.deepEqual(new Set(selected.map(l=>additionActivityFamily(l.gameplayData))),families);
 for(let i=1;i<selected.length;i++)assert.notEqual(additionActivityFamily(selected[i].gameplayData),additionActivityFamily(selected[i-1].gameplayData));
}
console.log('Addition Village: 12 placements; legacy/v2 revisions; 6,000 replay cases; 500 boss runs passed.');

for(const levels of [LEGACY_ADDITION_LEVELS,ILLUSTRATED_V2_ADDITION_LEVELS,ADDITION_DRAFT_V3_LEVELS])for(const level of levels){
 const q=compileContent(level.levelId,level.mechanicType,level.gameplayData).questions[0];
 const event={eventId:'test',runId:'test-run',childId:'test-child',levelId:level.levelId,contentVersionId:level.contentVersionId,questionId:q.id,answer:q.expected,isCorrect:true,interactionType:level.mechanicType,skillId:level.targetSkillId,cognitiveLevel:level.cognitiveLevel,attemptNumber:1,timestamp:1,timeSpentMs:1,hintsUsed:0};
 assert(validAttempt(event as any,'test-child',level));
 if(level.contentVersionId)assert(!validAttempt({...event,contentVersionId:'other'} as any,'test-child',level));
}
console.log('Attempt validation: all legacy, illustrated v2, staged v3 revisions passed.');
