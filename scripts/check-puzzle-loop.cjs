// Headless behavior on real model/scene handlers, not a browser/visual test.
const assert=require('node:assert/strict'),path=require('node:path');
const {load,fixture,root,gameApi,started,registry,windowStub}=require('./check-counting-loop.cjs');
const {PuzzleGateRound}=load(path.join(root,'apps/game/src/models/puzzleGate.ts'));
const {blueprintForLevel}=load(path.join(root,'apps/game/src/models/regionPath.ts'));
const {PuzzleGateScene}=load(path.join(root,'apps/game/src/scenes/PuzzleGateScene.ts'));
const {SummaryRetryScene}=load(path.join(root,'apps/game/src/scenes/SummaryRetryScene.ts'));
const {VictoryScene}=load(path.join(root,'apps/game/src/scenes/VictoryScene.ts'));
const blueprint=blueprintForLevel('nf_003').blueprint;
let round=new PuzzleGateRound(blueprint);
assert.equal(round.place('circle','bad').accepted,false);
assert.equal(round.place('triangle','slot_circle').correct,false);
assert.equal(round.place('circle','slot_circle').correct,true);
assert.equal(round.place('circle','slot_circle').accepted,false);
assert.equal(round.place('square','slot_square').complete,true);
assert.equal([...round.missed].join(','),'slot_circle');
round=new PuzzleGateRound(blueprint,['slot_circle']);assert.ok(round.filled.has('slot_square'));assert.equal(round.activeSlots.length,1);
assert.throws(()=>new PuzzleGateRound(blueprint,[]));assert.throws(()=>new PuzzleGateRound(blueprint,['slot_bad']));assert.throws(()=>new PuzzleGateRound(blueprint,['slot_circle','slot_circle']));
for(const hero of ['chibi_bo_superman','chibi_miu_cat','chibi_dino']){
 gameApi.updateProfile({chosenAvatarId:hero,completedLevels:['nf_001','nf_002'],totalStars:6,totalAcorns:60});
 let f=fixture(PuzzleGateScene,{levelId:'nf_003'}),s=f.scene;
 assert.equal(s.heroId,hero);assert.equal(s.targets.size,2);assert.equal(s.tokens.size,4);
 // One pointer owns a drag. No-target release does not produce a question attempt.
 const token=s.tokens.get('circle');token.handlers.pointerdown({id:1,x:token.x,y:token.y});s.move({id:2,x:1000,y:500});assert.equal(s.activeDrag.id,1);
 s.move({id:1,x:1200,y:700});s.release({id:2});assert.ok(s.activeDrag);s.release({id:1});assert.equal(s.round.attempts.size,0);
 // Resize cancels drag and keeps answered model state.
 s.place('circle','slot_circle');s.tokens.get('square').handlers.pointerdown({id:3,x:1000,y:930});s.resize();assert.equal(s.activeDrag,undefined);assert.ok(s.round.filled.has('slot_circle'));
 s.place('square','slot_square');s.place('square','slot_square');assert.equal(gameApi.getProfile().totalAcorns,90);assert.equal(gameApi.getProfile().totalStars,9);
 f.flushFeedback();assert.equal(started.at(-1).key,'VictoryScene');let result=started.at(-1).data.result;
 assert.equal(result.chosenAvatarId,hero);assert.equal(result.totalQuestions,2);assert.equal(result.correctCount,2);
 let v=fixture(VictoryScene,{result});v.scene.finishSequence();v.scene.replay();assert.equal(started.at(-1).key,'Gameplay03FScene');
 // Replay awards 5 acorns for diligence.
 f=fixture(PuzzleGateScene,{levelId:'nf_003'});f.scene.place('circle','slot_circle');f.scene.place('square','slot_square');assert.equal(registry.get('last-level-result').acorns,5);assert.equal(gameApi.getProfile().totalAcorns,95);
 // First wrong response persists in summary even after resolving the shape locally.
 gameApi.updateProfile({completedLevels:['nf_001','nf_002'],totalStars:6,totalAcorns:60});
 f=fixture(PuzzleGateScene,{levelId:'nf_003'});s=f.scene;s.place('triangle','slot_square');s.place('circle','slot_circle');s.place('square','slot_square');
 assert.equal(gameApi.getProfile().totalAcorns,60);assert.ok(!gameApi.getProfile().completedLevels.includes('nf_003'));
 f.flushFeedback();assert.equal(started.at(-1).key,'SummaryRetryScene');result=started.at(-1).data.result;
 assert.equal(result.correctCount,1);assert.equal(result.incorrectQuestionIds.join(','),'slot_square');
 let summary=fixture(SummaryRetryScene,{result});assert.ok(summary.scene.result);summary.scene.retry();const retry=started.at(-1);
 assert.equal(retry.key,'Gameplay03FScene');assert.equal(retry.data.retryQuestionIds.join(','),'slot_square');
 f=fixture(PuzzleGateScene,retry.data);assert.ok(f.scene.round.filled.has('slot_circle'));assert.equal(f.scene.tokens.get('circle').visible,false);
 f.scene.place('circle','slot_circle');assert.equal(f.scene.round.attempts.size,0,'Correct questions are not repeated');
 f.scene.place('square','slot_square');assert.equal(gameApi.getProfile().totalAcorns,90);assert.equal(registry.get('last-level-result').totalQuestions,1);
 summary=fixture(SummaryRetryScene,{result:{...result,incorrectQuestionIds:['slot_unknown']}});assert.equal(summary.scene.result,undefined);
}
gameApi.updateProfile({completedLevels:[]});assert.ok(fixture(PuzzleGateScene,{levelId:'nf_003'}).scene.error);
gameApi.updateProfile({completedLevels:['nf_001','nf_002']});
let dragFixture=fixture(PuzzleGateScene,{levelId:'nf_003'}),dragScene=dragFixture.scene;
let dragToken=dragScene.tokens.get('circle'),point=dragScene.targetPoint('slot_circle');
dragToken.handlers.pointerdown({id:7,x:dragToken.x,y:dragToken.y});dragScene.move({id:7,x:point.x+50,y:point.y});dragScene.release({id:7});
assert.equal(dragScene.round.filled.size,0,'Strict <50 fit, not <=50');assert.equal(dragScene.round.attempts.size,0);
// Fixture does not run tweens: settle the return-home tween before the next gesture.
Object.assign(dragToken,dragScene.homes.get('circle'));
dragToken.handlers.pointerdown({id:8,x:dragToken.x,y:dragToken.y});dragScene.move({id:8,x:point.x+49,y:point.y});dragScene.release({id:8});
assert.ok(dragScene.round.filled.has('slot_circle'),'Real drag handler snaps within 50');
dragScene.select('square');const squareTarget=dragScene.targets.get('slot_square');point=dragScene.targetPoint('slot_square');
squareTarget.handlers.pointerdown({id:9,...point});squareTarget.handlers.pointerup({id:10,...point});assert.ok(!dragScene.round.filled.has('slot_square'));
squareTarget.handlers.pointerdown({id:9,...point});squareTarget.handlers.pointerup({id:9,...point});assert.ok(dragScene.round.filled.has('slot_square'),'Select then tap uses same validation');
load(root+'/apps/game/src/services/preferences.ts').setGamePreference('autoHints',true);dragScene.resetHint();
dragFixture.shutdown.forEach(fn=>fn());assert.ok(dragFixture.removedListeners.includes('pointermove'));assert.ok(dragScene.hint.removed,'Owned hint cancelled on shutdown');
windowStub.matchMedia=()=>({matches:true});const f=fixture(PuzzleGateScene,{levelId:'nf_003'});f.scene.place('circle','slot_circle');f.scene.place('square','slot_square');assert.ok(f.timers.find(t=>t.delay===600));f.flushFeedback();assert.equal(started.at(-1).key,'VictoryScene');
console.log('PASS: puzzle geometry, one pointer, no-target drops, duplicates, resize preservation, three heroes, correct/summary transitions, retry only wrong slots, replay currency, invalid queues, locks, reduced-motion.');
