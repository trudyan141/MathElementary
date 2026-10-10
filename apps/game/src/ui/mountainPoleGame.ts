import Phaser from 'phaser';
import {art,framedArt} from './gameplayArt';
import {soundService} from '../services/audio';
import type {FeedbackSequence} from './feedbackSequence';
import type {LessonAnswer} from '../models/lessonSession';

export const MOUNTAIN_POLE_ART=['mountain_garden_bg','mountain_pole','mountain_flag','npc_mountain_alpaca_flag_actions'];
type Options={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:Record<string,any>;reduced:boolean;
 locked:()=>boolean;answer:(value:LessonAnswer)=>void;register:(option:Phaser.GameObjects.Container)=>void;manipulated:()=>void};
const FLOOR=870,UNIT=65,BASE_HEIGHT=80,CAP_HEIGHT=70,ACTOR_X=660,ACTOR_FOOT=960,ACTOR_HEIGHT=350;
const columnX=(i:number,ratio:number)=>10+(i?1:-1)*Math.max(380,64/ratio+24)/2;

/** One renderer for the public template, Admin previews and published content. */
export class MountainPoleBoard {
 private choices=new Map<number,Phaser.GameObjects.Container>();private selected?:number;
 private actor?:Phaser.GameObjects.Image;private flag?:Phaser.GameObjects.Image;
 private motions:Phaser.Tweens.Tween[]=[];private resets:(()=>void)[]=[];
 private correct=false;private flagCommitted=false;private feedbackGate?:FeedbackSequence;
 constructor(private o:Options){
  this.fit();const cancel=()=>this.cancelPresses();
  o.scene.events.on('pause',cancel);o.scene.events.on('sleep',cancel);
  o.board.once('destroy',()=>{this.stopMotions();this.cancelPresses();o.scene.events.off('pause',cancel);o.scene.events.off('sleep',cancel);});
 }
 private alive(){return Boolean(this.o.board.active&&this.o.board.scene);}
 private cancelPresses(){this.resets.forEach(reset=>reset());}
 private stopMotions(){this.motions.forEach(t=>t.stop());this.motions=[];}
 fit(){this.cancelPresses();const {scene,board}=this.o,scale=Math.min(1,scene.scale.height/1080,(scene.scale.width-40)/1920);
  board.setScale(Math.max(.1,scale)).setY((scene.scale.height-1080*scale)/2);
  const ratio=Math.max(.01,scene.game.canvas.clientWidth/scene.scale.width*board.scaleX);
  const values=this.o.data.columnOrder==='b_left'?[...this.o.data.heights].reverse():this.o.data.heights;
  for(const [value,c] of this.choices){
   c.setPosition(columnX(values.indexOf(value),ratio),FLOOR+(BASE_HEIGHT-value*UNIT)/2);
   c.setSize(Math.max(294*BASE_HEIGHT/155+20,64/ratio),Math.max(value*UNIT+BASE_HEIGHT+20,88/ratio));
   c.setInteractive(new Phaser.Geom.Rectangle(0,0,c.width,c.height),Phaser.Geom.Rectangle.Contains);
   if(c.input)c.input.cursor='pointer';
  }
  if(this.flagCommitted&&this.flag){const target=this.flagTarget();if(target)this.flag.setPosition(target.x,target.y);}
 }
 positionActors(hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image){
  const {scene,board}=this.o;
  for(const [actor,x,height] of [[hero,-820,285],[nene,-600,190]] as const)
   actor.setPosition(scene.scale.width/2+x*board.scaleX,board.y+990*board.scaleY).setScale(height*board.scaleX/actor.height);
 }
 private pose(frame:'offer'|'happy'){
  this.actor?.destroy();this.actor=framedArt(this.o.scene,ACTOR_X,ACTOR_FOOT,'npc_mountain_alpaca_flag_actions',frame,ACTOR_HEIGHT).setOrigin(frame==='offer'?356/626:290/583,1);
  this.o.board.add(this.actor);
 }
 render(){
  const {scene,board,data}=this.o,ratio=Math.max(.01,scene.game.canvas.clientWidth/scene.scale.width*board.scaleX);
  this.pose('offer');
  // Independent reward prop: no flag identifies an answer before the child chooses.
  this.flag=art(scene,ACTOR_X-125,ACTOR_FOOT-149,'mountain_flag',105).setOrigin(0,.5);board.add(this.flag);
  const values=data.columnOrder==='b_left'?[...data.heights].reverse():[...data.heights];
  values.forEach((value:number,i:number)=>{
   const height=value*UNIT,center=FLOOR+(BASE_HEIGHT-height)/2;
   const x=columnX(i,ratio);
   const c=scene.add.container(x,center),top=-(height+BASE_HEIGHT)/2,baseY=FLOOR-center;
   const cap=framedArt(scene,0,top,'mountain_pole','cap',CAP_HEIGHT).setOrigin(.5,0);
   const base=framedArt(scene,0,baseY,'mountain_pole','base',BASE_HEIGHT).setOrigin(.5,0);
   const frame=framedArt(scene,0,0,'mountain_pole','body',256),scale=48/frame.width;frame.destroy();
   // Repeat only the shaft, preserving the cap and pedestal proportions for every height.
   const shaft=scene.add.tileSprite(0,top+CAP_HEIGHT-8,48/scale,(height-CAP_HEIGHT+16)/scale,'mountain_pole','body').setOrigin(.5,0).setScale(scale);
   c.add([shaft,base,cap]);board.add(c);this.choices.set(value,c);
   c.setSize(Math.max(base.displayWidth+20,64/ratio),Math.max(height+BASE_HEIGHT+20,88/ratio));
   // Container input adds displayOrigin; (0,0) covers its centered full silhouette.
   c.setInteractive(new Phaser.Geom.Rectangle(0,0,c.width,c.height),Phaser.Geom.Rectangle.Contains);
   if(c.input)c.input.cursor='pointer';let pointerId:number|undefined;
   let pressedX=x;
   const restore=()=>{if(pointerId!==undefined)c.setPosition(pressedX,center);pointerId=undefined;};this.resets.push(restore);
   c.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.o.locked())return;pointerId=p.id;pressedX=c.x;if(!this.o.reduced)c.setPosition(pressedX+4,center);});
   c.on('pointerout',restore);
   c.on('pointerup',(p:Phaser.Input.Pointer)=>{const accept=pointerId===p.id&&!this.o.locked()&&this.alive();restore();if(!accept)return;
    this.selected=value;this.o.manipulated();soundService.playMaterial('wood');this.o.answer(value);});
   this.o.register(c);
  });
 }
 private flagTarget(){const c=this.choices.get(this.selected!);return c?{x:c.x-15,y:FLOOR-this.selected!*UNIT+CAP_HEIGHT/2}:undefined;}
 private commitFlag(){
  if(!this.alive()||!this.correct||!this.flag)return;const target=this.flagTarget();if(!target)return;
  this.stopMotions();this.pose('happy');this.flag.setPosition(target.x,target.y);this.flagCommitted=true;this.o.board.bringToTop(this.flag);
 }
 applyReducedMotion(){
  this.o.reduced=true;this.cancelPresses();this.stopMotions();
  const values=this.o.data.columnOrder==='b_left'?[...this.o.data.heights].reverse():this.o.data.heights;
  const ratio=Math.max(.01,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX);
  values.forEach((value:number,i:number)=>this.choices.get(value)?.setPosition(columnX(i,ratio),FLOOR+(BASE_HEIGHT-value*UNIT)/2));
  if(this.correct){this.commitFlag();this.feedbackGate?.delay(450,()=>{});}
 }
 feedback(correct:boolean,sequence?:FeedbackSequence){
  if(!sequence||this.selected===undefined)return;this.correct=correct;this.feedbackGate=sequence;
  const chosen=this.choices.get(this.selected);if(!chosen)return;
  if(!correct){
   const x=chosen.x;
   if(!this.o.reduced)this.motions.push(this.o.scene.tweens.add({targets:chosen,x:x+4,duration:80,yoyo:true,repeat:2}));
   sequence.delay(490,()=>{if(this.alive()){
    this.stopMotions();const values=this.o.data.columnOrder==='b_left'?[...this.o.data.heights].reverse():this.o.data.heights;
    const ratio=Math.max(.01,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX);
    chosen.setPosition(columnX(values.indexOf(this.selected),ratio),chosen.y);
   }});return;
  }
  const {scene,board,data}=this.o,min=Math.min(...data.heights),max=Math.max(...data.heights),guides=scene.add.graphics();board.add(guides);
  guides.lineStyle(4,0x5C3D2E,.8);
  const xs=[...this.choices.values()].map(c=>c.x);
  for(const y of [FLOOR,FLOOR-min*UNIT,FLOOR-max*UNIT])guides.lineBetween(Math.min(...xs)-50,y,Math.max(...xs)+50,y);
  guides.fillStyle(0xFFE49E,.35);guides.fillRect(chosen.x-35,FLOOR-max*UNIT,70,(max-min)*UNIT);
  board.bringToTop(chosen);
  sequence.delay(700,()=>{
   if(!this.alive())return;this.pose('happy');const target=this.flagTarget();if(!target||!this.flag)return;
   board.bringToTop(this.flag);
   if(this.o.reduced)this.flag.setPosition(target.x,target.y);
   else this.motions.push(scene.tweens.add({targets:this.flag,...target,duration:300,ease:'Sine.easeInOut'}));
  });
  // A finite timer commits the destination even when a motion tween loses its callback.
  sequence.delay(1010,()=>this.commitFlag());sequence.delay(1460,()=>{});
 }
}
