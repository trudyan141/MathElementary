// Public fixtures only: selection, current revisions, pinned resume and compiler routing.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('../apps/game/node_modules/typescript'),root=path.resolve(__dirname,'..'),cache=new Map(),storage=new Map();
let catalog=[],mapped=new Map(),uuid=0,closedEvents=[];
const region={getActiveCatalog:()=>catalog,blueprintForLevel:id=>mapped.get(id)};
function load(file){
 if(cache.has(file))return cache.get(file);
 if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));
 const module={exports:{}};cache.set(file,module.exports);
 const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText;
 vm.runInNewContext(code,{module,exports:module.exports,require:id=>{
  if(id==='./regionPath'||id==='../models/regionPath')return region;
  if(id==='phaser')return {Scene:class{}};
  if(id==='../services/api')return {gameApi:{getProfile:()=>({childId:'child'}),getChosenAvatarId:()=> 'chibi_bo_superman'}};
  if(id==='../ui/gameplayArt')return {HERO_IDS:['chibi_bo_superman']};
  if(id==='../services/preferences')return {prefersReducedMotion:()=>false};
  if(id==='../models/islandCelebration')return {isIslandBossLevel:level=>level.gameplayData?.bossSelection==='published_region',islandCelebrationFor:()=>{throw Error('Preview cannot claim an island celebration');}};
  if(['../services/audio','../ui/islandCelebrationModal','../services/practiceSession','../ui/bossRoundMarker'].includes(id))return {};
  if(id==='@math-for-kids/shared-types')return {safeUUID:()=>`run-${++uuid}`};
  const target=path.resolve(path.dirname(file),id);return load(target.endsWith('.json')?target:target+'.ts');
 },structuredClone,Math,console,location:{pathname:'/preview.html'},window:{dispatchEvent:event=>closedEvents.push(event.type)},CustomEvent:class{constructor(type){this.type=type}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}},{filename:file});
 return module.exports;
}
const {compilePhase3,phase3Default}=load(root+'/packages/shared-types/src/phase3-games.ts');
const manual=phase3Default('B10'),live={...manual,bossSelection:'published_region',bossActorAssetId:'boss_subtraction_beaver'};
assert.equal(compilePhase3('boss','review_manifest',manual).screenId,'03GPlus','Historical boss keeps its renderer');
assert.equal(compilePhase3('boss','review_manifest',live).screenId,'BossRun','Published pool uses whole-game coordinator');
assert.throws(()=>compilePhase3('boss','review_manifest',{...live,bossSelection:'bad'}));
const boss={levelId:'river-boss',worldId:'subtraction_river',gameplayData:live,contentVersionId:'river-boss_v2'};
mapped.set(boss.levelId,{blueprint:boss,screenId:'BossRun'});
for(let i=1;i<=13;i++){
 const levelId='river-'+i;catalog.push({levelId,order:i,isBoss:false});
 mapped.set(levelId,{screenId:i===4?'03A':'03EPlus',blueprint:{levelId,worldId:'subtraction_river',difficultyRank:i,contentVersionId:levelId+'_v5',mechanicType:i===4?'drag_drop':'task_variant',gameplayData:{profile:i===13?'R09':'R01',a:14,b:3,leafVersion:3,deliveryVersion:2}}});
}
for(const [id,world,mechanic,isBoss] of [['other','addition_village','task_variant',false],['nested','subtraction_river','review_manifest',false],['marked','subtraction_river','task_variant',true]]){
 catalog.push({levelId:id,order:20,isBoss});mapped.set(id,{screenId:'03GPlus',blueprint:{levelId:id,worldId:world,mechanicType:mechanic,gameplayData:{}}});
}
const {createBossRun,saveBossRun,readBossRun}=load(root+'/apps/game/src/models/bossRun.ts');
const selections=new Set();
for(let i=0;i<60;i++){
 const run=createBossRun('child',undefined,catalog,boss.levelId);
 assert.equal(run.levelIds.length,10);assert.equal(new Set(run.levelIds).size,10);
 assert(run.blueprints.every(b=>b.worldId==='subtraction_river'&&b.contentVersionId.endsWith('_v5')));
 assert(run.blueprints.every((b,n)=>!n||b.difficultyRank>run.blueprints[n-1].difficultyRank));
 selections.add(run.levelIds.join(','));
}
assert(selections.size>1,'Fresh runs sample different groups');
const run=createBossRun('child',undefined,catalog,boss.levelId);saveBossRun(run);
for(const child of mapped.values())if(child.blueprint!==boss){child.blueprint.contentVersionId='new-v6';child.blueprint.gameplayData.a=9;}
assert(run.blueprints.every(b=>b.contentVersionId.endsWith('_v5')&&b.gameplayData.a===14),'Source edits cannot alter running snapshots');
assert.deepEqual(JSON.parse(JSON.stringify(readBossRun('child',boss.levelId))),JSON.parse(JSON.stringify(run)));
assert.equal(readBossRun('other-child',boss.levelId),undefined);
assert.throws(()=>createBossRun('child',undefined,catalog.slice(0,9),boss.levelId),'No duplicate padding when fewer than ten');
const size=storage.size;saveBossRun({...run,childId:'admin-preview',previewContext:{mode:'preview'}});assert.equal(storage.size,size,'Preview does not persist a child boss run');
console.log('PASS: legacy/new routing, 10 distinct current revisions, same-region pool, nested boss exclusion, varied fresh selections, pinned resume and preview isolation.');

