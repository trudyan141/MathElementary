// Behavioral tests on actual models/services/scene handlers. No browser.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const ts=require('../apps/game/node_modules/typescript');
const root=path.resolve(__dirname,'..'),storage=new Map(),cache=new Map(),started=[];
let uuid=0;
const soundStub={settings:{music:.35,effects:.7,voice:.8,reducedMotion:false},setVolume(c,v){this.settings[c]=Math.max(0,Math.min(1,v));},setReducedMotion(v){this.settings.reducedMotion=v;storage.set('math_kids_audio_settings',JSON.stringify(this.settings));},playPop(){},playCorrectChime(){},playFanfare(){},playSoftRetry(){},speakPrompt(){},stopVoice(){}};
let fetchHandler=async()=>({ok:false});
const navigatorStub={onLine:true};
const windowStub={location:{port:'5174',search:'',origin:'http://localhost:5174'},addEventListener(){},matchMedia(){return {matches:false}},speechSynthesis:{cancel(){}}};
class Object2D {
 constructor(x=0,y=0,key='',frame){Object.assign(this,{x,y,key,width:256,height:256,scaleX:1,scaleY:1,list:[],handlers:{},active:true,alpha:1,visible:true});if(frame&&textures.get(key).frames[frame]){this.width=textures.get(key).frames[frame].width;this.height=textures.get(key).frames[frame].height;}}
 setScale(x,y=x){this.scaleX=x;this.scaleY=y;return this;} setOrigin(x,y=x){this.originX=x;this.originY=y;return this;}
 setSize(w,h){this.hitWidth=w;this.hitHeight=h;return this;}setDisplaySize(w,h){return this.setScale(w/this.width,h/this.height);}
 setInteractive(){this.interactive=true;return this;}disableInteractive(){this.interactive=false;return this;}
 setVisible(v){this.visible=v;return this;}setAlpha(v){this.alpha=v;return this;}setDepth(){return this;}setText(){return this;}setFlipX(){return this;}
 on(event,fn){this.handlers[event]=fn;return this;}add(items){(Array.isArray(items)?items:[items]).forEach(i=>{i.parent=this;this.list.push(i);});return this;}
 addAt(item,index){item.parent=this;this.list.splice(index,0,item);return this;}
 destroy(){this.active=false;if(this.parent)this.parent.list=this.parent.list.filter(i=>i!==this);}
 setPosition(x,y){this.x=x;this.y=y;return this;}setX(x){this.x=x;return this;}setY(y){this.y=y;return this;}setTexture(key,frame){this.key=key;this.frame=frame;return this;}setAngle(v){this.angle=v;return this;}setStroke(){return this;}setShadow(){return this;}
 setTint(value){this.tint=value;return this;}
 setFrame(f){this.frame=f;return this;}play(){return this;}stop(){return this;}
}
const textureStore=new Map();
const textures={exists:()=>true,get(key){if(!textureStore.has(key))textureStore.set(key,{frames:{},has(n){return n in this.frames;},add(n,_source,x,y,width,height){this.frames[n]={x,y,width,height};}});return textureStore.get(key);}};
const phaser={Math:{Between:(a,b)=>Math.round((a+b)/2)},Scene:class {},Scenes:{Events:{SHUTDOWN:'shutdown'}}};
function load(file){if(cache.has(file))return cache.get(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));
 const source=ts.transpileModule(fs.readFileSync(file,'utf8').replaceAll('import.meta.env.DEV','false'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
 const module={exports:{}};const req=(id)=>{if(id==='phaser')return phaser;if(id.endsWith('/services/audio'))return {soundService:soundStub};const dest=path.resolve(path.dirname(file),id);return load(dest.endsWith('.json')?dest:dest+'.ts');};
 vm.runInNewContext(source,{module,exports:module.exports,require:req,window:windowStub,navigator:navigatorStub,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},fetch:(...args)=>fetchHandler(...args),AbortController,URL,URLSearchParams,crypto:{randomUUID:()=>`test-run-${++uuid}`},Date,console},{filename:file});cache.set(file,module.exports);return module.exports;}
