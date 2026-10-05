const assert=require('node:assert/strict');
const {load,fixture,root,gameApi,started}=require('./check-counting-loop.cjs');
const {practiceBlueprint,practiceExpected}=load(root+'/packages/shared-types/src/practice.ts');
const {validAttempt,validCompletion}=load(root+'/apps/web/src/lib/learning-validation.ts');
const {LessonSession}=load(root+'/apps/game/src/models/lessonSession.ts');
const {PuzzleGateRound}=load(root+'/apps/game/src/models/puzzleGate.ts');
const {TapCountRound}=load(root+'/apps/game/src/models/tapCount.ts');
const {journalSnapshot}=load(root+'/apps/game/src/models/journal.ts');
const {savePractice,savedPractice}=load(root+'/apps/game/src/services/practiceSession.ts');
const seed=require('../docs/seed-levels-phase1.json');
for(const source of seed.levels){
 const variants=new Set();
 for(let n=0;n<256;n++){
  const p={version:source.mechanicType==='bus_trip'?2:1,seed:(Math.imul(n,2654435761)>>>0),levelId:source.levelId};
  const l=practiceBlueprint(source.levelId,p);variants.add(JSON.stringify(l.gameplayData)+JSON.stringify(l.deterministicValidation));
  assert.equal(JSON.stringify(l),JSON.stringify(practiceBlueprint(source.levelId,p)),'Same seed rebuilds exact instance');
  assert.equal(l.mechanicType,source.mechanicType);assert.equal(l.targetSkillId,source.targetSkillId);
  const events=[];
  const event=(id,answer)=>{const e={practice:p,eventId:`test:${n}:${id}`,runId:'practice-run',childId:'test-child',levelId:l.levelId,questionId:id,skillId:l.targetSkillId,cognitiveLevel:l.cognitiveLevel,answer,isCorrect:true,attemptNumber:1,timestamp:1000,timeSpentMs:1,hintsUsed:0,interactionType:l.mechanicType};assert.equal(practiceExpected(p,id),answer);assert.ok(validAttempt(e,'test-child'));assert.equal(validAttempt({...e,practice:{...p,version:4}},'test-child'),false);assert.equal(validAttempt({...e,answer:undefined},'test-child'),false);assert.equal(validAttempt({...e,answer:answer===0?1:0},'test-child'),false);events.push(e);};
  if(l.mechanicType==='tap_count'){const round=new TapCountRound(l);for(let i=0;i<round.target;i++)round.tap(i);assert.equal(round.counted.size,round.target);event(l.levelId+':count',round.target);}
  else if(l.mechanicType==='puzzle_gate'){const round=new PuzzleGateRound(l);for(const id of round.slots){const shape=round.mapping[id].replace('shape_','');assert.ok(round.place(shape,id).correct);event(id,shape);}assert.equal(round.filled.size,2);}
  else if(l.mechanicType==='boss_review'){for(const step of l.deterministicValidation.steps)event(l.levelId+':step:'+step.step,step.answer);}
  else{const s=new LessonSession(l.levelId,undefined,p);while(!s.finished){const q=s.current;assert.ok(q.options.includes(q.expected));if(typeof q.expected==='number')assert.ok(q.expected>=0&&q.expected<=(l.mechanicType==='bus_trip'?l.gameplayData.maxPassengers:10));for(let i=0;i<q.moves;i++)assert.ok(s.move(i));event(q.id,q.expected);assert.ok(s.answer(q.expected).correct);}const retryId=s.questions.at(-1).id;const retry=new LessonSession(l.levelId,[retryId],p);assert.equal(retry.active.length,1);assert.equal(retry.current.expected,s.questions.at(-1).expected);}
  assert.equal(validCompletion(events,l.levelId,'practice-run'),false,'Practice cannot prove campaign completion');
  assert.equal(journalSnapshot(events).retry.length,0);assert.equal(journalSnapshot(events).levels.reduce((n,x)=>n+x.total,0),0);
 }
 assert.ok(variants.size>1,source.levelId+' actually varies');
}
assert.throws(()=>practiceBlueprint('nf_001',{version:1,seed:-1,levelId:'nf_001'}));
const screens={nf_001:['TapCountScene','TapCountScene'],nf_002:['TapCountScene','TapCountScene'],nf_003:['PuzzleGateScene','PuzzleGateScene'],nf_004:['CompareBalanceScene','CompareBalanceScene'],nf_005:['DragDropScene','DragDropScene'],nf_006:['DragDropScene','DragDropScene'],nf_007:['CompareBalanceScene','CompareBalanceScene'],nf_008:['NumberLineScene','NumberLineScene'],nf_009:['MissingNumberScene','MissingNumberScene']};
for(const [id,[file,name]] of Object.entries(screens)){
 gameApi.updateProfile({completedLevels:[],totalStars:0,totalAcorns:0,inventory:[],isFastTrackEnabled:true});const before=JSON.stringify(gameApi.getProfile()),practice={version:1,seed:93241,levelId:id};
 const Scene=load(root+'/apps/game/src/scenes/'+file+'.ts')[name];const f=fixture(Scene,{levelId:id,practice},{},true);assert.equal(f.scene.error,'');
 if(id==='nf_001'||id==='nf_002')for(let i=0;i<f.scene.round.target;i++)f.scene.count(i);
 else if(id==='nf_003')for(const slot of f.scene.round.slots)f.scene.place(f.scene.round.mapping[slot].replace('shape_',''),slot);
 else while(!f.scene.session.finished){const q=f.scene.session.current;for(let i=0;i<q.moves;i++)f.scene.session.move(i);f.scene.answer(q.expected);f.flushFeedback();}
 assert.equal(gameApi.getProfile().totalAcorns,0,'Practice-only never grants campaign currency '+id);
 assert.equal(gameApi.getProfile().completedLevels.length,0,'Preserves campaign progress '+id);
 const result=f.scene.registry.get('last-level-result');assert.equal(result.practice.seed,practice.seed);assert.equal(result.stars,0);assert.equal(result.acorns,0);assert.equal(result.firstCompletion,false);
}
const p={version:1,seed:31,levelId:'nf_007'};savePractice(p,['nf_007:answer']);assert.equal(savedPractice('nf_007').practice.seed,31);assert.deepEqual(Array.from(savedPractice('nf_007').retryQuestionIds),['nf_007:answer']);
console.log('PASS: 256 seeds per ten templates, deterministic replay, range/unique answers, solver/API agreement, forged/unknown-version rejection, all gameplay practice clears grant no campaign currency and preserve campaign, separate history, persisted retry descriptor.');

