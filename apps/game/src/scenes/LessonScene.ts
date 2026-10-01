import { VISUAL_HELP_ASSETS,visualHint,needsVisualVoice } from '../ui/visualHelp';
import { pauseButton,openPause,PAUSE_ASSETS } from '../ui/pauseControls';
import { journalSnapshot } from '../models/journal';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import type { PrebuiltLevelBlueprint } from '@math-for-kids/shared-types';
import { LessonSession, type LessonAnswer } from '../models/lessonSession';
import { blueprintForLevel, FOREST_CATALOG, layoutPath, levelAccess } from '../models/regionPath';
import type { LevelResult } from '../models/tapCount';
import { HERO_IDS, art, gameButton, loadShared, numberDisplay, mathSign } from '../ui/gameplayArt';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';

const COMMON=[...PAUSE_ASSETS,...VISUAL_HELP_ASSETS,'loading_forest_clearing','wooden_sign','cta_play_plate','close_button','number_glyphs','math_signs','nene_idle','nene_wave','nene_think','chibi_star_sparkle'];
export class LessonScene extends Phaser.Scene {
  protected session!:LessonSession;
  protected level!:PrebuiltLevelBlueprint;
  protected heroId='';
  protected reduced=false;
  protected elapsed=0;
  protected settled=false;
  private busy=false;private remediationQuestId?:string;
  protected stage!:Phaser.GameObjects.Container;
  protected hero!:Phaser.GameObjects.Image;
  protected nene!:Phaser.GameObjects.Image;
  private visualCue?:Phaser.GameObjects.Image;
  private error='';private runId='';private hints=0;private lastTime=0;private hint?:Phaser.Time.TimerEvent;
  protected options:Phaser.GameObjects.Container[]=[];
  protected answerDelay=650;
  constructor(readonly screenId:string,readonly defaultLevel:string,readonly requiredArt:string[]){super('Gameplay'+screenId+'Scene');}
  init(data:{levelId?:string;retryQuestionIds?:string[];remediationQuestId?:string}={}){
    this.remediationQuestId=undefined;this.error='';this.elapsed=0;this.lastTime=0;this.hints=0;this.settled=false;this.busy=false;this.runId=crypto.randomUUID();this.options=[];
    this.heroId=gameApi.getChosenAvatarId();this.reduced=prefersReducedMotion();
    const mapped=blueprintForLevel(data.levelId||this.defaultLevel),profile=gameApi.getProfile();
    if(!mapped||mapped.screenId!==this.screenId||!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])){this.error='Con quay lại chọn hành trình nhé.';return;}
    if(levelAccess(layoutPath(FOREST_CATALOG,1080),mapped.blueprint.levelId,profile.completedLevels,profile.isFastTrackEnabled)==='locked'){this.error='Con hoàn thành trạm trước nhé.';return;}
    if(data.remediationQuestId){const quest=journalSnapshot(gameApi.getHistory()).retry.find(q=>q.questId===data.remediationQuestId&&q.levelId===mapped.blueprint.levelId);if(!quest||!data.retryQuestionIds||quest.questionIds.length!==data.retryQuestionIds.length||quest.questionIds.some(id=>!data.retryQuestionIds!.includes(id))){this.error='Thư này đã được luyện rồi.';return;}this.remediationQuestId=quest.questId;}
    this.level=mapped.blueprint as PrebuiltLevelBlueprint;try{this.session=new LessonSession(this.level.levelId,data.retryQuestionIds);}catch{this.error='Hành trình chưa sẵn sàng.';}
  }
  protected extraArt():string[]{return [];}
  preload(){loadShared(this,[...COMMON,...this.requiredArt,...(this.error?[]:[this.heroId,this.heroId+'_celebrate',this.heroId+'_think',this.heroId+'_encourage',...this.extraArt()])]);}
  create(){
    if(this.error||[...COMMON,...this.requiredArt,this.heroId,this.heroId+'_celebrate',this.heroId+'_think',this.heroId+'_encourage',...this.extraArt()].some(key=>!this.textures.exists(key))){
      this.add.text(this.scale.width/2,400,this.error||'Chưa tải đủ hình. Mình thử lại nhé.',{fontFamily:'Nunito',fontSize:'36px',color:'#5C3D2E'}).setOrigin(.5);
      gameButton(this,this.scale.width/2,580,this.error?'Về bản đồ':'Thử lại',()=>this.error?this.back():this.scene.restart({levelId:this.level.levelId,retryQuestionIds:this.session.active.map(q=>q.id)}),true);return;
    }
    this.draw();this.resetHint();this.scale.on('resize',this.resize,this);this.input.keyboard?.on('keydown',this.keyboard,this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN,()=>{this.hint?.remove();this.scale.off('resize',this.resize,this);this.input.keyboard?.off('keydown',this.keyboard,this);soundService.stopVoice();});
  }
  update(_time:number,delta:number){if(!this.error&&!this.settled)this.elapsed+=Math.min(delta,250);}
  protected draw(){
    const {width,height}=this.scale,bg=this.add.image(width/2,height/2,'loading_forest_clearing');bg.setScale(Math.max(width/bg.width,height/bg.height));
    pauseButton(this);this.stage=this.add.container(width/2,0);this.renderQuestion();
    this.hero=art(this,width*.13,height-90,this.heroId+'_think',285).setOrigin(.5,1);this.nene=art(this,width*.87,height-90,'nene_idle',205).setOrigin(.5,1);
    const close=this.add.container(Math.round(Math.max(90,Math.min(220,(width-1920)*.15+90))),110);close.add(art(this,0,0,'close_button',76).setDisplaySize(76,76));close.setSize(100,100).setInteractive({useHandCursor:true}).on('pointerup',()=>openPause(this));
  }
  protected renderQuestion(){throw new Error('Lesson renderer missing');}
  protected choice(value:LessonAnswer,x:number,y:number){
    const option=this.add.container(x,y);option.add(art(this,0,0,'cta_play_plate',110).setDisplaySize(180,110));
    if(typeof value==='number')option.add(numberDisplay(this,0,0,value,66));else if(['>','<','='].includes(value))option.add(mathSign(this,0,0,value,66));
    option.setSize(200,150).setInteractive({useHandCursor:true});let down:number|undefined;
    option.on('pointerdown',(p:Phaser.Input.Pointer)=>{down=p.id;if(!this.reduced)option.setScale(1.04,.96);});
    option.on('pointerout',()=>{down=undefined;option.setScale(1);});
    option.on('pointerup',(p:Phaser.Input.Pointer)=>{option.setScale(1);if(down===p.id)this.answer(value);down=undefined;});this.options.push(option);return option;
  }
  protected answer(value:LessonAnswer){
    if(this.settled||this.busy)return;const question=this.session.current,answer=this.session.answer(value);if(!answer.accepted)return;this.busy=true;this.visualCue?.destroy();
    const profile=gameApi.getProfile();gameApi.pushAttempt({eventId:this.runId+':'+question.id,runId:this.runId,answer:value,childId:profile.childId,levelId:this.level.levelId,
      questionId:question.id,skillId:this.level.targetSkillId,cognitiveLevel:this.level.cognitiveLevel,attemptNumber:1,isCorrect:answer.correct,timeSpentMs:Math.round(this.elapsed-this.lastTime),hintsUsed:this.hints,
      interactionType:this.level.mechanicType as 'compare_balance',timestamp:Date.now()});this.lastTime=this.elapsed;this.hint?.remove();this.options.forEach(option=>option.disableInteractive());
    this.nene.destroy();this.nene=art(this,this.scale.width*.87,this.scale.height-90,answer.correct?'nene_wave':'nene_think',205).setOrigin(.5,1);
    answer.correct?soundService.playCorrectChime():soundService.playSoftRetry();soundService.speakPrompt(answer.correct?'Đúng rồi!':'Không sao, mình cùng luyện thêm nhé.');
    const foot={x:this.hero.x,y:this.hero.y};this.hero.destroy();this.hero=art(this,foot.x,foot.y,this.heroId+(answer.correct?'_celebrate':'_encourage'),285).setOrigin(.5,1);
    this.afterAnswer(answer.correct);
    this.time.delayedCall(this.reduced?120:this.answerDelay,()=>{if(answer.finished)this.finish();else {this.tweens.killAll();this.children.removeAll(true);this.options=[];this.busy=false;this.draw();this.resetHint();}});
  }
  protected afterAnswer(_correct:boolean){}
  private finish(){
    if(this.settled)return;this.settled=true;const profile=gameApi.getProfile(),wrong=[...this.session.outcomes].filter(([,correct])=>!correct).map(([id])=>id),first=!profile.completedLevels.includes(this.level.levelId);
    if(!wrong.length)gameApi.recordLevelCompletion(this.level.levelId,3,30,this.remediationQuestId);
    const result:LevelResult={runId:this.runId,levelId:this.level.levelId,screenId:this.screenId,childId:profile.childId,chosenAvatarId:this.heroId,timeSpentMs:Math.round(this.elapsed),
      correctCount:this.session.active.length-wrong.length,totalQuestions:this.session.active.length,stars:wrong.length?0:3,acorns:!wrong.length?(this.remediationQuestId?60:first?30:0):0,firstCompletion:!wrong.length&&first,incorrectQuestionIds:wrong};
    this.registry.set('last-level-result',result);this.scene.start(wrong.length?'SummaryRetryScene':'VictoryScene',{result});
  }
  protected hintPoint(){return {x:this.scale.width/2,y:900};}
  protected resetHint(){this.visualCue?.destroy();this.hint?.remove();this.hint=this.time.delayedCall(3000,()=>{if(this.settled||this.session.finished)return;this.hints++;soundService.speakPrompt(this.session.current.prompt);const point=this.hintPoint();this.visualCue=visualHint(this,point.x,point.y);if(needsVisualVoice()){this.nene.destroy();this.nene=art(this,this.scale.width*.87,this.scale.height-90,'nene_quiet_help',205).setOrigin(.5,1);}if(!this.reduced)this.tweens.add({targets:this.options,alpha:.65,duration:300,yoyo:true,repeat:1});});}
  applyReducedMotion(){const next=prefersReducedMotion();if(next===this.reduced)return;this.reduced=next;if(next)this.tweens.killAll();if(!this.busy&&!this.session.finished)this.resize();}
  protected resize(){if(this.session.finished)return;this.tweens.killAll();this.children.removeAll(true);this.options=[];this.draw();this.resetHint();}
  protected interactionKey(_e:KeyboardEvent){return false;}
  private keyboard(e:KeyboardEvent){if(e.key==='Escape'){openPause(this);return;}if(this.interactionKey(e))return;const index=Number(e.key)-1;if(index>=0&&index<this.session.current?.options.length)this.answer(this.session.current.options[index]);}
  protected back(){this.scene.start('WorldMapScene',{view:'region-level-path'});}
}
