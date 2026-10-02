// Actual shared compiler, scene handlers and replay. No browser, ENV or live DB.
const assert=require('node:assert/strict');
const {load,fixture,root,gameApi,soundStub}=require('./check-counting-loop.cjs');
const {validateExtremeData,extremeAnswers,EXTREME_OBJECTS}=load(root+'/packages/shared-types/src/select-extreme.ts');
const {compileContent,scoreContent}=load(root+'/packages/shared-types/src/content-runtime.ts');
const {practiceBlueprint}=load(root+'/packages/shared-types/src/practice.ts');
const {extremePracticeContent}=load(root+'/packages/shared-types/src/extreme-practice-content.ts');
const {defaultExtreme,extremePayload}=load(root+'/apps/web/src/lib/extreme-builder.ts');
const {GAME_TEMPLATES,builderPayload,DEFAULT_BUILDER_VALUES,inferTemplateId,parseMathQuestionHeuristic}=load(root+'/apps/web/src/lib/game-builder.ts');
const {setPinned}=load(root+'/apps/game/src/services/pinnedRuntime.ts');
const {SelectExtremeScene}=load(root+'/apps/game/src/scenes/SelectExtremeScene.ts');
const {extremeLayout}=load(root+'/apps/game/src/models/extremeLayout.ts');
const normalize=value=>JSON.parse(JSON.stringify(value));
const base=defaultExtreme(),compile=data=>compileContent('mg_test','select_extreme',extremePayload(data));
assert.equal(GAME_TEMPLATES[0].id,'count');assert.ok(GAME_TEMPLATES.some(t=>t.id==='largest'));
for(const t of GAME_TEMPLATES)assert.doesNotThrow(()=>compileContent('builder',t.mechanic,builderPayload(t.id,DEFAULT_BUILDER_VALUES)));
for(const bad of [null,[],{...base,range:{min:2,max:2}},{...base,options:base.options.slice(0,2)},
 {...base,objectAssetId:'arbitrary-url'}, {...base,options:base.options.map(x=>({...x,optionId:'option_1'}))},
 {...base,options:base.options.map(x=>({...x,value:1.5}))}, {...base,options:base.options.map(x=>({...x,value:11}))}])assert.throws(()=>validateExtremeData(bad));
