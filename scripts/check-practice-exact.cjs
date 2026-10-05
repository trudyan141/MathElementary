// Exact semantic-domain tests. Public catalog fixtures, no browser, secret or database writes.
const assert=require('node:assert/strict'),fs=require('node:fs');
const h=require('./check-counting-loop.cjs'),root=h.root;
const {exactPracticeSpace,combinations,orderedDistinct,taskIdentity}=h.load(root+'/packages/shared-types/src/practice-space.ts');
const {practiceSignature,selectFreshPractice,selectFreshPracticeSteps}=h.load(root+'/packages/shared-types/src/practice-variety.ts');
const {practiceBlueprint,practiceExpected,isPractice}=h.load(root+'/packages/shared-types/src/practice.ts');
const {compileContent}=h.load(root+'/packages/shared-types/src/content-runtime.ts');
const {phase3Default,PHASE3_PROFILES}=h.load(root+'/packages/shared-types/src/phase3-games.ts');
const {validAttempt,validCompletion}=h.load(root+'/apps/web/src/lib/learning-validation.ts');
const catalogs=process.argv.slice(2).map(file=>JSON.parse(fs.readFileSync(file)).levels);
const levels=catalogs.length?catalogs.flat():require('../docs/seed-levels-phase1.json').levels;
let total=0;
function verify(b,rank){
 const space=exactPracticeSpace(b),p={version:3,seed:17,rank:rank.toString(),levelId:b.levelId,...(b.contentVersionId?{contentVersionId:b.contentVersionId}:{})},v=practiceBlueprint(b.levelId,p,b);
 assert.equal(space.rank(v),rank,'Rank/unrank '+b.levelId+' '+rank);assert.deepEqual(v,practiceBlueprint(b.levelId,p,b));
 const c=compileContent(b.levelId,v.mechanicType,v.gameplayData,v.questionPromptVi,v.nameVi);
 const events=c.questions.map((q,i)=>({childId:'exact-child',contentVersionId:b.contentVersionId,eventId:'exact:'+i,runId:'exact',levelId:b.levelId,questionId:q.id,skillId:b.targetSkillId,cognitiveLevel:b.cognitiveLevel,answer:q.expected,isCorrect:true,attemptNumber:1,timeSpentMs:10,timestamp:i+1,hintsUsed:0,interactionType:b.mechanicType,practice:p}));
 for(const e of events){assert.equal(practiceExpected(p,e.questionId,b),e.answer,'Client/server answer parity');assert(validAttempt(e,'exact-child',b),'Server accepts '+b.levelId+' '+rank+' '+e.questionId);}
 assert(validCompletion(events,b.levelId,'exact',b,true),'Server recognizes full version3 campaign variant');
 assert(!validCompletion(events,b.levelId,'exact',b,false),'Practice-only cannot prove campaign completion');
 if(events.length>1)assert(!validCompletion(events.map((e,i)=>i?e:{...e,practice:{...p,rank:((rank+1n)%space.size).toString()}}),b.levelId,'exact',b,true)||space.size===1n,'Mixed ranks cannot be combined');
 assert(!validAttempt({...events[0],practice:{...p,rank:space.size.toString()}},'exact-child',b),'Out-of-range rank is rejected');
 return v;
}
for(const b of levels){
 const space=exactPracticeSpace(b),seen=new Set();assert(space.supported,b.levelId+' has an exact domain');
 const limit=b.isBoss||b.levelId==='nf_010'?0n:space.size;
 for(let rank=0n;rank<limit;rank++){
  const v=space.at(rank,83),signature=practiceSignature(v);assert(!seen.has(signature),'Unique semantic task '+b.levelId+' '+rank);seen.add(signature);assert.equal(space.rank(v),rank);total++;
 }
 for(const rank of new Set([0n,space.size/2n,space.size-1n]))verify(b,rank);
 console.log('EXACT',b.levelId,b.contentVersionId||'source','count='+space.size.toString(),'fullyChecked='+limit);
}
const harbor=compileContent('harbor-exact','bus_trip',phase3Default('M4')).blueprint;
const harborDomain=exactPracticeSpace(harbor);assert.equal(harborDomain.size,506n);
for(const rank of [0n,253n,505n]){const v=verify(harbor,rank);assert.equal(v.gameplayData.transport,'boat');}
assert.notEqual(harborDomain.id,exactPracticeSpace(compileContent('harbor-exact','bus_trip',{...phase3Default('M3'),maxPassengers:10,stops:[{off:2,on:1}]}).blueprint).id);
// Compiler-legal boundaries outside the old PRNG operand/passenger/day windows are included.
const arithmetic=compileContent('full-arithmetic','task_variant',{...phase3Default('A02'),adventureVersion:2,activity:'harvest',a:1,b:1,op1:'+',mode:'jump_add',resultMin:0,resultMax:20}).blueprint;
assert.equal(exactPracticeSpace(arithmetic).size,231n);assert.notEqual(exactPracticeSpace(arithmetic).rank(compileContent('full-arithmetic','task_variant',{...arithmetic.gameplayData,a:20,b:0}).blueprint),undefined);
// River's introductory limit bounds operands, not only the remainder.
const riverRaw={...phase3Default('S02'),a:7,b:3,operandMax:10,resultMin:0,resultMax:10};
const river=compileContent('river-intro','task_variant',riverRaw).blueprint,riverSpace=exactPracticeSpace(river);
assert.equal(riverSpace.size,66n);
for(let rank=0n;rank<riverSpace.size;rank++){
 const variant=verify(river,rank),d=variant.gameplayData;
 assert(d.a<=10&&d.b<=d.a&&d.b<=10);assert.equal(d.operandMax,10);
}
assert.throws(()=>compileContent('river-intro','task_variant',{...riverRaw,a:11,b:3}));
for(const operandMax of [0,21,1.5,'10'])assert.throws(()=>compileContent('river-intro','task_variant',{...riverRaw,operandMax}));
const legacyRiver=compileContent('river-legacy','task_variant',{...phase3Default('S02'),a:20,b:20}).blueprint;
assert.equal(exactPracticeSpace(legacyRiver).size,231n,'Unconfigured historical S02 retains its domain');
const delivery=compileContent('full-delivery','task_variant',{...arithmetic.gameplayData,activity:'delivery',orders:[{a:1,b:1},{a:1,b:2}]}).blueprint;assert.equal(exactPracticeSpace(delivery).size,50050n);
const twoOps=compileContent('full-two','task_variant',{...arithmetic.gameplayData,profile:'A06',mode:'two_ops',activity:'cart',c:1,op2:'+'}).blueprint;assert.equal(exactPracticeSpace(twoOps).size,1771n);
for(const mode of ['boarding','exit','route']){const bus=compileContent('full-bus','bus_trip',{...phase3Default(mode==='boarding'?'M1':mode==='exit'?'M2':'M3'),mode,maxPassengers:5,initial:0,stops:[{off:0,on:0}]}).blueprint;assert.equal(exactPracticeSpace(bus).size,mode==='route'?91n:21n);let valid=0;for(let initial=0;initial<=5;initial++)for(let off=0;off<=initial;off++)for(let on=0;on<=5;on++){let c;try{c=compileContent('full-bus','bus_trip',{...bus.gameplayData,initial,stops:[{off,on}]});}catch{continue;}valid++;assert.notEqual(exactPracticeSpace(bus).rank(c.blueprint),undefined);}assert.equal(valid,Number(exactPracticeSpace(bus).size));}
// Every Admin profile supports the same rank rebuild contract, including a huge product boss.
for(const p of PHASE3_PROFILES){const b=compileContent('profile_'+p[0],p[2],phase3Default(p[0])).blueprint,s=exactPracticeSpace(b);assert(s.supported,p[0]);for(const rank of new Set([0n,s.size/2n,s.size-1n]))verify(b,rank);}
const big=compileContent('huge','select_extreme',{target:'max',presentation:'numbers',tiePolicy:'unique',range:{min:0,max:99},options:Array.from({length:6},(_,i)=>({optionId:'option_'+i,value:i}))}).blueprint;
const bs=exactPracticeSpace(big);assert.equal(bs.size,1192052400n);for(const rank of [0n,2048n,BigInt(Number.MAX_SAFE_INTEGER)%bs.size,bs.size-1n])verify(big,rank);
let history={used:[],cycle:0};const first=selectFreshPractice(big,history,42);history=first.history;
for(let i=0;i<2500;i++){const next=selectFreshPractice(big,history,42);assert.equal(next.history.cycle,0,'Never opens a new cycle at 2048');assert.notEqual(next.history.last,history.last);history=next.history;}
assert(JSON.stringify(history).length<8000,'Billion-task bag stores a compact visited permutation, not all signatures');
const count=compileContent('finite','tap_count',{objectType:'apple',targetCount:3,minCount:1,maxCount:5}).blueprint,s=exactPracticeSpace(count);
history={used:[],cycle:0};let seen=new Set([practiceSignature(count)]),last=practiceSignature(count);
for(let i=0;i<4;i++){const next=selectFreshPractice(count,history,i);assert(!seen.has(next.history.last));seen.add(next.history.last);history=JSON.parse(JSON.stringify(next.history));last=history.last;}
assert.equal(seen.size,Number(s.size));const restarted=selectFreshPractice(count,history,15);assert.equal(restarted.history.cycle,1);assert.notEqual(restarted.history.last,last);
// The complete 9,900-task bag is exhausted before a new cycle, not just sampled.
const picture=levels.find(b=>b.mechanicType==='match_picture_sum');if(picture){const ps=exactPracticeSpace(picture),authored=ps.rank(picture);let bag={used:[],cycle:0},unique=new Set([practiceSignature(picture)]);for(let i=0n;i<ps.size-(authored===undefined?0n:1n);i++){const next=selectFreshPractice(picture,bag,123);assert(!unique.has(next.history.last));unique.add(next.history.last);bag=next.history;}const next=selectFreshPractice(picture,bag,123);assert.equal(next.history.cycle,1);assert.notEqual(next.history.last,bag.last);assert(JSON.stringify(bag).length<8000);}
// Revisions with a fully covered subdomain yield cooperatively instead of blocking Canvas.
const smaller=compileContent('huge','select_extreme',{...big.gameplayData,range:{min:0,max:98}}).blueprint;
const covered={used:[],last:practiceSignature(big),cycle:0,format:3,segments:[{base:big,offset:'0',step:'1',cursor:(bs.size-1n).toString()}]};
const cooperative=selectFreshPracticeSteps(smaller,covered,0);assert.equal(cooperative.next().done,false,'Covered history search returns control after 128 candidates');cooperative.return();
const exhausted=selectFreshPractice(smaller,{...covered,segments:[{...covered.segments[0],cursor:bs.size.toString()}]},0);assert.equal(exhausted.history.cycle,1,'Fully covered billion-task subset restarts immediately after proving exhaustion');assert.notEqual(exhausted.history.last,covered.last);
// A composed boss counts only the selected child question, not its unseen later stops.
const bossRaw=phase3Default('B10');bossRaw.questions[0]={profile:'M3',gameplayData:{...phase3Default('M3'),stops:Array.from({length:5},()=>({off:0,on:1}))},questionIndex:2};
const composed=compileContent('projected-boss','review_manifest',bossRaw).blueprint,composedSpace=exactPracticeSpace(composed);for(const rank of [0n,composedSpace.size/2n,composedSpace.size-1n])verify(composed,rank);
// Every task remains in a new bag (the previous task is moved away from the first position).
history=restarted.history;seen=new Set([history.last]);for(let i=1;i<5;i++){const next=selectFreshPractice(count,history,i+15);assert(!seen.has(next.history.last));seen.add(next.history.last);history=next.history;}assert.equal(seen.size,5);
// Wider/narrower immutable revisions carry actual mathematical history, not reset it.
const narrow=compileContent('finite','tap_count',{objectType:'apple',targetCount:1,minCount:1,maxCount:3}).blueprint;
let old={used:[],cycle:0};const chosen=selectFreshPractice(count,old,0);old=chosen.history;const newer=selectFreshPractice({...narrow,contentVersionId:'new'},JSON.parse(JSON.stringify(old)),4);assert.notEqual(newer.history.last,chosen.history.last);
const fixed=compileContent('single','tap_count',{objectType:'apple',targetCount:2,minCount:2,maxCount:2}).blueprint;assert.equal(exactPracticeSpace(fixed).size,1n);assert(selectFreshPractice(fixed,{used:[],cycle:0},1).single);
assert(!isPractice({version:3,seed:1,levelId:'single'},'single'));assert(!isPractice({version:3,seed:1,levelId:'single',rank:'01'},'single'));assert(!isPractice({version:4,seed:1,levelId:'single',rank:'0'},'single'));
const unknown={...fixed,mechanicType:'future-mechanic'};assert.equal(JSON.stringify(practiceBlueprint('single',{version:3,seed:1,levelId:'single',rank:'0'},unknown)),JSON.stringify(unknown));
// Independent exhaustive combinatoric oracles, including ordered assignments and boundary cases.
for(let n=1;n<=9;n++)for(let k=1;k<=n;k++){
 const cs=combinations(0,n-1,k),ps=orderedDistinct(0,n-1,k);let seen=new Set();for(let rank=0n;rank<cs.size;rank++){const v=cs.at(rank);assert.equal(cs.rank(v),rank);seen.add(JSON.stringify(v));}assert.equal(BigInt(seen.size),cs.size);
 if(ps.size<=10000n){seen=new Set();for(let rank=0n;rank<ps.size;rank++){const v=ps.at(rank);assert.equal(ps.rank(v),rank);seen.add(JSON.stringify(v));}assert.equal(BigInt(seen.size),ps.size);}
}
console.log('PASS:',total,'complete published normal tasks; all profiles; exact rank/semantic uniqueness; v3 solver/API parity and tamper/mixed-rank rejection; 1,192,052,400-task lazy domain; >2048 continuity; compact history/reload/revision/cycles/single/future; exhaustive combinatoric oracle.');

