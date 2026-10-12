// Actual models and Canvas modal methods in Node, no browser/ENV/DB writes.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('../apps/game/node_modules/typescript'),root=path.resolve(__dirname,'..'),storage=new Map();
const manifest=JSON.parse(fs.readFileSync(root+'/apps/game/public/assets/shared/asset-manifest.json','utf8'));
const assets=Object.assign({},...Object.values(manifest.families).map(f=>f.assets));
function load(file,mocks={}){const mod={exports:{}};const source=ts.transpileModule(fs.readFileSync(root+'/'+file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;vm.runInNewContext(source,{module:mod,exports:mod.exports,require:id=>{if(id in mocks)return mocks[id];throw Error('Unexpected import '+id);},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}},{filename:file});return mod.exports;}
const model=load('apps/game/src/models/islandCelebration.ts');
const result={levelId:'nf_010',childId:'child-a',runId:'first',firstCompletion:true,correctCount:10,totalQuestions:10};
const level={levelId:'nf_010',worldId:'number_forest',gradeLevel:1,campaignConfig:{boss:{actorAssetId:'forest_spirit'}}};
const adminBoss={...level,levelId:'nf_019',mechanicType:'review_manifest',gameplayData:{bossActorAssetId:'forest_spirit'}};
assert(model.isIslandBossLevel(adminBoss),'Published review_manifest boss does not use the BossRun renderer');
assert(model.isIslandBossLevel({...adminBoss,campaignConfig:undefined},true),'Published boss placement is authoritative');
assert(!model.isIslandBossLevel({...adminBoss,campaignConfig:undefined},false),'An ordinary review practice is not an island boss');
assert.equal(model.islandCelebrationFor(result,{...adminBoss,campaignConfig:{boss:{actorAssetId:'boss_addition_lion'}}},true,'child-a').bossAsset,'forest_spirit','Popup uses the boss actually shown by review_manifest');
const info=model.islandCelebrationFor(result,level,true,'child-a');assert(info);assert(info.message.includes('Rừng Số Học'));assert(info.message.includes('Lớp 1'));assert.equal(info.clapAsset,'forest_spirit_clap');
for(const invalid of [{firstCompletion:false},{correctCount:9},{totalQuestions:0},{incorrectQuestionIds:['wrong']},{practice:{seed:1}},{remediationQuestId:'quest'}])assert.equal(model.islandCelebrationFor({...result,...invalid},level,true,'child-a'),undefined);
assert.equal(model.islandCelebrationFor(result,level,false,'child-a'),undefined);assert.equal(model.islandCelebrationFor(result,level,true,'child-b'),undefined);
assert(model.claimCelebration(info));assert(!model.claimCelebration(info));assert.equal(load('apps/game/src/models/islandCelebration.ts').celebrationSeen(info),true,'Seen survives module/service reload');
const other=model.islandCelebrationFor({...result,childId:'child-b'},level,true,'child-b');assert(model.claimCelebration(other),'Children have independent milestones');
const grade2=model.islandCelebrationFor(result,{...level,gradeLevel:2},true,'child-a');assert(model.claimCelebration(grade2));assert(grade2.message.includes('Lớp 2'));
const yeti=model.islandCelebrationFor(result,{worldId:'measurement_mountain'},true,'child-a');assert.equal(yeti.clapAsset,'boss_measurement_yeti_clap');
const lion=model.islandCelebrationFor(result,{worldId:'addition_village'},true,'child-a');assert.equal(lion.clapAsset,'boss_addition_lion_clap');assert(model.claimCelebration(lion));
const beaver=model.islandCelebrationFor(result,{worldId:'subtraction_river',mechanicType:'review_manifest',gameplayData:{bossActorAssetId:'boss_subtraction_beaver'}},true,'child-a');assert.equal(beaver.clapAsset,'boss_subtraction_beaver_clap');assert(model.claimCelebration(beaver));assert(!model.claimCelebration(beaver));assert.equal(model.islandCelebrationFor(result,{worldId:'subtraction_river',campaignConfig:{boss:{actorAssetId:'boss_subtraction_beaver'}}},true,'child-a').clapAsset,beaver.clapAsset);
const dragon=model.islandCelebrationFor(result,{worldId:'time_castle',gradeLevel:1},true,'child-a');assert.equal(dragon.clapAsset,'boss_time_dragon_clap');assert(!dragon.message.includes('hoàn thành cả sáu'));
const regionIds=Object.keys(model.ISLAND_CELEBRATIONS),catalogs=Object.fromEntries(regionIds.map((worldId,i)=>[worldId,[{levelId:'published-boss-'+i,worldId,gradeLevel:1,isBoss:true,status:'published'}]])),completed=regionIds.map((_,i)=>'published-boss-'+i);
const regions=model.completedKingdomRegions(completed,catalogs);assert.equal(regions.length,6);assert(model.islandCelebrationFor(result,{worldId:'time_castle',gradeLevel:1},true,'child-a',regions).message.includes('hoàn thành cả sáu'));
assert.equal(model.completedKingdomRegions(completed.slice(1),catalogs).length,5);assert.equal(model.completedKingdomRegions([],catalogs).length,0);assert.equal(model.completedKingdomRegions(completed,{...catalogs,time_castle:[{...catalogs.time_castle[0],isBoss:false}]}).length,5);
class Node{
 constructor(x=0,y=0){Object.assign(this,{x,y,active:true,list:[],data:{},scaleX:1,scaleY:1,visible:true,width:0,height:0});}
 add(nodes){for(const child of Array.isArray(nodes)?nodes:[nodes]){child.parent=this;this.list.push(child);}return this;}
 setScale(x,y=x){this.scaleX=x;this.scaleY=y;return this;}setOrigin(){return this;}setDepth(){return this;}setSize(w,h){this.width=w;this.height=h;return this;}
 setTint(){return this;}setInteractive(){this.interactive=true;return this;}setVisible(v){this.visible=v;return this;}setData(k,v){this.data[k]=v;return this;}
 destroy(){this.active=false;this.list.forEach(child=>child.destroy());} }
let applause=0,stopped=0,spoken=0;const audio={soundService:{playIslandApplause(){applause++;return {stop(){stopped++;},pause(){},resume(){}};},speakPrompt(){spoken++;}}};
const art={art(_s,x,y,key,h){assert(assets[key]);const n=new Node(x,y);n.key=key;n.width=h*1.65;n.height=h;return n;},framedArt(_s,x,y,key,frame,h){assert(assets[key].frames[frame]);const n=new Node(x,y);n.height=h;n.frame=frame;return n;},gameButton(_s,x,y,label,action,reduced,width){const n=new Node(x,y);n.label=label;n.action=action;n.width=width;n.height=100;return n;}};
const {IslandCelebrationModal,celebrationLayout}=load('apps/game/src/ui/islandCelebrationModal.ts',{'phaser':{},'./gameplayArt':art,'../services/audio':audio,'../../public/assets/shared/asset-manifest.json':manifest});
for(const info of [model.islandCelebrationFor(result,level,true,'child-a'),lion,beaver,yeti,dragon])for(const [width,height,reduced] of [[1920,1080,false],[1280,720,true],[844,390,false]]){
 const timers=[],tweens=[],input={topOnly:false},scene={scale:{width,height},game:{canvas:{clientWidth:width}},input,cache:{audio:{get(){return {};}}},
 add:{rectangle:(x,y)=>new Node(x,y),container:(x,y,children)=>new Node(x,y).add(children||[]),text:(x,y,value,style)=>{const n=new Node(x,y);n.text=value;n.width=style.wordWrap.width;const avg=Number.parseInt(style.fontSize)*.54;n.height=Math.ceil(value.length/Math.floor(n.width/avg))*(Number.parseInt(style.fontSize)+style.lineSpacing)+14;return n;}},
 time:{addEvent(config){const timer={config,remove(){this.removed=true;}};timers.push(timer);return timer;},delayedCall(delay,callback){return this.addEvent({delay,callback});}},
 tweens:{add(config){const tween={config,remove(){this.removed=true;}};tweens.push(tween);return tween;}}};
 let exits=0;const before=applause,modal=new IslandCelebrationModal(scene,info,reduced,()=>exits++,true),l=celebrationLayout(width,height),content=modal.root.list[1];
 assert.equal(input.topOnly,true);assert(l.w*l.scale<=width-72);assert(l.h*l.scale<=height-72);
 const button=content.list.find(n=>n.data.islandCelebrationContinue),texts=content.list.filter(n=>n.text);assert(button.width>=440);assert(button.height*l.scale>=88);
 assert(texts.every(n=>n.x-n.width/2>=-l.w*.4&&n.x+n.width/2<=l.w*.4));
 assert(texts.at(-1).y+texts.at(-1).height<button.y-50,'Wrapped body stays above the button');assert(button.y+50<l.h*.44,'Button stays in the cream parchment');
 const poses=content.list.filter(n=>['open','closed','apart','together'].includes(n.frame));assert.equal(poses.length,2);assert.equal(poses[0].visible,!reduced);assert.equal(poses[1].visible,reduced);
 if(reduced)assert(!timers.some(t=>t.config.repeat),'Reduced motion skips clapping loop/firework');else {timers.find(t=>t.config.repeat).config.callback();assert.equal(poses[0].visible,false);assert.equal(poses[1].visible,true);timers.find(t=>t.config.delay===300).config.callback();assert.equal(tweens.length,12,'Bounded radial fireworks use canonical sprite');}
 button.action();assert.equal(exits,1);assert.equal(applause,before+1);modal.destroy();assert(timers.every(t=>t.removed));assert(tweens.every(t=>t.removed));assert.equal(input.topOnly,false);
 const silent=new IslandCelebrationModal(scene,info,reduced,()=>{},false);assert.equal(applause,before+1,'Resize does not repeat applause');silent.destroy();
}
for(const key of ['island_celebration_panel','forest_spirit_clap','boss_addition_lion_clap','boss_subtraction_beaver_clap'])assert(fs.existsSync(root+'/apps/game/public/'+assets[key].path));
const wav=fs.readFileSync(root+'/apps/game/public/assets/shared/audio/sfx/island-clear-v1.wav');assert.equal(wav.toString('ascii',0,4),'RIFF');assert.equal(wav.readUInt16LE(22),2);assert.equal(wav.readUInt32LE(24),44100);assert.equal(wav.length,564524);
// Exercise the real audio owner: pause offsets, live gain, mute and decode failure.
const {soundService:realAudio}=load('apps/game/src/services/audio.ts',{
 './pinnedRuntime':{isPreviewWindow:()=>false,pinned:()=>undefined},'./voiceClient':{},
 '../../../../packages/shared-types/src/voice':{},'./browserTts':{},
});
const sources=[],gains=[],ctx={currentTime:1,destination:{},createBufferSource(){const node={connect(){},disconnect(){},stop(){this.stopped=true;},start(_when,offset){this.offset=offset;}};sources.push(node);return node;},createGain(){const node={gain:{value:0,setValueAtTime(value){this.value=value;}},connect(){},disconnect(){}};gains.push(node);return node;}};
realAudio.getContext=()=>ctx;
const owner=realAudio.playIslandApplause({duration:3.2});assert.equal(sources.at(-1).offset,0);
ctx.currentTime=1.5;owner.pause();assert(sources.at(-1).stopped);owner.resume();assert.equal(sources.at(-1).offset,.5);
realAudio.setVolume('effects',.2);assert.equal(gains.at(-1).gain.value,.13);
realAudio.setVolume('effects',0);assert(sources.at(-1).stopped);assert.equal(realAudio.sceneSounds.size,0);
realAudio.setVolume('effects',.7);ctx.createBufferSource=()=>{throw Error('Decode unavailable');};
assert.doesNotThrow(()=>realAudio.playIslandApplause({duration:3.2}));assert.equal(realAudio.sceneSounds.size,0);
// Actual Victory integration: first reward completion -> one modal -> overview, not path.
let preview=false,created=0,announces=[],destroyed=0,route;
class MockModal{constructor(_s,_i,_r,_go,announce){created++;announces.push(announce);}destroy(){destroyed++;}pause(){}resume(){}}
const current={...result,childId:'victory-child',chosenAvatarId:'chibi_dino',stars:3,acorns:30,screenId:'BossRun'};
let activeChild='victory-child',activeAvatar='chibi_dino';
const {VictoryScene}=load('apps/game/src/scenes/VictoryScene.ts',{
 '../services/practiceSession':{},'../services/preferences':{prefersReducedMotion:()=>false},'phaser':{Scene:class{}},
 '../../public/assets/shared/asset-manifest.json':manifest,'../models/regionPath':{blueprintForLevel:()=>({blueprint:adminBoss,screenId:'03GPlus'}),getActiveCatalog:()=>[{levelId:current.levelId,isBoss:true}]},
 '../services/api':{gameApi:{getCachedLearningCatalog:()=>[],getProfile:()=>({childId:activeChild,completedLevels:[]}),getChosenAvatarId:()=>activeAvatar}},'../services/audio':{soundService:{stopVoice(){}}},
 '../ui/gameplayArt':{HERO_IDS:['chibi_dino','chibi_miu_cat']},'../services/pinnedRuntime':{isPreviewWindow:()=>preview},
 '../models/islandCelebration':model,'../ui/islandCelebrationModal':{IslandCelebrationModal:MockModal},
 '../../public/assets/shared/audio/sfx/celebration-sound-manifest.json':JSON.parse(fs.readFileSync(root+'/apps/game/public/assets/shared/audio/sfx/celebration-sound-manifest.json')),
});
const victory=new VictoryScene();victory.registry={get(){}};victory.init({result:current});assert(victory.celebration);
Object.assign(victory,{chest:{setScale(){return this;},setAngle(){return this;},stop(){return this;},setFrame(){return this;}},anchorChest(){},updateRewardCount(){},tween(){},tweens:{add(){},killAll(){}},time:{removeAllEvents(){}},children:{removeAll(){}},draw(){},scene:{start(key,data){route={key,data};}}});
victory.finishSequence();victory.finishSequence();assert.equal(created,1);assert.equal(victory.celebrationActive,true);
victory.onResize();assert.equal(created,2);assert.deepEqual(announces,[true,false]);assert(destroyed);
victory.continueCelebration();victory.continueCelebration();assert.equal(route.key,'WorldMapScene');assert.equal(route.data.view,'world-overview');assert.equal(route.data.regionId,'number_forest');
const duplicate=new VictoryScene();duplicate.registry=victory.registry;duplicate.init({result:current});assert.equal(duplicate.celebration,undefined);
activeChild='second-character';activeAvatar='chibi_miu_cat';
const second=new VictoryScene();second.registry=victory.registry;second.init({result:{...current,childId:activeChild,chosenAvatarId:activeAvatar}});
assert(second.celebration,'Second character profile gets its own first boss celebration after first character passed');
assert.notEqual(second.celebration.key,victory.celebration.key);assert(!model.celebrationSeen(second.celebration));
const stale=new VictoryScene();stale.registry=victory.registry;stale.init({result:current});assert.equal(stale.celebration,undefined,'Previous character result cannot celebrate the newly selected character');
activeChild='victory-child';activeAvatar='chibi_dino';
preview=true;const admin=new VictoryScene();admin.registry=victory.registry;admin.init({result:{...current,childId:'victory-child'}});assert.equal(admin.celebration,undefined);
console.log('PASS: first boss clear once per child/grade/island, replay/practice/retry/ordinary exclusions, durable claim; real modal input blocking, wrapping/CTA bounds, resize/reduced motion, bounded fireworks and audio teardown; production assets + stereo WAV. Canvas/audio QA pending.');
