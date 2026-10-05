// Actual reward/texture/probe handlers with bounded deterministic fixtures; no browser or ENV.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const {EventEmitter}=require('node:events');
const h=require('./check-counting-loop.cjs');
const {VictoryScene}=h.load(path.join(h.root,'apps/game/src/scenes/VictoryScene.ts'));
const {setNumberDisplayValue}=h.load(path.join(h.root,'apps/game/src/ui/gameplayArt.ts'));
for (const avatar of ['chibi_bo_superman','chibi_miu_cat','chibi_dino']) for(const reward of [0,1,3,30,60]) {
 h.gameApi.updateProfile({chosenAvatarId:avatar});
 const profile=h.gameApi.getProfile();
 const result={levelId:'nf_001',childId:profile.childId,chosenAvatarId:profile.chosenAvatarId,stars:3,acorns:reward,screenId:'03',runId:'perf-fixture'};
 const f=h.fixture(VictoryScene,{result});const s=f.scene;
 assert.equal(s.acornPool.length,Math.min(8,reward));assert.equal(s.sparklePool.length,10);
 const container=s.rewardCount,slots=[...container.list],objectCount=f.objects.length;
 const walletBefore=h.gameApi.getProfile().totalAcorns;
 for(let value=0;value<=reward;value++)s.updateRewardCount(value);
 assert.equal(s.rewardCount,container);assert.deepEqual(container.list,slots,'Counter reuses digit instances');
 s.burstChestSparkles(500,500);
 const bursts=f.tweens.filter(t=>t.targets&&s.sparklePool.includes(t.targets)&&t.scaleX!==undefined);
 assert.equal(bursts.length,6);for(const tween of bursts){assert(tween.scaleY*tween.targets.height>=24&&tween.scaleY*tween.targets.height<=36);tween.onComplete();}
 s.flyReward();
 f.flushFeedback();
 assert(s.sequenceFinished);assert.equal(s.displayedReward,reward);
 assert.equal(f.objects.length,objectCount,'Flight/finalization allocate no new images');
 assert(s.acornPool.every(image=>!image.visible));assert(s.sparklePool.every(image=>!image.visible));
 assert(s.actionButtons.every(button=>button.visible&&button.alpha===1));
 const finishTweens=f.tweens.length;s.finishSequence();assert.equal(f.tweens.length,finishTweens,'Completion idempotent');
 assert.equal(h.gameApi.getProfile().totalAcorns,walletBefore,'Presentation never awards wallet');
}
for(const phase of ['stars','chest','flight']) {
 const p=h.gameApi.getProfile(),f=h.fixture(VictoryScene,{result:{levelId:'nf_001',childId:p.childId,chosenAvatarId:p.chosenAvatarId,stars:3,acorns:30,screenId:'03'}});
 const s=f.scene;if(phase==='chest')s.burstChestSparkles(0,0);if(phase==='flight')s.flyReward();
 const oldTimers=[...f.timers];s.onResize();assert(s.sequenceFinished);assert.equal(s.displayedReward,30);
 const count=f.tweens.length;for(const timer of oldTimers)timer.callback();assert.equal(f.tweens.length,count,'Stale presentation timer cannot restart after resize');
 assert(s.actionButtons.every(button=>button.visible&&button.alpha===1));
}
{
 const p=h.gameApi.getProfile(),f=h.fixture(VictoryScene,{result:{levelId:'nf_001',childId:p.childId,chosenAvatarId:p.chosenAvatarId,stars:3,acorns:30,screenId:'03'}});
 h.documentStub.hidden=true;f.scene.update(0,10000);assert(!f.scene.sequenceFinished,'Hidden time excluded from watchdog');h.documentStub.hidden=false;
 f.scene.update(0,5999);assert(!f.scene.sequenceFinished);f.scene.update(1,1);assert(f.scene.sequenceFinished);
}
{
 h.soundStub.setReducedMotion(true);const p=h.gameApi.getProfile();
 const f=h.fixture(VictoryScene,{result:{levelId:'nf_001',childId:p.childId,chosenAvatarId:p.chosenAvatarId,stars:3,acorns:30,screenId:'03'}});
 assert(f.scene.sequenceFinished);assert.equal(f.scene.sparklePool.length,0);assert.equal(f.scene.displayedReward,30);h.soundStub.setReducedMotion(false);
}
{
 const p=h.gameApi.getProfile(),f=h.fixture(VictoryScene,{result:{levelId:'nf_001',childId:p.childId,chosenAvatarId:p.chosenAvatarId,stars:3,acorns:30,screenId:'03'}});
 const staleTween=f.tweens.find(t=>t.onComplete);h.documentStub.hidden=true;f.scene.onResize();assert(!f.scene.sequenceFinished,'Hidden resize defers celebration/finalization');
 h.documentStub.hidden=false;f.scene.update(0,16);assert(f.scene.sequenceFinished);const count=f.tweens.length;staleTween.onComplete();assert.equal(f.tweens.length,count,'Stale tween ignored after redraw');
}
{
 const s=new VictoryScene();s.result={acorns:30};s.update(0,10000);assert(!s.sequenceFinished,'Missing asset retry UI is not finalized as a ready reward scene');
}
const {installTextureBudget,claimSceneTextures,trimUnusedSceneTextures}=h.load(path.join(h.root,'apps/game/src/services/textureBudget.ts'));
function scene(){const load=new EventEmitter();load.isLoading=()=>false;return {events:new EventEmitter(),load,children:{list:[]},sys:{isActive:()=>false,isPaused:()=>false,isSleeping:()=>false}};}
const a=scene(),b=scene(),keys=new Map(),removed=[];
const game={events:new EventEmitter(),scene:{scenes:[a,b]},anims:{getAnimsFromTexture:key=>key==='animated'?['global-anim']:[]},textures:{getTextureKeys:()=>[...keys.keys()],get:key=>({source:[{width:100,height:100}]}),exists:key=>keys.has(key),remove:key=>{keys.delete(key);removed.push(key);}}};
installTextureBudget(game,40000);
for(const key of ['phase3-bg','cached-hero','animated']){keys.set(key,true);a.load.emit('addfile',key,'image',a.load,{url:'/assets/media/hash.webp'});}
a.sys.isPaused=()=>true;game.events.emit('scenehandoffready');game.events.emit('postrender');assert.equal(removed.length,0);
a.sys.isPaused=()=>false;b.sys.isActive=()=>true;claimSceneTextures(b,['cached-hero']);
game.events.emit('scenehandoffready');game.events.emit('postrender');assert.deepEqual(removed,['phase3-bg']);assert(keys.has('cached-hero'));assert(keys.has('animated'));
b.sys.isActive=()=>false;b.events.emit('start');game.events.emit('scenehandoffready');game.events.emit('postrender');assert(removed.includes('cached-hero'));assert(keys.has('animated'),'Never evict global animation frame sources');
keys.set('preload-keep',true);a.load.emit('addfile','preload-keep','image');keys.set('unused-prior-game',true);a.load.emit('addfile','unused-prior-game','image');trimUnusedSceneTextures(game,['preload-keep']);assert(keys.has('preload-keep'));assert(!keys.has('unused-prior-game'),'Trim before preload releases stopped gameplay while preserving declared cache hits');
game.events.emit('destroy');assert.equal(a.load.listenerCount('addfile'),0);
// Probe keeps short reward phases separate and excludes pause/hidden time.
const ts=require('../apps/game/node_modules/typescript');const mod={exports:{}};
const probeWindow={location:{search:'?perf=1'}},doc={hidden:false,addEventListener(){},removeEventListener(){}};
const source=ts.transpileModule(fs.readFileSync('apps/game/src/services/performanceProbe.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
vm.runInNewContext(source,{module:mod,exports:mod.exports,URLSearchParams,window:probeWindow,document:doc,performance});
let active=true;const v={sys:{settings:{key:'VictoryScene'},isActive:()=>active},load:new EventEmitter(),children:{length:0}};
const pg={events:new EventEmitter(),scale:new EventEmitter(),scene:{scenes:[v],getScenes:()=>[v]},textures:{getTextureKeys:()=>[],get(){}},canvas:{width:2560,height:1080,clientWidth:844,clientHeight:356}};
mod.exports.installPerformanceProbe(pg);pg.events.emit('rewardstage',{stage:'flight'});
for(const t of [10,26,42,102])pg.events.emit('step',t);
doc.hidden=true;pg.events.emit('step',1000);doc.hidden=false;pg.events.emit('step',2000);pg.events.emit('step',2016);
active=false;pg.events.emit('step',4000);active=true;pg.events.emit('step',5000);pg.events.emit('step',5016);
pg.events.emit('rewardstage',{stage:'controls-ready'});
const snap=probeWindow.mathKidsPerformance.snapshot();assert.equal(snap.rewardStages[0].sampleCount,5);assert.equal(snap.rewardStages[0].framesOver50Ms,1);assert.equal(snap.canvas.backingHeight,1080);
pg.events.emit('destroy');assert.equal(pg.events.listenerCount('rewardstage'),0);
console.log('PASS: 0/1/3/30/60 reward counts, bounded pools/intended sparkle scale, stable counter/actors, resize epochs/deadline/no wallet mutation; cached/paused/animated texture ownership; segmented probe excludes hidden/pause. iPhone Canvas/FPS QA pending.');
