import Phaser from 'phaser';
import {arithmeticJourneyState,JOURNEY_LAYOUT} from './arithmeticJourney';
import {art,framedArt,mathSign,numberDisplay} from './gameplayArt';
import {soundService} from '../services/audio';
import type {LessonAnswer} from '../models/lessonSession';
import type {FeedbackSequence} from './feedbackSequence';
export const ARITHMETIC_ART=['arithmetic_orchard_bg','orchard_cart','orchard_supply_tray','orchard_ten_frame','orchard_picnic_table','wicker_basket','berry','carrot','life_square_cookie','white_rabbit_npc','white_rabbit_receive','orchard_party_arch','orchard_cookie_box','npc_village_cat','npc_village_puppy','boss_addition_lion','number_stone','forest_stream','balance_base','balance_beam','balance_pan','chibi_soft_glow'];
export type ArithmeticWork={moves:Set<number>;extra:Set<number>;delivered:Set<number>};
type Options={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:Record<string,any>;work:ArithmeticWork;choices:LessonAnswer[];expected:LessonAnswer;reduced:boolean;locked:()=>boolean;answer:(v:LessonAnswer,orderIndex?:number)=>void;redraw:()=>void;manipulated:()=>void;register:(c:Phaser.GameObjects.Container)=>void};
/** Props express the same quantities that the compiler scores. Work survives wrong answers and resize. */
export class ArithmeticAdventureBoard{
 private selected?:Phaser.GameObjects.Container;
 private beam?:Phaser.GameObjects.Image;private pans:Phaser.GameObjects.Container[]=[];private main?:Phaser.GameObjects.Container;private slot?:Phaser.GameObjects.Container;
 private cookieBox?:Phaser.GameObjects.Image;private cookieGroups:Phaser.GameObjects.Container[]=[];private rabbit?:Phaser.GameObjects.Image;private festivalActor?:Phaser.GameObjects.Image;private moving=false;private orderIndex?:number;
 private stonesList:{point:{x:number;y:number};image:Phaser.GameObjects.Image}[]=[];
 constructor(private o:Options){const scale=Math.min(1,(o.scene.scale.width-160)/1360,o.scene.scale.height/1080);o.board.setScale(Math.max(.5,scale)).setY(Math.max(0,(o.scene.scale.height-1080*scale)/2));}
 private blocked(){return this.moving||this.o.locked()||!this.o.board.active;}
 private group(x:number,y:number){const c=this.o.scene.add.container(x,y);this.o.board.add(c);return c;}
 private prop(key:string,x:number,y:number,h:number){const p=art(this.o.scene,x,y,key,h);this.o.board.add(p);return p;}
 private digit(parent:Phaser.GameObjects.Container,value:number,x:number,y=0,h=64){parent.add(numberDisplay(this.o.scene,x,y,value,h));}
 private pile(parent:Phaser.GameObjects.Container,count:number,key=this.o.data.tokenAsset||'tree_apple',size=72,click?:(i:number,c:Phaser.GameObjects.Container)=>void){
  const ten=count>10||Number(this.o.data.result)>10||this.o.data.journeyVersion===3&&Number(this.o.data.resultMax)>10;
  const sideways=ten&&(this.o.data.prop==='cart'||['cart','picnic','festival'].includes(this.o.data.activity));
  if(ten)for(let row=0;row<2;row++)parent.add(art(this.o.scene,sideways?(row===0?-165:165):0,sideways?-60:-68+row*132,'orchard_ten_frame',126));
  const columns=5;
  for(let i=0;i<count;i++){
   const x=ten?(i%5-2)*52+(sideways?(i<10?-165:165):0):(i%5-(Math.min(5,count)-1)/2)*size*1.02;
   const y=ten?(sideways?-80:-88+Math.floor(i/10)*132)+Math.floor(i%10/5)*40:-90+Math.floor(i/5)*size*.93;
   const c=this.o.scene.add.container(x,y);c.add(art(this.o.scene,0,0,key,ten?35:size));parent.add(c);click?.(i,c);
  }
 }
 private basket(x:number,y:number,count:number,size=255,key=this.o.data.tokenAsset||'tree_apple'){
  const c=this.group(x,y);c.add(art(this.o.scene,0,35,'wicker_basket',size));if(count>0)this.pile(c,count,key,count>10?46:67);return c;
 }
 private target(x:number,y:number,w=180,h=130){const c=this.group(x,y);c.add(art(this.o.scene,0,0,'number_socket',112));c.setSize(w,h).setInteractive({useHandCursor:true});return c;}
 private expression(d=this.o.data){
  const twice=d.mode==='two_ops'&&d.journeyVersion!==3,parts:(number|string)[]=twice?[d.a,d.op1,d.b,d.op2,d.c,'=',d.result]:[d.a,d.op1,d.b,'=',d.result];
  const fields=twice?['a','','b','','c','','result']:['a','','b','','result'];
  const row=this.group(0,310),spacing=twice?120:155;
  parts.forEach((v,i)=>{const x=(i-(parts.length-1)/2)*spacing;if(fields[i]===d.answerSlot)this.slot=this.target(x,310,160,140);else if(typeof v==='number')this.digit(row,v,x);else row.add(mathSign(this.o.scene,x,0,v,53));});
  if(d.journeyVersion===3){const marker=this.group(0,410);for(let i=0;i<2;i++){marker.add(framedArt(this.o.scene,i*80-40,0,'number_stone','idle',60).setAlpha(i===d.stage?1:.4));this.digit(marker,i+1,i*80-40,-4,32);}}
 }
 private formula(parent:Phaser.GameObjects.Container,value:string){const p=/^(\d+)([+-])(\d+)$/.exec(value);if(!p)return;this.digit(parent,Number(p[1]),-68,0,48);parent.add(mathSign(this.o.scene,0,0,p[2],40));this.digit(parent,Number(p[3]),68,0,48);}
 private hitSize(w:number,h:number){const ratio=Math.max(.15,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width)*this.o.board.scaleX;return {w:Math.max(w,64/ratio),h:Math.max(h,88/ratio)};}
 private gesture(token:Phaser.GameObjects.Container,target:Phaser.GameObjects.Container,commit:()=>void,w=170,h=130){
  type Destination={target:Phaser.GameObjects.Container;commit:()=>void};
  const destinations=(token.getData('destinations')||[]) as Destination[];
  const drop=()=>{if(this.blocked())return;this.selected=undefined;token.setScale(1);this.o.manipulated();commit();};
  destinations.push({target,commit:drop});token.setData('destinations',destinations);
  target.on('pointerup',()=>{if(!this.blocked()&&this.selected===token)drop();});
  if(destinations.length>1)return;
  const home={x:token.x,y:token.y},hit=this.hitSize(w,h);let down:number|undefined,dragged=false;
  token.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});this.o.scene.input.setDraggable(token);
  const restore=()=>{if(!token.active)return;token.setScale(1);if(this.o.reduced)token.setPosition(home.x,home.y);else this.o.scene.tweens.add({targets:token,x:home.x,y:home.y,duration:180,ease:'Back.easeOut'});};
  token.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.blocked())return;down=p.id;dragged=false;this.o.scene.tweens.killTweensOf(token);if(!this.o.reduced)token.setScale(1.06,.94);});
  token.on('dragstart',()=>{if(this.blocked())return;dragged=true;down=undefined;token.setScale(1.06);});
  token.on('drag',(_p:Phaser.Input.Pointer,x:number,y:number)=>{if(this.blocked())return;token.setPosition(x,y);this.o.board.bringToTop(token);});
  token.on('dragend',()=>{if(this.blocked()){restore();return;}const transform=token.getWorldTransformMatrix();
   const snap=Math.min(49,49/this.o.board.scaleX);
   const destination=destinations.find(({target})=>{const local=target.getWorldTransformMatrix().applyInverse(transform.tx,transform.ty);return Math.abs(local.x)<=target.width/2+snap&&Math.abs(local.y)<=target.height/2+snap;});
   destination?.commit();restore();});
  token.on('pointerup',(p:Phaser.Input.Pointer)=>{token.setScale(1);if(down===p.id&&!dragged&&!this.blocked()){this.selected?.setScale(1);this.selected=token;token.setScale(1.06);}down=undefined;});
 }
 private answerCards(target=this.slot){if(!target)return;this.o.choices.forEach((value,i)=>{const c=this.group((i-(this.o.choices.length-1)/2)*280,885);c.add(art(this.o.scene,0,0,'cta_play_plate',125).setDisplaySize(245,125));
   if(typeof value==='number')this.digit(c,value,0,0,72);else if(['>','<','='].includes(value))c.add(mathSign(this.o.scene,0,0,value,72));else this.formula(c,String(value));
   this.o.register(c);this.gesture(c,target,()=>this.o.answer(value),235,150);
  });}
 private move(token:Phaser.GameObjects.Container,target:Phaser.GameObjects.Container,action:()=>void){
  if(this.blocked()||!token.active)return;this.moving=true;token.disableInteractive();action();soundService.playPop();
  const finish=()=>{this.moving=false;if(this.o.board.active&&this.o.scene.sys.isActive())this.o.redraw();};
  if(this.o.reduced){finish();return;}
  this.o.scene.tweens.add({targets:token,x:target.x,y:target.y-60,scale: .7,duration:210,ease:'Sine.easeInOut',onComplete:finish,onStop:()=>{this.moving=false;}});
 }
 private source(amount:number,used:Set<number>,target:Phaser.GameObjects.Container,offset=0){
  this.prop('orchard_supply_tray',-435,605,195);
  for(let i=0;i<amount;i++)if(!used.has(offset+i)){const c=this.group(-500+(i%2)*135,525+Math.floor(i/2)*95);c.add(art(this.o.scene,0,0,this.o.data.tokenAsset||'tree_apple',78));this.gesture(c,target,()=>this.move(c,target,()=>used.add(offset+i)),105,110);}
 }
 render(){const d=this.o.data;
  if(d.activity==='stones'){this.stones();return;}
  if(d.activity==='compare'){this.compare();return;}
  if(d.activity==='delivery'){this.delivery();return;}
  if(d.activity==='recipe'){this.recipe();return;}
  this.expression();
  if(d.mode==='two_ops'&&d.journeyVersion!==3){this.legacyJourney();return;}
  if(d.activity==='missing'||d.activity==='balance'){this.missing();return;}
  this.harvest();
 }
 private stones(){const d=this.o.data,steps=d.b+1,space=Math.min(210,1080/Math.max(1,steps-1)),start=-(steps-1)*space/2;
  this.prop('forest_stream',0,650,265);this.expression();let endpoint!:Phaser.GameObjects.Container;
  for(let i=0;i<steps;i++){const x=(d.op1==='-'?-1:1)*(start+i*space),y=605+(i%2?16:-10),c=this.group(x,y),image=framedArt(this.o.scene,0,0,'number_stone','idle',150);c.add(image);
   if(i<steps-1)this.digit(c,d.a+(d.op1==='+'?i:-i),0,-8,58);else {c.setSize(200,160).setInteractive({useHandCursor:true});endpoint=c;}
   this.stonesList.push({point:{x,y:y-40},image});
  }
  this.o.choices.forEach((value,i)=>{const c=this.group((i-(this.o.choices.length-1)/2)*280,885);c.add(framedArt(this.o.scene,0,0,'number_stone','idle',145));this.digit(c,Number(value),0,-8,70);this.o.register(c);this.gesture(c,endpoint,()=>this.o.answer(value));});
 }
 private harvest(){const d=this.o.data,w=this.o.work,cart=d.prop==='cart'||d.activity==='cart',picnic=['picnic','festival'].includes(d.activity);
  this.main=this.group(245,610);this.main.add(art(this.o.scene,0,45,cart?'orchard_cart':picnic?'orchard_picnic_table':'wicker_basket',cart?295:picnic?300:245));this.pile(this.main,d.a+w.moves.size);
  this.main.setSize(590,330).setInteractive({useHandCursor:true});this.source(d.b,w.moves,this.main);
  if(d.activity==='festival'){const arch=this.prop('orchard_party_arch',245,545,390);this.o.board.sendToBack(arch);this.festivalActor=framedArt(this.o.scene,575,835,'boss_addition_lion','idle',230).setOrigin(.5,1);this.o.board.add(this.festivalActor);}
  if(w.moves.size===d.b)this.answerCards();
 }
 private missing(){const d=this.o.data,w=this.o.work;
  if(d.activity==='balance'){this.prop('balance_base',0,670,235);this.beam=this.prop('balance_beam',0,530,65);this.beam.setDisplaySize(760,65);}
  if(d.op1==='-'){this.removeMissing();return;}
  this.main=this.basket(-265,620,0,d.result>10?270:245);this.main.setSize(510,310).setInteractive({useHandCursor:true});
  const extraIds=[...w.extra];this.pile(this.main,d.a+extraIds.length,d.tokenAsset,63,(i,c)=>{if(i<d.a)return;const id=extraIds[i-d.a],hit=this.hitSize(95,105);c.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});c.on('pointerup',()=>{if(this.blocked())return;w.extra.delete(id);this.o.manipulated();soundService.playPop();this.o.redraw();});});
  this.basket(285,620,d.result,d.result>10?270:245);
  this.prop('orchard_supply_tray',0,455,100);
  for(let i=0;i<5;i++)if(!w.extra.has(i)){const c=this.group(-220+i*110,435);c.add(art(this.o.scene,0,0,d.tokenAsset,63));this.gesture(c,this.main,()=>this.move(c,this.main!,()=>w.extra.add(i)),100,105);}
  this.rabbit=this.prop('white_rabbit_npc',540,805,200).setOrigin(.5,1);this.answerCards();
 }
 private removeMissing(){const d=this.o.data,w=this.o.work;
  this.main=this.basket(-265,620,0);this.main.setSize(480,310).setInteractive({useHandCursor:true});this.basket(285,620,d.result);
  const recipient=this.group(0,430);recipient.add(art(this.o.scene,0,0,'orchard_supply_tray',95));recipient.setSize(600,145).setInteractive({useHandCursor:true});
  const ids=Array.from({length:d.a},(_,i)=>i).filter(i=>!w.extra.has(i));
  this.pile(this.main,ids.length,d.tokenAsset,63,(i,c)=>{const id=ids[i],x=c.x,y=c.y;this.main!.remove(c);c.setPosition(this.main!.x+x,this.main!.y+y);this.o.board.add(c);this.gesture(c,recipient,()=>this.move(c,recipient,()=>w.extra.add(id)),100,105);});
  [...w.extra].forEach((id,i)=>{const c=this.group((i-([...w.extra].length-1)/2)*70,430);c.add(art(this.o.scene,0,0,d.tokenAsset,60));const hit=this.hitSize(90,100);c.setSize(hit.w,hit.h).setInteractive({useHandCursor:true}).on('pointerup',()=>{if(this.blocked())return;w.extra.delete(id);this.o.manipulated();this.o.redraw();});});
  this.rabbit=this.prop('white_rabbit_npc',540,805,200).setOrigin(.5,1);this.answerCards();
 }
 private recipe(){const d=this.o.data;
  this.prop('orchard_picnic_table',0,650,430);this.cookieBox=framedArt(this.o.scene,0,610,'orchard_cookie_box','open',200).setOrigin(.5,1);this.o.board.add(this.cookieBox);const left=this.group(-310,565),right=this.group(310,565);this.cookieGroups=[left,right];left.add(art(this.o.scene,0,-30,'orchard_supply_tray',125));right.add(art(this.o.scene,0,-30,'orchard_supply_tray',125));this.pile(left,d.op1==='-'?d.a-d.b:d.a,d.tokenAsset,62);this.pile(right,d.b,d.tokenAsset,62);
  this.rabbit=this.prop('white_rabbit_receive',d.op1==='-'?555:-555,660,240).setOrigin(.5,1);this.slot=this.target(0,325,280,150);this.answerCards();
 }
 private delivery(){const d=this.o.data,w=this.o.work;
  d.orders.forEach((order:Record<string,number>,index:number)=>{
   const x=index===0?-320:320,board=this.group(x,325);this.digit(board,order.a,-95,0,52);board.add(mathSign(this.o.scene,0,0,'+',40));this.digit(board,order.b,95,0,52);
   this.prop(index===0?'npc_village_cat':'npc_village_puppy',x+(index===0?-245:245),590,205).setOrigin(.5,1);
   const target=this.group(x,580);target.add(art(this.o.scene,0,30,'orchard_supply_tray',145));target.setSize(430,270).setInteractive({useHandCursor:true});
   if(w.delivered.has(index)){const received=this.basket(x,585,order.total,180);received.disableInteractive();return;}
   this.o.choices.forEach((value,i)=>{
    if(d.orders.some((row:Record<string,number>,j:number)=>w.delivered.has(j)&&row.total===value))return;
    // Every basket can reach either recipient. A shared visual is reused by each target gesture.
    let c=this.o.board.list.find(obj=>obj.getData('deliveryValue')===value) as Phaser.GameObjects.Container|undefined;
    if(!c){c=this.basket((i-(this.o.choices.length-1)/2)*390,885,Number(value),190);c.setData('deliveryValue',value);this.o.register(c);}
    this.gesture(c,target,()=>{this.orderIndex=index;this.o.answer(value,index);},320,210);
   });
  });
 }
 private compare(){const d=this.o.data;
  this.prop('balance_base',0,635,245);this.beam=this.prop('balance_beam',0,505,70);this.beam.setDisplaySize(890,70);
  for(const [index,values] of [[0,[d.a,d.b]],[1,[d.secondA,d.secondB]]] as [number,number[]][]){const x=index===0?-340:340,c=this.group(x,570);c.add(art(this.o.scene,0,0,'balance_pan',175));const left=this.o.scene.add.container(-110,-35),right=this.o.scene.add.container(110,-35);c.add([left,right]);this.pile(left,index===0&&d.op1==='-'?values[0]-values[1]:values[0],d.tokenAsset,48);if(!(index===0&&d.op1==='-'))this.pile(right,values[1],d.tokenAsset,48);this.pans.push(c);
   const formula=this.group(x,320);this.digit(formula,values[0],-85,0,56);formula.add(mathSign(this.o.scene,0,0,index===0?d.op1:'+',42));this.digit(formula,values[1],85,0,56);
  }
  this.slot=this.target(0,320);this.answerCards();
 }
 private legacyJourney(){
  const d=this.o.data,w=this.o.work,state=arithmeticJourneyState(d,w.moves),layout=JOURNEY_LAYOUT;
  // Three separate, stable zones: additions on the left, current load in the
  // middle, gifts on the right. Only subtraction moves ever enter the gift tray.
  const tray=(x:number,key:string,height:number)=>{
   const c=this.group(x,layout.y),image=art(this.o.scene,0,35,key,height);
   if(image.displayWidth>layout.maxPropWidth)image.setScale(image.scaleX*layout.maxPropWidth/image.displayWidth);
   c.add(image);const hit=this.hitSize(340,220);c.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});return c;
  };
  const supply=tray(layout.supplyX,'orchard_supply_tray',135);
  const picnic=['picnic','festival'].includes(d.activity);
  if(d.activity==='festival'){const arch=this.prop('orchard_party_arch',layout.mainX,525,175);if(arch.displayWidth>layout.maxPropWidth)arch.setScale(arch.scaleX*layout.maxPropWidth/arch.displayWidth);this.o.board.sendToBack(arch);}
  this.main=tray(layout.mainX,picnic?'orchard_picnic_table':'orchard_cart',205);
  const recipient=tray(layout.giftX,'wicker_basket',175);
  const pile=(parent:Phaser.GameObjects.Container,count:number,interactive?:()=>void)=>{
   const maxColumns=Math.min(5,count),size=count>10?35:Math.min(54,(230-(maxColumns-1)*5)/Math.max(1,maxColumns)),rows=Math.ceil(count/5);
   for(let i=0;i<count;i++){
    const row=Math.floor(i/5),columns=Math.min(5,count-row*5),x=(i%5-(columns-1)/2)*(size+5)+(parent===this.main&&!picnic?-30:0),y=-32+(row-(rows-1)/2)*(size+3);
    const token=this.group(parent.x+x,parent.y+y);token.add(art(this.o.scene,0,0,d.tokenAsset||'tree_apple',size));
    // One highlighted item is movable at a time so expanded mobile hit areas
    // cannot steal touches from neighbouring objects. All quantities stay visible.
    if(interactive&&i===count-1){const glow=art(this.o.scene,0,0,'chibi_soft_glow',size*1.8).setAlpha(.55);token.addAt(glow,0);this.gesture(token,state.op==='+'?this.main!:recipient,()=>this.move(token,state.op==='+'?this.main!:recipient,interactive),100,110);}
   }
  };
  pile(supply,state.supply,state.op==='+'&&!state.done?()=>w.moves.add(state.phase*100+state.completed):undefined);
  pile(this.main,state.current,state.op==='-'&&!state.done?()=>w.moves.add(state.phase*100+state.completed):undefined);
  pile(recipient,state.gifted);
  // Matching operation sprites connect the physical direction with the equation.
  if(!state.done){const cue=this.group(state.op==='+'?-240:240,545);cue.add(mathSign(this.o.scene,0,0,state.op,48));this.digit(cue,state.phase+1,0,-65,38);}
  if(state.done)this.answerCards();
 }

 canAnswer(value:LessonAnswer){const d=this.o.data,w=this.o.work;
  if(this.blocked())return false;
  if((d.activity==='harvest'||d.journeyVersion===3)&&w.moves.size!==d.b)return false;
  if(d.mode==='two_ops'&&d.journeyVersion!==3&&w.moves.size!==d.b+d.c)return false;
  if((d.activity==='missing'||d.activity==='balance')&&Number(value)!==w.extra.size){soundService.speakPrompt('Con chọn số quả vừa thêm vào giỏ nhé.');return false;}
  return true;
 }
 positionActors(hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image){const stone=this.stonesList[0];if(!stone)return;const p=this.o.board.getWorldTransformMatrix().transformPoint(stone.point.x,stone.point.y);hero.setPosition(p.x,p.y);nene.setPosition(p.x+75,p.y);}
 feedback(correct:boolean,feedback:FeedbackSequence|undefined,hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image){
  if(!correct)return;
  const d=this.o.data;
  if(d.activity==='delivery'&&this.orderIndex!==undefined)this.o.work.delivered.add(this.orderIndex);
  if(this.slot&&typeof this.o.expected==='number')this.slot.add(numberDisplay(this.o.scene,0,0,this.o.expected,64));
  if(this.beam){const angle=d.activity==='balance'?0:this.o.expected==='>'?-7:this.o.expected==='<'?7:0;if(this.o.reduced){this.beam.setAngle(angle);this.pans.forEach((pan,i)=>pan.setY(pan.y+(i===0?-angle:angle)*7));}else{feedback?.tween({targets:this.beam,angle,duration:500,ease:'Sine.easeOut'});this.pans.forEach((pan,i)=>feedback?.tween({targets:pan,y:pan.y+(i===0?-angle:angle)*7,duration:500}));}}
  if(this.main&&!this.o.reduced)feedback?.tween({targets:this.main,y:this.main.y-12,duration:160,yoyo:true,repeat:1,ease:'Sine.easeOut'});
  if(this.cookieBox){
   const width=this.cookieBox.displayWidth,finish=()=>{if(!this.cookieBox?.active)return;this.cookieBox.destroy();this.cookieBox=framedArt(this.o.scene,0,610,'orchard_cookie_box','closed',140).setOrigin(.5,1);this.cookieBox.setScale(width/this.cookieBox.width);this.o.board.add(this.cookieBox);};
   if(this.o.reduced){this.cookieGroups.forEach(group=>group.setVisible(false));finish();}
   else{this.cookieGroups.forEach((group,i)=>feedback?.tween({targets:group,x:d.op1==='-'&&i===1?555:0,y:560,alpha:0,duration:450,delay:i*130,ease:'Sine.easeInOut'}));feedback?.delay(650,finish);}
  }
  if(this.rabbit){
   const x=this.rabbit.x,y=this.rabbit.y;this.rabbit.destroy();this.rabbit=this.prop('white_rabbit_receive',x,y,d.activity==='recipe'?240:200).setOrigin(.5,1);
   const gift=this.group(x-36,y-81),count=d.op1==='-'?d.b:d.activity==='recipe'?d.a+d.b:d.result;
   for(let i=0;i<(d.activity==='recipe'&&d.op1!=='-'?0:count);i++)gift.add(art(this.o.scene,(i%5-2)*22,Math.floor(i/5)*16,d.tokenAsset||'tree_apple',22));
   if(d.activity==='missing'||d.activity==='balance'){if(this.o.reduced)this.main?.setVisible(false);else if(this.main)feedback?.tween({targets:this.main,x:x-35,y:y-75,alpha:0,duration:450,ease:'Sine.easeInOut'});}
  }
  if(this.main&&(d.prop==='cart'||d.activity==='cart')&&(d.journeyVersion!==3||d.stage===1)&&!this.o.reduced)feedback?.tween({targets:this.main,x:this.main.x+340,alpha:0,duration:750,delay:220,ease:'Quad.easeIn'});
  if(this.festivalActor&&d.stage===1){const x=this.festivalActor.x,y=this.festivalActor.y;this.festivalActor.destroy();this.festivalActor=framedArt(this.o.scene,x,y,'boss_addition_lion','celebrate',240).setOrigin(.5,1);this.o.board.add(this.festivalActor);soundService.playAdditionChime();}
  if(this.stonesList.length){
   const transform=this.o.board.getWorldTransformMatrix(),points=this.stonesList.map(stone=>transform.transformPoint(stone.point.x,stone.point.y)),last=points.at(-1)!;
   if(this.o.reduced){hero.setPosition(last.x,last.y);nene.setPosition(last.x+75,last.y);return;}
   const hop=(index:number)=>{if(index>=points.length)return;const start={x:hero.x,y:hero.y},end=points[index],travel={t:0};
    feedback?.tween({targets:travel,t:1,duration:360,ease:'Sine.easeInOut',onUpdate:()=>{hero.setPosition(Phaser.Math.Linear(start.x,end.x,travel.t),Phaser.Math.Linear(start.y,end.y,travel.t)-Math.sin(Math.PI*travel.t)*85);nene.setPosition(hero.x+75,hero.y+12);},onComplete:()=>{soundService.playPop();const stone=this.stonesList[index].image,newImage=framedArt(this.o.scene,stone.x,stone.y,'number_stone','settled',150);stone.parentContainer?.addAt(newImage,0);stone.destroy();hop(index+1);}});
   };hero.setPosition(points[0].x,points[0].y);nene.setPosition(points[0].x+75,points[0].y);hop(1);
  }
 }
}
