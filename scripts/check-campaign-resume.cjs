// Actual roster/map handlers with local storage adapter; no browser or ENV.
const assert = require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('../apps/game/node_modules/typescript');
const root=path.resolve(__dirname,'..'), storage=new Map(), cache=new Map(), registry=new Map(), started=[];
let uuid=0;
let fetchHandler=async()=>({ok:false});
const soundStub={playPop(){},settings:{music:.35,effects:.7,voice:.8,reducedMotion:false}};
function load(file) {
  if(cache.has(file))return cache.get(file);
  if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));
  const code=ts.transpileModule(fs.readFileSync(file,'utf8').replaceAll('import.meta.env','({DEV:false,PROD:false,VITE_API_BASE_URL:""})'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
  const mod={exports:{}};cache.set(file,mod.exports);
  const requireModule=id=>{
    if(id==='phaser')return {Scene:class {},Math:{Clamp:(value,min,max)=>Math.max(min,Math.min(max,value))}};
    if(id.endsWith('/services/audio'))return {soundService:soundStub};
    const dest=id==='@math-for-kids/shared-types'?path.join(root,'packages/shared-types/src/index.ts'):path.resolve(path.dirname(file),id);
    return load(/\.(ts|json)$/.test(dest)?dest:dest+'.ts');
  };
  vm.runInNewContext(code,{module:mod,exports:mod.exports,require:requireModule,structuredClone,console,Date,URL,URLSearchParams,AbortController,setTimeout:(fn,ms)=>setTimeout(fn,ms===8000?20:ms),clearTimeout,
    window:{location:{port:'5174',search:'',origin:'http://localhost:5174'},addEventListener(){},matchMedia:()=>({matches:false})},navigator:{onLine:false},
    localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},fetch:(...args)=>fetchHandler(...args),
    crypto:{randomUUID:()=>`resume-child-${++uuid}`}},{filename:file});
  return mod.exports;
}
const {gameApi}=load(root+'/apps/game/src/services/api.ts');
const {WorldMapScene} = load(root + '/apps/game/src/scenes/WorldMapScene.ts');
const {CharacterSelectScene} = load(root + '/apps/game/src/scenes/CharacterSelectScene.ts');
const {resumeRegion, resolveFocus, layoutPath, pathWidth, setDynamicCatalog, ADDITION_PATH_CATALOG, FOREST_CATALOG} = load(root + '/apps/game/src/models/regionPath.ts');
// Entering Addition from overview must use its route before async revalidation.
{
 const catalog=ADDITION_PATH_CATALOG;
 const forest=layoutPath(catalog,1080,'number_forest');
 const addition=layoutPath(catalog,1080,'addition_village');
 assert.equal(addition[0].x,270);assert.equal(addition[1].x-addition[0].x,290);
 assert.notEqual(addition[0].y,forest[0].y);
 assert.equal(pathWidth(addition,'addition_village'),addition.at(-1).x+300);
 for(const height of [720,1080,1440]){
  const resized=layoutPath(catalog,height,'addition_village');
  assert.equal(resized[1].x,addition[1].x);assert.equal(resized[0].y,680*height/1080);
 }
 const map=new WorldMapScene();
 Object.assign(map,{scale:{height:1080},registry:{set(){}},isAdditionIslandUnlocked:()=>true,refreshCatalogAndPath(){},ensureView(){}});
 const original=gameApi.getCachedLearningCatalog;
 gameApi.getCachedLearningCatalog=()=>catalog;
 soundStub.stopVoice=()=>{};
 try{map.transitionToRegionPath('addition_village');
  assert.equal(map.forestLevels[0].x,270);assert.equal(map.forestLevels[1].x,560);
  assert.equal(map.forestLevels[0].y,680);
 }finally{gameApi.getCachedLearningCatalog=original;setDynamicCatalog(FOREST_CATALOG);}
 console.log('PASS: Addition entry uses independent route geometry; region tail and resize preserve spacing.');
}
class MapObject {
  constructor(x=0,y=0) {Object.assign(this,{x,y,scaleX:.4,scaleY:.4,active:true,list:[]});}
  setDepth(){return this;}
  setAlpha(alpha){this.alpha=alpha;return this;}
  setVisible(visible){this.visible=visible;return this;}
  removeAll(){this.list=[];return this;}
  setScale(x,y=x){this.scaleX=x;this.scaleY=y;return this;}
  setPosition(x,y){this.x=x;this.y=y;return this;}
  setX(x){this.x=x;return this;}
  add(actor){this.list.push(actor);actor.parentContainer=this;return this;}
  remove(actor){this.list=this.list.filter(o=>o!==actor);actor.parentContainer=undefined;return this;}
  getWorldTransformMatrix(){let x=this.x,y=this.y,p=this.parentContainer;while(p){x+=p.x;y+=p.y;p=p.parentContainer;}return {transformPoint:(px,py)=>({x:px+x,y:py+y}),applyInverse:(px,py)=>({x:px-x,y:py-y})};}
}
function checkOverviewAspectRatio() {
  const profile=gameApi.getProfile();gameApi.updateProfile({currentWorld:'number_forest',currentLevel:'nf_001'});
  for(const key of ['chibi_bo_superman','chibi_miu_cat','chibi_dino']) {
    const frames=new Map(),map=new WorldMapScene();
    const image=(x,y,key,frame)=>{
      const node=new MapObject(x,y),bounds=frames.get(key+':'+frame);
      node.width=bounds?.width||(key.startsWith('nene_')?1024:key==='chibi_dino'?184:204);node.height=bounds?.height||(key.startsWith('nene_')?1024:311);
      node.setDisplaySize=(w,h)=>node.setScale(w/node.width,h/node.height);
      for(const method of ['setOrigin','setDepth','setTint','setAlpha','setInteractive','on'])node[method]=()=>node;
      return node;
    };
    Object.assign(map,{scale:{width:1920,height:1080},chosenAvatarKey:key,completedLevels:[],gameTexts:[],overviewContainer:new MapObject(),
      add:{container:(x,y)=>new MapObject(x,y),image,text:image},tweens:{add(){},killTweensOf(){}},
      textures:{get:key=>({has:frame=>frames.has(key+':'+frame),add:(frame,_source,x,y,width,height)=>frames.set(key+':'+frame,{width,height})})}});
    map.createAvailableIsland({id:'number_forest',relX:.2,relY:.5,width:400,height:500,textureKey:'island_number_forest',nameVi:'Rừng'},false);
    for(const actor of [map.overviewHero,map.overviewNene]) {
      assert.equal(actor.scaleX,actor.scaleY,'Overview preserves original sprite aspect ratio');
    }
    assert.equal(map.overviewHero.scaleY,140/(key==='chibi_bo_superman'?310:311));
    assert.equal(map.overviewNene.height*map.overviewNene.scaleY,70);
  }
  gameApi.updateProfile({currentWorld:profile.currentWorld,currentLevel:profile.currentLevel});
}
function checkIslandHop(reduced=false,cancel=false,sameIsland=false) {
  const map=new WorldMapScene(), source=new MapObject(300,500), destination=sameIsland?source:new MapObject(1100,480), overview=new MapObject(), hero=new MapObject(0,50), nene=new MapObject(65,25), queue=[],timers=[],entered=[];
  source.add(hero).add(nene);overview.add(source);if(!sameIsland)overview.add(destination);
  Object.assign(map,{currentView:'world-overview',overviewHero:hero,overviewNene:nene,overviewContainer:overview,regionGroups:[{group:source},{group:destination}],reducedMotion:reduced,
    tweens:{killTweensOf(){},add(config){queue.push(config);}},time:{delayedCall(ms,fn){timers.push(fn);}},transitionToRegionPath:id=>entered.push(id)});
  const original=[source.x,source.y,destination.x,destination.y], scale=hero.scaleX;
  map.hopToIsland({id:'addition_village'},destination);
  if(reduced){assert.equal(queue.length,0);assert.equal(entered.length,1);assert.equal(hero.parentContainer,destination);return;}
  assert.equal(queue.length,1);map.hopToIsland({id:'number_forest'},source);assert.equal(queue.length,1,'Repeated taps cannot duplicate flight');
  const flight=queue[0];assert.notEqual(flight.targets,source);assert.notEqual(flight.targets,destination);
  flight.targets.t=.5;flight.onUpdate();assert.equal(hero.parentContainer,overview);assert.ok(hero.y<Math.min(550,destination.y+50),'Child rises above both island feet');assert.equal(nene.x-hero.x,65,'Nene travels beside selected child');
  assert.deepEqual([source.x,source.y,destination.x,destination.y],original,'Landmarks never jump or rotate');
  destination.x+=100;flight.targets.t=1;flight.onUpdate();assert.equal(hero.x,destination.x,'Landing follows resized destination');
  flight.onComplete();assert.equal(entered.length,0,'Enter path only after landing feedback');
  if(cancel)map.viewEpoch++;
  timers.forEach(fn=>fn());
  if(cancel){assert.equal(entered.length,0,'Stale shutdown callbacks cannot enter a path');return;}
  assert.equal(entered.length,1);assert.equal(hero.parentContainer,destination);assert.equal(nene.parentContainer,destination);assert.equal(hero.x,0);assert.equal(nene.x,65);assert.equal(hero.scaleX,scale,'Keep selected actor size');
}
async function checkCatalogDuringFade() {
  const original=gameApi.getLearningCatalog;
  const authored=load(root+'/packages/shared-types/src/addition-island.ts').ADDITION_LEVELS;
  const levels=authored.map(level=>({...level,status:'published',contentVersionId:'fade-'+level.levelId}));
  try {
    for(const ending of ['complete','stop','deadline','resize','reduced']) {
      const map=new WorldMapScene(),outgoing=new MapObject(),incoming=new MapObject(),queue=[],timers=[];
      let rebuilt=0,done=0;
      Object.assign(map,{viewEpoch:1,currentView:'region-level-path',selectedRegionId:'addition_village',reducedMotion:ending==='reduced',
        input:{enabled:true},sys:{isActive:()=>true},scale:{width:1920,height:1080},forestLevels:[],gameTexts:[],levelNodes:new Map(),
        builtViews:new Set(['region-level-path']),pathContainer:incoming,createForestPathView(){rebuilt++;},
        tweens:{add(config){const tween={config,removed:false,remove(){this.removed=true;}};queue.push(tween);return tween;},
          killTweensOf(targets){for(const tween of queue)if(targets.includes(tween.config.targets))tween.removed=true;}},
        time:{delayedCall(ms,fn){const timer={ms,fn,removed:false,remove(){this.removed=true;}};timers.push(timer);return timer;}}});
      map.revealMapView(outgoing,incoming,()=>done++);
      gameApi.getLearningCatalog=async(_region,onFresh)=>{onFresh(levels);return levels;};
      await map.refreshCatalogAndPath();
      if(ending!=='reduced') {
        incoming.setAlpha(.45);
        assert.equal(rebuilt,0,'API response must defer path rebuild during fade');
        assert.equal(map.input.enabled,false);
        map.cancelPathMotion();
        assert.equal(queue[0].removed,false,'Cancelling path motion must preserve view fade');
        if(ending==='complete')queue[0].config.onComplete();
        if(ending==='stop')queue[0].config.onStop();
        if(ending==='deadline'){queue[0].removed=true;timers[0].fn();}
        if(ending==='resize') {
          Object.assign(map,{selectedRegionId:'number_forest',regionGroups:[],pathWidth:2000,savePathFocus(){},startPathIdle(){}});
          map.handleResize();
          // The queued callback belongs to the old region and must be ignored.
          assert.equal(rebuilt,0);
        }
        assert.equal(rebuilt,ending==='resize'?0:1,'Only valid newest deferred catalog applies after settling fade');
        queue[0].config.onComplete();timers[0].fn();
        assert.equal(rebuilt,ending==='resize'?0:1,'Late callbacks cannot rebuild or finish a second time');
      }
      assert.equal(done,1);assert.equal(map.input.enabled,true);assert.equal(map.viewTransitioning,false);
      assert.equal(outgoing.visible,false);assert.equal(outgoing.alpha,0);assert.equal(incoming.alpha,1);
      assert.equal(map.pendingCatalogApply,undefined);
    }
    const map=new WorldMapScene(),outgoing=new MapObject(),incoming=new MapObject();let callback;
    Object.assign(map,{viewEpoch:2,input:{enabled:true},tweens:{add(config){callback=config.onComplete;return {remove(){}};}},time:{delayedCall(){return {remove(){}};}}});
    map.revealMapView(outgoing,incoming);map.viewEpoch++;callback();
    assert.equal(incoming.alpha,0,'Late shutdown completion must not mutate a restarted view');
  } finally {gameApi.getLearningCatalog=original;}
}
async function main() {
  checkIslandHop();checkIslandHop(true);checkIslandHop(false,true);checkIslandHop(false,false,true);
  await gameApi.ready;
  await checkCatalogDuringFade();
  const pathModel=load(root+'/apps/game/src/models/regionPath.ts');
  const authored=load(root+'/packages/shared-types/src/addition-island.ts').ADDITION_LEVELS;
  const published=authored.map(level=>({...level,status:'published',contentVersionId:'cms-'+level.levelId}));
  storage.delete('math_published_addition_catalog');assert.equal((await gameApi.getLearningCatalog('addition_village')).length,0,'Offline without published snapshot never invents source games');
  storage.set('math_published_addition_catalog',JSON.stringify(published));assert.equal((await gameApi.getLearningCatalog('addition_village')).length,12);
  const TestApi=load(root+'/apps/game/src/services/api.ts').GameApiService;
  storage.delete('math_published_addition_catalog');const cold=new TestApi();await cold.ready;
  let requests=0,release;fetchHandler=()=>{requests++;return new Promise(resolve=>{release=resolve;});};
  const first=cold.getLearningCatalog('addition_village'),second=cold.getLearningCatalog('addition_village');await Promise.resolve();await Promise.resolve();assert.equal(requests,1,'Concurrent catalog reads share one request');
  release({ok:true,json:async()=>({source:'database',levels:published})});await Promise.all([first,second]);assert.equal(cold.getCachedLearningCatalog('addition_village').length,12);
  cold.catalogs.clear();let fresh;const stale=cold.getLearningCatalog('addition_village',levels=>{fresh=levels;});assert.equal((await stale).length,12,'Durable published cache returns before refresh response');
  release({ok:true,json:async()=>({source:'database',levels:published.map(level=>({...level,contentVersionId:'fresh-'+level.levelId}))})});
  await new Promise(resolve=>setTimeout(resolve,0));assert.equal(fresh[0].contentVersionId,'fresh-av_001','Fresh Admin revision reaches map callback');
  storage.delete('math_published_addition_catalog');const timed=new TestApi();await timed.ready;
  fetchHandler=(_url,options)=>new Promise((_resolve,reject)=>options.signal.addEventListener('abort',()=>reject(new Error('test timeout'))));
  assert.equal((await timed.getLearningCatalog('addition_village')).length,0,'Hung cold request times out rather than locking the map');
  fetchHandler=async()=>({ok:false});storage.set('math_published_addition_catalog',JSON.stringify(published));
  pathModel.setDynamicCatalog(ADDITION_PATH_CATALOG,published);assert.equal(pathModel.blueprintForLevel('av_001').blueprint.contentVersionId,'cms-av_001');
  pathModel.setDynamicCatalog(ADDITION_PATH_CATALOG,published.map(level=>({...level,contentVersionId:'updated-'+level.levelId})));
  assert.equal(pathModel.blueprintForLevel('av_001',undefined,'cms-av_001').blueprint.contentVersionId,'cms-av_001','History resolves previous published revision after Admin update');
  pathModel.setDynamicCatalog([],[]);assert.equal(pathModel.getActiveCatalog().length,0);assert.equal(pathModel.blueprintForLevel('av_001'),undefined,'Empty published catalog cannot route into source blueprint');
  const blank=new WorldMapScene(),node=()=>new Proxy(new MapObject(),{get(target,key,receiver){if(key in target)return target[key];return ()=>receiver;}});
  blank.selectedRegionId='addition_village';blank.catalogLoading=true;blank.scale={width:1920,height:1080};blank.game={canvas:{clientWidth:1920}};blank.pathContainer=node();blank.gameTexts=[];blank.forestLevels=[];blank.completedLevels=[];blank.registry={get(){}};
  blank.textures={get(){return {getSourceImage:()=>({width:1920,height:1080}),has:()=>true};}};blank.add={image:()=>node(),text:()=>node(),graphics:()=>node(),container:()=>node()};
  blank.createForestPathView();blank.startPathIdle();assert.equal(blank.pathActors,undefined,'Loading path safely renders without an invented node');assert(Number.isFinite(blank.pathWidth));
  blank.catalogLoading=false;blank.createForestPathView();assert.equal(blank.pathContainer.list.length>0,true,'Missing published catalog exposes a retry affordance');
  checkOverviewAspectRatio();
  const addition = await gameApi.createProfile('chibi_bo_superman', 'Bạn Cộng');
  gameApi.updateProfile({currentWorld:'addition_village', currentLevel:'av_002', completedLevels:[...FOREST_CATALOG.map(l=>l.levelId),'av_001'], isFastTrackEnabled:false});
  const forest = await gameApi.createProfile('chibi_miu_cat', 'Bạn Rừng');
  gameApi.updateProfile({currentWorld:'number_forest', currentLevel:'nf_003', completedLevels:['nf_001','nf_002'], isFastTrackEnabled:false});
  const roster = new CharacterSelectScene();
  roster.scene = {start:(key,data)=>started.push({key,data})};
  for (const [childId, regionId, levelId] of [[addition.childId,'addition_village','av_002'],[forest.childId,'number_forest','nf_003'],[addition.childId,'addition_village','av_002']]) {
    registry.set('world-map-region', regionId==='addition_village'?'number_forest':'addition_village');
    registry.set('region-path-focus:'+regionId+':'+childId, {levelId:regionId==='addition_village'?'av_001':'nf_001',scrollX:0});
    roster.continueProfile(childId);
    const handoff = started.at(-1);
    assert.equal(handoff.key,'WorldMapScene'); assert.equal(handoff.data.regionId,regionId); assert.equal(handoff.data.resume,true);
    const map = new WorldMapScene(); map.registry={get:k=>registry.get(k),set:(k,v)=>registry.set(k,v)};
    map.init(handoff.data);
    assert.equal(map.selectedRegionId,regionId,'Selected child beats previous global region');
    assert.equal(map.resumeFromProfile,true,'Resume bypasses older node/scroll cache');
    const profile=gameApi.getProfile();
    const levels=layoutPath(regionId==='addition_village'?ADDITION_PATH_CATALOG:FOREST_CATALOG,1080);
    assert.equal(resolveFocus(levels,profile.currentLevel,profile.completedLevels,false).levelId,levelId);
    map.forestLevels=levels;map.builtViews.add('region-level-path');map.currentLevelId=levelId;map.pathContainer={x:-500};map.savePathFocus();
    assert.equal(gameApi.getProfile().currentLevel,levelId);
    // Reload/default map entry also ignores the previous child's region.
    const fresh = new WorldMapScene();fresh.registry=map.registry;fresh.init({view:'region-level-path'});
    assert.equal(fresh.selectedRegionId,regionId);
  }
  const map = new WorldMapScene();map.registry={set(){}};map.builtViews.add('region-level-path');
  Object.assign(map,{currentView:'region-level-path',selectedRegionId:'addition_village',currentLevelId:'av_003',forestLevels:layoutPath(ADDITION_PATH_CATALOG,1080),pathContainer:{x:-700}});
  map.savePathFocus();gameApi.selectProfile(forest.childId);gameApi.selectProfile(addition.childId);
  assert.equal(gameApi.getProfile().currentLevel,'av_003','Leaving a path persists exact node in the child roster');
  cache.clear();const reloaded=load(root+'/apps/game/src/services/api.ts').gameApi;await reloaded.ready;reloaded.selectProfile(addition.childId);
  assert.equal(reloaded.getProfile().currentWorld,'addition_village');assert.equal(reloaded.getProfile().currentLevel,'av_003','Cold service reload restores node from durable storage');
  assert.equal(resumeRegion({currentWorld:'number_forest',currentLevel:'av_002'}),'addition_village','Repair legacy world/level mismatch');
  assert.equal(resumeRegion({currentWorld:'addition_village',currentLevel:'nf_003'}),'number_forest');
  console.log('PASS: catalog response during fade, completion/stop/deadline recovery, resize, reduced motion and stale callbacks; paired island hop and campaign resume per child. Canvas QA pending.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
