import { LessonScene } from './LessonScene';
import { art,framedArt,numberDisplay,mathSign } from '../ui/gameplayArt';
import { placeGesture } from '../ui/placeGesture';
import { propOverlap } from '../ui/dropGeometry';
import type Phaser from 'phaser';
import { soundService } from '../services/audio';
export class DragDropScene extends LessonScene {
 private moveHomes=new Map<number,{x:number;y:number}>();private moveActions=new Map<number,()=>void>();private selectedMove?:number;private riverConfirm?:()=>void;private riverFeedbackTargets:Phaser.GameObjects.Container[]=[];
 constructor(){super('03A','nf_005',['wicker_basket','white_rabbit_npc','tree_apple','carrot']);}
 protected extraArt(){return this.level?.gameplayData.deliveryContext==='river_gift'?(this.level.gameplayData.deliveryVersion===2?['npc_river_duck_hold_apple_basket']:['npc_river_duck','npc_river_otter']):[];}
 protected renderQuestion(){
  this.riverConfirm=undefined;this.riverFeedbackTargets=[];
  if(this.session.current.data.deliveryContext==='river_gift'){if(this.session.current.data.deliveryVersion===2)this.renderSimpleGift();else this.renderRiverGift();return;}
  this.moveHomes.clear();this.moveActions.clear();this.selectedMove=undefined;const q=this.session.current,d=q.data,cx=this.scale.width/2,remove=q.kind==='remove',initial=Number(d.initialCount),change=q.moves,key=remove?'carrot':'tree_apple';
  const target=this.add.container(cx+340,520);
  target.add(art(this,0,0,remove?'white_rabbit_npc':'wicker_basket',remove?350:190));
  if(remove){
   const basket=this.add.container(cx-280,560);basket.add(art(this,0,0,'wicker_basket',190));
   // Rabbit receives carrots in a small basket beside its paws, above its feet.
   target.add(art(this,-120,80,'wicker_basket',120));
  }
  const total=remove?change:initial+change,cols=Math.min(4,Math.max(1,total));
  const placedPoint=(index:number)=>({x:(index%cols-(cols-1)/2)*60+(remove?-120:0),y:(remove?48:-35)-Math.floor(index/cols)*37});
  const addPlaced=(index:number)=>{const point=placedPoint(index);target.add(art(this,point.x,point.y,key,remove?78:84));};
  if(!remove)for(let i=0;i<initial;i++)addPlaced(i);
  const count=remove?initial:change;
  for(let i=0;i<count;i++){
   if(this.session.moved.has(i)){addPlaced(remove?[...this.session.moved].indexOf(i):initial+[...this.session.moved].indexOf(i));continue;}
   const sourceCols=remove?Math.min(4,initial):Math.min(4,change);
   const token=this.add.container((remove?cx-280:cx-350)+(i%sourceCols-(sourceCols-1)/2)*100,remove?525-Math.floor(i/sourceCols)*45:780+Math.floor(i/sourceCols)*105);
   this.moveHomes.set(i,{x:token.x,y:token.y});token.add(art(this,0,0,key,remove?100:112));
   const gesture=placeGesture(this,token,target,()=>{if(!this.session.move(i))return false;addPlaced(remove?this.session.moved.size-1:initial+this.session.moved.size-1);soundService.playPop();this.refreshNumbers();this.resetHint();return true;},this.reduced,{width:remove?480:360,height:remove?350:210});this.moveActions.set(i,()=>gesture.commit());
  }
  this.stage.add(numberDisplay(this,-160,240,initial,75));this.stage.add(mathSign(this,0,240,remove?'-':'+',65));this.stage.add(numberDisplay(this,160,240,change,75));this.stage.add(mathSign(this,285,240,'=',65));
  this.refreshNumbers();
 }
 protected interactionKey(e:KeyboardEvent){
  if(this.session.current.data.deliveryContext==='river_gift'&&this.session.current.data.deliveryVersion!==2){
   if(this.session.current.kind==='river-remainder')return false;
   if(e.key==='Enter'){this.riverConfirm?.();return true;}
   const id=e.key==='0'?9:Number(e.key)-1;this.moveActions.get(id)?.();return true;
  }if(this.session.moved.size>=this.session.current.moves)return false;const index=Number(e.key)-1;if(this.moveActions.has(index)&&!this.session.moved.has(index))this.selectedMove=index;if(e.key==='Enter'&&this.selectedMove!==undefined){this.moveActions.get(this.selectedMove)?.();this.selectedMove=undefined;}return true;}
 protected hintPoint(){if(this.session.moved.size>=this.session.current.moves)return super.hintPoint();const index=[...this.moveActions.keys()].find(i=>!this.session.moved.has(i));return index===undefined?super.hintPoint():this.moveHomes.get(index)!;}