const model=load(path.join(root,'apps/game/src/models/tapCount.ts'));
const catalog=load(path.join(root,'apps/game/src/models/regionPath.ts'));
const {gameApi}=load(path.join(root,'apps/game/src/services/api.ts'));
const {TapCountScene}=load(path.join(root,'apps/game/src/scenes/TapCountScene.ts'));
const {VictoryScene}=load(path.join(root,'apps/game/src/scenes/VictoryScene.ts'));
const registry=new Map();
function fixture(klass,data,scenePlugin={}){const scene=new klass(),timers=[],shutdown=[],removedListeners=[];const create=(x,y,key,frame)=>new Object2D(x,y,key,frame);
 Object.assign(scene,{scale:{width:1920,height:1080,displaySize:{width:960},on(){},off(){}},textures,add:{image:create,sprite:create,container:create,text:create,zone:create,rectangle:create},
 children:{removeAll(){}},events:{on(){},off(){},once(event,fn){if(event==='shutdown')shutdown.push(fn);}},input:{on(){},off(event){removedListeners.push(event);},keyboard:{on(){},off(event){removedListeners.push(event);}}},registry:{get:k=>registry.get(k),set:(k,v)=>registry.set(k,v)},
 sys:{isActive:()=>true,settings:{key:klass.name}},time:{addEvent(config){const timer={...config,removed:false,remove(){this.removed=true;}};timers.push(timer);return timer;},delayedCall(delay,callback){const timer={delay,callback,removed:false,remove(){this.removed=true;}};timers.push(timer);return timer;},removeAllEvents(){timers.forEach(t=>t.remove());}},
 tweens:{add(){},killAll(){},killTweensOf(){}},anims:{exists:()=>true},scene:{manager:{keys:{WorldMapScene:{},VictoryScene:{},Gameplay03Scene:{},Gameplay03FScene:{},SummaryRetryScene:{}}},start:(key,data)=>started.push({key,data}),restart(){},...scenePlugin}});scene.init(data);scene.preload();scene.create();return {scene,timers,shutdown,removedListeners};}
for(const id of ['nf_001','nf_002']){const round=new model.TapCountRound(catalog.blueprintForLevel(id).blueprint);assert.equal(round.tap(-1).accepted,false);assert.equal(round.tap(round.target).accepted,false);for(let i=0;i<round.target;i++){assert.equal(round.tap(i).accepted,true);assert.equal(round.tap(i).accepted,false);}assert.equal(round.counted.size,id==='nf_001'?4:7);}
assert.throws(()=>new model.TapCountRound({...catalog.blueprintForLevel('nf_001').blueprint,deterministicValidation:{expectedAnswer:99}}));
for(const [index,heroId]of ['chibi_bo_superman','chibi_miu_cat','chibi_dino'].entries()){
 gameApi.updateProfile({chosenAvatarId:heroId,completedLevels:[],totalStars:0,totalAcorns:0});
 let f=fixture(TapCountScene,{levelId:'nf_001'});assert.equal(f.scene.heroId,heroId);assert.ok(f.scene.tokenViews.get(0).hitWidth>=180);
 f.scene.update(0,125);f.scene.count(0);f.scene.count(0);assert.equal(f.scene.round.counted.size,1,'Duplicate token is ignored');f.scene.count(1);f.scene.count(2);f.scene.count(3);f.scene.count(3);
 assert.equal(f.scene.settled,true);assert.equal(gameApi.getProfile().totalStars,3);assert.equal(gameApi.getProfile().totalAcorns,30);
 const completion=f.timers.find(t=>t.delay===650);completion.callback();assert.equal(started.at(-1).key,'VictoryScene');assert.equal(started.at(-1).data.result.chosenAvatarId,heroId);
 let result=started.at(-1).data.result;let v=fixture(VictoryScene,{result});v.scene.finishSequence();assert.equal(v.scene.sequenceFinished,true);v.scene.continueToMap();assert.equal(started.at(-1).key,'WorldMapScene');assert.equal(registry.get('number-forest-path-focus').levelId,'nf_002');
 f=fixture(TapCountScene,{levelId:'nf_001'});for(let i=0;i<4;i++)f.scene.count(i);assert.equal(registry.get('last-level-result').acorns,0,'Replay gives no duplicate currency');assert.equal(gameApi.getProfile().totalStars,3);assert.equal(gameApi.getProfile().totalAcorns,30);
 f=fixture(TapCountScene,{levelId:'nf_002'});for(let i=0;i<7;i++)f.scene.count(i);assert.equal(f.scene.round.counted.size,7);assert.equal(gameApi.getProfile().totalAcorns,60);
}
gameApi.updateProfile({completedLevels:[]});let locked=fixture(TapCountScene,{levelId:'nf_002'});assert.ok(locked.scene.error,'Direct URL cannot unlock station 2');
let wrongHero=fixture(VictoryScene,{result:{...registry.get('last-level-result'),chosenAvatarId:'another-avatar'}});assert.equal(wrongHero.scene.result,undefined,'Victory cannot substitute a different hero');
const before=gameApi.getProfile().totalAcorns;assert.throws(()=>gameApi.recordLevelCompletion('nf_009',-1,30));assert.equal(gameApi.getProfile().totalAcorns,before);
console.log('PASS: four/seven tokens, duplicate taps, invalid blueprint, three hero continuity, result transition, next-level focus, replay reward idempotence, direct locked entry, invalid reward/result.');

module.exports={load,fixture,root,gameApi,started,registry,windowStub,navigatorStub,soundStub,setFetchHandler:(fn)=>{fetchHandler=fn;}};
