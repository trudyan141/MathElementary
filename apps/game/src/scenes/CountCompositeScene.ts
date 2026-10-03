import Phaser from 'phaser';
import {LessonScene} from './LessonScene';
import {art,numberDisplay} from '../ui/gameplayArt';
import {soundService} from '../services/audio';
import {COMPOSITE_SCREEN_ID,compositeDiagram,polygonsFor,validateComposite,type CompositeShape,type Point,type CompositeData} from '../../../../packages/shared-types/src/composite-shapes';

/** Count audited composite polygons; AI sprites decorate, never determine the geometry. */
export class CountCompositeScene extends LessonScene {
 private choiceViews=new Map<number,Phaser.GameObjects.Container>();
 private focusMarks:Phaser.GameObjects.Image[]=[];private focused=-1;private selected:number|undefined;
 private answerPending=false;
 private diagramPoints:Point[]=[];private questionData!:CompositeData;private shape!:CompositeShape;
 constructor(){super(COMPOSITE_SCREEN_ID,'mg_composite',['number_tile','math_rope_segment','math_rope_joint','icon_star']);}
 protected extraArt(){return validateComposite(this.level.gameplayData).targetShapes.map(s=>'shape_'+s);}
 protected draw(){super.draw();if(!this.reduced)this.tweens.add({targets:[this.hero,this.nene],y:'-=5',duration:1500,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});}
 protected renderQuestion(){
  this.choiceViews.clear();this.focusMarks=[];this.focused=-1;this.selected=undefined;this.answerPending=false;
  this.questionData=validateComposite(this.session.current.data);this.shape=this.session.current.data.targetShape as CompositeShape;
  const cx=this.scale.width/2,diagram=compositeDiagram(this.questionData),xs=diagram.vertices.map(p=>p.x),ys=diagram.vertices.map(p=>p.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys),scale=Math.min(660/(maxX-minX),340/(maxY-minY));
  art(this,cx,490,'wooden_sign',510);
  art(this,cx,245,'shape_'+this.shape,86);
  this.diagramPoints=diagram.vertices.map(p=>({x:cx+(p.x-(minX+maxX)/2)*scale,y:490+(p.y-(minY+maxY)/2)*scale}));
  diagram.segments.forEach(([a,b])=>this.segment(this.diagramPoints[a],this.diagramPoints[b]));
  this.diagramPoints.forEach(p=>art(this,p.x,p.y,'math_rope_joint',17));
  const displayScale=this.scale.displaySize.width/this.scale.width,hitWidth=Math.max(340,64/displayScale),hitHeight=Math.max(230,88/displayScale);
  this.session.current.options.forEach((answer,index)=>{
   const value=answer as number,view=this.add.container(cx+(index-1)*410,860);
   view.add(art(this,0,0,'number_tile',200));view.add(numberDisplay(this,0,0,value,87));
   const mark=art(this,0,-130,'icon_star',36).setVisible(false);view.add(mark);this.focusMarks.push(mark);
   view.setSize(hitWidth,hitHeight).setInteractive({useHandCursor:true});let down:{id:number;x:number;y:number}|undefined;
   view.on('pointerover',()=>{if(!this.session.finished)this.setFocus(index);});
   view.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.session.finished)return;down={id:p.id,x:p.x,y:p.y};this.setFocus(index);this.resetHint();soundService.unlock();soundService.playPop();if(!this.reduced){this.tweens.killTweensOf(view);this.tweens.add({targets:view,scaleX:1.15,scaleY:.85,duration:120,yoyo:true,ease:'Back.easeOut'});}});
   view.on('pointerout',()=>{down=undefined;if(!this.session.finished){this.tweens.killTweensOf(view);view.setScale(1);}});
   view.on('pointerup',(p:Phaser.Input.Pointer)=>{const tap=down?.id===p.id&&Math.hypot(p.x-down.x,p.y-down.y)*displayScale<12;down=undefined;if(tap)this.select(value);});
   this.choiceViews.set(value,view);this.options.push(view);
  });
 }
 private segment(a:Point,b:Point,highlight=false){
  const sprite=art(this,(a.x+b.x)/2,(a.y+b.y)/2,'math_rope_segment',highlight?18:11).setDisplaySize(Math.hypot(b.x-a.x,b.y-a.y),highlight?18:11).setAngle(Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI);
  if(highlight)sprite.setTint(0x087984).setDepth(2);return sprite;
 }
 private highlightPolygon(polygon:ReturnType<typeof polygonsFor>[number]):Phaser.GameObjects.GameObject[]{
  const fill=this.add.graphics().setDepth(1).setAlpha(.72).fillStyle(0x42d4d8,1).beginPath();
  polygon.vertices.forEach((vertex,index)=>{const point=this.diagramPoints[vertex];if(index===0)fill.moveTo(point.x,point.y);else fill.lineTo(point.x,point.y);});
  fill.closePath().fillPath();
  const outline=polygon.vertices.map((vertex,index)=>this.segment(this.diagramPoints[vertex],this.diagramPoints[polygon.vertices[(index+1)%polygon.vertices.length]],true));
  return [fill,...outline];
 }
 private clearHighlight(objects:Phaser.GameObjects.GameObject[]){objects.forEach(object=>object.destroy());}
 private setFocus(index:number){this.focused=index;this.focusMarks.forEach((m,i)=>m.setVisible(index===i));}
 private select(value:number){if(this.session.finished||this.settled||this.answerPending)return;const view=this.choiceViews.get(value);if(!view)return;this.tweens.killTweensOf(view);view.setScale(1);this.selected=value;this.answerPending=true;this.answer(value);}
 protected interactionKey(e:KeyboardEvent){
  if(this.session.finished||this.answerPending||e.repeat)return true;
  if(['ArrowRight','ArrowDown','Tab'].includes(e.key)){e.preventDefault();this.setFocus((this.focused+1)%3);return true;}
  if(['ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();this.setFocus((this.focused<=0?3:this.focused)-1);return true;}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.focused>=0){soundService.unlock();this.select(this.session.current.options[this.focused] as number);}return true;}
  const i=Number(e.key)-1;if(i>=0&&i<3){soundService.unlock();this.setFocus(i);this.select(this.session.current.options[i] as number);return true;}return false;
 }
 protected afterAnswer(correct:boolean){
  this.focusMarks.forEach(m=>m.setVisible(false));const view=this.choiceViews.get(this.selected!);if(!view)return;
  if(!correct){if(!this.reduced)this.feedback!.tween({targets:view,x:view.x+8,duration:80,yoyo:true,repeat:2});return;}
  if(!this.reduced)this.feedback!.tween({targets:view,scaleX:1.1,scaleY:.92,duration:160,yoyo:true,ease:'Back.easeOut'});
  const sparkle=art(this,view.x,view.y-150,'chibi_star_sparkle',96);
  if(!this.reduced)this.feedback!.tween({targets:sparkle,y:sparkle.y-40,alpha:0,duration:600,onComplete:()=>sparkle.destroy()});
  const polygons=polygonsFor(this.questionData,this.shape);
  // Keep each counted shape clearly colored and visible long enough for a young child to inspect it.
  polygons.forEach((polygon,index)=>{
   this.feedback!.delay(index*1450,()=>{
    const highlight=this.highlightPolygon(polygon),fill=highlight[0];
    if(this.reduced)this.feedback!.delay(1300,()=>this.clearHighlight(highlight));
    else this.feedback!.tween({targets:fill,alpha:.34,duration:420,yoyo:true,hold:300,onComplete:()=>this.feedback!.tween({targets:highlight,alpha:0,duration:180,onComplete:()=>this.clearHighlight(highlight)})});
   });
  });
 }
 protected hintPoint(){return {x:this.scale.width/2,y:245};}
}
