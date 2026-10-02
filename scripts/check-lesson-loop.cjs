const assert=require('node:assert/strict');
const {load,fixture,root,gameApi,started,soundStub}=require('./check-counting-loop.cjs');
const {LessonSession}=load(root+'/apps/game/src/models/lessonSession.ts');
const {CompareBalanceScene}=load(root+'/apps/game/src/scenes/CompareBalanceScene.ts');
const {DragDropScene}=load(root+'/apps/game/src/scenes/DragDropScene.ts');
for(const id of ['nf_004','nf_005','nf_006','nf_007','nf_008','nf_009','nf_010']){
 const s=new LessonSession(id);while(!s.finished){const q=s.current;if(q.moves)assert.equal(s.answer(q.expected).accepted,false,'Manipulation must precede answer');for(let i=0;i<q.moves;i++){assert.equal(s.move(i),true);assert.equal(s.move(i),false,'Duplicate token');}assert.equal(s.answer(q.expected).correct,true);}assert.equal(s.answer(0).accepted,false);
 const q=new LessonSession(id).current;const retry=new LessonSession(id,[q.id]);assert.equal(retry.active.length,1);assert.throws(()=>new LessonSession(id,['invented']));
}
const removing=new LessonSession('nf_006');assert.equal(removing.move(5),true);assert.equal(removing.move(4),true);assert.equal(removing.move(0),false);assert.equal(removing.answer(4).correct,true);
for(const id of ['nf_004','nf_007']){
 gameApi.updateProfile({completedLevels:[],totalStars:0,totalAcorns:0,isFastTrackEnabled:true});const f=fixture(CompareBalanceScene,{levelId:id});assert.equal(f.scene.heroId,gameApi.getChosenAvatarId());f.scene.update(0,200);f.scene.answer(f.scene.session.current.expected);f.scene.answer('left');assert.equal(f.scene.session.outcomes.size,1,'Single answer per question');f.flushFeedback();assert.equal(started.at(-1).key,'VictoryScene');assert.equal(gameApi.getProfile().totalAcorns,30);
 gameApi.updateProfile({completedLevels:[],totalStars:0,totalAcorns:0});const wrong=fixture(CompareBalanceScene,{levelId:id});const q=wrong.scene.session.current;wrong.scene.answer(q.options.find(v=>v!==q.expected));wrong.flushFeedback();assert.equal(started.at(-1).key,'SummaryRetryScene');assert.equal(gameApi.getProfile().totalAcorns,0);assert.deepEqual(Array.from(started.at(-1).data.result.incorrectQuestionIds),[q.id]);
}
console.log('PASS: seed lesson answers, move prerequisites, duplicate tokens, arbitrary removal, retry IDs, balance success/error routes, actual rewards and answer debounce.');
for(const id of ['nf_005','nf_006']){gameApi.updateProfile({completedLevels:[],totalStars:0,totalAcorns:0,isFastTrackEnabled:true});const f=fixture(DragDropScene,{levelId:id});assert.equal(f.scene.options.length,0);const q=f.scene.session.current;for(let i=0;i<q.moves;i++)f.scene.session.move(i);f.scene.refreshNumbers();assert.equal(f.scene.options.length,3);f.scene.answer(q.expected);f.flushFeedback();assert.equal(started.at(-1).key,'VictoryScene');assert.equal(gameApi.getProfile().totalAcorns,30);}
console.log('PASS: drag/drop routes require manipulations and reveal answer cards only afterwards.');
const {NumberLineScene}=load(root+'/apps/game/src/scenes/NumberLineScene.ts');
for(const hero of ['chibi_bo_superman','chibi_miu_cat','chibi_dino']){gameApi.updateProfile({chosenAvatarId:hero,completedLevels:[],totalStars:0,totalAcorns:0,isFastTrackEnabled:true});const f=fixture(NumberLineScene,{levelId:'nf_008'});assert.deepEqual(Array.from(f.scene.extraArt()),[hero+'_jump_land']);assert.equal(f.scene.stones.length,4);f.scene.answer(6);f.flushFeedback();assert.equal(started.at(-1).key,'VictoryScene');assert.equal(started.at(-1).data.result.chosenAvatarId,hero);}
console.log('PASS: nf_008 four stones, selected hero jump pack and result continuity.');
const {MissingNumberScene}=load(root+'/apps/game/src/scenes/MissingNumberScene.ts');gameApi.updateProfile({completedLevels:[],totalStars:0,totalAcorns:0,isFastTrackEnabled:true});const story=fixture(MissingNumberScene,{levelId:'nf_009'});assert.equal(story.scene.session.current.expected,9);story.scene.answer(9);story.flushFeedback();assert.equal(started.at(-1).key,'VictoryScene');assert.equal(started.at(-1).data.result.screenId,'03E');assert.equal(gameApi.getProfile().totalAcorns,30);
console.log('PASS: nf_009 adapter routes to 03E and real 4+5 story rewards once.');
const {FriendlyBossScene}=load(root+'/apps/game/src/scenes/FriendlyBossScene.ts');
gameApi.updateProfile({completedLevels:[],totalStars:0,totalAcorns:0,inventory:[],isFastTrackEnabled:true});const boss=fixture(FriendlyBossScene,{levelId:'nf_010'});assert.equal(boss.scene.options.length,0);for(let i=0;i<8;i++)boss.scene.session.move(i);boss.scene.showChoices();assert.equal(boss.scene.options.length,3);
while(!boss.scene.session.finished){const q=boss.scene.session.current;boss.scene.answer(q.expected);boss.flushFeedback();}
assert.equal(started.at(-1).key,'VictoryScene');assert.equal(started.at(-1).data.result.totalQuestions,3);assert.equal(gameApi.getProfile().totalAcorns,30);assert.ok(gameApi.getProfile().inventory.includes('forest_badge'));
gameApi.updateProfile({completedLevels:[],totalStars:0,totalAcorns:0,inventory:[]});const badBoss=fixture(FriendlyBossScene,{levelId:'nf_010'});for(let i=0;i<8;i++)badBoss.scene.session.move(i);badBoss.scene.answer(7);badBoss.flushFeedback();badBoss.scene.answer(8);badBoss.flushFeedback();badBoss.scene.answer('=');badBoss.flushFeedback();assert.equal(started.at(-1).key,'SummaryRetryScene');assert.deepEqual(Array.from(started.at(-1).data.result.incorrectQuestionIds),['nf_010:step:1']);assert.equal(gameApi.getProfile().totalAcorns,0);assert.equal(gameApi.getProfile().inventory.includes('forest_badge'),false);
const bossRetry=fixture(FriendlyBossScene,{levelId:'nf_010',retryQuestionIds:['nf_010:step:1']});assert.equal(bossRetry.scene.session.active.length,1);assert.equal(bossRetry.scene.logs.size,1);for(let i=0;i<8;i++)bossRetry.scene.session.move(i);bossRetry.scene.answer(8);bossRetry.flushFeedback();assert.equal(gameApi.getProfile().totalAcorns,30);
console.log('PASS: boss three steps, mandatory mushroom counting, exact wrong-step retry, obstacle prefill and badge only after a clean clear.');
const {SortingEggsScene}=load(root+'/apps/game/src/scenes/SortingEggsScene.ts');
// nf_008 is a missing-number exercise with a null slot; use an actual sort blueprint.
const {compileContent}=load(root+'/packages/shared-types/src/content-runtime.ts');
const {setDynamicCatalog,FOREST_CATALOG}=load(root+'/apps/game/src/models/regionPath.ts');
setDynamicCatalog(FOREST_CATALOG,[compileContent('regression_sort','sort',{sequence:[4,5,6,7]}).blueprint]);
const coins=gameApi.getProfile().totalAcorns,historySize=gameApi.getHistory().length;const sorting=fixture(SortingEggsScene,{levelId:'regression_sort'});assert.equal(sorting.scene.place(7,0),false);assert.equal(sorting.scene.place(4,0),true);assert.equal(sorting.scene.place(4,0),false);sorting.scene.resize();assert.equal(sorting.scene.round.filled.size,1);for(let i=1;i<4;i++)assert.equal(sorting.scene.place(i+4,i),true);assert.equal(sorting.scene.round.complete,true);assert.equal(gameApi.getProfile().totalAcorns,coins);assert.equal(gameApi.getHistory().length,historySize,'Unseeded practice cannot invent assessment events');
console.log('PASS: ascending egg practice, wrong/duplicate placement, resize preservation, no eleventh reward or fabricated assessment.');

