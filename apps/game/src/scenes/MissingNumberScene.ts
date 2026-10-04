import { LessonScene } from './LessonScene';
import { art,framedArt,numberDisplay,mathSign } from '../ui/gameplayArt';
import { placeGesture } from '../ui/placeGesture';
import type Phaser from 'phaser';
export class MissingNumberScene extends LessonScene {
 private bear!:Phaser.GameObjects.Image;
 constructor(){super('03E','nf_009',['bear_npc','hedgehog_npc','pear','number_tile','number_socket','wicker_basket']);}
 protected renderQuestion(){
  const q=this.session.current,cx=this.scale.width/2,left=Number(q.data.bearPears),right=Number(q.data.hedgehogPears);
  this.bear=framedArt(this,cx-420,610,'bear_npc','idle',305).setOrigin(.5,1);art(this,cx+400,610,'hedgehog_npc',235).setOrigin(.5,1);
  [left,right].forEach((count,index)=>{const x=cx+(index?350:-350);art(this,x,660,'wicker_basket',180);for(let i=0;i<count;i++)art(this,x+(i-(count-1)/2)*55,615-(i%2)*20,'pear',65);});
  [[-420,left],[-40,right]].forEach(([x,value])=>{this.stage.add(art(this,x,260,'number_tile',140));this.stage.add(numberDisplay(this,x,260,value,78));});
  this.stage.add(mathSign(this,-230,260,'+',75));this.stage.add(mathSign(this,155,260,'=',75));
  const target=this.add.container(cx+370,260);target.add(art(this,0,0,'number_socket',155));
  q.options.forEach((value,index)=>{const tile=this.add.container(cx+(index-1)*240,900);tile.add([art(this,0,0,'number_tile',145),numberDisplay(this,0,0,Number(value),78)]);this.options.push(tile);placeGesture(this,tile,target,()=>{if(this.session.current!==q)return false;this.answer(value);if(value===q.expected)target.add(numberDisplay(this,0,0,Number(value),78));return value===q.expected;},this.reduced);});
 }
 protected afterAnswer(correct:boolean){if(!correct)return;this.feedback?.delay(1100,()=>{});this.bear.destroy();this.bear=framedArt(this,this.scale.width/2-420,610,'bear_npc','wave',305).setOrigin(.5,1);if(!this.reduced){const glow=art(this,this.scale.width/2+370,260,'chibi_star_sparkle',75);this.feedback!.tween({targets:glow,x:this.scale.width/2-420,y:500,alpha:0,duration:600,onComplete:()=>glow.destroy()});}}

}
