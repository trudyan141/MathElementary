import {gameApi} from '../services/api';
import {pinned} from '../services/pinnedRuntime';
import {TimeCastleBoard,CASTLE_ART,castleBackground} from '../ui/timeCastleGame';
import {CASTLE_WEEK_NAMES,castleTask,castleDays,castleAppointmentDays} from '../../../../packages/shared-types/src/time-castle-games';
import {newCastleWork,restoreCastleWork,type CastleWork} from '../models/timeCastle';
import {MountainActivityBoard,mountainActivityArt,mountainActivityBackground} from '../ui/mountainActivityGame';
import {newMountainWork,type MountainWork} from '../models/mountainActivity';
import {MOUNTAIN_ACTIVITY_PROFILES} from '../../../../packages/shared-types/src/mountain-activities';
import {MountainPoleBoard,MOUNTAIN_POLE_ART} from '../ui/mountainPoleGame';
import {MountainPlankBoard,MOUNTAIN_PLANK_ART} from '../ui/mountainPlankGame';
import {ShapeCityBoard,cityArt,newCityWork,type CityWork} from '../ui/shapeCityGames';
import {completionControl} from '../ui/completionControl';
import {RiverBoard,RIVER_ART,type RiverWork} from '../ui/riverGames';
import Phaser from 'phaser';
import {ArithmeticAdventureBoard,isBasketIllustration,arithmeticArtForData,arithmeticBackground,type ArithmeticWork} from '../ui/arithmeticAdventure';
import {LessonScene} from './LessonScene';
import {art,framedArt,numberDisplay,mathSign,gameButton} from '../ui/gameplayArt';
import {soundService,type SceneSound} from '../services/audio';
import {WEEK_NAMES,SHAPE_NAMES,SOLID_ASSETS} from '../../../../packages/shared-types/src/phase3-games';
import {BUS_PASSENGER_ASSETS,CLOCK_FOOD_ASSETS,islandBossAsset} from '../../../../packages/shared-types/src/island-cast';
import {islandBoss} from '../ui/islandBoss';
import type {LessonAnswer} from '../models/lessonSession';

type Work={tens:number;units:number;transferred:Set<number>;cells:Set<number>;pieces:string[];aligned:boolean;estimate?:number;hour:number;week:number;done:boolean;jumps:number;busOff?:Set<number>;busPage?:number;busWaitingPage?:number;busBoardedSeats?:Map<number,number>;busCrew?:string[];busArrivals?:string[]};
const BOAT_ART=['fruit_transfer_arrow','phase3_harbor','phase3_cruise_boat','phase3_harbor_pier','phase3_water_splash'];
const REQUIRED=['number_tile','number_socket','math_rope_segment','math_rope_joint','icon_star','shape_circle','shape_triangle','shape_square','shape_rectangle','tree_apple','icon_acorn','completion_button'];
/** Six family layouts, plus opt-in boards for legacy exercise extensions and ten-question review. */
class Phase3GamesScene extends LessonScene{
 private castleStorageKey(qid:string){if(pinned())return undefined;return 'math-castle-work-v1:'+JSON.stringify([gameApi.getProfile().childId,this.level.levelId,qid]);}
 private castleWorkFingerprint(){return JSON.stringify([this.level.contentVersionId,this.practice??null,this.bossContext?.bossRunId??null,this.currentData]);}
 private readCastleWork(qid:string,d:Record<string,any>){try{const key=this.castleStorageKey(qid),saved=key&&JSON.parse(localStorage.getItem(key)||'null');if(saved&&saved.fingerprint===this.castleWorkFingerprint()&&Date.now()-saved.updatedAt<24*60*60*1000)return restoreCastleWork(d,saved.work);}catch{}return newCastleWork(d);}
 private saveCastleWork(){try{const key=this.castleStorageKey(this.workingId),work=this.castleWork.get(this.workingId);if(key&&work)localStorage.setItem(key,JSON.stringify({updatedAt:Date.now(),fingerprint:this.castleWorkFingerprint(),work}));}catch{/* Storage failure never interrupts the lesson. */}}
 private castleBoard?:TimeCastleBoard;private castleWork=new Map<string,CastleWork>();
 private mountainBoard?:MountainPlankBoard|MountainPoleBoard|MountainActivityBoard;private mountainWork=new Map<string,MountainWork>();
 private cityBoard?:ShapeCityBoard;private cityWork=new Map<string,CityWork>();
 private riverBoard?:RiverBoard;private riverWork=new Map<string,RiverWork>();
 private arithmeticBoard?:ArithmeticAdventureBoard;private arithmeticWork=new Map<string,ArithmeticWork>();
 private bossActor?:Phaser.GameObjects.Sprite;private busSound?:SceneSound;private work=new Map<string,Work>();private activeWork!:Work;private workingId='';private manipulationLocked=false;private submitted?:LessonAnswer;private currentData:Record<string,any>={};
 protected board!:Phaser.GameObjects.Container;private hourHand?:Phaser.GameObjects.Container;private feedbackTargets:Phaser.GameObjects.Container[]=[];
 constructor(screen:string,extra:string[]=[]){super(screen,'', [...REQUIRED,...extra,screen==='03M'?'phase3_bus_road':'phase3_learning_meadow',...(screen==='03J'?['phase3_learning_garden']:[])]);}
 init(data:Parameters<LessonScene['init']>[0]={}){this.castleWork.clear();this.castleBoard=undefined;this.work.clear();this.mountainWork.clear();this.mountainBoard=undefined;this.cityWork.clear();this.cityBoard=undefined;this.riverWork.clear();this.riverBoard=undefined;this.arithmeticWork.clear();this.arithmeticBoard=undefined;this.workingId='';this.manipulationLocked=false;this.submitted=undefined;this.bossActor=undefined;super.init(data);}
 create(){
  super.create();const pause=()=>this.busSound?.pause(),resume=()=>this.busSound?.resume(),stop=()=>{this.busSound?.stop();this.busSound=undefined;};
  this.events.on('pause',pause);this.events.on('resume',resume);this.events.on('sleep',pause);this.events.on('wake',resume);
  this.events.once('shutdown',()=>{stop();this.events.off('pause',pause);this.events.off('resume',resume);this.events.off('sleep',pause);this.events.off('wake',resume);});
 }
 applyReducedMotion(){super.applyReducedMotion();if(this.reduced)this.castleBoard?.applyReducedMotion();if(this.reduced){this.mountainBoard?.applyReducedMotion();this.busSound?.stop();this.busSound=undefined;}if(this.bossActor?.scene&&this.reduced){this.bossActor.stop();this.bossActor.setFrame(this.bossActor.getData('feedbackPose')||'idle');}}
 protected draw(){super.draw();this.positionArithmeticActors();}
 protected requirementsLayout(){return (this.session.current.data.mountainVersion===1||this.session.current.data.castleVersion===1)?{large:true}:undefined;}
 protected resize(){if(this.busy&&(this.mountainBoard||this.castleBoard)){this.reflowLessonChrome();this.stage.setX(this.scale.width/2);this.mountainBoard?.fit();this.castleBoard?.fit();this.positionArithmeticActors();return;}super.resize();}
 private positionArithmeticActors(){this.castleBoard?.positionActors(this.hero,this.nene);this.mountainBoard?.positionActors(this.hero,this.nene);this.arithmeticBoard?.positionActors(this.hero,this.nene);this.riverBoard?.positionActors(this.nene);}
 protected extraArt(){
  const arithmetic=[...new Set(this.session.questions.flatMap(q=>q.data.castleVersion===1?CASTLE_ART:q.data.mountainVersion===1?(MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===q.data.profile)?mountainActivityArt(q.data):q.data.profile==='mountain-pole-compare'?MOUNTAIN_POLE_ART:MOUNTAIN_PLANK_ART):q.data.transport==='boat'?BOAT_ART:q.data.riverVersion===1?RIVER_ART:q.data.cityVersion===1?cityArt(q.data):arithmeticArtForData(q.data)))];

