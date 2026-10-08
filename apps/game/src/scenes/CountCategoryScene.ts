import Phaser from 'phaser';
import {LessonScene} from './LessonScene';
import {art,numberDisplay} from '../ui/gameplayArt';
import {soundService} from '../services/audio';
import {categoryLayout} from '../models/categoryLayout';
import {CATEGORY_SCREEN_ID,categoryObjects,validateCategories,type CategoryObject} from '../../../../packages/shared-types/src/count-category';

/** One basket, all objects, one spoken category question and three direct answers. */
export class CountCategoryScene extends LessonScene {
 private tokenViews=new Map<string,Phaser.GameObjects.Container>();
 private objects:CategoryObject[]=[];private choiceViews=new Map<number,Phaser.GameObjects.Container>();
 private answerPending=false;private focused=-1;private selected?:number;private askedGroup='';
 private focusMarks:Phaser.GameObjects.Image[]=[];
 constructor(){super(CATEGORY_SCREEN_ID,'mg_categories',['number_tile','icon_star','wicker_basket']);}
 protected extraArt(){return [...validateCategories(this.level.gameplayData).groups.map(g=>g.assetId),...(this.level.gameplayData.solidInventoryVersion===1?['shape_city_path_tile_v1']:[])];}
 protected backgroundArtKey(){return this.level.gameplayData.solidInventoryVersion===1?'shape_city_path_tile_v1':super.backgroundArtKey();}
 protected renderQuestion(){
  this.choiceViews.clear();this.tokenViews.clear();this.focusMarks=[];this.answerPending=false;this.focused=-1;this.selected=undefined;
  const d=validateCategories(this.session.current.data);this.askedGroup=this.session.current.data.groupId as string;
  this.objects=categoryObjects(d);const layout=categoryLayout(this.scale.width,this.scale.displaySize.width,this.objects.length,d.layoutSeed);
  if(!d.solidInventoryVersion)art(this,layout.basket.x,layout.basket.y,'wicker_basket',layout.basket.height);
  this.objects.map((o,i)=>({o,pos:layout.slots[i]})).sort((a,b)=>a.pos.y-b.pos.y).forEach(({o,pos})=>{
   const view=this.add.container(pos.x,pos.y);view.add(art(this,0,0,o.assetId,layout.tokenSize).setAngle(pos.angle));
   if(d.solidInventoryVersion===1){const mark=art(this,0,-layout.tokenSize*.55,'icon_star',30).setVisible(false);view.add(mark);this.bindTap(view,Math.max(150,layout.tokenSize),Math.max(200,layout.tokenSize),()=>mark.setVisible(!mark.visible));}
   // Static countable objects: no marks, counters, hidden pages or second click step.
   this.tokenViews.set(o.objectId,view);
  });
  layout.answers.forEach((slot,i)=>{
   const value=this.session.current.options[i] as number,view=this.add.container(slot.x,slot.y);
   view.add(art(this,0,0,'number_tile',200));view.add(numberDisplay(this,0,0,value,87));
   const mark=art(this,0,-130,'icon_star',36).setVisible(false);view.add(mark);this.focusMarks.push(mark);
   this.bindTap(view,slot.hitWidth,slot.hitHeight,()=>this.select(value));this.choiceViews.set(value,view);this.options.push(view);
  });
 }
 private bindTap(view:Phaser.GameObjects.Container,w:number,h:number,action:()=>void){
  view.setSize(w,h).setInteractive({useHandCursor:true});let down:{id:number;x:number;y:number}|undefined;
  view.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.answerPending||this.settled)return;down={id:p.id,x:p.x,y:p.y};soundService.unlock();soundService.playPop();this.resetHint();if(!this.reduced)this.tweens.add({targets:view,scaleX:1.08,scaleY:.92,duration:110,yoyo:true,ease:'Back.easeOut'});});
  view.on('pointerout',()=>{down=undefined;this.tweens.killTweensOf(view);view.setScale(1);});
  view.on('pointerup',(p:Phaser.Input.Pointer)=>{const tap=down?.id===p.id&&Math.hypot(p.x-down.x,p.y-down.y)*this.scale.displaySize.width/this.scale.width<12;down=undefined;if(tap&&!this.answerPending&&!this.settled)action();});
 }
 private select(value:number){
  if(this.answerPending||this.settled||this.session.finished||!this.choiceViews.has(value))return;
  this.selected=value;this.answerPending=true;this.answer(value);
 }
 protected interactionKey(e:KeyboardEvent){
  if(e.repeat||this.answerPending||this.session.finished)return true;
  if(['ArrowRight','ArrowDown','Tab','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();this.focused=(this.focused+(['ArrowLeft','ArrowUp'].includes(e.key)?2:1)+3)%3;this.focusMarks.forEach((m,i)=>m.setVisible(i===this.focused));return true;}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.focused>=0)this.select(this.session.current.options[this.focused] as number);return true;}
  const i=Number(e.key)-1;if(i>=0&&i<3){soundService.unlock();this.select(this.session.current.options[i] as number);return true;}return false;
 }
 protected afterAnswer(correct:boolean){
  this.focusMarks.forEach(m=>m.setVisible(false));const view=this.choiceViews.get(this.selected!);
  if(!correct){if(!this.reduced)this.feedback!.tween({targets:view,x:view!.x+8,duration:80,yoyo:true,repeat:2});return;}
  if(!this.reduced)this.feedback!.tween({targets:[view!,...this.objects.filter(o=>o.groupId===this.askedGroup).map(o=>this.tokenViews.get(o.objectId)!)],scaleX:1.08,scaleY:.92,duration:160,yoyo:true,ease:'Back.easeOut'});
  const sparkle=art(this,view!.x,view!.y-140,'chibi_star_sparkle',90);
  if(!this.reduced)this.feedback!.tween({targets:sparkle,y:sparkle.y-40,alpha:0,duration:500,onComplete:()=>sparkle.destroy()});
 }
 protected hintPoint(){return {x:this.scale.width/2,y:860};}
}
