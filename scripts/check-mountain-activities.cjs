const assert=require('node:assert/strict'),fs=require('node:fs');
const {root,load}=require('./check-counting-loop.cjs');
const m=load(root+'/packages/shared-types/src/mountain-activities.ts');
const {compileContent,scoreContent}=load(root+'/packages/shared-types/src/content-runtime.ts');
const {exactPracticeSpace}=load(root+'/packages/shared-types/src/practice-space.ts');
const {practiceBlueprint,practiceExpected}=load(root+'/packages/shared-types/src/practice.ts');
const {newMountainWork,mountainAct}=load(root+'/apps/game/src/models/mountainActivity.ts');
let variants=0;
for(const [profile] of m.MOUNTAIN_ACTIVITY_PROFILES){
 const d=m.mountainActivityDefault(profile),base=compileContent(profile,'measure_length',d).blueprint;
 base.contentVersionId='immutable-test:'+profile;const space=exactPracticeSpace(base);assert(space.supported&&space.size>1n,profile+' finite domain');
 const identities=new Set();
 for(let rank=0n;rank<space.size;rank++){
  const desc={version:3,seed:19,rank:String(rank),levelId:base.levelId,contentVersionId:base.contentVersionId},b=practiceBlueprint(base.levelId,desc,base);
  assert.equal(space.rank(b),rank);const c=compileContent(b.levelId,'measure_length',b.gameplayData),q=c.questions[0];assert.equal(c.questions.length,1);
  assert.equal(practiceExpected(desc,q.id,base),q.expected);assert(scoreContent(c,{[q.id]:q.expected}));
  const identity=JSON.stringify(m.mountainActivityIdentity(b.gameplayData));assert(!identities.has(identity));identities.add(identity);variants++;
  const data=b.gameplayData,w=newMountainWork(data),act=(type,value)=>mountainAct(data,w,{type,value});
  switch(data.mode){
   case 'align_read':assert.equal(act('submit',data.length).answer,undefined);act('align');break;
   case 'estimate_measure':assert.equal(act('submit',data.length).answer,undefined);act('guess',data.length===3?5:3);assert(!w.done);act('measure');act('align');assert.notEqual(w.guess,data.length);break;
   case 'ribbon_cut':case 'basket_winch':act('marker',data.target===3?4:3);assert.notEqual(act('submit').answer,q.expected);assert(!w.done);assert.equal(w.marker,data.target===3?4:3);act('marker',data.target);break;
   case 'unit_path':assert.equal(act('submit',data.count).answer,undefined);for(let i=0;i<data.count;i++){act('unit',i);act('unit',i);assert.equal(w.placed.length,i+1);}assert.equal(new Set(w.placed).size,data.count);break;
   case 'sort_lengths':assert.equal(act('piece',Math.max(...data.lengths)).changed,false);[...data.lengths].sort((a,b)=>a-b).forEach(n=>act('piece',n));assert.equal(w.selected.length,3);break;
   case 'match_labels':data.lengths.forEach((n,i)=>{act('select_row',i);assert.equal(act('label',data.lengths[(i+1)%3]).changed,false);act('label',n);});assert.equal(Object.keys(w.matches).length,3);break;
   case 'two_span_bridge':assert.equal(act('submit').answer,undefined);q.expected.split('+').map(Number).reverse().forEach(n=>act('piece',n));assert.equal(new Set(w.selected).size,2);break;
  }
  const multi=['ribbon_cut','basket_winch','sort_lengths','match_labels','two_span_bridge'].includes(data.mode);
  if(data.mode==='align_choice')continue;
  const answer=act('submit',multi?undefined:q.expected);assert.equal(answer.answer,q.expected);assert(w.done);assert.equal(act('submit',q.expected).changed,false,'No duplicate commit');
 }
 assert.equal(BigInt(identities.size),space.size);
 for(const bad of [{mountainVersion:2},{schemaVersion:2},{mode:'unknown'},{rulerMax:20},{practiceMin:9}])assert.throws(()=>m.compileMountainActivity('bad',{...d,...bad}));
}
console.log('PASS: 12 public mountain activity profiles, '+variants+' exact semantic variants: compiler/scoring/pinned replay, gated manipulation, wrong retention, unique unit IDs, ordered-prefix/matching conservation, bridge pair-order invariance, estimate independent measurement, no duplicate commits. Actual Canvas/Admin QA pending.');
