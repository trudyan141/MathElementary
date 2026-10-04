import Phaser from 'phaser';
import { LessonScene } from './LessonScene';
import { art, mathSign, numberDisplay } from '../ui/gameplayArt';
import { placeGesture } from '../ui/placeGesture';
export class CompareBalanceScene extends LessonScene {
  private tiltAngle=0;
  private beam!:Phaser.GameObjects.Container;
  constructor(){super('03C','nf_004',['number_tile','number_socket','balance_base','balance_beam','balance_pan','berry','carrot']);}
  protected renderQuestion(){
    const q=this.session.current,d=q.data,left=Number(d.leftItemsCount??d.leftValue),right=Number(d.rightItemsCount??d.rightValue);
    this.stage.add(art(this,0,630,'balance_base',410).setOrigin(.5,1));
    this.beam=this.add.container(0,400);this.beam.add(art(this,0,0,'balance_beam',74).setDisplaySize(840,74));this.stage.add(this.beam);
    [-1,1].forEach((side,index)=>{
      const pan=this.add.container(side*320,0);pan.add(art(this,0,0,'balance_pan',330).setOrigin(.5,0));this.beam.add(pan);
      if(q.kind==='compare-side'){
        const count=index?right:left,key=index?'carrot':'berry';for(let i=0;i<count;i++)pan.add(art(this,(i-(count-1)/2)*45,235-(i%2)*20,key,60));
        const hit=this.add.zone(side*320,620,240,230).setInteractive({useHandCursor:true});this.stage.add(hit);let down:{id:number;x:number;y:number}|undefined;hit.on('pointerdown',(p:Phaser.Input.Pointer)=>down={id:p.id,x:p.x,y:p.y});hit.on('pointerup',(p:Phaser.Input.Pointer)=>{if(down?.id===p.id&&Math.hypot(p.x-down.x,p.y-down.y)*this.scale.displaySize.width/this.scale.width<8)this.answer(index?'right':'left');down=undefined;});
      } else pan.add(numberDisplay(this,0,220,index?right:left,82));
    });
    this.tiltAngle=Math.max(-12,Math.min(12,(right-left)*3));
    this.beam.setAngle(0);
    if(q.kind==='compare-sign'){
      const target=this.add.container(this.scale.width/2,730);target.add(art(this,0,0,'number_socket',125));
      q.options.forEach((value,index)=>{const tile=this.add.container(this.scale.width/2+(index-1)*230,925);tile.add([art(this,0,0,'number_tile',145).setDisplaySize(145,145),mathSign(this,0,0,String(value),65)]);this.options.push(tile);placeGesture(this,tile,target,()=>{if(this.session.current!==q)return false;this.answer(value);if(value===q.expected)target.add(mathSign(this,0,0,String(value),65));return value===q.expected;},this.reduced);});
    }
    else {[-1,1].forEach(side=>{const cue=art(this,side*320,850,'cta_play_plate',80).setDisplaySize(180,80);this.stage.add(cue);this.stage.add(numberDisplay(this,side*320,850,side<0?left:right,55));});}
  }
  applyReducedMotion(){
    super.applyReducedMotion();
    const last=this.session.active[this.session.index-1];
    if(this.reduced&&last&&this.session.outcomes.get(last.id)){
      this.beam.setAngle(this.tiltAngle);this.beam.list.slice(1).forEach(pan=>(pan as Phaser.GameObjects.Container).angle=-this.beam.angle);
    }
  }
  protected afterAnswer(correct:boolean){
    if(!correct)return;
    this.feedback?.delay(1100,()=>{});
    const rotate=()=>this.beam.list.slice(1).forEach(pan=>(pan as Phaser.GameObjects.Container).angle=-this.beam.angle);
    if(this.reduced){this.beam.setAngle(this.tiltAngle);rotate();}
    else this.feedback!.tween({targets:this.beam,angle:this.tiltAngle,duration:900,ease:'Sine.easeInOut',onUpdate:rotate});
  }
}
