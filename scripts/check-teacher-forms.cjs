const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
// Render and exercise authoring controls in Node; no browser, ENV or database access.
const root=path.resolve(__dirname,'..'),{createRequire}=require('node:module'),req=createRequire(path.join(root,'apps/web/package.json'));
const ts=req('typescript'),React=req('react'),{renderToStaticMarkup}=req('react-dom/server');
const cache=new Map();
function load(file){file=path.resolve(file);if(file.endsWith(".json"))return JSON.parse(fs.readFileSync(file,"utf8"));if(cache.has(file))return cache.get(file).exports;const mod={exports:{}};cache.set(file,mod);const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{fileName:file,compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;vm.runInNewContext(code,{module:mod,exports:mod.exports,require:name=>{if(file.endsWith('/models/lessonSession.ts')&&name==='./regionPath')return {blueprintForLevel:()=>{throw Error('Base blueprint must not re-resolve campaign content');}};if(name.startsWith('.')||name.startsWith('@/')){let f=name.startsWith('@/')?path.join(root,'apps/web',name.slice(2)):path.resolve(path.dirname(file),name);for(const ext of ['.ts','.tsx','.js'])if(fs.existsSync(f+ext))return load(f+ext);return load(f);}return req(name);},console,process,URL,setTimeout,clearTimeout},{filename:file});return mod.exports;}
const base=path.join(root,'apps/web/src/components/admin'),p3=load(base+'/phase3-fields.tsx'),controls=load(base+'/teacher-controls.tsx');
const builder=load(root+'/apps/web/src/lib/game-builder.ts'),phase=load(root+'/packages/shared-types/src/phase3-games.ts'),runtime=load(root+'/packages/shared-types/src/content-runtime.ts');
const presentation=load(root+'/apps/web/src/lib/game-template-presentation.ts');
// DL02 is a public Create/Edit/OCR profile; edits preserve saved extensions.
{
 const profile='mountain-pole-compare';let data={...phase.phase3Default(profile),savedExtension:{keep:true}};
 function change(type,label,value){let next;const tree=p3.Phase3TeacherEditor({profile,data,onChange:v=>next=v});const field=nodes(tree).filter(n=>n.type?.name===type&&n.props.label===label);assert.equal(field.length,1,label);field[0].props.onChange(value);data=next;}
 change('TeacherNumber','Chiều cao cột A (tỉ lệ hình)',8);
 change('TeacherNumber','Chiều cao cột B (tỉ lệ hình)',4);
 change('TeacherSelect','Thứ tự hai cột','b_left');
 const persisted=p3.phase3Payload(profile,{[profile]:JSON.stringify(data)});
 assert.deepEqual(Array.from(persisted.heights),[8,4]);assert.equal(persisted.columnOrder,'b_left');assert(persisted.savedExtension.keep);
 assert.equal(builder.inferTemplateId('measure_length',persisted),profile);
 assert.equal(runtime.compileContent('ocr-DL02','measure_length',persisted).questions[0].expected,8);
 assert.equal(presentation.templateCategory(builder.GAME_TEMPLATES.find(t=>t.id===profile)),'Đo lường');
}
// DL01 is a public Create/Edit/OCR profile; edits preserve saved extensions.
{
 const profile='mountain-plank-compare';
 let data={...phase.phase3Default(profile),savedExtension:{keep:true}};
 data=editMountain(data,'TeacherNumber','Chiều dài ván A (tỉ lệ hình)',p=>p.onChange(8));
 data=editMountain(data,'TeacherSelect','Thứ tự hai ván',p=>p.onChange('b_first'));
 const persisted=p3.phase3Payload(profile,{[profile]:JSON.stringify(data)});
 assert.equal(persisted.lengths[0],8);assert.equal(persisted.rowOrder,'b_first');assert(persisted.savedExtension.keep);
 assert.equal(builder.inferTemplateId('measure_length',persisted),profile);
 assert.equal(runtime.compileContent('ocr-DL01','measure_length',persisted).questions[0].expected,8);
 const template=builder.GAME_TEMPLATES.find(t=>t.id===profile);
 assert.equal(presentation.templateCategory(template),'Đo lường');
 assert(presentation.templateDescription(template).includes('Alpaca'));
 function editMountain(data,type,label,change){
  let next;const tree=p3.Phase3TeacherEditor({profile,data,onChange:value=>next=value});
  const matches=nodes(tree).filter(node=>node.type?.name===type&&node.props.label===label);
  assert.equal(matches.length,1,label);change(matches[0].props);return next;
 }
}
const special={largest:['extreme','select-extreme','extremeForTemplate'],smallest:['extreme','select-extreme','extremeForTemplate'],categories:['category','count-category','defaultCategories'],'match-groups':['match-groups','match-groups','defaultMatchGroups'],'picture-sums':['picture-sums','picture-sums','defaultPictureSums'],'life-shapes':['life-shape','count-life-shapes','defaultLife'],composite:['composite','composite-shapes','defaultComposite']};
const names={'extreme':'ExtremeFields',category:'CategoryFields','match-groups':'MatchGroupsFields','picture-sums':'PictureSumsFields','life-shape':'LifeShapeFields',composite:'CompositeFields'};
const legacy=load(base+'/legacy-teacher-fields.tsx');
const {LessonSession}=load(root+'/apps/game/src/models/lessonSession.ts');
for(const template of builder.GAME_TEMPLATES){
 const bp=presentation.templateBlueprint(template);const compiled=runtime.compileContent(bp.levelId,bp.mechanicType,bp.gameplayData);
 if(!['count','sorting','shapes','city-gate','city-missing'].includes(template.id)){const session=new LessonSession(bp.levelId,undefined,undefined,true,0,{...compiled.blueprint,worldId:'addition_village',campaignConfig:{retry:{immediatelyRepeatWrongQuestion:false}}});assert.equal(session.questions.length,compiled.questions.length,template.id+' session should retain screen mapping');assert.equal(session.current.expected,compiled.questions[0].expected,template.id+' first answer must match the compiler');}
 let el;
 if(p3.isPhase3Profile(template.id))el=React.createElement(p3.Phase3Fields,{profile:template.id,drafts:{},onChange:()=>{}});
 else if(special[template.id]){const [file,source,factory]=special[template.id];const value=factory==='extremeForTemplate'?load(root+'/apps/web/src/lib/extreme-builder.ts')[factory](template.id):load(root+'/packages/shared-types/src/'+source+'.ts')[factory]();el=React.createElement(load(base+'/'+file+'-fields.tsx')[names[file]],{value,onChange:()=>{}});}
 else el=React.createElement(legacy.LegacyTeacherFields,{templateId:template.id,value:builder.templateBuilderValues(template.id),onChange:()=>{}});
 const html=renderToStaticMarkup(el);
 assert(html.includes('input')||html.includes('select')||html.includes('button'),template.id+' must have an authoring control');
 assert(!/textarea|adventureVersion|schemaVersion|answerSlot|layoutSeed|Seed |Cấu hình JSON|secondA|tokenAsset/.test(html),template.id+' exposes internals');
}
assert.equal(new Set(builder.GAME_TEMPLATES.map(template=>template.id)).size,builder.GAME_TEMPLATES.length,'Every authorable template has a unique ID');
function nodes(node){if(!node||typeof node!=='object')return [];const result=[node];for(const child of React.Children.toArray(node.props?.children))result.push(...nodes(child));return result;}
function edit(profile,data,type,label,action){let next;const tree=p3.Phase3TeacherEditor({profile,data,onChange:d=>next=d});const control=nodes(tree).find(n=>n.type===controls[type]&&(!label||n.props.label===label));assert(control,profile+' missing '+label);action(control.props);assert(next);return next;}
let d=phase.phase3Default('A06');d.retainedExtension='keep';d=edit('A06',d,'TeacherEquation','Phép tính bé nhìn thấy',p=>p.onChange('a',4));assert.equal(d.a,4);assert.equal(d.retainedExtension,'keep');const staged=phase.compilePhase3('test','task_variant',d).questions;assert.equal(staged.length,2);assert.equal(staged[0].expected,7);assert.equal(staged[1].expected,11);
d=edit('A06',d,'TeacherSelect','Hình đồ vật dùng để đếm',p=>p.onChange('berry'));assert.equal(d.tokenAsset,'berry');
d=edit('A06',d,'TeacherSelect','Cách chơi hai bước',p=>p.onChange('expression'));assert.equal(d.journeyVersion,2);assert.equal(d.retainedExtension,'keep');
for(const [op1,op2] of [['+','+'],['-','-'],['+','-'],['-','+']]){
 let full={...d,a:9,b:2,c:3};full=edit('A06',full,'TeacherEquation','Phép tính bé nhìn thấy',p=>p.onOperatorChange('op1',op1));full=edit('A06',full,'TeacherEquation','Phép tính bé nhìn thấy',p=>p.onOperatorChange('op2',op2));
 const questions=phase.compilePhase3('test','task_variant',full).questions;assert.equal(questions.length,1);const first=op1==='+'?11:7;assert.equal(questions[0].expected,op2==='+'?first+3:first-3);
 const saved=p3.phase3Payload('A06',{A06:JSON.stringify(full)});assert.equal(saved.op1,op1);assert.equal(saved.op2,op2);assert.equal(saved.journeyVersion,2);
}
d=edit('A06',{...d,op1:'-',op2:'-'},'TeacherSelect','Cách chơi hai bước',p=>p.onChange('staged'));assert.equal(d.journeyVersion,3);assert.equal(d.op1,'+');assert.equal(d.op2,'+');assert.equal(d.answerSlot,'result');assert.equal(d.retainedExtension,'keep');

d=phase.phase3Default('K2');d=edit('K2',d,'TeacherNumber','Tuần thứ mấy trong tháng?',p=>p.onChange(4));assert.equal(d.weekIndex,3);
d=phase.phase3Default('M4');assert.equal(d.transport,'boat');
d=edit('M4',d,'TeacherNumber','Số bạn xuống thuyền',p=>p.onChange(3));
assert.equal(d.stops[0].off,3);const cruise=phase.compilePhase3('boat','bus_trip',d);assert.equal(cruise.questions[0].expected,5);assert.match(cruise.questions[0].prompt,/Thuyền đang có 7 bạn/);assert.match(cruise.questions[0].prompt,/Trên thuyền/);
assert.throws(()=>phase.compilePhase3('boat','bus_trip',{...d,transport:'bus'}));assert.throws(()=>phase.compilePhase3('boat','bus_trip',{...d,maxPassengers:11}));
assert.throws(()=>phase.compilePhase3('bus','bus_trip',{...phase.phase3Default('M2'),transport:'boat'}));
for(let i=0;i<50;i++){const randomized=phase.randomPhase3('bus_trip',d,(min,max)=>min+(i%(max-min+1)));assert.equal(randomized.transport,'boat');const qs=phase.compilePhase3('boat','bus_trip',randomized).questions;assert(qs.every(q=>q.expected>=0&&q.expected<=10));}
d=phase.phase3Default('M3');d=edit('M3',d,'TeacherNumber','Số bạn xuống xe',p=>p.onChange(1));assert.equal(d.stops[0].off,1);assert.equal(phase.compilePhase3('test','bus_trip',d).questions.length,2);
d=phase.phase3Default('B10');let next;const tree=p3.Phase3TeacherEditor({profile:'B10',data:d,onChange:x=>next=x});const child=nodes(tree).find(n=>n.type===p3.Phase3TeacherEditor);child.props.onChange({...child.props.data,a:4});assert.equal(next.questions[0].a,4);assert.equal(next.questions[1].a,d.questions[1].a);assert.equal(phase.compilePhase3('test','review_manifest',next).questions.length,10);
// Persisted Phase 3 data is edited as-is, including versions and opaque keys.
const persisted={...phase.phase3Default('A03'),extra:{saved:true},journeyVersion:3};const payload=p3.phase3Payload('A03',{A03:JSON.stringify({...persisted,a:4})});assert.equal(payload.journeyVersion,3);assert.equal(payload.extra.saved,true);
const numbered=builder.builderPayload('number-line',builder.DEFAULT_BUILDER_VALUES);const compiledNumbered=runtime.compileContent('admin-number-line','number_line',numbered);const numberedSession=new LessonSession('admin-number-line',undefined,undefined,true,0,compiledNumbered.blueprint);assert.equal(numberedSession.current.expected,4);assert.equal(numberedSession.current.data.sequence.join(','),'2,3,,5,6');assert.equal(numberedSession.answer(4).correct,true);
console.log(`PASS: ${builder.GAME_TEMPLATES.length} teacher forms rendered without JSON/seed/internal keys; arithmetic, assets, one-based weeks, bus stops, boss edits and saved metadata verified.`);

const {arithmeticJourneyState,JOURNEY_LAYOUT}=load(root+'/apps/game/src/ui/arithmeticJourney.ts');
let runs=0;
for(const op1 of ['+','-'])for(const op2 of ['+','-'])for(let a=0;a<=20;a++)for(let b=0;b<=10;b++)for(let c=0;c<=10;c++){
 const first=op1==='+'?a+b:a-b,end=op2==='+'?first+c:first-c;if(first<0||first>20||end<0||end>20)continue;
 const d={a,b,c,op1,op2},moves=new Set();for(let n1=0;n1<=b;n1++){if(n1)moves.add(n1-1);let state=arithmeticJourneyState(d,moves);assert.equal(state.current,a+(op1==='+'?n1:-n1));assert.equal(state.gifted,op1==='-'?n1:0);}
 for(let n2=0;n2<=c;n2++){if(n2)moves.add(100+n2-1);const state=arithmeticJourneyState(d,moves);assert.equal(state.current,first+(op2==='+'?n2:-n2));assert.equal(state.gifted,(op1==='-'?b:0)+(op2==='-'?n2:0));assert.equal(state.done,n2===c);}
 runs++;
}
assert(JOURNEY_LAYOUT.mainX-JOURNEY_LAYOUT.supplyX>JOURNEY_LAYOUT.maxPropWidth);assert(JOURNEY_LAYOUT.giftX-JOURNEY_LAYOUT.mainX>JOURNEY_LAYOUT.maxPropWidth);
console.log('PASS: pinned legacy lesson sessions match compiler answers; '+runs+' two-operation journeys preserve current/gift quantities and separate prop bounds.');

for(const profile of ['A03','S03']){
 let draft={...phase.phase3Default(profile),retainedExtension:'keep'};
 draft=edit(profile,draft,'TeacherSelect','Số bước của bài thiếu số',p=>p.onChange('two'));
 assert.equal(draft.mode,'two_ops');assert.equal(draft.activity,'missing');
 for(const [op1,op2] of [['+','+'],['-','-'],['+','-'],['-','+']])for(const answerSlot of ['a','b','c','result']){
  let value={...draft,a:8,b:2,c:1};
  value=edit(profile,value,'TeacherEquation','Phép tính bé nhìn thấy',p=>p.onOperatorChange('op1',op1));
  value=edit(profile,value,'TeacherEquation','Phép tính bé nhìn thấy',p=>p.onOperatorChange('op2',op2));
  value=edit(profile,value,'TeacherSelect','Bé điền vào ô nào?',p=>p.onChange(answerSlot));
  const saved=p3.phase3Payload(profile,{[profile]:JSON.stringify(value)}),compiled=phase.compilePhase3('missing-two','task_variant',saved);
  assert.equal(compiled.questions.length,1);assert.equal(saved.retainedExtension,'keep');assert.equal(saved.answerSlot,answerSlot);
  const first=op1==='+'?10:6,result=op2==='+'?first+1:first-1;
  assert.equal(compiled.questions[0].expected,answerSlot==='result'?result:value[answerSlot]);
 }
 const single=edit(profile,{...draft,answerSlot:'c'},'TeacherSelect','Số bước của bài thiếu số',p=>p.onChange('one'));
 assert.equal(single.answerSlot,'b');assert.equal(single.mode,profile==='S03'?'missing_sub':'missing_add');
}
console.log('PASS: missing-number one/two-step Admin controls, all operators/blank slots and saved metadata.');

// River gift mode is authored in the same Create/Edit/OCR form and graded in two steps.
const riverValues={...builder.DEFAULT_BUILDER_VALUES,a:8,b:3,subtractionContext:'river_gift'};
const riverPayload=builder.builderPayload('subtraction',riverValues);
assert.equal(riverPayload.deliveryContext,'river_gift');
assert.equal(builder.extractBuilderValues('subtraction',riverPayload).subtractionContext,'river_gift');
const riverHtml=renderToStaticMarkup(React.createElement(legacy.LegacyTeacherFields,{templateId:'subtraction',value:riverValues,onChange:()=>{}}));
assert(riverHtml.includes('Quà cho Vịt Vàng'));assert(riverHtml.includes('Bối cảnh kéo bớt'));
assert.equal(builder.preserveBuilderPayload('subtraction',{...riverValues,subtractionContext:'classic'},riverPayload,builder.builderPayload('subtraction',{...riverValues,subtractionContext:'classic'})).deliveryContext,undefined);
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++){
 const compiled=runtime.compileContent('gift-test','drag_drop',{deliveryContext:'river_gift',initialCount:a,removeCount:b});
 assert.equal(compiled.questions.length,2);assert.equal(compiled.questions[0].expected,b);assert.equal(compiled.questions[1].expected,a-b);
 const session=new LessonSession('gift-test',undefined,undefined,false,0,compiled.blueprint);
 assert(!session.transfer(-1));assert(!session.transfer(a));
 assert(!session.answer(b).accepted,'Cannot confirm a quantity that was not moved');
 for(let i=0;i<a;i++)assert(session.transfer(i));
 if(a!==b){const wrong=session.answer(a);assert(wrong.accepted&&!wrong.correct);assert.equal(session.index,0);assert.equal(session.moved.size,a);}
 for(let i=b;i<a;i++)assert(session.transfer(i));
 assert(session.answer(b).correct);assert.equal(session.current.kind,'river-remainder');assert.equal(session.moved.size,b);
 assert(!session.transfer(0),'Confirmed gift cannot be moved again');
 const wrong=session.current.options.find(v=>v!==a-b);assert(session.answer(wrong).accepted);assert.equal(session.index,1);assert.equal(session.moved.size,b);
 assert(session.answer(a-b).finished);assert.equal(session.moved.size,0);
 const retry=new LessonSession('gift-test',['gift-test:answer'],undefined,true,0,compiled.blueprint);assert.equal(retry.moved.size,b);assert(retry.answer(a-b).correct);
}
for(const payload of [{initialCount:0,removeCount:0},{initialCount:8,removeCount:0},{initialCount:8,addCount:3},{initialCount:2,removeCount:3}])assert.throws(()=>runtime.compileContent('bad-gift','drag_drop',{...payload,deliveryContext:'river_gift'}));
assert.throws(()=>runtime.compileContent('bad-gift','drag_drop',{initialCount:8,removeCount:3,deliveryContext:'unknown'}));
const oldSub=runtime.compileContent('old-sub','drag_drop',{initialCount:8,removeCount:3});assert.equal(oldSub.questions.length,1);assert.equal(oldSub.questions[0].expected,5);
console.log('PASS: river gift form round-trip, 55 quantity/undo/confirm/remainder/retry states; classic subtraction unchanged.');
// Founder simplification: new mode has one answer and auto-reveals choices after b gifts.
assert.equal(riverPayload.deliveryVersion,2);
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++){
 const compiled=runtime.compileContent('simple-gift','drag_drop',{deliveryContext:'river_gift',deliveryVersion:2,initialCount:a,removeCount:b});
 assert.equal(compiled.questions.length,1);assert.equal(compiled.questions[0].expected,a-b);
 const session=new LessonSession('simple-gift',undefined,undefined,true,0,compiled.blueprint);
 assert(!session.answer(a-b).accepted);for(let i=0;i<b;i++)assert(session.move(i));
 assert(!session.move(b),'Cannot gift more than requested');
 const wrong=session.current.options.find(v=>v!==a-b);assert(session.answer(wrong).accepted);assert.equal(session.moved.size,b);
 assert(session.answer(a-b).finished);
}
console.log('PASS: 55 simple gifts have one remainder answer, finite b transfers and wrong-answer retention; historical v1 remains two questions.');

