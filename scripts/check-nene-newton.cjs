const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {EventEmitter}=require('node:events');
const root=path.resolve(__dirname,'..'),ts=require(root+'/apps/game/node_modules/typescript');
function load(file,mocks={}){const mod={exports:{}};const code=ts.transpileModule(fs.readFileSync(root+'/'+file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;vm.runInNewContext(code,{module:mod,exports:mod.exports,require:id=>{if(id in mocks)return mocks[id];throw Error('Unexpected dependency '+id);},document:doc,Math});return mod.exports;}
const doc={hidden:false,addEventListener(){},removeEventListener(){}};
const model=load('apps/game/src/models/neneNewton.ts');
let reduced=false,stops=0,completed=0;
const sound={unlock(){},stopVoice(){},playAdditionChime(){},playSceneEffect(){return {stop(){stops++;},pause(){},resume(){}};}};
const {NeneNewtonEffect,newtonTreeX}=load('apps/game/src/ui/neneNewtonEffect.ts',{'../models/neneNewton':model,'../services/audio':{soundService:sound},'../services/preferences':{prefersReducedMotion:()=>reduced}});
class Node{
  constructor(x=0,y=0){Object.assign(this,{x,y,active:true,visible:true,rotation:0,scaleX:1,scaleY:1,displayWidth:310,displayHeight:310,originY:.15});}
  setPosition(x,y){this.x=x;this.y=y;return this;}setRotation(v){this.rotation=v;return this;}setScale(x,y=x){this.scaleX=x;this.scaleY=y;return this;}setDepth(v){this.depth=v;return this;}setVisible(v){this.visible=v;return this;}setAlpha(v){this.alpha=v;return this;}setAngle(v){this.rotation=v*Math.PI/180;return this;}setDisplaySize(w,h){this.displayWidth=w;this.displayHeight=h;return this;}
  clear(){return this;}lineStyle(){return this;}beginPath(){return this;}moveTo(){return this;}lineTo(){return this;}strokePath(){return this;}destroy(){this.active=false;}
}
// Exercise all artwork edges plus 20px padding in container-local input coordinates.
for (const [w,h] of [[68,72],[45.33,48],[33.01,28.67]]) {
  const hit=model.newtonAppleHitArea(w,h);
  assert(hit.width>=64&&hit.height>=88);
  for(const x of [-w/2-20,0,w/2+20])for(const y of [-h*.15-20,h*.35,h*.85+20]) {
    const inputX=x+hit.width/2,inputY=y+hit.height/2;
    assert(inputX>=hit.x&&inputX<=hit.x+hit.width&&inputY>=hit.y&&inputY<=hit.y+hit.height,'Artwork rim and padding must be clickable, including lower rim below stem origin');
  }
}
const textures=new Set(model.NEWTON_IMAGES.map(a=>a.key));
for(const [width,height] of [[1920,1080],[1280,720],[932,430]]){
  const created=[],events=new EventEmitter(),scene={events,scene:{isActive:()=>true},cache:{audio:{get:()=>({duration:8.4})}},tweens:{killTweensOf(){}},add:{image(x,y,key){assert(textures.has(key),key+' is preloaded');const n=new Node(x,y);n.asset=key;created.push(n);return n;},graphics(){const n=new Node();created.push(n);return n;}}};
  const nene=new Node(width*.35,height*.7),apple=new Node(newtonTreeX(width),height*383/1080).setAngle(12),img=new Node().setDisplaySize(68*width/1920,72*height/1080);
  img.texture={key:'tree_apple'};img.frame={name:'__BASE'};const texture=img.texture,frame=img.frame;
  const size=[img.displayWidth,img.displayHeight],start=[apple.x,apple.y,apple.rotation];
  const effect=new NeneNewtonEffect(scene,nene,apple,img,()=>completed++);
  assert(Math.hypot(apple.x-start[0],apple.y-start[1])<1e-8,'Apple must not teleport on click');
  assert.equal(apple.rotation,start[2]);
  for(let i=0;i<500;i++){
    events.emit('update',i*16,16);
    assert.deepEqual([img.displayWidth,img.displayHeight],size,'Tree apple dimensions are invariant through every animation frame');
    assert.equal(img.texture,texture);assert.equal(img.frame,frame);assert.equal(img.originY,.15);
    assert.equal(apple.scaleX,1);assert.equal(apple.scaleY,1);
  }
  events.emit('update',8100,500);
  assert(created.filter(n=>n.asset==='nene_newton_dizzy').every(n=>n.displayHeight===370),'Dizzy actor uses enlarged size');
  assert.equal(events.listenerCount('update'),0);assert(created.every(n=>!n.active));assert(nene.visible);
  effect.cancel();
}
assert.equal(completed,3);assert.equal(stops,3);
reduced=true;
const events=new EventEmitter(),scene={events,cache:{audio:{get(){}}},tweens:{killTweensOf(){}},add:{image:()=>new Node(),graphics:()=>new Node()}};
const effect=new NeneNewtonEffect(scene,new Node(),new Node(),new Node().setDisplaySize(68,72),()=>completed++);
events.emit('update',0,1600);assert.equal(events.listenerCount('update'),0);effect.cancel();assert.equal(completed,4);
const manifest=JSON.parse(fs.readFileSync(root+'/apps/game/public/assets/shared/asset-manifest.json','utf8'));
const registered=Object.assign({},...Object.values(manifest.families).map(f=>f.assets));
for(const a of model.NEWTON_IMAGES){assert.equal(registered[a.key].path,a.url);assert(fs.existsSync(root+'/apps/game/public/'+a.url));}
assert(fs.existsSync(root+'/apps/game/public/'+registered.nene_newton_audio.path));
console.log('PASS: actual apple width/height, texture/frame/origin and container scale preserved at three viewports for all frames; no click teleport; cleanup/reduced-motion; canonical assets/preload coverage.');
