// Source/model/renderer checks only. No browser, live API/DB or ENV reads.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const h=require('./check-counting-loop.cjs'),{root,load}=h;
const phase=load(root+'/packages/shared-types/src/phase3-games.ts');
const {compileContent,scoreContent}=load(root+'/packages/shared-types/src/content-runtime.ts');
const {exactPracticeSpace,taskIdentity}=load(root+'/packages/shared-types/src/practice-space.ts');
const {practiceBlueprint,practiceExpected}=load(root+'/packages/shared-types/src/practice.ts');
const {LessonSession}=load(root+'/apps/game/src/models/lessonSession.ts');
const mountain=load(root+'/packages/shared-types/src/mountain-games.ts'),profile=mountain.MOUNTAIN_PLANK_PROFILE;
const compile=d=>compileContent('mountain-test','measure_length',d),base=compile(phase.phase3Default(profile)).blueprint;
base.contentVersionId='immutable-test-v1';base.worldId='measurement_mountain';base.gradeLevel=1;
assert.equal(compile(base.gameplayData).questions.length,1);
assert.equal(compile(base.gameplayData).questions[0].expected,6);
const space=exactPracticeSpace(base),seen=new Set();
assert.equal(space.size,28n);assert(space.supported);
for(let rank=0n;rank<space.size;rank++)for(const seed of [0,1]){
 const descriptor={version:3,seed,rank:String(rank),levelId:base.levelId,contentVersionId:base.contentVersionId};
 const b=practiceBlueprint(base.levelId,descriptor,base),c=compile(b.gameplayData),q=c.questions[0];
 assert.equal(space.rank(b),rank);assert.equal(practiceExpected(descriptor,q.id,base),q.expected);
 assert.equal(q.expected,Math.max(...b.gameplayData.lengths));
 assert.equal(b.gameplayData.rowOrder,seed?'b_first':'a_first');
 assert(!/cm|xăng|[0-9]/.test(b.questionPromptVi));
 assert(scoreContent(c,{[q.id]:q.expected}));
 assert(!scoreContent(c,{[q.id]:Math.min(...b.gameplayData.lengths)}));
 if(!seed){const identity=JSON.stringify(taskIdentity(b));assert(!seen.has(identity));seen.add(identity);}
 assert.deepEqual(b,practiceBlueprint(base.levelId,descriptor,base),'Pinned replay is deterministic');
}
assert.equal(seen.size,28);
const poleBase=compile(phase.phase3Default(mountain.MOUNTAIN_POLE_PROFILE)).blueprint;
poleBase.contentVersionId='immutable-pole-test-v1';poleBase.worldId='measurement_mountain';poleBase.gradeLevel=1;
const poleSpace=exactPracticeSpace(poleBase),poleSeen=new Set();assert.equal(poleSpace.size,15n);assert(poleSpace.supported);
for(let rank=0n;rank<poleSpace.size;rank++)for(const seed of [0,1]){
 const desc={version:3,seed,rank:String(rank),levelId:poleBase.levelId,contentVersionId:poleBase.contentVersionId};
 const p=practiceBlueprint(poleBase.levelId,desc,poleBase),c=compile(p.gameplayData),q=c.questions[0];
 assert.equal(poleSpace.rank(p),rank);assert.equal(q.expected,Math.max(...p.gameplayData.heights));
 assert.equal(practiceExpected(desc,q.id,poleBase),q.expected);assert.equal(p.gameplayData.columnOrder,seed?'b_left':'a_left');
 assert(!/cm|xăng|[0-9]/.test(q.prompt));assert(scoreContent(c,{[q.id]:q.expected}));
 assert(!scoreContent(c,{[q.id]:Math.min(...p.gameplayData.heights)}));
 assert.deepEqual(p,practiceBlueprint(poleBase.levelId,desc,poleBase));
 if(!seed){const identity=JSON.stringify(taskIdentity(p));assert(!poleSeen.has(identity));poleSeen.add(identity);}
}
assert.equal(poleSeen.size,15);
for(const bad of [{axis:'horizontal'},{comparison:'longer'},{mountainVersion:2},{columnOrder:'random'},
 {heights:[4,4]},{heights:[4,5]},{heights:[1,7]},{heights:[4,9]},{heights:[4,7,8]},{heights:['4',7]},
 {heights:null},{practiceRange:{min:2,max:9,minGap:2}}])assert.throws(()=>compile({...poleBase.gameplayData,...bad}));
