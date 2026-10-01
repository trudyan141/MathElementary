const assert=require('node:assert/strict'),path=require('node:path');
const {load,fixture,root,soundStub,gameApi}=require('./check-counting-loop.cjs');
const {TapCountScene}=load(path.join(root,'apps/game/src/scenes/TapCountScene.ts'));
const {PauseControlsScene}=load(path.join(root,'apps/game/src/scenes/PauseControlsScene.ts'));
const {openPause}=load(path.join(root,'apps/game/src/ui/pauseControls.ts'));
let paused=false,launched=0,resumed=0,stopped=0;
gameApi.updateProfile({completedLevels:[]});const owner=fixture(TapCountScene,{levelId:'nf_001'},{isActive:()=>false,launch(){assert.equal(paused,true,'owner must pause before a cached overlay creates');launched++;},pause(){paused=true;}}).scene;
owner.count(0);const before=owner.round.counted.size;openPause(owner);assert.equal(paused,true);assert.equal(owner.input.enabled,false);assert.equal(owner.input.keyboard.enabled,false);assert.equal(launched,1);
let p=fixture(PauseControlsScene,{owner:'Gameplay03Scene'},{isPaused:()=>paused,get:()=>owner,resume(){resumed++;paused=false;},stop(){stopped++;}}).scene;
p.drag={id:8,channel:'voice',x:0,knob:{x:0}};p.move({id:9,x:1000});assert.equal(soundStub.settings.voice,.8);p.move({id:8,x:270});assert.equal(soundStub.settings.voice,.5);p.move({id:8,x:900});assert.equal(soundStub.settings.voice,1);p.release({id:8,x:-100});assert.equal(soundStub.settings.voice,0);assert.equal(p.drag,undefined);
soundStub.setReducedMotion(true);p.resume();p.resume();assert.equal(resumed,1);assert.equal(owner.reduced,true);assert.equal(owner.round.counted.size,before);assert.equal(owner.input.enabled,true);assert.equal(owner.input.keyboard.enabled,true);
paused=true;p=fixture(PauseControlsScene,{owner:'Gameplay03Scene'},{isPaused:()=>true,get:()=>owner,stop(){stopped++;},start(key){assert.equal(key,'WorldMapScene');}}).scene;const history=gameApi.getHistory().length;p.leave();assert.equal(gameApi.getHistory().length,history);
console.log('PASS: pause freezes owning scene/input, volume pointer ownership and clamping, resume once, reduced-motion preserves answer model, exit retains ledger.');

// The close path must restore gameplay even when its presentation hook fails.
paused=true;owner.input.enabled=false;owner.input.keyboard.enabled=false;
owner.applyReducedMotion=()=>{throw new Error('presentation failure');};
p=fixture(PauseControlsScene,{owner:'Gameplay03Scene'},{isPaused:()=>true,get:()=>owner,resume(){resumed++;paused=false;},stop(){stopped++;}}).scene;
const prior=resumed;const log=console.error;console.error=()=>{};try{p.resume();p.resume();}finally{console.error=log;}
assert.equal(resumed,prior+1);assert.equal(paused,false);assert.equal(owner.input.enabled,true);assert.equal(owner.input.keyboard.enabled,true);
console.log('PASS: cached modal starts after owner pause; failed motion hook cannot strand paused input.');