const riverGift=compileContent('river-gift-exact','drag_drop',{deliveryContext:'river_gift',initialCount:8,removeCount:3}).blueprint;
const giftSpace=exactPracticeSpace(riverGift);assert.equal(giftSpace.size,55n);
for(let rank=0n;rank<giftSpace.size;rank++){verify(riverGift,rank);const v=giftSpace.at(rank);assert(v.gameplayData.removeCount>=1&&v.gameplayData.removeCount<=v.gameplayData.initialCount);assert.equal(compileContent(v.levelId,v.mechanicType,v.gameplayData).questions.length,2);}
assert.equal(exactPracticeSpace(compileContent('legacy-gift','drag_drop',{initialCount:8,removeCount:3}).blueprint).size,66n);
console.log('PASS: all 55 river gift ranks rebuild and grade both questions; legacy domain retains 66.');
const simpleGift=compileContent('simple-gift-exact','drag_drop',{deliveryContext:'river_gift',deliveryVersion:2,initialCount:8,removeCount:3}).blueprint;
const simpleSpace=exactPracticeSpace(simpleGift);assert.equal(simpleSpace.size,55n);assert.notEqual(simpleSpace.id,giftSpace.id);
for(let rank=0n;rank<55n;rank++){verify(simpleGift,rank);assert.equal(compileContent(simpleGift.levelId,'drag_drop',simpleSpace.at(rank).gameplayData).questions.length,1);}
console.log('PASS: 55 single-question gift ranks and grading; two-question revision semantics preserved.');

