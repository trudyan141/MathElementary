import Phaser from 'phaser';
import {LessonScene} from './LessonScene';
import {art,numberDisplay} from '../ui/gameplayArt';
import {soundService} from '../services/audio';
import {extremeLayout} from '../models/extremeLayout';
import {EXTREME_SCREEN_ID,validateExtremeData} from '../../../../packages/shared-types/src/select-extreme';

/** One scene for extrema; Admin releases each template after its own manual QA. */
export class SelectExtremeScene extends LessonScene {
  private choiceViews=new Map<string,Phaser.GameObjects.Container>();
  private focusMarks:Phaser.GameObjects.Image[]=[];
  private selectedId='';private focused=-1;
  constructor(){super(EXTREME_SCREEN_ID,'mg_extreme',['number_tile','wicker_basket','icon_star']);}
  protected extraArt(){const d=validateExtremeData(this.level.gameplayData);return d.objectAssetId?[d.objectAssetId]:[];}
  protected draw(){
    super.draw();
    if(!this.reduced){
      this.tweens.add({targets:[this.hero,this.nene],y:'-=5',duration:1500,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
    }
  }
  protected renderQuestion(){
    this.choiceViews.clear();this.focusMarks=[];this.selectedId='';this.focused=-1;
    const q=this.session.current,d=validateExtremeData(q.data),groups=d.presentation==='groups';
      const layout=extremeLayout(this.scale.width,this.scale.displaySize.width,d.options.length,groups);
    d.options.forEach((option,index)=>{
      const pos=layout[index],view=this.add.container(pos.x,pos.y);
      if(groups){
        const basketY=60;
        view.add(art(this,0,basketY,'wicker_basket',210));
        // Place every countable object inside the basket's open top, not above it.
        const columns=Math.min(5,Math.max(1,option.value));
        for(let i=0;i<option.value;i++){
          const row=Math.floor(i/columns),rowCount=Math.min(columns,option.value-row*columns);
          const x=(i%columns-(rowCount-1)/2)*48;
          const y=8+row*38;
          view.add(art(this,x,y,d.objectAssetId!,64));
        }
      }else{
        view.add(art(this,0,0,'number_tile',250));
        view.add(numberDisplay(this,0,0,option.value,100));
      }
      const focus=art(this,0,groups?177:158,'icon_star',36).setVisible(false);view.add(focus);this.focusMarks.push(focus);
      view.setSize(pos.hitWidth,pos.hitHeight).setInteractive({useHandCursor:true});
      let down:{id:number;x:number;y:number}|undefined;
      view.on('pointerover',()=>{if(!this.session.finished)this.setFocus(index);});
      view.on('pointerdown',(pointer:Phaser.Input.Pointer)=>{
        if(this.session.finished)return;
        this.setFocus(index);this.resetHint();down={id:pointer.id,x:pointer.x,y:pointer.y};
        soundService.unlock();soundService.playPop();
        if(!this.reduced){this.tweens.killTweensOf(view);this.tweens.add({targets:view,scaleX:1.15,scaleY:.85,duration:120,yoyo:true,ease:'Back.easeOut'});}
      });
      view.on('pointerout',()=>{down=undefined;if(!this.session.finished){this.tweens.killTweensOf(view);view.setScale(1);}});
      view.on('pointerup',(pointer:Phaser.Input.Pointer)=>{
        const tap=down?.id===pointer.id&&Math.hypot(pointer.x-down.x,pointer.y-down.y)*this.scale.displaySize.width/this.scale.width<12;
        down=undefined;if(tap)this.select(option.optionId);
      });
      this.options.push(view);this.choiceViews.set(option.optionId,view);
    });
  }
  private setFocus(index:number){this.focused=index;this.focusMarks.forEach((mark,i)=>mark.setVisible(i===index));}
  private select(id:string){
    if(this.session.finished||this.settled)return;
    const view=this.choiceViews.get(id);if(!view)return;
    this.selectedId=id;this.tweens.killTweensOf(view);view.setScale(1);this.answer(id);
  }
  protected interactionKey(event:KeyboardEvent){
    if(this.session.finished||event.repeat)return true;
    const count=this.options.length,index=Number(event.key)-1;
    if(event.key==='ArrowRight'||event.key==='ArrowDown'||event.key==='Tab'){event.preventDefault();this.setFocus((this.focused+1)%count);return true;}
    if(event.key==='ArrowLeft'||event.key==='ArrowUp'){event.preventDefault();this.setFocus((this.focused<=0?count:this.focused)-1);return true;}
    if(event.key==='Enter'||event.key===' '){event.preventDefault();if(this.focused>=0){soundService.unlock();this.select(this.session.current.options[this.focused] as string);}return true;}
    if(index>=0&&index<count){this.setFocus(index);soundService.unlock();this.select(this.session.current.options[index] as string);return true;}
    return false;
  }
  protected afterAnswer(correct:boolean){
    const view=this.choiceViews.get(this.selectedId);if(!view)return;
    this.focusMarks.forEach(mark=>mark.setVisible(false));
    if(correct){
      const sparkle=art(this,view.x,view.y-180,'chibi_star_sparkle',100);
      if(this.reduced)return;
      this.feedback!.tween({targets:view,scaleX:1.1,scaleY:.92,duration:160,yoyo:true,ease:'Back.easeOut'});
      this.feedback!.tween({targets:sparkle,y:sparkle.y-50,alpha:0,duration:650,onComplete:()=>sparkle.destroy()});
    }else if(!this.reduced){this.feedback!.tween({targets:view,x:view.x+8,duration:80,yoyo:true,repeat:2});}
  }
  protected hintPoint(){return {x:this.scale.width/2,y:205};}
}
