const assert=require('node:assert/strict'),path=require('node:path');
const {load,fixture,root,gameApi,soundStub}=require('./check-counting-loop.cjs');
const {DragDropScene}=load(path.join(root,'apps/game/src/scenes/DragDropScene.ts'));
const {TapCountScene}=load(path.join(root,'apps/game/src/scenes/TapCountScene.ts'));
const {setGamePreference,gamePreference}=load(root+'/apps/game/src/services/preferences.ts');
assert.equal(gamePreference('autoHints'),false);assert.equal(gamePreference('showLevelRequirements'),true);
let fresh=fixture(TapCountScene,{levelId:'nf_001'});assert.equal(fresh.timers.some(t=>t.delay===3000),false,'Default OFF cannot schedule an automatic hint');
setGamePreference('autoHints',true);
gameApi.updateProfile({isFastTrackEnabled:true,completedLevels:[]});soundStub.settings.voice=0;soundStub.setReducedMotion(true);
let f=fixture(TapCountScene,{levelId:'nf_001'});f.timers.find(t=>t.delay===3000).callback();assert.equal(f.scene.visualCue.key,'caption_hint_mark');assert.equal(f.scene.nene.key,'nene_quiet_help');const mark=f.scene.visualCue;f.scene.count(0);assert.equal(mark.active,false);
f=fixture(DragDropScene,{levelId:'nf_005'});f.timers.find(t=>t.delay===3000).callback();assert.equal(f.scene.visualCue.key,'caption_hint_mark');assert.equal(f.scene.options.length,0);f.scene.interactionKey({key:'1'});f.scene.interactionKey({key:'Enter'});f.scene.interactionKey({key:'2'});f.scene.interactionKey({key:'Enter'});assert.equal(f.scene.session.moved.size,2);assert.equal(f.scene.options.length,3);f.scene.interactionKey({key:'Enter'});assert.equal(f.scene.session.moved.size,2);
setGamePreference('autoHints',false);assert.equal(f.scene.visualCue.active,false,'Live OFF clears the hand immediately');assert.equal(f.scene.nene.key,'nene_idle','Live OFF restores Nene from the pointing hint pose');
console.log('PASS: muted/reduced-motion gets static target cue and Nene gesture, cue clears after activity, keyboard manipulates real tokens before answer cards.');

const {retryMissingArt}=load(path.join(root,'apps/game/src/ui/artFallback.ts'));const hits=[];let restarted,exited=false;const fallbackScene={scale:{width:1920,height:1080},textures:{exists:()=>false},add:{text(){return {setOrigin(){return this;}};},zone(){const hit={setInteractive(){return this;},on(name,fn){this.action=fn;return this;}};hits.push(hit);return hit;}},scene:{restart(data){restarted=data;}}};assert.equal(retryMissingArt(fallbackScene,['parchment_modal'],{owner:'paused-game'},()=>exited=true),true);hits[0].action();assert.equal(restarted.owner,'paused-game');hits[1].action();assert.equal(exited,true);console.log('PASS: missing modal art provides retry with owner context and safe resume/exit.');
