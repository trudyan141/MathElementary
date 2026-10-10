import Phaser from 'phaser';
import {art,framedArt} from './gameplayArt';
import {soundService} from '../services/audio';
import type {FeedbackSequence} from './feedbackSequence';
import type {LessonAnswer} from '../models/lessonSession';

export const MOUNTAIN_PLANK_ART=['mountain_workshop_bg','mountain_worktable','mountain_plank','mountain_wool_cart','npc_mountain_alpaca','npc_mountain_alpaca_actions'];
type Options={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:Record<string,any>;reduced:boolean;
 locked:()=>boolean;answer:(value:LessonAnswer)=>void;register:(option:Phaser.GameObjects.Container)=>void;manipulated:()=>void};
const PLANK_HEIGHT=68,UNIT=72,LEFT=-480,ACTOR_X=370,ACTOR_FOOT=850,ACTOR_HEIGHT=350,CARGO_X=550,CARGO_Y=691;

/** Shared by Admin preview, saved revisions, campaign, replay and boss tasks. */
export class MountainPlankBoard {
 private choices=new Map<number,Phaser.GameObjects.Container>();
 private selected?:number;private moving?:Phaser.GameObjects.Container;
 private actor?:Phaser.GameObjects.Image;private explanation?:Phaser.GameObjects.Graphics;
 private correct=false;private feedbackGate?:FeedbackSequence;
 private pressResets:(()=>void)[]=[];
 private rows:number[]=[];private motions:Phaser.Tweens.Tween[]=[];
 constructor(private o:Options){
  this.fit();const cancel=()=>this.cancelPresses();
  o.scene.events.on('pause',cancel);o.scene.events.on('sleep',cancel);
  o.board.once('destroy',()=>{this.stopMotions();this.cancelPresses();o.scene.events.off('pause',cancel);o.scene.events.off('sleep',cancel);});
 }
 private cancelPresses(){this.pressResets.forEach(reset=>reset());}
 fit(){
  this.cancelPresses();
  const {scene,board}=this.o,scale=Math.min(1,scene.scale.height/1080,(scene.scale.width-40)/1920);
  board.setScale(Math.max(.1,scale)).setY((scene.scale.height-1080*scale)/2);
 }
 positionActors(hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image){
  const {board,scene}=this.o;
  // Both chosen avatar and Nene stay outside the choice rows and cargo area.
  for(const [actor,x,height] of [[hero,-820,285],[nene,-600,190]] as const)
   actor.setPosition(scene.scale.width/2+x*board.scaleX,board.y+990*board.scaleY).setScale(height*board.scaleX/actor.height);
 }
 private alive(){return Boolean(this.o.board.active&&this.o.board.scene);}
 private stopMotions(){this.motions.forEach(t=>t.stop());this.motions=[];}
 private plank(value:number,x:number,y:number){
  const {scene}=this.o,width=value*UNIT,c=scene.add.container(x,y),scale=PLANK_HEIGHT/201;
  const left=framedArt(scene,0,0,'mountain_plank','left',PLANK_HEIGHT).setOrigin(0,.5);
  const right=framedArt(scene,width,0,'mountain_plank','right',PLANK_HEIGHT).setOrigin(1,.5);
  // Caps retain proportions; only the dedicated center texture repeats.
  framedArt(scene,0,0,'mountain_plank','body',PLANK_HEIGHT).destroy();
  const middle=scene.add.tileSprite(left.displayWidth,-PLANK_HEIGHT/2,
   (width-left.displayWidth-right.displayWidth)/scale,201,'mountain_plank','body').setOrigin(0,0).setScale(scale);
  c.add([middle,left,right]);return c;
 }
 render(){
  const {scene,board,data}=this.o,ratio=Math.max(.15,scene.game.canvas.clientWidth/scene.scale.width*board.scaleX);
  const gap=Math.max(175,88/ratio+20),first=430,second=first+gap;
  this.rows=[first,second];
  const tableHeight=Math.max(550,(second+40-310)/.60);
  const table=art(scene,-120,310,'mountain_worktable',tableHeight).setOrigin(.5,0);
  board.add(table);
  // Cargo lies ON TOP of the horizontal rack. No front layer can cover its endpoints.
  board.add(art(scene,CARGO_X,950,'mountain_wool_cart',225).setOrigin(.5,1));
  this.actor=art(scene,ACTOR_X,ACTOR_FOOT,'npc_mountain_alpaca',ACTOR_HEIGHT).setOrigin(.5,1);board.add(this.actor);
  const values=data.rowOrder==='b_first'?[...data.lengths].reverse():[...data.lengths];
  values.forEach((value:number,i:number)=>{
   const width=value*UNIT,c=this.plank(value,LEFT, this.rows[i]);board.add(c);this.choices.set(value,c);
   // Input is centered on the actual wood; press never scales or moves endpoints horizontally.
   c.setSize(Math.max(width,64/ratio),Math.max(160,88/ratio));
   // Phaser normalizes Container input by adding displayOrigin (half its size).
   // Wood spans local x=0..width; center any extra touch padding around that wood.
   c.setInteractive(new Phaser.Geom.Rectangle(width/2,0,c.width,c.height),Phaser.Geom.Rectangle.Contains);
   if(c.input)c.input.cursor='pointer';
   let pointerId:number|undefined;
   const restore=()=>{if(pointerId!==undefined)c.setY(this.rows[i]);pointerId=undefined;};
   this.pressResets.push(restore);
   c.on('pointerdown',(pointer:Phaser.Input.Pointer)=>{if(this.o.locked())return;pointerId=pointer.id;if(!this.o.reduced)c.setY(this.rows[i]+4);});
   c.on('pointerout',restore);
   c.on('pointerup',(pointer:Phaser.Input.Pointer)=>{
    const accept=pointerId===pointer.id&&!this.o.locked();restore();if(!accept)return;
    this.selected=value;this.o.manipulated();soundService.playMaterial('wood');this.o.answer(value);
   });
   this.o.register(c);
  });
 }
 private pose(frame:'receive'|'place'){
  if(!this.alive())return;
  this.actor?.destroy();
  this.actor=framedArt(this.o.scene,ACTOR_X,ACTOR_FOOT,'npc_mountain_alpaca_actions',frame,ACTOR_HEIGHT).setOrigin(.5,1);
  this.o.board.add(this.actor);
 }
 private support(frame:'receive'|'place'){
  const scale=ACTOR_HEIGHT/862,anchor=frame==='receive'?[175,487]:[350,544];
  return {x:ACTOR_X+(anchor[0]-275)*scale,y:ACTOR_FOOT-ACTOR_HEIGHT+anchor[1]*scale-PLANK_HEIGHT/2};
 }
 private moveTo(x:number,y:number,duration:number){
  if(!this.moving?.active)return;
  if(this.o.reduced){this.moving.setPosition(x,y);return;}
  this.motions.push(this.o.scene.tweens.add({targets:this.moving,x,y,duration,ease:'Sine.easeInOut'}));
 }
 private finalCargo(){
  if(!this.alive()||!this.correct||!this.moving)return;
  this.stopMotions();this.pose('place');this.moving.setPosition(CARGO_X-this.selected!*UNIT/2,CARGO_Y);
  this.o.board.bringToTop(this.moving);
 }
 applyReducedMotion(){
  this.o.reduced=true;
  if(this.correct){this.finalCargo();this.feedbackGate?.delay(450,()=>{});}
 }
 feedback(correct:boolean,sequence?:FeedbackSequence){
  if(!sequence||this.selected===undefined)return;
  this.feedbackGate=sequence;this.correct=correct;
  const chosen=this.choices.get(this.selected);if(!chosen)return;
  if(!correct){
   if(!this.o.reduced)this.motions.push(this.o.scene.tweens.add({targets:chosen,y:chosen.y+4,duration:80,yoyo:true,repeat:2}));
   return;
  }
  const {scene,board,data}=this.o,max=Math.max(...data.lengths),min=Math.min(...data.lengths);
  const guides=scene.add.graphics();this.explanation=guides;board.add(guides);
  guides.lineStyle(4,0x5C3D2E,.8);
  for(const endpoint of [LEFT,LEFT+min*UNIT,LEFT+max*UNIT])guides.lineBetween(endpoint,this.rows[0]-55,endpoint,this.rows[1]+55);
  guides.fillStyle(0xFFE49E,.35);guides.fillRect(LEFT+min*UNIT,this.rows[data.rowOrder==='b_first'?data.lengths.indexOf(min):data.lengths.indexOf(max)]-34,(max-min)*UNIT,68);
  // Retain the original comparison silhouette while the real wood travels to the rack.
  const ghost=this.plank(this.selected,chosen.x,chosen.y).setAlpha(.2);board.add(ghost);
  this.moving=chosen;board.bringToTop(chosen);
  sequence.delay(700,()=>{
   if(!this.alive())return;
   this.pose('receive');const point=this.support('receive');
   board.bringToTop(chosen);this.moveTo(point.x-this.selected!*UNIT/2,point.y,220);
  });
  sequence.delay(930,()=>{
   if(!this.alive())return;
   this.pose('place');const point=this.support('place');
   board.bringToTop(chosen);this.moveTo(point.x-this.selected!*UNIT/2,point.y,180);
  });
  sequence.delay(1120,()=>{if(this.alive())this.moveTo(CARGO_X-this.selected!*UNIT/2,CARGO_Y,200);});
  // Independent finite deadline commits the visible final state even if a motion tween is destroyed.
  sequence.delay(1330,()=>this.finalCargo());
  sequence.delay(1780,()=>{});
 }
}
