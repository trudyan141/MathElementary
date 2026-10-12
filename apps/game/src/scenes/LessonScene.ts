import { pinned, finishPinned, leavePinned } from '../services/pinnedRuntime';
import {FeedbackSequence} from '../ui/feedbackSequence';
import {levelRequirements} from '../ui/levelRequirements';
import {savePractice} from '../services/practiceSession';
import {isPractice,type PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import {gamePreference,observeGamePreferences} from '../services/preferences';
import { VISUAL_HELP_ASSETS,visualHint,needsVisualVoice } from '../ui/visualHelp';
import { pauseButton,openPause,PAUSE_ASSETS } from '../ui/pauseControls';
import { journalSnapshot } from '../models/journal';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import { PrebuiltLevelBlueprint, safeUUID } from '@math-for-kids/shared-types';
import { LessonSession, type LessonAnswer } from '../models/lessonSession';
import { blueprintForLevel, isLevelUnlocked,clearBossBlueprintSnapshots } from '../models/regionPath';
import type { LevelResult } from '../models/tapCount';
import { HERO_IDS, art, gameButton, loadShared, numberDisplay, mathSign } from '../ui/gameplayArt';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import {saveBossRun,type BossRunContext} from '../models/bossRun';
import {advanceCampaignPlay} from '../services/campaignFlow';
import {bossPresentationAssets,drawBossRoundMarker} from '../ui/bossRoundMarker';

const COMMON=[...PAUSE_ASSETS,...VISUAL_HELP_ASSETS,'audio_speaker','level_requirements_frame','loading_forest_clearing','wooden_sign','cta_play_plate','close_button','number_glyphs','math_signs','nene_idle','nene_wave','nene_think','chibi_star_sparkle'];
export class LessonScene extends Phaser.Scene {
  private requirements?:Phaser.GameObjects.Container;
  private backgroundImage?:Phaser.GameObjects.Image;
  private pauseControl?:Phaser.GameObjects.Container;
  private closeControl?:Phaser.GameObjects.Container;
  protected session!:LessonSession;
  protected level!:PrebuiltLevelBlueprint;
  protected heroId='';
  protected reduced=false;
  protected elapsed=0;
  protected settled=false;
  protected busy=false;private remediationQuestId?:string;
  protected stage!:Phaser.GameObjects.Container;
  protected hero!:Phaser.GameObjects.Image;
  protected nene!:Phaser.GameObjects.Image;
  private hintFlash?:Phaser.Tweens.Tween;private visualCue?:Phaser.GameObjects.Image;
  private error='';private runId='';private hints=0;private lastTime=0;private hint?:Phaser.Time.TimerEvent;
  private answerAttempts=new Map<string,number>();private answerHint?:Phaser.GameObjects.Container;private answerReveal?:Phaser.GameObjects.Container;
  protected options:Phaser.GameObjects.Container[]=[];
  protected feedback?:FeedbackSequence;
  protected practice?:PracticeDescriptor;
  protected retryQuestionIds?:string[];
  protected bossContext?:BossRunContext;
  protected campaignReplay=false;
  constructor(readonly screenId:string,readonly defaultLevel:string,readonly requiredArt:string[]){super('Gameplay'+screenId+'Scene');}
  init(data:{practice?:PracticeDescriptor;levelId?:string;retryQuestionIds?:string[];remediationQuestId?:string;bossContext?:BossRunContext;runId?:string;campaignReplay?:boolean;contentVersionId?:string|null}={}){
    this.remediationQuestId=undefined;this.error='';this.elapsed=0;this.lastTime=0;this.hints=0;this.settled=false;this.busy=false;this.runId=data.runId||safeUUID();this.options=[];this.answerAttempts.clear();this.answerHint=undefined;this.answerReveal=undefined;
    this.heroId=gameApi.getChosenAvatarId();this.reduced=prefersReducedMotion();
    this.practice=data.practice;
    this.bossContext=data.bossContext;
    this.campaignReplay=data.campaignReplay===true;
    this.retryQuestionIds=data.retryQuestionIds;
    if(this.practice)try{savePractice(this.practice,data.retryQuestionIds);}catch{this.error='Chưa lưu được bài luyện.';return;}
    if(data.practice&&!isPractice(data.practice,data.levelId||this.defaultLevel)){this.error='Bài luyện chưa đọc được.';return;}
    let mapped:ReturnType<typeof blueprintForLevel>;
    try{let revision=data.contentVersionId;
      if(revision===undefined&&!this.practice&&data.retryQuestionIds){
        const event=[...gameApi.getHistory()].filter(e=>e.levelId===data.levelId&&data.retryQuestionIds!.includes(e.questionId)).sort((a,b)=>b.timestamp-a.timestamp)[0];revision=event?.contentVersionId??null;
      }
      mapped=blueprintForLevel(data.levelId||this.defaultLevel,this.practice,revision);}catch{this.error='Hành trình chưa sẵn sàng.';return;}
    if(!mapped||mapped.screenId!==this.screenId||!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])){this.error='Con quay lại chọn hành trình nhé.';return;}
    if(!this.bossContext&&!isLevelUnlocked(mapped.blueprint.levelId,1080)){this.error='Con hoàn thành trạm trước nhé.';return;}
    if(data.remediationQuestId&&this.practice){this.error='Bài luyện không dùng thư nhiệm vụ.';return;}
    if(data.remediationQuestId){const quest=journalSnapshot(gameApi.getHistory()).retry.find(q=>q.questId===data.remediationQuestId&&q.levelId===mapped.blueprint.levelId);if(!quest||(quest.contentVersionId??null)!==(mapped.blueprint.contentVersionId??null)||!data.retryQuestionIds||quest.questionIds.length!==data.retryQuestionIds.length||quest.questionIds.some(id=>!data.retryQuestionIds!.includes(id))){this.error='Thư này đã được luyện rồi.';return;}this.remediationQuestId=quest.questId;}
    this.level=mapped.blueprint as PrebuiltLevelBlueprint;try{this.session=new LessonSession(this.level.levelId,data.retryQuestionIds,this.practice,this.level.campaignConfig?.retry?.immediatelyRepeatWrongQuestion!==false,[...this.runId].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261),this.level);}catch{this.error='Hành trình chưa sẵn sàng.';}
  }
  protected extraArt():string[]{return [];}
  preload(){loadShared(this,[...COMMON,...this.requiredArt,...(this.error?[]:[this.heroId,this.heroId+'_celebrate',this.heroId+'_think',this.heroId+'_encourage',...this.extraArt(),...bossPresentationAssets(this.bossContext)])]);if(!this.error&&this.level.worldId==='addition_village'&&!this.textures.exists('phase3_addition_village_bg'))this.load.image('phase3_addition_village_bg','assets/phase-03/addition-village-path-tile.png');}
  create(){
    if(this.error||[...COMMON,...this.requiredArt,this.heroId,this.heroId+'_celebrate',this.heroId+'_think',this.heroId+'_encourage',...this.extraArt(),...(this.level.worldId==='addition_village'?['phase3_addition_village_bg']:[])].some(key=>!this.textures.exists(key))){
      this.add.text(this.scale.width/2,400,this.error||'Chưa tải đủ hình. Mình thử lại nhé.',{fontFamily:'Nunito',fontSize:'36px',color:'#5C3D2E'}).setOrigin(.5);
      gameButton(this,this.scale.width/2,580,this.error?'Về bản đồ':'Thử lại',()=>this.error?this.back():this.scene.restart({practice:this.practice,levelId:this.level.levelId,retryQuestionIds:this.session.active.map(q=>q.id)}),true);return;
    }
    this.draw();this.events.once('shutdown',observeGamePreferences(key=>{if(key==='showLevelRequirements')this.requirements?.setVisible(gamePreference(key));if(key==='autoHints'){if(!gamePreference('autoHints')&&this.visualCue){soundService.stopVoice();this.setNenePose('nene_idle');}this.resetHint();}}));this.resetHint();this.scale.on('resize',this.resize,this);this.input.keyboard?.on('keydown',this.keyboard,this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN,()=>{this.hint?.remove();this.scale.off('resize',this.resize,this);this.input.keyboard?.off('keydown',this.keyboard,this);soundService.stopVoice();});
  }
  update(_time:number,delta:number){if(!this.error&&!this.settled)this.elapsed+=Math.min(delta,250);}
  protected backgroundArtKey(){return 'loading_forest_clearing';}
  protected requirementsLayout():{large?:boolean}|undefined{return undefined;}
  protected reflowLessonChrome(){
    const {width,height}=this.scale,bg=this.backgroundImage;
    if(bg?.active)bg.setPosition(width/2,height/2).setScale(Math.max(width/bg.width,height/bg.height));
    if(this.requirements?.active){
      const dx=width/2-60-this.requirements.x;this.requirements.setX(width/2-60);
      const listen=this.requirements.getData('listenControl') as Phaser.GameObjects.Container|undefined;
      if(listen?.active)listen.setX(listen.x+dx);
    }
    this.pauseControl?.setX(width-110);
    this.closeControl?.setX(Math.round(Math.max(90,Math.min(220,(width-1920)*.15+90))));
  }
  protected draw(){
    soundService.prepareVoice(this.session.current.prompt);
    const {width,height}=this.scale,bg=this.add.image(width/2,height/2,this.backgroundArtKey());this.backgroundImage=bg;bg.setScale(Math.max(width/bg.width,height/bg.height));
    this.requirements=levelRequirements(this,this.level.nameVi,this.session.current?.prompt||this.level.questionPromptVi,this.requirementsLayout());
    this.pauseControl=pauseButton(this);this.stage=this.add.container(width/2,0);this.renderQuestion();if(this.totalWrongAttempts(this.session.current.id)>=(this.level.campaignConfig?.answerHint?.wrongAttemptsToShowIcon||5)){if(this.level.campaignConfig?.answerHint?.revealOnlyWhenTapped===false)this.revealAnswer();else this.showAnswerHint();}
    const heroLayout=this.gameplayHeroLayout(width,height);
    this.hero=art(this,heroLayout.x,height-90,this.heroId+'_think',heroLayout.size).setOrigin(.5,1).setDepth(40);this.nene=art(this,width*.87,height-90,'nene_idle',205).setOrigin(.5,1).setDepth(40);
    if(this.bossContext)drawBossRoundMarker(this,this.bossContext);
    const close=this.add.container(Math.round(Math.max(90,Math.min(220,(width-1920)*.15+90))),110);close.add(art(this,0,0,'close_button',76).setDisplaySize(76,76));close.setSize(100,100).setInteractive({useHandCursor:true}).on('pointerup',()=>this.back());
    this.closeControl=close;
  }
  protected gameplayHeroLayout(width:number,_height:number){return {x:width*.13,size:285};}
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
    const profile=gameApi.getProfile(),attemptNumber=(this.answerAttempts.get(question.id)||0)+1;this.answerAttempts.set(question.id,attemptNumber);
    gameApi.pushAttempt({practice:this.practice,...(this.remediationQuestId?{remediationQuestId:this.remediationQuestId}:{}),eventId:this.runId+':'+question.id+':'+attemptNumber,runId:this.runId,answer:value,childId:profile.childId,levelId:this.level.levelId,
      contentVersionId:this.level.contentVersionId,questionId:question.id,skillId:this.level.targetSkillId,cognitiveLevel:this.level.cognitiveLevel,attemptNumber,isCorrect:answer.correct,timeSpentMs:Math.round(this.elapsed-this.lastTime),hintsUsed:this.hints,
      interactionType:this.level.mechanicType as 'compare_balance',timestamp:Date.now()});this.lastTime=this.elapsed;this.hint?.remove();this.options=this.options.filter(option=>option.active&&option.scene);this.options.forEach(option=>option.disableInteractive());
    this.setNenePose(answer.correct?'nene_wave':'nene_think');
    answer.correct?soundService.playCorrectChime():soundService.playSoftRetry();soundService.speakPrompt(answer.correct?'Đúng rồi!':'Không sao, mình cùng luyện thêm nhé.');
    if(!answer.correct&&this.totalWrongAttempts(question.id)>=(this.level.campaignConfig?.answerHint?.wrongAttemptsToShowIcon||5)){if(this.level.campaignConfig?.answerHint?.revealOnlyWhenTapped===false)this.revealAnswer();else this.showAnswerHint();}else if(answer.correct){this.answerHint?.destroy();this.answerHint=undefined;this.answerReveal?.destroy();this.answerReveal=undefined;}
    const foot={x:this.hero.x,y:this.hero.y,parent:this.hero.parentContainer};this.hero.destroy();this.hero=art(this,foot.x,foot.y,this.heroId+(answer.correct?'_celebrate':'_encourage'),this.gameplayHeroLayout(this.scale.width,this.scale.height).size).setOrigin(.5,1).setDepth(40);foot.parent?.add(this.hero);
    this.feedback=new FeedbackSequence(this,()=>{if(answer.finished)this.finish();else {this.tweens.killAll();this.options=[];this.busy=false;this.renderNextQuestion();this.resetHint();}},this.reduced);
    this.afterAnswer(answer.correct);
  }
  protected setNenePose(key:string){
    // Coordinates belong to the current parent (the scrolling stream in 03B).
    const {x,y,parentContainer,visible}=this.nene;
    this.nene.destroy();
    this.nene=art(this,x,y,key,205).setOrigin(.5,1).setDepth(40).setVisible(visible);
    parentContainer?.add(this.nene);
  }
  protected afterAnswer(_correct:boolean){}
  protected renderNextQuestion(){this.children.removeAll(true);this.answerHint=undefined;this.answerReveal=undefined;this.draw();}
  protected refreshQuestionPrompt(){const text=this.session.current.prompt,prompt=this.requirements?.list[2];if(prompt instanceof Phaser.GameObjects.Text)prompt.setText(text);soundService.speakPrompt(text);}
  protected resetActorPoses(){const {width,height}=this.scale,heroLayout=this.gameplayHeroLayout(width,height);this.hero.destroy();this.hero=art(this,heroLayout.x,height-90,this.heroId+'_think',heroLayout.size).setOrigin(.5,1).setDepth(40);this.nene.destroy();this.nene=art(this,width*.87,height-90,'nene_idle',205).setOrigin(.5,1).setDepth(40);}
  private finish(){
    if(this.settled)return;this.settled=true;
    if(finishPinned(this))return;
    const profile=gameApi.getProfile(),wrong=[...this.session.outcomes].filter(([,correct])=>!correct).map(([id])=>id);
    const first=(!this.practice||this.campaignReplay)&&!profile.completedLevels.includes(this.level.levelId);
    const isRetry=!this.remediationQuestId&&Boolean(this.retryQuestionIds?.length||this.session.active.length<this.session.questions.length);
    let stars=0,acorns=0,playsDone=this.practice&&!this.campaignReplay?0:gameApi.getCampaignPlayCount(this.level.levelId,this.level.campaignConfig),playsRequired=gameApi.getCampaignPlaysRequired(this.level.levelId,this.level.campaignConfig);
    if(!wrong.length){
      if(!this.practice||this.campaignReplay){const before=gameApi.getProfile(),oldStars=before.totalStars,oldAcorns=before.totalAcorns;gameApi.recordLevelCompletion(this.level.levelId,0,0,this.remediationQuestId,this.level.campaignConfig,this.campaignReplay);const after=gameApi.getProfile();stars=after.totalStars-oldStars;acorns=after.totalAcorns-oldAcorns;playsDone=gameApi.getCampaignPlayCount(this.level.levelId,this.level.campaignConfig);}
    }
    const result:LevelResult={contentVersionId:this.level.contentVersionId??null,practice:this.practice,remediationQuestId:this.remediationQuestId,runId:this.runId,levelId:this.level.levelId,screenId:this.screenId,childId:profile.childId,chosenAvatarId:this.heroId,timeSpentMs:Math.round(this.elapsed),
      correctCount:this.session.active.length-wrong.length,totalQuestions:this.session.active.length,stars,acorns,firstCompletion:!wrong.length&&first&&playsDone>=playsRequired,playsDone,playsRequired,incorrectQuestionIds:wrong,campaignReplay:this.campaignReplay};
    if(this.practice)try{savePractice(this.practice,wrong,true);}catch{/* Keep the original persisted seed even when storage fills. */}
    if(this.bossContext&&!wrong.length){const context={...this.bossContext,activeRun:undefined,completed:[...this.bossContext.completed,{levelId:this.level.levelId,runId:this.runId}]};saveBossRun(context);this.scene.start('GameplayBossRunScene',{context});return;}
    if(!wrong.length&&!this.remediationQuestId&&(!this.practice||this.campaignReplay)&&advanceCampaignPlay(this,this.level.levelId,this.screenId,playsDone,playsRequired))return;
    this.registry.set('last-level-result',result);this.scene.start(wrong.length?'SummaryRetryScene':'VictoryScene',{result});
  }
  protected hintPoint(){return {x:this.scale.width/2,y:900};}
  private totalWrongAttempts(questionId:string){return gameApi.getHistory().filter(event=>event.childId===gameApi.getProfile().childId&&event.levelId===this.level.levelId&&event.questionId===questionId&&!event.isCorrect).length;}
  private showAnswerHint(){
    if(this.answerHint?.active)return;
    const x=this.scale.width-115,y=190,icon=this.add.container(x,y);
    icon.add(art(this,0,0,'caption_hint_mark',88));icon.setSize(112,112).setInteractive({useHandCursor:true}).on('pointerup',()=>this.revealAnswer());
    this.answerHint=icon;
  }
  protected answerHintLabel():string|undefined{return undefined;}
  private revealAnswer(){
    if(this.answerReveal?.active||this.settled)return;
    const question=this.session.current,cx=this.scale.width/2,cy=205;
    const words:Record<string,string>={'left':'bên trái','right':'bên phải','shape_circle':'hình tròn','shape_square':'hình vuông','shape_triangle':'hình tam giác','shape_rectangle':'hình chữ nhật','>':'lớn hơn','<':'bé hơn','=':'bằng'};
    const custom=this.answerHintLabel(),answerText=custom||words[String(question.expected)]||String(question.expected);soundService.speakPrompt('Con đã cố gắng nhiều lần. Đáp án là '+answerText+'. Con vẫn thử lại câu này nhé.');
    const card=this.add.container(cx,custom?170:cy);
    if(custom){
      const text=this.add.text(0,0,custom,{fontFamily:'Nunito',fontSize:'40px',fontStyle:'bold',color:'#5C3D2E',align:'center',wordWrap:{width:440},padding:{top:6,bottom:6}}).setOrigin(.5),height=Math.max(160,text.height+72);
      card.add([art(this,0,0,'phase3_calendar_cell',height).setDisplaySize(550,height),text]);
      this.requirements?.setVisible(false);card.setSize(550,height).setInteractive({useHandCursor:true}).once('pointerup',()=>card.destroy());
      card.once('destroy',()=>{if(this.requirements?.active)this.requirements.setVisible(true);});
      this.time.delayedCall(8000,()=>{if(card.active)card.destroy();});
    }else card.add(art(this,0,0,'wooden_sign',180).setDisplaySize(320,128));
    if(custom){/* The explanatory card above contains semantic labels, never answer encodings. */}
    else if(typeof question.expected==='number')card.add(numberDisplay(this,0,0,question.expected,64));
    else if(['>','<','='].includes(question.expected))card.add(mathSign(this,0,0,question.expected,64));
    else card.add(this.add.text(0,0,answerText,{fontFamily:'Nunito',fontSize:'34px',color:'#FFF8EE'}).setOrigin(.5));
    this.answerReveal=card;this.answerHint?.destroy();this.answerHint=undefined;
  }
  protected resetHint(){this.visualCue?.destroy();this.hintFlash?.stop();this.hintFlash=undefined;this.hint?.remove();if(!gamePreference('autoHints')){this.options.forEach(option=>{option.setAlpha(1);});return;}this.hint=this.time.delayedCall(3000,()=>{if(!gamePreference('autoHints')||this.settled||this.session.finished)return;this.hints++;soundService.speakHint(this.session.current.prompt);const point=this.hintPoint();this.visualCue=visualHint(this,point.x,point.y);if(needsVisualVoice()){this.setNenePose('nene_quiet_help');}if(!this.reduced)this.hintFlash=this.tweens.add({targets:this.options,alpha:.65,duration:300,yoyo:true,repeat:1});});}
  applyReducedMotion(){const next=prefersReducedMotion();if(next===this.reduced)return;this.reduced=next;if(next){this.tweens.killAll();this.feedback?.skipMotion();}if(!this.busy&&!this.session.finished)this.resize();}
  protected resize(){if(this.busy||this.session.finished)return;this.tweens.killAll();this.children.removeAll(true);this.options=[];this.draw();this.resetHint();}
  protected interactionKey(_e:KeyboardEvent){return false;}
  private keyboard(e:KeyboardEvent){if(e.key==='Escape'){this.back();return;}if(this.interactionKey(e))return;const index=Number(e.key)-1;if(index>=0&&index<this.session.current?.options.length)this.answer(this.session.current.options[index]);}
  protected back(){if(leavePinned(this))return;soundService.stopVoice();soundService.playPop();if(this.bossContext)clearBossBlueprintSnapshots([...this.bossContext.blueprints,...(this.bossContext.bossBlueprint?[this.bossContext.bossBlueprint]:[])]);this.scene.start('WorldMapScene',{view:'region-level-path',regionId:this.level?.worldId||'number_forest'});}
}
