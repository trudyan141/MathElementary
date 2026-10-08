import Phaser from 'phaser';

const CRANE_PALLET_LOAD_Y=45;
import {art,framedArt,numberDisplay} from './gameplayArt';
import {soundService,type SceneSound} from '../services/audio';
import type {FeedbackSequence} from './feedbackSequence';
import {cityAssemblyAnswer,cityRelations,citySlots,type CityData,type CitySlot} from '../../../../packages/shared-types/src/shape-city-games';

import {cityPieceFits,placeCityPiece,placeCityParcel,type CityWork} from '../models/shapeCityRound';
export {newCityWork,type CityWork} from '../models/shapeCityRound';
export function cityArt(d:CityData):string[]{
 if(d.cityVersion!==1)return [];
 const common=['shape_city_path_tile_v1','number_tile','number_socket','icon_star','chibi_star_sparkle','completion_button','white_rabbit_npc','phase3_cube','phase3_cuboid','shape_circle','shape_square','shape_triangle','shape_rectangle'];
 const specific:Record<string,string[]>={city_window:['city_facade','city_curtain','courier_bird'],city_post:['quest_mailbox','city_parcel','city_mail_van','phase3_wheel_dust'],city_shelf:['city_shelf','city_toy_bear'],city_train:['city_train_modular'],city_fountain:['city_fountain','city_flowerpot'],city_crane:['city_crane','city_hook','city_delivery_bell'],city_delivery:['quest_mailbox','city_bench','city_parcel'],city_stage:['city_stage','city_parcel'],city_gift:d.objects||[],city_match:d.objects||[]};
 return [...new Set([...common,...(specific[d.mode]||[])])];
}
type Host={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:CityData;work:CityWork;expected:string|number;choices:(string|number)[];reduced:boolean;hideHelper?:boolean;locked:()=>boolean;answer:(v:string|number)=>void;register:(v:Phaser.GameObjects.Container)=>void;manipulated:()=>void;playDeparture:(duration:number)=>SceneSound};
/** One shared Admin/client board. Slots, model and scoring all use the same immutable geometry. */
export class ShapeCityBoard{
 private model?:Phaser.GameObjects.Container;private moving:Phaser.GameObjects.Container[]=[];private interactive:Phaser.GameObjects.Container[]=[];private slots=new Map<string,Phaser.GameObjects.Container>();private flying=false;private destination?:Phaser.GameObjects.Container;private actor?:Phaser.GameObjects.Container;private reference?:Phaser.GameObjects.Container;private occluder?:Phaser.GameObjects.Image;
 private craneRig?:{hook:Phaser.GameObjects.Container;sync:()=>void};
 constructor(private o:Host){}
 private group(x:number,y:number,parent=this.o.board){const c=this.o.scene.add.container(x,y);parent.add(c);return c;}
 private image(key:string,x:number,y:number,h:number,parent=this.o.board){const image=art(this.o.scene,x,y,key,h);parent.add(image);return image;}
 private blocked(){return this.flying||this.o.locked()||!this.o.board.active;}
 private touch(c:Phaser.GameObjects.Container,w:number,h:number,fn:()=>void){
  const ratio=Math.max(.1,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX);
  c.setSize(Math.max(w,64/ratio),Math.max(h,88/ratio)).setInteractive({useHandCursor:true});let down=false;
  c.on('pointerdown',()=>{if(this.blocked())return;down=true;soundService.unlock();this.o.manipulated();});c.on('pointerout',()=>down=false);c.on('pointerup',()=>{if(down&&!this.blocked()){soundService.playPop();fn();}down=false;});this.interactive.push(c);this.o.register(c);c.once('destroy',()=>{this.interactive=this.interactive.filter(item=>item!==c);});return c;
 }
 private motion(c:Phaser.GameObjects.Container,config:Omit<Phaser.Types.Tweens.TweenBuilderConfig,'targets'>){if(this.o.reduced)return;const remove=()=>t.remove(),t=this.o.scene.tweens.add({targets:c,...config,onComplete:(...args)=>{c.off('destroy',remove);config.onComplete?.(...args);},onStop:(...args)=>{c.off('destroy',remove);config.onStop?.(...args);}});c.once('destroy',remove);}
 private bounce(c:Phaser.GameObjects.Container){soundService.playSoftRetry();this.motion(c,{x:c.x+8,duration:85,yoyo:true,repeat:1});}
 private local(p:Phaser.Input.Pointer){return this.o.board.getWorldTransformMatrix().applyInverse(p.worldX,p.worldY);}
 private token(shape:string,x:number,y:number,h=100){const c=this.group(x,y);this.image(shape==='cube'?'phase3_cube':shape==='cuboid'?'phase3_cuboid':'shape_'+shape,0,0,h,c);return c;}
 private marker(c:Phaser.GameObjects.Container,id:string){const star=this.image('icon_star',0,-65,35,c).setVisible(this.o.work.marked.has(id));this.touch(c,150,170,()=>{if(this.o.work.marked.has(id))this.o.work.marked.delete(id);else this.o.work.marked.add(id);star.setVisible(this.o.work.marked.has(id));});}
 private trayPosition(i:number,n:number){const cols=Math.min(3,n),row=Math.floor(i/cols),count=Math.min(cols,n-row*cols);return {x:(i%cols-(count-1)/2)*280,y:830+row*145};}
 private draggable(c:Phaser.GameObjects.Container,drop:(point:Phaser.Math.Vector2)=>boolean,tap?:()=>void){
  const scene=this.o.scene,home={x:c.x,y:c.y},ratio=Math.max(.1,scene.game.canvas.clientWidth/scene.scale.width*this.o.board.scaleX);let dragging=false,down=false;
  c.setSize(Math.max(145,64/ratio),Math.max(150,88/ratio)).setInteractive({useHandCursor:true});scene.input.setDraggable(c);this.interactive.push(c);this.o.register(c);
  c.on('pointerdown',()=>{down=!this.blocked();soundService.unlock();this.o.manipulated();});
  c.on('dragstart',()=>{if(this.blocked())return;dragging=true;this.o.board.bringToTop(c);if(!this.o.reduced)c.setScale(1.06,.96);});
  c.on('drag',(p:Phaser.Input.Pointer)=>{if(dragging&&!this.blocked()){const at=this.local(p);c.setPosition(at.x,at.y);}});
  c.on('pointerup',()=>{if(down&&!dragging&&!this.blocked())tap?.();down=false;});
  c.on('dragend',(p:Phaser.Input.Pointer)=>{if(!dragging)return;dragging=false;c.setScale(1);if(this.blocked()||!drop(this.local(p))){c.setPosition(home.x,home.y);if(!this.blocked())this.bounce(c);}});
 }
 private snap(c:Phaser.GameObjects.Container,x:number,y:number,after:()=>void){
  if(this.flying||this.o.locked())return;this.flying=true;let ended=false;const scene=this.o.scene;
  const finish=()=>{if(ended)return;ended=true;timer.remove();if(!c.active||!this.o.board.active)return;scene.tweens.killTweensOf(c);c.setPosition(x,y).setScale(1);this.flying=false;soundService.playMaterial('wood');after();};
  const timer=scene.time.delayedCall(750,finish);c.once('destroy',()=>{timer.remove();this.flying=false;});
  if(this.o.reduced)finish();else scene.tweens.add({targets:c,x,y,duration:220,ease:'Back.easeOut',onComplete:finish});
 }
 private submit(v:string|number){if(!this.blocked())this.o.answer(v);}
 private helper(x=500,y=740){const c=this.group(x,y);this.image('white_rabbit_npc',0,0,150,c);this.actor=c;return c;}
 private label(text:string,x:number,y:number,size=32){const t=this.o.scene.add.text(x,y,text,{fontFamily:'"Baloo 2", Nunito, sans-serif',fontSize:`${size}px`,fontStyle:'bold',color:'#5C3D2E',stroke:'#FFF8EE',strokeThickness:5,align:'center',padding:{x:10,y:6},wordWrap:{width:Math.max(270,size*5)}}).setOrigin(.5);this.o.board.add(t);return t;}
 render(){
  const d=this.o.data;if(!this.o.hideHelper&&!d.familyMechanic&&d.mode!=='city_delivery')this.helper();
  if(d.mode==='city_window')this.windows();
  else if(d.mode==='city_vehicle'||d.mode==='city_model')this.assembly();
  else if(d.mode==='city_post')this.post();
  else if(d.mode==='city_crane')this.crane();
  else if(d.mode==='city_gift'||d.mode==='city_match')this.objects();
  else if(d.mode==='city_radio')this.radio();
  else if(d.mode==='city_train')this.train();
  else this.position();
 }
 private windowToken(shape:string,x:number,y:number,parent:Phaser.GameObjects.Container){const image=this.image(shape==='missing'?'number_socket':'shape_'+shape,x,y,78,parent),limit=this.o.data.model.length===4?85:120;if(image.displayWidth>limit)image.setScale(image.scaleX*limit/image.displayWidth);return image;}
 private windows(){
  const {data:d,work:w}=this.o,n=d.model.length,spacing=n===4?100:130;
  const reference=this.group(-305,530),wall=this.group(305,530);this.image('city_facade',0,0,430,reference);this.image('city_facade',0,0,430,wall);
  this.label('Nhà mẫu',reference.x,240);this.label('Nhà làm',wall.x,240);
  d.model.forEach((shape:string,i:number)=>this.windowToken(shape,(i-(n-1)/2)*spacing,25,reference));
  d.model.forEach((shape:string,i:number)=>{const c=this.group((i-(n-1)/2)*spacing,25,wall);this.slots.set(String(i),c);const wrong=i===d.faultIndex;const image=this.windowToken(wrong&&d.introMissing?'missing':wrong?d.wrongShape:shape,0,0,c);if(w.selected===i)image.setAlpha(.25);
   this.touch(c,90,100,()=>{if(!wrong){this.bounce(c);return;}w.selected=i;image.setAlpha(.25);if(!this.o.reduced)this.o.scene.tweens.add({targets:image,y:-12,duration:150});});
  });
  d.choices.forEach((shape:string,i:number)=>{const p=this.trayPosition(i,d.choices.length),c=this.token(shape,p.x,p.y,110);this.touch(c,160,160,()=>{if(w.selected===undefined){this.bounce(c);return;}this.submit(w.selected+':'+shape);});});
  // Keep the helper below the facade (bottom y=745), clear of the answer tray.
  if(this.actor){this.actor.setPosition(500,835);this.o.board.bringToTop(this.actor);}
  this.model=wall;
 }
 private drawAssembly(parent:Phaser.GameObjects.Container,reference:boolean){
  const d=this.o.data,w=this.o.work;for(const s of citySlots(d)){
   const c=this.group(s.x,s.y,parent);this.image(s.shape==='cube'?'phase3_cube':s.shape==='cuboid'?'phase3_cuboid':'shape_'+s.shape,0,0,s.height,c);
   if(!reference){c.setAlpha(w.placed.has(s.id)?1:.2);this.slots.set(s.id,c);}else c.setAlpha(1);
  }
 }
 private assembly(){
  const d=this.o.data,w=this.o.work,reference=this.group(-335,485),target=this.group(250,485);this.drawAssembly(reference,true);this.drawAssembly(target,false);this.model=target;this.label('Mẫu',reference.x,270);this.label('Con ghép',target.x,270);
  citySlots(d).forEach((s,i)=>{const p=this.trayPosition(i,citySlots(d).length),c=this.token(s.shape,p.x,p.y,s.height);if(w.consumed.has(s.id)){c.setVisible(false);return;}
   const place=(at:Phaser.Math.Vector2)=>{const targetSlot=citySlots(d).find(slot=>!w.placed.has(slot.id)&&Math.hypot(at.x-(target.x+slot.x),at.y-(target.y+slot.y))<95);if(!targetSlot||!cityPieceFits(d,w,s.id,targetSlot.id))return false;
    this.snap(c,target.x+targetSlot.x,target.y+targetSlot.y,()=>{if(!placeCityPiece(d,w,s.id,targetSlot.id))return;c.setVisible(false).disableInteractive();this.slots.get(targetSlot.id)!.setAlpha(1);if(w.placed.size===d.slots.length)this.submit(cityAssemblyAnswer(d));});return true;};
   this.draggable(c,place,()=>{const slot=citySlots(d).find(t=>cityPieceFits(d,w,s.id,t.id));if(slot)place(new Phaser.Math.Vector2(target.x+slot.x,target.y+slot.y));else this.bounce(c);});
  });
 }
 private post(){
  const {data:d,work:w}=this.o,bins=new Map<string,Phaser.GameObjects.Container>();
  d.shapes.forEach((shape:string,i:number)=>{const c=this.group((i-(d.shapes.length-1)/2)*260,470);const open=framedArt(this.o.scene,0,120,'quest_mailbox','open',240).setOrigin(.5,1),closed=framedArt(this.o.scene,0,120,'quest_mailbox','closed',240).setOrigin(.5,1).setAlpha(0);c.add([open,closed]);c.setData('open',open).setData('closed',closed);this.image('shape_'+shape,0,-165,65,c);bins.set(shape,c);});
  d.parcels.forEach((shape:string,i:number)=>{const p=this.trayPosition(i,d.parcels.length),c=this.group(p.x,p.y);this.image('city_parcel',0,0,85,c);this.image('shape_'+shape,-10,0,40,c);if(w.placed.has(String(i))){c.setVisible(false);return;}
   const drop=(at:Phaser.Math.Vector2)=>{const bin=bins.get(shape)!;if(Math.hypot(at.x-bin.x,at.y-bin.y)>140)return false;this.snap(c,bin.x,bin.y+15,()=>{if(!placeCityParcel(d,w,i,shape))return;c.setVisible(false).disableInteractive();this.receiveMail(bin,w.placed.size===d.parcels.length);});return true;};
   this.draggable(c,drop); // Tap a parcel then the matching mailbox is an equivalent accessible route.
   this.touchParcelBins(c,bins,i,drop);
  });
 }
 private receiveMail(bin:Phaser.GameObjects.Container,complete:boolean){
  const open=bin.getData('open') as Phaser.GameObjects.Image,closed=bin.getData('closed') as Phaser.GameObjects.Image;
  this.flying=true;let ended=false;const scene=this.o.scene;
  const finish=()=>{if(ended)return;ended=true;timer.remove();if(!bin.active||!this.o.board.active)return;scene.tweens.killTweensOf([open,closed]);open.setAlpha(complete?0:1);closed.setAlpha(complete?1:0);this.flying=false;if(complete)this.submit(this.o.expected);};
  const timer=scene.time.delayedCall(850,finish);bin.once('destroy',()=>{ended=true;timer.remove();this.flying=false;});
  if(this.o.reduced){open.setAlpha(0);closed.setAlpha(1);scene.time.delayedCall(180,finish);return;}
  scene.tweens.add({targets:open,alpha:0,duration:180});scene.tweens.add({targets:closed,alpha:1,duration:180,onComplete:()=>{if(complete)scene.time.delayedCall(240,finish);else scene.time.delayedCall(240,()=>{if(!bin.active||ended)return;scene.tweens.add({targets:closed,alpha:0,duration:180});scene.tweens.add({targets:open,alpha:1,duration:180,onComplete:finish});});}});
 }
 private touchParcelBins(c:Phaser.GameObjects.Container,bins:Map<string,Phaser.GameObjects.Container>,index:number,drop:(p:Phaser.Math.Vector2)=>boolean){
  c.on('pointerup',()=>{if(!this.blocked()&&c.visible){this.o.work.selected=index;}});
  for(const bin of bins.values())bin.on('city-drop',()=>{if(this.blocked()||this.o.work.selected!==index||!c.visible)return;this.o.work.selected=undefined;if(!drop(new Phaser.Math.Vector2(bin.x,bin.y)))this.bounce(c);});
  for(const bin of bins.values())if(!bin.getData('cityInteractive')){bin.setData('cityInteractive',true);this.touch(bin,220,240,()=>bin.emit('city-drop'));}
 }
 private crane(){
  const {data:d,work:w,scene}=this.o,crane=this.image('city_crane',-340,500,355);
  // Normalized pin in the canonical full crane texture, not its transparent bounding-box edge.
  const pin={x:crane.x+crane.displayWidth*(.945-.5),y:crane.y+crane.displayHeight*(.258-.5)};
  const cable=framedArt(scene,pin.x,pin.y,'city_hook','cable',10).setOrigin(.5,0);this.o.board.add(cable);
  const home={x:pin.x,y:pin.y+45},hook=this.group(home.x,home.y);this.image('city_hook',0,0,70,hook).setOrigin(.5,0);
  const sync=()=>{if(!hook.active||!cable.active)return;const dx=hook.x-pin.x,dy=hook.y-pin.y;cable.setPosition(pin.x,pin.y).setDisplaySize(7,Math.hypot(dx,dy)+3).setRotation(Math.atan2(dy,dx)-Math.PI/2);};
  this.craneRig={hook,sync};sync();
  const order=this.group(250,350);this.label('Đơn mẫu',250,255);let k=0;
  for(const shape of ['cube','cuboid'])for(let n=0;n<d.order[shape];n++)this.image('phase3_'+shape,(k++-(d.order.cube+d.order.cuboid-1)/2)*95,0,70,order);
  const pallet=this.group(160,620);this.model=pallet;this.image('number_tile',0,CRANE_PALLET_LOAD_Y,115,pallet).setDisplaySize(540,110);
  const redraw=()=>{pallet.list.slice(1).forEach(c=>c.destroy());w.pallet.forEach((shape,i)=>{const c=this.group((i-(w.pallet.length-1)/2)*95,CRANE_PALLET_LOAD_Y,pallet);this.image('phase3_'+shape,0,0,80,c);this.touch(c,85,120,()=>{w.pallet.splice(i,1);redraw();});});};redraw();
  ['cube','cuboid'].forEach((shape,i)=>{const c=this.token(shape,-230+i*230,865,115);this.touch(c,180,180,()=>{
    if(w.pallet.length>=5){this.bounce(c);return;}
    const cargo=this.group(0,70,hook);this.image('phase3_'+shape,0,0,75,cargo);cargo.setVisible(false);
    this.flying=true;let ended=false,deposited=false;
    const deposit=()=>{if(deposited||!this.o.board.active)return;deposited=true;cargo.setVisible(false);w.pallet.push(shape);redraw();soundService.playMaterial('wood');};
    const finish=()=>{if(ended)return;ended=true;timer.remove();scene.tweens.killTweensOf(hook);this.flying=false;if(hook.active&&this.o.board.active){deposit();hook.setPosition(home.x,home.y);sync();}cargo.destroy();};
    const timer=scene.time.delayedCall(2100,finish);
    const cancel=()=>{ended=true;timer.remove();this.flying=false;};hook.once('destroy',cancel);cargo.once('destroy',()=>hook.off('destroy',cancel));
    const go=(x:number,y:number,duration:number,next:()=>void)=>{if(ended||!hook.active)return;this.motion(hook,{x,y,duration,ease:'Sine.easeInOut',onUpdate:sync,onComplete:next});};
    if(this.o.reduced){finish();return;}
    // Cargo shares the hook transform; cable is recomputed from the fixed crane pin each frame.
    const dropX=pallet.x+w.pallet.length*95/2;
    go(c.x,c.y-70,280,()=>{cargo.setVisible(true);soundService.playMaterial('wood');go(c.x,490,280,()=>go(dropX,490,360,()=>go(dropX,pallet.y+CRANE_PALLET_LOAD_Y-70,240,()=>{
      deposit();go(home.x,home.y,220,finish);
    })));});
   });});
  const confirm=this.group(420,865),bell=this.group(0,-68,confirm);this.image('city_delivery_bell',0,0,136,bell).setOrigin(.5,0);confirm.setData('action','complete');
  this.touch(confirm,170,170,()=>{
    this.ringDeliveryBell();this.flying=true;let ended=false;
    const finish=()=>{if(ended)return;ended=true;timer.remove();if(!bell.active||!this.o.board.active)return;scene.tweens.killTweensOf(bell);bell.setAngle(0).setScale(1);this.flying=false;this.submit(w.pallet.filter(s=>s==='cube').length+','+w.pallet.filter(s=>s==='cuboid').length);};
    const timer=scene.time.delayedCall(650,finish);bell.once('destroy',()=>{timer.remove();this.flying=false;});
    if(this.o.reduced){finish();return;}
    this.motion(bell,{angle:18,scaleX:1.06,scaleY:.96,duration:60,ease:'Sine.easeOut',onComplete:()=>{
      this.motion(bell,{angle:-18,duration:70,yoyo:true,repeat:2,ease:'Sine.easeInOut',onComplete:()=>this.motion(bell,{angle:0,scaleX:1,scaleY:1,duration:90,onComplete:finish})});
    }});
  });
 }
 private ringDeliveryBell(){
  const scene=this.o.scene,sound=soundService.playDeliveryBell(),pause=()=>sound.pause(),resume=()=>sound.resume();
  const stop=()=>{sound.stop();scene.events.off('pause',pause);scene.events.off('resume',resume);scene.events.off('sleep',pause);scene.events.off('wake',resume);scene.events.off('shutdown',stop);this.o.board.off('destroy',stop);timer.remove();};
  const timer=scene.time.delayedCall(900,stop);
  scene.events.on('pause',pause);scene.events.on('resume',resume);scene.events.on('sleep',pause);scene.events.on('wake',resume);scene.events.once('shutdown',stop);this.o.board.once('destroy',stop);
 }
 private objects(){
  const d=this.o.data;if(d.mode==='city_match'){this.label('Mẫu',0,265);this.image('phase3_'+d.solid,0,390,155);}
  d.objects.forEach((key:string,i:number)=>{const c=this.group((i-(d.objects.length-1)/2)*280,680);this.image(key,0,0,150,c);this.touch(c,230,220,()=>{this.destination=c;this.submit(key);});});
 }
 private radio(){
  const d=this.o.data;d.shapes.forEach((shape:string,i:number)=>{const c=this.token(shape,(i-(d.shapes.length-1)/2)*230,650,130);this.touch(c,200,230,()=>{this.destination=c;this.submit(shape);});});
 }
 private train(){
  // Both insertion positions remain BEHIND the engine, relative to the starred coach.
  this.reference=this.group(-140,535);
  this.reference.add(framedArt(this.o.scene,0,0,'city_train_modular','coach',260));
  this.reference.add(framedArt(this.o.scene,590,0,'city_train_modular','engine',260));
  this.image('icon_star',0,-120,48,this.reference);
  const targets=cityRelations('city_train').map(relation=>{
   const c=this.group(relation==='front'?140:-420,535);this.image('number_socket',0,0,135,c);
   c.setData('relation',relation);this.slots.set(relation,c);return c;
  });
  const coach=this.group(0,875);coach.add(framedArt(this.o.scene,0,0,'city_train_modular','coach',260));this.moving.push(coach);
  const select=(target:Phaser.GameObjects.Container)=>{this.destination=target;this.submit(String(target.getData('relation')));};
  this.draggable(coach,at=>{const target=targets.find(t=>Math.abs(at.x-t.x)<135&&Math.abs(at.y-t.y)<120);if(!target)return false;select(target);return true;});
  targets.forEach(target=>this.touch(target,240,230,()=>select(target)));
 }
 private position(){
  const {data:d}=this.o,mode=d.mode;let prop='city_parcel';
  const coordinates:Record<string,[number,number]>={left:[-330,570],right:[330,570],above:[0,395],below:[0,685],front:[280,620],behind:[-280,480],between:[0,610]};
  if(mode==='city_shelf'){this.image('city_shelf',0,535,410);this.image('phase3_cuboid',0,535,80);prop='city_toy_bear';}
  else if(mode==='city_fountain'){this.image('city_fountain',0,510,265);prop='city_flowerpot';}
  else if(mode==='city_delivery'){this.o.board.add(framedArt(this.o.scene,-250,490,'quest_mailbox','closed',230));this.image('city_bench',250,510,160);coordinates.left=[-470,650];coordinates.right=[470,650];}
  else {this.occluder=this.image('city_stage',0,535,500);coordinates.front=[300,790];coordinates.behind=[-290,390];}
  const targets=cityRelations(mode).map(relation=>{const at=coordinates[relation],c=this.group(at[0],at[1]);this.image('number_socket',0,0,135,c);c.setData('relation',relation);return c;});
  const c=this.group(0,875);this.image(prop,0,0,prop==='city_toy_bear'?130:100,c);this.moving.push(c);
  const drop=(at:Phaser.Math.Vector2)=>{const target=targets.find(t=>Math.hypot(at.x-t.x,at.y-t.y)<110);if(!target)return false;this.destination=target;this.submit(String(target.getData('relation')));return true;};
  this.draggable(c,drop);targets.forEach(t=>this.touch(t,155,160,()=>{this.destination=t;this.submit(String(t.getData('relation')));}));
  if(mode==='city_stage'){const stage=this.o.board.list.find(o=>(o as Phaser.GameObjects.Image).texture?.key==='city_stage');if(stage&&d.relation==='behind')this.o.board.moveBelow(targets.find(t=>t.getData('relation')==='behind')!,stage);}
 }
 canAnswer(value:string|number){const {data:d,work:w}=this.o;if(this.blocked())return false;if(d.mode==='city_crane')return value===w.pallet.filter(s=>s==='cube').length+','+w.pallet.filter(s=>s==='cuboid').length;if(['city_vehicle','city_model','city_post'].includes(d.mode))return w.placed.size===(d.slots?.length??d.parcels.length);return true;}
 feedback(correct:boolean,sequence?:FeedbackSequence){
  if(this.actor){this.actor.removeAll(true);this.image('white_rabbit_npc',0,0,150,this.actor);if(!this.o.reduced)sequence?.tween({targets:this.actor,y:this.actor.y-14,duration:160,yoyo:true,repeat:1});}
  if(!correct){this.moving.forEach(c=>c.setPosition(0,875));if(this.destination&&!this.o.reduced)sequence?.tween({targets:this.destination,angle:4,duration:95,yoyo:true,repeat:1});return;}
  const d=this.o.data;
  if(d.mode==='city_window'){const c=this.slots.get(String(d.faultIndex));if(c){c.removeAll(true);this.windowToken(d.model[d.faultIndex],0,0,c);c.add(framedArt(this.o.scene,0,-5,'courier_bird','awake',62));for(const side of [-1,1]){const curtain=this.image('city_curtain',side*16,0,82,c);curtain.setScale(curtain.scaleX*.55,curtain.scaleY);if(this.o.reduced)curtain.setX(side*48);else sequence?.tween({targets:curtain,x:side*48,duration:400,ease:'Sine.easeOut'});}}}
  if(this.destination&&this.moving.length){const target=this.destination;this.moving.forEach(c=>{const dock=()=>{if(d.mode==='city_stage'&&d.relation==='behind'&&this.occluder){this.o.board.moveTo(c,Math.max(0,this.o.board.getIndex(this.occluder)));c.setPosition(target.x,target.y+10);}};if(this.o.reduced){c.setPosition(target.x,target.y);dock();}else sequence?.tween({targets:c,x:target.x,y:target.y,duration:300,ease:'Back.easeOut',onComplete:dock});});}
  const targets=this.model?[this.model]:this.destination?[this.destination]:this.moving;
  if(d.mode!=='city_crane'&&!this.o.reduced&&targets.length)sequence?.tween({targets,scaleX:1.05,scaleY:.96,duration:200,yoyo:true,ease:'Sine.easeOut'});
  if(d.mode==='city_vehicle'&&this.model&&!this.o.reduced){for(const s of citySlots(d).filter(s=>s.shape==='circle')){const wheel=this.slots.get(s.id);if(wheel)sequence?.tween({targets:wheel,angle:360,duration:650});}sequence?.tween({targets:this.model,x:this.model.x+120,duration:800,ease:'Sine.easeInOut'});}
  if(d.mode==='city_post'){
   // Drive on the foreground road, below the mailbox posts and clear of the helper.
   const van=this.group(-500,790);this.image('city_mail_van',0,0,170,van);
   if(this.o.reduced||!sequence)van.setX(250);
   else{
    const engine=this.o.playDeparture(1400);van.once('destroy',()=>engine.stop());
    sequence.tween({targets:van,x:250,duration:1400,ease:'Sine.easeInOut',onComplete:()=>engine.stop(),onStop:()=>engine.stop()});
    // Reuse the bus's finite road puffs, trailing the rear wheel in board coordinates.
    for(let burst=0;burst<6;burst++)sequence.delay(burst*190,()=>{
     if(!van.active||soundService.settings.reducedMotion)return;
     const puff=this.image('phase3_wheel_dust',van.x-110,van.y+55,44).setAlpha(.7);
     this.o.board.moveTo(puff,this.o.board.getIndex(van));const scale=puff.scaleX;
     sequence.tween({targets:puff,x:puff.x-55,y:puff.y-20,scaleX:scale*1.7,scaleY:scale*1.4,alpha:0,duration:450,ease:'Sine.easeOut',onComplete:()=>puff.destroy()});
    });
   }
  }
  if(d.mode==='city_train')this.slots.forEach(slot=>slot.setVisible(false));
  if(d.mode==='city_train'&&this.reference&&!this.o.reduced){sequence?.delay(350,()=>{sequence.tween({targets:[this.reference!,...this.moving],x:'+=100',duration:650,ease:'Sine.easeInOut'});});}
  if(d.mode==='city_fountain'){for(let i=0;i<5;i++){const drop=this.image('chibi_star_sparkle',(i-2)*30,410,22);if(!this.o.reduced)sequence?.tween({targets:drop,y:350-Math.abs(i-2)*15,alpha:0,duration:550});}}
  if(d.mode==='city_crane'&&this.model&&this.craneRig&&!this.o.reduced){
   const pallet=this.model,{hook,sync}=this.craneRig;
   sequence?.tween({targets:hook,x:pallet.x,y:pallet.y+CRANE_PALLET_LOAD_Y-90,duration:280,ease:'Sine.easeInOut',onUpdate:sync,onComplete:()=>{
    if(!hook.active||!pallet.active)return;
    sequence?.tween({targets:[pallet,hook],y:'-=70',duration:650,ease:'Sine.easeInOut',onUpdate:sync});
   }});
  }
  if(d.mode==='city_match'&&this.destination&&!this.o.reduced)sequence?.tween({targets:this.destination,x:360,y:500,duration:550,ease:'Back.easeOut'});
  const star=this.image('chibi_star_sparkle',0,540,100);if(!this.o.reduced)sequence?.tween({targets:star,y:star.y-55,alpha:0,duration:650});
  sequence?.delay(900,()=>{});
 }
 keyboard(key:string){if(this.blocked())return true;const i=Number(key)-1;if(i>=0&&i<this.interactive.length){this.interactive[i].emit('pointerdown');this.interactive[i].emit('pointerup');return true;}return false;}
}
