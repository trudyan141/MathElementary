// Exercise actual authoring, pinned model and scene completion without browser/ENV.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{Module}=require('node:module');
// Reuse fixture definitions only; legacy counting assertions target an older reward policy.
const harnessPath=path.join(__dirname,'check-counting-loop.cjs');
const harness=new Module(harnessPath,module);harness.filename=harnessPath;harness.paths=module.paths;
const definitions=fs.readFileSync(harnessPath,'utf8').split("for(const id of ['nf_001','nf_002'])")[0].replace('Date,console}', 'Date,console,structuredClone}');
harness._compile(definitions+'\nmodule.exports={load,fixture,root,gameApi,soundStub};',harnessPath);
const {load,fixture,root,gameApi,soundStub}=harness.exports;
const {compileContent,scoreContent}=load(root+'/packages/shared-types/src/content-runtime.ts');
const {setPinned,pinned}=load(root+'/apps/game/src/services/pinnedRuntime.ts');
const {SortingEggsScene}=load(root+'/apps/game/src/scenes/SortingEggsScene.ts');
const {practiceBlueprint}=load(root+'/packages/shared-types/src/practice.ts');
const builder=load(root+'/apps/web/src/lib/game-builder.ts');
const normal=value=>JSON.parse(JSON.stringify(value));
// Reproduce the original failure: campaign-default IDs are invalid for an Admin draft.
const original=compileContent('admin-original','sort',{sequence:[2,3,4,5,6]});
const {recordPinned}=load(root+'/apps/game/src/services/pinnedRuntime.ts');
setPinned({mode:'preview',blueprint:original.blueprint,heroId:'chibi_dino',versionId:'v',answers:{},startedAt:0,finish:async()=>{}});
original.questions.forEach((q,i)=>recordPinned({questionId:'nf_008:sequence:'+i,answer:q.expected}));
assert.throws(()=>scoreContent(original,pinned().answers),/Incomplete or invalid response/);
setPinned(undefined);
for(const heroId of ['chibi_bo_superman','chibi_miu_cat','chibi_dino'])for(const order of ['asc','desc'])for(const length of [2,5,6])for(const wrongFirst of [false,true]){
 const values={...builder.DEFAULT_BUILDER_VALUES,length,sortOrder:order};
 const data=builder.builderPayload('sorting',values);
 const compiled=compileContent('admin-sort-'+order+length,'sort',data);
 assert.equal(builder.extractBuilderValues('sorting',compiled.blueprint.gameplayData).sortOrder,order);
 const edited=builder.preserveBuilderPayload('sorting',{...builder.extractBuilderValues('sorting',compiled.blueprint.gameplayData),sortOrder:order==='asc'?'desc':'asc'},compiled.blueprint.gameplayData,builder.builderPayload('sorting',{...values,sortOrder:order==='asc'?'desc':'asc'}));
 assert.equal(compileContent('edited','sort',edited).blueprint.deterministicValidation.order,order==='asc'?'desc':'asc');
 const before=normal(gameApi.getProfile()),history=gameApi.getHistory().length;let submitted;
 setPinned({mode:'preview',blueprint:compiled.blueprint,heroId,versionId:'v',answers:{},startedAt:0,finish:async answers=>{submitted=answers;}});
 // Preview boot does not pass levelId: resolve identity from the pinned blueprint.
 const f=fixture(SortingEggsScene,{}),sequence=normal(f.scene.round.sequence);
 assert.equal(f.scene.error,'');assert.equal(f.scene.round.levelId,compiled.blueprint.levelId);
 assert.equal(f.scene.round.order,order);
 assert(!f.objects.some(o=>o.key==='number_glyphs'&&o.parent?.parent&&o.parent.y===80),'No ordinal number underneath nest');
 if(wrongFirst)assert.equal(f.scene.place(sequence[1],0),false);
 assert.equal(f.scene.place(sequence[0],0),true);
 const recorded=normal(pinned().answers);const occupiedToken=f.scene.tokens.get(sequence[1]);occupiedToken.setPosition(0,0);assert.equal(f.scene.place(sequence[1],0),false);assert.deepEqual(normal(pinned().answers),recorded,'Filled slots cannot add attempts');assert(f.tweens.some(t=>t.targets===occupiedToken&&t.x===f.scene.homes.get(sequence[1]).x),'Drop on occupied nest returns egg home');
 f.scene.resize();assert.equal(f.scene.round.filled.size,1);
 // Fill remaining nests out of order; every slot must submit its canonical ID.
 for(let i=length-1;i>=1;i--)assert.equal(f.scene.place(sequence[i],i),true);
 assert.equal(f.scene.hero.key,heroId+'_celebrate');assert.equal(f.scene.nene.key,'nene_wave');
 const hops=f.tweens.filter(t=>t.targets===f.scene.hero||t.targets===f.scene.nene);assert.equal(hops.length,2);assert(hops.every(t=>t.y===f.scene.scale.height-155&&t.repeat===1&&t.yoyo));
 f.timers.find(t=>t.delay===900).callback();assert.equal(submitted,undefined,'Cannot submit before both celebration hops settle');const actor=f.scene.hero;f.scene.resize();assert.equal(f.scene.hero,actor,'Resize preserves active celebration gate');
 f.flushFeedback();assert(submitted);assert.equal(Object.keys(submitted).length,length);
 assert.equal(scoreContent(compiled,submitted),!wrongFirst,'First incorrect attempt is retained for scoring');
 assert.deepEqual(normal(gameApi.getProfile()),before);assert.equal(gameApi.getHistory().length,history);
 for(let seed=0;seed<256;seed++){const bp=practiceBlueprint(compiled.blueprint.levelId,{version:2,seed,levelId:compiled.blueprint.levelId},compiled.blueprint);const next=compileContent(bp.levelId,'sort',bp.gameplayData);assert.equal(next.blueprint.deterministicValidation.order,order);const seq=normal(next.blueprint.gameplayData.sequence);assert.equal(seq.length,length);assert(seq.every((n,i)=>!i||n-seq[i-1]===(order==='asc'?1:-1)),'Replay sequence must be consecutive');assert.deepEqual(normal(practiceBlueprint(compiled.blueprint.levelId,{version:2,seed,levelId:compiled.blueprint.levelId},compiled.blueprint)),normal(bp),'Same seed remains deterministic');}
 f.shutdown.forEach(fn=>fn());setPinned(undefined);
}
console.log('PASS: sorting asc/desc authoring/edit/replay, 2/5/6 eggs, pinned preview identity and complete scoring, wrong-first/duplicate handling, resize and no nest ordinal; no learner mutation.');

