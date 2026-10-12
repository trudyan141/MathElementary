// Behavioral tests on actual models/services/scene handlers. No browser.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const ts=require('../apps/game/node_modules/typescript');
const root=path.resolve(__dirname,'..'),storage=new Map(),cache=new Map(),started=[];
let uuid=0,practiceSeed=1000;
const soundStub={settings:{music:.35,effects:.7,voice:.8,reducedMotion:false},setVolume(c,v){this.settings[c]=Math.max(0,Math.min(1,v));},setReducedMotion(v){this.settings.reducedMotion=v;storage.set('math_kids_audio_settings',JSON.stringify(this.settings));},playPop(){},playCorrectChime(){},playFanfare(){},playSoftRetry(){},speakPrompt(){},speakHint(){},replayQuestion(){},prepareVoice(){},stopVoice(){}};
let fetchHandler=async()=>({ok:false});
const navigatorStub={onLine:true};
const documentStub={hidden:false};
const windowStub={location:{port:'5174',search:'',origin:'http://localhost:5174'},addEventListener(){},matchMedia(){return {matches:false}},speechSynthesis:{cancel(){}}};
class Object2D {
 constructor(x=0,y=0,key='',frame){Object.assign(this,{x,y,key,frame,width:256,height:256,scaleX:1,scaleY:1,list:[],handlers:{},active:true,alpha:1,visible:true});if(frame&&textures.get(key).frames[frame]){this.width=textures.get(key).frames[frame].width;this.height=textures.get(key).frames[frame].height;}}
 setScale(x,y=x){this.scaleX=x;this.scaleY=y;return this;} setOrigin(x,y=x){this.originX=x;this.originY=y;return this;}
 setSize(w,h){this.hitWidth=w;this.hitHeight=h;return this;}setDisplaySize(w,h){return this.setScale(w/this.width,h/this.height);}
 setInteractive(){this.interactive=true;return this;}disableInteractive(){this.interactive=false;return this;}
 setWordWrapWidth(v){this.wrapWidth=v;return this;}setData(k,v){this.data??={};this.data[k]=v;return this;}getData(k){return this.data?.[k];}setVisible(v){this.visible=v;return this;}setAlpha(v){this.alpha=v;return this;}setDepth(){return this;}setText(){return this;}setFontSize(size){this.fontSize=size;return this;}setFlipX(){return this;}
 on(event,fn){this.handlers[event]=fn;return this;}add(items){(Array.isArray(items)?items:[items]).forEach(i=>{i.parent=this;this.list.push(i);});return this;}
 get parentContainer(){return this.parent;}
 removeAll(destroy=false){const old=this.list;this.list=[];if(destroy)old.forEach(item=>item.destroy());return this;}
 addAt(item,index){item.parent=this;this.list.splice(index,0,item);return this;}
 once(event,fn){return this.on(event,fn);}off(event,fn){if(this.handlers[event]===fn)delete this.handlers[event];return this;}
 getWorldTransformMatrix(){let tx=this.x,ty=this.y,sx=this.scaleX,sy=this.scaleY;for(let p=this.parent;p;p=p.parent){tx=p.x+tx*p.scaleX;ty=p.y+ty*p.scaleY;sx*=p.scaleX;sy*=p.scaleY;}return {tx,ty,transformPoint:(x,y)=>({x:tx+x*sx,y:ty+y*sy}),applyInverse:(x,y)=>({x:(x-tx)/sx,y:(y-ty)/sy})};}
 destroy(){this.handlers.destroy?.();this.active=false;if(this.parent)this.parent.list=this.parent.list.filter(i=>i!==this);}
 setPosition(x,y){this.x=x;this.y=y;return this;}setX(x){this.x=x;return this;}setY(y){this.y=y;return this;}setTexture(key,frame){this.key=key;this.frame=frame;return this;}setAngle(v){this.angle=v;return this;}setStroke(){return this;}setShadow(){return this;}
 setTint(value){this.tint=value;return this;}
 setFrame(f){this.frame=f;return this;}play(){return this;}stop(){return this;}
}
const textureStore=new Map();
const textures={exists:()=>true,get(key){if(!textureStore.has(key))textureStore.set(key,{frames:{},has(n){return n in this.frames;},add(n,_source,x,y,width,height){this.frames[n]={x,y,width,height};}});return textureStore.get(key);}};
const phaser={Math:{Between:(a,b)=>Math.round((a+b)/2),FloatBetween:(a,b)=>(a+b)/2,Clamp:(v,min,max)=>Math.max(min,Math.min(max,v))},Scene:class {},Scenes:{CREATING:4,Events:{SHUTDOWN:'shutdown'}}};
function load(file){if(cache.has(file))return cache.get(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));
 const source=ts.transpileModule(fs.readFileSync(file,'utf8').replaceAll('import.meta.env', '({ DEV: false, PROD: false, VITE_API_BASE_URL: "" })'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
 const module={exports:{}};cache.set(file,module.exports);const req=(id)=>{if(id==='phaser')return phaser;if(id==='@math-for-kids/shared-types')return load(path.join(root,'packages/shared-types/src/index.ts'));if(id.endsWith('/services/audio'))return {soundService:soundStub};const dest=path.resolve(path.dirname(file),id);return load(dest.endsWith('.json')?dest:dest+'.ts');};
 vm.runInNewContext(source,{module,exports:module.exports,require:req,window:windowStub,document:documentStub,navigator:navigatorStub,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},fetch:(...args)=>fetchHandler(...args),AbortController,URL,URLSearchParams,crypto:{randomUUID:()=>`test-run-${++uuid}`,getRandomValues:array=>{array[0]=++practiceSeed;return array;}},Date,console,structuredClone,performance,setTimeout,clearTimeout},{filename:file});return module.exports;}