let riverTake=phase.phase3Default('S03');riverTake=edit('S03',riverTake,'TeacherSelect','Cách minh họa phép trừ',p=>p.onChange('river_take'));
assert.equal(riverTake.answerSlot,'b');assert.equal(riverTake.operandMax,10);assert.equal(riverTake.op1,'-');
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++){
 const data={...riverTake,a,b},q=phase.compilePhase3('take','task_variant',data).questions;assert.equal(q.length,1);assert.equal(q[0].expected,b);assert.equal(q[0].data.result,a-b);
}
assert.throws(()=>phase.compilePhase3('take','task_variant',{...riverTake,a:11,b:3}));
assert.throws(()=>phase.compilePhase3('take','task_variant',{...riverTake,a:7,b:0}));
assert.throws(()=>phase.compilePhase3('take','task_variant',{...riverTake,a:7,b:3,answerSlot:'result'}));
console.log('PASS: visible S03 river observation config, 55 missing-b answers and quantity/slot guards.');

let riverStory=phase.phase3Default('S04');riverStory=edit('S04',riverStory,'TeacherSelect','Cách kể chuyện phép trừ',p=>p.onChange('river_story'));
assert.equal(riverStory.mode,'expression_sub');assert.equal(riverStory.tokenAsset,'life_square_cookie');
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++){
 const data={...riverStory,a,b},q=phase.compilePhase3('story','task_variant',data).questions[0];
 assert.equal(q.expected,`${a}-${b}=${a-b}`);assert.equal(new Set(q.options).size,3);assert(q.options.includes(q.expected));
 const bp=runtime.compileContent('story','task_variant',data).blueprint;
 const session=new LessonSession('story',undefined,undefined,true,0,bp);assert(session.current.options.includes(q.expected));
 assert(session.answer(q.options.find(v=>v!==q.expected)).accepted);assert(!session.finished);assert(session.answer(q.expected).correct);
}
assert.throws(()=>phase.compilePhase3('story','task_variant',{...riverStory,a:11,b:2}));
assert.throws(()=>phase.compilePhase3('story','task_variant',{...riverStory,b:0}));
assert.throws(()=>phase.compilePhase3('story','task_variant',{...riverStory,op1:'+'}));
const legacyStory=phase.compilePhase3('old','task_variant',phase.phase3Default('S04')).questions[0];assert(!String(legacyStory.expected).includes('='));
console.log('PASS: S04 visible river-story form, 55 unique story equations, wrong retention and legacy expression parity.');

