// Headless behavioral checks; no browser or claim of visual acceptance.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('../apps/game/node_modules/typescript');
const root = path.resolve(__dirname, '..');
const calls = [];
class Object2D {
  constructor(x = 0, y = 0, key = '') { Object.assign(this, { x, y, key, width: key === 'nene_idle' ? 1024 : 204, height: key === 'nene_idle' ? 1024 : 317, scaleX: 1, scaleY: 1, visible: true, alpha: 1, data: {}, handlers: {}, list: [] }); }
  setDisplaySize(w,h) { this.scaleX=w/this.width; this.scaleY=h/this.height;return this; }
  setScale(x,y=x) { this.scaleX=x;this.scaleY=y;return this; }
  setPosition(x,y) { this.x=x;this.y=y;return this; }
  setX(x) { this.x=x;return this; }
  setY(y) { this.y=y;return this; }
  setOrigin(x,y=x) { this.originX=x;this.originY=y;return this; }
  setAngle(v) {this.angle=v;return this;} setDepth() { return this; } setTint(v) { this.tint=v;return this; }
  setAlpha(v) { this.alpha=v;return this; } setVisible(v) { this.visible=v;return this; }
  setData(k,v) { this.data[k]=v;return this; } getData(k) { return this.data[k]; }
  setInteractive() { this.interactive=true;this.input={enabled:true};return this; } disableInteractive() { this.interactive=false;if(this.input)this.input.enabled=false;return this; }
  setColor(v) { this.color=v;return this; } setText(v) { this.text=v;return this; }
  setFlipX(v) { this.flipX=v;return this; } setSize() {return this;}
  on(k,fn) { this.handlers[k]=fn;return this; } add(v) { for(const child of (Array.isArray(v)?v:[v])){this.list.push(child);child.parentContainer=this;}return this; }
  fillStyle() {return this;} lineStyle(){return this;} fillEllipse(){return this;} strokeLineShape(){return this;}
  getWorldTransformMatrix() { let x=this.x,y=this.y,p=this.parentContainer;while(p){x+=p.x;y+=p.y;p=p.parentContainer;}return {tx:x,ty:y,applyInverse:(px,py)=>({x:px-x,y:py-y})}; }
  destroy() { this.destroyed=true; }
}
const Phaser = { Scene: class {}, Geom: { Line: class {} }, Math: { Clamp: (n,a,b)=>Math.max(a,Math.min(b,n)) }, Scenes: { Events: { SHUTDOWN: 'shutdown' } } };
function loadTS(file) {
  const source=ts.transpileModule(fs.readFileSync(file,'utf8').replaceAll('import.meta.env', '({ VITE_API_BASE_URL: "https://api.test" })'), { compilerOptions: { module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2022, esModuleInterop:true }}).outputText;
  const module={exports:{}};
  const req=(id)=>{
    if(id==='phaser') return Phaser;
    if(id.endsWith('/services/api') || (id==='./api' && file.includes('/services/')))  return {gameApi:{getProfile:()=>({childId:'test-child',completedLevels:[]}),getCampaignPlayCount:()=>0,updateProfile:()=>calls.push('profile-update')}};
    if(id.endsWith('/services/audio')) return {soundService:{playPop(){},speakPrompt(){},stopVoice(){}}};
    const target=path.resolve(path.dirname(file),id);
    return id.endsWith('.json')?JSON.parse(fs.readFileSync(target,'utf8')):loadTS(target+'.ts');
  };
  vm.runInNewContext(source,{localStorage:{getItem(){return null;}},module,exports:module.exports,require:req,window:{addEventListener(){},removeEventListener(){}}},{filename:file});
  return module.exports;
}
const model=loadTS(path.join(root,'apps/game/src/models/regionPath.ts'));
const {WorldMapScene}=loadTS(path.join(root,'apps/game/src/scenes/WorldMapScene.ts'));
function fixture(reduced=false) {
  const scene=new WorldMapScene(), queue=[];
  Object.assign(scene,{currentView:'region-level-path',chosenAvatarKey:'chibi_miu_cat',currentLevelId:'nf_001',completedLevels:['nf_001'],reducedMotion:reduced,
    textures:{get:()=>({has:()=>true,getSourceImage:()=>({width:2560,height:1080})})},time:{addEvent(config){return {...config,remove(){}};},delayedCall(delay,callback){return {delay,callback,remove(){}};}},scale:{width:1920,height:1080,displaySize:{width:960},off(){}},registry:{get(){},set(){}},
    input:{on(){},off(name){calls.push('off:'+name);}},game:{events:{emit:(name,data)=>calls.push({name,data})}},scene:{manager:{keys:{}},start(){throw Error('Unexpected scene handoff');}}});
  const create=(x,y,key)=>new Object2D(x,y,key);
  scene.add={image:create,text:create,zone:create,container:create,graphics:()=>create(0,0)};
  scene.pathContainer=create(0,0);scene.hudContainer=create(0,0);
  scene.forestLevels=model.layoutPath(model.FOREST_CATALOG,1080);
  scene.tweens={add(config){const entry={config,stopped:false,stop(){this.stopped=true;}};queue.push(entry);return entry;},killTweensOf(targets){const set=new Set(Array.isArray(targets)?targets:[targets]);queue.forEach(entry=>{if((Array.isArray(entry.config.targets)?entry.config.targets:[entry.config.targets]).some(t=>set.has(t)))entry.stopped=true;});}};
  scene.createForestPathView();
  function flush() {
    let guard=100;
    while(queue.length&&guard--){const entry=queue.shift(),c=entry.config;if(entry.stopped||c.repeat===-1)continue;
      for(const target of (Array.isArray(c.targets)?c.targets:[c.targets]))for(const key of ['x','y','t','alpha','scaleX','scaleY'])if(typeof c[key]==='number')target[key]=c[key];
      c.onUpdate?.();c.onComplete?.();
    }
    assert.ok(guard>0,'Tweens terminate');
  }
  return {scene,flush};
}
const levels=model.layoutPath(model.FOREST_CATALOG,1080);
assert.equal(levels.length,model.FOREST_CATALOG.length);assert.equal(levels.at(-1).levelId,'nf_010');assert.equal(levels.filter(l=>l.isBoss).length,1);
assert.equal(model.levelAccess(levels,'nf_002',[]),'locked');
assert.equal(model.levelAccess(levels,'nf_002',['nf_001']),'available');
assert.equal(model.levelAccess(levels,'nf_010',[],true),'available');
assert.equal(model.levelAccess(levels,'no-such-level',[],true),'locked');
assert.equal(model.resolveFocus(levels,'nf_010',[]).levelId,'nf_001');
assert.equal(model.blueprintForLevel('nf_009').screenId,'03E');
const extended=model.layoutPath(Array.from({length:15},(_,i)=>({levelId:`test_${i}`,order:i+1,nameVi:'Trạm',isBoss:i===3})),1080);
assert.equal(extended.length,15);assert.ok(model.pathWidth(extended)>2880);assert.equal(extended[3].isBoss,true);assert.equal(extended[14].isBoss,false);
assert.equal(model.scrollForNode(9999,1920,2880),-960);
assert.equal(model.scrollForNode(260,2560,2880),0);
const start={x:20,y:80},end={x:500,y:40};
assert.equal(model.hopPoint(start,end,0,42).y,80);assert.equal(model.hopPoint(start,end,1,42).y,40);assert.equal(model.hopPoint(start,end,.5,42).y,18);
let f=fixture();
assert.equal(f.scene.levelNodes.get('nf_003').hit.interactive,false,'Locked node is inert');
assert.equal(f.scene.pathActors.y,levels[0].y+14);
const node=f.scene.levelNodes.get('nf_002').hit;
const nm=node.getWorldTransformMatrix();const pointer={id:1,x:nm.tx,y:nm.ty,isDown:true};
f.scene.onPathPointerDown(pointer,[node]);f.scene.onPathPointerMove({...pointer,x:pointer.x+40});f.scene.onPathPointerUp({...pointer,x:pointer.x+40},[node]);
assert.equal(f.scene.isMovingHero,false,'Swipe must not trigger a hop');
f.scene.onPathPointerDown(pointer,[node]);f.scene.onPathPointerUp(pointer,[node]);assert.equal(f.scene.isMovingHero,true);
f.scene.onPathPointerDown(pointer,[node]);f.scene.onPathPointerUp(pointer,[node]);f.flush();
assert.equal(f.scene.currentLevelId,'nf_002');assert.equal(f.scene.pathActors.x,levels[1].x);assert.equal(f.scene.pathActors.y,levels[1].y+14);
assert.equal(f.scene.heroBody.scaleX,1);assert.equal(f.scene.heroBody.scaleY,1);
assert.equal(calls.filter(v=>v.name==='region-level-selected').length,1,'Completing the hop enters gameplay exactly once');
assert.ok(!calls.includes('profile-update'),'Selecting a station must not write fake progress before gameplay exists');
f=fixture(true);f.scene.moveHeroToNode(levels[1]);assert.equal(f.scene.currentLevelId,'nf_002');assert.equal(f.scene.isMovingHero,false);assert.equal(f.scene.pathHopTween,undefined,'Reduced motion does not schedule a jump');
f=fixture();f.scene.moveHeroToNode(levels[1]);f.scene.cancelPathMotion();f.flush();assert.equal(f.scene.currentLevelId,'nf_001');assert.equal(f.scene.pathActors.x,levels[0].x);assert.equal(f.scene.isMovingHero,false,'Leaving mid-hop must reset movement');
f=fixture();f.scene.moveHeroToNode(levels[2]);assert.equal(f.scene.isMovingHero,false,'Locked station cannot move the actor');
f=fixture();f.scene.onPathPointerDown(pointer,[f.scene.levelNodes.get('nf_002').hit]);f.scene.onPathPointerOutside(pointer);assert.equal(f.scene.gesture,undefined,'Release outside cancels tap');
f=fixture();f.scene.onPathPointerDown(pointer,[f.scene.levelNodes.get('nf_002').hit]);f.scene.onPathPointerDown({...pointer,id:2},[]);assert.equal(f.scene.gesture.id,1,'Second finger cannot replace gesture');
f.scene.shutdown();assert.ok(calls.includes('off:pointerupoutside'),'Shutdown removes owned outside listener');
f=fixture(true);f.scene.scene.manager.keys.Gameplay03Scene={};let started=0;f.scene.scene.start=(key,data)=>{started++;assert.equal(key,'Gameplay03Scene');assert.equal(data.levelId,'nf_002');};
const previousHandoffs=calls.filter(v=>v.name==='region-level-selected').length;f.scene.moveHeroToNode(levels[1]);assert.equal(started,1);f.scene.openLevel(levels[1]);assert.equal(started,1,'Repeated taps cannot start another scene while leaving');assert.equal(calls.filter(v=>v.name==='region-level-selected').length,previousHandoffs,'Real scene transition and external event are mutually exclusive');
console.log('PASS: progression, extended catalog/boss metadata, blueprint adapter, alpha foot grounding, tap vs swipe, spam, reduced motion, cancellation, one truthful handoff.');