const model=load(path.join(root,'apps/game/src/models/tapCount.ts'));
const catalog=load(path.join(root,'apps/game/src/models/regionPath.ts'));
const {gameApi}=load(path.join(root,'apps/game/src/services/api.ts'));
const {TapCountScene}=load(path.join(root,'apps/game/src/scenes/TapCountScene.ts'));
const {VictoryScene}=load(path.join(root,'apps/game/src/scenes/VictoryScene.ts'));
const registry=new Map();
function fixture(klass,data,scenePlugin={},assetAudit=false){const scene=new klass(),timers=[],shutdown=[],removedListeners=[],loaded=new Set(),tweens=[],inputHandlers={},objects=[];const create=(x,y,key,frame)=>{if(assetAudit&&key&&key!=='text')assert.ok(loaded.has(key),'Texture drawn without preload: '+key);const object=new Object2D(x,y,key,frame);objects.push(object);return object;};
 Object.assign(scene,{scale:{width:1920,height:1080,displaySize:{width:960},on(){},off(){}},textures:assetAudit?{...textures,exists:key=>loaded.has(key)}:textures,load:{image(key,url){assert.ok(fs.existsSync(path.join(root,'apps/game/public',url.replace(/^\//,''))),'Missing asset file '+url);loaded.add(key);}},add:{image:create,sprite:create,container:(x,y)=>new Object2D(x,y),text:(x,y,text)=>new Object2D(x,y,text),zone:(x,y)=>new Object2D(x,y),rectangle:(x,y)=>new Object2D(x,y),graphics:()=>Object.assign(new Object2D(0,0),{fillStyle(){return this;},fillRoundedRect(){return this;},lineStyle(){return this;},strokeRoundedRect(){return this;},clear(){return this;},beginPath(){return this;},moveTo(){return this;},lineTo(){return this;},strokePath(){return this;}})},
 children:{list:objects,removeAll(){}},events:{on(){},off(){},once(event,fn){if(event==='shutdown')shutdown.push(fn);}},input:{on(event,fn){(inputHandlers[event]??=[]).push(fn);},off(event){removedListeners.push(event);},keyboard:{on(){},off(event){removedListeners.push(event);}}},registry:{get:k=>registry.get(k),set:(k,v)=>registry.set(k,v)},
 sys:{isActive:()=>true,settings:{key:klass.name}},time:{addEvent(config){const timer={...config,removed:false,remove(){this.removed=true;}};timers.push(timer);return timer;},delayedCall(delay,callback){const timer={delay,callback,removed:false,remove(){this.removed=true;}};timers.push(timer);return timer;},removeAllEvents(){timers.forEach(t=>t.remove());}},
 tweens:{add(config){tweens.push(config);return {stop(){config.done=true;}};},killAll(){tweens.forEach(t=>t.done=true);},killTweensOf(){}},anims:{exists:()=>true},scene:{manager:{keys:{WorldMapScene:{},VictoryScene:{},Gameplay03Scene:{},Gameplay03FScene:{},SummaryRetryScene:{}}},start:(key,data)=>started.push({key,data}),restart(){},...scenePlugin}});scene.init(data);scene.preload();scene.create();const flushFeedback=()=>{for(let step=0;step<100;step++){let progress=false;
 for(const t of [...tweens]){if(t.done||t.repeat===-1)continue;t.done=true;progress=true;for(const target of Array.isArray(t.targets)?t.targets:[t.targets])for(const key of ['x','y','angle','p','t','scaleX','scaleY','alpha'])if(typeof t[key]==='number')target[key]=t[key];t.onUpdate?.();t.onComplete?.({},[]);}
 for(const t of [...timers]){if(t.done||t.removed||t.loop||t.delay>=3000)continue;t.done=true;progress=true;t.callback();}
 if(!progress)return;}throw Error('Feedback did not settle');};
 return {scene,timers,tweens,objects,shutdown,removedListeners,flushFeedback,dispatchInput:(event,p)=>inputHandlers[event]?.forEach(fn=>fn(p))};}
if (require.main === module) {
for(const id of ['nf_001','nf_002']){const round=new model.TapCountRound(catalog.blueprintForLevel(id).blueprint);assert.equal(round.tap(-1).accepted,false);assert.equal(round.tap(round.target).accepted,false);for(let i=0;i<round.target;i++){assert.equal(round.tap(i).accepted,true);assert.equal(round.tap(i).accepted,false);}assert.equal(round.counted.size,id==='nf_001'?4:7);}
assert.throws(()=>new model.TapCountRound({...catalog.blueprintForLevel('nf_001').blueprint,deterministicValidation:{expectedAnswer:99}}));
for(const [index,heroId]of load(root+'/packages/shared-types/src/avatars.ts').SELECTABLE_AVATAR_IDS.entries()){
 gameApi.updateProfile({childId:'counting-child-'+index,chosenAvatarId:heroId,completedLevels:[],totalStars:0,totalAcorns:0});
 let f=fixture(TapCountScene,{levelId:'nf_001'});assert.equal(f.scene.heroId,heroId);assert.ok(f.scene.tokenViews.get(0).hitWidth>=180);
 f.scene.update(0,125);f.scene.count(0);f.scene.count(0);assert.equal(f.scene.round.counted.size,1);for(let i=1;i<f.scene.round.target;i++)f.scene.count(i);
 assert(f.scene.settled);assert.equal(gameApi.getProfile().totalAcorns,0,'One play cannot award a multi-play station');f.flushFeedback();
 const required=gameApi.getCampaignPlaysRequired('nf_001',catalog.blueprintForLevel('nf_001').blueprint.campaignConfig);
 for(let play=1;play<required;play++){const next=started.at(-1);assert.equal(next.key,'Gameplay03Scene');assert(next.data.campaignReplay&&next.data.practice);f=fixture(TapCountScene,next.data);for(let i=0;i<f.scene.round.target;i++)f.scene.count(i);f.flushFeedback();}
 assert.equal(gameApi.getProfile().totalStars,0);assert.equal(gameApi.getProfile().totalAcorns,3,'Exactly one first-cycle reward');assert.equal(started.at(-1).key,'VictoryScene');assert.equal(started.at(-1).data.result.chosenAvatarId,heroId);
 let result=started.at(-1).data.result;let v=fixture(VictoryScene,{result});v.scene.finishSequence();assert(v.scene.sequenceFinished);v.scene.continueToMap();assert.equal(started.at(-1).key,'WorldMapScene');
 for(let play=0;play<required;play++){f=fixture(TapCountScene,{levelId:'nf_001'});for(let i=0;i<f.scene.round.target;i++)f.scene.count(i);f.flushFeedback();}
 assert.equal(gameApi.getProfile().totalStars,0);assert.equal(gameApi.getProfile().totalAcorns,4,'Replay cycle awards exactly one diligence acorn');
 for(let play=0;play<required;play++){f=fixture(TapCountScene,{levelId:'nf_002'});for(let i=0;i<f.scene.round.target;i++)f.scene.count(i);f.flushFeedback();}
 assert.equal(gameApi.getProfile().totalAcorns,7);
}
gameApi.updateProfile({completedLevels:[]});let locked=fixture(TapCountScene,{levelId:'nf_002'});assert.ok(locked.scene.error,'Direct URL cannot unlock station 2');
let wrongHero=fixture(VictoryScene,{result:{...registry.get('last-level-result'),chosenAvatarId:'another-avatar'}});assert.equal(wrongHero.scene.result,undefined,'Victory cannot substitute a different hero');
const before=gameApi.getProfile().totalAcorns;assert.throws(()=>gameApi.recordLevelCompletion('nf_009',-1,30));assert.equal(gameApi.getProfile().totalAcorns,before);
console.log('PASS: four/seven tokens, duplicate taps, invalid blueprint, three hero continuity, result transition, next-level focus, replay reward idempotence, direct locked entry, invalid reward/result.');

}

module.exports={load,fixture,root,gameApi,started,registry,windowStub,navigatorStub,documentStub,soundStub,setFetchHandler:(fn)=>{fetchHandler=fn;}};