assert.equal(riverStory.storyVersion,4);assert(phase.compilePhase3('held','task_variant',riverStory).questions[0].prompt.includes('Chạm rổ'));
assert.throws(()=>phase.compilePhase3('held','task_variant',{...riverStory,storyVersion:5}));
console.log('PASS: paired-basket version3 explicit authoring, prompt and version guards.');

let tray=edit('R08',phase.phase3Default('R08'),'TeacherSelect','Miền số của khay quả',p=>p.onChange('20'));
assert.equal(tray.maxQuantity,20);assert.equal(tray.a,14);assert.equal(tray.b,3);
const savedTray=p3.phase3Payload('R08',{R08:JSON.stringify(tray)});assert.equal(phase.compilePhase3('tray','task_variant',savedTray).questions[0].expected,11);
let raft=edit('R02',phase.phase3Default('R02'),'TeacherNumber','Lượng ban đầu',p=>p.onChange(9));assert.equal(raft.raftVersion,2);assert.equal(raft.a,9);assert.equal(phase.compilePhase3('raft','task_variant',raft).questions[0].expected,5);
raft=edit('R02',raft,'TeacherSelect','Cách ghép bè',p=>p.onChange('1'));assert.equal(raft.raftVersion,1);
let groups=edit('R02',raft,'TeacherNumber','Bè 1: số khúc gỗ',p=>p.onChange(3));assert.equal(JSON.stringify(groups.groups),JSON.stringify([3,2,2,2]));assert.equal(groups.a,9);assert.equal(phase.compilePhase3('groups','task_variant',groups).questions[0].expected,5);
assert.equal(phase.compilePhase3('harvest','task_variant',phase.phase3Default('R03')).questions[0].expected,3);
console.log('PASS: visible R08 max20 saved round-trip, R02 group quantity conservation, R03 removed-amount grading.');