const riverTake=compileContent('river-take-exact','task_variant',{...phase3Default('S03'),illustrationContext:'river_take',activity:'missing',answerSlot:'b',op1:'-',operandMax:10,a:7,b:3}).blueprint;
assert.equal(exactPracticeSpace(riverTake).size,55n);for(let rank=0n;rank<55n;rank++)verify(riverTake,rank);
console.log('PASS: 55 river observation ranks and missing-b API grading.');

const riverStory=compileContent('river-story-exact','task_variant',{...phase3Default('S04'),illustrationContext:'river_story',activity:'recipe',op1:'-',operandMax:10,tokenAsset:'life_square_cookie',a:6,b:2}).blueprint;
assert.equal(exactPracticeSpace(riverStory).size,55n);for(let rank=0n;rank<55n;rank++)verify(riverStory,rank);
console.log('PASS: 55 river-story ranks, unique full-equation options and API grading.');

const heldStory=compileContent('held-story-exact','task_variant',{...riverStory.gameplayData,storyVersion:2}).blueprint;
assert.notEqual(exactPracticeSpace(heldStory).id,exactPracticeSpace(riverStory).id);assert.equal(exactPracticeSpace(heldStory).size,55n);for(let rank=0n;rank<55n;rank++)verify(heldStory,rank);
console.log('PASS: held-basket v2 55 ranks/API grading and distinct historical fingerprint.');

