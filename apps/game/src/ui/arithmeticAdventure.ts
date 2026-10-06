import {propOverlap} from './dropGeometry';
import {flyToTarget} from './flyToTarget';
import Phaser from 'phaser';
import {arithmeticJourneyState,JOURNEY_LAYOUT} from './arithmeticJourney';
import {art,framedArt,mathSign,numberDisplay} from './gameplayArt';
import {soundService} from '../services/audio';
import type {LessonAnswer} from '../models/lessonSession';
import type {FeedbackSequence} from './feedbackSequence';
export const ARITHMETIC_ART=['fruit_transfer_arrow','nene_carry_basket','addition_delivery_wave','arithmetic_market_bg','arithmetic_festival_bg','arithmetic_orchard_bg','orchard_cart','orchard_cart_body','orchard_cart_wheel','phase3_bundle_tie','orchard_supply_tray','orchard_ten_frame','orchard_picnic_table','wicker_basket','berry','carrot','life_square_cookie','white_rabbit_npc','white_rabbit_receive','white_rabbit_carry_tray','orchard_party_arch','puzzle_gate_leaf','orchard_cookie_box','npc_village_cat','npc_village_puppy','boss_addition_lion','number_stone','forest_stream','balance_base','balance_beam','balance_pan','chibi_soft_glow'];
export function arithmeticBackground(d:Record<string,any>){return ['cart','picnic','festival'].includes(d.activity)?'arithmetic_festival_bg':['delivery','compare','balance'].includes(d.activity)||d.prop==='cart'?'arithmetic_market_bg':'arithmetic_orchard_bg';}
export function isTwoStepMissing(d:Record<string,any>){return d.mode==='two_ops'&&d.activity==='missing'&&['A03','S03'].includes(d.profile);}
export function isBasketIllustration(d:Record<string,any>){return ['river_take','river_story'].includes(d.illustrationContext)||isTwoStepMissing(d)|| ['missing','balance'].includes(d.activity)&&d.op1!=='-'&&d.answerSlot!=='result'&&d.mode!=='two_ops';}
/** Load the assets used by this run, including both journey stops and feedback poses. */
export function arithmeticArtForData(d:Record<string,any>):string[]{
 if(d.adventureVersion!==2)return [];
 const keys=new Set([arithmeticBackground(d),'chibi_soft_glow',d.tokenAsset||'tree_apple']);
 const add=(...items:string[])=>items.forEach(key=>keys.add(key));
 if(d.illustrationContext==='river_story'){add('wicker_basket','wooden_sign','number_tile',...([2,3,4].includes(d.storyVersion)?['npc_river_duck_hold_basket',[3,4].includes(d.storyVersion)?'npc_river_otter_hold_basket':'npc_river_otter']:['orchard_supply_tray','npc_river_duck']));return [...keys];}
 if(d.illustrationContext==='river_take'){add('wicker_basket','npc_river_otter_hold_apple_basket','number_tile');return [...keys];}
 if(!['stones','compare','delivery','recipe'].includes(d.activity)&&!isBasketIllustration(d))add('fruit_transfer_arrow');
 if(d.activity!=='stones')add('number_tile');
 if(d.activity==='stones')add('number_stone','forest_stream');
 else if(d.activity==='compare')add('balance_base','balance_beam','balance_pan','wicker_basket');
 else if(d.activity==='delivery')add('orchard_supply_tray','wicker_basket','npc_village_cat','npc_village_puppy','addition_delivery_wave');
 else if(d.activity==='recipe')add('orchard_picnic_table','orchard_supply_tray','orchard_cookie_box','white_rabbit_receive','white_rabbit_carry_tray');
 else if(isBasketIllustration(d))add('wicker_basket');
 else {add('orchard_supply_tray','wicker_basket');if(d.activity==='harvest'&&d.prop!=='cart')add('nene_carry_basket');if(d.activity==='missing'||d.activity==='balance')add('white_rabbit_npc','white_rabbit_receive');if(d.activity==='balance')add('balance_base','balance_beam','nene_carry_basket','phase3_bundle_tie');if(d.prop==='cart'||d.activity==='cart'){if(d.mode==='two_ops'&&d.journeyVersion!==3&&!isTwoStepMissing(d))add('orchard_cart');else add('orchard_cart_body','orchard_cart_wheel');}if(['picnic','festival'].includes(d.activity)){add('orchard_picnic_table');}if(d.activity==='festival'){add('orchard_party_arch','boss_addition_lion');if(d.journeyVersion===3)add('puzzle_gate_leaf');}}
 if(d.mode==='two_ops'&&d.journeyVersion!==3&&!isTwoStepMissing(d))add('chibi_soft_glow','orchard_cart');
 if(d.journeyVersion===3){add('number_tile');if(['picnic','festival'].includes(d.activity))add('orchard_ten_frame');}
 if(!isBasketIllustration(d)&&(Number(d.resultMax)>10||Number(d.result)>10||d.prop==='cart'||d.activity==='cart'))add('orchard_ten_frame');
 return [...keys];
}
export type ArithmeticWork={moves:Set<number>;extra:Set<number>;delivered:Set<number>;tenPulse?:boolean;recipePresented?:boolean;missingIllustrated?:boolean;transferCueReveal?:boolean};
type Options={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:Record<string,any>;work:ArithmeticWork;choices:LessonAnswer[];expected:LessonAnswer;reduced:boolean;locked:()=>boolean;answer:(v:LessonAnswer,orderIndex?:number)=>void;redraw:()=>void;manipulated:()=>void;register:(c:Phaser.GameObjects.Container)=>void};
/** Props express the same quantities that the compiler scores. Work survives wrong answers and resize. */
export class ArithmeticAdventureBoard{
 private selected?:Phaser.GameObjects.Container;private gestureFlight=false;
 private activeTransferCue?:Phaser.GameObjects.Container;
 private cartWheels:Phaser.GameObjects.Image[]=[];
 private beam?:Phaser.GameObjects.Image;private pans:Phaser.GameObjects.Container[]=[];private main?:Phaser.GameObjects.Container;private goal?:Phaser.GameObjects.Container;private slot?:Phaser.GameObjects.Container;
 private cookieBox?:Phaser.GameObjects.Image;private cookieGroups:Phaser.GameObjects.Container[]=[];private rabbit?:Phaser.GameObjects.Image;private festivalActor?:Phaser.GameObjects.Image;private partyArch?:Phaser.GameObjects.Image;private partyLights:Phaser.GameObjects.Image[]=[];private partyGates:Phaser.GameObjects.Image[]=[];private moving=false;private orderIndex?:number;private deliveryActors=new Map<number,Phaser.GameObjects.Image>();private deliveryTargets=new Map<number,Phaser.GameObjects.Container>();private deliveryResults=new Map<number,Phaser.GameObjects.Container>();
 private stonesList:{point:{x:number;y:number};image:Phaser.GameObjects.Image}[]=[];private stoneEndpoint?:Phaser.GameObjects.Container;private stoneQuestionMark?:Phaser.GameObjects.Text;private stoneChoices=new Map<LessonAnswer,Phaser.GameObjects.Container>();
 constructor(private o:Options){
  const stones=o.data.activity==='stones',scale=Math.min(1,(o.scene.scale.width-160)/1360,stones?(o.scene.scale.height-214)/784:o.scene.scale.height/1080);
  o.board.setScale(Math.max(stones?.15:.5,scale));
  // Keep the equation socket below the shared header and the choices above
  // the bottom edge, including short landscape canvases.
  o.board.setY(stones?Math.max(0,190-174*o.board.scaleY):Math.max(0,(o.scene.scale.height-1080*scale)/2));
 }
 private blocked(){return this.gestureFlight||this.moving||this.o.locked()||!this.o.board.active;}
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
 // Each cart tray represents one operand, regardless of the drop location.
 private cartFruitPoint(index:number,_count:number,side:number){return {x:side*165+(index%5-2)*52,y:-80+Math.floor(index%10/5)*40-Math.floor(index/10)*120,size:35};}
 private cartPile(parent:Phaser.GameObjects.Container){
  const counts=[this.o.data.a,this.o.work.moves.size];parent.setData('operandCounts',counts);
  counts.forEach((count,group)=>{const side=group===0?-1:1;for(let frame=0;frame<Math.max(1,Math.ceil(count/10));frame++)parent.add(art(this.o.scene,side*165,-60-frame*120,'orchard_ten_frame',126).setData('operandTray',group).setData('trayIndex',frame));for(let i=0;i<count;i++){const p=this.cartFruitPoint(i,group===0?count:this.o.data.b,side);parent.add(art(this.o.scene,p.x,p.y,this.o.data.tokenAsset||'tree_apple',p.size).setData('operandGroup',group));}});
 }
 private basket(x:number,y:number,count:number,size=255,key=this.o.data.tokenAsset||'tree_apple'){
  const c=this.group(x,y);c.add(art(this.o.scene,0,35,'wicker_basket',size).setData('basketArt',true));if(count>0)this.pile(c,count,key,count>10?46:67);return c;
 }
 private target(x:number,y:number,w=180,h=130,visualSize=112){const c=this.group(x,y);c.add(art(this.o.scene,0,0,'number_socket',visualSize));const hit=this.hitSize(w,h);c.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});return c;}
 private expression(d=this.o.data){
  const twice=d.mode==='two_ops'&&d.journeyVersion!==3,parts:(number|string)[]=twice?[d.a,d.op1,d.b,d.op2,d.c,'=',d.result]:[d.a,d.op1,d.b,'=',d.result];
  const fields=twice?['a','','b','','c','','result']:['a','','b','','result'];
  const equationY=d.activity==='stones'?230:310;
  const row=this.group(0,equationY),spacing=twice?130:155;
  parts.forEach((v,i)=>{const x=(i-(parts.length-1)/2)*spacing;if(fields[i]===d.answerSlot)this.slot=this.target(x,equationY,160,140);else if(typeof v==='number')this.digit(row,v,x);else row.add(mathSign(this.o.scene,x,0,v,53));});
  if(d.journeyVersion===3){const marker=this.group(0,410);for(let i=0;i<2;i++){marker.add(art(this.o.scene,i*90-45,0,'number_tile',64).setAlpha(i===d.stage?1:.4));this.digit(marker,i+1,i*90-45,0,32);}}
 }
 private formula(parent:Phaser.GameObjects.Container,value:string,compact=false){const full=/^(\d+)([+-])(\d+)=(\d+)$/.exec(value);if(full){const parts:(string|number)[]=[Number(full[1]),full[2],Number(full[3]),'=',Number(full[4])];parts.forEach((v,i)=>{if(typeof v==='number')this.digit(parent,v,(i-2)*52,0,46);else parent.add(mathSign(this.o.scene,(i-2)*52,0,v,38));});return;}const p=/^(\d+)([+-])(\d+)$/.exec(value);if(!p)return;const offset=compact?48:68,height=compact?40:48;this.digit(parent,Number(p[1]),-offset,0,height);parent.add(mathSign(this.o.scene,0,0,p[2],compact?34:40));this.digit(parent,Number(p[3]),offset,0,height);}
 private hitSize(w:number,h:number){const ratio=Math.max(.15,this.o.scene.game.canvas.clientWidth/this.o.scene.scale.width)*this.o.board.scaleX;return {w:Math.max(w,64/ratio),h:Math.max(h,88/ratio)};}
 private gesture(token:Phaser.GameObjects.Container,target:Phaser.GameObjects.Container,commit:()=>void,w=170,h=130,tapToCommit=false,landing?:()=>{x:number;y:number}){
  type Destination={target:Phaser.GameObjects.Container;commit:()=>void};
  const destinations=(token.getData('destinations')||[]) as Destination[];
  const drop=()=>{if(this.blocked()||this.gestureFlight)return;this.selected=undefined;token.setScale(1);this.gestureFlight=true;
   const point=landing?.(),world=point?this.o.board.getWorldTransformMatrix().transformPoint(point.x,point.y):undefined;
   flyToTarget(this.o.scene,token,target,this.o.reduced,()=>{this.gestureFlight=false;if(this.blocked())return;this.o.manipulated();commit();},()=>{this.gestureFlight=false;},world?{x:world.x,y:world.y,arc:true}:undefined);};
  destinations.push({target,commit:drop});token.setData('destinations',destinations);
  target.on('pointerup',()=>{if(!this.blocked()&&this.selected===token)drop();});
  if(destinations.length>1)return;
  const shadow=art(this.o.scene,0,35,'chibi_soft_glow',85).setTint(0x5c3d2e).setAlpha(.18).setVisible(false);shadow.setDisplaySize(150,32);token.addAt(shadow,0);
  const home={x:token.x,y:token.y},hit=this.hitSize(w,h);let down:number|undefined,dragged=false;
  token.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});this.o.scene.input.setDraggable(token);
  const restore=()=>{if(!token.active||this.moving)return;shadow.setVisible(false);token.setScale(1);if(this.o.reduced)token.setPosition(home.x,home.y);else this.o.scene.tweens.add({targets:token,x:home.x,y:home.y,duration:180,ease:'Back.easeOut'});};
  token.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.blocked()||this.gestureFlight)return;down=p.id;dragged=false;shadow.setVisible(true);this.o.scene.tweens.killTweensOf(token);if(!this.o.reduced)token.setScale(1.06,.94);});
  token.on('dragstart',()=>{if(this.blocked())return;dragged=true;down=undefined;shadow.setVisible(true);token.setScale(1.06);});
  token.on('drag',(_p:Phaser.Input.Pointer,x:number,y:number)=>{if(this.blocked())return;token.setPosition(x,y);token.parentContainer?.bringToTop(token);});
  token.on('dragend',()=>{if(this.blocked()){restore();return;}const transform=token.getWorldTransformMatrix();
   const destination=destinations.filter(({target})=>propOverlap(token,target,target.width,target.height,w,h)).sort((a,b)=>{const aa=a.target.getWorldTransformMatrix(),bb=b.target.getWorldTransformMatrix();return Math.hypot(transform.tx-aa.tx,transform.ty-aa.ty)-Math.hypot(transform.tx-bb.tx,transform.ty-bb.ty);})[0];
   if(destination)destination.commit();else restore();});
  token.on('pointerout',()=>{down=undefined;token.setScale(1);});
  token.on('pointerup',(p:Phaser.Input.Pointer)=>{token.setScale(1);const tap=down===p.id&&!dragged&&!this.blocked();down=undefined;if(tap){if(tapToCommit||destinations.length===1){shadow.setVisible(false);drop();return;}this.selected?.setScale(1);this.selected=token;token.setScale(1.06);}});
 }
 private answerCards(target=this.slot){if(!target)return;const story=this.o.data.illustrationContext==='river_story';this.o.choices.forEach((value,i)=>{const c=this.group((i-(this.o.choices.length-1)/2)*(story?360:280),885);const numeric=typeof value==='number'||['>','<','='].includes(String(value)),size=numeric?145:this.o.data.activity==='recipe'?200:235;c.add(art(this.o.scene,0,0,story?'wooden_sign':'number_tile',size).setDisplaySize(story?320:size,story?150:size));
   if(typeof value==='number')this.digit(c,value,0,0,72);else if(['>','<','='].includes(value))c.add(mathSign(this.o.scene,0,0,value,72));else this.formula(c,String(value),this.o.data.activity==='recipe');
   this.o.register(c);this.gesture(c,target,()=>{if(story&&value===this.o.expected)c.setVisible(false);this.o.answer(value);},story?320:size,story?160:size,true);
  });}
 private move(token:Phaser.GameObjects.Container,target:Phaser.GameObjects.Container,action:()=>void,landing?:{x:number;y:number}){
  if(this.blocked()||!token.active)return;this.moving=true;token.disableInteractive();
  const cue=this.activeTransferCue;
  const d=this.o.data,w=this.o.work,journey=d.mode==='two_ops'&&d.journeyVersion!==3;
  const before=journey?arithmeticJourneyState(d,w.moves):undefined;
  action();soundService.playPop();
  const after=journey?arithmeticJourneyState(d,w.moves):undefined;
  const complete=Boolean(cue&&(before?after!.done||after!.phase!==before.phase:w.moves.size===d.b));
  const redraw=()=>{this.moving=false;if(this.o.board.active&&this.o.scene.sys.isActive())this.o.redraw();};
  const finish=()=>{
   if(!complete||!cue?.active||this.o.reduced){redraw();return;}
   w.transferCueReveal=Boolean(after&&!after.done);
   this.o.scene.tweens.add({targets:cue,alpha:0,scale:.8,duration:180,ease:'Sine.easeIn',onComplete:redraw,onStop:()=>{this.moving=false;}});
  };
  if(this.o.reduced){finish();return;}
  const world=this.o.board.getWorldTransformMatrix().transformPoint(landing?.x??target.x,landing?.y??target.y-60),point=token.parentContainer?.getWorldTransformMatrix().applyInverse(world.x,world.y)??world;
  this.o.scene.tweens.add({targets:token,x:point.x,y:point.y,scale: .7,duration:210,ease:'Sine.easeInOut',onComplete:finish,onStop:()=>{this.moving=false;}});
 }
 private source(amount:number,used:Set<number>,target:Phaser.GameObjects.Container,offset=0){
  this.prop('orchard_supply_tray',-435,605,180);
  if(used.size<amount)this.transferCue(-435,target.x,480,amount);
  for(let i=0;i<amount;i++)if(!used.has(offset+i)){const c=this.group(-560+(i%3)*125,540+Math.floor(i/3)*100);c.add(art(this.o.scene,0,0,this.o.data.tokenAsset||'tree_apple',78));this.gesture(c,target,()=>{const cart=this.o.data.prop==='cart'||this.o.data.activity==='cart',point=cart?this.cartFruitPoint(used.size,amount,1):undefined;this.move(c,target,()=>used.add(offset+i),point?{x:target.x+point.x,y:target.y+point.y}:undefined);},105,110);}
 }
 private transferCue(fromX:number,toX:number,y:number,amount:number){
  const midpoint=(fromX+toX)/2;
  const cue=this.group(this.o.data.journeyVersion===3&&Math.abs(midpoint)<150?-150:midpoint,y).setData('transferDirection',toX>fromX?'right':'left');
  cue.add(art(this.o.scene,0,0,'fruit_transfer_arrow',36).setFlipX(toX<fromX));
  this.digit(cue,amount,-28,-55,46);
  cue.setData('transferAmount',amount);
  cue.add(art(this.o.scene,30,-55,this.o.data.tokenAsset||'tree_apple',46));
  this.activeTransferCue=cue;
  if(this.o.work.transferCueReveal){
   this.o.work.transferCueReveal=false;
   if(!this.o.reduced){cue.setAlpha(0).setScale(.85);this.o.scene.tweens.add({targets:cue,alpha:1,scale:1,duration:220,ease:'Back.easeOut'});}
  }
  return cue;
 }
 render(){const d=this.o.data;
  if(d.activity==='stones'){this.stones();return;}
  if(d.activity==='compare'){this.compare();return;}
  if(d.activity==='delivery'){this.delivery();return;}
  if(d.illustrationContext==='river_story'){this.slot=this.group(0,310);this.slot.add(art(this.o.scene,0,0,'wooden_sign',180).setDisplaySize(430,180));const hit=this.hitSize(430,190);this.slot.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});this.illustrateRiverTake();return;}
  if(d.activity==='recipe'){this.recipe();return;}
  this.expression();
  if(d.illustrationContext==='river_take'){this.illustrateRiverTake();return;}
  if(isTwoStepMissing(d)){this.illustrateTwoStepMissing();return;}
  if(d.mode==='two_ops'&&d.journeyVersion!==3){this.legacyJourney();return;}
  if(d.activity==='missing'||d.activity==='balance'){if(d.answerSlot==='result')this.harvest();else this.missing();return;}
  this.harvest();
 }
 private stones(){const d=this.o.data,steps=d.b+1,space=Math.min(210,1080/Math.max(1,steps-1)),start=-(steps-1)*space/2;
  this.prop('forest_stream',0,650,265);this.expression();let endpoint!:Phaser.GameObjects.Container;
  for(let i=0;i<steps;i++){const x=(d.op1==='-'?-1:1)*(start+i*space),y=605+(i%2?16:-10),c=this.group(x,y),image=framedArt(this.o.scene,0,0,'number_stone','idle',150);c.add(image);
   if(i<steps-1)this.digit(c,d.a+(d.op1==='+'?i:-i),0,12,52);else {c.setSize(200,160).setInteractive({useHandCursor:true});endpoint=c;this.stoneEndpoint=c;this.stoneQuestionMark=this.o.scene.add.text(0,12,'?',{fontFamily:'Nunito',fontSize:'52px',fontStyle:'bold',color:'#FFF0B5',stroke:'#5C3D2E',strokeThickness:6}).setOrigin(.5);c.add(this.stoneQuestionMark);}
   this.stonesList.push({point:{x,y:y-40},image});
  }
  this.o.choices.forEach((value,i)=>{const c=this.group((i-(this.o.choices.length-1)/2)*280,885);c.add(framedArt(this.o.scene,0,0,'number_stone','idle',145));this.digit(c,Number(value),0,-8,70);this.stoneChoices.set(value,c);this.o.register(c);this.gesture(c,endpoint,()=>this.o.answer(value));});
 }
 private addCart(parent:Phaser.GameObjects.Container,height:number){
  // Generated body's content frame is (109,177,1546,572). Align its
  // box centre at source x=680 with the counted load; handle stays to the right.
  const scale=(height*250/295)/572;
  parent.add(art(this.o.scene,202*scale,15,'orchard_cart_body',height*250/295));
  for(const x of [342,1020]){
   const wheel=art(this.o.scene,(x-680)*scale,15+(709-463)*scale,'orchard_cart_wheel',height*130/295);
   parent.add(wheel);this.cartWheels.push(wheel);
  }
 }
 private harvest(){const d=this.o.data,w=this.o.work,cart=d.prop==='cart'||d.activity==='cart',picnic=['picnic','festival'].includes(d.activity);
  this.main=this.group(245,610);if(cart)this.addCart(this.main,295);else this.main.add(art(this.o.scene,0,45,picnic?'orchard_picnic_table':'wicker_basket',picnic?300:245));if(cart||picnic&&d.journeyVersion===3)this.cartPile(this.main);else this.pile(this.main,d.a+w.moves.size);
  this.main.setSize(590,cart&&d.a>10?500:330).setInteractive({useHandCursor:true});if(picnic&&d.journeyVersion===3)this.groupSource(this.main);else this.source(d.b,w.moves,this.main);
  if(d.activity==='festival'){const arch=this.prop('orchard_party_arch',245,545,390);this.partyArch=arch;arch.setAlpha(.8);this.o.board.sendToBack(arch);if(d.journeyVersion===3){const left=art(this.o.scene,0,575,'puzzle_gate_leaf',250),right=art(this.o.scene,0,575,'puzzle_gate_leaf',250);left.setOrigin(0,.5).setPosition(245-left.displayWidth,575);right.setOrigin(1,.5).setFlipX(true).setPosition(245+right.displayWidth,575);this.partyGates=[left,right];this.o.board.add(this.partyGates);this.partyGates.forEach(gate=>this.o.board.sendToBack(gate));}this.partyLights=[195,245,295].map(x=>this.prop('chibi_soft_glow',x,460,32).setTint(0xffd38c).setAlpha(.08));this.festivalActor=framedArt(this.o.scene,575,835,'boss_addition_lion','idle',230).setOrigin(.5,1);this.o.board.add(this.festivalActor);}
  if(!cart&&d.a+w.moves.size===10&&w.moves.size&&!w.tenPulse){w.tenPulse=true;const glow=art(this.o.scene,-165,-60,'chibi_soft_glow',180).setAlpha(.22);this.main.addAt(glow,1);if(!this.o.reduced)this.o.scene.tweens.add({targets:glow,alpha:0,duration:500,onComplete:()=>glow.destroy()});}
  if(w.moves.size===d.b)this.answerCards();
 }
 private groupSource(target:Phaser.GameObjects.Container){
  const d=this.o.data,w=this.o.work,empty=w.moves.size===d.b;
  const basket=this.group(-435,605);basket.add(art(this.o.scene,0,35,'wicker_basket',245));basket.setData('sourceBasket',true);
  const fruit:Phaser.GameObjects.Container[]=[];
  if(!empty)for(let i=0;i<d.b;i++){const token=this.o.scene.add.container((i%5-(Math.min(5,d.b)-1)/2)*58,-75+Math.floor(i/5)*54);token.add(art(this.o.scene,0,0,d.tokenAsset||'tree_apple',54));basket.add(token);fruit.push(token);}
  if(empty)return;
  this.gesture(basket,target,()=>{
   if(this.blocked())return;this.moving=true;basket.disableInteractive();for(let i=0;i<d.b;i++)w.moves.add(i);
   const finish=()=>{this.moving=false;if(this.o.board.active&&this.o.scene.sys.isActive())this.o.redraw();};
   if(this.o.reduced){finish();return;}
   this.o.scene.tweens.add({targets:basket,x:target.x-280,y:target.y-90,angle:18,duration:300,ease:'Sine.easeInOut',onComplete:()=>{
    fruit.forEach((token,i)=>{const world=token.getWorldTransformMatrix(),local=target.getWorldTransformMatrix().applyInverse(world.tx,world.ty);basket.remove(token);target.add(token);token.setPosition(local.x,local.y);const point=this.cartFruitPoint(i,d.b,1);
     this.o.scene.tweens.add({targets:token,x:point.x,y:point.y,scale:35/54,duration:330,delay:i*110,ease:'Bounce.easeOut',onComplete:()=>soundService.playPop()});
    });
    this.o.scene.tweens.add({targets:basket,x:-435,y:605,angle:0,duration:330+d.b*110,onComplete:finish,onStop:()=>{this.moving=false;}});
   },onStop:()=>{this.moving=false;}});
  },380,300);
 }
 private missing(){const d=this.o.data,w=this.o.work;
  if(isBasketIllustration(d)){this.illustrateMissing();return;}
  if(d.activity==='balance'){this.prop('balance_base',0,670,235);this.beam=this.prop('balance_beam',0,530,65);this.beam.setDisplaySize(760,65);}
  if(d.op1==='-'){this.removeMissing();return;}
  this.main=this.basket(-265,620,0,d.result>10?270:245);this.main.setSize(510,310).setInteractive({useHandCursor:true});
  const extraIds=[...w.extra];this.pile(this.main,(d.answerSlot==='a'?d.b:d.a)+extraIds.length,d.tokenAsset,63,(i,c)=>{const initial=d.answerSlot==='a'?d.b:d.a;if(i<initial||i!==initial+extraIds.length-1)return;const id=extraIds[i-initial],hit=this.hitSize(95,105);c.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});c.on('pointerup',()=>{if(this.blocked())return;w.extra.delete(id);this.o.manipulated();soundService.playPop();this.o.redraw();});});
  this.goal=this.basket(285,620,d.result,d.result>10?270:245);
  this.prop('orchard_supply_tray',0,455,100);
  const amount=Math.max(5,Number(this.o.expected)),nextExtra=Array.from({length:amount},(_,i)=>i).find(i=>!w.extra.has(i)),page=Math.floor((nextExtra??0)/5);
  for(let i=page*5;i<Math.min(amount,page*5+5);i++)if(!w.extra.has(i)){const c=this.group(-220+(i%5)*110,435);c.add(art(this.o.scene,0,0,d.tokenAsset,63));if(i===nextExtra)this.gesture(c,this.main,()=>this.move(c,this.main!,()=>w.extra.add(i)),100,105);}
  if(d.activity!=='balance')this.rabbit=this.prop('white_rabbit_npc',540,805,200).setOrigin(.5,1);this.answerCards();
 }
 private illustrateTwoStepMissing(){
  const d=this.o.data,w=this.o.work;
  const basket=this.basket(0,620,0,d.result>10||d.a>10?270:245);this.main=basket;
  let fruit=this.o.scene.add.container(0,0);basket.add(fruit);
  const size=Math.max(d.a,d.op1==='+'?d.a+d.b:d.a-d.b,d.result)>10?46:63;
  const point=(i:number,count:number)=>({x:(i%5-(Math.min(5,count)-1)/2)*size*1.12,y:-75+Math.floor(i/5)*size*.94});
  const show=(count:number)=>{fruit.destroy();fruit=this.o.scene.add.container(0,0);basket.add(fruit);for(let i=0;i<count;i++){const p=point(i,count);fruit.add(art(this.o.scene,p.x,p.y,d.tokenAsset||'tree_apple',size));}basket.setData('illustratedCount',count);};
  show(w.missingIllustrated?d.result:d.a);
  const run=()=>{
   if(this.blocked())return;this.moving=true;w.missingIllustrated=false;show(d.a);
   const alive=()=>basket.active&&this.o.board.active&&this.o.scene.sys.isActive();
   const stop=()=>{this.moving=false;};
   const finish=()=>{if(!alive()){stop();return;}show(d.result);w.missingIllustrated=true;stop();};
   if(this.o.reduced){finish();return;}
   let count=d.a;
   const step=(phase:number,index=0)=>{
    if(!alive()){stop();return;}
    if(phase===2){finish();return;}
    const amount=phase===0?d.b:d.c,op=phase===0?d.op1:d.op2;
    basket.setData('illustratedStep',phase+1);
    if(index===amount){this.o.scene.tweens.add({targets:basket,alpha:1,duration:500,onComplete:()=>step(phase+1),onStop:stop});return;}
    const next=count+(op==='+'?1:-1),p=point(op==='+'?count:count-1,op==='+'?next:count);
    if(op==='-')show(next);
    const token=art(this.o.scene,p.x,op==='+'?-240:p.y,d.tokenAsset||'tree_apple',size);basket.add(token);
    this.o.scene.tweens.add({targets:token,y:op==='+'?p.y:-240,x:op==='+'?p.x:p.x+100,alpha:op==='+'?1:0,duration:350,ease:'Sine.easeInOut',onComplete:()=>{token.destroy();if(!alive()){stop();return;}count=next;show(count);soundService.playPop();step(phase,index+1);},onStop:stop});
   };
   this.o.scene.tweens.add({targets:basket,alpha:1,duration:800,onComplete:()=>step(0),onStop:stop});
  };
  const hit=this.hitSize(510,310);basket.setSize(hit.w,hit.h).setInteractive({useHandCursor:true}).on('pointerup',()=>{if(!this.blocked())run();});
  this.answerCards();if(!w.missingIllustrated)run();
 }
 private illustrateRiverTake(){
  const d=this.o.data,w=this.o.work,story=d.illustrationContext==='river_story',held=story&&[2,3,4].includes(d.storyVersion),paired=held&&[3,4].includes(d.storyVersion),small=d.storyVersion===4,take=d.illustrationContext==='river_take';
  if(held)this.prop('npc_river_duck_hold_basket',-430,small?600:500,small?220:560).setData('riverOwner',true);
  const basket=story?this.group(held?-430:-240,small?643:620):this.basket(-240,620,0,220);this.main=basket;
  if(story&&!held)basket.add(art(this.o.scene,0,35,'orchard_supply_tray',280).setData('trayArt',true));
  if(paired){this.prop('npc_river_otter_hold_basket',430,small?600:500,small?220:560).setData('riverReceiver',true);}else if(held){this.prop('npc_river_otter',480,580,300).setOrigin(.5,1);}else if(take)this.prop('npc_river_otter_hold_apple_basket',425,600,220).setData('riverReceiver',true);else this.prop('npc_river_duck',480,580,300).setOrigin(.5,1);
  const recipient=take?this.group(425,625):paired?this.group(430,small?643:580):this.basket(425,640,0,140);recipient.setData('riverRecipient',true);
  const basketFront=take?framedArt(this.o.scene,425,647.68,'npc_river_otter_hold_apple_basket','basket_front',33.27):undefined;if(basketFront)this.o.board.add(basketFront);
  let sourceFruit=this.o.scene.add.container(0,0),giftFruit=this.o.scene.add.container(0,0);basket.add(sourceFruit);recipient.add(giftFruit);
  let count=w.missingIllustrated?d.result:d.a,shownCards=false,ended=false;
  const tokenSize=small?(d.a<=6?28:22):held?(d.a<=6?50:36):story?60:80;
  const heldColumns=small?3:d.a<=6?3:5;
  const point=(i:number,total:number)=>held?{x:(i%heldColumns-(Math.min(heldColumns,total)-1)/2)*(tokenSize+(small?1:4)),y:-Math.floor(i/heldColumns)*(tokenSize+3)}:story?{x:(i-(total-1)/2)*62,y:20}:{x:(i%4-(Math.min(4,total)-1)/2)*90,y:-65+Math.floor(i/4)*75};
  // One landing layout is shared by the flight and settled tokens: no scale jump.
  const giftPoint=(i:number,total:number)=>{const columns=Math.min(take?5:small?3:5,Math.max(1,total));return {x:(i%columns-(columns-1)/2)*(take?Math.min(80,220/Math.max(1,columns-1)):paired?tokenSize+(small?1:4):27),y:take?-Math.floor(i/columns)*72:paired?-Math.floor(i/columns)*(tokenSize+3):-40+Math.floor(i/columns)*28};};
  if(take){
   // Each source apple is interactive. Completion depends on committed transfers,
   // so resize/wrong answers retain the exact source and receiver quantities.
   if(w.missingIllustrated&&w.moves.size===0)for(let i=0;i<d.b;i++)w.moves.add(i);
   const complete=w.moves.size===d.b;w.missingIllustrated=complete;
   const hit=this.hitSize(300,180);recipient.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});
   basket.setData('illustratedCount',d.a-w.moves.size);recipient.setData('illustratedCount',w.moves.size);
   for(let id=0;id<d.a;id++){
    if(w.moves.has(id)){const p=giftPoint([...w.moves].indexOf(id),d.b);giftFruit.add(art(this.o.scene,p.x,p.y,d.tokenAsset,80));continue;}
    const p=point(id,d.a),token=this.group(basket.x+p.x,basket.y+p.y);token.add(art(this.o.scene,0,0,d.tokenAsset,80));
    if(complete)continue;
    this.gesture(token,recipient,()=>{if(w.moves.has(id)||w.moves.size>=d.b)return;w.moves.add(id);w.missingIllustrated=w.moves.size===d.b;soundService.playPop();this.o.redraw();},100,110,true,()=>{const p=giftPoint(w.moves.size,d.b);return {x:recipient.x+p.x,y:recipient.y+p.y};});
   }
   if(basketFront)this.o.board.bringToTop(basketFront);
   if(complete)this.answerCards();
   return;
  }
  const show=(remaining:number,delivered=d.a-remaining)=>{
   sourceFruit.destroy();giftFruit.destroy();sourceFruit=this.o.scene.add.container(0,0);giftFruit=this.o.scene.add.container(0,0);basket.add(sourceFruit);recipient.add(giftFruit);
   for(let i=0;i<remaining;i++){const p=point(i,remaining);sourceFruit.add(art(this.o.scene,p.x,p.y,d.tokenAsset,tokenSize));}
   for(let i=0;i<delivered;i++){const p=giftPoint(i,d.b);giftFruit.add(art(this.o.scene,p.x,p.y,d.tokenAsset,take||paired?tokenSize:36));}
   basket.setData('illustratedCount',remaining);recipient.setData('illustratedCount',delivered);
  };
  const alive=()=>basket.active&&this.o.board.active&&this.o.scene.sys.isActive();
  const cards=()=>{if(!shownCards){shownCards=true;this.answerCards();}};
  const run=()=>{
   if(this.blocked())return;ended=false;this.moving=true;w.missingIllustrated=false;count=d.a;show(count);
   const finish=()=>{if(ended||!alive())return;ended=true;deadline.remove();count=d.result;show(count);w.missingIllustrated=true;this.moving=false;cards();};
   const deadline=this.o.scene.time.delayedCall(1500+d.b*520,finish);
   const step=()=>{
    if(ended||!alive())return;if(count===d.result){finish();return;}
    const p=point(count-1,count);show(--count,d.a-count-1);
    const token=art(this.o.scene,basket.x+p.x,basket.y+p.y,d.tokenAsset,tokenSize);this.o.board.add(token);if(basketFront)this.o.board.bringToTop(basketFront);
    const landing=giftPoint(d.a-count-1,d.b),finishFlight=()=>{token.destroy();if(!alive()||ended)return;show(count);soundService.playPop();step();},stopFlight=()=>{token.destroy();finish();};
    if(take){
     const x=recipient.x+landing.x,y=recipient.y+landing.y,apex=Math.min(token.y,y)-110;
     this.o.scene.tweens.add({targets:token,x:(token.x+x)/2,y:apex,duration:240,ease:'Sine.easeOut',onComplete:()=>{if(!alive()||ended){token.destroy();return;}this.o.scene.tweens.add({targets:token,x,y,duration:240,ease:'Sine.easeIn',onComplete:finishFlight,onStop:stopFlight});},onStop:stopFlight});
    }else this.o.scene.tweens.add({targets:token,x:recipient.x+landing.x,y:recipient.y+landing.y,scale:token.scaleX*(paired?1:.6),duration:300,ease:'Sine.easeInOut',onComplete:finishFlight,onStop:stopFlight});
   };
   if(this.o.reduced){finish();return;}
   const intro=this.o.scene.time.delayedCall(1000,step);
   basket.once('destroy',()=>{intro.remove();deadline.remove();ended=true;});
  };
  show(count);const hit=this.hitSize(560,360);basket.setSize(hit.w,hit.h).setInteractive({useHandCursor:true}).on('pointerup',()=>run());
  if(w.missingIllustrated)cards();else run();
 }

 private illustrateMissing(){
  const d=this.o.data,w=this.o.work,initial=d.answerSlot==='a'?d.b:d.a,added=Number(this.o.expected);
  const basket=this.group(w.missingIllustrated?265:-265,620);this.main=basket;
  basket.add(art(this.o.scene,0,35,'wicker_basket',d.result>10?270:245));
  let fruit=this.o.scene.add.container(0,0);basket.add(fruit);
  const point=(index:number,count:number)=>{const size=d.result>10?46:63,columns=5;return {x:(index%columns-(Math.min(columns,count)-1)/2)*size*1.12,y:-75+Math.floor(index/columns)*size*.94,size};};
  const show=(count:number)=>{fruit.destroy();fruit=this.o.scene.add.container(0,0);basket.add(fruit);for(let i=0;i<count;i++){const p=point(i,count);fruit.add(art(this.o.scene,p.x,p.y,d.tokenAsset||'tree_apple',p.size));}basket.setData('illustratedCount',count);};
  show(w.missingIllustrated?d.result:initial);
  const run=()=>{
   if(this.blocked())return;
   w.missingIllustrated=false;this.moving=true;basket.setPosition(-265,620);show(initial);
   const alive=()=>basket.active&&this.o.board.active&&this.o.scene.sys.isActive();
   const finish=()=>{if(!alive())return;show(d.result);w.missingIllustrated=true;this.moving=false;};
   if(this.o.reduced){basket.setPosition(265,620);finish();return;}
   const addOne=(index:number)=>{
    if(!alive())return;if(index===added){finish();return;}
    const p=point(initial+index,initial+index+1),token=art(this.o.scene,p.x,-240,d.tokenAsset||'tree_apple',p.size);basket.add(token);
    this.o.scene.tweens.add({targets:token,y:p.y,duration:350,ease:'Sine.easeIn',onComplete:()=>{if(!alive())return;token.destroy();show(initial+index+1);soundService.playPop();addOne(index+1);},onStop:()=>{this.moving=false;}});
   };
   this.o.scene.tweens.add({targets:basket,x:265,delay:1000,duration:600,ease:'Sine.easeInOut',onComplete:()=>addOne(0),onStop:()=>{this.moving=false;}});
  };
  const hit=this.hitSize(510,310);basket.setSize(hit.w,hit.h).setInteractive({useHandCursor:true}).on('pointerup',()=>{if(!this.blocked())run();});
  this.answerCards();
  if(!w.missingIllustrated)run();
 }
 private removeMissing(){const d=this.o.data,w=this.o.work;
  this.main=this.basket(-265,620,0);this.main.setSize(480,310).setInteractive({useHandCursor:true});this.basket(285,620,d.result);
  const recipient=this.group(0,430);recipient.add(art(this.o.scene,0,0,'orchard_supply_tray',95));recipient.setSize(600,145).setInteractive({useHandCursor:true});
  const ids=Array.from({length:d.a},(_,i)=>i).filter(i=>!w.extra.has(i));
  this.pile(this.main,ids.length,d.tokenAsset,63,(i,c)=>{const id=ids[i],x=c.x,y=c.y;this.main!.remove(c);c.setPosition(this.main!.x+x,this.main!.y+y);this.o.board.add(c);this.gesture(c,recipient,()=>this.move(c,recipient,()=>w.extra.add(id)),100,105);});
  [...w.extra].forEach((id,i)=>{const c=this.group((i-([...w.extra].length-1)/2)*70,430);c.add(art(this.o.scene,0,0,d.tokenAsset,60));const hit=this.hitSize(90,100);c.setSize(hit.w,hit.h).setInteractive({useHandCursor:true}).on('pointerup',()=>{if(this.blocked())return;w.extra.delete(id);this.o.manipulated();this.o.redraw();});});
  if(d.activity!=='balance')this.rabbit=this.prop('white_rabbit_npc',540,805,200).setOrigin(.5,1);this.answerCards();
 }
 private recipe(){const d=this.o.data;
  this.prop('orchard_picnic_table',0,650,430);this.cookieBox=framedArt(this.o.scene,0,610,'orchard_cookie_box','open',200).setOrigin(.5,1);this.o.board.add(this.cookieBox);const left=this.group(-310,565),right=this.group(310,565);this.cookieGroups=[left,right];left.add(art(this.o.scene,0,-30,'orchard_supply_tray',125));right.add(art(this.o.scene,0,-30,'orchard_supply_tray',125));this.pile(left,d.op1==='-'?d.a-d.b:d.a,d.tokenAsset,62);this.pile(right,d.b,d.tokenAsset,62);
  this.rabbit=this.prop(d.op1==='-'?'white_rabbit_receive':'white_rabbit_carry_tray',d.op1==='-'?555:-555,660,240).setOrigin(.5,1);this.slot=this.target(0,295,220,220,220);this.answerCards();
  if(d.op1!=='-'&&!this.o.work.recipePresented){this.o.work.recipePresented=true;if(!this.o.reduced)this.presentCookieTrays();}
 }
 private presentCookieTrays(){
  const rabbit=this.rabbit!;this.moving=true;this.cookieGroups.forEach(group=>group.setVisible(false));
  const home={x:rabbit.x,y:rabbit.y},alive=()=>this.o.board.active&&rabbit.active;
  const stop=()=>{this.moving=false;};
  const present=(index:number)=>{
   if(!alive()){stop();return;}if(index===this.cookieGroups.length){stop();return;}
   const tray=this.cookieGroups[index],end={x:index===0?-310:310,y:565},start={x:rabbit.x,y:rabbit.y},travel={t:0};
   tray.setVisible(true).setScale(.45).setPosition(rabbit.x-40,rabbit.y-64);
   this.o.scene.tweens.add({targets:travel,t:1,duration:index===0?600:900,ease:'Sine.easeInOut',onUpdate:()=>{
    if(!alive())return;const hop=Math.abs(Math.sin(Math.PI*3*travel.t))*22;
    rabbit.setPosition(Phaser.Math.Linear(start.x,end.x+40,travel.t),Phaser.Math.Linear(start.y,end.y+64,travel.t)-hop);
    tray.setPosition(rabbit.x-40,rabbit.y-64);
   },onComplete:()=>{
    if(!alive()){stop();return;}
    this.o.scene.tweens.add({targets:tray,x:end.x,y:end.y,scaleX:1,scaleY:1,duration:260,ease:'Back.easeOut',onStop:stop,onComplete:()=>{
     if(!alive()){stop();return;}soundService.playMaterial('wood');
     this.o.scene.tweens.add({targets:tray,scaleX:1.025,scaleY:.98,duration:100,yoyo:true});
     const back={t:0},from={x:rabbit.x,y:rabbit.y};
     this.o.scene.tweens.add({targets:back,t:1,duration:350,ease:'Sine.easeInOut',onStop:stop,onUpdate:()=>{
      if(alive())rabbit.setPosition(Phaser.Math.Linear(from.x,home.x,back.t),Phaser.Math.Linear(from.y,home.y,back.t)-Math.sin(Math.PI*back.t)*22);
     },onComplete:()=>present(index+1)});
    }});
   },onStop:stop});
  };present(0);
 }
 private delivery(){const d=this.o.data,w=this.o.work;
  d.orders.forEach((order:Record<string,number>,index:number)=>{
   const flipped=this.o.choices.indexOf(d.orders[0].total)%2===1,x=(index===0?-320:320)*(flipped?-1:1),board=this.group(x,325);this.digit(board,order.a,-132,0,48);board.add(mathSign(this.o.scene,-70,0,'+',38));this.digit(board,order.b,-8,0,48);board.add(mathSign(this.o.scene,54,0,'=',38));
   const result=this.o.scene.add.container(116,0);board.add(result);this.deliveryResults.set(index,result);
   if(w.delivered.has(index))this.digit(result,order.total,0,0,48);else result.add(this.o.scene.add.text(0,0,'?',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'48px',color:'#FFF0B5',stroke:'#5C3D2E',strokeThickness:4}).setOrigin(.5));
   const actor=this.prop(index===0?'npc_village_cat':'npc_village_puppy',x+(x<0?-245:245),590,205).setOrigin(.5,1);this.deliveryActors.set(index,actor);if(w.delivered.has(index)){const frame=index===0?'cat':'puppy',wave=framedArt(this.o.scene,actor.x,actor.y,'addition_delivery_wave',frame,205).setOrigin(.5,1);this.o.board.add(wave);actor.destroy();this.deliveryActors.set(index,wave);}
   const target=this.group(x,580);target.add(art(this.o.scene,0,30,'orchard_supply_tray',145));target.setSize(430,270).setInteractive({useHandCursor:true});this.deliveryTargets.set(index,target);
   if(w.delivered.has(index)){this.deliveryFruit(target,order.total);return;}
   this.o.choices.forEach((value,i)=>{
    if(d.orders.some((row:Record<string,number>,j:number)=>w.delivered.has(j)&&row.total===value))return;
    // Every basket can reach either recipient. A shared visual is reused by each target gesture.
    let c=this.o.board.list.find(obj=>obj.getData('deliveryValue')===value) as Phaser.GameObjects.Container|undefined;
    if(!c){c=this.basket((i-(this.o.choices.length-1)/2)*390,885,Number(value),190);c.setData('deliveryValue',value);this.o.register(c);}
    this.gesture(c,target,()=>{this.orderIndex=index;this.o.answer(value,index);},320,210);
   });
  });
 }
 private deliveryFruit(target:Phaser.GameObjects.Container,count:number){
  const rows=Math.ceil(count/5),gap=Math.min(36,86/Math.max(1,rows));
  for(let i=0;i<count;i++){const row=Math.floor(i/5),n=Math.min(5,count-row*5),x=(i%5-(n-1)/2)*52,y=10+(row-(rows-1)/2)*gap;target.add(art(this.o.scene,x,y,this.o.data.tokenAsset||'tree_apple',48));}
 }
 private settleDelivery(basket:Phaser.GameObjects.Container,target:Phaser.GameObjects.Container,count:number,feedback:FeedbackSequence|undefined){
  const fruit=basket.list.filter(obj=>obj instanceof Phaser.GameObjects.Container) as Phaser.GameObjects.Container[];
  const rows=Math.ceil(count/5),gap=Math.min(36,86/Math.max(1,rows));
  fruit.forEach((token,i)=>{
   const start={x:basket.x-target.x+token.x,y:basket.y-target.y+token.y};basket.remove(token);target.add(token);token.setPosition(start.x,start.y);
   const row=Math.floor(i/5),n=Math.min(5,count-row*5),x=(i%5-(n-1)/2)*52,y=10+(row-(rows-1)/2)*gap,fruitImage=token.list.find(child=>child instanceof Phaser.GameObjects.Image) as Phaser.GameObjects.Image|undefined,scale=48/(fruitImage?fruitImage.height*fruitImage.scaleY:67);
   if(this.o.reduced||!feedback)token.setPosition(x,y).setScale(scale);
   else feedback.tween({targets:token,x,y,scale,duration:420,delay:i*45,ease:'Sine.easeInOut'});
  });
  if(this.o.reduced||!feedback)basket.destroy();else feedback.tween({targets:basket,alpha:0,scale:.9,duration:300,onComplete:()=>basket.destroy()});
 }
 private compare(){const d=this.o.data;
  this.prop('balance_base',0,675,300);this.beam=this.prop('balance_beam',0,505,70);this.beam.setDisplaySize(890,70);
  for(const [index,values] of [[0,[d.a,d.b]],[1,[d.secondA,d.secondB]]] as [number,number[]][]){
   const x=index===0?-340:340,c=this.group(x,505);c.add(art(this.o.scene,0,0,'balance_pan',290).setOrigin(.5,0));
   const counts=[index===0&&d.op1==='-'?values[0]-values[1]:values[0],index===0&&d.op1==='-'?0:values[1]];
   counts.forEach((count,side)=>{const group=this.o.scene.add.container(side===0?-58:58,0);c.add(group);const rows=Math.ceil(count/3);for(let i=0;i<count;i++){const row=Math.floor(i/3),n=Math.min(3,count-row*3);group.add(art(this.o.scene,(i%3-(n-1)/2)*36,200-(rows-1-row)*28,d.tokenAsset||'tree_apple',36));}});
   c.setData('groupCounts',counts);this.pans.push(c);
   const formula=this.group(x,320);this.digit(formula,values[0],-85,0,56);formula.add(mathSign(this.o.scene,0,0,index===0?d.op1:'+',42));this.digit(formula,values[1],85,0,56);
  }
  this.slot=this.target(0,320);this.answerCards();
 }
 private legacyJourney(){
  const d=this.o.data,w=this.o.work,state=arithmeticJourneyState(d,w.moves),layout=JOURNEY_LAYOUT;
  // Cart uses one supply/receiving tray on the left and the load in the middle.
  // Picnic/festival keep their separate recipient. Fruit belongs to its prop.
  const tray=(x:number,key:string,height:number)=>{
   const c=this.group(x,layout.y),image=art(this.o.scene,0,35,key,height);
   if(image.displayWidth>layout.maxPropWidth)image.setScale(image.scaleX*layout.maxPropWidth/image.displayWidth);
   c.add(image);const hit=this.hitSize(340,220);c.setSize(hit.w,hit.h).setInteractive({useHandCursor:true});return c;
  };
  const supply=tray(layout.supplyX,'orchard_supply_tray',135);
  const picnic=['picnic','festival'].includes(d.activity);
  if(d.activity==='festival'){const arch=this.prop('orchard_party_arch',layout.mainX,525,175);if(arch.displayWidth>layout.maxPropWidth)arch.setScale(arch.scaleX*layout.maxPropWidth/arch.displayWidth);this.o.board.sendToBack(arch);}
  this.main=tray(layout.mainX,picnic?'orchard_picnic_table':'orchard_cart',205);
  const recipient=picnic?tray(layout.giftX,'wicker_basket',175):supply;
  const pile=(parent:Phaser.GameObjects.Container,count:number,interactive?:()=>void)=>{
   const maxColumns=Math.min(5,count),size=count>10?35:Math.min(54,(230-(maxColumns-1)*5)/Math.max(1,maxColumns)),rows=Math.ceil(count/5);
   for(let i=0;i<count;i++){
    const row=Math.floor(i/5),columns=Math.min(5,count-row*5),x=(i%5-(columns-1)/2)*(size+5)+(parent===this.main&&!picnic?-30:0),y=-32+(row-(rows-1)/2)*(size+3);
    const token=this.o.scene.add.container(x,y);parent.add(token);token.setData('journeyFruit',true);token.add(art(this.o.scene,0,0,d.tokenAsset||'tree_apple',size));
    // Every fruit can be picked; commit counts one transfer, independent of its index.
    if(interactive)this.gesture(token,state.op==='+'?this.main!:recipient,()=>this.move(token,state.op==='+'?this.main!:recipient,interactive),size+8,size+8);
   }
  };
  pile(supply,!picnic&&state.op==='-'?state.gifted:state.supply,state.op==='+'&&!state.done?()=>w.moves.add(state.phase*100+state.completed):undefined);
  pile(this.main,state.current,state.op==='-'&&!state.done?()=>w.moves.add(state.phase*100+state.completed):undefined);
  if(picnic)pile(recipient,state.gifted);
  if(!state.done)this.transferCue(state.op==='+'?supply.x:this.main.x,state.op==='+'?this.main.x:recipient.x,500,state.amount);
  if(state.done)this.answerCards();
 }

 canAnswer(value:LessonAnswer){const d=this.o.data,w=this.o.work;
  if(this.blocked())return false;
  if(isBasketIllustration(d))return w.missingIllustrated===true;
  if((d.activity==='harvest'||d.journeyVersion===3)&&w.moves.size!==d.b)return false;
  if(d.mode==='two_ops'&&d.journeyVersion!==3&&w.moves.size!==d.b+d.c)return false;
  if((d.activity==='missing'||d.activity==='balance')&&d.answerSlot==='result'&&w.moves.size!==d.b)return false;
  if((d.activity==='missing'||d.activity==='balance')&&d.answerSlot!=='result'&&Number(value)!==w.extra.size){soundService.speakPrompt('Con chọn số quả vừa thêm vào giỏ nhé.');return false;}
  return true;
 }
 positionActors(hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image){const d=this.o.data;const stone=this.stonesList[0];if(!stone)return;const p=this.o.board.getWorldTransformMatrix().transformPoint(stone.point.x,stone.point.y);hero.setScale(200/hero.height*this.o.board.scaleX).setPosition(p.x,p.y);nene.setScale(160/nene.height*this.o.board.scaleX).setPosition(p.x+75*this.o.board.scaleX,p.y);}
 feedback(correct:boolean,feedback:FeedbackSequence|undefined,hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image){
  if(!correct)return;
  const d=this.o.data;
  if(d.activity==='delivery'&&this.orderIndex!==undefined){const index=this.orderIndex;this.o.work.delivered.add(index);const actor=this.deliveryActors.get(index),target=this.deliveryTargets.get(index);if(actor){const wave=framedArt(this.o.scene,actor.x,actor.y,'addition_delivery_wave',index===0?'cat':'puppy',205).setOrigin(.5,1);this.o.board.add(wave);actor.destroy();if(!this.o.reduced)feedback?.tween({targets:wave,angle:3,duration:180,yoyo:true});}const basket=this.o.board.list.find(obj=>obj.getData('deliveryValue')===d.orders[index].total) as Phaser.GameObjects.Container|undefined;if(basket&&target){
    const show=()=>this.settleDelivery(basket,target,d.orders[index].total,feedback);
    if(this.o.reduced||!feedback){basket.setPosition(target.x,target.y);show();}else feedback.tween({targets:basket,x:target.x,y:target.y,duration:300,ease:'Back.easeOut',onComplete:show});
   }
   const result=this.deliveryResults.get(index);if(result){result.list.slice().forEach(child=>child.destroy());this.digit(result,d.orders[index].total,0,0,48);}
  }

  if(this.slot&&typeof this.o.expected==='string'&&['>','<','=','+','-'].includes(this.o.expected))this.slot.add(mathSign(this.o.scene,0,0,this.o.expected,64));
  if(this.slot)feedback?.delay(1100,()=>{});
  if(d.illustrationContext==='river_story'&&this.slot&&typeof this.o.expected==='string')this.formula(this.slot,this.o.expected,true);
  if(this.slot&&typeof this.o.expected==='number')this.slot.add(numberDisplay(this.o.scene,0,0,this.o.expected,d.activity==='recipe'?42:64));
  if(d.activity==='recipe'&&d.illustrationContext!=='river_story'&&this.slot&&typeof this.o.expected==='string'){
   const expression=this.o.scene.add.container(0,-30);this.formula(expression,this.o.expected,true);this.slot.add(expression);
   this.slot.add(mathSign(this.o.scene,-34,36,'=',34));this.slot.add(numberDisplay(this.o.scene,26,36,d.result,42));
  }
  if(this.beam){const angle=d.activity==='balance'?0:this.o.expected==='>'?-7:this.o.expected==='<'?7:0;if(this.o.reduced){this.beam.setAngle(angle);this.pans.forEach((pan,i)=>pan.setY(pan.y+(i===0?-angle:angle)*7));}else{feedback?.tween({targets:this.beam,angle,duration:500,ease:'Sine.easeOut'});this.pans.forEach((pan,i)=>feedback?.tween({targets:pan,y:pan.y+(i===0?-angle:angle)*7,duration:500}));}}
  if(this.main&&!this.o.reduced)feedback?.tween({targets:this.main,y:this.main.y-12,duration:160,yoyo:true,repeat:1,ease:'Sine.easeOut'});
  if(this.main&&d.activity==='balance'&&!isBasketIllustration(d)){
   for(const parent of [this.main,...(d.activity==='balance'&&this.goal?[this.goal]:[])]){
    const bow=art(this.o.scene,0,d.activity==='balance'?110:80,'phase3_bundle_tie',42);parent.add(bow);
    if(!this.o.reduced){const y=bow.y;bow.setPosition(-50,y-80).setAlpha(0);feedback?.tween({targets:bow,x:0,y,alpha:1,duration:350,ease:'Back.easeOut'});}
   }
  }
  if(this.cookieBox){
   const width=this.cookieBox.displayWidth,finish=()=>{if(!this.cookieBox?.active)return;this.cookieBox.destroy();this.cookieBox=framedArt(this.o.scene,0,610,'orchard_cookie_box','closed',140).setOrigin(.5,1);this.cookieBox.setScale(width/this.cookieBox.width);this.o.board.add(this.cookieBox);};
   if(this.o.reduced){this.cookieGroups.forEach(group=>group.setVisible(false));finish();}
   else{this.cookieGroups.forEach((group,i)=>feedback?.tween({targets:group,x:d.op1==='-'&&i===1?555:0,y:560,alpha:0,duration:450,delay:i*130,ease:'Sine.easeInOut'}));feedback?.delay(650,finish);}
  }
  if(this.rabbit){
   const x=this.rabbit.x,y=this.rabbit.y;this.rabbit.destroy();this.rabbit=this.prop(d.activity==='recipe'&&d.op1!=='-'?'white_rabbit_carry_tray':'white_rabbit_receive',x,y,d.activity==='recipe'?240:200).setOrigin(.5,1);
   const gift=this.group(x-36,y-81),count=d.op1==='-'?d.b:d.activity==='recipe'?d.a+d.b:d.result;
   for(let i=0;i<(d.activity==='recipe'&&d.op1!=='-'?0:count);i++)gift.add(art(this.o.scene,(i%5-2)*22,Math.floor(i/5)*16,d.tokenAsset||'tree_apple',22));
   if(d.activity==='missing'||d.activity==='balance'){if(this.o.reduced)this.main?.setVisible(false);else if(this.main)feedback?.tween({targets:this.main,x:x-35,y:y-75,alpha:0,duration:450,ease:'Sine.easeInOut'});}
  }
  if(this.main&&(d.activity==='harvest'&&d.prop!=='cart'||d.activity==='balance'&&!isBasketIllustration(d))){const p=this.o.board.getWorldTransformMatrix().applyInverse(nene.x,nene.y),gift=this.group(p.x-36,p.y-81);for(let i=0;i<d.result;i++)gift.add(art(this.o.scene,(i%5-2)*22,Math.floor(i/5)*16,d.tokenAsset||'tree_apple',22));if(d.activity==='balance')gift.add(art(this.o.scene,0,45,'phase3_bundle_tie',32));if(this.o.reduced)this.main.setVisible(false);else feedback?.tween({targets:this.main,x:p.x-35,y:p.y-75,alpha:0,duration:450});}
  if(this.main&&(d.prop==='cart'||d.activity==='cart')&&!isTwoStepMissing(d)&&!this.o.reduced){
   feedback?.tween({targets:this.cartWheels,angle:360,duration:750,delay:220,ease:'Quad.easeIn'});
   feedback?.tween({targets:this.main,x:this.main.x+340,alpha:0,duration:750,delay:220,ease:'Quad.easeIn'});
  }
  if(this.festivalActor&&d.stage===1){this.partyGates.forEach(gate=>{if(this.o.reduced)gate.setScale(gate.scaleX*.1,gate.scaleY);else feedback?.tween({targets:gate,scaleX:gate.scaleX*.1,duration:550,delay:120,ease:'Sine.easeInOut'});});this.partyArch?.setAlpha(1);this.partyLights.forEach((light,index)=>{if(this.o.reduced)light.setAlpha(.65);else feedback?.tween({targets:light,alpha:.65,duration:250,delay:index*120});});const x=this.festivalActor.x,y=this.festivalActor.y;this.festivalActor.destroy();this.festivalActor=framedArt(this.o.scene,x,y,'boss_addition_lion','celebrate',240).setOrigin(.5,1);this.o.board.add(this.festivalActor);soundService.playAdditionChime();}
  if(this.stonesList.length){
   this.stoneChoices.get(this.o.expected)?.disableInteractive().setVisible(false);
   this.stoneQuestionMark?.destroy();this.stoneQuestionMark=undefined;
   if(this.stoneEndpoint)this.digit(this.stoneEndpoint,Number(this.o.expected),0,12,52);
   hero.setScale(200/hero.height*this.o.board.scaleX);nene.setScale(160/nene.height*this.o.board.scaleX);
   const transform=this.o.board.getWorldTransformMatrix(),points=this.stonesList.map(stone=>transform.transformPoint(stone.point.x,stone.point.y)),last=points.at(-1)!;
   if(this.o.reduced){hero.setPosition(last.x,last.y);nene.setPosition(last.x+75*this.o.board.scaleX,last.y);return;}
   const hop=(index:number)=>{if(index>=points.length)return;const start={x:hero.x,y:hero.y},end=points[index],travel={t:0};
    feedback?.tween({targets:travel,t:1,duration:360,ease:'Sine.easeInOut',onUpdate:()=>{hero.setPosition(Phaser.Math.Linear(start.x,end.x,travel.t),Phaser.Math.Linear(start.y,end.y,travel.t)-Math.sin(Math.PI*travel.t)*60);nene.setPosition(hero.x+75*this.o.board.scaleX,hero.y);},onComplete:()=>{soundService.playPop();const stone=this.stonesList[index].image,newImage=framedArt(this.o.scene,stone.x,stone.y,'number_stone','land',150);stone.parentContainer?.addAt(newImage,0);stone.destroy();const ripple=art(this.o.scene,0,60,'chibi_soft_glow',32).setTint(0xa2d2ff).setAlpha(.4).setDisplaySize(110,24);newImage.parentContainer?.addAt(ripple,0);feedback?.tween({targets:ripple,alpha:0,scaleX:ripple.scaleX*1.4,scaleY:ripple.scaleY*1.4,duration:300,onComplete:()=>ripple.destroy()});feedback?.delay(100,()=>{if(!newImage.active)return;framedArt(this.o.scene,0,0,'number_stone','settled',150).destroy();newImage.setTexture('number_stone','settled').setScale(150/newImage.height);hop(index+1);});}});
   };hero.setPosition(points[0].x,points[0].y);nene.setPosition(points[0].x+75*this.o.board.scaleX,points[0].y);hop(1);
  }
 }
}
