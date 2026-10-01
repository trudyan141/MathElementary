import { LessonScene } from './LessonScene';
import { art,numberDisplay,mathSign } from '../ui/gameplayArt';
import { placeGesture } from '../ui/placeGesture';
import { soundService } from '../services/audio';
export class DragDropScene extends LessonScene {
 private moveActions=new Map<number,()=>void>();private selectedMove?:number;
 constructor(){super('03A','nf_005',['wicker_basket','white_rabbit_npc','tree_apple','carrot']);}
 protected renderQuestion(){
  this.moveActions.clear();this.selectedMove=undefined;const q=this.session.current,d=q.data,cx=this.scale.width/2,remove=q.kind==='remove',initial=Number(d.initialCount),change=q.moves,key=remove?'carrot':'tree_apple';
  const target=this.add.container(cx+340,520);target.add(art(this,0,0,remove?'white_rabbit_npc':'wicker_basket',remove?350:260));
  if(remove){const basket=this.add.container(cx-280,540);basket.add(art(this,0,80,'wicker_basket',210));}
  const staticCount=remove?0:initial;for(let i=0;i<staticCount;i++)target.add(art(this,(i-(initial+change-1)/2)*66,-20,key,62));
  const count=remove?initial:change;
  for(let i=0;i<count;i++){
   if(this.session.moved.has(i)){target.add(art(this,remove?(i-1)*65:(initial+i-(initial+change-1)/2)*66,remove?140:-20,key,remove?80:62));continue;}
   const token=this.add.container(cx-350+(i%3)*115,remove?450+Math.floor(i/3)*125:780);token.add(art(this,0,0,key,105));
   const gesture=placeGesture(this,token,target,()=>{if(!this.session.move(i))return false;target.add(art(this,remove?(this.session.moved.size-1-change/2)*75:(initial+this.session.moved.size-1-(initial+change-1)/2)*66,remove?140:-20,key,remove?85:62));soundService.playPop();this.refreshNumbers();this.resetHint();return true;},this.reduced);this.moveActions.set(i,()=>gesture.commit());
  }
  this.stage.add(numberDisplay(this,-160,240,initial,75));this.stage.add(mathSign(this,0,240,remove?'-':'+',65));this.stage.add(numberDisplay(this,160,240,change,75));this.stage.add(mathSign(this,285,240,'=',65));
  this.refreshNumbers();
 }
 private numbers?:import('phaser').GameObjects.Container;
 protected interactionKey(e:KeyboardEvent){if(this.session.moved.size>=this.session.current.moves)return false;const index=Number(e.key)-1;if(this.moveActions.has(index)&&!this.session.moved.has(index))this.selectedMove=index;if(e.key==='Enter'&&this.selectedMove!==undefined){this.moveActions.get(this.selectedMove)?.();this.selectedMove=undefined;}return true;}
 protected hintPoint(){if(this.session.moved.size>=this.session.current.moves)return super.hintPoint();const q=this.session.current,index=[...this.moveActions.keys()].find(i=>!this.session.moved.has(i))||0;return {x:this.scale.width/2-350+(index%3)*115,y:q.kind==='remove'?450+Math.floor(index/3)*125:780};}
 private refreshNumbers(){this.numbers?.destroy();const q=this.session.current,value=Number(q.data.initialCount)+(q.kind==='remove'?-1:1)*this.session.moved.size;this.numbers=numberDisplay(this,this.scale.width/2+(q.kind==='remove'?-280:340),740,value,68);
  if(this.session.moved.size===q.moves&&!this.options.length)q.options.forEach((value,index)=>this.choice(value,this.scale.width/2+(index-1)*230,925));
 }
}