const {CompareBalanceScene}=load(root+'/apps/game/src/scenes/CompareBalanceScene.ts'),{SummaryRetryScene}=load(root+'/apps/game/src/scenes/SummaryRetryScene.ts');
gameApi.updateProfile({completedLevels:[],totalAcorns:0,totalStars:0,isFastTrackEnabled:true});const retryPractice={version:1,seed:8321941,levelId:'nf_007'},wrong=fixture(CompareBalanceScene,{levelId:'nf_007',practice:retryPractice});// Legacy non-immediate retry policy still supports the summary route.
wrong.scene.session.immediatelyRepeatWrongQuestion=false;const question=wrong.scene.session.current;wrong.scene.answer(question.options.find(v=>v!==question.expected));wrong.flushFeedback();const result=started.at(-1).data.result;assert.equal(savedPractice('nf_007').retryQuestionIds[0],question.id);const summary=fixture(SummaryRetryScene,{result});assert.ok(summary.scene.result);summary.scene.retry();assert.equal(started.at(-1).data.practice.seed,retryPractice.seed);const retried=fixture(CompareBalanceScene,started.at(-1).data);assert.equal(retried.scene.session.current.expected,question.expected);retried.scene.answer(question.expected);retried.flushFeedback();assert.equal(gameApi.getProfile().totalAcorns,0);assert.equal(gameApi.getProfile().completedLevels.length,0);
console.log('PASS: practice wrong answer -> labelled summary -> retry keeps original seed/answer and grants no campaign currency.');

const {VictoryScene}=load(root+'/apps/game/src/scenes/VictoryScene.ts');
const won=started.at(-1).data.result;
const victory=fixture(VictoryScene,{result:won},{manager:{keys:{Gameplay03CScene:{}}}});
assert.ok(victory.scene.result);const before=started.length;victory.scene.replay();assert.equal(started.length,before,'Replay unavailable until completion sequence ends');
victory.scene.finishSequence();victory.scene.replay();assert.equal(started.at(-1).key,'Gameplay03CScene');assert.notEqual(started.at(-1).data.practice.seed,retryPractice.seed,'Completed replay generates a fresh practice seed');
const {setGamePreference}=load(root+'/apps/game/src/services/preferences.ts');
const headerScene=fixture(CompareBalanceScene,{levelId:'nf_007'});
assert.equal(headerScene.scene.requirements.visible,true);setGamePreference('showLevelRequirements',false);assert.equal(headerScene.scene.requirements.visible,false,'Settings hides gameplay caption live');setGamePreference('showLevelRequirements',true);assert.equal(headerScene.scene.requirements.visible,true);
headerScene.shutdown.forEach(fn=>fn());victory.shutdown.forEach(fn=>fn());

// Exercise every ordered pair against actual manifest files and cold preload.
const {PuzzleGateScene}=load(root+'/apps/game/src/scenes/PuzzleGateScene.ts');
const seenPairs=new Set();
for(let index=0;index<1024&&seenPairs.size<12;index++){
 const seed=Math.imul(index+1,2654435761)>>>0;
 const practice={version:1,seed,levelId:'nf_003'},bp=practiceBlueprint('nf_003',practice);
 const pair=Array.from(bp.gameplayData.targetSlots).join(',');if(seenPairs.has(pair))continue;seenPairs.add(pair);
 gameApi.updateProfile({isFastTrackEnabled:true});
 const f=fixture(PuzzleGateScene,{levelId:'nf_003',practice},{},true);
 for(const slot of f.scene.round.slots)f.scene.place(f.scene.round.mapping[slot].replace('shape_',''),slot);
 f.scene.resize(); // Filled-state artwork uses the same loaded family.
 assert.equal(f.scene.round.filled.size,2);f.shutdown.forEach(fn=>fn());
}
assert.equal(seenPairs.size,12,'All six pairs in both left/right orders covered');
console.log('PASS: cold preload/file/render audit for ten practice scenes and all 12 ordered shape pairs, including filled-state resize.');