// HK01 reuses the real puzzle model; test authoring/scoring/replay without Canvas or a live store.
const cityDefault=builder.builderPayload('city-gate',builder.templateBuilderValues('city-gate'));
assert.equal(JSON.stringify(cityDefault.targetSlots),JSON.stringify(['slot_circle','slot_triangle']));
assert.equal(builder.inferTemplateId('puzzle_gate',cityDefault),'city-gate');
assert.equal(JSON.stringify(builder.extractBuilderValues('city-gate',cityDefault).shapes),JSON.stringify(['circle','triangle']));
const authoredCity={...cityDefault,authorNote:'retain'};
assert.equal(JSON.stringify(builder.preserveBuilderPayload('city-gate',builder.extractBuilderValues('city-gate',authoredCity),authoredCity,cityDefault)),JSON.stringify(authoredCity));
assert.throws(()=>runtime.compileContent('hk01','puzzle_gate',{...cityDefault,puzzleVersion:2}));
assert.throws(()=>runtime.compileContent('hk01','puzzle_gate',{...cityDefault,puzzlePresentation:'unknown'}));
assert.throws(()=>runtime.compileContent('hk01','puzzle_gate',{...cityDefault,targetSlots:['slot_circle','slot_triangle','slot_square']}));
const {PuzzleGateRound}=load(root+'/apps/game/src/models/puzzleGate.ts');
const cityCompiled=runtime.compileContent('hk01','puzzle_gate',cityDefault).blueprint;
const cityRound=new PuzzleGateRound(cityCompiled);
assert.equal(cityRound.place('triangle','slot_circle').correct,false);
assert.equal(cityRound.filled.size,0);
assert.equal(cityRound.place('circle','slot_circle').complete,false);
assert.equal(cityRound.place('circle','slot_circle').accepted,false);
assert.equal(cityRound.place('triangle','slot_triangle').complete,true);
const space=load(root+'/packages/shared-types/src/practice-space.ts').exactPracticeSpace(cityCompiled);
assert.equal(space.size,6n);
const pairs=new Set();
for(let rank=0n;rank<space.size;rank++){
 const replay=space.at(rank,17);assert.equal(replay.gameplayData.puzzlePresentation,'city_gate');
 const round=new PuzzleGateRound(replay);assert.equal(round.slots.length,2);
 for(const slot of round.slots)assert.equal(round.place(round.mapping[slot].replace('shape_',''),slot).correct,true);
 assert.equal(round.filled.size,2);pairs.add(JSON.stringify(replay.gameplayData.targetSlots));
}
assert.equal(pairs.size,6);
const cityOCR=builder.parseMathQuestionHeuristic('Con ghép hình tròn và hình tam giác vào biển báo cổng thành.');
assert.equal(cityOCR.templateId,'city-gate');assert.equal(cityOCR.topicNumber,0);
assert.equal(builder.parseMathQuestionHeuristic('Ghép biển báo cổng thành'),null);
console.log('PASS: HK01 default/edit/OCR, invalid context/version/slot rejection, wrong/drop/duplicate retention and all 6 exact replay pairs through PuzzleGateRound.');
