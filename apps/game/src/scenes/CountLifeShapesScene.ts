import Phaser from 'phaser';
import {LessonScene} from './LessonScene';
import {art,framedArt,numberDisplay} from '../ui/gameplayArt';
import {soundService} from '../services/audio';
import {LIFE_SCREEN_ID,lifeQuestions,validateLife,type LifeShape} from '../../../../packages/shared-types/src/count-life-shapes';

/** Counts one audited shape class among everyday objects on a storybook display board. */
export class CountLifeShapesScene extends LessonScene {
 private shopBasket?:Phaser.GameObjects.Image;private choiceViews=new Map<number,Phaser.GameObjects.Container>();private objectViews=new Map<string,Phaser.GameObjects.Image>();
 private basketSettlers:(()=>void)[]=[];
 private focusMarks:Phaser.GameObjects.Image[]=[];private focused=-1;private selected?:number;private answerPending=false;private asked!:LifeShape;
 constructor(){super(LIFE_SCREEN_ID,'mg_life_shapes',['number_tile','icon_star','wooden_sign']);}
 protected extraArt(){return [...validateLife(this.level.gameplayData).objects.map(o=>o.assetId),...(this.level.gameplayData.shopVersion===1?['shape_city_path_tile_v1','wicker_basket']:[])];}
 protected backgroundArtKey(){return this.level.gameplayData.shopVersion===1?'shape_city_path_tile_v1':super.backgroundArtKey();}
 protected renderQuestion(){
  this.basketSettlers=[];this.shopBasket=undefined;this.choiceViews.clear();this.objectViews.clear();this.focusMarks=[];this.focused=-1;this.answerPending=false;this.selected=undefined;
  const data=validateLife(this.session.current.data),question=lifeQuestions(this.level.levelId,data).find(q=>q.id===this.session.current.id)!;this.asked=question.shape;
  const cx=this.scale.width/2,shop=data.shopVersion===1,boardX=shop?cx-170:cx,cy=500;art(this,boardX,cy,'wooden_sign',shop?430:570);if(shop){
   this.shopBasket=art(this,cx+470,550,'wicker_basket',180).setDepth(5);
   // Foreground comes from the canonical runtime sprite, never a UI mockup.
   const scale=this.shopBasket.scaleY;
   framedArt(this,this.shopBasket.x,this.shopBasket.y+(530+387/2-(178+739/2))*scale,'wicker_basket','basket_front',387*scale).setDepth(7);
  }
  const cols=data.objects.length<=8?4:6,rows=Math.ceil(data.objects.length/cols),cellX=shop?150:178,cellY=155;
  let state=data.layoutSeed>>>0;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
  const positions=data.objects.map((_,i)=>({x:boardX+(i%cols-(Math.min(cols,data.objects.length-Math.floor(i/cols)*cols)-1)/2)*cellX+(rand()-.5)*28,y:cy+(Math.floor(i/cols)-(rows-1)/2)*cellY+(rand()-.5)*24,angle:(rand()-.5)*12}));
  data.objects.map((o,i)=>({o,p:positions[i]})).sort((a,b)=>a.p.y-b.p.y).forEach(({o,p})=>{const object=art(this,p.x,p.y,o.assetId,112).setAngle(p.angle);this.objectViews.set(o.objectId,object);if(data.shopVersion===1){const mark=art(this,p.x,p.y-70,'icon_star',30).setVisible(false),ratio=Math.max(.1,this.game.canvas.clientWidth/this.scale.width),hit=this.add.container(p.x,p.y).setSize(Math.max(160,64/ratio),Math.max(155,88/ratio)).setInteractive({useHandCursor:true});hit.on('pointerup',()=>{if(!this.answerPending&&!this.settled){mark.setVisible(!mark.visible);soundService.playPop();}});this.options.push(hit);}});
  // Use the session's shuffled options. Rebuilding lifeQuestions here restored
  // the canonical [lower, correct, higher] order and pinned the answer center.
  this.session.current.options.forEach((answer,index)=>{
   const value=answer as number,view=this.add.container(cx+(index-1)*410,860);view.add(art(this,0,0,'number_tile',200));view.add(numberDisplay(this,0,0,value,87));
   const mark=art(this,0,-130,'icon_star',36).setVisible(false);view.add(mark);this.focusMarks.push(mark);view.setSize(Math.max(340,64/(this.scale.displaySize.width/this.scale.width)),Math.max(230,88/(this.scale.displaySize.width/this.scale.width))).setInteractive({useHandCursor:true});
   let down:{id:number;x:number;y:number}|undefined;view.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.answerPending)return;down={id:p.id,x:p.x,y:p.y};soundService.unlock();soundService.playPop();this.resetHint();if(!this.reduced)this.tweens.add({targets:view,scaleX:1.1,scaleY:.9,duration:120,yoyo:true,ease:'Back.easeOut'});});view.on('pointerout',()=>{down=undefined;this.tweens.killTweensOf(view);view.setScale(1);});view.on('pointerup',(p:Phaser.Input.Pointer)=>{const tap=down?.id===p.id&&Math.hypot(p.x-down.x,p.y-down.y)*this.scale.displaySize.width/this.scale.width<12;down=undefined;if(tap)this.select(value);});
   this.options.push(view);this.choiceViews.set(value,view);
  });
 }
 private select(value:number){if(this.answerPending||this.settled||!this.choiceViews.has(value))return;this.selected=value;this.answerPending=true;this.answer(value);}
 protected interactionKey(e:KeyboardEvent){if(e.repeat||this.answerPending)return true;if(['ArrowRight','ArrowDown','Tab','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();this.focused=(this.focused+(['ArrowLeft','ArrowUp'].includes(e.key)?2:1)+3)%3;this.focusMarks.forEach((m,i)=>m.setVisible(i===this.focused));return true;}if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.focused>=0)this.select(this.session.current.options[this.focused] as number);return true;}const i=Number(e.key)-1;if(i>=0&&i<3){soundService.unlock();this.select(this.session.current.options[i] as number);return true;}return false;}
 protected afterAnswer(correct:boolean){this.focusMarks.forEach(m=>m.setVisible(false));const selected=this.choiceViews.get(this.selected!);if(!selected)return;if(!correct){if(!this.reduced)this.feedback!.tween({targets:selected,x:selected.x+8,duration:80,yoyo:true,repeat:2});return;}const matching=validateLife(this.level.gameplayData).objects.filter(o=>o.shapeClass===this.asked).map(o=>this.objectViews.get(o.objectId)!).filter(Boolean);const sparkle=art(this,this.scale.width/2,300,'chibi_star_sparkle',90);if(!this.reduced){this.feedback!.tween({targets:selected,scaleX:1.1,scaleY:.92,duration:160,yoyo:true,ease:'Back.easeOut'});this.feedback!.tween({targets:sparkle,alpha:0,y:sparkle.y-35,duration:500,onComplete:()=>sparkle.destroy()});}
  if(this.shopBasket){
   const basket=this.shopBasket,feedback=this.feedback!;
   matching.forEach((object,i)=>{
    const cols=Math.min(4,matching.length),row=Math.floor(i/cols),rowCount=Math.min(cols,matching.length-row*cols);
    const x=basket.x+(i%cols-(rowCount-1)/2)*54,y=basket.y-18-row*27;
    const scale=54/object.height;
    // Above the basket back, beneath its front rim; keep the collected objects visible.
    object.setDepth(6-row*.01);
    const settle=()=>{if(object.active)object.setPosition(x,y).setScale(scale).setAngle(0).setAlpha(1);};
    this.basketSettlers.push(settle);
    if(this.reduced){settle();return;}
    feedback.tween({targets:object,x,y:basket.y-145,scaleX:scale,scaleY:scale,angle:0,delay:i*120,duration:520,ease:'Sine.easeInOut',onStop:settle,onComplete:()=>{
     feedback.tween({targets:object,y,duration:340,ease:'Bounce.easeOut',onComplete:settle,onStop:settle});
    }});
   });
   // Allow time to read the pile after the last drop, including reduced motion.
   feedback.delay(this.reduced?650:860+Math.max(0,matching.length-1)*120+650,()=>{});
  }
  if(!this.reduced&&!this.shopBasket)for(const object of matching){const scaleX=object.scaleX,scaleY=object.scaleY;this.feedback!.tween({targets:object,scaleX:scaleX*1.5,scaleY:scaleY*1.5,duration:220,yoyo:true,ease:'Sine.easeOut'});}
 }
 applyReducedMotion(){super.applyReducedMotion();if(this.reduced)this.basketSettlers.forEach(settle=>settle());}
 protected hintPoint(){return {x:this.scale.width/2,y:180};}
}