 private renderSimpleGift(){
  const q=this.session.current,cx=this.scale.width/2,initial=Number(q.data.initialCount);
  this.moveHomes.clear();this.moveActions.clear();this.selectedMove=undefined;
  const source=this.add.container(cx-340,660);source.add(art(this,0,25,'wicker_basket',190));
  // Held-basket pose contains no fruit: all apples stay individually countable runtime objects.
  const duck=this.add.container(cx+440,705);duck.add(art(this,0,0,'npc_river_duck_hold_apple_basket',240));
  framedArt(this,duck.x,duck.y+66.88,'npc_river_duck_hold_apple_basket','basket_front',26.09).setDepth(1);
  const target=this.add.container(duck.x,duck.y+43.16);
  const receiverCols=Math.min(5,q.moves),receiverSize=80,receiverSpacing=Math.min(80,250/Math.max(1,receiverCols-1));
  const placed=(index:number)=>({x:target.x+(index%receiverCols-(receiverCols-1)/2)*receiverSpacing,y:target.y-Math.floor(index/receiverCols)*72});
  const addPlaced=(index:number)=>{const p=placed(index);this.add.container(p.x,p.y).add(art(this,0,0,'tree_apple',receiverSize));};
  const remainingTokens:Phaser.GameObjects.Container[]=[];
  const enableAnswers=()=>{
   if(this.session.moved.size!==q.moves||this.options.length)return;
   remainingTokens.forEach(token=>token.disableInteractive());this.moveActions.clear();
   q.options.forEach((value,index)=>this.choice(value,cx+(index-(q.options.length-1)/2)*230,925));
   this.resetHint();
   if(q.prompt!=='Còn lại mấy quả táo?'){q.prompt='Còn lại mấy quả táo?';this.refreshQuestionPrompt();}
  };
  for(let id=0;id<initial;id++){
   if(this.session.moved.has(id)){addPlaced([...this.session.moved].indexOf(id));continue;}
   const token=this.add.container(source.x+(id%4-1.5)*90,600+Math.floor(id/4)*85);token.add(art(this,0,0,'tree_apple',80));remainingTokens.push(token);this.moveHomes.set(id,{x:token.x,y:token.y});
   const gesture=placeGesture(this,token,target,()=>{
    if(this.busy||!this.session.move(id))return false;
    addPlaced(this.session.moved.size-1);soundService.playPop();enableAnswers();this.resetHint();return true;
   },this.reduced,{width:320,height:180,landing:()=>({...placed(this.session.moved.size),arc:true})});
   this.moveActions.set(id,()=>gesture.commit());
  }
  this.riverFeedbackTargets=[source,duck];
  this.stage.add([numberDisplay(this,-180,275,initial,75),mathSign(this,-40,275,'-',65),numberDisplay(this,100,275,q.moves,75),mathSign(this,235,275,'=',65)]);
  enableAnswers();
 }

