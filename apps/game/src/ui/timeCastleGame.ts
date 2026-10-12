import Phaser from 'phaser';
import {art,framedArt,numberDisplay} from './gameplayArt';
import {completionControl} from './completionControl';
import {soundService} from '../services/audio';
import type {FeedbackSequence} from './feedbackSequence';
import {CASTLE_WEEK_NAMES,CASTLE_ACTORS,castleDays,castleTask} from '../../../../packages/shared-types/src/time-castle-games';
import {castlePlace,castlePlaceHand,castleSelectHand,castleTurnHand,castleAssignAppointment,castleSnapHour,castleWorkAnswer,type CastleWork} from '../models/timeCastle';
import type {LessonAnswer} from '../models/lessonSession';
export const CASTLE_ART=['castle_workshop_bg','castle_garden_bg','castle_clock_hands','phase3_clock_face','phase3_calendar_board','phase3_calendar_cell',...CASTLE_ACTORS,'phase3_food_breakfast','number_tile','number_socket','completion_button','icon_star'];
export const castleBackground=(d:Record<string,any>)=>['read','set','assemble'].includes(d.mode)?'castle_workshop_bg':'castle_garden_bg';
type Options={scene:Phaser.Scene;board:Phaser.GameObjects.Container;data:Record<string,any>;work:CastleWork;choices:LessonAnswer[];reduced:boolean;locked:()=>boolean;answer:(value:LessonAnswer)=>void;redraw:()=>void;manipulated:()=>void;register:(c:Phaser.GameObjects.Container)=>void};
/** Same board for template thumbnails, saved/draft preview and client revisions. */
export class TimeCastleBoard{
 private controls:Phaser.GameObjects.Container[]=[];private resetters:Array<()=>void>=[];private handImages:Phaser.GameObjects.Image[]=[];private confirming=false;private flying=false;private finishFlight?:()=>void;private weekdayDestination?:Phaser.GameObjects.Container;private weekdayValue?:Phaser.GameObjects.Text;private weekdayChoices=new Map<number,Phaser.GameObjects.Container>();private handSelection?:Phaser.GameObjects.Image;
 constructor(private o:Options){this.fit();const reset=()=>this.resetters.forEach(f=>f());o.scene.events.on('pause',reset);o.scene.events.on('sleep',reset);o.board.once('destroy',()=>{reset();o.scene.events.off('pause',reset);o.scene.events.off('sleep',reset);});}
 fit(){const {scene,board}=this.o;this.resetters.forEach(f=>f());const scale=Math.max(.1,Math.min(1,scene.scale.height/1080,(scene.scale.width-40)/1920));board.setScale(scale).setY((scene.scale.height-1080*scale)/2);}
 private ratio(){const {scene,board}=this.o;return Math.max(.01,scene.game.canvas.clientWidth/scene.scale.width*board.scaleX);}
 private text(parent:Phaser.GameObjects.Container,value:string,x:number,y:number,width=280,size=39){const t=this.o.scene.add.text(x,y,value,{fontFamily:'Nunito',fontSize:size+'px',fontStyle:'bold',color:'#5C3D2E',align:'center',wordWrap:{width},padding:{top:7,bottom:7}}).setOrigin(.5);parent.add(t);return t;}
 private card(x:number,y:number,width=330,height=205){const c=this.o.scene.add.container(x,y);c.add(art(this.o.scene,0,0,'phase3_calendar_cell',height).setDisplaySize(width,height));this.o.board.add(c);return c;}
 private headedCard(x:number,y:number,width:number,headerHeight:number,bodyHeight:number){
  const {scene,board}=this.o,height=headerHeight+bodyHeight,c=scene.add.container(x,y);board.add(c);
  c.add(framedArt(scene,0,-height/2,'phase3_calendar_cell','header',headerHeight).setDisplaySize(width,headerHeight).setOrigin(.5,0));
  c.add(framedArt(scene,0,-height/2+headerHeight,'phase3_calendar_cell','body',bodyHeight).setDisplaySize(width,bodyHeight).setOrigin(.5,0));return c;
 }
 private hit(c:Phaser.GameObjects.Container,action:()=>void,width=300,height=160){c.setSize(Math.max(width,64/this.ratio()),Math.max(height,88/this.ratio())).setInteractive({useHandCursor:true});let down:number|undefined,drag=false;const reset=()=>{down=undefined;c.setScale(1);};this.resetters.push(reset);c.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.o.locked()||this.flying)return;down=p.id;drag=false;if(!this.o.reduced)c.setScale(1.035,.965);});c.on('pointerout',reset);c.on('pointerup',(p:Phaser.Input.Pointer)=>{const accept=down===p.id&&!drag&&!this.o.locked()&&!this.flying;reset();if(accept){this.o.manipulated();soundService.playMaterial(this.o.data.mode.includes('appointment')?'paper':'clock');action();}});c.on('dragstart',()=>{drag=true;reset();});this.controls.push(c);this.o.register(c);return c;}
 private drag(c:Phaser.GameObjects.Container,drop:(x:number,y:number)=>boolean){const {scene,board}=this.o,home={x:c.x,y:c.y};let grabX=0,grabY=0;
  scene.input.setDraggable(c);c.on('dragstart',(p:Phaser.Input.Pointer)=>{if(this.o.locked()||this.flying)return;const local=board.getWorldTransformMatrix().applyInverse(p.worldX,p.worldY);grabX=local.x-c.x;grabY=local.y-c.y;board.bringToTop(c);});
  c.on('drag',(p:Phaser.Input.Pointer)=>{if(this.o.locked()||this.flying)return;const local=board.getWorldTransformMatrix().applyInverse(p.worldX,p.worldY);c.setPosition(local.x-grabX,local.y-grabY);});
  c.on('dragend',()=>{if(this.o.locked()||!drop(c.x,c.y)){c.setPosition(home.x,home.y);soundService.playSoftRetry();}else{this.o.manipulated();soundService.playMaterial('paper');this.o.redraw();}});this.resetters.push(()=>c.setPosition(home.x,home.y));
 }
 private confirm(){const answer=castleWorkAnswer(this.o.data,this.o.work);if(answer===undefined||this.o.locked())return;this.confirming=true;this.o.answer(answer);}
 private redraw(){this.o.manipulated();this.o.redraw();}
 private updateHandSelection(){const hand=this.handImages[this.o.work.activeHand],marker=this.handSelection;if(!hand||!marker)return;const angle=Phaser.Math.DegToRad(hand.angle),distance=hand.displayHeight*hand.originY*.42;marker.setPosition(Math.sin(angle)*distance+Math.cos(angle)*30,-Math.cos(angle)*distance+Math.sin(angle)*30);}
 private clock(parent:Phaser.GameObjects.Container,x:number,y:number,hour:number,minute=12,size=475,roles=['short','long']){
  const {scene}=this.o,c=scene.add.container(x,y);parent.add(c);c.add(art(scene,0,0,'phase3_clock_face',size));const radius=size*.31;
  for(let n=1;n<=12;n++){const a=n*Math.PI/6;c.add(numberDisplay(scene,Math.sin(a)*radius,-Math.cos(a)*radius,n,size*.063));}
  const positions=[hour,minute];roles.forEach((role,i)=>{if(!role)return;const short=role==='short',height=size*(short?.35:.51),hand=framedArt(scene,0,0,'castle_clock_hands',role,height).setOrigin(short?72/148:75/148,short?435/501:701/770).setAngle(positions[i]*30);c.add(hand);if(parent===this.o.board)this.handImages[i]=hand;});
  if(parent===this.o.board&&this.o.data.mode==='assemble'&&this.o.work.roles[this.o.work.activeHand]){const active=this.handImages[this.o.work.activeHand];c.bringToTop(active);this.handSelection=art(scene,0,0,'icon_star',34);c.add(this.handSelection);this.updateHandSelection();}return c;
 }
 render(){const {scene,board,data:d,work:w}=this.o;this.controls=[];this.handImages=[];this.handSelection=undefined;this.weekdayChoices.clear();this.weekdayDestination=undefined;this.weekdayValue=undefined;
  if(['read','set','assemble'].includes(d.mode))this.renderClock();else if(d.mode==='activity')this.renderActivity();else if(d.mode==='ticket')this.renderTickets();else this.renderCalendar();
  const needsConfirm=['set','assemble','week_sort','appointment_direct','appointment_next'].includes(d.mode);
  if(needsConfirm){const c=completionControl(scene,700,890,()=>this.confirm(),this.o.reduced,this.ratio(),()=>!this.o.locked()&&castleWorkAnswer(d,w)!==undefined);board.add(c);this.o.register(c);this.controls.push(c);const full=castleWorkAnswer(d,w)!==undefined;c.setAlpha(full?1:.45);}
  // Reserve the left margin for the guide; the boss and progress props own the right margin.
  if(!d.mode.startsWith('appointment'))board.add(art(scene,-795,690,d.mode==='activity'?'npc_castle_turtle':'npc_castle_owl',250).setOrigin(.5,1));
 }
 private renderClock(){const {scene,board,data:d,work:w}=this.o,editing=d.mode!=='read';this.clock(board,editing?-150:0,575,editing?w.hour:d.hour,editing?w.minute:12,510, d.mode==='assemble'?w.roles.map(role=>role||''):['short','long']);
  if(d.mode==='read'){this.numberChoices(this.o.choices,870);return;}
  if(d.mode==='assemble'){
   ['short','long'].forEach((role,i)=>{const placed=w.roles.includes(role),c=this.card(-550+i*270,900,215,180);c.add(framedArt(scene,0,20,'castle_clock_hands',role,role==='short'?80:120).setOrigin(role==='short'?72/148:75/148,role==='short'?435/501:701/770));c.setAlpha(placed?.4:1);if(w.selected===role)c.add(art(scene,80,-55,'icon_star',38));this.hit(c,()=>{w.selected=role;this.redraw();},215,180);this.drag(c,(x,y)=>{const index=Math.abs(x-465)<150&&Math.abs(y-475)<115?0:Math.abs(x-465)<150&&Math.abs(y-705)<115?1:-1;return index>=0&&castlePlaceHand(w,role,index);});});
   ['Kim giờ','Kim phút'].forEach((label,i)=>{
    const c=this.headedCard(465,475+i*230,280,72,148),selected=w.activeHand===i&&Boolean(w.roles[i]);
    c.setData('activeHand',selected);if(selected){for(const image of c.list)(image as Phaser.GameObjects.Image).setTint(0xd7f2e5);c.add(art(scene,-94,24,'icon_star',44));}
    this.text(c,label,0,-74,220,32);if(w.roles[i])c.add(framedArt(scene,0,60,'castle_clock_hands',w.roles[i]!,105).setOrigin(.5,.87));else c.add(art(scene,0,28,'number_socket',90));
    this.hit(c,()=>{const changed=w.selected==='short'||w.selected==='long'?castlePlaceHand(w,w.selected,i):castleSelectHand(w,i);if(changed)this.redraw();},280,220);
   });
  }else{const c=this.card(460,580,260,170);c.add(numberDisplay(scene,0,0,d.hour,62));this.text(c,'giờ',0,56,210,32);}
  // A whole dial is a generous touch target; dragging snaps to the nearest hour.
  const dial=scene.add.container(-150,575);board.add(dial);this.hit(dial,()=>{},510,510);scene.input.setDraggable(dial);const update=(p:Phaser.Input.Pointer)=>{if(this.o.locked()||this.flying)return;const local=board.getWorldTransformMatrix().applyInverse(p.worldX,p.worldY);const hour=castleSnapHour(local.x+150,local.y-575);if(!castleTurnHand(d,w,hour))return;const i=d.mode==='assemble'?w.activeHand:0;this.handImages[i]?.setAngle(hour*30);this.updateHandSelection();};dial.on('drag',update);dial.on('dragend',()=>this.redraw());
  const turn=this.card(220,900,230,145);this.text(turn,'+1',0,0,150,45);this.hit(turn,()=>{const current=d.mode==='assemble'&&w.activeHand===1?w.minute:w.hour;if(castleTurnHand(d,w,current%12+1))this.redraw();},230,145);
 }
 private numberChoices(values:LessonAnswer[],y:number){values.forEach((value,i)=>{const c=this.card((i-1)*330,y,250,170);c.add(numberDisplay(this.o.scene,0,0,Number(value),65));this.hit(c,()=>{this.o.work.selected=value;this.o.answer(value);},250,170);});}
 private renderActivity(){const {scene,board,data:d}=this.o;board.add(art(scene,0,450,'phase3_food_breakfast',175));this.o.choices.forEach((value,i)=>{const c=scene.add.container((i-1)*440,730);board.add(c);this.clock(c,0,0,Number(value),12,345);this.hit(c,()=>{this.o.work.selected=value;this.o.answer(value);},365,365);});}
 private weekdayCard(x:number,y:number,weekday:number,action?:()=>void){const c=this.card(x,y,330,195);this.text(c,CASTLE_WEEK_NAMES[weekday],0,0,250,39);if(action)this.hit(c,action,330,195);return c;}
 private appointmentCard(x:number,y:number,weekday:number,ordinal:number,action:()=>void){
  const {scene}=this.o,c=this.headedCard(x,y,330,60,175);
  c.add(numberDisplay(scene,0,-87.5,ordinal,32));this.text(c,CASTLE_WEEK_NAMES[weekday],0,0,250,39);
  return this.hit(c,action,330,235);
 }
 private renderCalendar(){const {scene,board,data:d,work:w}=this.o,days=castleDays(d),joint=d.mode.startsWith('appointment');
  if(joint){
   days.forEach((day,i)=>{const c=this.appointmentCard((i-1)*440,575,day,i+1,()=>{const actor=typeof w.selected==='string'?CASTLE_ACTORS.indexOf(w.selected as typeof CASTLE_ACTORS[number]):-1;if(actor>=0){castleAssignAppointment(w,actor,day);w.selected=undefined;this.redraw();}});});
   CASTLE_ACTORS.forEach((actor,i)=>{const assigned=w.appointments[i],slot=assigned===null?-1:days.indexOf(assigned),x=slot<0?-250+i*500:(slot-1)*440,y=slot<0?900:700,c=scene.add.container(x,y);board.add(c);c.add(art(scene,0,0,actor,165));this.hit(c,()=>{w.selected=actor;this.redraw();},160,180);this.drag(c,(x,y)=>{const slot=days.findIndex((_,j)=>Math.abs(x-(j-1)*440)<170&&y>420&&y<780);if(slot<0)return false;return castleAssignAppointment(w,i,days[slot]);});if(w.selected===actor)c.add(art(scene,0,-110,'icon_star',45));});return;
  }
  if(d.mode==='week_sort'){
   days.forEach((_,i)=>{const c=this.card((i-1)*440,530,330,190);c.add(numberDisplay(scene,0,-40,i+1,38));if(w.days[i]!==null)this.text(c,CASTLE_WEEK_NAMES[w.days[i]!],0,30,250,36);else c.add(art(scene,0,30,'number_socket',90));this.hit(c,()=>{if(typeof w.selected==='number'){castlePlace(w.days,w.selected,i);w.selected=undefined;this.redraw();}},330,190);});
   [days[2],days[0],days[1]].forEach((day,i)=>{const c=this.weekdayCard((i-1)*440,800,day,()=>{w.selected=day;this.redraw();});c.setAlpha(w.days.includes(day)?.5:1);if(w.selected===day)c.add(art(scene,125,-60,'icon_star',38));this.drag(c,(x,y)=>{const index=days.findIndex((_,j)=>Math.abs(x-(j-1)*440)<170&&Math.abs(y-530)<130);return index>=0&&castlePlace(w.days,day,index);});});return;
  }
  if(d.mode==='week_gap')days.forEach((day,i)=>{const c=this.card((i-1)*440,525,330,195);if(i===d.gapIndex){this.weekdayDestination=c;this.weekdayValue=this.text(c,typeof w.selected==='number'?CASTLE_WEEK_NAMES[w.selected]:'?',0,0,250,39);}else this.text(c,CASTLE_WEEK_NAMES[day],0,0,250,39);});
  else if(d.mode==='lookup'){
   const cells=[d.day-1,d.day,d.day+1];cells.forEach((day,i)=>{const weekday=(d.firstWeekday+day-1)%7,c=this.card((i-1)*440,530,330,235);if(day===d.day){this.weekdayDestination=c;this.weekdayValue=this.text(c,typeof w.selected==='number'?CASTLE_WEEK_NAMES[w.selected]:'?',0,-45,250,35);}else this.text(c,CASTLE_WEEK_NAMES[weekday],0,-45,250,35);c.add(numberDisplay(scene,0,45,day,65));});
  }else {
   const todayX=d.mode==='yesterday'?235:-235,today=this.weekdayCard(todayX,520,d.weekday);this.text(today,'Hôm nay',0,-135,300,32);
   const target=this.card(-todayX,520,330,195);this.text(target,d.mode==='tomorrow'?'Ngày mai':'Hôm qua',0,-135,300,32);
   this.weekdayDestination=target;this.weekdayValue=this.text(target,typeof w.selected==='number'?CASTLE_WEEK_NAMES[w.selected]:'?',0,0,250,39);
  }
  this.o.choices.forEach((value,i)=>{
   const day=Number(value),c=this.weekdayCard((i-1)*440,825,day,()=>this.placeWeekday(day));this.weekdayChoices.set(day,c);
   if(this.weekdayDestination)this.dragWeekday(c,day);
  });
 }
 private placeWeekday(day:number,source=this.weekdayChoices.get(day)){
  if(this.o.locked()||this.flying||!source)return;
  const target=this.weekdayDestination,label=this.weekdayValue;if(!target||!label){this.o.work.selected=day;this.o.answer(day);return;}
  const {scene,board}=this.o,token=this.weekdayCard(source.x,source.y,day);this.flying=true;board.bringToTop(token);
  let ended=false,timer:Phaser.Time.TimerEvent|undefined,tween:Phaser.Tweens.Tween|undefined;
  const cleanup=()=>{timer?.remove();tween?.remove();board.off('destroy',cancel);scene.events.off('shutdown',cancel);this.finishFlight=undefined;};
  const cancel=()=>{if(ended)return;ended=true;cleanup();this.flying=false;token.destroy();};
  const finish=()=>{if(ended)return;if(!board.active||!target.active||!scene.sys.isActive()){cancel();return;}ended=true;cleanup();this.flying=false;token.destroy();label.setText(CASTLE_WEEK_NAMES[day]);this.o.work.selected=day;this.o.manipulated();soundService.playMaterial('paper');this.o.answer(day);};
  this.finishFlight=finish;board.once('destroy',cancel);scene.events.once('shutdown',cancel);
  if(this.o.reduced){finish();return;}
  tween=scene.tweens.add({targets:token,x:target.x+label.x,y:target.y+label.y,duration:320,ease:'Sine.easeInOut',onComplete:finish});
  if(!ended)timer=scene.time.delayedCall(650,finish);
 }
 private dragWeekday(c:Phaser.GameObjects.Container,day:number){
  const {scene,board}=this.o,home={x:c.x,y:c.y};let pointer:number|undefined,grabX=0,grabY=0;
  scene.input.setDraggable(c);c.on('dragstart',(p:Phaser.Input.Pointer)=>{if(this.o.locked()||this.flying)return;pointer=p.id;const local=board.getWorldTransformMatrix().applyInverse(p.worldX,p.worldY);grabX=local.x-c.x;grabY=local.y-c.y;board.bringToTop(c);});
  c.on('drag',(p:Phaser.Input.Pointer)=>{if(pointer!==p.id||this.o.locked()||this.flying)return;const local=board.getWorldTransformMatrix().applyInverse(p.worldX,p.worldY);c.setPosition(local.x-grabX,local.y-grabY);});
  c.on('dragend',(p:Phaser.Input.Pointer)=>{const target=this.weekdayDestination,accepted=pointer===p.id&&!this.o.locked()&&!this.flying&&target&&Math.abs(c.x-target.x)<=190&&Math.abs(c.y-target.y)<=125;pointer=undefined;if(accepted)this.placeWeekday(day,c);else soundService.playSoftRetry();c.setPosition(home.x,home.y);});
  this.resetters.push(()=>{pointer=undefined;c.setPosition(home.x,home.y);});
 }

 private renderTickets(){const {scene,board,work:w}=this.o;this.o.choices.forEach((value,i)=>{const [day,hour]=String(value).split(':').map(Number),c=this.card((i-1)*450,650,370,540);this.text(c,CASTLE_WEEK_NAMES[day],0,-225,290,38);this.clock(c,0,15,hour,12,295);this.hit(c,()=>{w.selected=value;this.o.answer(value);},370,540);});}
 canAnswer(value:LessonAnswer){return !this.o.locked()&&castleWorkAnswer(this.o.data,this.o.work)===value;}
 keyboard(key:string){const {data:d,work:w}=this.o;if(this.o.locked()||this.flying)return false;if(!['set','assemble','week_sort','appointment_direct','appointment_next'].includes(d.mode)&&/^[1-3]$/.test(key)){const value=this.o.choices[Number(key)-1];if(value!==undefined){if(this.weekdayDestination)this.placeWeekday(Number(value));else{w.selected=value;this.o.answer(value);}}return true;}if(key==='Enter'){this.confirm();return true;}if(['set','assemble'].includes(d.mode)&&['ArrowLeft','ArrowRight'].includes(key)){const delta=key==='ArrowRight'?1:11;const current=d.mode==='assemble'&&w.activeHand===1?w.minute:w.hour;if(castleTurnHand(d,w,(current+delta-1)%12+1))this.redraw();return true;}return false;}
 positionActors(hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image){const {scene,board}=this.o;for(const [actor,x,h] of [[hero,-830,245],[nene,-660,175]] as const)actor.setPosition(scene.scale.width/2+x*board.scaleX,board.y+1040*board.scaleY).setScale(h*board.scaleX/actor.height);}
 applyReducedMotion(){this.o.reduced=true;this.finishFlight?.();this.resetters.forEach(f=>f());}
 feedback(correct:boolean,sequence?:FeedbackSequence){if(!sequence)return;this.controls.forEach(c=>c.disableInteractive());const {scene,board}=this.o;const star=art(scene,0,370,'icon_star',95).setAlpha(correct?1:0);board.add(star);if(correct&&!this.o.reduced)sequence.tween({targets:star,angle:15,scaleX:star.scaleX*1.12,scaleY:star.scaleY*1.12,duration:240,yoyo:true});sequence.delay(correct?1100:600,()=>{});}
}
