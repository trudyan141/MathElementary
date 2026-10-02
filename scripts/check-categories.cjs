// Actual compiler, replay, campaign validator and Phaser handlers; no browser or live DB.
const assert=require('node:assert/strict');
const {load,fixture,root,gameApi,soundStub}=require('./check-counting-loop.cjs');
const g=load(root+'/packages/shared-types/src/count-category.ts'),runtime=load(root+'/packages/shared-types/src/content-runtime.ts');
const {practiceBlueprint,practiceExpected}=load(root+'/packages/shared-types/src/practice.ts');
const {validAttempt,validCompletion}=load(root+'/apps/web/src/lib/learning-validation.ts');
const builder=load(root+'/apps/web/src/lib/game-builder.ts');
const {CountCategoryScene}=load(root+'/apps/game/src/scenes/CountCategoryScene.ts');
const {setPinned,pinned}=load(root+'/apps/game/src/services/pinnedRuntime.ts');
const {categoryLayout}=load(root+'/apps/game/src/models/categoryLayout.ts');
const normal=v=>JSON.parse(JSON.stringify(v)),base=g.defaultCategories(),compile=(d,id='mg_categories')=>runtime.compileContent(id,'count_by_category',d);
assert.equal(builder.inferTemplateId('count_by_category',base),'categories');assert.equal(compile(builder.builderPayload('categories',builder.DEFAULT_BUILDER_VALUES)).screenId,'03P');
assert.equal(builder.parseMathQuestionHeuristic('Mai có 3 quả táo và 2 củ cà rốt. Đếm riêng từng loại.').templateId,'categories');
for(const text of ['Mai có ... cái bánh và ... cái thìa','Đếm riêng táo và cà rốt trong hình','Mai có 3 quả táo và ... củ cà rốt','Đếm riêng 3 quả táo, 4 quả táo và 2 củ cà rốt'])assert.equal(builder.parseMathQuestionHeuristic(text),null);
assert.equal(builder.isCategoryQuestion('Có rổ táo và cà rốt, rổ nào nhiều nhất?'),false);
assert.equal(builder.parseMathQuestionHeuristic('Có tất cả 3 + 2 quả táo').templateId,'addition');
const bads=[null,[],{...base,groups:[]},{...base,layoutSeed:-1},{...base,layout:'random'},{...base,groups:[base.groups[0],base.groups[0]]}];
for(const patch of [{assetId:'cake'},{count:11},{options:[3,3,2]},{options:[0,1,2]},{range:{min:3,max:3}},{groupId:'forged'}])bads.push({...base,groups:[{...base.groups[0],...patch},base.groups[1]]});
for(const bad of bads)assert.throws(()=>compile(bad));
for(const layout of ['mixed','grouped'])for(const counts of [[0,0],[0,10],[3,2],[10,10]]){
 const d={...base,layout,groups:base.groups.map((v,i)=>({...v,count:counts[i],options:g.countOptions(counts[i])}))},c=compile(d),level={...c.blueprint,contentVersionId:'categories-v1'};
 const objects=g.categoryObjects(d);assert.equal(objects.length,counts[0]+counts[1]);assert.equal(new Set(objects.map(o=>o.objectId)).size,objects.length);
 assert.equal(runtime.scoreContent(c,Object.fromEntries(c.questions.map(q=>[q.id,q.expected]))),true);assert.throws(()=>runtime.scoreContent(c,{[c.questions[0].id]:c.questions[0].expected}));
 for(let seed=0;seed<256;seed++){
  const descriptor={version:1,seed,levelId:level.levelId},next=practiceBlueprint(level.levelId,descriptor,level),data=g.validateCategories(next.gameplayData);
  assert.deepEqual(normal(next),normal(practiceBlueprint(level.levelId,descriptor,level)));assert.ok(data.groups.some((v,i)=>v.count!==d.groups[i].count));assert.deepEqual(normal(data.groups.map(v=>v.groupId)),normal(d.groups.map(v=>v.groupId)));
  for(const q of compile(data).questions)assert.equal(practiceExpected(descriptor,q.id,level),q.expected);
 }
 const events=c.questions.map((q,i)=>({eventId:'event-'+i,runId:'run',childId:'child',levelId:level.levelId,contentVersionId:'categories-v1',questionId:q.id,interactionType:'count_by_category',answer:q.expected,isCorrect:true,skillId:level.targetSkillId,cognitiveLevel:level.cognitiveLevel,attemptNumber:1,timestamp:100+i,timeSpentMs:500,hintsUsed:0}));
 assert.ok(events.every(e=>validAttempt(e,'child',level)));assert.ok(validCompletion(events,level.levelId,'run',level));assert.equal(validCompletion(events.slice(1),level.levelId,'run',level),false);
}
for(const display of [480,640,960,1920])for(const count of Array.from({length:31},(_,i)=>i))for(let seed=0;seed<32;seed++){
 const l=categoryLayout(1920,display,count,seed);assert.equal(l.slots.length,count);assert.equal(l.basket.height,190);
 assert.deepEqual(normal(l),normal(categoryLayout(1920,display,count,seed)),'Same seed retains positions');
 for(const s of l.answers){assert.ok(s.hitWidth*l.scale>=64&&s.hitHeight*l.scale>=88);assert.ok(s.x-s.hitWidth/2>=0&&s.x+s.hitWidth/2<=1920);assert.ok(s.y+s.hitHeight/2<=1080);}
 const r=l.tokenSize*.65;
 for(const s of l.slots){assert.ok(Math.abs(s.x-l.basket.x)+r<179,'Fruit pile remains within basket width');assert.ok(s.y-r>340&&s.y+r<530,'Fruit may protrude above back rim but never sit below the front');}
 for(let i=0;i<l.slots.length;i++)for(let j=i+1;j<l.slots.length;j++)assert.ok(Math.hypot(l.slots[i].x-l.slots[j].x,l.slots[i].y-l.slots[j].y)>l.tokenSize*.45,'Light overlap never hides an entire object');
 if(count>=5)assert.ok(new Set(l.slots.map(s=>Math.round(s.y))).size>1,'Pile has different heights');
}
assert.notDeepEqual(normal(categoryLayout(1920,960,5,1).slots),normal(categoryLayout(1920,960,5,2).slots));
let pops=0,chimes=0,retries=0;Object.assign(soundStub,{unlock(){},playPop(){pops++;},playCorrectChime(){chimes++;},playSoftRetry(){retries++;}});
function mount(d,hero='chibi_dino',retryQuestionIds){const c=compile(d);setPinned({mode:'preview',blueprint:c.blueprint,heroId:hero,versionId:'v',answers:{},startedAt:0,finish:async()=>{}});return fixture(CountCategoryScene,{levelId:c.blueprint.levelId,retryQuestionIds},{},true);}
const tap=(v,move=0)=>{const p={id:1,x:v.x,y:v.y};v.handlers.pointerdown(p);v.handlers.pointerup({...p,x:p.x+move});};
const ready=s=>{assert.equal(s.tokenViews.size,s.objects.length);assert.ok([...s.choiceViews.values()].every(v=>v.interactive));};
const clear=f=>{while(!f.scene.session.finished){ready(f.scene);tap(f.scene.choiceViews.get(f.scene.session.current.expected));f.flushFeedback();}};
(async()=>{
 const before=normal(gameApi.getProfile());
 for(const hero of ['chibi_bo_superman','chibi_miu_cat','chibi_dino'])for(const a of g.CATEGORY_ASSETS){const d={...base,groups:[{...base.groups[0],assetId:a.assetId}, {...base.groups[1],assetId:g.CATEGORY_ASSETS.find(v=>v.assetId!==a.assetId).assetId}]};const f=mount(d,hero);assert.equal(f.scene.heroId,hero);clear(f);assert.equal(Object.keys(pinned().answers).length,2);assert.deepEqual(normal(gameApi.getProfile()),before);}
 const f=mount(base),s=f.scene;assert.equal(s.field,undefined);assert.equal(s.pager,undefined);assert.equal(s.marked,undefined);assert.ok([...s.tokenViews.values()].every(v=>!v.interactive));
 assert.equal(s.session.current.prompt,'Trong rổ có mấy quả táo? Con chọn số nhé.');const positions=normal([...s.tokenViews.values()].map(v=>({x:v.x,y:v.y})));
 tap(s.choiceViews.get(3),90);assert.equal(s.session.outcomes.size,0);tap(s.choiceViews.get(3));tap(s.choiceViews.get(3));assert.equal(s.session.outcomes.size,1);f.flushFeedback();assert.equal(s.session.current.prompt,'Trong rổ có mấy củ cà rốt? Con chọn số nhé.');assert.deepEqual(normal([...s.tokenViews.values()].map(v=>({x:v.x,y:v.y}))),positions);clear(f);
 const many=mount({...base,groups:[...base.groups,{groupId:'group_berry',assetId:'berry',count:10,options:[8,9,10],range:{min:0,max:10}}].map(g=>({...g,count:10,options:[8,9,10]}))});many.scene.scale.displaySize.width=480;many.scene.resize();assert.equal(many.scene.tokenViews.size,30,'All fruit visible at once on phone');clear(many);
 const wrong=mount(base);tap(wrong.scene.choiceViews.get(2));assert.equal([...wrong.scene.session.outcomes.values()][0],false);assert.equal(wrong.scene.field,undefined);wrong.flushFeedback();assert.equal(wrong.scene.session.current.expected,2);
 const zero=mount({...base,groups:base.groups.map(v=>({...v,count:0,options:[0,1,2]}))});assert.equal(zero.scene.objects.length,0);clear(zero);
 const corrupt={...compile(base).blueprint,gameplayData:{...base,groups:[]}};setPinned({mode:'preview',blueprint:corrupt,heroId:'chibi_dino',versionId:'v',answers:{},startedAt:0,finish:async()=>{}});assert.doesNotThrow(()=>fixture(CountCategoryScene,{levelId:'mg_categories'},{},true));
 const retry=mount(base,'chibi_dino',['mg_categories:group:group_carrot']);assert.equal(retry.scene.session.active.length,1);clear(retry);
 soundStub.setReducedMotion(true);const reduced=mount(base);clear(reduced);assert.equal(reduced.scene.settled,true);soundStub.setReducedMotion(false);
 const keyboard=mount(base);keyboard.scene.interactionKey({key:'2',preventDefault(){}});assert.equal(keyboard.scene.session.outcomes.size,1);
 setPinned(undefined);const {setDynamicCatalog,FOREST_CATALOG}=load(root+'/apps/game/src/models/regionPath.ts');const campaign={...compile(base).blueprint,contentVersionId:'v'};setDynamicCatalog([...FOREST_CATALOG,{levelId:campaign.levelId,order:11,nameVi:'Giỏ quà',isBoss:false}],[campaign]);gameApi.updateProfile({completedLevels:[],totalAcorns:0,totalStars:0,isFastTrackEnabled:true});
 clear(fixture(CountCategoryScene,{levelId:campaign.levelId,practice:{version:1,seed:7,levelId:campaign.levelId}},{},true));assert.equal(gameApi.getProfile().totalAcorns,0);
 clear(fixture(CountCategoryScene,{levelId:campaign.levelId},{},true));assert.equal(gameApi.getProfile().totalAcorns,30);clear(fixture(CountCategoryScene,{levelId:campaign.levelId},{},true));assert.equal(gameApi.getProfile().totalAcorns,30);
 assert.ok(pops&&chimes&&retries);console.log('PASS: MG-04 strict categories/compiler/OCR, 256 seeds/config, small reference basket/large fruit/light overlap/all objects visible, direct number input/debounce and stable scene across category questions, three heroes/five cold sprites, wrong-only retry, reduced motion and once-only rewards.');
})().catch(e=>{console.error(e);process.exitCode=1;});
