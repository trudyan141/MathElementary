// Actual certified geometry/compiler, replay, campaign validator and scene input; no browser/ENV/DB.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {load,fixture,root,gameApi,soundStub,registry}=require('./check-counting-loop.cjs');
const g=load(root+'/packages/shared-types/src/composite-shapes.ts');
const runtime=load(root+'/packages/shared-types/src/content-runtime.ts');
const {practiceBlueprint,practiceExpected}=load(root+'/packages/shared-types/src/practice.ts');
const {extremePracticeContent}=load(root+'/packages/shared-types/src/extreme-practice-content.ts');
const {validAttempt,questionIds,validCompletion}=load(root+'/apps/web/src/lib/learning-validation.ts');
const {GAME_TEMPLATES,builderPayload,DEFAULT_BUILDER_VALUES,inferTemplateId,parseMathQuestionHeuristic}=load(root+'/apps/web/src/lib/game-builder.ts');
const {CountCompositeScene}=load(root+'/apps/game/src/scenes/CountCompositeScene.ts');
const {setPinned,pinned}=load(root+'/apps/game/src/services/pinnedRuntime.ts');
const normal=v=>JSON.parse(JSON.stringify(v));
const compile=(data,id='mg_geometry')=>runtime.compileContent(id,'count_composite',data);
const base=g.defaultComposite();
assert.equal(inferTemplateId('count_composite',base),'composite');assert.equal(GAME_TEMPLATES.find(t=>t.id==='composite').mechanic,'count_composite');assert.equal(compile(builderPayload('composite',DEFAULT_BUILDER_VALUES)).screenId,'03O');
assert.equal(parseMathQuestionHeuristic('Trong hình có bao nhiêu tam giác?'),null);
assert.equal(parseMathQuestionHeuristic('Đếm các hình vuông ghép trong sơ đồ'),null);
for(const bad of [null,[],{...base,family:'freehand'},{...base,parts:4},{...base,columns:4},{...base,rows:3},{...base,rotation:45},{...base,targetShapes:[]},{...base,targetShapes:['triangle','triangle']},{...base,targetShapes:['circle']},{...base,includeSquares:undefined},{...base,optionOrder:6}])assert.throws(()=>compile(bad));
const cycle=n=>Array.from({length:n},(_,i)=>[i,(i+1)%n]);
assert.equal(g.compositePolygons({vertices:[{x:0,y:0},{x:2,y:2},{x:0,y:2},{x:2,y:0}],segments:cycle(4)}).length,0,'Crossed boundary rejected');
assert.equal(g.compositePolygons({vertices:[{x:0,y:0},{x:1,y:0},{x:2,y:0}],segments:cycle(3)}).length,0,'Degenerate area rejected');
assert.equal(g.compositePolygons({vertices:[{x:0,y:0},{x:1,y:0},{x:0,y:1}],segments:[[0,1],[1,2]]}).length,0,'Missing closing edge cannot be a triangle');
const redundant=g.compositePolygons({vertices:[{x:0,y:0},{x:1,y:0},{x:2,y:0},{x:2,y:2},{x:0,y:2}],segments:cycle(5)});assert.equal(redundant.length,1);assert.equal(redundant[0].shape,'square');assert.equal(redundant[0].corners.length,4,'A collinear point is not a fifth polygon corner');
// Independent closed-form oracles; all rotations and both rectangle conventions.
for(const rotation of [0,90,180,270]){
 for(const parts of [1,2,3]){
  const fan={...base,rotation,parts};assert.equal(g.polygonsFor(fan,'triangle').length,parts*(parts+1)/2);
  const pent={...base,family:'pentagon-house',rotation,parts,targetShapes:['pentagon']};assert.equal(g.polygonsFor(pent,'pentagon').length,[1,2,4][parts-1]);
  const polygons=g.polygonsFor(pent,'pentagon');assert.ok(polygons.every(p=>p.corners.length===5));assert.equal(new Set(polygons.map(p=>p.vertices.join(','))).size,polygons.length);
 }
 for(const rows of [1,2])for(const columns of [1,2,3])for(const includeSquares of [true,false]){
  const grid={...base,family:'rectangle-grid',rows,columns,rotation,includeSquares,targetShapes:['square','rectangle']};
  const squares=Array.from({length:Math.min(rows,columns)},(_,i)=>(rows-i)*(columns-i)).reduce((a,b)=>a+b,0),rects=rows*(rows+1)*columns*(columns+1)/4;
  assert.equal(g.polygonsFor(grid,'square').length,squares);assert.equal(g.polygonsFor(grid,'rectangle').length,rects-(includeSquares?0:squares));
  assert.ok(g.polygonsFor(grid,'square').every(p=>p.corners.length===4));
 }
}
for(const family of ['triangle-fan','square-grid','rectangle-grid','pentagon-house'])for(const includeSquares of [true,false]){
 const d={...base,family,includeSquares,targetShapes:['triangle','square','rectangle','pentagon']},c=compile(d),level={...c.blueprint,contentVersionId:'geometry-v1'};
 assert.equal(runtime.scoreContent(c,Object.fromEntries(c.questions.map(q=>[q.id,q.expected]))),true);
 assert.throws(()=>runtime.scoreContent(c,{[c.questions[0].id]:c.questions[0].expected}));
 assert.equal(runtime.scoreContent(c,Object.fromEntries(c.questions.map((q,i)=>[q.id,i===0?q.options.find(x=>x!==q.expected):q.expected]))),false);
 for(let seed=0;seed<256;seed++){
  const descriptor={version:1,seed,levelId:level.levelId},next=practiceBlueprint(level.levelId,descriptor,level),nextData=g.validateComposite(next.gameplayData);
  assert.deepEqual(normal(nextData.targetShapes),normal(d.targetShapes));assert.equal(nextData.includeSquares,d.includeSquares);assert.equal(nextData.family,d.family);
  assert.ok(d.family.endsWith('grid')?nextData.rows!==d.rows||nextData.columns!==d.columns:nextData.parts!==d.parts);
  assert.deepEqual(normal(next),normal(practiceBlueprint(level.levelId,descriptor,level)));const compiled=compile(nextData);
  for(const q of compiled.questions){assert.equal(practiceExpected(descriptor,q.id,level),q.expected);assert.ok(q.options.includes(q.expected));assert.equal(new Set(q.options).size,3);}
 }
 const questions=c.questions;const events=questions.map((q,i)=>({eventId:'event-'+i,runId:'run',childId:'child',levelId:level.levelId,contentVersionId:'geometry-v1',questionId:q.id,interactionType:'count_composite',answer:q.expected,isCorrect:true,skillId:level.targetSkillId,cognitiveLevel:level.cognitiveLevel,attemptNumber:1,timestamp:100+i,timeSpentMs:500,hintsUsed:0}));
 assert.deepEqual(normal(questionIds(level.levelId,level)),normal(questions.map(q=>q.id)));assert.ok(events.every(e=>validAttempt(e,'child',level)));assert.ok(validCompletion(events,level.levelId,'run',level));
 assert.equal(validCompletion(events.slice(1),level.levelId,'run',level),false);assert.equal(validAttempt({...events[0],contentVersionId:'old'},'child',level),false);
 assert.equal(validAttempt({...events[0],answer:questions[0].options.find(x=>x!==questions[0].expected)},'child',level),false);
 const practiced=extremePracticeContent(c,'practice','persisted-run');assert.deepEqual(normal(practiced),normal(extremePracticeContent(c,'practice','persisted-run')));assert.equal(extremePracticeContent(c,'retry','persisted-run'),c);
}
let pops=0,chimes=0,retries=0;Object.assign(soundStub,{unlock(){},playPop(){pops++;},playCorrectChime(){chimes++;},playSoftRetry(){retries++;}});
function mount(d,hero='chibi_miu_cat',retryQuestionIds){const c=compile(d);setPinned({mode:'preview',blueprint:c.blueprint,heroId:hero,versionId:'geometry-v1',answers:{},startedAt:0,finish:async()=>{}});return fixture(CountCompositeScene,{levelId:c.blueprint.levelId,retryQuestionIds},{},true);}
const tap=(view,move=0)=>{const p={id:1,x:view.x,y:view.y};view.handlers.pointerdown(p);view.handlers.pointerup({...p,x:p.x+move});};
(async()=>{
 const before=normal(gameApi.getProfile());
 for(const hero of ['chibi_bo_superman','chibi_miu_cat','chibi_dino'])for(const family of ['triangle-fan','square-grid','rectangle-grid','pentagon-house']){
  const d={...base,family,targetShapes:['triangle','square','rectangle','pentagon']},f=mount(d,hero);assert.equal(f.scene.error,'');assert.equal(f.scene.heroId,hero);
  let completed=0;while(!f.scene.session.finished){const q=f.scene.session.current;const view=f.scene.choiceViews.get(q.expected);tap(view);tap(view);assert.equal(f.scene.session.outcomes.size,++completed,'Debounce cannot consume the next shape');assert.ok(f.scene.session.outcomes.get(q.id));f.flushFeedback();}
  assert.equal(Object.keys(pinned().answers).length,4);await Promise.resolve();assert.deepEqual(normal(gameApi.getProfile()),before,'Preview cannot mutate child profile');f.shutdown.forEach(fn=>fn());
 }
 const wrong=mount(base);tap(wrong.scene.choiceViews.get(5));assert.equal([...wrong.scene.session.outcomes.values()][0],false);assert.equal(wrong.objects.filter(x=>x.tint===0xffd56e).length,0,'Wrong answer cannot reveal polygons');wrong.flushFeedback();
 const f=mount(base),view=f.scene.choiceViews.get(6);tap(view,90);assert.equal(f.scene.session.outcomes.size,0);view.handlers.pointerdown({id:1,x:view.x,y:view.y});view.handlers.pointerout();view.handlers.pointerup({id:1,x:view.x,y:view.y});assert.equal(f.scene.session.outcomes.size,0);
 f.scene.focused=-1;const key=e=>f.scene.interactionKey({key:e,preventDefault(){}});key('ArrowLeft');assert.equal(f.scene.focused,2);key('ArrowLeft');key('Enter');assert.equal([...f.scene.session.outcomes.values()][0],true);assert.equal(f.scene.settled,false);f.flushFeedback();assert.equal(f.scene.settled,true);assert.ok(f.objects.filter(x=>x.tint===0xffd56e).length>=18,'Correct answer outlines composite as well as atomic triangles');
 const multi={...base,family:'square-grid',targetShapes:['square','rectangle'],includeSquares:true},retry=mount(multi,'chibi_dino',['mg_geometry:shape:rectangle']);assert.equal(retry.scene.session.active.length,1);assert.equal(retry.scene.session.current.expected,9);tap(retry.scene.choiceViews.get(9));retry.flushFeedback();
 soundStub.setReducedMotion(true);const reduced=mount(base);tap(reduced.scene.choiceViews.get(6));reduced.flushFeedback();assert.equal(reduced.scene.settled,true);soundStub.setReducedMotion(false);
 for(const width of [480,640,960,1920]){const f=mount(base);f.scene.scale.displaySize.width=width;f.scene.resize();for(const view of f.scene.choiceViews.values()){const s=width/1920;assert.ok(view.hitWidth*s>=64&&view.hitHeight*s>=88);assert.ok(view.y+view.hitHeight/2<=1080);}}
 const corrupt={...compile(base).blueprint,gameplayData:{...base,family:'freehand'}};setPinned({mode:'preview',blueprint:corrupt,heroId:'chibi_dino',versionId:'v',answers:{},startedAt:0,finish:async()=>{}});assert.doesNotThrow(()=>fixture(CountCompositeScene,{levelId:'mg_geometry'},{},true));
 setPinned(undefined);
 const {setDynamicCatalog,FOREST_CATALOG}=load(root+'/apps/game/src/models/regionPath.ts');
 const campaign={...compile(multi).blueprint,contentVersionId:'geometry-v1'};
 setDynamicCatalog([...FOREST_CATALOG,{levelId:campaign.levelId,order:11,nameVi:'Hình ghép',isBoss:false}],[campaign]);
 gameApi.updateProfile({completedLevels:[],totalAcorns:0,totalStars:0,isFastTrackEnabled:true});
 const clear=f=>{while(!f.scene.session.finished){f.scene.select(f.scene.session.current.expected);f.flushFeedback();}};
 const practice=fixture(CountCompositeScene,{levelId:campaign.levelId,practice:{version:1,seed:7,levelId:campaign.levelId}},{},true);clear(practice);assert.equal(gameApi.getProfile().totalAcorns,0);assert.equal(gameApi.getProfile().completedLevels.length,0);
 const original=fixture(CountCompositeScene,{levelId:campaign.levelId},{},true);clear(original);assert.equal(gameApi.getProfile().totalStars,3);assert.equal(gameApi.getProfile().totalAcorns,30);assert.equal(gameApi.getHistory().at(-1).contentVersionId,'geometry-v1');
 const repeated=fixture(CountCompositeScene,{levelId:campaign.levelId},{},true);clear(repeated);assert.equal(gameApi.getProfile().totalAcorns,30);
 assert.ok(pops>0&&chimes>0&&retries>0);
 console.log('PASS: MG-03 certified triangle/square/rectangle/pentagon geometry, both rectangle policies, all rotations, 256 seeds/config, strict compiler/scoring, multi-question campaign proofs, cold sprites/three heroes, debounced pointer/keyboard, finite reveal and wrong-only retry, reduced motion/responsive/recovery.');
})().catch(e=>{console.error(e);process.exitCode=1;});
