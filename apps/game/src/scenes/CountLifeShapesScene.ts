import Phaser from 'phaser';
import {LessonScene} from './LessonScene';
import {art,numberDisplay} from '../ui/gameplayArt';
import {soundService} from '../services/audio';
import {LIFE_SCREEN_ID,lifeQuestions,validateLife,type LifeShape} from '../../../../packages/shared-types/src/count-life-shapes';

/** Counts one audited shape class among everyday objects on a storybook display board. */
export class CountLifeShapesScene extends LessonScene {
 private choiceViews=new Map<number,Phaser.GameObjects.Container>();private objectViews=new Map<string,Phaser.GameObjects.Image>();
 private focusMarks:Phaser.GameObjects.Image[]=[];private focused=-1;private selected?:number;private answerPending=false;private asked!:LifeShape;
 constructor(){super(LIFE_SCREEN_ID,'mg_life_shapes',['number_tile','icon_star','wooden_sign']);}
 protected extraArt(){return validateLife(this.level.gameplayData).objects.map(o=>o.assetId);}
 protected renderQuestion(){
  this.choiceViews.clear();this.objectViews.clear();this.focusMarks=[];this.focused=-1;this.answerPending=false;this.selected=undefined;
  const data=validateLife(this.session.current.data),question=lifeQuestions(this.level.levelId,data).find(q=>q.id===this.session.current.id)!;this.asked=question.shape;
  const cx=this.scale.width/2,cy=500;art(this,cx,cy,'wooden_sign',570);
  const cols=data.objects.length<=8?4:6,rows=Math.ceil(data.objects.length/cols),cellX=178,cellY=155;
  let state=data.layoutSeed>>>0;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
  const positions=data.objects.map((_,i)=>({x:cx+(i%cols-(Math.min(cols,data.objects.length-Math.floor(i/cols)*cols)-1)/2)*cellX+(rand()-.5)*28,y:cy+(Math.floor(i/cols)-(rows-1)/2)*cellY+(rand()-.5)*24,angle:(rand()-.5)*12}));
  data.objects.map((o,i)=>({o,p:positions[i]})).sort((a,b)=>a.p.y-b.p.y).forEach(({o,p})=>this.objectViews.set(o.objectId,art(this,p.x,p.y,o.assetId,112).setAngle(p.angle)));
  // Use the session's shuffled options. Rebuilding lifeQuestions here restored
  // the canonical [lower, correct, higher] order and pinned the answer center.
  this.session.current.options.forEach((answer,index)=>{
   const value=answer as number,view=this.add.container(cx+(index-1)*410,860);view.add(art(this,0,0,'number_tile',200));view.add(numberDisplay(this,0,0,value,87));
   const mark=art(this,0,-130,'icon_star',36).setVisible(false);view.add(mark);this.focusMarks.push(mark);view.setSize(Math.max(340,64/(this.scale.displaySize.width/this.scale.width)),Math.max(230,88/(this.scale.displaySize.width/this.scale.width))).setInteractive({useHandCursor:true});
   let down:{id:number;x:number;y:number}|undefined;view.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.answerPending)return;down={id:p.id,x:p.x,y:p.y};soundService.unlock();soundService.playPop();this.resetHint();if(!this.reduced)this.tweens.add({targets:view,scaleX:1.1,scaleY:.9,duration:120,yoyo:true,ease:'Back.easeOut'});});view.on('pointerout',()=>{down=undefined;this.tweens.killTweensOf(view);view.setScale(1);});view.on('pointerup',(p:Phaser.Input.Pointer)=>{const tap=down?.id===p.id&&Math.hypot(p.x-down.x,p.y-down.y)*this.scale.displaySize.width/this.scale.width<12;down=undefined;if(tap)this.select(value);});
   this.options.push(view);this.choiceViews.set(value,view);
  });
 }
 private select(value:number){if(this.answerPending||this.settled||!this.choiceViews.has(value))return;this.selected=value;this.answerPending=true;this.answer(value);}
 protected interactionKey(e:KeyboardEvent){if(e.repeat||this.answerPending)return true;if(['ArrowRight','ArrowDown','Tab','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();this.focused=(this.focused+(['ArrowLeft','ArrowUp'].includes(e.key)?2:1)+3)%3;this.focusMarks.forEach((m,i)=>m.setVisible(i===this.focused));return true;}if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.focused>=0)this.select(this.session.current.options[this.focused] as number);return true;}const i=Number(e.key)-1;if(i>=0&&i<3){soundService.unlock();this.select(this.session.current.options[i] as number);return true;}return false;}
 protected afterAnswer(correct:boolean){this.focusMarks.forEach(m=>m.setVisible(false));const selected=this.choiceViews.get(this.selected!);if(!selected)return;if(!correct){if(!this.reduced)this.feedback!.tween({targets:selected,x:selected.x+8,duration:80,yoyo:true,repeat:2});return;}const matching=validateLife(this.level.gameplayData).objects.filter(o=>o.shapeClass===this.asked).map(o=>this.objectViews.get(o.objectId)!).filter(Boolean);const sparkle=art(this,this.scale.width/2,300,'chibi_star_sparkle',90);if(!this.reduced){this.feedback!.tween({targets:selected,scaleX:1.1,scaleY:.92,duration:160,yoyo:true,ease:'Back.easeOut'});this.feedback!.tween({targets:sparkle,alpha:0,y:sparkle.y-35,duration:500,onComplete:()=>sparkle.destroy()});}
  if(!this.reduced)for(const object of matching){const scaleX=object.scaleX,scaleY=object.scaleY;this.feedback!.tween({targets:object,scaleX:scaleX*1.5,scaleY:scaleY*1.5,duration:220,yoyo:true,ease:'Sine.easeOut'});}
 }
 protected hintPoint(){return {x:this.scale.width/2,y:180};}
}
