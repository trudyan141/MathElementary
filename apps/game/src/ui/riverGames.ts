import {riverTreeToken} from '../../../../packages/shared-types/src/river-games';
import {completionControl} from './completionControl';
import {riverPoint,driftAlongRiver} from './riverMotion';
import Phaser from 'phaser';
import {art,framedArt,numberDisplay,mathSign} from './gameplayArt';
import {soundService} from '../services/audio';
import type {FeedbackSequence} from './feedbackSequence';
import type {LessonAnswer} from '../models/lessonSession';
export const RIVER_ART=['arithmetic_orchard_bg','river_apple_tree','forest_stream','leaf_particle','forest_log','forest_bridge','tree_apple','orchard_supply_tray','orchard_ten_frame','wooden_sign','number_tile','number_socket','puzzle_gate_leaf','cta_play_plate','fruit_transfer_arrow','phase3_bundle_tie','river_raft','completion_button','river_tree_island_base','pear','berry','nene_carry_basket','river_lotus_lantern','river_lotus_bay_bg','phase3_water_splash','chibi_star_sparkle'];
export type RiverWork={selected:Set<number>;page:number;illustrated:boolean};
type Options={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:Record<string,any>;work:RiverWork;choices:LessonAnswer[];expected:LessonAnswer;reduced:boolean;locked:()=>boolean;answer:(v:LessonAnswer)=>void;redraw:()=>void;manipulated:()=>void;register:(c:Phaser.GameObjects.Container)=>void};
/** Each activity has its own visible action; shared counters only implement math glyphs. */
export class RiverBoard{
 private lotusSprites:Phaser.GameObjects.Container[]=[];
 private resetRaftAssembly?:()=>void;private resetTreeLeaves?:()=>void;private resetHarvest?:()=>void;private catcher?:Phaser.GameObjects.Container;private leafFlights=0;private moving=false;private raftTweens=new Map<Phaser.GameObjects.Container,Phaser.Tweens.Tween>();private slot?:Phaser.GameObjects.Container;private chosenBridge?:Phaser.GameObjects.Container;
 constructor(private o:Options){const scale=Math.min(1,(o.scene.scale.width-120)/1380,o.scene.scale.height/1080);o.board.setScale(Math.max(.15,scale));o.board.setY(Math.max(0,(o.scene.scale.height-1080*scale)/2));}
 private blocked(){return this.moving||this.o.locked()||!this.o.board.active;}
 private group(x:number,y:number){const c=this.o.scene.add.container(x,y);this.o.board.add(c);return c;}
 private image(key:string,x:number,y:number,h:number){const p=art(this.o.scene,x,y,key,h);this.o.board.add(p);return p;}
 private interactive(c:Phaser.GameObjects.Container,width:number,height:number,action:()=>void){
  const ratio=Math.max(.05,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX);
  c.setSize(Math.max(width,64/ratio),Math.max(height,88/ratio)).setInteractive({useHandCursor:true});
  c.on('pointerdown',()=>{if(!this.blocked()&&!this.o.reduced)c.setScale(1.06,.94);});
  c.on('pointerout',()=>c.setScale(1));c.on('pointerup',()=>{c.setScale(1);if(this.blocked())return;soundService.playPop();this.o.manipulated();action();});return c;
 }
 private equation(a:number,b:number,answer:LessonAnswer|undefined,x=0,y=295,op='-',missing=false){
  const c=this.group(x,y),step=105;c.add(art(this.o.scene,0,0,'wooden_sign',170).setDisplaySize(650,170));
  c.add(numberDisplay(this.o.scene,-2*step,0,a,60));
  c.add(mathSign(this.o.scene,-step,0,op,44));
  if(missing)c.add(art(this.o.scene,0,0,'number_socket',90));else c.add(numberDisplay(this.o.scene,0,0,b,60));
  c.add(mathSign(this.o.scene,step,0,'=',44));
  if(answer===undefined)c.add(art(this.o.scene,2*step,0,'number_socket',90));else c.add(numberDisplay(this.o.scene,2*step,0,Number(answer),60));
  if(missing)this.slot=this.group(x,y);else if(answer===undefined)this.slot=this.group(x+2*step,y);
 }
 private complete(x:number,y:number,action:()=>void){const ratio=this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX,c=completionControl(this.o.scene,x,y,()=>{if(this.blocked())return;soundService.playPop();this.o.manipulated();action();},this.o.reduced,ratio,()=>!this.blocked());this.o.board.add(c);this.o.register(c);return c;}
 private confirm(value:()=>number){this.complete(0,920,()=>this.o.answer(value()));}
 private choices(y=925){this.o.choices.forEach((value,i)=>{const c=this.group((i-(this.o.choices.length-1)/2)*310,y);c.add(art(this.o.scene,0,0,'number_tile',150));c.add(typeof value==='number'?numberDisplay(this.o.scene,0,0,value,76):mathSign(this.o.scene,0,0,String(value),65));c.setData('answerValue',value);this.interactive(c,220,160,()=>this.o.answer(value));this.o.register(c);});}
 private toggle(id:number,c:Phaser.GameObjects.Container,weight=1){const w=this.o.work;if(w.selected.has(id))w.selected.delete(id);else w.selected.add(id);c.setData('removed',w.selected.has(id));if(this.o.data.profile==='R02')this.moveRaft(c,w.selected.has(id));else c.setAlpha(w.selected.has(id)?.35:1);c.setData('units',weight);}
 private moveRaft(hit:Phaser.GameObjects.Container,removed:boolean,animate=true){
  const visual=hit.getData('raftVisual') as Phaser.GameObjects.Container;
  if(!visual)return;
  this.raftTweens.get(visual)?.remove();this.raftTweens.delete(visual);
  const pose={x:removed?85:0,y:removed?55:0,angle:removed?4:0,alpha:removed?.3:1};
  if(this.o.reduced||!animate){Object.assign(visual,pose);return;}
  const tween=this.o.scene.tweens.add({targets:visual,...pose,duration:removed?480:320,ease:'Sine.easeInOut',onComplete:()=>this.raftTweens.delete(visual)});
  this.raftTweens.set(visual,tween);
 }
 private buildSingleRaft(){
  const d=this.o.data,w=this.o.work,raft=this.group(0,riverPoint(0).y);
  const shore=new Map<number,Phaser.GameObjects.Container>();
  const refresh=(newId?:number)=>{
   raft.list.slice().forEach(child=>child.destroy());
   const ids=[...w.selected],spacing=42;
   ids.forEach((id,index)=>{
    const x=(index-(ids.length-1)/2)*spacing,c=this.o.scene.add.container(x,0);raft.add(c);const frame=ids.length===1?'middle':index===0?'left':index===ids.length-1?'right':'middle';c.add(framedArt(this.o.scene,0,0,'river_raft',frame,140).setDisplaySize(42,140));c.setData('unitId',id).setData('units',1);
    if(newId===id&&!this.o.reduced){const from=shore.get(id)!;c.setPosition(from.x-raft.x,from.y-raft.y);const tween=this.o.scene.tweens.add({targets:c,x,y:0,duration:320,ease:'Sine.easeOut'});c.once('destroy',()=>tween.remove());}
   });
   raft.setData('units',ids.length);
   for(const [id,c] of shore)c.setAlpha(w.selected.has(id)?.25:1).setData('removed',w.selected.has(id));
  };
  for(let id=0;id<d.a;id++){
   const columns=Math.min(d.a<=8?4:5,d.a),c=this.group((id%columns-(columns-1)/2)*230,885+Math.floor(id/columns)*125);shore.set(id,c);c.add(art(this.o.scene,0,0,'forest_log',58));c.setData('unitId',id).setData('units',1);
   this.interactive(c,200,110,()=>{const adding=!w.selected.has(id);if(adding)w.selected.add(id);else w.selected.delete(id);refresh(adding?id:undefined);});
  }
  this.resetRaftAssembly=()=>{
   this.o.scene.tweens.killTweensOf(raft);
   w.selected.clear();
   raft.setPosition(0,riverPoint(0).y).setAngle(0).setAlpha(1);
   refresh();this.moving=false;
  };
  refresh();
  this.complete(0,510,()=>{
   const answer=d.a-w.selected.size;this.moving=true;
   const finish=()=>{this.moving=false;if(this.o.board.active&&this.o.scene.sys.isActive())this.o.answer(answer);};
   if(!w.selected.size){finish();return;}
   driftAlongRiver(this.o.scene,raft,0,900,this.o.reduced,finish,{duration:1900,alpha:0});
  });
 }
 positionActors(nene:Phaser.GameObjects.Image){if(this.catcher)nene.setVisible(false);}
 private buildHarvestTree(auto=false){
  const d=this.o.data,w=this.o.work,scene=this.o.scene,tree=this.image('river_apple_tree',-400,530,500);
  const tips=[[.26,.20],[.50,.14],[.74,.22],[.17,.37],[.40,.35],[.63,.36],[.84,.43],[.25,.56],[.50,.55],[.74,.57]];
  const catcher=this.group(-400,810);this.catcher=catcher;
  catcher.add(art(scene,0,0,'nene_carry_basket',220));const caught=scene.add.container(-42,38);catcher.add(caught);
  catcher.add(framedArt(scene,-45,62,'nene_carry_basket','basket_front',28));
  const refreshBasket=()=>{caught.list.slice().forEach(child=>child.destroy());[...w.selected].filter(id=>!queue.includes(id)).forEach((_,i)=>caught.add(art(scene,(i%3-1)*21,-Math.floor(i/3)*17,'tree_apple',22)));};
  const apples=new Map<number,Phaser.GameObjects.Container>(),homes=new Map<number,{x:number;y:number}>(),queue:number[]=[];
  let active=false,deadline:Phaser.Time.TimerEvent|undefined,autoTick:((time:number,delta:number)=>void)|undefined;
  let observationReady=false;const ready=()=>{if(observationReady||!this.o.board.active)return;observationReady=true;w.illustrated=true;this.moving=false;this.choices();};
  const stop=()=>{deadline?.remove();scene.tweens.killTweensOf(catcher);for(const c of apples.values())scene.tweens.killTweensOf(c);queue.length=0;active=false;this.leafFlights=0;};
  const reset=()=>{stop();w.selected.clear();catcher.setPosition(-400,810).setScale(1);for(const [id,c] of apples){const h=homes.get(id)!;c.setPosition(h.x,h.y).setAlpha(1).setScale(1).setAngle(0).setData('removed',false);}refreshBasket();};if(!auto)this.resetHarvest=reset;
  const cancel=()=>{if(autoTick)scene.events.off('update',autoTick);stop();scene.events.off('shutdown',cancel);};this.o.board.once('destroy',cancel);scene.events.once('shutdown',cancel);
  const next=()=>{
   if(active||!queue.length||!this.o.board.active)return;
   active=true;const id=queue[0],apple=apples.get(id)!,home=homes.get(id)!,targetX=home.x+42;let ended=false;
   const finish=()=>{if(ended||!this.o.board.active)return;ended=true;deadline?.remove();scene.tweens.killTweensOf(apple);scene.tweens.killTweensOf(catcher);catcher.setX(targetX).setScale(1);apple.setAlpha(0);queue.shift();active=false;this.leafFlights=Math.max(0,this.leafFlights-1);refreshBasket();soundService.playPop();if(!this.o.reduced)scene.tweens.add({targets:catcher,scaleX:1.04,scaleY:.96,duration:130,yoyo:true,ease:'Sine.easeOut'});next();if(auto&&!queue.length&&w.selected.size===d.b){ready();}};
   if(this.o.reduced){finish();return;}
   deadline=scene.time.delayedCall(1500,finish);
   scene.tweens.add({targets:catcher,x:targetX,duration:220,ease:'Sine.easeInOut',onComplete:()=>{if(ended||!apple.active)return;scene.tweens.add({targets:apple,x:home.x,y:848,angle:12,duration:550,ease:'Sine.easeIn',onComplete:finish});}});
  };
  for(let id=0;id<d.a;id++){
   const tip=tips[id],home={x:tree.x+(tip[0]-.5)*tree.displayWidth,y:tree.y+(tip[1]-.5)*tree.displayHeight+31};const c=this.group(home.x,home.y);homes.set(id,home);apples.set(id,c);c.add(art(scene,0,0,'tree_apple',70));c.setData('unitId',id).setData('units',1).setData('removed',w.selected.has(id));if(w.selected.has(id))c.setAlpha(0);
   const pick=()=>{if(w.selected.has(id))return;w.selected.add(id);c.setData('removed',true);queue.push(id);this.leafFlights++;next();};if(!auto)this.interactive(c,100,90,pick);
  }
  refreshBasket();if(auto){
   this.moving=true;let elapsed=0,started=false;
   autoTick=(_time,delta)=>{if(observationReady||!this.o.board.active)return;elapsed+=Math.min(delta,100);
    if(!started&&elapsed>=750){started=true;for(let id=0;id<d.b;id++)if(!w.selected.has(id)){w.selected.add(id);queue.push(id);this.leafFlights++;apples.get(id)?.setData('removed',true);}next();if(!queue.length)ready();}
    if(started&&elapsed>=750+Math.max(1,d.b)*1600){stop();for(let id=0;id<d.b;id++){w.selected.add(id);apples.get(id)?.setAlpha(0);}refreshBasket();ready();}
   };
   if(w.illustrated){ready();}else scene.events.on('update',autoTick);
  }else if(d.harvestVersion===2||d.harvestVersion===3)this.numberAnswerCards();else this.complete(230,875,()=>{if(!this.leafFlights)this.o.answer(w.selected.size);});
 }
 private numberAnswerCards(target={x:260,y:295}){
  const scene=this.o.scene;
  const expected=Number(this.o.expected),values=[expected,Math.max(0,expected-1),Math.min(10,expected+1),0,1,2,3].filter((v,i,all)=>all.indexOf(v)===i).slice(0,3);
  const offset=(Number(this.o.data.a)+Number(this.o.data.b))%3,cards=[...values.slice(offset),...values.slice(0,offset)];
  cards.forEach((value,i)=>{
   const home={x:100+i*230,y:920},c=this.group(home.x,home.y);c.add(art(scene,0,0,'number_tile',125));c.add(numberDisplay(scene,0,0,Number(value),70));c.setData('answerValue',value);
   const ratio=Math.max(.05,scene.game.canvas.clientWidth/scene.scale.width*this.o.board.scaleX);c.setSize(Math.max(165,64/ratio),Math.max(155,88/ratio)).setInteractive({useHandCursor:true});scene.input.setDraggable(c);
   let dragging=false,down:number|undefined,flying=false;
   const submit=()=>{if(flying||this.blocked()||this.leafFlights){c.setPosition(home.x,home.y);return;}flying=true;this.moving=true;soundService.playPop();let done=false;
    const finish=()=>{if(done||!this.o.board.active)return;done=true;deadline?.remove();scene.tweens.killTweensOf(c);c.setPosition(home.x,home.y).setScale(1);this.moving=false;flying=false;this.o.answer(value);};
    const deadline=scene.time.delayedCall(700,finish);c.once('destroy',()=>deadline.remove());
    if(this.o.reduced)finish();else scene.tweens.add({targets:c,...target,duration:380,ease:'Sine.easeInOut',onComplete:finish});
   };
   const local=(p:Phaser.Input.Pointer)=>this.o.board.getWorldTransformMatrix().applyInverse(p.worldX,p.worldY);
   c.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.blocked()||this.leafFlights)return;down=p.id;dragging=false;});
   c.on('dragstart',()=>{if(this.blocked()||this.leafFlights)return;dragging=true;c.setScale(1.04,.96);});
   c.on('drag',(p:Phaser.Input.Pointer)=>{if(!dragging||this.blocked()||this.leafFlights)return;const point=local(p);c.setPosition(point.x,point.y);});
   c.on('pointerup',(p:Phaser.Input.Pointer)=>{if(down===p.id&&!dragging)submit();down=undefined;});
   c.on('dragend',(p:Phaser.Input.Pointer)=>{if(!dragging)return;dragging=false;c.setScale(1);const point=local(p);if(Math.abs(point.x-target.x)<=100&&Math.abs(point.y-target.y)<=80)submit();else c.setPosition(home.x,home.y);down=undefined;});
   this.o.register(c);
  });
 }
 private buildLeafTree(auto=false){
  const d=this.o.data,w=this.o.work,scene=this.o.scene;
  this.image('river_tree_island_base',-470,735,90);
  const tree=this.image('river_apple_tree',-470,505,450),token=riverTreeToken(d.treeTokenAssetId);
  // Slots belong to the green canopy, while only these separate objects are counted.
  const tips=[[.26,.20],[.50,.14],[.74,.22],[.17,.37],[.40,.35],[.63,.36],[.84,.43],[.25,.56],[.50,.55],[.74,.57]];
  const leaves=new Map<number,Phaser.GameObjects.Container>(),homes=new Map<number,{x:number;y:number}>();
  const flows=new Set<{cancel:()=>void}>(),falls=new Set<Phaser.Tweens.Tween>(),timers=new Set<Phaser.Time.TimerEvent>();
  const reset=()=>{
   flows.forEach(flow=>flow.cancel());flows.clear();falls.forEach(t=>t.remove());falls.clear();timers.forEach(t=>t.remove());timers.clear();this.leafFlights=0;
   w.selected.clear();for(const [id,c] of leaves){const home=homes.get(id)!;c.setPosition(home.x,home.y).setAngle(0).setScale(1).setAlpha(1).setData('removed',false);}
  };
  if(!auto)this.resetTreeLeaves=reset;
  const cancel=()=>{flows.forEach(flow=>flow.cancel());falls.forEach(t=>t.remove());timers.forEach(t=>t.remove());flows.clear();falls.clear();timers.clear();scene.events.off('shutdown',cancel);};
  this.o.board.once('destroy',cancel);scene.events.once('shutdown',cancel);
  for(let id=0;id<d.a;id++){
   const tip=tips[id],sprite=art(scene,0,0,token.assetId,token.assetId==='leaf_particle'?64:70);
   const pin={x:tree.x+(tip[0]-.5)*tree.displayWidth,y:tree.y+(tip[1]-.5)*tree.displayHeight};
   // Leaf stem at the bottom; fruit stem at the top. Align the attachment, not its image center.
   const home=token.assetId==='leaf_particle'?{x:pin.x+sprite.displayWidth*.33,y:pin.y-sprite.displayHeight*.48}:{x:pin.x,y:pin.y+sprite.displayHeight*.45};
   const c=this.group(home.x,home.y);homes.set(id,home);leaves.set(id,c);c.add(sprite);c.setData('unitId',id).setData('units',1).setData('removed',w.selected.has(id));if(w.selected.has(id))c.setAlpha(0);
   const release=()=>{
    if(w.selected.has(id))return;
    w.selected.add(id);c.setData('removed',true);
    if(this.o.reduced){c.setAlpha(0);if(auto&&w.selected.size===d.b){w.illustrated=true;this.moving=false;this.choices();}return;}
    this.leafFlights++;let settled=false;let flow:{cancel:()=>void}|undefined,fall:Phaser.Tweens.Tween|undefined,timer:Phaser.Time.TimerEvent|undefined;
    const finish=()=>{if(settled)return;settled=true;timer?.remove();if(timer)timers.delete(timer);fall?.remove();if(fall)falls.delete(fall);flow?.cancel();if(flow)flows.delete(flow);this.leafFlights=Math.max(0,this.leafFlights-1);if(c.active)c.setAlpha(0);if(auto&&!this.leafFlights&&w.selected.size===d.b){w.illustrated=true;this.moving=false;this.choices();}};
    const landingX=home.x+85,landing=riverPoint(landingX);
    timer=scene.time.delayedCall(3400,finish);timers.add(timer);
    const progress={value:0};
    fall=scene.tweens.add({targets:progress,value:1,duration:550,ease:'Sine.easeIn',onUpdate:()=>{if(!c.active||settled)return;const t=progress.value;c.setPosition(Phaser.Math.Linear(home.x,landingX,t)+Math.sin(t*Math.PI*2)*18,Phaser.Math.Linear(home.y,landing.y,t)).setAngle(Math.sin(t*Math.PI*3)*18);},onComplete:()=>{if(settled||!c.active)return;if(fall)falls.delete(fall);soundService.playPop();flow=driftAlongRiver(scene,c,landingX,900,false,finish,{duration:2100,alpha:0});flows.add(flow);}});falls.add(fall);
   };if(!auto)this.interactive(c,100,80,release);else if(id<d.b&&!w.selected.has(id)){const timer=scene.time.delayedCall(750+id*180,release);timers.add(timer);}
  }
  if(auto){this.moving=!w.illustrated;if(w.illustrated||d.b===0){this.moving=false;this.choices();}}else if(d.leafVersion===2||d.leafVersion===3)this.numberAnswerCards({x:470,y:295});else this.complete(230,875,()=>{if(!this.leafFlights)this.o.answer(d.a-w.selected.size);});
 }
 private buildLotusBay(){
  const {scene,work:w,data:d}=this.o;
  const source=(id:number)=>({x:-570+(id%5)*110,y:500+Math.floor(id/5)*100});
  const destination=(id:number)=>({x:130+(id%5)*110,y:500+Math.floor(id/5)*100});
  // Distinct bays, no count labels. The tiny silhouettes are never touch targets.
  for(const [x,title] of [[-350,'Còn ở vịnh'],[350,'Đã về bến']] as const){
   const plate=this.group(x,420);plate.add(art(scene,0,0,'wooden_sign',70).setDisplaySize(405,70));
   plate.add(scene.add.text(0,0,title,{fontFamily:"'Baloo 2', 'Fredoka', sans-serif",fontSize:'28px',color:'#FFF8EE',stroke:'#5C3D2E',strokeThickness:3,align:'center',wordWrap:{width:320},padding:{top:3,bottom:3}}).setOrigin(.5));
  }
  const nodes=new Map<number,Phaser.GameObjects.Container>();
  const effects=new Set<Phaser.GameObjects.Image>();
  const tweens=new Set<Phaser.Tweens.Tween>();
  let canceled=false,ended=false,elapsed=0,deadline:Phaser.Time.TimerEvent|undefined;
  const started=new Set<number>();
  const cleanTweens=()=>{tweens.forEach(t=>t.remove());tweens.clear();effects.forEach(p=>p.destroy());effects.clear();};
  const cancel=()=>{if(canceled)return;canceled=true;deadline?.remove();scene.events.off('update',tick);scene.events.off('shutdown',cancel);cleanTweens();};
  const ready=()=>{
   if(ended||canceled||!this.o.board.active)return;ended=true;deadline?.remove();scene.events.off('update',tick);cleanTweens();
   for(let id=0;id<d.b;id++){w.selected.add(id);const p=destination(id);nodes.get(id)?.setPosition(p.x,p.y).setAngle(0).setScale(1);}
   w.illustrated=true;this.moving=false;this.choices(970);
  };
  for(let id=0;id<d.a;id++){
   const home=w.selected.has(id)?destination(id):source(id),c=this.group(home.x,home.y);
   c.add(art(scene,0,0,'river_lotus_lantern',78));c.setData('unitId',id).setData('units',1).setData('arrived',w.selected.has(id));nodes.set(id,c);this.lotusSprites.push(c);
   if(!w.illustrated&&!w.selected.has(id)&&!this.o.reduced){c.setScale(.92);const bloom=scene.tweens.add({targets:c,scaleX:1,scaleY:1,duration:300,delay:id*15,ease:'Sine.easeOut',onComplete:()=>tweens.delete(bloom)});tweens.add(bloom);}
  }
  const launch=(id:number)=>{
   if(started.has(id)||w.selected.has(id)||canceled)return;started.add(id);if(id===0)soundService.playMaterial('water');
   const node=nodes.get(id)!,from=source(id),to=destination(id),progress={value:0};
   // This wide bay has its own open-water route, independent of forest_stream.
   const tween=scene.tweens.add({targets:progress,value:1,duration:1250,ease:'Sine.easeInOut',onUpdate:()=>{
    if(canceled||!node.active)return;const t=progress.value;
    node.setPosition(Phaser.Math.Linear(from.x,to.x,t),Phaser.Math.Linear(from.y,to.y,t)+Math.sin(t*Math.PI)*36).setAngle(Math.sin(t*Math.PI*2)*4);
   },onComplete:()=>{tweens.delete(tween);if(canceled||!node.active)return;w.selected.add(id);node.setPosition(to.x,to.y).setAngle(0).setData('arrived',true);if(w.selected.size===d.b)ready();}});tweens.add(tween);
   if(soundService.settings.effects>0){
    const wave=art(scene,from.x,from.y+26,'phase3_water_splash',28).setAlpha(.35);this.o.board.add(wave);effects.add(wave);
    const ripple=scene.tweens.add({targets:wave,alpha:0,scaleX:wave.scaleX*1.3,scaleY:wave.scaleY*1.3,duration:650,onComplete:()=>{tweens.delete(ripple);effects.delete(wave);wave.destroy();}});tweens.add(ripple);
   }
  };
  const tick=(_time:number,delta:number)=>{
   if(canceled||ended)return;elapsed+=Math.min(delta,100);
   if(elapsed<1100)return;
   if(this.o.reduced||d.b===0){ready();return;}
   const spacing=Math.min(160,750/Math.max(1,d.b));
   for(let id=0;id<d.b;id++)if(elapsed>=1100+id*spacing)launch(id);
   if(elapsed>=3600)ready();
  };
  this.o.board.once('destroy',cancel);scene.events.once('shutdown',cancel);
  this.moving=true;
  if(w.illustrated){ready();return;}
  scene.events.on('update',tick);deadline=scene.time.delayedCall(4200,ready);
 }
 private amount(){const d=this.o.data;return [...this.o.work.selected].reduce((n,i)=>n+(d.profile==='R02'&&d.raftVersion!==2?d.groups[i]:1),0);}
 private tokens(key:string,count:number,x:number,y:number,interactive=false,offset=0){
  const ratio=Math.max(.05,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX),paged=interactive&&ratio<.4&&count>6;
  const pageSize=6,w=this.o.work,start=paged?w.page*pageSize:0,end=paged?Math.min(count,start+pageSize):count;
  for(let i=start;i<end;i++){
   const local=interactive?i-start:i,cols=interactive?(paged?3:Math.min(5,count)):5,size=interactive?100:72;
   const c=this.group(x+(local%cols-(Math.min(cols,end-start)-1)/2)*(interactive?(paged?280:220):110),y+Math.floor(local/cols)*(interactive?220:115));c.add(art(this.o.scene,0,0,key,size));c.setData('unitId',offset+i);c.setData('homeY',c.y);c.setData('units',1);
   if(interactive){if(w.selected.has(i))c.setAlpha(.35);this.interactive(c,160,160,()=>this.toggle(i,c));}
  }
  if(paged){const pages=Math.ceil(count/pageSize);for(const dir of [-1,1]){const c=this.group(dir*565,540);c.add(art(this.o.scene,0,0,'number_tile',120));c.add(mathSign(this.o.scene,0,0,dir<0?'<':'>',50));c.setAlpha(dir<0?w.page>0?1:.35:w.page<pages-1?1:.35);this.interactive(c,170,150,()=>{const page=Math.max(0,Math.min(pages-1,w.page+dir));if(page!==w.page){w.page=page;this.o.redraw();}});}const c=this.group(560,800);c.add(numberDisplay(this.o.scene,-40,0,w.page+1,40));c.add(mathSign(this.o.scene,15,0,'-',25));c.add(numberDisplay(this.o.scene,65,0,pages,40));}
 }
 /** Observation begins with every unit present; cards stay gated until the finite action ends. */
 private observe(key:string,a:number,b:number,x:number,y:number,done:()=>void,add=false){
  const nodes:Phaser.GameObjects.Container[]=[];const final=add?a+b:a-b,count=add?final:a;
  for(let i=0;i<count;i++){const c=this.group(x+(i%5-(Math.min(count,5)-1)/2)*105,y+Math.floor(i/5)*60);c.add(art(this.o.scene,0,0,key,72));c.setData('unitId',i);c.setData('units',1);nodes.push(c);if(add&&i>=a)c.setAlpha(0);}
  const flows:{cancel:()=>void}[]=[];let ended=false;const finish=()=>{if(ended||!this.o.board.active)return;ended=true;deadline?.remove();flows.forEach(flow=>flow.cancel());nodes.forEach(node=>this.o.scene.tweens.killTweensOf(node));for(let i=0;i<nodes.length;i++)nodes[i].setAlpha(add?1:i<final?1:0);done();};
  const deadline=this.o.scene.time.delayedCall(2600+b*240,finish);this.o.board.once('destroy',()=>{ended=true;deadline.remove();flows.forEach(flow=>flow.cancel());nodes.forEach(node=>this.o.scene.tweens.killTweensOf(node));});
  if(this.o.reduced||this.o.work.illustrated){finish();return;}
  const timer=this.o.scene.time.delayedCall(900,()=>{if(ended)return;if(b===0){finish();return;}let left=b;for(let k=0;k<b;k++){const n=nodes[add?a+k:a-1-k];const settled=()=>{if(ended)return;soundService.playPop();if(--left===0)finish();};
   if(!add&&['R06','R07'].includes(this.o.data.profile)){const from=n.x;this.o.scene.tweens.add({targets:n,y:riverPoint(from).y,delay:k*220,duration:240,ease:'Sine.easeIn',onComplete:()=>{if(ended)return;flows.push(driftAlongRiver(this.o.scene,n,from,Math.min(950,from+800),false,settled,{duration:1100,alpha:0}));},onStop:finish});}
   else this.o.scene.tweens.add({targets:n,x:n.x+(add?0:140),y:n.y+(add?-50:100),alpha:add?1:0,delay:k*220,duration:240,ease:'Sine.easeInOut',onComplete:settled,onStop:finish});}});
  this.o.board.once('destroy',()=>timer.remove());
 }
 render(){
  const d=this.o.data,w=this.o.work;
  if(['R01','R02','R06','R07'].includes(d.profile))this.image('forest_stream',0,640,320);
  if(d.profile==='R03'){
   if(d.harvestVersion===2||d.harvestVersion===3){this.equation(d.a,d.b,d.result,260,295,'-',true);this.buildHarvestTree();return;}
   // Historical version keeps its original row selection.
   this.image('river_apple_tree',0,565,620);this.equation(d.a,d.b,d.result,0,295,'-',true);this.tokens('tree_apple',d.a,0,470,true);this.confirm(()=>this.amount());
  }else if(d.profile==='R01'){
   if(d.leafVersion===2||d.leafVersion===3){this.equation(d.a,d.b,undefined,260,295);this.buildLeafTree();}else{this.equation(d.a,d.b,undefined);this.tokens('leaf_particle',d.a,0,470,true);this.confirm(()=>d.a-this.amount());}
  }else if(d.profile==='R02'){
   this.equation(d.a,d.b,undefined);if(d.raftVersion===2){this.buildSingleRaft();return;}d.groups.forEach((n:number,i:number)=>{const c=this.group((i-(d.groups.length-1)/2)*250,540);const visual=this.o.scene.add.container(0,0);c.add(visual);c.setData('raftVisual',visual);for(let j=0;j<n;j++)visual.add(art(this.o.scene,0,j*70,'forest_log',65));c.setData('homeY',c.y);c.setData('groupId',i);c.setData('units',n);this.moveRaft(c,w.selected.has(i),false);c.once('destroy',()=>{const tween=this.raftTweens.get(visual);tween?.remove();this.raftTweens.delete(visual);});this.interactive(c,215,230,()=>this.toggle(i,c,n));});this.confirm(()=>d.a-this.amount());
  }else if(d.profile==='R09'){
   this.equation(d.a,d.b,undefined);this.buildLotusBay();
  }else if(d.profile==='R08'){
   this.equation(d.a,d.b,undefined);
   const frames=Math.ceil(d.a/10),ratio=Math.max(.05,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width*this.o.board.scaleX),paged=frames>1&&ratio<1,page=paged?Math.min(w.page,frames-1):0;
   if(paged)w.page=page;
   for(let frame=paged?page:0;frame<(paged?page+1:frames);frame++){
    const x=paged||frames===1?0:(frame===0?-380:380),spacing=paged||frames===1?228:130;
    this.image('orchard_ten_frame',x,640,paged||frames===1?560:285);
    for(let i=frame*10;i<Math.min(d.a,(frame+1)*10);i++){const local=i%10,c=this.group(x+(local%5-2)*spacing,(paged||frames===1?565:605)+Math.floor(local/5)*(paged||frames===1?180:90));c.add(art(this.o.scene,0,0,'tree_apple',65));c.setData('unitId',i);c.setData('units',1);c.setData('homeY',c.y);if(w.selected.has(i))c.setAlpha(.35);this.interactive(c,spacing,paged||frames===1?180:90,()=>this.toggle(i,c));}
   }
   if(paged)for(const dir of [-1,1]){const c=this.group(dir*680,570);c.add(art(this.o.scene,0,0,'number_tile',120));c.add(mathSign(this.o.scene,0,0,dir<0?'<':'>',45));this.interactive(c,170,160,()=>{const next=Math.max(0,Math.min(frames-1,page+dir));if(next!==page){w.page=next;this.o.redraw();}});}
   this.choices(1000);
  }else if(d.profile==='R04'){
   const token=riverTreeToken(d.treeTokenAssetId).assetId;
   this.equation(d.a,d.b,undefined,-365,295);this.equation(d.secondA,d.secondB,undefined,365,295);this.slot=undefined;
   for(const x of [-155,575])this.o.board.add(this.o.scene.add.text(x,295,'?',{fontFamily:"'Baloo 2',sans-serif",fontSize:'60px',color:'#5C3D2E'}).setOrigin(.5));
   this.image('orchard_supply_tray',-365,605,170);this.image('orchard_supply_tray',365,605,170);
   this.moving=true;let pending=2;const ready=()=>{if(--pending===0){w.illustrated=true;this.moving=false;this.slot=this.group(0,785);this.slot.add(art(this.o.scene,0,0,'number_socket',95));this.choices(960);}};
   this.observe(token,d.a,d.b,-365,580,ready);this.observe(token,d.secondA,d.secondB,365,580,ready);
  }else if(d.profile==='R05'){
   if(d.observationVersion!==2||d.operatorTarget==='+')this.image('river_apple_tree',0,565,550);
   const c=this.group(0,295);c.add(art(this.o.scene,0,0,'wooden_sign',170).setDisplaySize(730,170));c.add(numberDisplay(this.o.scene,-200,0,d.a,60));c.add(art(this.o.scene,-100,0,'number_socket',90));c.add(numberDisplay(this.o.scene,0,0,d.b,60));c.add(mathSign(this.o.scene,110,0,'=',44));c.add(numberDisplay(this.o.scene,240,0,d.result,60));this.slot=this.group(-100,295);
   if(d.observationVersion===2&&d.operatorTarget==='-'){this.buildHarvestTree(true);return;}this.image('puzzle_gate_leaf',-510,610,220);this.moving=true;this.observe('tree_apple',d.a,d.b,0,460,()=>{w.illustrated=true;this.moving=false;this.choices();},d.operatorTarget==='+');
  }else{
   if(d.profile==='R06'&&d.observationVersion===2){this.equation(d.a,d.b,undefined,260,295);this.buildLeafTree(true);return;}
   this.equation(d.a,d.b,undefined);this.moving=true;this.observe(d.profile==='R07'?'forest_log':'leaf_particle',d.a,d.b,0,455,()=>{w.illustrated=true;this.moving=false;
    if(d.profile==='R07')this.o.choices.forEach((value,i)=>{const c=this.group((i-(this.o.choices.length-1)/2)*390,890);c.add(art(this.o.scene,0,0,'forest_bridge',125));c.add(numberDisplay(this.o.scene,0,-85,Number(value),64));c.setData('answerValue',value);this.interactive(c,280,210,()=>{this.chosenBridge=c;this.o.answer(value);});this.o.register(c);});else this.choices();
   });
  }
 }
 canAnswer(_value:LessonAnswer){if(this.blocked()||this.leafFlights)return false;return this.o.data.profile!=='R08'||this.amount()===this.o.data.b;}
 feedback(correct:boolean,feedback?:FeedbackSequence){if(correct&&this.o.data.profile==='R09'&&!this.o.reduced){
  this.lotusSprites.filter(c=>c.getData('arrived')).forEach(c=>feedback?.tween({targets:c,scaleX:1.09,scaleY:.95,duration:220,yoyo:true,ease:'Sine.easeInOut'}));
  if(soundService.settings.effects>0)for(let i=0;i<5;i++){const glow=this.image('chibi_star_sparkle',-560+i*280,860,20).setAlpha(.65);feedback?.tween({targets:glow,y:825,alpha:0,duration:650,delay:i*70,onComplete:()=>glow.destroy()});}
 }if(correct&&this.chosenBridge){const c=this.chosenBridge;const target={x:0,y:640,scaleX:2.5,scaleY:2.5};c.list.filter(child=>child instanceof Phaser.GameObjects.Container).forEach(child=>child.setVisible(false));if(this.o.reduced)c.setPosition(target.x,target.y).setScale(target.scaleX);else{feedback?.tween({targets:c,...target,duration:850,ease:'Sine.easeInOut'});}}if(!correct){this.resetRaftAssembly?.();this.resetTreeLeaves?.();this.resetHarvest?.();}if(correct&&this.slot){const expected=this.o.expected;this.slot.add(typeof expected==='number'?numberDisplay(this.o.scene,0,0,expected,60):mathSign(this.o.scene,0,0,String(expected),54));}}
}
