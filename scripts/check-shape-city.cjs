// Pure content/model regression; no browser, network, ENV or database access.
const assert=require('node:assert/strict'),h=require('./check-counting-loop.cjs'),{root,load}=h;
const city=load(root+'/packages/shared-types/src/shape-city-games.ts');
const {compileContent}=load(root+'/packages/shared-types/src/content-runtime.ts');
const {exactPracticeSpace,taskIdentity}=load(root+'/packages/shared-types/src/practice-space.ts');
const {newCityWork,placeCityPiece,placeCityParcel}=load(root+'/apps/game/src/models/shapeCityRound.ts');
const {shapeCityDraftSet}=load(root+'/apps/web/src/lib/shape-city-draft-set.ts');
const proposals=shapeCityDraftSet();assert.equal(proposals.length,19);assert.equal(proposals.filter(p=>p.isBoss).length,1);
assert.equal(new Set(proposals.map(p=>p.stationCode)).size,19);
let eligible=0,variants=0;
for(const p of proposals){assert.equal(p.publishImmediately,false);assert.equal(p.regionId,'shape_city');assert.equal(p.gradeLevel,1);const c=compileContent(p.stationCode,p.mechanicType,p.gameplayData);if(!p.isBoss&&c.questions.length===1)eligible++;
 if(p.gameplayData.cityVersion===1){const b=c.blueprint,space=exactPracticeSpace(b),seen=new Set();assert(space.supported);assert.notEqual(space.rank(b),undefined,'Authored task belongs to its replay domain: '+p.stationCode);
 for(let rank=0n;rank<space.size;rank++){const variant=space.at(rank,12345);assert.equal(space.rank(variant),rank,'Rank/unrank '+p.stationCode);const signature=JSON.stringify(taskIdentity(variant));assert(!seen.has(signature),'No duplicate semantic variants');seen.add(signature);const answer=compileContent(b.levelId,variant.mechanicType,variant.gameplayData).questions[0];assert(answer.options.includes(answer.expected));variants++;}
 const same={...b,gameplayData:{...b.gameplayData,layoutSeed:987,authoringSet:'different',stationCode:'other'}};assert.equal(JSON.stringify(taskIdentity(b)),JSON.stringify(taskIdentity(same)),'Cosmetic/authoring metadata is not a new mathematical task');
 }
}
assert(eligible>=10,'Draft boss has ten distinct complete atomic source games');
let d=city.cityDefault('SC05'),w=newCityWork();assert(!placeCityPiece(d,w,'beam','beam'),'Cannot float a beam before its supports');assert(placeCityPiece(d,w,'top','base_l'),'Same-shaped physical pieces can fit equivalent slots');assert(!placeCityPiece(d,w,'top','base_r'),'Consumed piece cannot fill another slot');assert(!placeCityPiece(d,w,'beam','beam'),'One support is insufficient');assert(placeCityPiece(d,w,'base_l','base_r'));assert(placeCityPiece(d,w,'beam','beam'));assert(placeCityPiece(d,w,'base_r','top'));assert.equal(w.placed.size,4);assert.equal(w.consumed.size,4);
d=city.cityDefault('CPost');w=newCityWork();w.selected=0;assert(!placeCityParcel(d,w,0,'square'));assert.equal(w.selected,0);assert(placeCityParcel(d,w,0,'circle'));assert(!placeCityParcel(d,w,0,'circle'));assert(!placeCityParcel(d,w,99,'circle'));assert.equal(w.placed.size,1);
for(const bad of [ {...city.cityDefault('SC01'),wrongShape:'rectangle'}, {...city.cityDefault('SC03'),order:{cube:5,cuboid:1}}, {...city.cityDefault('SC04'),relation:'above'}, {...city.cityDefault('CGift'),objects:['city_cube_gift','city_dice']}, {...city.cityDefault('SC05'),slots:[{id:'a',shape:'cube',x:0,y:0,height:100,supports:['b']},{id:'b',shape:'cube',x:0,y:100,height:100},{id:'c',shape:'cuboid',x:0,y:-100,height:100}]}])assert.throws(()=>city.compileCity('invalid',bad));
const categories=load(root+'/packages/shared-types/src/count-category.ts');assert.throws(()=>categories.validateCategories({...categories.defaultSolidCategories(),groups:categories.defaultSolidCategories().groups.map(g=>({...g,range:{min:0,max:5}}))}));
const geometry=load(root+'/packages/shared-types/src/composite-shapes.ts');for(const rotation of [0,90,180,270]){const base={...geometry.defaultComposite(),family:'city-house',rotation};const shapes=geometry.compositePolygons(geometry.compositeDiagram(base));assert.equal(shapes.filter(p=>p.shape==='triangle').length,1);assert.equal(shapes.filter(p=>p.shape==='square').length,1);assert.equal(shapes.filter(p=>p.shape==='rectangle').length,1);}
const life=load(root+'/packages/shared-types/src/count-life-shapes.ts');assert.throws(()=>life.validateLife({...life.defaultLife(),shopVersion:1,practiceRange:{min:4,max:9}}));
console.log(`PASS: 19 Admin draft proposals, ${eligible} atomic boss sources, ${variants} replay variants with rank/scoring parity, physical piece conservation/support order, parcel retry, class/geometry/size guards.`);
