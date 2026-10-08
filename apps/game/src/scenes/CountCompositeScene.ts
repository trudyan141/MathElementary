import Phaser from 'phaser';
import {LessonScene} from './LessonScene';
import {art,numberDisplay} from '../ui/gameplayArt';
import {soundService} from '../services/audio';
import {COMPOSITE_SCREEN_ID,compositeDiagram,polygonsFor,validateComposite,type CompositeShape,type Point,type CompositeData} from '../../../../packages/shared-types/src/composite-shapes';

const MARK_COLORS=[0xe9a23b,0x32a99b,0x6d9be8,0xdc7d9d,0x9676cd,0xa5ad3a,0xe67c53,0x55a5c0,0xcf9e53,0x799b66,0xb67bab,0x797fca,0xcf705f,0x52ac86,0xc48fbb,0x9eab70,0x69a3d2,0xbb986e];
type MarkedPolygon=ReturnType<typeof polygonsFor>[number];

/** Count audited composite polygons; AI sprites decorate, never determine the geometry. */
export class CountCompositeScene extends LessonScene {
 private choiceViews=new Map<number,Phaser.GameObjects.Container>();
 private focusMarks:Phaser.GameObjects.Image[]=[];private focused=-1;private selected:number|undefined;
 private answerPending=false;
 private diagramPoints:Point[]=[];private questionData!:CompositeData;private shape!:CompositeShape;
 private markingQuestion?:object;private traceVertices:number[]=[];
 private marked=new Map<string,MarkedPolygon>();private markColors=new Map<string,number>();
 private markViews:Phaser.GameObjects.GameObject[]=[];private markingKeyboard=false;private markingFocus=0;
 private inspectedMark?:string;private recentMark?:string;private recentTimer?:Phaser.Time.TimerEvent;
 private trayOffset=0;private trayKeyboard=false;private trayFocus=0;
 private trayDrag?:{id:number;x:number;y:number;offset:number;key:string;moved:boolean};
 constructor(){super(COMPOSITE_SCREEN_ID,'mg_composite',['number_tile','math_rope_segment','math_rope_joint','icon_star']);}
 create(){
  this.recentTimer?.remove();this.markingQuestion=undefined;this.marked.clear();this.markColors.clear();this.markViews=[];this.cancelTray();
  super.create();
  this.input.on('pointermove',this.moveTray,this);this.input.on('pointerup',this.releaseTray,this);this.input.on('wheel',this.wheelTray,this);
  this.events.on('pause',this.cancelTray,this);this.input.on('gameout',this.cancelTray,this);
  this.events.once('shutdown',()=>{this.recentTimer?.remove();this.cancelTray();this.input.off('pointermove',this.moveTray,this);this.input.off('pointerup',this.releaseTray,this);this.input.off('wheel',this.wheelTray,this);this.input.off('gameout',this.cancelTray,this);this.events.off('pause',this.cancelTray,this);});
 }
 protected extraArt(){return [...validateComposite(this.level.gameplayData).targetShapes.map(s=>'shape_'+s),...(this.level.gameplayData.family==='city-house'?['shape_city_path_tile_v1']:[])];}
 protected backgroundArtKey(){return this.level.gameplayData.family==='city-house'?'shape_city_path_tile_v1':super.backgroundArtKey();}
 protected draw(){super.draw();if(!this.reduced)this.tweens.add({targets:[this.hero,this.nene],y:'-=5',duration:1500,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});}
 protected renderQuestion(){
  this.choiceViews.clear();this.focusMarks=[];this.focused=-1;this.selected=undefined;this.answerPending=false;
  this.questionData=validateComposite(this.session.current.data);this.shape=this.session.current.data.targetShape as CompositeShape;
  if(this.markingQuestion!==this.session.current){this.recentTimer?.remove();this.recentMark=undefined;this.inspectedMark=undefined;this.markingQuestion=this.session.current;this.traceVertices=[];this.marked.clear();this.markColors.clear();this.markingKeyboard=false;this.markingFocus=0;this.trayOffset=0;this.trayFocus=0;this.trayKeyboard=false;}
  this.cancelTray();
  this.markViews=[];
  const cx=this.scale.width/2,diagram=compositeDiagram(this.questionData),xs=diagram.vertices.map(p=>p.x),ys=diagram.vertices.map(p=>p.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys),scale=Math.min(660/(maxX-minX),340/(maxY-minY));
  art(this,cx,490,'wooden_sign',510);
  art(this,cx,245,'shape_'+this.shape,86);
  this.diagramPoints=diagram.vertices.map(p=>({x:cx+(p.x-(minX+maxX)/2)*scale,y:490+(p.y-(minY+maxY)/2)*scale}));
  diagram.segments.forEach(([a,b])=>this.segment(this.diagramPoints[a],this.diagramPoints[b]));
  this.diagramPoints.forEach(p=>art(this,p.x,p.y,'math_rope_joint',17));
  const displayScale=this.scale.displaySize.width/this.scale.width,hitWidth=Math.max(340,64/displayScale),hitHeight=Math.max(230,88/displayScale);
  if(this.questionData.markingMode==='trace'){
   const w=Math.max(80,64/displayScale),h=Math.max(88,88/displayScale);
   this.diagramPoints.forEach(point=>{
    const zone=this.add.zone(point.x,point.y,w,h).setDepth(3).setInteractive({useHandCursor:true});
    let down:{id:number;x:number;y:number}|undefined;
    zone.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.answerPending||this.settled||this.trayDrag)return;down={id:p.id,x:p.x,y:p.y};soundService.unlock();this.resetHint();});
    zone.on('pointerout',()=>{down=undefined;});
    zone.on('pointerup',(p:Phaser.Input.Pointer)=>{
     const tap=down?.id===p.id&&Math.hypot(p.x-down.x,p.y-down.y)*displayScale<12;down=undefined;
     if(!tap)return;
     // Large touch targets may overlap: choose by proximity, never draw order.
     const candidates=this.diagramPoints.map((point,index)=>({point,index})).filter(({point})=>Math.abs(p.x-point.x)<=w/2&&Math.abs(p.y-point.y)<=h/2);
     candidates.sort((a,b)=>Math.hypot(p.x-a.point.x,p.y-a.point.y)-Math.hypot(p.x-b.point.x,p.y-b.point.y));
     if(candidates[0]){this.markingKeyboard=false;this.traceVertex(candidates[0].index);}
    });
   });
   this.redrawMarks();
  }
  this.session.current.options.forEach((answer,index)=>{
   const value=answer as number,view=this.add.container(cx+(index-1)*410,860).setDepth(this.questionData.markingMode==='trace'?4:0);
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
 private segment(a:Point,b:Point,highlight=false,color=0x087984,thickness=highlight?18:11){
  const sprite=art(this,(a.x+b.x)/2,(a.y+b.y)/2,'math_rope_segment',thickness).setDisplaySize(Math.hypot(b.x-a.x,b.y-a.y),thickness).setAngle(Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI);
  if(highlight)sprite.setTint(color).setDepth(2);return sprite;
 }
 private highlightPolygon(polygon:MarkedPolygon,color=0x42d4d8,fillAlpha=.72,outlineAlpha=1,thickness=18):Phaser.GameObjects.GameObject[]{
  const fill=this.add.graphics().setDepth(1).setAlpha(fillAlpha).fillStyle(color,1).beginPath();
  polygon.vertices.forEach((vertex,index)=>{const point=this.diagramPoints[vertex];if(index===0)fill.moveTo(point.x,point.y);else fill.lineTo(point.x,point.y);});
  fill.closePath().fillPath();
  const outline=polygon.vertices.map((vertex,index)=>this.segment(this.diagramPoints[vertex],this.diagramPoints[polygon.vertices[(index+1)%polygon.vertices.length]],true,color===0x42d4d8?0x087984:color,thickness).setAlpha(outlineAlpha));
  return [fill,...outline];
 }
 private clearHighlight(objects:Phaser.GameObjects.GameObject[]){objects.forEach(object=>object.destroy());}
 private redrawMarks(){
  this.clearHighlight(this.markViews);this.markViews=[];
  const focused=this.inspectedMark??this.recentMark;
  const entries=[...this.marked.entries()].sort(([a],[b])=>Number(a===focused)-Number(b===focused));
  for(const [key,polygon] of entries){
   const selected=key===focused,dimmed=!!focused&&!selected;
   this.markViews.push(...this.highlightPolygon(polygon,this.markColor(key),selected ? .45 : dimmed ? .035 : .12,selected ? 1 : dimmed ? .22 : .75,selected?18:9));
  }
  this.traceVertices.forEach((vertex,index)=>{
   const point=this.diagramPoints[vertex];
   if(index)this.markViews.push(this.segment(this.diagramPoints[this.traceVertices[index-1]],point,true));
   this.markViews.push(art(this,point.x,point.y,'math_rope_joint',30).setTint(0x2ec4b6).setDepth(3));
  });
  if(this.markingKeyboard){const point=this.diagramPoints[this.markingFocus];this.markViews.push(art(this,point.x,point.y-30,'icon_star',28).setDepth(3));}
  this.drawTray();
 }
 private trayLayout(){
  const displayScale=this.scale.displaySize.width/this.scale.width;
  const cellWidth=Math.max(200,64/displayScale),cellHeight=Math.max(164,88/displayScale),height=Math.max(390,cellHeight);
  return {x:this.scale.width/2+640,top:490-height/2,cellWidth,cellHeight,height,visible:Math.max(1,Math.floor(height/cellHeight))};
 }
 private drawTray(){
  if(!this.marked.size)return;
  const layout=this.trayLayout(),entries=[...this.marked.entries()],maxOffset=Math.max(0,entries.length-layout.visible);
  this.trayOffset=Math.max(0,Math.min(maxOffset,this.trayOffset));
  const diagram=compositeDiagram(this.questionData),xs=diagram.vertices.map(p=>p.x),ys=diagram.vertices.map(p=>p.y),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
  const fit=Math.min((layout.cellWidth-48)/(Math.max(...xs)-Math.min(...xs)),(layout.cellHeight-50)/(Math.max(...ys)-Math.min(...ys)));
  entries.slice(this.trayOffset,this.trayOffset+layout.visible).forEach(([key,polygon],index)=>{
   const y=layout.top+(index+.5)*layout.cellHeight,color=this.markColors.get(key)!,selected=(this.inspectedMark??this.recentMark)===key;
   const card=this.add.container(layout.x,y).setDepth(5);
   // Reuse the wooden tile; the miniature retains the full diagram's coordinates.
   card.add(art(this,0,0,'number_tile',Math.min(layout.cellWidth-8,layout.cellHeight-8)));
   const points=diagram.vertices.map(p=>({x:(p.x-cx)*fit,y:(p.y-cy)*fit}));
   const drawing=this.add.graphics();drawing.lineStyle(3,0x5c3d2e,.28);
   diagram.segments.forEach(([a,b])=>drawing.lineBetween(points[a].x,points[a].y,points[b].x,points[b].y));
   drawing.fillStyle(color,.65).beginPath();polygon.vertices.forEach((v,i)=>{const point=points[v];if(i)drawing.lineTo(point.x,point.y);else drawing.moveTo(point.x,point.y);});drawing.closePath().fillPath();
   drawing.lineStyle(selected?7:4,color,1).beginPath();polygon.vertices.forEach((v,i)=>{const point=points[v];if(i)drawing.lineTo(point.x,point.y);else drawing.moveTo(point.x,point.y);});drawing.closePath().strokePath();card.add(drawing);
   if(selected||this.trayKeyboard&&this.trayFocus===this.trayOffset+index)card.add(art(this,-layout.cellWidth/2+20,-layout.cellHeight/2+23,'icon_star',30));
   card.setSize(layout.cellWidth,layout.cellHeight).setInteractive({useHandCursor:true});
   card.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.answerPending||this.settled||this.trayDrag)return;soundService.unlock();this.resetHint();this.trayDrag={id:p.id,x:p.x,y:p.y,offset:this.trayOffset,key,moved:false};if(!this.reduced)this.tweens.add({targets:card,scaleX:1.06,scaleY:.94,duration:100,yoyo:true,ease:'Back.easeOut'});});
   this.markViews.push(card);
  });
  if(maxOffset){
   const x=layout.x+layout.cellWidth/2+18,a={x,y:layout.top+20},b={x,y:layout.top+layout.height-20};
   this.markViews.push(this.segment(a,b).setDepth(5).setAlpha(.45));
   this.markViews.push(art(this,x,a.y+(b.y-a.y)*this.trayOffset/maxOffset,'math_rope_joint',25).setDepth(5));
  }
 }
 private inTray(p:Phaser.Input.Pointer){const l=this.trayLayout();return Math.abs(p.x-l.x)<=l.cellWidth/2&&p.y>=l.top&&p.y<=l.top+l.height;}
 private moveTray(p:Phaser.Input.Pointer){
  const drag=this.trayDrag;if(!drag||drag.id!==p.id||this.answerPending||this.settled)return;
  const scale=this.scale.displaySize.width/this.scale.width;
  if(Math.hypot(p.x-drag.x,p.y-drag.y)*scale>12)drag.moved=true;
  const l=this.trayLayout(),offset=Math.max(0,Math.min(this.marked.size-l.visible,drag.offset+Math.round((drag.y-p.y)/l.cellHeight)));
  if(offset!==this.trayOffset){this.trayOffset=offset;this.redrawMarks();}
 }
 private releaseTray(p:Phaser.Input.Pointer){
  const drag=this.trayDrag;if(!drag||drag.id!==p.id)return;this.trayDrag=undefined;
  const scale=this.scale.displaySize.width/this.scale.width;
  if(!drag.moved&&Math.hypot(p.x-drag.x,p.y-drag.y)*scale<12&&this.inTray(p)&&!this.answerPending&&!this.settled)this.inspectMark(drag.key);
 }
 private cancelTray(){this.trayDrag=undefined;}
 private wheelTray(p:Phaser.Input.Pointer,_over:Phaser.GameObjects.GameObject[],_dx:number,dy:number){
  if(!this.marked.size||!dy||this.answerPending||this.settled||!this.inTray(p))return;
  const l=this.trayLayout();this.trayOffset=Math.max(0,Math.min(this.marked.size-l.visible,this.trayOffset+Math.sign(dy)));this.redrawMarks();
 }
 private inspectMark(key:string){
  if(!this.marked.has(key))return;this.recentTimer?.remove();this.recentMark=undefined;
  this.inspectedMark=this.inspectedMark===key?undefined:key;this.markingKeyboard=false;this.resetHint();soundService.playPop();this.redrawMarks();
 }
 private markColor(key:string){
  if(!this.markColors.has(key))this.markColors.set(key,MARK_COLORS[this.markColors.size%MARK_COLORS.length]);
  return this.markColors.get(key)!;
 }
 private revealMark(key:string){
  this.recentTimer?.remove();this.inspectedMark=undefined;this.recentMark=key;
  this.recentTimer=this.time.delayedCall(1000,()=>{this.recentMark=undefined;if(this.sys.isActive()&&!this.answerPending&&!this.settled)this.redrawMarks();});
 }
 private traceVertex(vertex:number){
  if(this.answerPending||this.settled||this.session.finished)return;
  if(!this.traceVertices.length){this.inspectedMark=undefined;this.recentTimer?.remove();this.recentMark=undefined;this.trayKeyboard=false;}
  this.resetHint();
  if(this.traceVertices.length&&vertex===this.traceVertices[0]&&this.traceVertices.length>=3){
   const path=this.traceVertices.filter((v,i,all)=>{
    const a=this.diagramPoints[all[(i+all.length-1)%all.length]],b=this.diagramPoints[v],c=this.diagramPoints[all[(i+1)%all.length]];
    return Math.abs((b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x))>1e-5;
   });
   const cyclicMatch=(corners:number[])=>corners.length===path.length&&corners.some((_,offset)=>path.every((v,i)=>v===corners[(offset+i)%corners.length]));
   const polygon=polygonsFor(this.questionData,this.shape).find(p=>cyclicMatch(p.corners)||cyclicMatch([...p.corners].reverse()));
   if(polygon){
    const key=[...polygon.corners].sort((a,b)=>a-b).join(',');
    if(this.marked.has(key)){
     this.marked.delete(key);
     if(this.inspectedMark===key)this.inspectedMark=undefined;
     if(this.recentMark===key){this.recentTimer?.remove();this.recentMark=undefined;}
    }else{
     this.marked.set(key,polygon);this.markColor(key);this.revealMark(key);
     this.trayOffset=Math.max(0,this.marked.size-this.trayLayout().visible);
    }
    soundService.playPop();
   }
   else soundService.playSoftRetry();
   this.traceVertices=[];
  }else if(vertex===this.traceVertices.at(-1))this.traceVertices.pop();
  else if(!this.traceVertices.includes(vertex)){this.traceVertices.push(vertex);soundService.playPop();}
  this.redrawMarks();
 }
 private setFocus(index:number){this.focused=index;this.focusMarks.forEach((m,i)=>m.setVisible(index===i));}
 private select(value:number){if(this.session.finished||this.settled||this.answerPending)return;const view=this.choiceViews.get(value);if(!view)return;this.tweens.killTweensOf(view);view.setScale(1);this.selected=value;this.answerPending=true;this.answer(value);}
 protected interactionKey(e:KeyboardEvent){
  if(this.session.finished||this.answerPending||e.repeat)return true;
  if(this.questionData.markingMode==='trace'){
   if(e.key.toLowerCase()==='t'&&this.marked.size){
    e.preventDefault();this.trayKeyboard=!this.trayKeyboard;this.markingKeyboard=false;this.trayFocus=Math.min(this.trayFocus,this.marked.size-1);
    const visible=this.trayLayout().visible;if(this.trayFocus<this.trayOffset)this.trayOffset=this.trayFocus;else if(this.trayFocus>=this.trayOffset+visible)this.trayOffset=this.trayFocus-visible+1;
    this.redrawMarks();return true;
   }
   if(this.trayKeyboard&&this.marked.size){
    if(['ArrowRight','ArrowDown','Tab','ArrowLeft','ArrowUp'].includes(e.key)){
     e.preventDefault();const reverse=e.shiftKey||['ArrowLeft','ArrowUp'].includes(e.key);
     this.trayFocus=(this.trayFocus+(reverse?-1:1)+this.marked.size)%this.marked.size;
     const visible=this.trayLayout().visible;if(this.trayFocus<this.trayOffset)this.trayOffset=this.trayFocus;else if(this.trayFocus>=this.trayOffset+visible)this.trayOffset=this.trayFocus-visible+1;
     this.redrawMarks();return true;
    }
    if(e.key==='Enter'||e.key===' '){e.preventDefault();soundService.unlock();this.inspectMark([...this.marked.keys()][this.trayFocus]);return true;}
   }
   if(e.key.toLowerCase()==='m'){e.preventDefault();this.markingKeyboard=!this.markingKeyboard;this.trayKeyboard=false;this.redrawMarks();return true;}
   if(this.markingKeyboard){
    if(['ArrowRight','ArrowDown','Tab','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();const reverse=e.shiftKey||['ArrowLeft','ArrowUp'].includes(e.key);this.markingFocus=(this.markingFocus+(reverse?-1:1)+this.diagramPoints.length)%this.diagramPoints.length;this.redrawMarks();return true;}
    if(e.key==='Enter'||e.key===' '){e.preventDefault();soundService.unlock();this.traceVertex(this.markingFocus);return true;}
    if(e.key==='Backspace'){e.preventDefault();this.traceVertices.pop();this.redrawMarks();return true;}
   }
  }
  if(['ArrowRight','ArrowDown','Tab'].includes(e.key)){e.preventDefault();this.setFocus((this.focused+1)%3);return true;}
  if(['ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();this.setFocus((this.focused<=0?3:this.focused)-1);return true;}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.focused>=0){soundService.unlock();this.select(this.session.current.options[this.focused] as number);}return true;}
  const i=Number(e.key)-1;if(i>=0&&i<3){soundService.unlock();this.setFocus(i);this.select(this.session.current.options[i] as number);return true;}return false;
 }
 protected afterAnswer(correct:boolean){
  this.focusMarks.forEach(m=>m.setVisible(false));const view=this.choiceViews.get(this.selected!);if(!view)return;
  if(!correct){if(!this.reduced)this.feedback!.tween({targets:view,x:view.x+8,duration:80,yoyo:true,repeat:2});return;}
  this.recentTimer?.remove();this.recentMark=undefined;this.inspectedMark=undefined;this.cancelTray();
  this.clearHighlight(this.markViews);this.markViews=[];this.traceVertices=[];this.marked.clear();
  if(!this.reduced)this.feedback!.tween({targets:view,scaleX:1.1,scaleY:.92,duration:160,yoyo:true,ease:'Back.easeOut'});
  const sparkle=art(this,view.x,view.y-150,'chibi_star_sparkle',96);
  if(!this.reduced)this.feedback!.tween({targets:sparkle,y:sparkle.y-40,alpha:0,duration:600,onComplete:()=>sparkle.destroy()});
  const polygons=polygonsFor(this.questionData,this.shape);
  // Keep each counted shape clearly colored and visible long enough for a young child to inspect it.
  polygons.forEach((polygon,index)=>{
   this.feedback!.delay(index*1450,()=>{
    const key=[...polygon.corners].sort((a,b)=>a-b).join(',');
    const highlight=this.questionData.markingMode==='trace'?this.highlightPolygon(polygon,this.markColor(key)):this.highlightPolygon(polygon),fill=highlight[0];
    if(this.reduced)this.feedback!.delay(1300,()=>this.clearHighlight(highlight));
    else this.feedback!.tween({targets:fill,alpha:.34,duration:420,yoyo:true,hold:300,onComplete:()=>this.feedback!.tween({targets:highlight,alpha:0,duration:180,onComplete:()=>this.clearHighlight(highlight)})});
   });
  });
 }
 protected hintPoint(){return {x:this.scale.width/2,y:245};}
}