const tied={...base,tiePolicy:'any',options:base.options.map((x,i)=>({...x,value:i===0?2:5}))};
assert.throws(()=>validateExtremeData({...tied,tiePolicy:'unique'}));
for(const data of [base,tied,{...base,target:'min',range:{min:0,max:10},options:base.options.map((x,i)=>({...x,value:[0,5,3][i]}))}]){
 const c=compile(data),q=c.questions[0];
 for(const option of data.options)assert.equal(scoreContent(c,{[q.id]:option.optionId}),extremeAnswers(data).includes(option.optionId));
 for(const answers of [{},{[q.id]:5},{[q.id]:'invented'},{[q.id]:q.expected,extra:q.expected}])assert.throws(()=>scoreContent(c,answers));
}
for(const data of [base,tied,{...base,target:'min'}, {...base,range:{min:0,max:1},options:base.options.map((x,i)=>({...x,value:i===0?1:0}))},
 {...base,presentation:'numbers',range:{min:0,max:99},options:[0,99,18,9,81,27].map((value,i)=>({optionId:'option_'+i,value}))}]){
 const original=compile(data).blueprint,seen=new Set();
 for(let seed=0;seed<256;seed++){
  const descriptor={version:1,levelId:original.levelId,seed};
  const next=practiceBlueprint(original.levelId,descriptor,original),valid=validateExtremeData(next.gameplayData);
  assert.deepEqual(normalize(next),normalize(practiceBlueprint(original.levelId,descriptor,original)));
  assert.equal(valid.target,data.target);assert.equal(valid.presentation,data.presentation);assert.deepEqual(normalize(valid.range),normalize(data.range));
  assert.deepEqual(normalize(valid.options.map(x=>x.optionId)),normalize(data.options.map(x=>x.optionId)));
  assert.equal(extremeAnswers(valid).length,1);assert.notDeepEqual(normalize(valid.options),normalize(data.options));
  const c=compile(valid),q=c.questions[0];assert.ok(scoreContent(c,{[q.id]:q.expected}));seen.add(JSON.stringify(valid.options));
 }
 assert.ok(seen.size>1);
 const c=compile(data);assert.equal(extremePracticeContent(c,'first','run'),c);assert.equal(extremePracticeContent(c,'retry','run'),c);
 Object.assign(c.blueprint,{cognitiveLevel:3,targetSkillId:'verified-skill',worldId:'geometry_city',order:19});
 const practiced=extremePracticeContent(c,'practice','persisted-run');
 for(const key of ['cognitiveLevel','targetSkillId','worldId','order'])assert.equal(practiced.blueprint[key],c.blueprint[key]);
 assert.deepEqual(normalize(extremePracticeContent(c,'practice','persisted-run')),normalize(extremePracticeContent(c,'practice','persisted-run')));
}
const future={...compile(base).blueprint,mechanicType:'future_unknown'};
assert.deepEqual(normalize(practiceBlueprint(future.levelId,{version:1,seed:1,levelId:future.levelId},future)),normalize(future));
assert.equal(parseMathQuestionHeuristic('Tìm số lớn nhất trong các số: 3, 8, 1, 6').templateId,'largest');
for(const text of ['Chọn rổ nhiều nhất trong hình','Tìm số lớn nhất trong các số: 3, 4, 5, 6, 7, 8, 9','Tìm số lớn nhất trong các số: 100, 8, 3','Chọn rổ ít nhất trong hình','Tìm số lớn nhất và bé nhất trong các số: 3, 8, 1'])assert.equal(parseMathQuestionHeuristic(text),null);
assert.equal(parseMathQuestionHeuristic('Tìm số bé nhất trong các số: 3, 0, 1').templateId,'smallest');
assert.equal(parseMathQuestionHeuristic('Tìm số nhỏ nhất trong các số: 3, 0, 1').gameplayData.target,'min');
assert.equal(builderPayload('smallest',DEFAULT_BUILDER_VALUES,base).target,'min');
assert.equal(inferTemplateId('select_extreme',{target:'min'}),'smallest');
assert.equal(inferTemplateId('select_extreme',{target:'max'}),'largest');
assert.ok(GAME_TEMPLATES.some(t=>t.id==='smallest'));
for(const displayWidth of [480,640,960,1920])for(const groups of [true,false])for(const count of groups?[3,4]:[3,4,5,6]){
 const layout=extremeLayout(1920,displayWidth,count,groups),scale=displayWidth/1920;
 for(const p of layout){assert.ok(p.hitWidth*scale>=64);assert.ok(p.hitHeight*scale>=88);assert.ok(p.y-p.hitHeight/2>=165);assert.ok(p.y+p.hitHeight/2<=1080);}
 for(let i=0;i<count;i++)for(let j=i+1;j<count;j++)assert.ok(Math.abs(layout[i].x-layout[j].x)>=(layout[i].hitWidth+layout[j].hitWidth)/2||Math.abs(layout[i].y-layout[j].y)>=(layout[i].hitHeight+layout[j].hitHeight)/2,'Hit areas must not overlap');
}
let pops=0,chimes=0,retries=0;Object.assign(soundStub,{unlock(){},playPop(){pops++;},playCorrectChime(){chimes++;},playSoftRetry(){retries++;}});
function mount(data,hero='chibi_miu_cat'){
 const compiled=compile(data);setPinned({mode:'preview',blueprint:compiled.blueprint,versionId:'v',heroId:hero,answers:{},startedAt:Date.now(),finish:async()=>{}});
 return fixture(SelectExtremeScene,{levelId:compiled.blueprint.levelId},{},true);
}
function tap(view,move=0){const p={id:7,x:view.x,y:view.y};view.handlers.pointerdown(p);view.handlers.pointerup({...p,x:p.x+move});}
(async()=>{
 for(const hero of ['chibi_bo_superman','chibi_miu_cat','chibi_dino'])for(const object of EXTREME_OBJECTS){
  const before=normalize(gameApi.getProfile()),f=mount({...base,objectAssetId:object.assetId},hero);
  assert.equal(f.scene.heroId,hero);assert.equal(f.scene.error,'');assert.equal(f.scene.choiceViews.size,3);
  for(const [id,view]of f.scene.choiceViews){assert.equal(view.list.filter(x=>x.key===object.assetId).length,base.options.find(x=>x.optionId===id).value);assert.equal(view.list.some(x=>x.key==='number_glyphs'),false);}
  const winner=f.scene.choiceViews.get('option_2');tap(winner);tap(winner);assert.equal(f.scene.session.outcomes.size,1);f.flushFeedback();await Promise.resolve();
  assert.deepEqual(normalize(gameApi.getProfile()),before,'Preview cannot award or modify profile');f.shutdown.forEach(fn=>fn());
 }
 for(const presentation of ['groups','numbers']){
  const minimum={...base,target:'min',presentation,range:{min:0,max:10},tiePolicy:'any',options:[3,0,0].map((value,i)=>({optionId:'option_'+(i+1),value}))};
  const f=mount(minimum);if(presentation==='groups')assert.equal(f.scene.choiceViews.get('option_3').list.filter(x=>x.key===base.objectAssetId).length,0);
  tap(f.scene.choiceViews.get('option_3'));assert.equal([...f.scene.session.outcomes.values()][0],true);f.flushFeedback();
  const wrongMinimum=mount(minimum);tap(wrongMinimum.scene.choiceViews.get('option_1'));assert.equal([...wrongMinimum.scene.session.outcomes.values()][0],false);wrongMinimum.flushFeedback();
 }
 const tiedScene=mount(tied);tap(tiedScene.scene.choiceViews.get('option_3'));assert.equal([...tiedScene.scene.session.outcomes.values()][0],true);tiedScene.flushFeedback();
 const wrong=mount(base);tap(wrong.scene.choiceViews.get('option_1'));assert.equal([...wrong.scene.session.outcomes.values()][0],false);wrong.flushFeedback();assert.ok(retries>0&&chimes>0&&pops>0);
 const cancelled=mount(base),v=cancelled.scene.choiceViews.get('option_2');tap(v,30);assert.equal(cancelled.scene.session.outcomes.size,0);
 v.handlers.pointerdown({id:1,x:v.x,y:v.y});v.handlers.pointerout();v.handlers.pointerup({id:1,x:v.x,y:v.y});assert.equal(cancelled.scene.session.outcomes.size,0);
 v.handlers.pointerdown({id:1,x:v.x,y:v.y});v.handlers.pointerup({id:2,x:v.x,y:v.y});assert.equal(cancelled.scene.session.outcomes.size,0);
 const numeric=mount({...base,presentation:'numbers',range:{min:0,max:99},options:[0,99,18,9,81,27].map((value,i)=>({optionId:'option_'+(i+1),value}))});
 const key=k=>numeric.scene.interactionKey({key:k,preventDefault(){}});key('ArrowRight');key('ArrowLeft');assert.equal(numeric.scene.focused,5);key('ArrowRight');key('ArrowRight');key('Enter');assert.equal([...numeric.scene.session.outcomes.values()][0],true);numeric.flushFeedback();
 soundStub.setReducedMotion(true);const reduced=mount(base);tap(reduced.scene.choiceViews.get('option_2'));reduced.flushFeedback();assert.equal(reduced.scene.settled,true);soundStub.setReducedMotion(false);
 const corrupt={...compile(base).blueprint,gameplayData:{...base,options:[]}};setPinned({mode:'preview',blueprint:corrupt,versionId:'v',heroId:'chibi_miu_cat',answers:{},startedAt:0,finish:async()=>{}});
 assert.doesNotThrow(()=>fixture(SelectExtremeScene,{levelId:corrupt.levelId},{},true),'Invalid payload shows recovery rather than freezes lifecycle');
 setPinned(undefined);
 const {setDynamicCatalog,FOREST_CATALOG}=load(root+'/apps/game/src/models/regionPath.ts');
 const campaign=compile(base).blueprint;campaign.contentVersionId='mg-v1';
 setDynamicCatalog([...FOREST_CATALOG,{levelId:campaign.levelId,order:11,nameVi:'Largest',isBoss:false}],[campaign]);
 gameApi.updateProfile({completedLevels:[],totalAcorns:0,totalStars:0,isFastTrackEnabled:true});
 const practice=fixture(SelectExtremeScene,{levelId:campaign.levelId,practice:{version:1,seed:123,levelId:campaign.levelId}},{},true);
 practice.scene.select(practice.scene.session.current.expected);practice.flushFeedback();
 assert.equal(gameApi.getProfile().totalAcorns,0);assert.equal(gameApi.getProfile().totalStars,0);assert.equal(gameApi.getProfile().completedLevels.length,0,'New MG-01 practice cannot unlock campaign');
 const original=fixture(SelectExtremeScene,{levelId:campaign.levelId},{},true);original.scene.select(original.scene.session.current.expected);original.flushFeedback();
 assert.equal(gameApi.getHistory().at(-1).contentVersionId,'mg-v1');assert.equal(gameApi.getProfile().totalStars,3);
 const balance=gameApi.getProfile().totalAcorns,repeated=fixture(SelectExtremeScene,{levelId:campaign.levelId},{},true);repeated.scene.select(repeated.scene.session.current.expected);repeated.flushFeedback();assert.equal(gameApi.getProfile().totalAcorns,balance,'New MG-01 cannot farm a completed campaign reward');
 console.log('PASS: MG-01/MG-02 authoring/validation/ties, 256 deterministic seeds per mode/domain, pinned run resume, safe unknown fallback, conservative OCR, responsive hitboxes, cold asset loading, three heroes, pointer cancellation/debounce, keyboard wrap, feedback and reduced motion.');
})().catch(e=>{console.error(e);process.exitCode=1;});