 private renderRiverGift(){
  const q=this.session.current,cx=this.scale.width/2,initial=Number(q.data.initialCount),giving=q.kind==='river-gift';
  this.moveActions.clear();this.moveHomes.clear();this.selectedMove=undefined;
  // Canonical receiver/source actors; dedicated shore art and receive/wave action stay at the art gate.
  art(this,cx-635,535,'npc_river_otter',265).setOrigin(.5,1);
  art(this,cx+635,535,'npc_river_duck',265).setOrigin(.5,1);
  const source=this.add.container(cx-330,630),target=this.add.container(cx+330,630);
  source.add(art(this,0,35,'wicker_basket',320));target.add(art(this,0,35,'wicker_basket',320));
  const points=(delivered:boolean,id:number)=>{
   const index=delivered?[...this.session.moved].indexOf(id):id;
   return {x:(delivered?target.x:source.x)+(index%4-1.5)*86,y:530+Math.floor(index/4)*94};
  };
  const tokens=new Map<number,Phaser.GameObjects.Container>();let selected:number|undefined,drag:{id:number;pointer:number;x:number;y:number;dx:number;dy:number;moved:boolean}|undefined,moving=false;
  const restore=()=>{for(const [id,token] of tokens){if(!token.active)continue;const p=points(this.session.moved.has(id),id);token.setPosition(p.x,p.y).setScale(1).setAlpha(1);}};
  const select=(id:number)=>{if(this.busy||moving||!giving)return;selected=id;for(const [key,token]of tokens)token.setAlpha(key===id?1:.65);this.resetHint();};
  const transfer=(id:number)=>{
   if(this.busy||moving||!giving)return;
   if(!this.session.transfer(id))return;
   selected=undefined;moving=true;const token=tokens.get(id)!,point=points(this.session.moved.has(id),id);
   const complete=()=>{moving=false;restore();soundService.playPop();this.resetHint();};
   if(this.reduced){token.setPosition(point.x,point.y);complete();}
   else this.tweens.add({targets:token,x:point.x,y:point.y,scaleX:1.05,scaleY:.95,duration:220,ease:'Sine.easeInOut',onComplete:complete,onStop:complete});
  };
  for(let id=0;id<initial;id++){
   const p=points(this.session.moved.has(id),id),token=this.add.container(p.x,p.y);token.add(art(this,0,0,'tree_apple',82));tokens.set(id,token);this.moveHomes.set(id,p);
   if(!giving)continue;
   token.setSize(80,90).setInteractive({useHandCursor:true}).on('pointerdown',(pointer:Phaser.Input.Pointer)=>{
    if(this.busy||moving||drag)return;drag={id,pointer:pointer.id,x:pointer.x,y:pointer.y,dx:token.x-pointer.x,dy:token.y-pointer.y,moved:false};if(!this.reduced)token.setScale(1.05,.95);
   });this.moveActions.set(id,()=>transfer(id));
  }
  this.riverFeedbackTargets=[source,target,...tokens.values()];
  if(giving){
   const destination=(prop:Phaser.GameObjects.Container,delivered:boolean)=>prop.setSize(400,330).setInteractive({useHandCursor:true}).on('pointerup',()=>{
    if(drag||selected===undefined||this.session.moved.has(selected)===delivered)return;transfer(selected);
   });destination(source,false);destination(target,true);
   // Baskets are behind the tokens so a fruit remains individually selectable.
   this.children.moveBelow(source,tokens.get(0)!);this.children.moveBelow(target,tokens.get(0)!);
   const move=(p:Phaser.Input.Pointer)=>{if(!drag||drag.pointer!==p.id)return;const token=tokens.get(drag.id)!;if(Math.hypot(p.x-drag.x,p.y-drag.y)*this.scale.displaySize.width/this.scale.width>8)drag.moved=true;if(drag.moved)token.setPosition(p.x+drag.dx,p.y+drag.dy);};
   const up=(p:Phaser.Input.Pointer)=>{if(!drag||drag.pointer!==p.id)return;const old=drag;drag=undefined;const token=tokens.get(old.id)!,destination=this.session.moved.has(old.id)?source:target;
    if(!old.moved){restore();select(old.id);}else if(propOverlap(token,destination,400,330,80,90)){transfer(old.id);}else restore();
   };
   const cancel=()=>{drag=undefined;selected=undefined;restore();};
   const cleanup=()=>{this.input.off('pointermove',move);this.input.off('pointerup',up);this.input.off('gameout',cancel);this.events.off('pause',cancel);};
   this.input.on('pointermove',move);this.input.on('pointerup',up);this.input.on('gameout',cancel);this.events.on('pause',cancel);source.once('destroy',cleanup);
   const confirm=this.add.container(cx,920);confirm.add([art(this,0,0,'cta_play_plate',105).setDisplaySize(190,110),mathSign(this,0,0,'=',62)]);confirm.setSize(200,130).setInteractive({useHandCursor:true});
   this.riverConfirm=()=>{if(!moving&&!drag&&!this.busy)this.answer(this.session.moved.size);};confirm.on('pointerup',()=>this.riverConfirm?.());
  }else q.options.forEach((value,index)=>this.choice(value,cx+(index-(q.options.length-1)/2)*230,925));
  this.stage.add([numberDisplay(this,-160,275,initial,70),mathSign(this,0,275,'-',60),numberDisplay(this,160,275,Number(q.data.removeCount),70)]);
 }
 protected afterAnswer(correct:boolean){
  if(this.session.questions[0]?.data.deliveryContext!=='river_gift')return;
  if(correct&&this.session.questions[0].data.deliveryVersion===2)this.stage.add(numberDisplay(this,375,275,Number(this.session.questions[0].expected),75));
  if(correct||this.reduced)return;
  // Gentle feedback never empties either group or supplies the remainder.
  this.feedback?.tween({targets:this.riverFeedbackTargets,x:'+=8',duration:90,yoyo:true,repeat:1});
 }

 private refreshNumbers(){
  const q=this.session.current;
  // No running total: the child counts the actual fruit before choosing an answer.
  if(this.session.moved.size===q.moves&&!this.options.length)q.options.forEach((value,index)=>this.choice(value,this.scale.width/2+(index-1)*230,925));
 }
}
