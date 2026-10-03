import Phaser from 'phaser';
import {LessonScene} from './LessonScene';
import {art,numberDisplay} from '../ui/gameplayArt';
import {soundService} from '../services/audio';
import {matchCards,validateMatchGroups,type MatchCard} from '../../../../packages/shared-types/src/match-groups';

/** Connect each countable group to its number card by tapping the group, then a card. */
export class MatchGroupsScene extends LessonScene {
 private cards:MatchCard[]=[];private cardViews=new Map<string,Phaser.GameObjects.Container>();private cardSelectionDots=new Map<string,Phaser.GameObjects.Image>();private groupViews=new Map<string,Phaser.GameObjects.Container>();private groupBackplates=new Map<string,Phaser.GameObjects.Image>();private groupSelectionDots=new Map<string,Phaser.GameObjects.Image>();
 private connectionViews=new Map<string,Phaser.GameObjects.GameObject[]>();
 private links=new Map<string,string>();private activeGroup?:string;private chosen?:string;private focused=0;private focusMarks:Phaser.GameObjects.Image[]=[];private rows:{groupId:string;assetId:string;count:number}[]=[];
 constructor(){super('03R','mg_match_groups',['number_tile','wooden_sign','icon_star','math_rope_segment','math_rope_joint']);}
 init(data:Parameters<LessonScene['init']>[0]={}){
  super.init(data);
  this.cards=[];this.cardViews.clear();this.cardSelectionDots.clear();this.groupViews.clear();this.groupBackplates.clear();this.groupSelectionDots.clear();
  this.connectionViews.clear();this.links.clear();this.activeGroup=undefined;this.chosen=undefined;this.focused=0;this.focusMarks=[];this.rows=[];
 }
 protected extraArt(){const d=validateMatchGroups(this.level.gameplayData);return [...d.groups.map(g=>g.assetId)];}
 protected gameplayHeroLayout(width:number){return {x:width*.065,size:225};}
 protected renderQuestion(){
  const d=validateMatchGroups(this.session.current.data);this.cards=matchCards(d);this.rows=d.groups;this.activeGroup=this.session.current.data.groupId as string;this.chosen=undefined;this.groupViews.clear();this.groupBackplates.clear();this.groupSelectionDots.clear();this.cardViews.clear();this.cardSelectionDots.clear();this.connectionViews.clear();this.focusMarks=[];
  const {width,height}=this.scale,cx=width/2;
  const artScale=Math.min(1,width/1600),boardWidth=Math.min(1550,width*.86);
  art(this,cx,height*.49,'wooden_sign',boardWidth/1.82);
  const top=height*.30,step=Math.min(150,height*.18),left=cx-width*.20,right=cx+width*.25,groupWidth=Math.min(650,width*.38),groupHitHeight=Math.max(88,Math.min(122,step-10));
  this.rows.forEach((g,i)=>{
   const y=top+i*step,view=this.add.container(left,y);this.groupViews.set(g.groupId,view);
   const selected=g.groupId===this.activeGroup,assigned=this.links.has(g.groupId);
   const bg=this.add.image(0,0,'number_tile').setDisplaySize(groupWidth,groupHitHeight).setAlpha(selected?.42:assigned?.65:.22);view.add(bg);this.groupBackplates.set(g.groupId,bg);
   const columns=Math.min(5,g.count),fruitRows=Math.ceil(g.count/5);
   for(let n=0;n<g.count;n++){
    const col=n%5,row=Math.floor(n/5),rowCount=Math.min(columns,g.count-row*5);
    const x=(col-(rowCount-1)/2)*82*artScale,yoff=(row-(fruitRows-1)/2)*48*artScale;
    view.add(art(this,x,yoff,g.assetId,48*artScale).setAngle(((n*17+i*13)%19)-9));
   }
   const marker=art(this,groupWidth/2-10,0,'math_rope_joint',44).setVisible(selected);view.add(marker);this.groupSelectionDots.set(g.groupId,marker);
   view.setSize(groupWidth,groupHitHeight).setInteractive({useHandCursor:true});
   view.on('pointerdown',()=>{if(this.settled||this.session.current.data.groupId!==g.groupId)return;soundService.unlock();soundService.playPop();this.activeGroup=g.groupId;this.rows.forEach(row=>{const isSelected=row.groupId===g.groupId;this.groupBackplates.get(row.groupId)?.setAlpha(isSelected?.42:this.links.has(row.groupId)?.65:.22);this.groupSelectionDots.get(row.groupId)?.setVisible(isSelected);});this.cardSelectionDots.forEach(dot=>dot.setVisible(false));});
  });
  const shuffled=[...this.cards];let seed=d.layoutSeed>>>0;for(let i=shuffled.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
  shuffled.forEach((card,i)=>{
   const x=right,y=top+i*step,view=this.add.container(x,y);view.add(art(this,0,0,'number_tile',184*artScale).setDisplaySize(184*artScale,112*artScale));view.add(numberDisplay(this,0,0,card.value,68*artScale));
   const selectionDot=art(this,-88*artScale,0,'math_rope_joint',42*artScale).setVisible(false);view.add(selectionDot);this.cardSelectionDots.set(card.cardId,selectionDot);
   const mark=art(this,0,-75,'icon_star',34).setVisible(false);view.add(mark);this.focusMarks.push(mark);
   view.setSize(190*artScale,Math.max(88,112*artScale)).setInteractive({useHandCursor:true});view.on('pointerdown',()=>{if(this.session.current.options.includes(card.cardId))this.pickCard(card.cardId);});this.cardViews.set(card.cardId,view);this.options.push(view);
   if([...this.links.values()].includes(card.cardId)&&d.reusePolicy==='unique_slot')view.setAlpha(.45).disableInteractive();
  });
  this.rows.forEach((g,i)=>{const cardId=this.links.get(g.groupId),card=cardId?this.cardViews.get(cardId):undefined;if(card)this.drawLink(g.groupId,cardId!,left+groupWidth/2-8,top+i*step,card.x-card.width/2+8,card.y,false);});
  this.focused=0;this.focusMarks[this.focused]?.setVisible(true);
 }
 protected renderNextQuestion(){
  this.activeGroup=this.session.current.data.groupId as string;this.chosen=undefined;this.refreshQuestionPrompt();this.resetActorPoses();
  this.rows.forEach(row=>{const active=row.groupId===this.activeGroup;this.groupBackplates.get(row.groupId)?.setAlpha(active?.42:this.links.has(row.groupId)?.65:.22);this.groupSelectionDots.get(row.groupId)?.setVisible(active);});
  this.cardSelectionDots.forEach(dot=>dot.setVisible(false));this.focusMarks.forEach(mark=>mark.setVisible(false));
  this.cards=matchCards(validateMatchGroups(this.session.current.data));this.focused=0;this.focusMarks[this.focused]?.setVisible(true);
  const d=validateMatchGroups(this.session.current.data);this.options=[];
  this.cards.forEach(card=>{const view=this.cardViews.get(card.cardId);if(!view)return;const used=d.reusePolicy==='unique_slot'&&[...this.links.values()].includes(card.cardId);if(used)view.disableInteractive().setAlpha(.45);else {view.setAlpha(1).setInteractive({useHandCursor:true});this.options.push(view);}});
 }
 private pickCard(cardId:string){
  if(this.settled||!this.session.current.options.includes(cardId))return;
  if(!this.activeGroup)this.activeGroup=this.session.current.data.groupId as string;
  if(this.activeGroup!==this.session.current.data.groupId)return;
  const d=validateMatchGroups(this.session.current.data);if(d.reusePolicy==='unique_slot'&&[...this.links.values()].includes(cardId))return;
  soundService.unlock();soundService.playPop();this.chosen=cardId;this.links.set(this.activeGroup,cardId);const group=this.rows.find(g=>g.groupId===this.activeGroup)!;
  const cx=this.scale.width/2,groupWidth=Math.min(650,this.scale.width*.38),left=cx-this.scale.width*.20,y=this.groupViews.get(group.groupId)!.y,card=this.cardViews.get(cardId)!;
  const selectionDot=this.cardSelectionDots.get(cardId);if(selectionDot){selectionDot.setVisible(true);if(!this.reduced)this.tweens.add({targets:selectionDot,scaleX:selectionDot.scaleX*1.2,scaleY:selectionDot.scaleY*1.2,duration:130,yoyo:true,ease:'Back.easeOut'});}
  this.drawLink(group.groupId,cardId,left+groupWidth/2-8,y,card.x-card.width/2+8,card.y,true);this.answer(cardId);
 }
 private drawLink(groupId:string,cardId:string,x1:number,y1:number,x2:number,y2:number,animate:boolean){
  const distance=Phaser.Math.Distance.Between(x1,y1,x2,y2),bend=Math.min(54,distance*.12),curve=new Phaser.Curves.CubicBezier(
   new Phaser.Math.Vector2(x1,y1),new Phaser.Math.Vector2(x1+distance*.34,y1+bend),
   new Phaser.Math.Vector2(x2-distance*.34,y2-bend),new Phaser.Math.Vector2(x2,y2));
  const rope=this.add.graphics().setDepth(4),draw=(end:number)=>{rope.clear();rope.lineStyle(28,0x2b211c,.96);rope.beginPath();const segments=Math.max(2,Math.ceil(36*end));for(let i=0;i<=segments;i++){const point=curve.getPoint(end*i/segments);if(i===0)rope.moveTo(point.x,point.y);else rope.lineTo(point.x,point.y);}rope.strokePath();};
  draw(1);
  const joint1=art(this,x1,y1,'math_rope_joint',36).setDepth(5),joint2=art(this,x2,y2,'math_rope_joint',36).setDepth(5);
  if(animate&&!this.reduced){draw(0);this.tweens.add({targets:{progress:0},progress:1,duration:320,ease:'Cubic.easeOut',onUpdate:(_t,target:{progress:number})=>draw(target.progress)});}
  rope.setData('groupId',groupId);rope.setData('cardId',cardId);joint1.setData('groupId',groupId);joint1.setData('cardId',cardId);joint2.setData('groupId',groupId);joint2.setData('cardId',cardId);this.connectionViews.set(groupId,[rope,joint1,joint2]);
 }
 protected interactionKey(e:KeyboardEvent){
  if(e.repeat||this.settled)return true;
  if(['ArrowRight','ArrowDown','Tab','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();this.focused=(this.focused+(['ArrowLeft','ArrowUp'].includes(e.key)?this.cards.length-1:1))%this.cards.length;this.focusMarks.forEach((m,i)=>m.setVisible(i===this.focused));return true;}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.cards[this.focused])this.pickCard(this.cards[this.focused].cardId);return true;}
  const n=Number(e.key)-1;if(n>=0&&n<this.cards.length){this.focused=n;this.pickCard(this.cards[n].cardId);return true;}return false;
 }
 protected afterAnswer(correct:boolean){
  if(!correct){if(this.chosen){this.links.delete(this.activeGroup!);this.connectionViews.get(this.activeGroup!)?.forEach(view=>view.destroy());this.connectionViews.delete(this.activeGroup!);this.cardSelectionDots.get(this.chosen)?.setVisible(false);const card=this.cardViews.get(this.chosen);if(card&&!this.reduced)this.feedback!.tween({targets:card,x:card.x+8,duration:80,yoyo:true,repeat:2});}return;}
  const selectedDot=this.groupSelectionDots.get(this.activeGroup!);if(selectedDot&&!this.reduced)this.feedback!.tween({targets:selectedDot,scaleX:selectedDot.scaleX*1.2,scaleY:selectedDot.scaleY*1.2,duration:150,yoyo:true,ease:'Back.easeOut'});
  const sparkle=art(this,this.scale.width/2,this.scale.height*.25,'chibi_star_sparkle',82);if(!this.reduced)this.feedback!.tween({targets:sparkle,y:sparkle.y-28,alpha:0,duration:450,onComplete:()=>sparkle.destroy()});else sparkle.destroy();
 }
 protected hintPoint(){return {x:this.scale.width*.62,y:this.scale.height*.5};}
}
