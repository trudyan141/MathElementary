import { LessonScene } from './LessonScene';
import { art,framedArt,numberDisplay,mathSign } from '../ui/gameplayArt';
import { soundService } from '../services/audio';
import type Phaser from 'phaser';
export class FriendlyBossScene extends LessonScene {
 private boss!:Phaser.GameObjects.Image;
 private mushrooms=new Map<number,Phaser.GameObjects.Container>();
 private logs=new Map<number,Phaser.GameObjects.Image>();
 private blink?:Phaser.Time.TimerEvent;
 constructor(){super('03G','nf_010',['forest_spirit','forest_log','mushroom','forest_badge','leaf_particle','number_socket']);}
 protected renderQuestion(){
  const q=this.session.current,cx=this.scale.width/2;this.logs.clear();this.mushrooms.clear();this.blink?.remove();
  this.replaceBoss('idle');
  if(!this.reduced)this.blink=this.time.delayedCall(3800,()=>{if(!this.boss.active)return;this.replaceBoss('blink');this.blink=this.time.delayedCall(110,()=>{if(this.boss.active)this.replaceBoss('idle');});});
  const cleared=new Set(this.session.questions.filter(question=>!this.session.active.includes(question)||this.session.outcomes.get(question.id)===true).map(question=>Number(question.data.step)));
  [1,2,3].forEach(step=>{const leaf=art(this,cx+(step-2)*120,225,'leaf_particle',65).setAlpha(cleared.has(step)?1:.35);if(!cleared.has(step))this.logs.set(step,art(this,cx+660,380+(step-1)*135,'forest_log',100).setDisplaySize(300,100));});
  if(q.kind==='boss-count'){
   for(let i=0;i<q.moves;i++){const token=this.add.container(cx-250+(i%4)*200,350+Math.floor(i/4)*190);token.add(art(this,0,0,'mushroom',115));this.mushrooms.set(i,token);if(this.session.moved.has(i)){token.setAlpha(.45);continue;}
    let down:number|undefined;token.setSize(190,260).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>down=p.id).on('pointerup',(p:Phaser.Input.Pointer)=>{if(down!==p.id)return;down=undefined;this.countMushroom(i);});
   }if(this.session.moved.size===q.moves)this.showChoices();
  }else{
   const formula=String(q.kind==='boss-add'?q.data.formula:q.data.statement);
   const values=(formula.match(/\d+/g)||[]).slice(0,2).map(Number);this.stage.add(numberDisplay(this,-170,470,values[0],105));this.stage.add(numberDisplay(this,160,470,values[1],105));
   if(q.kind==='boss-add')this.stage.add(mathSign(this,0,470,'+',80));else this.stage.add(art(this,0,470,'number_socket',110));this.showChoices();
  }
 }
 private countMushroom(index:number){if(!this.session.move(index))return;const token=this.mushrooms.get(index)!;token.disableInteractive().setAlpha(.45);token.add(numberDisplay(this,0,-65,this.session.moved.size,45));soundService.playPop();if(this.session.moved.size===this.session.current.moves)this.showChoices();this.resetHint();}
 protected interactionKey(e:KeyboardEvent){if(this.session.current.kind!=='boss-count'||this.session.moved.size>=this.session.current.moves)return false;const index=Number(e.key)-1;if(index>=0&&index<this.session.current.moves)this.countMushroom(index);return true;}
 protected hintPoint(){if(this.session.current.kind!=='boss-count'||this.session.moved.size>=this.session.current.moves)return super.hintPoint();const token=[...this.mushrooms.entries()].find(([id])=>!this.session.moved.has(id))?.[1];return token?{x:token.x,y:token.y}:super.hintPoint();}
 private replaceBoss(frame:string){if(this.boss){this.tweens.killTweensOf(this.boss);this.boss.destroy();}this.boss=framedArt(this,this.scale.width/2-570,720,'forest_spirit',frame,460).setOrigin(.5,1);if(!this.reduced&&frame!=='blink'){const sx=this.boss.scaleX,sy=this.boss.scaleY;this.tweens.add({targets:this.boss,scaleX:sx*1.012,scaleY:sy*.99,duration:1600,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});}}
 private showChoices(){if(this.options.length)return;this.session.current.options.forEach((value,index)=>this.choice(value,this.scale.width/2+(index-1)*230,900));}
 protected afterAnswer(correct:boolean){
  this.blink?.remove();if(!correct)return;this.replaceBoss(this.session.finished?'offer':'smile');
  const accepted=this.session.active[this.session.index-1];
  if(accepted.kind!=='boss-count'&&accepted.kind!=='boss-add'){this.stage.add(mathSign(this,0,470,String(accepted.expected),64));this.feedback?.delay(1100,()=>{});}
  const step=Number(this.session.active[this.session.index-1].data.step),log=this.logs.get(step);
  if(log){if(this.reduced)log.destroy();else this.feedback!.tween({targets:log,x:log.x+220,y:log.y-130,alpha:0,duration:650,onComplete:()=>log.destroy()});}
  if(this.session.finished&&!this.practice&&[...this.session.outcomes.values()].every(Boolean)){const badge=art(this,this.scale.width/2-570,430,'forest_badge',115);if(!this.reduced)this.feedback!.tween({targets:badge,x:this.scale.width*.13,y:790,duration:700,ease:'Sine.easeInOut'});}
 }
}