  if(this.level.mechanicType!=='review_manifest')return arithmetic;
  const needed=new Set<string>([...arithmetic,islandBossAsset(this.level.gameplayData.bossActorAssetId)]),families=new Set(this.session.questions.map(q=>q.data.familyMechanic||q.kind));
  const assets:Record<string,string[]>={place_value:['phase3_bundle_tie','phase3_counting_stick','phase3_counting_plate_peach','phase3_counting_plate_mint'],measure_length:['phase3_ruler_body','phase3_measure_rod'],clock_hour:['phase3_learning_garden','phase3_clock_face','phase3_clock_rack',...CLOCK_FOOD_ASSETS,'backpack_dino'],calendar_day:['phase3_calendar_board','phase3_calendar_cell'],spatial_blocks:Object.values(SOLID_ASSETS),bus_trip:['phase3_bus_road','phase3_bus','phase3_bus_stop','phase3_wheel_dust',...BUS_PASSENGER_ASSETS]};
  for(const family of families)for(const key of assets[String(family)]||[])needed.add(key);
  return [...needed];
 }
 protected backgroundArtKey(){if(this.session.current.data.castleVersion===1)return castleBackground(this.session.current.data);if(this.session.current.data.mountainVersion===1)return MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===this.session.current.data.profile)?mountainActivityBackground(this.session.current.data):this.session.current.data.profile==='mountain-pole-compare'?'mountain_garden_bg':'mountain_workshop_bg';if(this.session.current.data.cityVersion===1)return 'shape_city_path_tile_v1';if(this.session.current.data.profile==='R09'&&this.session.current.data.riverVersion===1)return 'river_lotus_bay_bg';if(this.session.current.data.transport==='boat')return 'phase3_harbor';if(this.session.current.data.riverVersion===1)return 'arithmetic_orchard_bg';if(this.session.current.data.adventureVersion===2)return arithmeticBackground(this.session.current.data);if(this.level.worldId==='addition_village')return 'phase3_addition_village_bg';const q=this.session.current,d=q.data,kind=d.familyMechanic||q.kind;if(kind==='bus_trip')return 'phase3_bus_road';const activity=String(d.activityAsset||''),food=d.mode==='activity'&&(CLOCK_FOOD_ASSETS.some(asset=>asset===activity)||['life_round_plate','life_square_cookie','tree_apple'].includes(activity)||String(d.activityVi).includes('sáng'));return kind==='clock_hour'&&food?'phase3_learning_garden':'phase3_learning_meadow';}
 private manipulationSound(){const kind=this.currentData.familyMechanic||this.session.current.kind;if(kind==='place_value'||kind==='measure_length'||kind==='spatial_blocks')soundService.playMaterial('wood');else if(kind==='calendar_day')soundService.playMaterial('paper');else if(kind==='clock_hour')soundService.playMaterial('clock');else if(kind==='bus_trip')soundService.playMaterial(this.currentData.transport==='boat'?'water':'step');else soundService.playPop();}
 protected answerHintLabel(){const d=this.currentData;if(d.castleVersion!==1)return undefined;if(['read','set','activity'].includes(d.mode))return d.hour+' giờ';if(d.mode==='assemble')return 'Kim ngắn: '+d.hour+'\nKim dài: 12';if(d.mode==='ticket')return CASTLE_WEEK_NAMES[d.weekday]+'\n'+d.hour+' giờ';if(d.mode==='week_sort')return castleDays(d).map(day=>CASTLE_WEEK_NAMES[day]).join('\n');if(d.mode.startsWith('appointment')){const days=castleAppointmentDays(d);return 'Cú: '+CASTLE_WEEK_NAMES[days[0]]+'\nRùa: '+CASTLE_WEEK_NAMES[days[1]];}return CASTLE_WEEK_NAMES[Number(castleTask(d).expected)];}
 protected renderQuestion(){
  this.nene?.setVisible(true);
  this.input.dragDistanceThreshold=Math.ceil(8/Math.max(.2,this.game.canvas.clientWidth/this.scale.width));this.input.dragTimeThreshold=0;
  const q=this.session.current,d=q.data as Record<string,any>,kind=d.familyMechanic||q.kind;
  // The bus scene itself is the source of truth for the passenger count. Keep
  // a generated/replayed question aligned with the arithmetic shown at this stop.
  if(kind==='bus_trip'){
   const count=Math.max(0,Number(d.before)-Number(d.off)+Number(d.on));
   if(q.expected!==count){q.expected=count;q.acceptedAnswers=[count];q.options=[count-1,count,count+1].filter(value=>value>=0&&value<=Number(d.maxPassengers));}
  }
  this.currentData=d;this.workingId=q.id;this.manipulationLocked=false;this.submitted=undefined;this.feedbackTargets=[];
  this.activeWork=this.work.get(q.id)||{tens:0,units:0,transferred:new Set(),cells:new Set(),pieces:[],aligned:false,hour:12,week:0,done:false,jumps:0};this.work.set(q.id,this.activeWork);
  this.board=this.add.container(0,0);this.stage.add(this.board);
  this.castleBoard=undefined;this.arithmeticBoard=undefined;this.riverBoard=undefined;this.cityBoard=undefined;this.mountainBoard=undefined;
  if(d.castleVersion===1){const work=this.castleWork.get(q.id)||this.readCastleWork(q.id,d);this.castleWork.set(q.id,work);this.castleBoard=new TimeCastleBoard({scene:this,board:this.board,data:d,work,choices:q.options,reduced:this.reduced,locked:()=>this.manipulationLocked||this.settled||this.busy,answer:value=>this.answer(value),manipulated:()=>{this.resetHint();this.saveCastleWork();},redraw:()=>this.rerender(),register:option=>{this.options.push(option);option.once('destroy',()=>{const i=this.options.indexOf(option);if(i>=0)this.options.splice(i,1);});}});this.castleBoard.render();}
  else if(d.mountainVersion===1&&MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===d.profile)){const work=this.mountainWork.get(q.id)||newMountainWork(d);this.mountainWork.set(q.id,work);this.mountainBoard=new MountainActivityBoard({scene:this,board:this.board,data:d,work,choices:q.options,reduced:this.reduced,locked:()=>this.manipulationLocked||this.settled||this.busy,answer:value=>this.answer(value),manipulated:()=>this.resetHint(),redraw:()=>this.rerender(),register:option=>{this.options.push(option);option.once('destroy',()=>{const i=this.options.indexOf(option);if(i>=0)this.options.splice(i,1);});}});this.mountainBoard.render();}
  else if(d.mountainVersion===1){this.mountainBoard=new (d.profile==='mountain-pole-compare'?MountainPoleBoard:MountainPlankBoard)({scene:this,board:this.board,data:d,reduced:this.reduced,locked:()=>this.manipulationLocked||this.settled||this.busy,answer:value=>this.answer(value),manipulated:()=>this.resetHint(),register:option=>this.options.push(option)});this.mountainBoard.render();}
  else if(d.cityVersion===1){const work=this.cityWork.get(q.id)||newCityWork();this.cityWork.set(q.id,work);this.cityBoard=new ShapeCityBoard({scene:this,board:this.board,data:d,work,expected:q.expected,choices:q.options,reduced:this.reduced,hideHelper:Boolean(this.bossContext||this.level.mechanicType==='review_manifest'),locked:()=>this.manipulationLocked||this.settled||this.busy,answer:value=>this.answer(value),register:c=>{this.options.push(c);c.once('destroy',()=>{const index=this.options.indexOf(c);if(index>=0)this.options.splice(index,1);});},manipulated:()=>this.resetHint(),playDeparture:duration=>{this.busSound?.stop();this.busSound=soundService.playBusDeparture(duration);return this.busSound;}});this.cityBoard.render();}
  else if(d.riverVersion===1){const work=this.riverWork.get(q.id)||{selected:new Set<number>(),page:0,illustrated:false};this.riverWork.set(q.id,work);this.riverBoard=new RiverBoard({scene:this,board:this.board,data:d,work,choices:q.options,expected:q.expected,reduced:this.reduced,locked:()=>this.manipulationLocked||this.settled,answer:value=>this.answer(value),redraw:()=>this.rerender(),manipulated:()=>this.resetHint(),register:option=>this.options.push(option)});this.riverBoard.render();}
  else if(d.adventureVersion===2){
   const key=d.activity==='delivery'?this.level.levelId+':delivery':q.id;
   const work=this.arithmeticWork.get(key)||{moves:new Set<number>(),extra:new Set<number>(),delivered:new Set<number>()};this.arithmeticWork.set(key,work);
   this.arithmeticBoard=new ArithmeticAdventureBoard({scene:this,board:this.board,data:d,work,choices:q.options,expected:q.expected,reduced:this.reduced,locked:()=>this.manipulationLocked||this.settled,answer:(value,orderIndex)=>{if(orderIndex!==undefined){const index=this.session.active.findIndex((question,i)=>i>=this.session.index&&question.data.orderIndex===orderIndex);if(index<0)return;[this.session.active[this.session.index],this.session.active[index]]=[this.session.active[index],this.session.active[this.session.index]];this.currentData=this.session.current.data;this.workingId=this.session.current.id;}this.answer(value);},redraw:()=>this.rerender(),manipulated:()=>this.resetHint(),register:option=>this.options.push(option)});this.arithmeticBoard.render();
  }
  else if(kind==='bus_trip')this.bus(d);
  else if(kind==='place_value')this.place(d);
  else if(kind==='measure_length')this.measure(d);
  else if(kind==='clock_hour')this.clock(d);
  else if(kind==='calendar_day')this.calendar(d);
  else if(kind==='spatial_blocks')this.spatial(d);
  else this.variant(d);
  if(this.level.mechanicType==='review_manifest'){this.board.add(numberDisplay(this,500,265,this.session.index+1,40));this.board.add(numberDisplay(this,590,265,10,40));this.bossActor=islandBoss(this,islandBossAsset(this.level.gameplayData.bossActorAssetId),this.scale.width/2-(this.level.worldId==='subtraction_river'?180:110),this.level.worldId==='subtraction_river'?730:365,this.level.worldId==='subtraction_river'?320:140,this.reduced);this.board.add(this.bossActor);}
 }
 private rerender(){if(this.manipulationLocked||this.settled)return;this.board.destroy();this.options=[];this.renderQuestion();this.resetActorPoses();this.positionArithmeticActors();}
 private label(text:string,x:number,y:number,size=30){const t=this.add.text(x,y,text,{fontFamily:'Nunito',fontSize:`${size}px`,fontStyle:'bold',color:'#5C3D2E',align:'center',wordWrap:{width:380}}).setOrigin(.5);this.board.add(t);return t;}
 private panel(x:number,y:number,w:number,h:number){const p=art(this,x,y,'number_tile',h).setDisplaySize(w,h);this.board.add(p);return p;}
 private token(key:string,x:number,y:number,size=90){const p=art(this,x,y,key,size);if(key==='number_socket')p.setData('answerSocket',true);this.board.add(p);return p;}
 private digits(n:number,x:number,y:number,h=62){const p=numberDisplay(this,x,y,n,h);this.board.add(p);return p;}
 private hit(c:Phaser.GameObjects.Container,w:number,h:number,action:()=>void){
  const ratio=Math.max(.2,this.game.canvas.clientWidth/this.scale.width),hitW=Math.max(w,64/ratio),hitH=Math.max(h,88/ratio);c.setSize(hitW,hitH).setInteractive({useHandCursor:true});let down=false;
  c.on('pointerdown',()=>{if(this.manipulationLocked)return;down=true;c.setData('skipTap',false);if(!this.reduced)c.setScale(1.05,.95);});c.on('pointerout',()=>{down=false;c.setScale(1);});c.on('pointerup',()=>{c.setScale(1);if(down&&!c.getData('skipTap')&&!this.manipulationLocked){this.manipulationSound();action();}down=false;});return c;
 }
 private button(x:number,y:number,label:string,action:()=>void,width=210){if(label.startsWith('Xác nhận')){const c=completionControl(this,x,y,()=>{if(!this.manipulationLocked){this.manipulationSound();action();}},this.reduced,this.game.canvas.clientWidth/this.scale.width*this.board.scaleX,()=>!this.manipulationLocked&&!this.settled&&!this.busy);this.board.add(c);return c;}const c=gameButton(this,x,y,label,()=>{if(!this.manipulationLocked){this.manipulationSound();action();}},this.reduced,width);const ratio=Math.max(.2,this.game.canvas.clientWidth/this.scale.width);c.setSize(Math.max(width,64/ratio),Math.max(120,88/ratio)).setInteractive({useHandCursor:true});this.board.add(c);return c;}
 protected choice(value:LessonAnswer,x:number,y:number){const c=super.choice(value,x,y),ratio=Math.max(.2,this.game.canvas.clientWidth/this.scale.width);c.setSize(Math.max(200,64/ratio),Math.max(150,88/ratio)).setInteractive({useHandCursor:true});return c;}
 private choose(values=this.session.current.options,y=850){values.forEach((value,i)=>{const n=values.length,cols=Math.min(4,n),row=Math.floor(i/cols),col=i%cols,c=this.choice(value,(col-(Math.min(cols,n-row*cols)-1)/2)*250,y+row*165);if(typeof value==='string'&&!['>','<','='].includes(value)){if(['+','-'].includes(value))c.add(mathSign(this,0,0,value,64));else if(SHAPE_NAMES[value])c.add(art(this,0,0,SOLID_ASSETS[value]||'shape_'+value,85));else this.formula(value,c);}
   this.board.add(c);});}
 private formula(text:string,parent:Phaser.GameObjects.Container){const m=/^(\d+)([+-])(\d+)$/.exec(text);if(m){parent.add(numberDisplay(this,-58,0,Number(m[1]),40));parent.add(mathSign(this,0,0,m[2],35));parent.add(numberDisplay(this,58,0,Number(m[3]),40));}}
 protected answer(value:LessonAnswer){if(this.manipulationLocked)return;if(this.castleBoard&&!this.castleBoard.canAnswer(value))return;if(this.cityBoard&&!this.cityBoard.canAnswer(value))return;if(this.riverBoard&&!this.riverBoard.canAnswer(value))return;if(this.arithmeticBoard&&!this.arithmeticBoard.canAnswer(value))return;const q=this.session.current,d=q.data as Record<string,any>,w=this.activeWork,kind=d.familyMechanic||q.kind;
  if(kind==='bus_trip'&&w.transferred.size<d.off+d.on)return;
  if(kind==='bus_trip'){
   const seated=this.busSeats(d,w).filter((id):id is number=>id!==null).length;
   // Score what the child can actually count on the bus after their moves.
   // This protects the interaction from a stale generated answer.
   q.expected=seated;q.acceptedAnswers=[seated];
   if(!q.options.includes(seated))q.options=[seated-1,seated,seated+1].filter(n=>n>=0&&n<=Number(d.maxPassengers));
  }
  if(kind==='place_value'&&d.mode==='build'&&value!==w.tens*10+w.units)return;
  if(kind==='place_value'&&d.mode==='bundle'&&!w.done)return;
  if(kind==='measure_length'&&d.mode==='ruler'&&!w.aligned)return;
  if(kind==='measure_length'&&d.mode==='estimate'){if(w.estimate===undefined){w.estimate=Number(value);this.rerender();return;}if(!w.aligned||value!==w.estimate)return;}
  if(!this.castleBoard&&kind==='clock_hour'&&d.mode==='set'&&value!==w.hour)return;
  if(kind==='measure_length'&&d.mode==='compare'&&d.task==='sort'){const used=this.session.active.slice(0,this.session.index).filter(item=>item.data.mode==='compare'&&item.data.task==='sort').map(item=>this.session.outcomes.get(item.id)?item.expected:undefined);if(used.includes(value))return;}
  if(kind==='spatial_blocks'&&d.mode==='build'&&[...w.cells].sort((a,b)=>a-b).join(',')!==String(value))return;
  if(d.mode==='count_objects'&&w.transferred.size<d.targetCount)return;
  if(!this.arithmeticBoard&&String(d.mode).startsWith('jump')&&w.jumps<d.b)return;
  if(d.mode==='shape_build'&&w.pieces.join(',')!==value)return;
  if(kind==='spatial_blocks'&&d.mode==='position'){const spots:Record<string,[number,number]>={left:[-370,550],right:[370,550],above:[0,340],below:[0,780],front:[-180,700],behind:[180,420]},point=spots[String(value)];if(point){const placed=this.token('tree_apple',point[0],point[1],90);if(value==='behind')this.board.sendToBack(placed);}}
  this.submitted=value;const before=this.session.index;super.answer(value);if(this.session.index!==before||this.session.outcomes.has(this.workingId)){this.manipulationLocked=true;this.board.list.forEach(o=>{const go=o as Phaser.GameObjects.GameObject&{disableInteractive?:()=>unknown};go.disableInteractive?.();});}}
 protected afterAnswer(correct:boolean){if(this.castleBoard){if(correct)try{const key=this.castleStorageKey(this.workingId);if(key)localStorage.removeItem(key);}catch{}this.castleBoard.feedback(correct,this.feedback);this.positionArithmeticActors();return;}if(this.mountainBoard){this.mountainBoard.feedback(correct,this.feedback);this.positionArithmeticActors();return;}this.cityBoard?.feedback(correct,this.feedback);this.riverBoard?.feedback(correct,this.feedback);this.riverBoard?.positionActors(this.nene);if(correct&&!this.arithmeticBoard){
  const q=this.session.active[this.session.index-1],value=q?.expected,d=this.currentData;
  const sockets=this.board.list.filter(object=>object.getData('answerSocket')) as Phaser.GameObjects.Image[];
  for(const socket of sockets){const h=Math.min(62,socket.displayHeight*.55);if(d.mode==='week'&&typeof value==='number'){const label=this.label(WEEK_NAMES[value],socket.x,socket.y,28);label.setWordWrapWidth(socket.displayWidth*.7);}else if(typeof value==='number')this.digits(value,socket.x,socket.y,h);else if(typeof value==='string'&&['>','<','=','+','-'].includes(value))this.board.add(mathSign(this,socket.x,socket.y,value,h));}
  const destination=this.board.list.find(object=>object.getData('answerValue')===value) as Phaser.GameObjects.Container|undefined;
  if(destination&&d.mode==='position')destination.add(art(this,0,0,'tree_apple',70));
  if(sockets.length||destination)this.feedback?.delay(1100,()=>{});
 }if(correct&&this.arithmeticBoard&&(this.currentData.activity==='harvest'&&this.currentData.prop!=='cart'||this.currentData.activity==='balance'&&!isBasketIllustration(this.currentData)))this.setNenePose('nene_carry_basket');this.arithmeticBoard?.feedback(correct,this.feedback,this.hero,this.nene);if(this.bossActor?.scene){this.bossActor.stop();this.bossActor.setData('feedbackPose',correct?'celebrate':'encourage');const oldFrame=this.bossActor.frame.name,pose=correct?'celebrate':'encourage';if(this.reduced)this.bossActor.setFrame(pose);else{const ghost=framedArt(this,this.bossActor.x,this.bossActor.y,this.bossActor.texture.key,String(oldFrame),this.level.worldId==='subtraction_river'?320:140).setOrigin(.5,1);this.board.add(ghost);this.bossActor.setFrame(pose).setAlpha(0);this.feedback?.tween({targets:this.bossActor,alpha:1,duration:180});this.feedback?.tween({targets:ghost,alpha:0,duration:180,onComplete:()=>ghost.destroy()});}}if(correct){if(!this.reduced&&this.feedbackTargets.length)this.feedback?.tween({targets:this.feedbackTargets,scaleX:1.07,scaleY:.94,duration:180,yoyo:true,ease:'Back.easeOut'});if((this.currentData.familyMechanic||this.level.mechanicType)==='bus_trip'&&this.feedbackTargets[0])this.departBus(this.feedbackTargets[0]); }else{if(this.activeWork.estimate!==undefined){this.activeWork.estimate=undefined;this.activeWork.aligned=false;}if(!this.reduced)this.feedback?.tween({targets:this.board,x:8,duration:80,yoyo:true,repeat:2});} }
 private departBus(bus:Phaser.GameObjects.Container){
  if(this.currentData.transport==='boat'){this.departBoat(bus);return;}
  if(this.reduced){this.feedback?.tween({targets:bus,alpha:0,duration:160,delay:350});return;}
  this.feedback?.delay(350,()=>{
   this.busSound?.stop();this.busSound=soundService.playBusDeparture(1150);
   this.feedback?.tween({targets:bus,x:this.scale.width/2+690,duration:1150,ease:'Quad.easeIn',onComplete:()=>{this.busSound?.stop();this.busSound=undefined;}});
  });
  // Finite puffs appear on the road behind each moving wheel, then drift/fade in place.
  for(let burst=0;burst<4;burst++)this.feedback?.delay(360+burst*190,()=>{
   if(this.reduced)return;
   for(const wheelX of [-405,445]){
    const puff=art(this,bus.x+wheelX,bus.y+172,'phase3_wheel_dust',42).setAlpha(.7);this.board.add(puff);this.board.sendToBack(puff);
    const scale=puff.scaleX;this.feedback?.tween({targets:puff,x:puff.x-55,y:puff.y-15,scaleX:scale*1.7,scaleY:scale*1.4,alpha:0,duration:450,ease:'Sine.easeOut',onComplete:()=>puff.destroy()});
   }
  });
 }
 private departBoat(boat:Phaser.GameObjects.Container){
  boat.getData('floatTween')?.remove();
  if(this.reduced){this.feedback?.tween({targets:boat,alpha:0,duration:160,delay:350});return;}
  this.feedback?.delay(350,()=>{
   this.busSound?.stop();this.busSound=soundService.playBoatDeparture(1150);
   this.feedback?.tween({targets:boat,x:this.scale.width/2+690,y:boat.y-8,duration:1150,ease:'Sine.easeIn',onComplete:()=>{this.busSound?.stop();this.busSound=undefined;}});
  });
  for(let burst=0;burst<5;burst++)this.feedback?.delay(380+burst*165,()=>{
   if(this.reduced||!boat.scene)return;
   const splash=art(this,boat.x-490,boat.y+140,'phase3_water_splash',55).setAlpha(.8);
   this.board.add(splash);this.board.sendToBack(splash);
   const scale=splash.scaleX;this.feedback?.tween({targets:splash,x:splash.x-80,y:splash.y+10,scaleX:scale*1.45,scaleY:scale*1.15,alpha:0,duration:450,ease:'Sine.easeOut',onComplete:()=>splash.destroy()});
  });
 }
 private walkGangway(actor:Phaser.GameObjects.Container,x:number,y:number,leaving:boolean){
  if(this.reduced){this.rerender();return;}
  this.manipulationLocked=true;let finished=false;
  const finish=()=>{if(finished)return;finished=true;this.manipulationLocked=false;if(actor.scene)this.rerender();};
  const points=leaving?[{x:-330,y:555},{x:-440,y:610},{x,y}]:[{x:-440,y:610},{x:-330,y:555},{x,y}];
  let step=0;const next=()=>{
   if(finished||!actor.scene)return;
   const point=points[step++];if(!point){finish();return;}
   this.tweens.add({targets:actor,...point,duration:210,ease:'Sine.easeInOut',onComplete:next,onStop:finish});
  };next();
 }
 private draggable(c:Phaser.GameObjects.Container,drop:(x:number,y:number)=>boolean){
  const ox=c.x,oy=c.y;if(!c.input)this.hit(c,130,140,()=>{});this.input.setDraggable(c);c.on('dragstart',()=>c.setData('skipTap',true));c.on('drag',(_p:Phaser.Input.Pointer,x:number,y:number)=>{if(!this.manipulationLocked){c.setPosition(x,y);c.setDepth(20);}});c.on('dragend',()=>{c.setDepth(0);if(this.manipulationLocked){c.setPosition(ox,oy);return;}if(!drop(c.x,c.y)){soundService.playSoftRetry();if(this.reduced)c.setPosition(ox,oy);else this.tweens.add({targets:c,x:ox,y:oy,duration:180,ease:'Back.easeOut'});}else this.manipulationSound();});return c;
 }
 private moveAndRedraw(c:Phaser.GameObjects.Container,action:()=>void,x:number,y:number){action();if(this.reduced){this.rerender();return;}this.manipulationLocked=true;let finished=false;const finish=()=>{if(finished)return;finished=true;this.manipulationLocked=false;this.rerender();};this.tweens.add({targets:c,x,y,duration:260,ease:'Back.easeOut',onComplete:finish,onStop:finish});}
 private busSeats(d:Record<string,any>,w:Work){
  const seats:Array<number|null>=Array.from({length:d.maxPassengers},(_,i)=>i<d.before&&!w.busOff?.has(i)?i:null);
  for(let i=0;i<d.on;i++)if(w.transferred.has(d.off+i)){const remembered=w.busBoardedSeats?.get(d.before+i),empty=remembered!==undefined&&seats[remembered]===null?remembered:seats.indexOf(null);if(empty>=0)seats[empty]=d.before+i;}
  return seats;
 }
 private bus(d:Record<string,any>){
  const w=this.activeWork,offIds=w.busOff||(w.busOff=new Set<number>()),boardedSeats=w.busBoardedSeats||(w.busBoardedSeats=new Map<number,number>());
  const boat=d.transport==='boat',aboard=boat?'thuyền':'xe';
  const busX=280,busY=boat?610:560,busWidth=1180,scale=busWidth/2172;
  const windowCenters=[208,419,630,840,1051,1262,1473,1683];
  const seatPoint=(slot:number)=>boat?{x:busX-460+(slot%8)*100,y:555}:{x:busX+(windowCenters[slot%8]-1086)*scale,y:busY+(264-362)*scale};
  const offDone=offIds.size,onDone=[...Array(d.on).keys()].filter(i=>w.transferred.has(d.off+i)).length;
  if(!w.busCrew){
   const previous=this.session.active[this.session.index-1],prev=previous&&this.work.get(previous.id);
   const consecutive=previous&&(previous.data.familyMechanic||previous.kind)==='bus_trip'&&Number(previous.data.stopIndex)+1===d.stopIndex;
   const carry=consecutive&&prev?.busCrew?this.busSeats(previous.data,prev).filter((id):id is number=>id!==null).map(id=>id<Number(previous.data.before)?prev.busCrew![id]:prev.busArrivals?.[id-Number(previous.data.before)]).filter((key):key is string=>Boolean(key)):[];
   w.busCrew=carry.length===d.before?carry:Array.from({length:d.before},(_,i)=>BUS_PASSENGER_ASSETS[i%BUS_PASSENGER_ASSETS.length]);
   const available=BUS_PASSENGER_ASSETS.filter(key=>!w.busCrew!.includes(key));
   const pool=[...available,...BUS_PASSENGER_ASSETS];w.busArrivals=Array.from({length:d.on},(_,i)=>pool[i%pool.length]);
  }
  const npcFor=(id:number)=>(id<d.before?w.busCrew?.[id]:w.busArrivals?.[id-d.before])||BUS_PASSENGER_ASSETS[id%BUS_PASSENGER_ASSETS.length];
  // Original identities survive every route stop; arrivals occupy remembered empty seats.
  const seats=this.busSeats(d,w);
  const highest=Math.max(d.before,...seats.map((id,i)=>id===null?0:i+1)),pages=Math.max(1,Math.ceil(highest/8));
  w.busPage=Math.min(w.busPage||0,pages-1);const page=w.busPage;
  this.token(boat?'phase3_harbor_pier':'phase3_bus_stop',boat?-540:-600,boat?680:560,boat?260:430);
  this.label(boat?'Bến cảng':'Trạm',-600,310,27);this.digits(d.stopIndex+1,-600,355,46);
  this.label('Xuống',-715,boat?750:780,26);this.label('Lên',-485,boat?750:780,26);
  if(boat){
   // Direction/quantity cues sit above the passenger silhouettes, outside the pier decorations.
   this.digits(d.off,-760,470,42);this.token('fruit_transfer_arrow',-680,470,25).setAngle(90);
   this.digits(d.on,-525,470,42);this.token('fruit_transfer_arrow',-445,470,25).setAngle(-90);
  }else {if(d.off)this.digits(d.off,-715,580,42);if(d.on)this.digits(d.on,-485,580,42);}
  this.label(d.before+' bạn trên '+aboard+' lúc đến',busX,335,29);
  const allOff=offDone===d.off,complete=offDone+onDone===d.off+d.on;
  this.label(complete?`Con đếm lại các bạn trên ${aboard} nhé.`:allOff?(boat?'Đưa bạn chờ qua cầu lên thuyền.':'Kéo bạn đang chờ lên ô cửa trống.'):(boat?'Đưa các bạn xuống bến cảng.':'Kéo các bạn trên xe xuống khu mũi tên xuống.'),busX,790,27);
  const bus=this.add.container(busX,busY);this.board.add(bus);this.feedbackTargets.push(bus);
  // Interior -> portraits -> foreground shell. Alpha window openings show one large face per seat.
  if(boat)bus.add(art(this,0,0,'phase3_cruise_boat',350));
  else for(let slot=0;slot<8;slot++){const p=seatPoint(slot),interior=art(this,p.x-busX,p.y-busY,'shape_rectangle',110).setDisplaySize(103,110).setTint(0xc8e8df);bus.add(interior);}
  const passenger=(id:number,x:number,y:number,seated:boolean,parent:Phaser.GameObjects.Container)=>{
   const c=this.add.container(x,y),key=npcFor(id);
   const image=seated&&!boat?framedArt(this,0,0,key,'bus_portrait',105):art(this,0,0,key,135);
   if(seated&&!boat)image.setScale(96/image.width);c.add(image);parent.add(c);return c;
  };
  const transfer=(c:Phaser.GameObjects.Container,id:number,leaving:boolean,destination?:number)=>{
   if(complete||this.manipulationLocked)return false;
   if(leaving&&(!allOff&&!offIds.has(id))){w.transferred.add(offDone);offIds.add(id);}
   else if(!leaving&&allOff&&!w.transferred.has(d.off+id-d.before))w.transferred.add(d.off+id-d.before);
   else return false;
   let target={x:offDone===0?-765:-665,y:boat?610:685};
   if(!leaving){const free=destination!==undefined&&seats[destination]===null?destination:seats.indexOf(null);boardedSeats.set(id,free);w.busPage=Math.floor(free/8);target=seatPoint(free);}
   else {const next=seats.findIndex((person,index)=>person!==null&&!offIds.has(person)&&index!==id);if(offDone+1<d.off&&next>=0)w.busPage=Math.floor(next/8);}
   // Detach the moving actor from the vehicle without jumping to parent-local coordinates.
   if(c.parentContainer===bus){const x=c.x+bus.x,y=c.y+bus.y;this.board.add(c);c.setPosition(x,y);}
   c.removeAll(true);c.add(art(this,0,0,npcFor(id),135));this.board.bringToTop(c);
   soundService.playMaterial(boat?'water':'step');if(boat){bus.getData('floatTween')?.remove();this.walkGangway(c,target.x,target.y,leaving);}else this.moveAndRedraw(c,()=>{},target.x,target.y);return true;
  };
  const interactivePassenger=(c:Phaser.GameObjects.Container,id:number,leaving:boolean)=>{
   this.hit(c,105,125,()=>transfer(c,id,leaving));this.input.setDraggable(c);
   const home={x:c.x,y:c.y,parent:c.parentContainer};let grabX=0,grabY=0;
   c.on('dragstart',(p:Phaser.Input.Pointer)=>{
    c.setData('skipTap',true);if(this.manipulationLocked)return;
    const x=c.x+(c.parentContainer===bus?bus.x:0),y=c.y+(c.parentContainer===bus?bus.y:0);
    this.board.add(c);c.setPosition(x,y).setScale(1);this.board.bringToTop(c);
    c.removeAll(true);c.add(art(this,0,0,npcFor(id),135));
    grabX=p.worldX-this.stage.x-x;grabY=p.worldY-y;
   });
   c.on('drag',(p:Phaser.Input.Pointer)=>{if(!this.manipulationLocked)c.setPosition(p.worldX-this.stage.x-grabX,p.worldY-grabY);});
   c.on('dragend',()=>{
    if(this.manipulationLocked)return;
    const emptySlots=seats.map((person,index)=>person===null&&Math.floor(index/8)===page?index:-1).filter(index=>index>=0);
    const destination=emptySlots.filter(index=>{const p=seatPoint(index);return Math.abs(c.x-p.x)<=125&&Math.abs(c.y-p.y)<=165;}).sort((a,b)=>Math.abs(c.x-seatPoint(a).x)-Math.abs(c.x-seatPoint(b).x))[0];
    const dropOK=leaving?c.x>=-890&&c.x<=-550&&c.y>=520&&c.y<=845:destination!==undefined&&allOff;
    if(dropOK&&transfer(c,id,leaving,destination))return;
    const x=home.x+(home.parent===bus?busX:0),y=home.y+(home.parent===bus?busY:0);
    soundService.playSoftRetry();const restore=()=>{if(c.scene){this.rerender();}};
    if(this.reduced)restore();else {this.manipulationLocked=true;this.tweens.add({targets:c,x,y,duration:180,ease:'Back.easeOut',onComplete:()=>{this.manipulationLocked=false;restore();}});}
   });
  };
  for(let slot=0;slot<8;slot++){
   const id=seats[page*8+slot];if(id===null||id===undefined)continue;
   const p=seatPoint(slot),c=passenger(id,p.x-busX,p.y-busY,true,bus);
   if(!allOff&&!complete)interactivePassenger(c,id,true);
  }
  if(!boat)bus.add(art(this,0,0,'phase3_bus',724*scale));
  else if(!this.reduced){const floatTween=this.tweens.add({targets:bus,y:busY+4,duration:1400,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});bus.setData('floatTween',floatTween);bus.once('destroy',()=>floatTween.remove());}
  // Waiting children stand on the mint platform; alighted children stay on the peach platform.
  [...offIds].slice(-2).forEach((id,i)=>passenger(id,-765+i*100,boat?610:685,false,this.board));
  const waiting=[...Array(d.on).keys()].filter(i=>!w.transferred.has(d.off+i)),waitingPages=Math.max(1,Math.ceil(waiting.length/2));
  w.busWaitingPage=Math.min(w.busWaitingPage||0,waitingPages-1);
  waiting.slice(w.busWaitingPage*2,w.busWaitingPage*2+2).forEach((i,slot)=>{
   const c=passenger(d.before+i,-535+slot*100,boat?610:685,false,this.board);if(allOff&&!complete)interactivePassenger(c,d.before+i,false);
  });
  if(offDone>2)this.label(offDone+' bạn đã xuống',-715,830,23);
  if(waitingPages>1){this.button(busX,990,'Bạn chờ tiếp',()=>{w.busWaitingPage=((w.busWaitingPage||0)+1)%waitingPages;this.rerender();},230);}
  if(pages>1){this.button(busX-410,690,'Ô trước',()=>{w.busPage=(page+pages-1)%pages;this.rerender();},185);this.button(busX+410,690,'Ô tiếp',()=>{w.busPage=(page+1)%pages;this.rerender();},185);this.label('Dãy ghế '+(page+1)+'/'+pages,busX,690,24);}
  if(complete)this.choose(undefined,900);
 }
 private stickGroup(x:number,y:number,n:number,bundle=false,height=170){
  const group=this.add.container(x,y),rods:Phaser.GameObjects.Image[]=[],spacing=height*(bundle?.09:.13);
  for(let i=0;i<n;i++){const rod=art(this,(i-(n-1)/2)*spacing,0,'phase3_counting_stick',height).setDisplaySize(Math.max(8,height*.075),height);group.add(rod);rods.push(rod);}
  const tie=bundle?art(this,0,15,'phase3_bundle_tie',height*.24).setDisplaySize(height*.98,height*.24):undefined;if(tie)group.add(tie);
  this.board.add(group);return {group,rods,tie};
 }
 private dish(x:number,y:number,key='phase3_counting_plate_peach',height=370){return this.token(key,x,y,height);}
 private place(d:Record<string,any>){
  const w=this.activeWork;
  if(d.mode==='grid'){const cols=d.columns,rows=d.rows;for(let i=0;i<cols*rows;i++){const x=(i%cols-(cols-1)/2)*160,y=410+Math.floor(i/cols)*145;this.panel(x,y,140,125);if(i!==d.missing)this.digits(d.start+i,x,y,50);else this.token('number_socket',x,y,100);}this.choose();return;}
  if(d.mode==='bundle'){
   if(d.direction==='split'){
    this.dish(0,530,'phase3_counting_plate_mint',390);
    if(!w.done){const {group,rods,tie}=this.stickGroup(0,530,10,true,215);const open=()=>{w.done=true;if(this.reduced){this.rerender();return;}this.manipulationLocked=true;this.tweens.add({targets:tie,alpha:0,duration:120});rods.forEach((rod,i)=>this.tweens.add({targets:rod,x:(i-4.5)*32,duration:280,ease:'Sine.easeOut',onComplete:()=>{if(i===9){this.manipulationLocked=false;this.rerender();}}}));};this.hit(group,300,260,open);this.button(0,865,'Mở bó que',open);}
    else{this.stickGroup(0,530,10,false,215);this.button(0,865,'Đã tách đủ mười que',()=>this.answer(10),350);}
   }else{
    this.dish(250,530,'phase3_counting_plate_peach',390);
    const total=10+(d.distractorCount??2);
    for(let i=0;i<total;i++){if(w.transferred.has(i))continue;const slot=(i+(d.layoutSeed??0))%total,{group}=this.stickGroup(-550+(slot%4)*90,340+Math.floor(slot/4)*145,1,false,135);const put=()=>{if(w.units<10){w.units++;w.transferred.add(i);this.rerender();}};this.hit(group,85,150,put);this.draggable(group,(x,y)=>{if(Math.abs(x-250)<235&&Math.abs(y-530)<150){put();return true;}return false;});}
    this.stickGroup(250,530,w.units,w.done,190);
    this.button(250,865,'Buộc bó que',()=>{if(w.units===10){w.done=true;this.rerender();this.answer(10);}else soundService.speakPrompt('Con kiểm lại cho đủ mười que nhé.');},300);
   }return;
  }
  this.digits(d.target,0,280,72);this.dish(-320,560);this.dish(320,560,'phase3_counting_plate_mint');this.label('Bó chục',-320,345);this.label('Que đơn vị',320,345);
  const rows=Math.ceil(w.tens/3),h=w.tens<=3?180:w.tens<=6?125:95;
  for(let i=0;i<w.tens;i++){const row=Math.floor(i/3),rowCount=Math.min(3,w.tens-row*3);this.stickGroup(-320+(i%3-(rowCount-1)/2)*145,560+(row-(rows-1)/2)*110,10,true,h);}
  if(w.units)this.stickGroup(320,560,w.units,false,180);
  const add=(ten:boolean)=>{if(ten?w.tens<9:w.units<9){ten?w.tens++:w.units++;this.rerender();}};
  const {group:bundle}=this.stickGroup(-760,525,10,true,230);this.hit(bundle,245,270,()=>add(true));this.draggable(bundle,(x,y)=>{if(Math.abs(x+320)<235&&Math.abs(y-560)<155){add(true);return true;}return false;});
  const {group:unit}=this.stickGroup(755,525,1,false,230);this.hit(unit,140,270,()=>add(false));this.draggable(unit,(x,y)=>{if(Math.abs(x-320)<235&&Math.abs(y-560)<155){add(false);return true;}return false;});
  this.button(-350,865,'Bớt bó',()=>{w.tens=Math.max(0,w.tens-1);this.rerender();});this.button(0,865,'Bớt que',()=>{w.units=Math.max(0,w.units-1);this.rerender();});this.button(350,865,'Xác nhận',()=>this.answer(w.tens*10+w.units),300);
 }
 private ruler(x:number,y:number,max:number,width=660){this.token('phase3_ruler_body',x+width/2,y,100).setDisplaySize(width+80,100);for(let i=0;i<=max;i++){const px=x+i*width/max;this.token('math_rope_segment',px,y-20,6).setDisplaySize(35,6).setAngle(90);this.digits(i,px,y+18,30);}this.label('cm',x+width+70,y,24);}
 private measure(d:Record<string,any>){
  const w=this.activeWork;
  if(d.mode==='compare'){const unit=520/d.rulerMax,used=this.session.questions.filter(item=>item.data.mode==='compare'&&item.data.task==='sort'&&this.session.outcomes.get(item.id)).map(item=>Number(item.expected));if(d.task==='sort'){[...d.lengths].sort((a:number,b:number)=>a-b).forEach((n:number,i:number)=>{this.panel(350,360+i*140,330,115);if(used.includes(n)){this.token('phase3_measure_rod',350,360+i*140,12).setDisplaySize(n*unit*.55,40);this.digits(n,550,360+i*140,40);}else this.digits(i+1,550,360+i*140,40);});}d.lengths.forEach((n:number,i:number)=>{if(d.task==='sort'&&used.includes(n))return;const y=370+i*130,c=this.add.container(-420+n*unit/2,y);c.add(art(this,0,0,'phase3_measure_rod',14).setDisplaySize(n*unit,44));if(d.task!=='sort')c.add(numberDisplay(this,n*unit/2+85,0,n,40));this.board.add(c);this.hit(c,Math.max(150,n*unit),115,()=>this.answer(n));if(d.task==='sort')this.draggable(c,(x,y)=>{if(Math.abs(x-350)<180&&Math.abs(y-(360+d.slot*140))<70){this.answer(n);return true;}return false;});});return;}
  if(d.mode==='estimate'&&w.estimate===undefined){this.token('phase3_measure_rod',0,510,24).setDisplaySize(d.length*660/d.rulerMax,46);this.choose();return;}
  this.ruler(-330,660,d.rulerMax);const aligned=w.aligned,object=this.add.container(aligned?-330+d.length*330/d.rulerMax:150,aligned?560:420);object.add(art(this,0,0,'phase3_measure_rod',15).setDisplaySize(d.length*660/d.rulerMax,44));this.board.add(object);
  this.draggable(object,(x,y)=>{const target=-330+d.length*330/d.rulerMax;if(Math.abs(x-target)<65&&Math.abs(y-560)<90){w.aligned=true;this.rerender();return true;}return false;});this.hit(object,Math.max(170,d.length*660/d.rulerMax),120,()=>{w.aligned=true;this.rerender();});
  if(aligned){if(d.mode==='estimate')this.button(0,850,'Xác nhận ước lượng đã chọn',()=>this.answer(w.estimate!),420);else this.choose();}else this.button(0,850,'Đặt đầu vật tại vạch 0',()=>{w.aligned=true;this.rerender();},390);
 }
 private dial(x:number,y:number,hour:number,size=350,interactive=false){
  const c=this.add.container(x,y);c.add(art(this,0,0,'phase3_clock_face',size));const radius=size*.35;for(let i=1;i<=12;i++){const angle=(i/12)*Math.PI*2;c.add(numberDisplay(this,Math.sin(angle)*radius,-Math.cos(angle)*radius,i,size*.065));}
  const minute=this.add.container(0,0);minute.add(art(this,0,-size*.16,'math_rope_segment',7).setDisplaySize(9,size*.32));c.add(minute);
  const hand=this.add.container(0,0);hand.add(art(this,0,-size*.11,'math_rope_segment',10).setDisplaySize(14,size*.23));hand.setAngle(hour*30);c.add(hand);c.add(art(this,0,0,'math_rope_joint',size*.075));this.board.add(c);
  if(interactive){this.hourHand=hand;const drag=this.add.container(0,0);drag.add(art(this,0,-size*.24,'math_rope_joint',50));c.add(drag);drag.setAngle(hour*30);for(let i=1;i<=12;i++){const a=i*Math.PI/6,z=this.add.container(Math.sin(a)*radius,-Math.cos(a)*radius);c.add(z);this.hit(z,90,100,()=>{this.activeWork.hour=i;this.rerender();});}
   c.setSize(size,size).setInteractive();c.on('pointermove',(p:Phaser.Input.Pointer)=>{if(p.isDown&&!this.manipulationLocked){const dx=p.worldX-this.scale.width/2-x,dy=p.worldY-y;const n=(Math.round((Math.atan2(dx,-dy)+Math.PI*2)%(Math.PI*2)/(Math.PI/6))+11)%12+1;if(n!==this.activeWork.hour)soundService.playMaterial('clock');this.activeWork.hour=n;hand.setAngle(n*30);drag.setAngle(n*30);}});}
  return c;
 }
 private clock(d:Record<string,any>){const w=this.activeWork;if(d.mode==='set'){this.dial(0,520,w.hour,460,true);this.digits(d.hour,520,410);this.button(0,850,'Xác nhận giờ',()=>this.answer(w.hour),300);}else if(d.mode==='activity'){
   // Rack/cords are behind real clock faces; props rest on the table, never float over the garden.
   const rack=this.token('phase3_clock_rack',0,360,230),rackWidth=1100;rack.setScale(rackWidth/rack.width);
   const meal=String(d.activityVi).toLocaleLowerCase('vi'),legacy=d.activityAsset==='life_round_plate'||d.activityAsset==='life_square_cookie';
   if(meal.includes('sáng')||d.activityAsset==='phase3_food_breakfast'){this.token('phase3_food_breakfast',0,750,235);}
   else if(CLOCK_FOOD_ASSETS.some(key=>key===d.activityAsset)||legacy){
    this.token('phase3_food_cake',-310,750,230);this.token('phase3_food_icecream',0,760,210);this.token('phase3_food_chocolate',300,805,125);
   }else this.token(d.activityAsset,0,750,210);
   this.session.current.options.forEach((value,i)=>{const x=(i-1)*340,c=this.dial(x,430,Number(value),245);this.hit(c,290,275,()=>this.answer(value));});
  }else{this.dial(0,510,d.hour,460);this.choose();}}
 private paperCell(x:number,y:number,width:number,height:number){return this.token('phase3_calendar_cell',x,y,height).setDisplaySize(width,height);}
 private calendarButton(x:number,y:number,text:string,action:()=>void,width=210){const c=this.add.container(x,y);c.add(art(this,0,0,'phase3_calendar_cell',110).setDisplaySize(width,110));c.add(this.add.text(0,5,text,{fontFamily:'Nunito',fontSize:'26px',fontStyle:'bold',color:'#5C3D2E',align:'center'}).setOrigin(.5));this.board.add(c);this.hit(c,width,120,action);return c;}
 private calendar(d:Record<string,any>){const w=this.activeWork;this.token('phase3_calendar_board',0,d.mode==='relative'?465:d.mode==='week'?485:570,d.mode==='relative'?400:d.mode==='week'?660:770);
  if(d.mode==='week'){const target=d.task==='sort'?d.slot:d.weekday;if(this.game.canvas.clientWidth/this.scale.width<.65){this.paperCell(0,450,280,160);this.token('number_socket',0,450,105);this.digits(target+1,0,330,45);if(target>0)this.label(WEEK_NAMES[target-1],-370,450);if(target<6)this.label(WEEK_NAMES[target+1],370,450);const page=this.session.current.options.slice(w.week*3,w.week*3+3);page.forEach((n,i)=>{const c=this.add.container((i-(page.length-1)/2)*340,725);c.add(art(this,0,0,'phase3_calendar_cell',110).setDisplaySize(280,110));c.add(this.add.text(0,0,WEEK_NAMES[Number(n)],{fontFamily:'Nunito',fontSize:'30px',color:'#5C3D2E'}).setOrigin(.5));this.board.add(c);this.hit(c,280,120,()=>this.answer(n));this.draggable(c,(x,y)=>{if(Math.abs(x)<150&&Math.abs(y-450)<120){this.answer(n);return true;}return false;});});this.calendarButton(-300,950,'Thẻ trước',()=>{w.week=Math.max(0,w.week-1);this.rerender();},240);this.calendarButton(300,950,'Thẻ tiếp',()=>{w.week=Math.min(2,w.week+1);this.rerender();},240);return;}for(let i=0;i<7;i++){const x=(i%4-1.5)*275,y=420+Math.floor(i/4)*155;this.paperCell(x,y,250,130);this.label(i===target?'Ô trống':WEEK_NAMES[i],x,y,28);}this.session.current.options.forEach((n,i)=>{const x=(i%4-1.5)*275,y=755+Math.floor(i/4)*140,c=this.add.container(x,y);c.add(art(this,0,0,'phase3_calendar_cell',100).setDisplaySize(250,110));c.add(this.add.text(0,0,WEEK_NAMES[Number(n)],{fontFamily:'Nunito',fontSize:'28px',color:'#5C3D2E'}).setOrigin(.5));this.board.add(c);this.hit(c,250,120,()=>this.answer(n));this.draggable(c,(x,y)=>{const tx=(target%4-1.5)*275,ty=420+Math.floor(target/4)*155;if(Math.abs(x-tx)<125&&Math.abs(y-ty)<90){this.answer(n);return true;}return false;});});return;}
  if(d.mode==='relative'){this.digits(d.day,0,430,85);this.label(WEEK_NAMES[(d.firstWeekday+d.day-1)%7],0,540,28);if(d.relativeKind==='weekday')this.session.current.options.forEach((n,i)=>this.calendarButton((i-1)*320,825,WEEK_NAMES[Number(n)],()=>this.answer(n),280));else this.choose();return;}
  if(d.task==='weekday'){const week=Math.floor((d.firstWeekday+d.day-1)/7);for(let col=0;col<7;col++){const x=(col-3)*170,day=week*7+col-d.firstWeekday+1;this.label(WEEK_NAMES[col],x,360,23);if(day>0&&day<=d.daysInMonth){this.paperCell(x,480,145,130);this.digits(day,x,480,45);if(day===d.day)this.token('icon_star',x,585,45);}}this.session.current.options.forEach((n,i)=>this.calendarButton((i%4-1.5)*280,740+Math.floor(i/4)*145,WEEK_NAMES[Number(n)],()=>this.answer(n),250));return;}
  const weeks=Math.ceil((d.firstWeekday+d.daysInMonth)/7),ratio=this.game.canvas.clientWidth/this.scale.width,compact=ratio<.65;w.week=Math.min(weeks-1,w.week);const visible=compact?1:weeks;
  for(let col=0;col<7;col++)this.label(WEEK_NAMES[col],(col-3)*170,320,23);
  for(let r=0;r<visible;r++)for(let col=0;col<7;col++){const day=(compact?w.week:r)*7+col-d.firstWeekday+1;if(day<1||day>d.daysInMonth)continue;const x=(col-3)*170,y=compact?490:420+r*(weeks>5?92:110),c=this.add.container(x,y);c.add(art(this,0,0,'phase3_calendar_cell',100).setDisplaySize(135,95));c.add(numberDisplay(this,0,0,day,40));this.board.add(c);if(d.task!=='weekday')this.hit(c,135,95,()=>this.answer(day));else if(day===d.day)c.add(art(this,0,-55,'icon_star',35));}
  if(d.task==='weekday'){this.session.current.options.forEach((n,i)=>{const x=(i%4-1.5)*280,y=compact?750+Math.floor(i/4)*145:920+Math.floor(i/4)*100;this.calendarButton(x,y,WEEK_NAMES[Number(n)],()=>this.answer(n),250);});}
  if(compact&&d.task!=='weekday'){this.calendarButton(-230,760,'Tuần trước',()=>{w.week=Math.max(0,w.week-1);this.rerender();});this.calendarButton(230,760,'Tuần sau',()=>{w.week=Math.min(weeks-1,w.week+1);this.rerender();});this.label(`Tuần ${w.week+1}`,0,640);}
 }
 private spatial(d:Record<string,any>){const w=this.activeWork;
  if(d.mode==='solid'){if(d.task==='match')this.token(SOLID_ASSETS[d.solid],0,345,130);this.session.current.options.forEach((solid,i)=>{const count=this.session.current.options.length,c=this.add.container((i-(count-1)/2)*(count>2?340:550),580);const image=art(this,0,0,SOLID_ASSETS[String(solid)],count>2?225:280);image.setScale(Math.min(image.scaleX,(count>2?260:400)/image.width));c.add(image);this.board.add(c);this.hit(c,320,320,()=>this.answer(solid));});return;}
  if(d.mode==='position'){this.token('phase3_cuboid',0,550,210);const spots:Record<string,[number,number]>={left:[-370,550],right:[370,550],above:[0,340],below:[0,780],front:[-180,700],behind:[180,420]};for(const [key,[x,y]] of Object.entries(spots)){const c=this.add.container(x,y);c.add(art(this,0,0,'number_socket',115));c.setData('answerValue',key);this.board.add(c);this.hit(c,155,145,()=>this.answer(key));}const apple=this.add.container(-590,370);apple.add(art(this,0,0,'tree_apple',90));this.board.add(apple);this.draggable(apple,(x,y)=>{const found=Object.entries(spots).find(([,p])=>Math.hypot(x-p[0],y-p[1])<90);if(found){this.answer(found[0]);return true;}return false;});return;}
  if(this.game.canvas.clientWidth/this.scale.width<.65){d.cells.forEach((cell:number)=>this.token('phase3_cube',-600+(cell%3)*90,390+Math.floor(cell/3)*100,90));this.label(`Hàng ${w.week+1}`,370,330);for(let col=0;col<3;col++){const index=w.week*3+col,c=this.add.container(100+col*225,530);c.add(art(this,0,0,w.cells.has(index)?'phase3_cube':'number_socket',135));this.board.add(c);this.hit(c,190,180,()=>{w.cells.has(index)?w.cells.delete(index):w.cells.add(index);this.rerender();});}const cube=this.add.container(-510,750);cube.add(art(this,0,0,'phase3_cube',110));this.board.add(cube);this.draggable(cube,(x,y)=>{const col=Math.round((x-100)/225);if(col>=0&&col<3&&Math.abs(y-530)<120&&Math.abs(x-(100+col*225))<100){w.cells.add(w.week*3+col);this.rerender();return true;}return false;});this.button(-580,880,'Hàng trước',()=>{w.week=Math.max(0,w.week-1);this.rerender();},230);this.button(-270,880,'Hàng tiếp',()=>{w.week=Math.min(2,w.week+1);this.rerender();},230);this.button(330,880,'Xác nhận',()=>this.answer([...w.cells].sort((a,b)=>a-b).join(',')),300);return;}
  d.cells.forEach((cell:number)=>this.token('phase3_cube',-570+(cell%3)*90,430+Math.floor(cell/3)*100,100));for(let i=0;i<9;i++){const x=50+(i%3)*155,y=390+Math.floor(i/3)*145,c=this.add.container(x,y);c.add(art(this,0,0,w.cells.has(i)?'phase3_cube':'number_socket',125));this.board.add(c);this.hit(c,140,130,()=>{w.cells.has(i)?w.cells.delete(i):w.cells.add(i);this.rerender();});}
  const cube=this.add.container(-520,820);cube.add(art(this,0,0,'phase3_cube',110));this.board.add(cube);this.draggable(cube,(x,y)=>{const col=Math.round((x-50)/155),row=Math.round((y-390)/145);if(col>=0&&col<3&&row>=0&&row<3&&Math.abs(x-(50+col*155))<80&&Math.abs(y-(390+row*145))<80){w.cells.add(row*3+col);this.rerender();return true;}return false;});
  this.button(0,950,'Xác nhận mô hình',()=>{const answer=[...w.cells].sort((a,b)=>a-b).join(',');this.answer(answer);},360);
 }
 private equation(d:Record<string,any>,y=425){const sub=String(d.mode).includes('sub');this.digits(d.a,-260,y);if(d.mode!=='operator')this.board.add(mathSign(this,-140,y,sub?'-':'+',55));if(d.mode.startsWith('missing')&&d.missing==='operand')this.token('number_socket',-30,y,90);else this.digits(d.b,-30,y);this.board.add(mathSign(this,90,y,'=',55));if(d.mode==='operator'){this.token('number_socket',-140,y,95);this.digits(d.result,230,y);}else if(d.mode.startsWith('missing')&&d.missing==='operand')this.digits(d.result,230,y);else this.token('number_socket',230,y,95);}
 private variant(d:Record<string,any>){const w=this.activeWork,mode=String(d.mode);
  if(mode==='count_objects'){for(let i=0;i<d.targetCount;i++){const c=this.add.container((i%5-2)*210,440+Math.floor(i/5)*220);c.add(art(this,0,0,d.objectType==='acorn_gold'?'icon_acorn':'tree_apple',115));if(w.transferred.has(i))c.add(art(this,55,45,'icon_star',35));this.board.add(c);this.hit(c,180,180,()=>{w.transferred.add(i);this.rerender();});}if(w.transferred.size===d.targetCount)this.choose();return;}

  if(mode.startsWith('shape')){if(mode==='shape_count'){d.assembly.forEach((shape:string,i:number)=>this.token('shape_'+shape,(i-(d.assembly.length-1)/2)*150,500,110));this.choose();return;}
   if(mode==='shape_build'){d.assembly.forEach((shape:string,i:number)=>this.token('shape_'+shape,-620+(i%3)*100,410+Math.floor(i/3)*110,85));for(let i=0;i<d.assembly.length;i++){const x=100+(i%3)*145,y=430+Math.floor(i/3)*155;this.panel(x,y,120,125);if(w.pieces[i])this.token('shape_'+w.pieces[i],x,y,90);}
    d.shapes.forEach((shape:string,i:number)=>{const c=this.add.container((i-(d.shapes.length-1)/2)*210,780);c.add(art(this,0,0,'shape_'+shape,105));this.board.add(c);this.hit(c,160,130,()=>{if(w.pieces.length<d.assembly.length){w.pieces.push(shape);this.rerender();}});this.draggable(c,(x,y)=>{if(x>20&&x<600&&y>340&&y<760&&w.pieces.length<d.assembly.length){w.pieces.push(shape);this.rerender();return true;}return false;});});this.button(-350,950,'Bớt mảnh',()=>{w.pieces.pop();this.rerender();});this.button(240,950,'Ghép xong',()=>{this.answer(w.pieces.join(','));});return;}
   if(mode==='shape_sort'){this.token('shape_'+d.targetShape,0,415,135);d.shapes.forEach((shape:string,i:number)=>{const c=this.add.container((i-(d.shapes.length-1)/2)*310,660);c.add(art(this,0,0,'number_socket',190));c.setData('answerValue',shape);c.add(art(this,0,0,'shape_'+shape,70));this.board.add(c);this.hit(c,250,240,()=>this.answer(shape));});const drag=this.add.container(0,415);drag.add(art(this,0,0,'shape_'+d.targetShape,135));this.board.add(drag);this.draggable(drag,(x,y)=>{const idx=Math.round(x/310+(d.shapes.length-1)/2);if(y>540&&y<780&&idx>=0&&idx<d.shapes.length){this.answer(d.shapes[idx]);return true;}return false;});return;}
   this.choose(undefined,575);return;
  }
  if(mode==='compare_expression'){const left=this.add.container(-330,520),right=this.add.container(330,520);this.formula(`${d.a}+${d.b}`,left);this.formula(`${d.b}+${d.c}`,right);this.board.add([left,right]);this.token('number_socket',0,520,135);this.choose();return;}
  if(!mode.startsWith('expression'))this.equation(d);
  if(mode.startsWith('jump')){const sub=mode.includes('sub'),max=Math.max(d.a,d.result),count=max+1,space=Math.min(70,1120/Math.max(1,count-1));for(let i=0;i<count;i++){const x=(i-(count-1)/2)*space;this.panel(x,640,space-5,90);this.digits(i,x,640,Math.min(40,space*.6));}const position=d.a+(sub?-w.jumps:w.jumps),jumper=this.token(this.heroId+'_think',(position-(count-1)/2)*space,595,105).setOrigin(.5,1);if(w.jumps<d.b)this.button(0,800,sub?'Nhảy lùi một bước':'Nhảy tới một bước',()=>{w.jumps++;if(this.reduced){this.rerender();return;}this.manipulationLocked=true;soundService.playMaterial('step');this.tweens.add({targets:jumper,y:525,duration:140,yoyo:true,ease:'Sine.easeOut'});this.tweens.add({targets:jumper,x:jumper.x+(sub?-space:space),duration:280,ease:'Sine.easeInOut',onComplete:()=>{this.manipulationLocked=false;this.rerender();}});},370);else this.choose(undefined,840);return;}
  if(mode.startsWith('expression')){const result=mode.includes('sub')?d.a-d.b:d.a+d.b;this.label('Trước',-320,330);this.label('Sau',320,330);this.panel(-320,510,400,370);this.panel(320,510,400,370);for(let i=0;i<d.a;i++)this.token('tree_apple',-450+(i%5)*65,410+Math.floor(i/5)*70,60);for(let i=0;i<result;i++)this.token('tree_apple',190+(i%5)*65,410+Math.floor(i/5)*70,60);}
  this.choose();
 }
 protected gameplayHeroLayout(width:number,height:number){
  // LessonSession.current becomes undefined as soon as the final answer is
  // accepted. Keep the active layout available through the feedback callback,
  // which still recreates the chosen avatar after the session has finished.
  const q=this.session?.current,mechanic=q?.data.familyMechanic||q?.kind||this.currentData.familyMechanic||this.currentData.kind;
  if((q?.data.activity||this.currentData.activity)==='stones')return {x:width*.13,size:200};
  if(mechanic==='bus_trip')return {x:width*.1,size:210};
  return super.gameplayHeroLayout(width,height);
 }
 protected interactionKey(e:KeyboardEvent){if(this.castleBoard){const handled=this.castleBoard.keyboard(e.key);if(handled)e.preventDefault();return handled;}if(this.cityBoard)return this.cityBoard.keyboard(e.key);if(e.key==='Enter'&&this.session.current?.data.mode==='set'){this.answer(this.activeWork.hour);return true;}if(['ArrowLeft','ArrowRight'].includes(e.key)&&this.session.current?.kind==='clock_hour'&&this.session.current.data.mode==='set'){e.preventDefault();this.activeWork.hour=(this.activeWork.hour+(e.key==='ArrowRight'?1:11)-1)%12+1;this.rerender();return true;}return false;}
}
export class PlaceValueScene extends Phase3GamesScene{constructor(){super('03H',['phase3_bundle_tie','phase3_counting_stick','phase3_counting_plate_peach','phase3_counting_plate_mint']);}}
export class MeasureLengthScene extends Phase3GamesScene{constructor(){super('03I',['phase3_ruler_body','phase3_measure_rod']);}}
export class ClockHourScene extends Phase3GamesScene{constructor(){super('03J',['phase3_clock_face','phase3_clock_rack',...CLOCK_FOOD_ASSETS,'backpack_dino']);}}
export class CalendarDayScene extends Phase3GamesScene{constructor(){super('03K',['phase3_calendar_board','phase3_calendar_cell']);}}
export class SpatialBlocksScene extends Phase3GamesScene{constructor(){super('03L',Object.values(SOLID_ASSETS));}}
export class BusTripScene extends Phase3GamesScene{constructor(){super('03M',['phase3_bus','phase3_bus_stop','phase3_wheel_dust',...BUS_PASSENGER_ASSETS]);}}
export class EnhancedTasksScene extends Phase3GamesScene{constructor(){super('03EPlus',['carrot']);}}
export class TenQuestionReviewScene extends Phase3GamesScene{constructor(){super('03GPlus');}}
