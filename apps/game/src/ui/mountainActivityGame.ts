import {completionControl} from './completionControl';
import Phaser from 'phaser';
import {art,framedArt,numberDisplay,mathSign} from './gameplayArt';
import {mountainAct,type MountainWork,type MountainAction} from '../models/mountainActivity';
import type {FeedbackSequence} from './feedbackSequence';
import type {LessonAnswer} from '../models/lessonSession';
import {soundService} from '../services/audio';

type Data=Record<string,any>;
type Options={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:Data;work:MountainWork;choices:LessonAnswer[];reduced:boolean;
 locked:()=>boolean;answer:(v:LessonAnswer)=>void;register:(c:Phaser.GameObjects.Container)=>void;manipulated:()=>void;redraw:()=>void};
const X0=-450,U=90;
export const mountainActivityBackground=(d:Data)=>['bridge_fit','two_span_bridge'].includes(d.mode)?'mountain_stream_bg':['unit_path','unit_count','basket_winch','sort_lengths','longest'].includes(d.mode)?'mountain_garden_bg':'mountain_workshop_bg';
export function mountainActivityArt(d:Data){
 const keys=['mountain_plank','mountain_ruler_horizontal','npc_mountain_alpaca','mountain_worktable','wooden_sign','cta_play_plate','completion_button','number_glyphs','math_signs'];
 if(['ribbon_cut','longest','estimate_measure'].includes(d.mode))keys.push('mountain_ribbon');
 if(d.mode==='ribbon_cut')keys.push('mountain_cut_clip');
 if(d.mode==='ribbon_cut')keys.push('mountain_safe_scissors');
 if(['ribbon_cut','basket_winch'].includes(d.mode))keys.push('math_signs');
 if(d.mode.startsWith('unit_'))keys.push('mountain_unit_tile','mountain_unit_tray');
 if(['unit_path','sort_lengths'].includes(d.mode))keys.push('npc_mountain_alpaca_walk','mountain_ground_anchors');
 if(d.mode==='match_labels')keys.push('number_socket','mountain_unit_tray');
 if(d.mode==='basket_winch')keys.push('mountain_winch','mountain_berry_basket','mountain_ledge','mountain_measure_rope');
 if(['bridge_fit','two_span_bridge'].includes(d.mode))keys.push('mountain_ground_anchors','mountain_bridge_joint','mountain_wool_cart');
 return [...keys,mountainActivityBackground(d)];
}

