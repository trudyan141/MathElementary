import { LessonScene } from './LessonScene';
import { art,framedArt,numberDisplay } from '../ui/gameplayArt';
import { placeGesture } from '../ui/placeGesture';
import type { LessonAnswer } from '../models/lessonSession';
import type Phaser from 'phaser';
export class NumberLineScene extends LessonScene {
 private stones:Phaser.GameObjects.Container[]=[];
 constructor(){super('03B','nf_008',['number_stone','forest_stream']);this.answerDelay=1850;}
 protected extraArt(){return [this.heroId+'_jump_land'];}
 protected renderQuestion(){
  const q=this.session.current,cx=this.scale.width/2,sequence=q.data.sequence as (number|null)[];this.stones=[];
  this.stage.add(art(this,0,670,'forest_stream',290).setDisplaySize(1350,290));
  sequence.forEach((value,index)=>{const stone=this.add.container(cx+(index-1.5)*300,650);stone.add(framedArt(this,0,0,'number_stone','idle',155));if(value!==null)stone.add(numberDisplay(this,0,-12,value,65));this.stones.push(stone);});
  const target=this.stones[sequence.indexOf(null)];
  q.options.forEach((value,index)=>{const tile=this.add.container(cx+(index-1)*260,910);tile.add([framedArt(this,0,0,'number_stone','idle',130),numberDisplay(this,0,-8,Number(value),65)]);this.options.push(tile);placeGesture(this,tile,target,()=>{this.answer(value);return value===q.expected;},this.reduced);});
 }
 protected draw(){super.draw();this.hero.x=this.stones[0].x;this.hero.y=595;this.nene.x=this.hero.x-150;this.nene.y=560;}
 applyReducedMotion(){super.applyReducedMotion();if(this.reduced&&this.session.finished&&this.hero){this.hero.x=this.stones.at(-1)!.x;this.hero.y=595;this.nene.x=this.hero.x-150;this.nene.y=555;}}
 protected afterAnswer(correct:boolean){
  if(!correct)return;const missing=(this.session.active[this.session.index-1].data.sequence as unknown[]).indexOf(null);this.stones[missing].add(numberDisplay(this,0,-12,Number(this.session.active[this.session.index-1].expected),65));
  if(this.reduced){this.hero.x=this.stones.at(-1)!.x;this.nene.x=this.hero.x-150;return;}
  const jump=(index:number)=>{
   if(this.reduced){this.hero.x=this.stones.at(-1)!.x;this.hero.y=595;this.nene.x=this.hero.x-150;this.nene.y=555;return;}if(index>=this.stones.length)return;const start=this.hero.x,end=this.stones[index].x,t={p:0};this.hero.destroy();this.hero=framedArt(this,start,595,this.heroId+'_jump_land','jump',265).setOrigin(.5,1);
   this.tweens.add({targets:t,p:1,duration:480,ease:'Sine.easeInOut',onUpdate:()=>{this.hero.x=start+(end-start)*t.p;this.hero.y=595-180*4*t.p*(1-t.p);this.nene.x=this.hero.x-150;this.nene.y=this.hero.y-40;},onComplete:()=>{
    this.hero.destroy();this.hero=framedArt(this,end,595,this.heroId+'_jump_land','land',255).setOrigin(.5,1);const stone=this.stones[index];stone.list[0].destroy();stone.addAt(framedArt(this,0,0,'number_stone','land',135),0);
    const dust=art(this,end,615,'chibi_star_sparkle',32);this.tweens.add({targets:dust,y:590,alpha:0,duration:220,onComplete:()=>dust.destroy()});this.tweens.add({targets:stone,scaleX:1.05,scaleY:.93,duration:100,yoyo:true});this.time.delayedCall(100,()=>{if(stone.active){stone.list[0].destroy();stone.addAt(framedArt(this,0,0,'number_stone','settled',155),0);}jump(index+1);});
   }});
  };jump(1);
 }
}
