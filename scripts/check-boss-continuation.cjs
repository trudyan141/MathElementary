// Real boss coordinator/practice service, Phaser lifecycle order; no browser or live data.
const assert=require('node:assert/strict'),{EventEmitter}=require('node:events');
const h=require('./check-counting-loop.cjs');
const {ForestBossRunScene}=h.load(h.root+'/apps/game/src/scenes/ForestBossRunScene.ts');
const {requestPractice}=h.load(h.root+'/apps/game/src/services/practiceSession.ts');
const {saveBossRun}=h.load(h.root+'/apps/game/src/models/bossRun.ts');
const {setBossBlueprintSnapshots}=h.load(h.root+'/apps/game/src/models/regionPath.ts');
const {compileContent}=h.load(h.root+'/packages/shared-types/src/content-runtime.ts');
const constants=require('../apps/game/node_modules/phaser/src/scene/const.js');
assert.equal(constants.CREATING,4);
const level={...compileContent('boss-resume-count','tap_count',{targetCount:3,objectType:'apple'}).blueprint,contentVersionId:'boss-resume-count_v1'};
setBossBlueprintSnapshots([level]);
function lifecycle(scene={}){
 let status=constants.CREATING;
 scene.events=new EventEmitter();
 scene.sys={settings:{get status(){return status;}},isActive:()=>status===constants.RUNNING,isPaused:()=>status===constants.PAUSED};
 return {scene,created(){status=constants.RUNNING;scene.events.emit('create',scene);},shutdown(){status=constants.SHUTDOWN;scene.events.emit('shutdown');}};
}
function resume(bossLevelId,completed){
 const f=lifecycle(new ForestBossRunScene()),transitions=[];
 f.scene.scene={start:(key,data)=>transitions.push({key,data})};
 const context={bossRunId:'saved-boss',bossLevelId,childId:h.gameApi.getProfile().childId,levelIds:[...(completed.length?['done-round']:[]),level.levelId],blueprints:[level],completed,introSeen:true};
 saveBossRun(context);
 // init without context follows the same persisted-session path as reopening the game.
 f.scene.init(completed.length?{levelId:bossLevelId}:{context});f.scene.create();
 assert.equal(transitions.length,0,'CREATING must wait, not cancel the next round');
 assert.equal(f.scene.events.listenerCount('create'),1);
 f.created();
 assert.equal(transitions.length,1,'Saved boss must enter gameplay after RUNNING');
 assert.equal(transitions[0].key,'Gameplay03Scene');
 assert.equal(transitions[0].data.levelId,level.levelId);
 assert.equal(transitions[0].data.bossContext.completed.length,completed.length,'Completed rounds are preserved');
 assert.equal(transitions[0].data.practice.contentVersionId,level.contentVersionId,'Historical blueprint stays pinned');
 f.scene.events.emit('create');assert.equal(transitions.length,1,'Continuation enters once');
 assert.equal(f.scene.events.listenerCount('shutdown'),0);
}
resume('av_019',[]); // Reload after intro saved, before the first task exists.
resume('av_019',[{levelId:'done-round',runId:'done-run'}]); // Between boss rounds.
resume('nf_010',[{levelId:'done-round',runId:'done-run'}]);
let ready=0,failed=0;
const stopped=lifecycle();requestPractice(stopped.scene,level.levelId,()=>ready++,()=>failed++);
stopped.shutdown();stopped.created();assert.equal(ready,0);assert.equal(failed,0);assert.equal(stopped.scene.events.listenerCount('create'),0,'Shutdown removes deferred continuation');
const replaced=lifecycle();requestPractice(replaced.scene,level.levelId,()=>ready+=100,()=>failed++);requestPractice(replaced.scene,level.levelId,()=>ready++,()=>failed++);
replaced.created();assert.equal(ready,1,'Replacement cancels old create listener');
requestPractice(replaced.scene,level.levelId,()=>ready++,()=>failed++);assert.equal(ready,2,'Already-running requests remain immediate');
requestPractice(replaced.scene,'missing-published-blueprint',()=>ready++,()=>failed++);assert.equal(failed,1,'Invalid blueprint takes explicit recovery callback');
console.log('PASS: addition/forest saved boss continuation, pinned revision/completed rounds, create lifecycle, once, shutdown, replacement, running request and failure recovery.');

// Real summit layout uses identical reserved regions for intro and completion.
const {mountainSummitLayout}=h.load(h.root+'/apps/game/src/ui/bossRoundMarker.ts');
for(const [width,height] of [[1920,1080],[1280,720],[960,720],[2560,1440]]){
 const g=mountainSummitLayout(width,height),flagWidth=g.flagHeight*1387/819;
 assert(g.firstFlagY-g.flagHeight/2>232,'Flags clear the actual title board');
 assert(g.firstFlagY+g.rowStep+g.flagHeight/2+18<=g.stationY-g.stationHeight+.01,'Both rows clear the station, closed or open');
 assert(g.spacing>=flagWidth+14-.01,'Flags do not overlap one another');
 assert(g.countX+48<g.startX-flagWidth/2,'Count stays outside flags and doorway');
 assert(g.startX-flagWidth/2>0&&g.startX+4*g.spacing+flagWidth/2<width,'All ten flags stay in view');
}
console.log('PASS: summit intro/completion flags clear title and door, spaced rows and separate count at four viewport sizes.');