const pairedStory=compileContent('paired-story-exact','task_variant',{...heldStory.gameplayData,storyVersion:3}).blueprint;
assert.notEqual(exactPracticeSpace(pairedStory).id,exactPracticeSpace(heldStory).id);assert.equal(exactPracticeSpace(pairedStory).size,55n);for(let rank=0n;rank<55n;rank++)verify(pairedStory,rank);
console.log('PASS: paired-basket v3 55 ranks/API grading and distinct historical fingerprint.');

const smallStory=compileContent('small-story','task_variant',{...pairedStory.gameplayData,storyVersion:4}).blueprint;
assert.notEqual(exactPracticeSpace(smallStory).id,exactPracticeSpace(pairedStory).id);for(let rank=0n;rank<55n;rank++)verify(smallStory,rank);
const tray20=compileContent('tray20','task_variant',{...phase3Default('R08'),maxQuantity:20,a:14,b:3}).blueprint,traySpace=exactPracticeSpace(tray20);
let trayOracle=0;for(let a=1;a<=20;a++)for(let b=0;b<=a;b++)if(a<=10||a%10>=b%10)trayOracle++;
assert.equal(Number(traySpace.size),trayOracle);for(let rank=0n;rank<traySpace.size;rank++){const v=verify(tray20,rank),{a,b}=v.gameplayData;assert(a<=10||a%10>=b%10);}
assert.throws(()=>compileContent('tray20','task_variant',{...tray20.gameplayData,a:14,b:6}));
assert.notEqual(traySpace.id,exactPracticeSpace(compileContent('tray20','task_variant',phase3Default('R08')).blueprint).id);
console.log('PASS: small NPC v4 historical fingerprint and full non-borrow 20 domain/API grading.');