// Neutral balance does not reveal its answer; gate waits for actual feedback completion.
gameApi.updateProfile({completedLevels:[],isFastTrackEnabled:true});
for(const id of ['nf_004','nf_007']){
 const f=fixture(CompareBalanceScene,{levelId:id}),beam=f.scene.beam;assert.equal(beam.angle,0);
 const initial=started.length;f.scene.answer(f.scene.session.current.expected);
 f.timers.find(t=>t.delay===900).callback();assert.equal(started.length,initial,'Minimum timer alone cannot navigate before tilt finishes');
 assert.equal(f.timers.some(t=>t.delay===500),false,'Post-animation hold cannot begin before tilt completion');
 const motion=f.tweens.find(t=>t.targets===beam&&t.angle!==undefined);assert.ok(motion);motion.done=true;beam.angle=motion.angle;motion.onUpdate();motion.onComplete({},[]);
 assert.equal(started.length,initial,'Completed tilt remains visible before transition');
 f.timers.find(t=>t.delay===500).callback();assert.equal(started.length,initial+1);assert.equal(beam.angle,id==='nf_004'?-6:6);
 const wrong=fixture(CompareBalanceScene,{levelId:id});const q=wrong.scene.session.current;wrong.scene.answer(q.options.find(v=>v!==q.expected));wrong.flushFeedback();assert.equal(wrong.scene.beam.angle,0,'Wrong answer never tilts');
}
const basket=fixture(DragDropScene,{levelId:'nf_005'});
const apple=basket.objects.find(o=>o.key==='tree_apple'&&o.parent.handlers.pointerdown&&o.parent.y>=780).parent;
const pointer={id:91,x:apple.x,y:apple.y};apple.handlers.pointerdown(pointer);
const edge={id:91,x:1920/2+340+150,y:520+65};basket.dispatchInput('pointermove',edge);basket.dispatchInput('pointerup',edge);
assert.equal(basket.scene.session.moved.size,1,'Dropping on basket body far from its apples is accepted');
assert.equal(basket.objects.some(o=>o.key==='number_glyphs'&&o.y===740),false,'No answer-revealing subtotal below basket');
console.log('PASS: neutral balances, wrong answers stay level, tilt completion plus result hold gate navigation; full-basket edge drop and no subtotal.');