for(const order of ['asc','desc'])for(const sequence of [[1,3,4],[2,4],[0,2,99]])assert.throws(()=>compileContent('invalid','sort',{sequence,sortVersion:2,order}),/Sort sequence must be consecutive/);
for(const sequence of [[0,1],[98,99],[99,98,97],[5,2,4,3]])assert.doesNotThrow(()=>compileContent('valid','sort',{sequence,sortVersion:2,order:'desc'}));
assert(builder.builderError('Sort sequence must be consecutive').includes('liên tiếp'));
const reduced=compileContent('reduced-sort','sort',{sequence:[2,3]});
for(const changeMidway of [false,true]){
 soundStub.setReducedMotion(!changeMidway);let sent=false;
 setPinned({mode:'preview',blueprint:reduced.blueprint,heroId:'chibi_miu_cat',versionId:'v',answers:{},startedAt:0,finish:async()=>{sent=true;}});
 const f=fixture(SortingEggsScene,{});f.scene.place(2,0);f.scene.place(3,1);
 if(changeMidway){soundStub.setReducedMotion(true);f.scene.applyReducedMotion();}else assert(!f.tweens.some(t=>t.targets===f.scene.hero||t.targets===f.scene.nene),'Reduced motion uses happy poses without hopping');
 assert.equal(f.scene.hero.key,'chibi_miu_cat_celebrate');f.flushFeedback();assert(sent,'Reduced motion must not freeze completion');f.shutdown.forEach(fn=>fn());setPinned(undefined);
}
soundStub.setReducedMotion(false);
console.log('PASS: consecutive validator/boundaries, 9216 deterministic replay cases, all three chosen heroes + Nene celebrate before completion; resize/reduced-motion gates.');

const formPath=path.join(__dirname,'check-teacher-forms.cjs');const formHarness=new Module(formPath,module);formHarness.filename=formPath;formHarness.paths=module.paths;
const formDefinitions=fs.readFileSync(formPath,'utf8').split('for(const template of builder.GAME_TEMPLATES)')[0];
formHarness._compile(formDefinitions+'\nmodule.exports={legacy,controls,builder,React,renderToStaticMarkup};',formPath);
const form=formHarness.exports;
function nodes(node){if(!node||typeof node!=='object')return [];return [node,...form.React.Children.toArray(node.props?.children).flatMap(nodes)];}
for(const order of ['asc','desc']){
 let value=form.builder.extractBuilderValues('sorting',{sequence:order==='asc'?[2,3,4,5,6]:[6,5,4,3,2],sortVersion:2,order});
 function control(type,label){const tree=form.legacy.LegacyTeacherFields({templateId:'sorting',value,onChange:next=>value=next});return nodes(tree).find(n=>n.type===form.controls[type]&&n.props.label===label).props;}
 assert.equal(control('TeacherNumber','Số nhỏ nhất trên trứng').value,2);
 control('TeacherNumber','Số nhỏ nhất trên trứng').onChange(95);assert.equal(value.sequenceText,'');
 control('TeacherNumber','Số lượng trứng').onChange(6);assert.equal(value.start,94);
 const compiled=compileContent('form','sort',form.builder.builderPayload('sorting',value));
 assert.deepEqual(normal(compiled.blueprint.gameplayData.sequence),order==='asc'?[94,95,96,97,98,99]:[99,98,97,96,95,94]);
 const html=form.renderToStaticMarkup(form.React.createElement(form.legacy.LegacyTeacherFields,{templateId:'sorting',value,onChange:()=>{}}));assert(html.includes('liên tiếp từng đơn vị'));assert(!html.includes('Xóa quả trứng'));
}
console.log('PASS: actual Admin controls derive consecutive ranges, descending minimum and upper-bound length edits; shared Tạo/Sửa/OCR form rendered.');
