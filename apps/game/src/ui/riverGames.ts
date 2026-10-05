import Phaser from 'phaser';
import {art,numberDisplay,mathSign} from './gameplayArt';
import {soundService} from '../services/audio';
import type {LessonAnswer} from '../models/lessonSession';
export const RIVER_ART=['arithmetic_orchard_bg','river_apple_tree','forest_stream','leaf_particle','forest_log','forest_bridge','tree_apple','orchard_supply_tray','orchard_ten_frame','wooden_sign','number_tile','number_socket','puzzle_gate_leaf'];
export type RiverWork={selected:Set<number>;page:number;illustrated:boolean};
type Options={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:Record<string,any>;work:RiverWork;choices:LessonAnswer[];expected:LessonAnswer;reduced:boolean;locked:()=>boolean;answer:(v:LessonAnswer)=>void;redraw:()=>void;manipulated:()=>void;register:(c:Phaser.GameObjects.Container)=>void};
/** Each activity has its own visible action; shared counters only implement math glyphs. */
export class RiverBoard{
 private moving=false;private raftTweens=new Map<Phaser.GameObjects.Container,Phaser.Tweens.Tween>();private slot?:Phaser.GameObjects.Container;
 constructor(private o:Options){const scale=Math.min(1,(o.scene.scale.width-120)/1380,o.scene.scale.height/1080);o.board.setScale(Math.max(.15,scale));o.board.setY(Math.max(0,(o.scene.scale.height-1080*scale)/2));}
 private blocked(){return this.moving||this.o.locked()||!this.o.board.active;}
 private group(x:number,y:number){const c=this.o.scene.add.container(x,y);this.o.board.add(c);return c;}
 private image(key:string,x:number,y:number,h:number){const p=art(this.o.scene,x,y,key,h);this.o.board.add(p);return p;}
 private interactive(c:Phaser.GameObjects.Container,width:number,height:number,action:()=>void){
  const ratio=Math.max(.05,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX);
  c.setSize(Math.max(width,64/ratio),Math.max(height,88/ratio)).setInteractive({useHandCursor:true});
  c.on('pointerdown',()=>{if(!this.blocked()&&!this.o.reduced)c.setScale(1.06,.94);});
  c.on('pointerout',()=>c.setScale(1));c.on('pointerup',()=>{c.setScale(1);if(this.blocked())return;soundService.playPop();this.o.manipulated();action();});return c;
 }
 private equation(a:number,b:number,answer:LessonAnswer|undefined,x=0,y=295,op='-',missing=false){
  const c=this.group(x,y),step=75;c.add(art(this.o.scene,0,0,'wooden_sign',170).setDisplaySize(650,170));
  c.add(numberDisplay(this.o.scene,-2*step,0,a,60));
  c.add(mathSign(this.o.scene,-step,0,op,44));
  if(missing)c.add(art(this.o.scene,0,0,'number_socket',90));else c.add(numberDisplay(this.o.scene,0,0,b,60));
  c.add(mathSign(this.o.scene,step,0,'=',44));
  if(answer===undefined)c.add(art(this.o.scene,2*step,0,'number_socket',90));else c.add(numberDisplay(this.o.scene,2*step,0,Number(answer),60));
  if(!missing&&answer===undefined)this.slot=this.group(x+2*step,y);
 }
 private confirm(value:()=>number){const c=this.group(0,920);c.add(art(this.o.scene,0,0,'number_tile',140));c.add(mathSign(this.o.scene,0,0,'=',70));this.interactive(c,220,150,()=>this.o.answer(value()));this.o.register(c);}
 private choices(y=925){this.o.choices.forEach((value,i)=>{const c=this.group((i-(this.o.choices.length-1)/2)*310,y);c.add(art(this.o.scene,0,0,'number_tile',150));c.add(typeof value==='number'?numberDisplay(this.o.scene,0,0,value,76):mathSign(this.o.scene,0,0,String(value),65));c.setData('answerValue',value);this.interactive(c,220,160,()=>this.o.answer(value));this.o.register(c);});}
 private toggle(id:number,c:Phaser.GameObjects.Container,weight=1){const w=this.o.work;if(w.selected.has(id))w.selected.delete(id);else w.selected.add(id);c.setData('removed',w.selected.has(id));if(this.o.data.profile==='R02')this.moveRaft(c,w.selected.has(id));else c.setAlpha(w.selected.has(id)?.35:1);c.setData('units',weight);}
 private moveRaft(hit:Phaser.GameObjects.Container,removed:boolean,animate=true){
  const visual=hit.getData('raftVisual') as Phaser.GameObjects.Container;
  if(!visual)return;
  this.raftTweens.get(visual)?.remove();this.raftTweens.delete(visual);
  const pose={x:removed?85:0,y:removed?55:0,angle:removed?4:0,alpha:removed?.3:1};
  if(this.o.reduced||!animate){Object.assign(visual,pose);return;}
  const tween=this.o.scene.tweens.add({targets:visual,...pose,duration:removed?480:320,ease:'Sine.easeInOut',onComplete:()=>this.raftTweens.delete(visual)});
  this.raftTweens.set(visual,tween);
 }
 private amount(){const d=this.o.data;return [...this.o.work.selected].reduce((n,i)=>n+(d.profile==='R02'?d.groups[i]:1),0);}
 private tokens(key:string,count:number,x:number,y:number,interactive=false,offset=0){
  const ratio=Math.max(.05,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX),paged=interactive&&ratio<.4&&count>6;
  const pageSize=6,w=this.o.work,start=paged?w.page*pageSize:0,end=paged?Math.min(count,start+pageSize):count;
  for(let i=start;i<end;i++){
   const local=interactive?i-start:i,cols=interactive?(paged?3:Math.min(5,count)):5,size=interactive?100:72;
   const c=this.group(x+(local%cols-(Math.min(cols,end-start)-1)/2)*(interactive?(paged?280:220):110),y+Math.floor(local/cols)*(interactive?220:115));c.add(art(this.o.scene,0,0,key,size));c.setData('unitId',offset+i);c.setData('homeY',c.y);c.setData('units',1);
   if(interactive){if(w.selected.has(i))c.setAlpha(.35);this.interactive(c,160,160,()=>this.toggle(i,c));}
  }
  if(paged){const pages=Math.ceil(count/pageSize);for(const dir of [-1,1]){const c=this.group(dir*565,540);c.add(art(this.o.scene,0,0,'number_tile',120));c.add(mathSign(this.o.scene,0,0,dir<0?'<':'>',50));c.setAlpha(dir<0?w.page>0?1:.35:w.page<pages-1?1:.35);this.interactive(c,170,150,()=>{const page=Math.max(0,Math.min(pages-1,w.page+dir));if(page!==w.page){w.page=page;this.o.redraw();}});}const c=this.group(560,800);c.add(numberDisplay(this.o.scene,-40,0,w.page+1,40));c.add(mathSign(this.o.scene,15,0,'-',25));c.add(numberDisplay(this.o.scene,65,0,pages,40));}
 }
 /** Observation begins with every unit present; cards stay gated until the finite action ends. */
 private observe(key:string,a:number,b:number,x:number,y:number,done:()=>void,add=false){
  const nodes:Phaser.GameObjects.Container[]=[];const final=add?a+b:a-b,count=add?final:a;
  for(let i=0;i<count;i++){const c=this.group(x+(i%5-(Math.min(count,5)-1)/2)*105,y+Math.floor(i/5)*110);c.add(art(this.o.scene,0,0,key,72));c.setData('unitId',i);c.setData('units',1);nodes.push(c);if(add&&i>=a)c.setAlpha(0);}
  let ended=false;const finish=()=>{if(ended||!this.o.board.active)return;ended=true;deadline?.remove();for(let i=0;i<nodes.length;i++)nodes[i].setAlpha(add?1:i<final?1:0);done();};
  const deadline=this.o.scene.time.delayedCall(1400+b*240,finish);this.o.board.once('destroy',()=>{ended=true;deadline.remove();});
  if(this.o.reduced||this.o.work.illustrated){finish();return;}
  const timer=this.o.scene.time.delayedCall(900,()=>{if(ended)return;if(b===0){finish();return;}let left=b;for(let k=0;k<b;k++){const n=nodes[add?a+k:a-1-k];this.o.scene.tweens.add({targets:n,x:n.x+(add?0:140),y:n.y+(add?-50:100),alpha:add?1:0,delay:k*220,duration:240,ease:'Sine.easeInOut',onComplete:()=>{if(ended)return;soundService.playPop();if(--left===0)finish();},onStop:finish});}});
  this.o.board.once('destroy',()=>timer.remove());
 }
 render(){
  const d=this.o.data,w=this.o.work;
  if(['R01','R02','R06','R07'].includes(d.profile))this.image('forest_stream',0,640,320);
  if(d.profile==='R03'){
   // Empty canonical canopy keeps every counted apple in its own runtime sprite.
   this.image('river_apple_tree',0,565,620);this.equation(d.a,d.b,d.result,0,295,'-',true);this.tokens('tree_apple',d.a,0,470,true);this.confirm(()=>this.amount());
  }else if(d.profile==='R01'){
   this.equation(d.a,d.b,undefined);this.tokens('leaf_particle',d.a,0,470,true);this.confirm(()=>d.a-this.amount());
  }else if(d.profile==='R02'){
   this.equation(d.a,d.b,undefined);d.groups.forEach((n:number,i:number)=>{const c=this.group((i-(d.groups.length-1)/2)*250,540);const visual=this.o.scene.add.container(0,0);c.add(visual);c.setData('raftVisual',visual);for(let j=0;j<n;j++)visual.add(art(this.o.scene,0,j*70,'forest_log',65));c.setData('homeY',c.y);c.setData('groupId',i);c.setData('units',n);this.moveRaft(c,w.selected.has(i),false);c.once('destroy',()=>{const tween=this.raftTweens.get(visual);tween?.remove();this.raftTweens.delete(visual);});this.interactive(c,215,230,()=>this.toggle(i,c,n));});this.confirm(()=>d.a-this.amount());
  }else if(d.profile==='R08'){
   this.equation(d.a,d.b,undefined);
   const frames=Math.ceil(d.a/10),ratio=Math.max(.05,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX),paged=frames>1&&ratio<1,page=paged?Math.min(w.page,frames-1):0;
   if(paged)w.page=page;
   for(let frame=paged?page:0;frame<(paged?page+1:frames);frame++){
    const x=paged||frames===1?0:(frame===0?-380:380),spacing=paged||frames===1?228:130;
    this.image('orchard_ten_frame',x,640,paged||frames===1?560:285);
    for(let i=frame*10;i<Math.min(d.a,(frame+1)*10);i++){const local=i%10,c=this.group(x+(local%5-2)*spacing,(paged||frames===1?565:605)+Math.floor(local/5)*(paged||frames===1?180:90));c.add(art(this.o.scene,0,0,'tree_apple',65));c.setData('unitId',i);c.setData('units',1);c.setData('homeY',c.y);if(w.selected.has(i))c.setAlpha(.35);this.interactive(c,spacing,paged||frames===1?180:90,()=>this.toggle(i,c));}
   }
   if(paged)for(const dir of [-1,1]){const c=this.group(dir*680,570);c.add(art(this.o.scene,0,0,'number_tile',120));c.add(mathSign(this.o.scene,0,0,dir<0?'<':'>',45));this.interactive(c,170,160,()=>{const next=Math.max(0,Math.min(frames-1,page+dir));if(next!==page){w.page=next;this.o.redraw();}});}
   this.choices(1000);
  }else if(d.profile==='R04'){
   this.equation(d.a,d.b,undefined,-355,295);this.equation(d.secondA,d.secondB,undefined,355,295);this.slot=undefined;this.image('orchard_supply_tray',-350,640,200);this.image('orchard_supply_tray',350,640,200);
   this.moving=true;let pending=2;const ready=()=>{if(--pending===0){w.illustrated=true;this.moving=false;this.o.board.add(numberDisplay(this.o.scene,-205,295,d.result,60));this.o.board.add(numberDisplay(this.o.scene,505,295,d.right,60));this.slot=this.group(0,650);this.slot.add(art(this.o.scene,0,0,'number_socket',110));this.choices();}};
   this.observe('leaf_particle',d.a,d.b,-350,450,ready);this.observe('leaf_particle',d.secondA,d.secondB,350,450,ready);
  }else if(d.profile==='R05'){
   this.image('river_apple_tree',0,565,550);
   const c=this.group(0,295);c.add(art(this.o.scene,0,0,'wooden_sign',170).setDisplaySize(730,170));c.add(numberDisplay(this.o.scene,-200,0,d.a,60));c.add(art(this.o.scene,-100,0,'number_socket',90));c.add(numberDisplay(this.o.scene,0,0,d.b,60));c.add(mathSign(this.o.scene,100,0,'=',44));c.add(numberDisplay(this.o.scene,200,0,d.result,60));this.slot=this.group(-100,295);
   this.image('puzzle_gate_leaf',-510,610,220);this.moving=true;this.observe('tree_apple',d.a,d.b,0,460,()=>{w.illustrated=true;this.moving=false;this.choices();},d.operatorTarget==='+');
  }else{
   this.equation(d.a,d.b,undefined);this.moving=true;this.observe(d.profile==='R07'?'forest_log':'leaf_particle',d.a,d.b,0,455,()=>{w.illustrated=true;this.moving=false;
    if(d.profile==='R07')this.o.choices.forEach((value,i)=>{const c=this.group((i-(this.o.choices.length-1)/2)*390,890);c.add(art(this.o.scene,0,0,'forest_bridge',125));c.add(numberDisplay(this.o.scene,0,-85,Number(value),64));c.setData('answerValue',value);this.interactive(c,280,210,()=>this.o.answer(value));this.o.register(c);});else this.choices();
   });
  }
 }
 canAnswer(_value:LessonAnswer){if(this.blocked())return false;return this.o.data.profile!=='R08'||this.amount()===this.o.data.b;}
 feedback(correct:boolean){if(correct&&this.slot){const expected=this.o.expected;this.slot.add(typeof expected==='number'?numberDisplay(this.o.scene,0,0,expected,60):mathSign(this.o.scene,0,0,String(expected),54));}}
}