// Rapid reversals replace the transition only; idle bobbing keeps its own child.
for (const reduced of [false,true]) {
 const scene=new WorldMapScene(),queue=[],groups=[];
 const create=(x,y,key)=>new Object2D(x,y,key);
 Object.assign(scene,{reducedMotion:reduced,scale:{width:1920,height:1080},overviewContainer:create(0,0),regionGroups:groups,gameTexts:[],add:{container:(x,y,children)=>create(x,y).add(children||[]),image:create,text:create},tweens:{add(c){queue.push({c,stopped:false});return {};},killTweensOf(t){queue.filter(v=>v.c.targets===t).forEach(v=>v.stopped=true);}}});
 scene.createLockedGrayscaleIsland({relX:.5,relY:.5,width:240,height:180,textureKey:'locked',nameVi:'Vùng khóa'});
 const island=groups[0].group,hit=island.list[0],clouds=island.list.slice(1,4);
 hit.handlers.pointerover();hit.handlers.pointerout();hit.handlers.pointerover();
 for(const cloud of clouds){assert.equal(queue.filter(v=>!v.stopped&&v.c.targets===cloud).length,reduced?0:1);assert.equal(queue.filter(v=>!v.stopped&&v.c.targets===cloud.list[0]&&v.c.repeat===-1).length,reduced?0:1);}
 hit.handlers.pointerup({id:99});
 for(const cloud of clouds)assert.equal(queue.filter(v=>!v.stopped&&v.c.targets===cloud).length,reduced?0:1);
}
console.log('PASS: cloud reversal replaces transitions without fighting idle bobbing; reduced motion skips both.');