export class MountainActivityBoard {
 private resets:(()=>void)[]=[];private motions:Phaser.Tweens.Tween[]=[];private feedbackGate?:FeedbackSequence;
 private correct=false;private reward?:()=>void;private selected?:Phaser.GameObjects.Container;
 private actor?:Phaser.GameObjects.Image;private rewarded=false;
 private touchSizes:{c:Phaser.GameObjects.Container;w:number;h:number}[]=[];private rewardFinalizers:(()=>void)[]=[];
 constructor(private o:Options){
  this.fit();const cancel=()=>this.cancel();o.scene.events.on('pause',cancel);o.scene.events.on('sleep',cancel);
  o.board.once('destroy',()=>{this.cancel();this.stop();o.scene.events.off('pause',cancel);o.scene.events.off('sleep',cancel);});
 }
 private alive(){return Boolean(this.o.board.active&&this.o.board.scene);}
 private cancel(){this.resets.forEach(fn=>fn());}
 private stop(){this.motions.forEach(t=>t.stop());this.motions=[];}
 private ratio(){return Math.max(.01,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX);}
 fit(){this.cancel();const {scene,board}=this.o,scale=Math.max(.1,Math.min(1,scene.scale.height/1080,(scene.scale.width-40)/1920));board.setScale(scale).setY((scene.scale.height-1080*scale)/2);const r=this.ratio();for(const {c,w,h} of this.touchSizes)if(c.active){c.setSize(Math.max(w,64/r),Math.max(h,88/r));c.setInteractive(new Phaser.Geom.Rectangle(0,0,c.width,c.height),Phaser.Geom.Rectangle.Contains);if(c.input)c.input.cursor='pointer';}if(this.correct&&this.rewarded&&this.o.data.mode==='bridge_fit'){const g=this.bridgeGeometry();this.selected?.setPosition(g.start+this.o.data.span*g.unit/2,g.y);}}
 positionActors(hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image){
  const {scene,board,data}=this.o;
  if(['sort_lengths','match_labels','bridge_fit','two_span_bridge'].includes(data.mode)){for(const [actor,x,h] of [[hero,-850,150],[nene,-740,100]] as const)actor.setPosition(scene.scale.width/2+x*board.scaleX,board.y+1040*board.scaleY).setScale(h*board.scaleX/actor.height);return;}
  const trayLeft=['sort_lengths','match_labels','bridge_fit','two_span_bridge'].includes(data.mode);
  for(const [actor,x,height] of [[hero,-820,trayLeft?170:270],[nene,-625,trayLeft?110:180]] as const)
   actor.setPosition(scene.scale.width/2+x*board.scaleX,board.y+(trayLeft?335:1000)*board.scaleY).setScale(height*board.scaleX/actor.height);
 }
 private do(action:MountainAction){
  if(!this.alive()||this.o.locked())return;
  const result=mountainAct(this.o.data,this.o.work,action);if(!result.changed){
   if(['piece','label'].includes(action.type)&&this.selected&&!this.o.reduced){const c=this.selected,x=c.x;this.motions.push(this.o.scene.tweens.add({targets:c,x:x+4,duration:80,yoyo:true,repeat:1}));this.o.scene.time.delayedCall(350,()=>{if(c.active)c.setX(x);});}return;
  }
  this.o.manipulated();soundService.playMaterial('wood');
  if(result.answer===undefined&&((this.o.data.mode==='sort_lengths'&&this.o.work.selected.length===3)||(this.o.data.mode==='match_labels'&&Object.keys(this.o.work.matches).length===3)))result.answer=mountainAct(this.o.data,this.o.work,{type:'submit'}).answer;
  if(result.answer!==undefined)this.o.answer(result.answer);else this.o.redraw();
 }
 private touch(c:Phaser.GameObjects.Container,w:number,h:number,action:(p?:Phaser.Input.Pointer)=>void,drag?:(x:number,y:number)=>void,squash=false){
  const r=this.ratio();c.setSize(Math.max(w,64/r),Math.max(h,88/r));
  this.touchSizes.push({c,w,h});
  c.setInteractive(new Phaser.Geom.Rectangle(0,0,c.width,c.height),Phaser.Geom.Rectangle.Contains);if(c.input)c.input.cursor='pointer';
  let pointer:number|undefined,dragging=false,moved=false;const x=c.x,y=c.y;
  const visuals=squash?(c.list as Phaser.GameObjects.Image[]).map(v=>({v,x:v.scaleX,y:v.scaleY})):[];
  const reset=()=>{pointer=undefined;dragging=false;moved=false;if(c.active)c.setPosition(x,y).setAlpha(1);for(const {v,x,y} of visuals)if(v.active)v.setScale(x,y);};this.resets.push(reset);
  c.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.o.locked())return;pointer=p.id;c.setAlpha(.86);if(!this.o.reduced)for(const {v,x,y} of visuals)if(v.active)v.setScale(x*1.035,y*.965);});
  c.on('pointerout',()=>{if(!dragging)reset();});
  c.on('pointerup',(p:Phaser.Input.Pointer)=>{if(dragging||pointer!==p.id)return;const accept=!this.o.locked();reset();if(accept){this.selected=c;action(p);}});
  if(drag){this.o.scene.input.setDraggable(c);c.on('dragstart',(p:Phaser.Input.Pointer)=>{if(!this.o.locked()){pointer=p.id;dragging=true;}});
   c.on('drag',(p:Phaser.Input.Pointer,dx:number,dy:number)=>{if(pointer===p.id&&!this.o.locked()){moved ||= Math.hypot(dx-x,dy-y)*this.ratio()>4;c.setPosition(dx,dy);}});
   // Phaser drag coordinates already include the grab offset and parent scale.
   // A pointer released near an end of a plank is not the plank's centre.
   c.on('dragend',(p:Phaser.Input.Pointer)=>{const accept=pointer===p.id&&!this.o.locked(),dx=c.x,dy=c.y;
    const wasMoved=moved;reset();if(accept){this.selected=c;if(wasMoved)drag(dx,dy);else action(p);}});
  }
  this.o.register(c);return c;
 }
 private button(x:number,y:number,value:number|undefined,action:()=>void,key='wooden_sign',drag?:(x:number,y:number)=>void){
  const c=this.o.scene.add.container(x,y),width=Math.max(175,64/this.ratio()),height=Math.max(125,88/this.ratio());
  const visual=art(this.o.scene,0,0,key,105);if(['wooden_sign','cta_play_plate'].includes(key))visual.setDisplaySize(width,125);else visual.setScale(Math.min((width-20)/visual.width,105/visual.height));c.add(visual);if(value!==undefined)c.add(numberDisplay(this.o.scene,0,0,value,72));
  this.o.board.add(c);return this.touch(c,width,height,action,drag,true);
 }
 private numbers(values:number[],action:(n:number)=>void,y=940){
  const step=Math.max(230,64/this.ratio()+24);values.forEach((n,i)=>this.button((i-(values.length-1)/2)*step,y,n,()=>action(n)));
 }
 private confirm(action:()=>void,x=615,y=940,key='completion_button'){if(key!=='completion_button')return this.button(x,y,undefined,action,key);const c=completionControl(this.o.scene,x,y,()=>{this.selected=c;this.o.manipulated();action();},this.o.reduced,this.ratio(),()=>!this.o.locked());this.o.board.add(c);this.o.register(c);return c;}
 private plank(length:number,x:number,y:number,ribbon=false,unit=U){
  const {scene,board}=this.o,c=scene.add.container(x+length*unit/2,y),width=length*unit;
  if(ribbon){const f=framedArt(scene,0,0,'mountain_ribbon','strip',50),scale=50/f.height;f.destroy();
   c.add(scene.add.tileSprite(-width/2,-25,width/scale,50/scale,'mountain_ribbon','strip').setOrigin(0,0).setScale(scale));
  }else{
   const left=framedArt(scene,-width/2,0,'mountain_plank','left',60).setOrigin(0,.5),right=framedArt(scene,width/2,0,'mountain_plank','right',60).setOrigin(1,.5);
   framedArt(scene,0,0,'mountain_plank','body',60).destroy();const scale=60/201;
   c.add([scene.add.tileSprite(-width/2+left.displayWidth,-30,(width-left.displayWidth-right.displayWidth)/scale,201,'mountain_plank','body').setOrigin(0,0).setScale(scale),left,right]);
  }board.add(c);return c;
 }
 private panel(key:string,x:number,y:number,width:number,height:number){
  const {scene,board}=this.o,c=scene.add.container(x,y),left=framedArt(scene,-width/2,0,key,'left',height).setOrigin(0,.5),right=framedArt(scene,width/2,0,key,'right',height).setOrigin(1,.5),probe=framedArt(scene,0,0,key,'body',height),scale=height/probe.height;probe.destroy();
  const body=scene.add.tileSprite(-width/2+left.displayWidth,-height/2,(width-left.displayWidth-right.displayWidth)/scale,height/scale,key,'body').setOrigin(0,0).setScale(scale);c.add([body,left,right]);board.add(c);return c;
 }
 private ruler(x:number,y:number,max=10,unit=U){
  const {scene}=this.o,width=max*unit,c=this.panel('mountain_ruler_horizontal',x+max*unit/2,y,width+100,115);
  const g=scene.add.graphics();g.lineStyle(4,0x5C3D2E,1);
  for(let n=0;n<=max;n++){const xx=-width/2+n*unit;g.lineBetween(xx,-28,xx,0);c.add(numberDisplay(scene,xx,22,n,29));}c.add(g);return c;
 }
 private dropAlign(x:number,y:number){if(Math.abs(x-X0)<65&&Math.abs(y-500)<100)this.do({type:'align'});}
 render(){
  const {scene,board,data:d,work:w}=this.o;
  if(['align_choice','align_read','ribbon_cut','estimate_measure'].includes(d.mode)){
   const twoRows=d.mode==='align_choice';
   // Uniformly enlarge the existing table: its real tabletop ends at 60% of
   // the content frame, well before the feet / full sprite bounding box.
   board.add(art(scene,0,twoRows?280:380,'mountain_worktable',twoRows?800:580).setOrigin(.5,0));
  }
  this.actor=art(scene,735,1000,'npc_mountain_alpaca',310).setOrigin(.5,1);board.add(this.actor);
  if(['sort_lengths','match_labels'].includes(d.mode))this.actor.setPosition(800,350).setScale(160/this.actor.height);
  switch(d.mode){
   case 'align_choice':{
    const gap=Math.max(250,88/this.ratio()+8);
    for(const [i,y] of [380,380+gap].entries()){
     this.ruler(X0,y+60);const side=i?'bottom':'top',offset=side===d.correctSide?0:d.offset;
     const c=this.plank(d.length,X0+offset*U,y-20);this.touch(c,d.length*U+25,125,()=>{this.selected=c;this.o.manipulated();soundService.playMaterial('wood');this.o.answer(side);});
    }break;
   }
   case 'align_read':case 'estimate_measure':{
    const measuring=d.mode==='align_read'||w.measuring;
    if(measuring)this.ruler(X0,600);
    const x=X0+((w.aligned||(d.mode==='estimate_measure'&&measuring))?0:(d.offset??2))*U,c=this.plank(d.length,x,500,d.mode==='estimate_measure');
    if(measuring&&!w.aligned&&d.mode==='align_read')this.touch(c,d.length*U,100,()=>this.do({type:'align'}),(xx,yy)=>this.dropAlign(xx-d.length*U/2,yy));
    if(!measuring){this.numbers([3,5,7],n=>this.do({type:'guess',value:n}),805);if(w.guess!==undefined)this.confirm(()=>this.do({type:'measure'}));}
    else if(w.aligned||d.mode==='estimate_measure')this.numbers(this.o.choices as number[],n=>this.do({type:'submit',value:n}));
    if(w.guess!==undefined){const plate=scene.add.container(-360,measuring?745:610);plate.add([art(scene,0,0,'wooden_sign',180).setDisplaySize(330,180),scene.add.text(0,-32,'Con đoán',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'32px',color:'#FFF8EE',stroke:'#5C3D2E',strokeThickness:3}).setOrigin(.5),numberDisplay(scene,0,24,w.guess,48)]);board.add(plate);}
    break;
   }
   case 'unit_count':case 'unit_path':this.units();break;
   case 'ribbon_cut':this.cut();break;
   case 'basket_winch':this.winch();break;
   case 'longest':case 'bridge_fit':{
    const bridge=d.mode==='bridge_fit',g=this.bridgeGeometry();if(bridge)this.bridgeGround(d.span);
    const first=400,gap=Math.max(175,88/this.ratio()+20);
    d.lengths.forEach((n:number,i:number)=>{
     const c=this.plank(n,bridge?-850:X0,bridge?370+i*250:first+i*gap,d.mode==='longest',bridge?g.unit:U);
     const choose=()=>{this.selected=c;this.do({type:'submit',value:n});};
     this.touch(c,n*(bridge?g.unit:U),120,choose,bridge?(x,y)=>{
      if(Math.abs(x-(g.start+n*g.unit/2))<90&&Math.abs(y-g.y)<100){c.setPosition(g.start+n*g.unit/2,g.y);choose();}
     }:undefined);
    });
    if(bridge)this.reward=()=>{this.selected?.setPosition(g.start+d.span*g.unit/2,g.y);this.crossBridge(d.span,g.start,g.y,g.unit);};break;
   }
   case 'sort_lengths':this.sort();break;
   case 'match_labels':this.match();break;
   case 'two_span_bridge':this.join();break;
  }
 }
 private units(){
  const {scene,board,data:d,work:w}=this.o;
  const path=d.mode==='unit_path',x=-d.count*U/2;
  const probe=art(scene,0,0,'mountain_unit_tile',82),tileHeight=probe.height*U/probe.width,feet=560-tileHeight/2;probe.destroy();
  if(path){board.add(art(scene,x,feet-8,'mountain_ground_anchors',80).setOrigin(1,0));board.add(art(scene,x+d.count*U,feet-8,'mountain_ground_anchors',80).setOrigin(0,0));}
  else this.plank(d.count,x,435);
  const step=Math.max(130,64/this.ratio()+20);
  this.panel('mountain_unit_tray',0,785,Math.max(750,d.count*step+60),160);
  for(let i=0;i<d.count;i++){
   const placed=!path||w.placed.includes(i),xx=placed?x+(path?w.placed.indexOf(i):i)*U+U/2:(i-(d.count-1)/2)*step,y=placed?560:755;
   const c=scene.add.container(xx,y),tile=art(scene,0,0,'mountain_unit_tile',82);tile.setScale(U/tile.width);c.add(tile);board.add(c);
   if(!placed)this.touch(c,100,100,()=>this.do({type:'unit',value:i}),(dx,dy)=>{if(Math.abs(dy-560)<110&&Math.abs(dx-(x+w.placed.length*U+U/2))<100)this.do({type:'unit',value:i});});
  }
  if(path&&w.placed.length<d.count){const slot=scene.add.container(x+w.placed.length*U+U/2,560),tile=art(scene,0,0,'mountain_unit_tile',82);tile.setScale(U/tile.width).setAlpha(.2);slot.add(tile);board.add(slot);}
  if(!path||w.placed.length===d.count)this.numbers(this.o.choices as number[],n=>this.do({type:'submit',value:n}));
  if(path)this.reward=()=>this.walk(x-70,x+d.count*U+70,feet);
 }
 private cut(){
  const {scene,board,data:d,work:w}=this.o;this.ruler(X0,640);const strip=this.plank(d.total,X0,525,true);board.add(framedArt(scene,-660,490,'mountain_ribbon','spool',160));
  const clip=scene.add.container(X0+w.marker*U,490);clip.add(art(scene,0,0,'mountain_cut_clip',120));board.add(clip);
  this.touch(clip,115,125,()=>{},(x)=>this.do({type:'marker',value:Math.max(0,Math.min(10,Math.round((x-X0)/U)))}));
  this.stepButton(-290,815,'-',()=>this.do({type:'marker',value:Math.max(0,w.marker-1)}));
  this.button(0,815,w.marker,()=>{});this.stepButton(290,815,'+',()=>this.do({type:'marker',value:Math.min(10,w.marker+1)}));
  const scissorsButton=this.confirm(()=>this.do({type:'submit'}),615,815,'mountain_safe_scissors');
  this.reward=()=>{
   this.touchSizes.filter(({c})=>c.y>700).forEach(({c})=>c.setVisible(false));
   const cutX=X0+d.target*U,tool=scene.add.container(scissorsButton.x,scissorsButton.y-(415-395)*105/830),toolScale=150/105;
   // Native pivots keep the rivet steady while the blades close. The blades,
   // rather than the handle, cross the ribbon at y525.
   const open=framedArt(scene,0,0,'mountain_safe_scissors','open',105).setOrigin(.5,395/830);
   const closed=framedArt(scene,0,0,'mountain_safe_scissors','closed',105).setOrigin(365/740,405/830).setAlpha(0);
   tool.add([open,closed]);board.add(tool);
   const bow=framedArt(scene,0,770,'mountain_ribbon','bow',170).setAlpha(0);board.add(bow);
   let left:Phaser.GameObjects.Container|undefined,right:Phaser.GameObjects.Container|undefined,finished=false;
   const split=()=>{if(left)return;strip.destroy();left=this.plank(d.target,X0,525,true);right=this.plank(d.total-d.target,cutX,525,true);};
   const finish=()=>{if(finished||!this.alive())return;finished=true;split();clip.setVisible(false);tool.setVisible(false);left!.setPosition(0,770).setAlpha(0);right!.setPosition(cutX+(d.total-d.target)*U/2+40,525);bow.setAlpha(1);};
   this.rewardFinalizers.push(finish);
   if(this.o.reduced){finish();return;}
   const motion=(config:Phaser.Types.Tweens.TweenBuilderConfig)=>this.motions.push(scene.tweens.add(config));
   const later=(ms:number,action:()=>void)=>this.feedbackGate?.delay(ms,()=>{if(this.alive()&&!finished)action();});
   motion({targets:clip,alpha:0,duration:180});
   motion({targets:tool,x:cutX,y:560,scaleX:toolScale,scaleY:toolScale,duration:350,ease:'Sine.easeInOut'});
   later(350,()=>{tool.setPosition(cutX,560).setScale(toolScale);motion({targets:open,alpha:0,duration:180});motion({targets:closed,alpha:1,duration:180});});
   later(550,()=>{
    open.setAlpha(0);closed.setAlpha(1);split();board.bringToTop(tool);clip.setVisible(false);soundService.playMaterial('wood');
    motion({targets:right!,x:cutX+(d.total-d.target)*U/2+40,duration:280,ease:'Sine.easeInOut'});
    motion({targets:tool,y:470,alpha:0,duration:280,ease:'Sine.easeIn'});
   });
   later(850,()=>{tool.setVisible(false);right!.setPosition(cutX+(d.total-d.target)*U/2+40,525);});
   later(900,()=>motion({targets:left!,x:0,y:770,duration:420,ease:'Sine.easeInOut'}));
   later(1320,()=>{left!.setPosition(0,770);motion({targets:left!,alpha:0,duration:200});motion({targets:bow,alpha:1,duration:200});});
   // Deadline also settles everything when a tween is interrupted by resize.
   later(1550,finish);
  };
 }
 private winch(){
  const {scene,board,data:d,work:w}=this.o,x=-80,anchor=420,unit=40,bottom=125;
  board.add(framedArt(scene,x,370,'mountain_winch','body',130));board.add(framedArt(scene,x,395,'mountain_winch','drum',75));board.add(framedArt(scene,x+55,395,'mountain_winch','handle',65));
  const hookY=anchor+w.marker*unit,ropeWidth=24;
  const segment=framedArt(scene,0,0,'mountain_measure_rope','segment',80),ropeScale=ropeWidth/segment.width;segment.destroy();
  const rope=scene.add.tileSprite(x,anchor,ropeWidth/ropeScale,Math.max(1,w.marker*unit)/ropeScale,'mountain_measure_rope','segment').setOrigin(.5,0).setScale(ropeScale);board.add(rope);
  // Dimension guides terminate at the rope's hook, never the basket bottom.
  // Cream under-strokes stay legible against the painted scenery.
  const guides=scene.add.graphics();
  for(const y of [anchor,hookY]){
   guides.lineStyle(9,0xFFF8EE,1);guides.lineBetween(-238,y,x-28,y);
   guides.lineStyle(4,0x5C3D2E,1);guides.lineBetween(-238,y,x-28,y);
   guides.lineStyle(7,0xFFF8EE,1);guides.strokeCircle(x,y,28);
   guides.lineStyle(4,0x5C3D2E,1);guides.strokeCircle(x,y,28);
  }board.add(guides);
  board.add(framedArt(scene,x,anchor,'mountain_measure_rope','anchor',45));board.add(framedArt(scene,x,hookY,'mountain_measure_rope','hook',55));
  const caption=scene.add.container(400,425);caption.add([
   art(scene,0,0,'wooden_sign',220).setDisplaySize(600,220),
   scene.add.text(0,0,'Đo từ vòng trên\nđến móc giỏ',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'56px',color:'#5C3D2E',align:'center',stroke:'#FFF8EE',strokeThickness:2,wordWrap:{width:500}}).setOrigin(.5),
  ]);board.add(caption);
  const basket=art(scene,x,anchor+w.marker*unit+bottom,'mountain_berry_basket',bottom).setOrigin(.5,1);board.add(basket);
  board.add(art(scene,x+120,anchor+d.target*unit+bottom-13,'mountain_ledge',130).setOrigin(.5,0));
  this.panel('mountain_ruler_horizontal',-260,anchor+200,500,120).setRotation(Math.PI/2);
  const vertical=scene.add.container(-260,anchor+200);
  const ticks=scene.add.graphics();ticks.lineStyle(4,0x5C3D2E,1);
  const marker=scene.add.graphics();marker.fillStyle(0xFFE5A1,1);marker.fillCircle(5,-200+w.marker*unit,20);vertical.add(marker);
  for(let n=0;n<=10;n++){ticks.lineBetween(-40,-200+n*unit,-32,-200+n*unit);vertical.add(numberDisplay(scene,5,-200+n*unit,n,34));}vertical.add(ticks);board.add(vertical);
  this.stepButton(-300,940,'-',()=>this.do({type:'marker',value:Math.max(0,w.marker-1)}));
  this.stepButton(0,940,'+',()=>this.do({type:'marker',value:Math.min(10,w.marker+1)}));
  this.confirm(()=>this.do({type:'submit'}),350,940,'mountain_berry_basket');
  this.reward=()=>{const finish=()=>{if(basket.active)basket.setX(x+120);};this.rewardFinalizers.push(finish);if(this.o.reduced)finish();else{this.motions.push(scene.tweens.add({targets:basket,x:x+120,duration:450,ease:'Sine.easeInOut'}));this.feedbackGate?.delay(1150,finish);}};
 }
 private sort(){
  const {scene,board,data:d,work:w}=this.o,total=d.lengths.reduce((a:number,b:number)=>a+b,0),unit=Math.min(U,1400/total),start=-total*unit/2,feet=470;
  board.add(art(scene,start,feet,'mountain_ground_anchors',80).setOrigin(1,0));board.add(art(scene,-start,feet,'mountain_ground_anchors',80).setOrigin(0,0));
  this.plank(total,start,500,false,unit).setAlpha(.15);
  this.actor?.setPosition(start-65,feet).setScale(150/this.actor.height);
  const pieces=new Map<number,Phaser.GameObjects.Container>();
  let used=0;for(const n of w.selected){pieces.set(n,this.plank(n,start+used*unit,500,false,unit));used+=n;}
  const gap=Math.max(255,88/this.ratio()+8);
  d.lengths.forEach((n:number,i:number)=>{if(w.selected.includes(n))return;const c=this.plank(n,-650,345+i*gap,false,unit);pieces.set(n,c);
   this.touch(c,n*unit,120,()=>this.do({type:'piece',value:n}),(x,y)=>{if(Math.abs(y-500)<100&&Math.abs(x-(start+used*unit+n*unit/2))<100)this.do({type:'piece',value:n});});
  });
  this.reward=()=>{
   let offset=0;const last=w.selected[w.selected.length-1];
   for(const n of w.selected){if(n!==last)pieces.get(n)?.setPosition(start+(offset+n/2)*unit,500);offset+=n;}
   const piece=pieces.get(last),targetX=start+(total-last/2)*unit;let walked=false;
   const finish=()=>{if(walked||!this.alive())return;walked=true;piece?.setPosition(targetX,500);this.walk(start-65,-start+65,feet,1200,150);};
   this.rewardFinalizers.push(finish);
   if(this.o.reduced)finish();else{if(piece)this.motions.push(scene.tweens.add({targets:piece,x:targetX,y:500,duration:450,ease:'Sine.easeInOut'}));this.feedbackGate?.delay(450,finish);}
  };
 }
 private match(){
  const {data:d,work:w,scene,board}=this.o,rows=[390,615,840],slotX=360;
  this.actor?.setPosition(570,1030).setScale(160/this.actor.height);
  if(w.active===undefined)w.active=d.lengths.findIndex((_:number,i:number)=>w.matches[i]===undefined);
  const slots=new Map<number,Phaser.GameObjects.Container>();
  d.lengths.forEach((n:number,i:number)=>{const y=rows[i];
   this.panel('mountain_unit_tray',-130,y+5,1200,220);this.ruler(-650,y+50,8,U);this.plank(n,-650,y-55);
   const slot=scene.add.container(slotX,y+5);slot.add(art(scene,0,0,'number_socket',150));board.add(slot);slots.set(i,slot);
   if(w.matches[i]!==undefined)slot.add(numberDisplay(scene,0,0,w.matches[i],55));
   else {slot.setAlpha(w.active===i?1:.5);if(w.active===i)this.touch(slot,165,160,()=>{});}
  });
  d.labelOrder.forEach((n:number,i:number)=>{if(Object.values(w.matches).includes(n))return;
   this.button(760,395+i*250,n,()=>this.do({type:'label',value:n}),'wooden_sign',(x,y)=>{
    if(w.active!==undefined&&Math.abs(x-slotX)<Math.max(165,64/this.ratio())/2&&Math.abs(y-(rows[w.active]+5))<Math.max(160,88/this.ratio())/2)this.do({type:'label',value:n});
   });
  });
  this.reward=()=>{for(const [i,slot] of slots)if(!slot.list.some(v=>(v as Phaser.GameObjects.Container).list?.length))slot.add(numberDisplay(scene,0,0,w.matches[i],55));this.touchSizes.filter(({c})=>c.x===760).forEach(({c})=>c.setVisible(false));};
 }
 private bridgeGeometry(){
  const unit=Math.min(80,440/this.o.data.span),width=this.o.data.span*unit;
  return {unit,start:-width/2,y:565};
 }
 private bridgeGround(span:number){
  const {scene,board}=this.o,{start,y,unit}=this.bridgeGeometry();
  this.ruler(start,660,span,unit);
  const ghost=this.plank(span,start,y,false,unit);ghost.setAlpha(.18);
  board.add(art(scene,start,y-30,'mountain_ground_anchors',80).setOrigin(1,0));board.add(art(scene,start+span*unit,y-30,'mountain_ground_anchors',80).setOrigin(0,0));
 }
 private join(){
  const {scene,board,data:d,work:w}=this.o,{start,y,unit}=this.bridgeGeometry();
  this.bridgeGround(d.span);
  board.add(art(scene,850,850,'mountain_ground_anchors',55).setOrigin(.5,0));
  this.actor?.setPosition(850,850).setScale(160/this.actor.height);
  let used=0;w.selected.forEach(n=>{this.plank(n,start+used*unit,y,false,unit);used+=n;});
  if(used){const placed=scene.add.container(start+used*unit/2,y);board.add(placed);
   this.touch(placed,used*unit,120,p=>{const point=p?board.getWorldTransformMatrix().applyInverse(p.worldX,p.worldY):undefined;let edge=start;
    for(const n of w.selected){edge+=n*unit;if(!point||point.x<edge){this.do({type:'unplace',value:n});break;}}
   });
  }
  d.lengths.forEach((n:number,i:number)=>{if(w.selected.includes(n))return;const c=this.plank(n,-850,370+i*250,false,unit);this.touch(c,n*unit,120,()=>this.do({type:'piece',value:n}),(x,yy)=>{if(Math.abs(x-(start+(used+n/2)*unit))<90&&Math.abs(yy-y)<100)this.do({type:'piece',value:n});});});
  if(w.selected.length===2)this.confirm(()=>this.do({type:'submit'}),650,940,'mountain_bridge_joint');
  this.reward=()=>{board.add(framedArt(scene,start+w.selected[0]*unit,y,'mountain_bridge_joint','closed',80));this.crossBridge(d.span,start,y,unit);};
 }
 private stepButton(x:number,y:number,sign:string,action:()=>void){const c=this.button(x,y,undefined,action);c.add(mathSign(this.o.scene,0,0,sign,55));}
 private walk(from:number,to:number,feet:number,duration=620,height=180){
  const {scene,board}=this.o;this.actor?.setVisible(false);let frame=0;
  const walker=framedArt(scene,from,feet,'npc_mountain_alpaca_walk','walk0',height).setOrigin(.5,1);board.add(walker);
  this.rewardFinalizers.push(()=>{if(walker.active)walker.setX(to);});
  if(this.o.reduced){walker.setX(to);return;}
  this.motions.push(scene.tweens.add({targets:walker,x:to,duration,ease:'Sine.easeInOut'}));
  const steps=Array.from({length:Math.ceil(duration/100)},(_,i)=>Math.min((i+1)*100,duration));
  for(const ms of steps)this.feedbackGate?.delay(ms,()=>{if(walker.active){frame=(frame+1)%4;const next=framedArt(scene,0,0,'npc_mountain_alpaca_walk','walk'+frame,height);walker.setFrame(next.frame.name).setScale(height/next.height);next.destroy();if(ms===duration)walker.setX(to);}});
 }
 private crossBridge(span:number,start=X0,y=435,unit=U){const cart=art(this.o.scene,start-60,y-30,'mountain_wool_cart',130).setOrigin(.5,1);this.o.board.add(cart);const end=start+span*unit+60,finish=()=>{if(cart.active)cart.setX(end);};this.rewardFinalizers.push(finish);if(this.o.reduced)finish();else{this.motions.push(this.o.scene.tweens.add({targets:cart,x:end,duration:620}));this.feedbackGate?.delay(1320,finish);}}
 private commitReward(){if(this.rewarded)return;this.rewarded=true;this.reward?.();}
 applyReducedMotion(){this.o.reduced=true;this.cancel();this.stop();if(this.correct){this.commitReward();this.rewardFinalizers.forEach(f=>f());}}
 feedback(correct:boolean,sequence?:FeedbackSequence){
  if(!sequence)return;this.feedbackGate=sequence;this.correct=correct;
  if(!correct){const selected=this.selected;if(selected&&!this.o.reduced){const x=selected.x;this.motions.push(this.o.scene.tweens.add({targets:selected,x:x+4,duration:80,yoyo:true,repeat:2}));sequence.delay(490,()=>{if(this.alive()){this.stop();selected.setX(x);}});}return;}
  const cutting=['ribbon_cut','sort_lengths'].includes(this.o.data.mode);
  sequence.delay(cutting?200:700,()=>{if(this.alive())this.commitReward();});sequence.delay(cutting?2000:1400,()=>{if(this.alive())this.stop();});sequence.delay(cutting?2200:1850,()=>{});
 }
}