for(let i=0;i<100;i++)compile(phase.randomPhase3('measure_length',poleBase.gameplayData,(min,max)=>min+i%(max-min+1)));
for(const change of [
 {lengths:[3,3]},{lengths:[3,4]},{lengths:[1,6]},{lengths:[2,11]},{lengths:[3,6,8]},
 {lengths:[3.5,6]},{lengths:['3',6]},{lengths:null},{axis:'vertical'},{comparison:'shorter'},
 {mountainVersion:2},{mountainVersion:undefined},{rowOrder:'random'},{profile:'I2'},
 {practiceRange:{min:2,max:3,minGap:2}},{practiceRange:{min:10,max:2,minGap:2}},
 {practiceRange:{min:2,max:10,minGap:1}},{practiceRange:{min:2,max:8,minGap:3},lengths:[8,10]},
])assert.throws(()=>compile({...base.gameplayData,...change}));
for(const p of ['I1','I2','I3'])assert(phase.compilePhase3('legacy','measure_length',phase.phase3Default(p)).questions.length);
for(let i=0;i<100;i++)compile(phase.randomPhase3('measure_length',base.gameplayData,(min,max)=>min+i%(max-min+1)));
const session=new LessonSession(base.levelId,undefined,undefined,true,0,
 {...base,campaignConfig:{retry:{immediatelyRepeatWrongQuestion:true}}});
const wrong=session.current.options.find(v=>v!==session.current.expected),id=session.current.id;
session.answer(wrong);assert.equal(session.current.id,id,'Wrong answer retains the same planks');
const boss=phase.compilePhase3('boss','review_manifest',{...phase.phase3Default('B10'),
 questions:Array.from({length:10},()=>({profile,gameplayData:base.gameplayData,questionIndex:0}))});
assert.equal(boss.questions.length,10);assert(boss.questions.every(q=>q.expected===6&&q.data.familyMechanic==='measure_length'));