soundStub.setReducedMotion(false);gameApi.updateProfile({completedLevels:[],isFastTrackEnabled:true});
const switched=fixture(CompareBalanceScene,{levelId:'nf_004'});switched.scene.answer('left');const sameBeam=switched.scene.beam;switched.scene.resize();assert.equal(switched.scene.beam,sameBeam,'Resize does not kill active completion feedback');
soundStub.setReducedMotion(true);switched.scene.applyReducedMotion();const old=started.length;switched.flushFeedback();assert.equal(started.length,old+1,'Switching to reduced motion cannot strand pending feedback');assert.equal(switched.scene.beam.angle,-6);
soundStub.setReducedMotion(false);const cancelled=fixture(CompareBalanceScene,{levelId:'nf_004'});cancelled.scene.answer('left');const current=started.length;cancelled.shutdown.forEach(fn=>fn());cancelled.flushFeedback();assert.equal(started.length,current,'Leaving the scene cancels its queued transition');
console.log('PASS: feedback survives resize, reduced-motion skip resolves finite wait, shutdown cancels late navigation.');

// A long scrolling line must retain the mascot's coordinate space on pose changes.
soundStub.setReducedMotion(false);
gameApi.updateProfile({completedLevels:[],isFastTrackEnabled:true});
const companions=fixture(NumberLineScene,{levelId:'nf_008'});
companions.scene.session.current.data.sequence=Array.from({length:12},(_,i)=>i===2?null:i+4);
companions.scene.draw();
const stream=companions.scene.streamContainer;
stream.x=-900;
const neneStart={x:companions.scene.nene.x,y:companions.scene.nene.y};
companions.scene.setNenePose('nene_quiet_help');
assert.equal(companions.scene.nene.parentContainer,stream);
assert.equal(companions.scene.nene.x,neneStart.x);
assert.equal(companions.scene.nene.y,neneStart.y);
companions.scene.setNenePose('nene_idle');
companions.scene.answer(6);
assert.equal(companions.scene.nene.parentContainer,stream,'Answer pose must stay inside the scrolling stream');
companions.flushFeedback();
assert.equal(companions.scene.nene.parentContainer,stream);
assert.equal(companions.scene.hero.parentContainer,stream);
assert.equal(companions.scene.hero.x-companions.scene.nene.x,150,'Nene stays beside the hero through all twelve stones');
assert.equal(companions.scene.nene.y,555);
console.log('PASS: Nene hint/answer poses retain stream parent and stay beside the hero after a long scrolling jump sequence.');
