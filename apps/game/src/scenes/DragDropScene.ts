import { LessonScene } from './LessonScene';
import { art,numberDisplay,mathSign } from '../ui/gameplayArt';
import { placeGesture } from '../ui/placeGesture';
import { soundService } from '../services/audio';
export class DragDropScene extends LessonScene {
 private moveHomes=new Map<number,{x:number;y:number}>();private moveActions=new Map<number,()=>void>();private selectedMove?:number;
 constructor(){super('03A','nf_005',['wicker_basket','white_rabbit_npc','tree_apple','carrot']);}
 protected renderQuestion(){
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
 protected interactionKey(e:KeyboardEvent){if(this.session.moved.size>=this.session.current.moves)return false;const index=Number(e.key)-1;if(this.moveActions.has(index)&&!this.session.moved.has(index))this.selectedMove=index;if(e.key==='Enter'&&this.selectedMove!==undefined){this.moveActions.get(this.selectedMove)?.();this.selectedMove=undefined;}return true;}
 protected hintPoint(){if(this.session.moved.size>=this.session.current.moves)return super.hintPoint();const index=[...this.moveActions.keys()].find(i=>!this.session.moved.has(i));return index===undefined?super.hintPoint():this.moveHomes.get(index)!;}

 private refreshNumbers(){
  const q=this.session.current;
  // No running total: the child counts the actual fruit before choosing an answer.
  if(this.session.moved.size===q.moves&&!this.options.length)q.options.forEach((value,index)=>this.choice(value,this.scale.width/2+(index-1)*230,925));
 }
}