// Exercise the real board with deterministic Phaser objects; visual QA remains manual.
const manifest=JSON.parse(fs.readFileSync(root+'/apps/game/public/assets/shared/asset-manifest.json','utf8'));
const assets=Object.assign({},...Object.values(manifest.families).map(f=>f.assets));
const art=load(root+'/apps/game/src/ui/gameplayArt.ts'),ts=require('../apps/game/node_modules/typescript');
class Obj{
 constructor(scene,x=0,y=0,key,frame){Object.assign(this,{scene,x,y,key,frame,active:true,list:[],handlers:{},scaleX:1,scaleY:1});
  const dim=assets[key]?.dimensions?.split('x').map(Number)||[1,1],f=scene.textures.get(key).frames[frame];
  this.width=f?.width||dim[0];this.height=f?.height||dim[1];}
 get displayWidth(){return this.width*this.scaleX;}get displayHeight(){return this.height*this.scaleY;}
 get displayOriginX(){return this.width/2;}get displayOriginY(){return this.height/2;}
 setScale(x,y=x){this.scaleX=x;this.scaleY=y;return this;}setOrigin(){return this;}
 setPosition(x,y){this.x=x;this.y=y;return this;}setY(y){this.y=y;return this;}setAlpha(v){this.alpha=v;return this;}
 setSize(w,h){this.width=w;this.height=h;return this;}setInteractive(rect,callback){this.input={hitArea:rect,hitAreaCallback:callback};return this;}
 once(k,fn){this.handlers[k]=fn;return this;}on(k,fn){return this.once(k,fn);}
 add(objects){for(const o of Array.isArray(objects)?objects:[objects]){o.parent=this;this.list.push(o);}return this;}
 bringToTop(o){this.list=this.list.filter(v=>v!==o);this.list.push(o);return this;}
 destroy(){this.active=false;this.handlers.destroy?.();if(this.parent)this.parent.list=this.parent.list.filter(v=>v!==this);}
}
const phaserRoot=root+'/node_modules/.pnpm/phaser@4.2.1/node_modules/phaser/src/';
const Rect=require(phaserRoot+'geom/rectangle/Rectangle.js');
Rect.Contains=require(phaserRoot+'geom/rectangle/Contains.js');
// Use the pinned engine's actual origin-normalization/hit callback, not a stub that always hits.
const inputSource=fs.readFileSync(phaserRoot+'input/InputManager.js','utf8');
const hitFunction=inputSource.match(/pointWithinHitArea:\s*(function\s*\(gameObject, x, y\)[\s\S]*?)\r?\n    },/)[1];
const pointWithinHitArea=vm.runInNewContext('('+hitFunction+'\n})');
const mod={exports:{}};
const source=ts.transpileModule(fs.readFileSync(root+'/apps/game/src/ui/mountainPlankGame.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
vm.runInNewContext(source,{module:mod,exports:mod.exports,require:id=>id==='phaser'?{Geom:{Rectangle:Rect}}:id==='./gameplayArt'?art:{soundService:{playMaterial(){}}}});
const {MountainPlankBoard,MOUNTAIN_PLANK_ART}=mod.exports;
const poleMod={exports:{}};
const poleSource=ts.transpileModule(fs.readFileSync(root+'/apps/game/src/ui/mountainPoleGame.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
vm.runInNewContext(poleSource,{module:poleMod,exports:poleMod.exports,require:id=>id==='phaser'?{Geom:{Rectangle:Rect}}:id==='./gameplayArt'?art:{soundService:{playMaterial(){}}}});
const {MountainPoleBoard,MOUNTAIN_POLE_ART}=poleMod.exports;
for(const key of [...MOUNTAIN_PLANK_ART,...MOUNTAIN_POLE_ART]){
 const asset=assets[key];assert(asset,'Registered '+key);const bytes=fs.readFileSync(root+'/apps/game/public/'+asset.path);
 assert.equal(bytes.toString('hex',0,8),'89504e470d0a1a0a');
 const [w,hh]=asset.dimensions.split('x').map(Number);assert.equal(bytes.readUInt32BE(16),w);assert.equal(bytes.readUInt32BE(20),hh);
 for(const f of Object.values(asset.frames||{})){assert(f.x>=0&&f.y>=0&&f.width>0&&f.height>0);assert(f.x+f.width<=w&&f.y+f.height<=hh);}
}
function boardFixture(data,cssWidth=960,reduced=false){
 const frames=new Map(),motions=[],registered=[],answers=[],delays=[],handlers={};
 const scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:cssWidth}},events:{on(k,fn){handlers[k]=fn;},off(k,fn){if(handlers[k]===fn)delete handlers[k];}},textures:{get(key){
  if(!frames.has(key))frames.set(key,{frames:{},has(n){return n in this.frames;},add(n,s,x,y,width,height){this.frames[n]={x,y,width,height};}});
  return frames.get(key);
 }},tweens:{add(c){const t={config:c,stop(){t.stopped=true;}};motions.push(t);return t;}}};
 scene.add={image:(x,y,k,f)=>new Obj(scene,x,y,k,f),container:(x,y)=>new Obj(scene,x,y),
  tileSprite:(x,y,w,hh,k,f)=>{const o=new Obj(scene,x,y,k,f);o.width=w;o.height=hh;return o;},
  graphics:()=>{const o=new Obj(scene);for(const method of ['lineStyle','lineBetween','fillStyle','fillRect'])o[method]=()=>o;return o;}};
 const container=new Obj(scene),board=new (data.profile===mountain.MOUNTAIN_POLE_PROFILE?MountainPoleBoard:MountainPlankBoard)({scene,board:container,data,reduced,locked:()=>answers.length>0,
  answer:v=>answers.push(v),manipulated(){},register:c=>registered.push(c)});
 board.render();
 const sequence={delay(ms,fn){delays.push({ms,fn});}};
 return {board,container,registered,answers,motions,delays,sequence,handlers};
}
for(const cssWidth of [700,960,1920])for(const [a,b] of mountain.mountainPairs(base.gameplayData))for(const rowOrder of ['a_first','b_first']){
 const f=boardFixture({...base.gameplayData,lengths:[a,b],rowOrder},cssWidth),values=rowOrder==='a_first'?[a,b]:[b,a];
 f.registered.forEach((c,i)=>{
  const woodWidth=values[i]*72;
  for(const x of [1,woodWidth/2,woodWidth-1])for(const y of [-33,0,33]){
   assert(pointWithinHitArea(c,x,y),`Visible wood must hit: CSS${cssWidth}, length${values[i]}, (${x},${y})`);
   assert(pointWithinHitArea(c,x,y-4),'Press offset must keep the same visible point clickable');
  }
  assert(!pointWithinHitArea(c,woodWidth/2,c.height/2+1),'Below touch padding must miss');
  assert(!pointWithinHitArea(c,woodWidth/2,-c.height/2-1),'Above touch padding must miss');
  const other=f.registered[1-i];
  assert(!pointWithinHitArea(c,woodWidth/2,other.y-c.y),'Other row must not overlap');
  if(i===1){
   const legacy={displayOriginX:c.displayOriginX,displayOriginY:c.displayOriginY,input:{hitArea:new Rect(0,-c.height/2,c.width,c.height),hitAreaCallback:Rect.Contains}};
   assert(!pointWithinHitArea(legacy,woodWidth-1,33),'Regression reproduces the original missed right/bottom edge');
   assert(pointWithinHitArea(c,woodWidth-1,33));c.handlers.pointerdown({id:0});
   assert(pointWithinHitArea(c,woodWidth-1,29));c.handlers.pointerup({id:0});
   assert.deepEqual(f.answers,[values[i]],'Mouse click at the right/bottom wood edge submits');
  }
 });
}
for(const [a,b] of mountain.mountainPairs(base.gameplayData))for(const order of ['a_first','b_first']){
 const f=boardFixture({...base.gameplayData,lengths:[a,b],rowOrder:order}),index=order==='a_first'?1:0,c=f.registered[index];
 const x=c.x,y=c.y,scaleX=c.scaleX;
 c.handlers.pointerdown({id:1});assert.equal(c.x,x);assert.equal(c.scaleX,scaleX);
 c.handlers.pointerup({id:2});assert.equal(f.answers.length,0,'Other finger does not submit');
 c.handlers.pointerdown({id:1});c.handlers.pointerup({id:1});c.handlers.pointerup({id:1});
 assert.deepEqual(f.answers,[b],'One tap submits logical length, not row index');
 f.board.feedback(true,f.sequence);
 f.delays.sort((x,y)=>x.ms-y.ms).forEach(d=>d.fn());
 assert.equal(c.x,550-b*72/2);assert.equal(c.y,691,'Deadline commits cargo despite non-completing tweens');
 assert.equal(c.scaleX,1,'Cargo never shrinks');
 assert.equal(f.delays.at(-1).ms,1780,'Explanation and cargo hold precede completion');
}
const small=boardFixture(base.gameplayData,700),[top,bottom]=small.registered;
assert(bottom.y-top.y>(top.height+bottom.height)/2,'Phone hit areas do not overlap');
top.handlers.pointerdown({id:1});top.handlers.pointerout();top.handlers.pointerup({id:1});assert.equal(small.answers.length,0);
top.handlers.pointerdown({id:1});small.handlers.pause();top.handlers.pointerup({id:1});assert.equal(small.answers.length,0,'Pause cancels the old pointer');
top.handlers.pointerdown({id:1});small.board.fit();top.handlers.pointerup({id:1});assert.equal(small.answers.length,0,'Resize cancels the old pointer');
const wrongBoard=boardFixture(base.gameplayData);wrongBoard.registered[0].handlers.pointerdown({id:1});wrongBoard.registered[0].handlers.pointerup({id:1});
wrongBoard.board.feedback(false,wrongBoard.sequence);assert.equal(wrongBoard.motions.length,1);
assert(!('x' in wrongBoard.motions[0].config)&&!('scaleX' in wrongBoard.motions[0].config),'Wrong feedback preserves endpoints');
const reduced=boardFixture(base.gameplayData,960,true);reduced.registered[1].handlers.pointerdown({id:1});reduced.registered[1].handlers.pointerup({id:1});
reduced.board.feedback(true,reduced.sequence);reduced.delays.sort((x,y)=>x.ms-y.ms).forEach(d=>d.fn());assert.equal(reduced.motions.length,0);
assert.equal(reduced.registered[1].y,691);
const gone=boardFixture(base.gameplayData);gone.registered[1].handlers.pointerdown({id:1});gone.registered[1].handlers.pointerup({id:1});
gone.board.feedback(true,gone.sequence);gone.container.destroy();assert.doesNotThrow(()=>gone.delays.forEach(d=>d.fn()));
// Full vertical silhouette, fixed baseline and input through the pinned Phaser callback.
for(const css of [320,700,960,1920])for(const [a,b] of mountain.mountainPairs(poleBase.gameplayData))for(const order of ['a_left','b_left']){
 const f=boardFixture({...poleBase.gameplayData,heights:[a,b],columnOrder:order},css),values=order==='a_left'?[a,b]:[b,a];
 assert(f.registered[1].x-f.registered[0].x>(f.registered[0].width+f.registered[1].width)/2+4,'Column touch padding remains separate even on narrow phones');
 const initialFlag=f.container.list.find(o=>o.key==='mountain_flag');assert.equal(initialFlag.x,535,'Flag starts at the Alpaca hand');
 f.registered.forEach((c,i)=>{
  const height=values[i]*65,top=870-height-c.y,foot=950-c.y;
  assert.equal(c.y+(height+80)/2-80,870,'Both poles share one floor');
  assert.equal(c.list.find(o=>o.frame==='cap').y,top);
  assert.equal(c.list.find(o=>o.frame==='base').y+c.y,870);
  assert(c.width*css/1920*f.container.scaleX>=64);assert(c.height*css/1920*f.container.scaleY>=88);
  for(const x of [-23,0,23])for(const y of [top+1,(top+foot)/2,foot-1]){
   assert(pointWithinHitArea(c,x,y),'Cap/shaft/foot are clickable');assert(pointWithinHitArea(c,x-4,y),'Horizontal press keeps visible silhouette in hit area');
  }
  assert(!pointWithinHitArea(c,0,c.height/2+1));assert(!pointWithinHitArea(c,f.registered[1-i].x-c.x,0),'Other column does not overlap');
  const y=c.y;c.handlers.pointerdown({id:1});assert.equal(c.y,y);c.handlers.pointerout();c.handlers.pointerup({id:1});assert.equal(f.answers.length,0);
 });
 const c=f.registered[values.indexOf(b)],x=c.x,y=c.y;
 c.handlers.pointerdown({id:1});f.handlers.pause();c.handlers.pointerup({id:1});assert.equal(f.answers.length,0);
 c.handlers.pointerdown({id:1});f.board.fit();c.handlers.pointerup({id:1});assert.equal(f.answers.length,0);
 c.handlers.pointerdown({id:1});c.handlers.pointerup({id:2});assert.equal(f.answers.length,0);
 c.handlers.pointerdown({id:1});c.handlers.pointerup({id:1});c.handlers.pointerup({id:1});assert.deepEqual(f.answers,[b]);
 f.board.feedback(true,f.sequence);assert.equal(initialFlag.x,535,'Correct explanation precedes flag flight');
 f.delays.sort((a,b)=>a.ms-b.ms).forEach(d=>d.fn());
 assert.equal(initialFlag.x,x-15);assert.equal(initialFlag.y,870-b*65+35);
 assert.equal(c.x,x);assert.equal(c.y,y);assert.equal(c.scaleY,1,'Reward does not alter measurement');assert.equal(f.delays.at(-1).ms,1460);f.container.scene.game.canvas.clientWidth=320;f.board.fit();assert.equal(initialFlag.x,c.x-15,'Committed flag stays attached after resize');
}
const pw=boardFixture(poleBase.gameplayData);pw.registered[0].handlers.pointerdown({id:1});pw.registered[0].handlers.pointerup({id:1});pw.board.feedback(false,pw.sequence);
assert.equal(pw.motions.length,1);const wrongX=pw.registered[0].x;pw.registered[0].x+=4;pw.delays.forEach(d=>d.fn());assert.equal(pw.registered[0].x,wrongX,'Wrong deadline restores position without tween completion');assert(!('y' in pw.motions[0].config));assert(!('scaleY' in pw.motions[0].config));assert.equal(pw.container.list.find(o=>o.key==='mountain_flag').x,535);
const pr=boardFixture(poleBase.gameplayData,960,true);pr.registered[1].handlers.pointerdown({id:1});pr.registered[1].handlers.pointerup({id:1});pr.board.feedback(true,pr.sequence);pr.delays.forEach(d=>d.fn());assert.equal(pr.motions.length,0);
const resized=boardFixture(poleBase.gameplayData,1920);resized.container.scene.game.canvas.clientWidth=700;resized.board.fit();assert(resized.registered.every(c=>c.width*700/1920>=64),'Resize recalculates physical touch width');
const switched=boardFixture(poleBase.gameplayData);switched.registered[1].handlers.pointerdown({id:1});switched.registered[1].handlers.pointerup({id:1});switched.board.feedback(true,switched.sequence);switched.delays.find(d=>d.ms===700).fn();switched.board.applyReducedMotion();assert(switched.motions.every(t=>t.stopped));assert.equal(switched.container.list.find(o=>o.key==='mountain_flag').x,185);
const pg=boardFixture(poleBase.gameplayData);pg.registered[1].handlers.pointerdown({id:1});pg.registered[1].handlers.pointerup({id:1});pg.board.feedback(true,pg.sequence);pg.container.destroy();assert.doesNotThrow(()=>pg.delays.forEach(d=>d.fn()));
const poleBoss=phase.compilePhase3('pole-boss','review_manifest',{...phase.phase3Default('B10'),questions:Array.from({length:10},()=>({profile:mountain.MOUNTAIN_POLE_PROFILE,gameplayData:poleBase.gameplayData,questionIndex:0}))});assert(poleBoss.questions.every(q=>q.expected===7&&q.data.profile===mountain.MOUNTAIN_POLE_PROFILE));
console.log('PASS: DL01 28 pairs/56 layouts and DL02 15 pairs/30 layouts: compiler, scoring, pinned replay, legacy and boss parity; PNG/frame registration; real Phaser hit normalization at cap/shaft/base in 4 CSS widths, baseline/endpoint invariance, pointer cancellation/ownership/double taps, wrong retention, finite reward deadline, reduced motion/shutdown. Canvas/Admin/gallery actual QA pending.');