// Run actual coordinator and pinned completion callbacks, including a reused 03EPlus scene.
(async()=>{
 const {previewBootData}=load(root+'/apps/game/src/services/previewSceneBoot.ts');
 const initial={context:{introSeen:false,completed:[]}},next={context:{introSeen:true,completed:[{levelId:'river-1'}]}};
 const boot=previewBootData(initial);assert.equal(boot(undefined),initial);assert.equal(boot(next),next,'Restart keeps current context rather than boot seed');
 const ordinary=previewBootData(undefined);assert.equal(ordinary(next),next);
 const {ForestBossRunScene}=load(root+'/apps/game/src/scenes/ForestBossRunScene.ts');
 const {pinned,setPinned,finishPinned,recordPinned}=load(root+'/apps/game/src/services/pinnedRuntime.ts');
 let confirmations=0,allAnswers,transition;
 const rootPin={mode:'preview',blueprint:boss,versionId:boss.contentVersionId,answers:{},finish:async answers=>{confirmations++;allAnswers=answers;}};
 const context={bossRunId:'preview-boss',bossLevelId:boss.levelId,childId:'admin-preview',levelIds:Array.from({length:10},(_,i)=>'river-'+(i+1)),blueprints:[],completed:[],introSeen:true,previewContext:rootPin,previewAnswers:{},bossBlueprint:boss};
 const scene=new ForestBossRunScene();scene.context=context;
 scene.scene={start:(key,data)=>{transition={from:'coordinator',key,data};}};
 for(let i=0;i<10;i++){
  scene.runCurrentRound();assert.equal(transition.from,'coordinator');assert.equal(transition.data.levelId,context.levelIds[i]);
  const pin=pinned(),id=context.levelIds[i]+':answer';pin.answers[id]=i;
  let timer,active=true;
  const child={sys:{isActive:()=>active},input:{enabled:true},time:{delayedCall:(_delay,fn)=>{timer=fn;}},scene:{start:(key,data)=>{active=false;transition={from:'child',key,data};}}};
  assert.equal(finishPinned(child),true);timer();for(let t=0;t<5;t++)await Promise.resolve();
  assert.equal(transition.from,'child','Completion must stop the active child, never the dormant coordinator');
  assert.equal(transition.key,'GameplayBossRunScene');assert.equal(active,false,'Settled child must leave the scene stack');
  assert.equal(transition.data.context,context);assert.equal(context.introSeen,true);assert.equal(context.completed.length,i+1);
  assert.equal(confirmations,i===9?1:0,'Publish proof only after all ten rounds');
  assert.equal(pinned(),rootPin);
 }
 scene.runCurrentRound();
 assert.equal(transition.key,'VictoryScene','Preview ends in the shared reward presentation');
 assert.equal(transition.data.previewOnly,true);assert.equal(transition.data.result.firstCompletion,false);
 const {VictoryScene}=load(root+'/apps/game/src/scenes/VictoryScene.ts');
 const victory=new VictoryScene();let stops=0;
 victory.registry={get:()=>undefined,set:()=>{throw Error('Preview must not write navigation state');}};
 victory.scene={stop:()=>{stops++;},start:()=>{throw Error('Preview must not navigate into the child map');}};
 victory.init(transition.data);assert(victory.result);assert.equal(victory.backgroundKey(),'river_lotus_bay_bg');assert.equal(victory.riverBossAsset,'boss_subtraction_beaver');assert.equal(victory.celebration,undefined);
 victory.replay();victory.continueToMap();assert.equal(stops,1);assert.equal(closedEvents.at(-1),'preview-closed');assert.equal(storage.size,size);
 console.log('PASS: boss preview uses shared rewards, river and canonical beaver, then closes without navigation, island celebration or profile writes.');
 assert.equal(Object.keys(allAnswers).length,10,'Completion includes all child answers');
 assert.equal(rootPin.bossRounds.length,10,'Proof carries every actual child revision');
 assert(rootPin.bossRounds.every((round,i)=>round.levelId===context.levelIds[i]&&round.contentVersionId==='new-v6'));
 const {validatePublishedBossPreview}=load(root+'/packages/shared-types/src/boss-preview.ts');
 const {compileContent}=load(root+'/packages/shared-types/src/content-runtime.ts');
 const sources=new Map(),proof=[],response={};
 for(const [i,profile] of ['S02','R01','R02','R03','R04','R05','R06','R07','R09','M4'].entries()){
  const id='published-'+i,compiled=compileContent(id,profile==='M4'?'bus_trip':'task_variant',phase3Default(profile));
  const child={...compiled.blueprint,worldId:'subtraction_river',gradeLevel:1,contentVersionId:id+'_v2'};
  const a=Object.fromEntries(compiled.questions.map(q=>[q.id,q.expected]));sources.set(child.contentVersionId,child);proof.push({levelId:id,contentVersionId:child.contentVersionId,answers:a});Object.assign(response,a);
 }
 const resolver=async id=>{if(!sources.has(id))throw Error('Not published');return sources.get(id);};
 const bossBase={...boss,gradeLevel:1};assert.equal(await validatePublishedBossPreview(bossBase,proof,response,resolver),true,'Actual multi-question sources pass publish preview scoring');
 await assert.rejects(validatePublishedBossPreview(bossBase,proof.slice(0,9),response,resolver));
 await assert.rejects(validatePublishedBossPreview(bossBase,[proof[0],...proof.slice(0,9)],response,resolver));
 await assert.rejects(validatePublishedBossPreview(bossBase,[{...proof[0],contentVersionId:'draft'},...proof.slice(1)],response,resolver));
 await assert.rejects(validatePublishedBossPreview({...bossBase,worldId:'number_forest'},proof,response,resolver));
 await assert.rejects(validatePublishedBossPreview(bossBase,proof,{...response,extra:1},resolver));
 const badProof=JSON.parse(JSON.stringify(proof));badProof[0].answers[Object.keys(badProof[0].answers)[0]]=999;
 await assert.rejects(validatePublishedBossPreview(bossBase,badProof,response,resolver));
 setPinned({...rootPin,blueprint:{...boss,levelId:'retry-preview'},answers:{}});
 recordPinned({questionId:'retry-preview:answer',answer:3});recordPinned({questionId:'retry-preview:answer',answer:7});
 assert.equal(pinned().answers['retry-preview:answer'],7,'Corrected preview answer replaces the wrong attempt');
 assert.equal(storage.size,size,'Preview continuation remains memory-only');
 setPinned(undefined);
 console.log('PASS: actual revision proofs score all child questions and reject incomplete/duplicate/wrong/draft/cross-region proof; preview correction keeps final answer.');
 console.log('PASS: actual pinned/coordinator transitions stop the active child across ten reused-scene rounds, retain context and send one final confirmation.');
})().catch(error=>{console.error(error);process.exitCode=1;});
