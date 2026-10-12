// Deterministic source/Phaser hit-test verification; never opens a browser.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {root,load}=require('./check-counting-loop.cjs'),ts=require('../apps/game/node_modules/typescript');
const {MOUNTAIN_ACTIVITY_PROFILES,mountainActivityDefault,mountainActivityVariants,mountainActivityTask}=load(root+'/packages/shared-types/src/mountain-activities.ts');
const {newMountainWork,mountainAct}=load(root+'/apps/game/src/models/mountainActivity.ts');
const assets={};
Object.assign(assets,...Object.values(JSON.parse(fs.readFileSync(root+'/apps/game/public/assets/shared/asset-manifest.json')).families).map(f=>f.assets));
const phaserRoot=root+'/node_modules/.pnpm/phaser@4.2.1/node_modules/phaser/src/';
const Rect=require(phaserRoot+'geom/rectangle/Rectangle.js');Rect.Contains=require(phaserRoot+'geom/rectangle/Contains.js');
const hitSource=fs.readFileSync(phaserRoot+'input/InputManager.js','utf8');
const hit=vm.runInNewContext('('+hitSource.match(/pointWithinHitArea:\s*(function\s*\(gameObject, x, y\)[\s\S]*?)\r?\n    },/)[1]+'\n})');
class Obj{
 constructor(scene,x=0,y=0,key,frame){assert(Number.isFinite(x)&&Number.isFinite(y),'Finite render coordinates '+key);Object.assign(this,{scene,x,y,key,active:true,scaleX:1,scaleY:1,list:[],handlers:{},visible:true});const dim=assets[key]?.dimensions.split('x').map(Number)||[1,1];this.width=dim[0];this.height=dim[1];if(frame)this.setFrame(frame);}
 get displayOriginX(){return this.width/2;}get displayOriginY(){return this.height/2;}get displayWidth(){return this.width*this.scaleX;}
 setScale(x,y=x){this.scaleX=x;this.scaleY=y;return this;}setDisplaySize(w,h){return this.setScale(w/this.width,h/this.height);}setOrigin(){return this;}
 setSize(w,h){this.width=w;this.height=h;return this;}setData(k,v){this[k]=v;return this;}setAngle(a){this.angle=a;return this;}setInteractive(r,fn){this.input={hitArea:fn?r:new Rect(0,0,this.width,this.height),hitAreaCallback:fn||Rect.Contains};return this;}
 setPosition(x,y){this.x=x;this.y=y;return this;}setX(x){this.x=x;return this;}setY(y){this.y=y;return this;}setRotation(){return this;}setAlpha(a){this.alpha=a;return this;}setVisible(v){this.visible=v;return this;}
 setFrame(n){const f=this.scene.textures.get(this.key).frames[n];assert(f,'Loaded frame '+this.key+':'+n);this.frame={name:n};this.width=f.width;this.height=f.height;return this;}
 add(items){for(const o of Array.isArray(items)?items:[items]){o.parent=this;this.list.push(o);}return this;}
 bringToTop(o){this.list=this.list.filter(v=>v!==o);this.list.push(o);return this;}
 off(k){delete this.handlers[k];return this;}on(k,fn){this.handlers[k]=fn;return this;}once(k,fn){return this.on(k,fn);}
 getWorldTransformMatrix(){return {applyInverse:(x,y)=>({x:x/this.scaleX,y:(y-this.y)/this.scaleY})};}
 destroy(){this.active=false;this.handlers.destroy?.();if(this.parent)this.parent.list=this.parent.list.filter(v=>v!==this);}
}
const bellModule={exports:{}};vm.runInNewContext(ts.transpileModule(fs.readFileSync(root+'/apps/game/src/ui/completionControl.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{module:bellModule,exports:bellModule.exports,require:id=>id==='./gameplayArt'?load(root+'/apps/game/src/ui/gameplayArt.ts'):id==='../services/preferences'?{prefersReducedMotion:()=>false}:{soundService:{playDeliveryBell:()=>({stop(){},pause(){},resume(){}})}}});
const mod={exports:{}};vm.runInNewContext(ts.transpileModule(fs.readFileSync(root+'/apps/game/src/ui/mountainActivityGame.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,{module:mod,exports:mod.exports,require:id=>id==='./completionControl'?bellModule.exports:id==='phaser'?{Geom:{Rectangle:Rect}}:id==='./gameplayArt'?load(root+'/apps/game/src/ui/gameplayArt.ts'):id==='../models/mountainActivity'?load(root+'/apps/game/src/models/mountainActivity.ts'):{soundService:{playMaterial(){}}}});
const {MountainActivityBoard,mountainActivityArt}=mod.exports;
function fixture(d,css=960,w=newMountainWork(d)){
 const frames=new Map(),registered=[],answers=[],delays=[],handlers={},motions=[];let now=0;
 const schedule=(ms,fn)=>delays.push({ms:now+ms,fn});
 const advance=ms=>{while(true){delays.sort((a,b)=>a.ms-b.ms);if(!delays.length||delays[0].ms>ms)break;const next=delays.shift();now=next.ms;next.fn();}now=ms;};
 const allowed=new Set(mountainActivityArt(d));
 const scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:css}},events:{once(k,fn){handlers[k]=fn;},on(k,fn){handlers[k]=fn;},off(k){delete handlers[k];}},input:{setDraggable(){}},textures:{get(key){assert(allowed.has(key),'Texture not preloaded '+key);if(!frames.has(key))frames.set(key,{frames:{},has(n){return n in this.frames;},add(n,s,x,y,width,height){this.frames[n]={x,y,width,height};}});return frames.get(key);}},time:{delayedCall(ms,fn){schedule(ms,fn);return {remove(){}};}},tweens:{add(c){const t={config:c,remove(){t.stopped=true;},stop(){t.stopped=true;}};motions.push(t);return t;}}};
 scene.add={image:(x,y,k,f)=>new Obj(scene,x,y,k,f),container:(x,y)=>new Obj(scene,x,y),tileSprite:(x,y,width,height,k,f)=>new Obj(scene,x,y,k,f).setSize(width,height),graphics:()=>Object.assign(new Obj(scene),{lineStyle(){return this;},lineBetween(x1,y1,x2,y2){(this.lines ||= []).push({x1,y1,x2,y2});return this;},strokeCircle(){return this;},fillStyle(){return this;},fillCircle(){return this;}}),text:(x,y,text,style)=>Object.assign(new Obj(scene,x,y),{text,style})};
 const container=new Obj(scene),board=new MountainActivityBoard({scene,board:container,data:d,work:w,choices:mountainActivityTask(d).options,reduced:false,locked:()=>answers.length>0,answer:a=>answers.push(a),register:c=>registered.push(c),manipulated(){},redraw(){}});board.render();
 return {board,container,scene,registered,answers,delays,handlers,motions,w,advance,sequence:{delay(ms,fn){schedule(ms,fn);}}};
}
let rendered=0;
for(const [profile] of MOUNTAIN_ACTIVITY_PROFILES){const base=mountainActivityDefault(profile);for(const key of mountainActivityArt(base)){assert(assets[key],'Registered '+key);assert(fs.existsSync(root+'/apps/game/public/'+assets[key].path));}
 for(const variant of mountainActivityVariants(base))for(const css of [700,960,1920]){
  const d={...base,...variant},f=fixture(d,css),ratio=css/1920*f.container.scaleX;
  for(const c of f.registered){assert(c.width*ratio>=64-.01&&c.height*ratio>=88-.01,'CSS touch floor '+profile);
   assert(c.x-c.width/2>=-960&&c.x+c.width/2<=960&&c.y+c.height/2<=1080&&c.y-c.height/2>=0,'Touch area in viewport '+profile+' '+css);
   for(const x of [-c.width/2+.1,0,c.width/2-.1])for(const y of [-c.height/2+.1,0,c.height/2-.1])assert(hit(c,x,y),'Visible touch edges '+profile);
   assert(!hit(c,0,c.height/2+1));
  }
  for(let i=0;i<f.registered.length;i++)for(let j=i+1;j<f.registered.length;j++){const a=f.registered[i],b=f.registered[j];assert(Math.abs(a.x-b.x)>=(a.width+b.width)/2||Math.abs(a.y-b.y)>=(a.height+b.height)/2,'Distinct touch areas '+profile+' CSS'+css);}
  const w=f.w,act=(type,value)=>mountainAct(d,w,{type,value});
  if(['align_read','estimate_measure'].includes(d.mode))act('align');if(d.mode==='estimate_measure'){act('guess',3);act('measure');}
  if(['ribbon_cut','basket_winch'].includes(d.mode))act('marker',d.target);
  if(d.mode==='unit_path')for(let i=0;i<d.count;i++)act('unit',i);
  if(d.mode==='sort_lengths')[...d.lengths].sort((a,b)=>a-b).forEach(n=>act('piece',n));
  if(d.mode==='match_labels')d.lengths.forEach((n,i)=>{act('select_row',i);act('label',n);});
  if(d.mode==='two_span_bridge')mountainActivityTask(d).expected.split('+').map(Number).forEach(n=>act('piece',n));
  f.board.feedback(true,f.sequence);f.advance(5000);f.board.applyReducedMotion();f.container.destroy();rendered++;
 }
}
// Assert the actual tabletop surface, rather than the legs/full image bounds.
const choice=mountainActivityDefault('mountain-align-choice');
for(const css of [700,960,1920]){
 const f=fixture(choice,css),table=f.container.list.find(c=>c.key==='mountain_worktable');
 const frame=assets.mountain_worktable.frames.content;
 const surfaceTop=table.y+18*table.scaleY,surfaceBottom=table.y+(526-frame.y)*table.scaleY;
 const rulers=f.container.list.filter(c=>c.list.some(v=>v.key==='mountain_ruler_horizontal'));
 assert.equal(rulers.length,2);
 for(const row of rulers){assert(row.y-57.5>=surfaceTop+8&&row.y+57.5<=surfaceBottom-8,'Both rulers inside the real tabletop');}
 for(const plank of f.registered){assert(plank.y-30>=surfaceTop+8&&plank.y+30<=surfaceBottom-8,'Both planks inside the real tabletop');}
 assert.equal(table.scaleX,table.scaleY,'Table aspect preserved');
 assert(f.container.list.indexOf(table)<f.container.list.findIndex(c=>c.key==='npc_mountain_alpaca'),'Alpaca stays in front of the enlarged table');
}
// Exercise real drag coordinates including a grab at either end. Pointer world
// position deliberately differs from the object's final centre and includes
// translation + FIT scale; it must never determine the accepted drop location.
const d=mountainActivityDefault('mountain-align-read');
const plankOf=f=>f.registered.find(c=>c.list.some(v=>['mountain_plank','mountain_ribbon'].includes(v.key)));
const clipOf=f=>f.registered.find(c=>c.list.some(v=>v.key==='mountain_cut_clip'));
function drop(f,c,x,y,grabOffset=0){
 c.handlers.pointerdown({id:1});c.handlers.dragstart({id:1});
 c.handlers.drag({id:2},x+300,y+300); // Another finger cannot steal it.
 c.handlers.drag({id:1},x,y);c.handlers.pointerup({id:1});
 c.handlers.dragend({id:1,worldX:960+(x+grabOffset)*f.container.scaleX,worldY:f.container.y+y*f.container.scaleY});
 c.handlers.dragend({id:1}); // Duplicate event cannot submit or redraw again.
}
for(const css of [700,960,1920])for(const offset of [-d.length*45+10,0,d.length*45-10]){
 const f=fixture(d,css),c=plankOf(f);drop(f,c,-450+d.length*45,500,offset);assert(f.w.aligned,'Plank aligns regardless of grab offset');assert.equal(f.answers.length,0,'Alignment is ungraded');
 const far=fixture(d,css);drop(far,plankOf(far),-450+d.length*45+270,500,offset);assert(!far.w.aligned,'Wrong horizontal drop returns home');
 const below=fixture(d,css);drop(below,plankOf(below),-450+d.length*45,800,offset);assert(!below.w.aligned,'Drop outside the measuring surface rejected');
}
for(const profile of ['mountain-align-read','mountain-estimate-measure']){
 const data=mountainActivityDefault(profile),w=newMountainWork(data);if(data.mode==='estimate_measure'){mountainAct(data,w,{type:'guess',value:3});mountainAct(data,w,{type:'measure'});}
 assert(!mountainActivityArt(data).includes('mountain_cut_clip'),'Alignment does not preload an unrelated clip');
 const f=fixture(data,700,w);assert(!clipOf(f),'No measuring clip');if(data.mode==='align_read')drop(f,plankOf(f),-450+data.length*45,500,30);else{assert(w.aligned,'Opening the ruler also aligns the ribbon');assert(!plankOf(f),'No hidden align click required');assert.equal(f.registered.length,mountainActivityTask(data).options.length,'Measurement answers appear immediately');}assert(w.aligned,'Measured object snaps at zero without a clip');
 const aligned=fixture(data,700,w);assert(!aligned.container.list.some(c=>c.list.some(v=>v.key==='mountain_cut_clip')),'No clip appears after alignment');
 const tap=fixture(data,700,newMountainWork(data));if(data.mode==='align_read'){const c=plankOf(tap);c.handlers.pointerdown({id:1});c.handlers.dragstart({id:1});c.handlers.pointerup({id:1});c.handlers.dragend({id:1});assert(tap.w.aligned,'Zero-distance Phaser drag keeps tap alternative');}
}
const returned=fixture(d),returning=plankOf(returned),home={x:returning.x,y:returning.y};
returning.handlers.pointerdown({id:1});returning.handlers.dragstart({id:1});returning.handlers.drag({id:1},home.x+100,home.y);returning.handlers.drag({id:1},home.x,home.y);returning.handlers.dragend({id:1});assert(!returned.w.aligned,'Dragging back home is not a tap');
const cutData=mountainActivityDefault('mountain-ribbon-cut'),cut=fixture(cutData),marker=clipOf(cut);drop(cut,marker,-450+6*90,490,60);assert.equal(cut.w.marker,6,'Cut marker uses its own centre, not the grab point');
const paused=fixture(d),c=plankOf(paused);c.handlers.pointerdown({id:1});c.handlers.dragstart({id:1});paused.handlers.pause();c.handlers.dragend({id:1});c.handlers.pointerup({id:1});assert(!paused.w.aligned);
// Verify populated states as well as initial layouts: two bridge planks
// share one hit surface so small adjacent pieces never steal each other's tap.
for(const profile of ['mountain-plank-sort','mountain-label-match','mountain-two-span-bridge']){
 const base=mountainActivityDefault(profile);
 for(const variant of mountainActivityVariants(base)){
  const data={...base,...variant},w=newMountainWork(data);
  if(data.mode==='sort_lengths')w.selected=[...data.lengths].sort((a,b)=>a-b).slice(0,2);
  if(data.mode==='two_span_bridge')w.selected=data.lengths.slice(0,2);
  if(data.mode==='match_labels')w.matches={0:data.lengths[0],1:data.lengths[1]};
  const f=fixture(data,700,w),ratio=700/1920*f.container.scaleX;
  for(const c of f.registered){assert(c.width*ratio>=64-.01&&c.height*ratio>=88-.01);assert(c.x-c.width/2>=-960&&c.x+c.width/2<=960&&c.y+c.height/2<=1080);}
  for(let i=0;i<f.registered.length;i++)for(let j=i+1;j<f.registered.length;j++){const a=f.registered[i],b=f.registered[j];assert(Math.abs(a.x-b.x)>=(a.width+b.width)/2||Math.abs(a.y-b.y)>=(a.height+b.height)/2,'Populated touch areas stay distinct '+profile);}
 }
}
const sortData=mountainActivityDefault('mountain-plank-sort'),sortWork=newMountainWork(sortData),order=[...sortData.lengths].sort((a,b)=>a-b);sortWork.selected=order.slice(0,2);
const sorting=fixture(sortData,700,sortWork),last=sorting.registered.find(c=>c.handlers.dragend);last.handlers.pointerdown({id:1});last.handlers.pointerup({id:1});assert.equal(sorting.answers.length,1);
sorting.board.feedback(true,sorting.sequence);sorting.advance(650);
const total=order.reduce((a,b)=>a+b,0),sortUnit=Math.min(90,1400/total),start=-total*sortUnit/2;let used=0;
for(const n of order){assert(sorting.container.list.some(c=>c.y===500&&Math.abs(c.x-(start+(used+n/2)*sortUnit))<.01&&c.list.some(v=>v.key==='mountain_plank')),'Sorted bridge is continuous');used+=n;}
sorting.advance(1850);assert.equal(sorting.container.list.find(c=>c.key==='npc_mountain_alpaca_walk').x,-start+65,'Alpaca finishes across the completed bridge');
const labelData=mountainActivityDefault('mountain-label-match'),labelWork=newMountainWork(labelData);
for(let i=0;i<3;i++){const f=fixture(labelData,700,labelWork),card=f.registered.find(c=>c.x===760&&c.y===395+labelData.labelOrder.indexOf(labelData.lengths[i])*250);
 assert.equal(f.container.list.filter(c=>c.list.some(v=>v.key==='number_socket')).length,3,'Every row has a visible socket');
 drop(f,card,360,395+i*225,35);assert.equal(labelWork.matches[i],labelData.lengths[i],'Dragged label fills the current row');
 if(i===2){assert.equal(f.answers.length,1);f.board.feedback(true,f.sequence);f.advance(700);for(const slot of f.container.list.filter(c=>c.list.some(v=>v.key==='number_socket')))assert(slot.list.some(v=>v.list.some(g=>g.key==='number_glyphs')),'Final label is displayed before leaving');}
}
const joinData=mountainActivityDefault('mountain-two-span-bridge'),join=fixture(joinData),wood=join.registered.filter(c=>c.list.some(v=>v.key==='mountain_plank'));
assert.equal(wood.length,3);const leftEdges=wood.map(c=>c.x+c.list.find(v=>v.frame?.name==='left').x);assert(leftEdges.every(x=>x===-850),'Three choices share their left edge');
const joinedWork=newMountainWork(joinData);joinedWork.selected=[2,3];const joined=fixture(joinData,700,joinedWork),placed=joined.registered.find(c=>!c.list.length);
assert.equal(placed.y,565,'Bridge below the heading');placed.handlers.pointerdown({id:1});placed.handlers.pointerup({id:1,worldX:(-joinData.span*80/2+40)*joined.container.scaleX,worldY:565*joined.container.scaleY});assert.deepEqual(joinedWork.selected,[3],'Tap removes exactly the chosen segment');
// Both bridge modes cross the same stream centre, with the same scale on
// choices, measuring ruler and placed wood. Drops measure/attach in one action.
for(const profile of ['mountain-two-span-bridge','mountain-bridge-fit'])for(const variant of mountainActivityVariants(mountainActivityDefault(profile))){
 const data={...mountainActivityDefault(profile),...variant},f=fixture(data,700),unit=Math.min(80,440/data.span),start=-data.span*unit/2;
 const ruler=f.container.list.find(c=>c.y===660&&c.list.some(v=>v.key==='mountain_ruler_horizontal'));
 assert.equal(ruler.x,0,'Bridge ruler crosses the centre of the stream');
 const planks=f.registered.filter(c=>c.list.some(v=>v.key==='mountain_plank'));
 assert.equal(planks.length,3);for(const c of planks)assert.equal(c.x+c.list.find(v=>v.frame?.name==='left').x,-850);
 const n=data.mode==='bridge_fit'?data.span:Number(mountainActivityTask(data).expected.split('+')[0]),c=planks[data.lengths.indexOf(n)];
 drop(f,c,start+n*unit/2,565,30);
 if(data.mode==='bridge_fit')assert.equal(f.answers[0],data.span,'Dropped fitting plank submits its measurement');else assert.deepEqual(Array.from(f.w.selected),[n],'Dropped piece attaches at the next bridge edge');
 const outside=fixture(data,700),bad=outside.registered.filter(c=>c.list.some(v=>v.key==='mountain_plank'))[0];drop(outside,bad,0,1000);assert.equal(outside.answers.length,0);assert.equal(outside.w.selected.length,0,'Outside drop does not attach');
}
const guessed=newMountainWork(mountainActivityDefault('mountain-estimate-measure'));guessed.guess=5;guessed.measuring=true;guessed.aligned=true;
const measured=fixture(mountainActivityDefault('mountain-estimate-measure'),700,guessed),plate=measured.container.list.find(c=>c.x===-360&&c.y===745);
assert(plate.list.some(c=>c.x===0&&c.y===24&&c.list.some(v=>v.key==='number_glyphs')),'Guess is centred in its sign');
const caption=fixture(mountainActivityDefault('mountain-basket-winch')).container.list.find(c=>c.x===400&&c.y===425).list.find(c=>c.text);
assert(caption.style.fontFamily.startsWith("'Baloo 2'"),'Font with digits/spaces is quoted for valid Canvas font shorthand');assert.equal(caption.style.fontSize,'56px');
// Visible measuring endpoints must follow the rope, not the basket bottom.
const winchData=mountainActivityDefault('mountain-basket-winch');
for(const n of [0,1,3,6,10]){
 const w=newMountainWork(winchData);w.marker=n;const f=fixture(winchData,700,w);
 const rope=f.container.list.find(c=>c.key==='mountain_measure_rope'&&c.frame?.name==='segment');
 assert.equal(rope.width*rope.scaleX,24,'Rope is thick enough to distinguish from scenery');
 const hook=f.container.list.find(c=>c.key==='mountain_measure_rope'&&c.frame?.name==='hook');
 const basket=f.container.list.find(c=>c.key==='mountain_berry_basket');
 assert.equal(hook.y,420+n*40);assert.equal(basket.y-hook.y,125,'Basket height is outside the measurement');
 const guides=f.container.list.find(c=>c.lines?.some(l=>l.x1===-238));
 assert(guides.lines.some(l=>l.y1===420&&l.y2===420));assert(guides.lines.some(l=>l.y1===hook.y&&l.y2===hook.y));
 assert(!guides.lines.some(l=>l.y1===basket.y),'No measurement guide to the basket bottom');
 const vertical=f.container.list.find(c=>c.x===-260&&c.list.some(v=>v.list.some(g=>g.key==='number_glyphs')));
 for(const label of vertical.list.filter(v=>v.list.some(g=>g.key==='number_glyphs')))for(const glyph of label.list)assert(label.x+glyph.x-glyph.displayWidth/2>=-36&&label.x+glyph.x+glyph.displayWidth/2<=36,'All ruler digits, including 10, fit within the cream interior');
}
// Check causality, not just the final picture: no split before blade closure,
// retained remainder, scissors leave, bow transforms only after separation.
const ribbonParts=f=>f.container.list.filter(c=>c.list.some(v=>v.key==='mountain_ribbon'&&v.frame?.name==='strip'));
const scissorsTool=f=>f.container.list.find(c=>c.list.some(v=>v.key==='mountain_safe_scissors'&&v.frame?.name==='open'));
const bowOf=f=>f.container.list.find(c=>c.key==='mountain_ribbon'&&c.frame?.name==='bow');
const animation=fixture(cutData);animation.board.feedback(true,animation.sequence);
assert.equal(ribbonParts(animation).length,1);animation.advance(200);
const tool=scissorsTool(animation);assert(tool&&tool.visible,'Scissors start travelling from the button');assert.equal(tool.x,615);assert.equal(bowOf(animation).alpha,0);
animation.advance(550);assert.equal(tool.x,-450+cutData.target*90);assert.equal(tool.y,560);assert.equal(ribbonParts(animation).length,1,'Ribbon stays whole while blades close');
animation.advance(750);assert.equal(ribbonParts(animation).length,2,'Blade closure precedes split');
const [piece,remainder]=ribbonParts(animation);assert.equal(piece.list[0].width*piece.list[0].scaleX,cutData.target*90);assert.equal(remainder.list[0].width*remainder.list[0].scaleX,(cutData.total-cutData.target)*90);
assert.equal(remainder.x,-450+cutData.target*90+(cutData.total-cutData.target)*45,'No teleport when split is created');assert.equal(bowOf(animation).alpha,0);
animation.advance(1050);assert(!tool.visible,'Scissors gone after cutting');assert.equal(remainder.y,525);assert.equal(remainder.x,-450+cutData.target*90+(cutData.total-cutData.target)*45+40);assert.equal(bowOf(animation).alpha,0,'Bow does not pop at the cut');
animation.advance(1750);assert.equal(bowOf(animation).alpha,1);assert.equal(piece.alpha,0);assert(remainder.visible,'Unused cloth stays on the table');assert(!tool.visible);
for(const ms of [0,200,550,750,1050,1520]){const f=fixture(cutData);f.board.feedback(true,f.sequence);f.advance(ms);f.board.applyReducedMotion();f.advance(5000);assert.equal(ribbonParts(f).length,2);assert.equal(bowOf(f).alpha,1);assert(!scissorsTool(f).visible,'Reduced motion settles every stage');}
const wrongCut=fixture(cutData);wrongCut.board.feedback(false,wrongCut.sequence);wrongCut.advance(5000);assert.equal(ribbonParts(wrongCut).length,1);assert(!bowOf(wrongCut),'Wrong answer never cuts cloth');
const shutdownCut=fixture(cutData);shutdownCut.board.feedback(true,shutdownCut.sequence);shutdownCut.advance(200);shutdownCut.container.destroy();shutdownCut.advance(5000);assert.equal(ribbonParts(shutdownCut).length,1,'Destroyed board cannot split later');
console.log('PASS: '+rendered+' mountain boards, canonical assets, pinned Phaser hit-tests, CSS64×88, real tabletop bounds, grab-offset/object drag + tap, clip-free alignment, wrong drop, pointer ownership/pause, staged scissors closure/split/exit, retained remainder and reduced/shutdown deadlines. Actual Canvas QA pending.');
