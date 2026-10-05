import {nearestDrop} from '../ui/dropGeometry';
import {flyToTarget} from '../ui/flyToTarget';
import { pinned, finishPinned, leavePinned } from '../services/pinnedRuntime';
import { safeUUID } from '@math-for-kids/shared-types';
import {FeedbackSequence} from '../ui/feedbackSequence';
import {levelRequirements} from '../ui/levelRequirements';
import {requestPractice,savePractice} from '../services/practiceSession';
import type {PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import {gamePreference,observeGamePreferences} from '../services/preferences';
import { VISUAL_HELP_ASSETS,visualHint,needsVisualVoice } from '../ui/visualHelp';
import { pauseButton,openPause,PAUSE_ASSETS } from '../ui/pauseControls';
import Phaser from 'phaser';
import { SortingPractice } from '../models/sortingPractice';
import { blueprintForLevel, isLevelUnlocked } from '../models/regionPath';
import { HERO_IDS,art,numberDisplay,loadShared,gameButton } from '../ui/gameplayArt';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import type {LevelResult} from '../models/tapCount';
import {saveBossRun,type BossRunContext} from '../models/bossRun';
import {journalSnapshot} from '../models/journal';
import {advanceCampaignPlay} from '../services/campaignFlow';
import {bossPresentationAssets,drawBossRoundMarker} from '../ui/bossRoundMarker';
const KEYS=[...PAUSE_ASSETS,...VISUAL_HELP_ASSETS,'audio_speaker','level_requirements_frame','loading_forest_clearing','forest_stream','forest_bridge','sorting_egg','sorting_nest','number_glyphs','close_button','cta_play_plate','nene_idle','nene_wave','chibi_star_sparkle','caption_hint_mark','wooden_sign'];
export class SortingEggsScene extends Phaser.Scene {
  private resultReady=false;
  private hero!:Phaser.GameObjects.Image;
  private nene!:Phaser.GameObjects.Image;
  private feedback?:FeedbackSequence;
  private requirements?:Phaser.GameObjects.Container;
 private round!:SortingPractice;private heroId='';private reduced=false;private error='';private selected?:number;private hint?:Phaser.Time.TimerEvent;private practice?:PracticeDescriptor;private bossContext?:BossRunContext;private campaignReplay=false;private remediationQuestId?:string;private retryQuestionIds?:string[];private runId='';private startedAt=0;private questionAttempts=new Map<string,number>();private answerHint?:Phaser.GameObjects.Container;private answerReveal?:Phaser.GameObjects.Container;
 private tokens=new Map<number,Phaser.GameObjects.Container>();private nests:Phaser.GameObjects.Container[]=[];private homes=new Map<number,{x:number;y:number}>();
 private placing=false;
 private drag?:{id:number;value:number;x:number;y:number;dx:number;dy:number;moved:boolean};
 constructor(){super('Gameplay03DScene');}
 init(data:{practice?:PracticeDescriptor;levelId?:string;retryQuestionIds?:string[];remediationQuestId?:string;bossContext?:BossRunContext;runId?:string;campaignReplay?:boolean;contentVersionId?:string|null}={}){this.feedback=undefined;this.resultReady=false;this.error='';this.placing=false;this.selected=undefined;this.drag=undefined;this.practice=data.practice;this.bossContext=data.bossContext;this.campaignReplay=data.campaignReplay===true;this.retryQuestionIds=data.retryQuestionIds;this.remediationQuestId=undefined;this.runId=data.runId||safeUUID();this.startedAt=Date.now();this.questionAttempts.clear();this.answerHint=undefined;this.answerReveal=undefined;this.heroId=pinned()?.heroId||gameApi.getChosenAvatarId();this.reduced=prefersReducedMotion();
  try{this.round=new SortingPractice(data.levelId,data.practice,data.retryQuestionIds,data.contentVersionId??(!data.practice&&data.retryQuestionIds?gameApi.getHistory().filter(e=>e.levelId===data.levelId&&data.retryQuestionIds!.includes(e.questionId)).sort((a,b)=>b.timestamp-a.timestamp)[0]?.contentVersionId:undefined));const isUnlocked=pinned()||Boolean(this.bossContext)||isLevelUnlocked(this.round.levelId,1080);if(!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])||!isUnlocked)throw new Error();if(data.remediationQuestId&&data.practice)throw new Error();if(data.remediationQuestId){const quest=journalSnapshot(gameApi.getHistory()).retry.find(q=>q.questId===data.remediationQuestId&&q.levelId===this.round.levelId);if(!quest||!data.retryQuestionIds||quest.questionIds.length!==data.retryQuestionIds.length||quest.questionIds.some(id=>!data.retryQuestionIds!.includes(id)))throw new Error();this.remediationQuestId=quest.questId;}}catch{this.error='Con quay lại hành trình nhé.';}}
 preload(){loadShared(this,[...KEYS,...(this.error?[]:[this.heroId,this.heroId+'_celebrate',...bossPresentationAssets(this.bossContext)])]);}
 create(){if(this.error||[...KEYS,this.heroId,this.heroId+'_celebrate'].some(key=>!this.textures.exists(key))){this.add.text(this.scale.width/2,400,this.error||'Mình thử tải hình lại nhé.',{fontSize:'36px',color:'#5C3D2E'}).setOrigin(.5);gameButton(this,this.scale.width/2,570,'Về bản đồ',()=>this.back(),true);return;}
  this.draw();this.events.once('shutdown',observeGamePreferences(key=>{if(key==='showLevelRequirements')this.requirements?.setVisible(gamePreference(key));if(key==='autoHints'){if(!gamePreference('autoHints')&&this.visualCue)soundService.stopVoice();this.resetHint();}}));this.resetHint();this.input.on('pointermove',this.move,this);this.input.on('pointerup',this.release,this);this.input.on('gameout',this.cancel,this);this.input.keyboard?.on('keydown',this.key,this);this.scale.on('resize',this.resize,this);
  this.events.once('shutdown',()=>{this.hint?.remove();this.events.off('pause',this.cancel,this);this.input.off('pointermove',this.move,this);this.input.off('pointerup',this.release,this);this.input.off('gameout',this.cancel,this);this.input.keyboard?.off('keydown',this.key,this);this.scale.off('resize',this.resize,this);soundService.stopVoice();});this.events.on('pause',this.cancel,this);
 }
 private draw(){const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'loading_forest_clearing');bg.setScale(Math.max(width/bg.width,height/bg.height));this.tokens.clear();this.nests=[];this.homes.clear();
  this.requirements=levelRequirements(this,'Xếp trứng theo thứ tự',this.round.order==='desc'?'Con xếp các số từ lớn đến bé nhé.':'Con xếp các số từ bé đến lớn nhé.');
  art(this,cx,570,'forest_stream',270).setDisplaySize(1320,270);art(this,cx,540,'forest_bridge',370).setDisplaySize(1280,370);
  this.round.sequence.forEach((value,index)=>{const x=cx+(index-(this.round.sequence.length-1)/2)*290,nest=this.add.container(x,500);nest.add(art(this,0,0,'sorting_nest',140));this.nests.push(nest);
   if(this.round.filled.has(index)){nest.add([art(this,0,-35,'sorting_egg',115),numberDisplay(this,0,-35,value,60)]);return;}
   let down:number|undefined;nest.setSize(210,180).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>down=p.id).on('pointerup',(p:Phaser.Input.Pointer)=>{if(down===p.id&&!this.drag&&this.selected!==undefined)this.place(this.selected!,index);down=undefined;});
  });
  [...this.round.sequence].reverse().forEach((value,index)=>{if(this.round.filled.has(this.round.sequence.indexOf(value)))return;const home={x:cx+(index-(this.round.sequence.length-1)/2)*260,y:810},token=this.add.container(home.x,home.y);token.add([art(this,0,0,'sorting_egg',155),numberDisplay(this,0,0,value,70)]);this.tokens.set(value,token);this.homes.set(value,home);
   token.setSize(190,200).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.drag||this.placing||this.round.complete)return;this.selected=value;this.tweens.killTweensOf(token);this.drag={id:p.id,value,x:p.x,y:p.y,dx:token.x-p.x,dy:token.y-p.y,moved:false};if(!this.reduced)token.setScale(1.05);});
  });
  this.hero=art(this,width*.12,height-90,this.heroId+(this.round.complete?'_celebrate':''),285).setOrigin(.5,1);this.nene=art(this,width*.89,height-90,this.round.complete?'nene_wave':'nene_idle',205).setOrigin(.5,1);
  if(this.bossContext)drawBossRoundMarker(this,this.bossContext);
  pauseButton(this);
  const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)));
  const close = this.add.container(safeX, 110);
  close.add(art(this, 0, 0, 'close_button', 76));
  close.setSize(100, 110).setInteractive({ useHandCursor: true }).on('pointerup', () => this.back());
  const nextSlot=this.round.sequence.findIndex((_,i)=>!this.round.filled.has(i));if(nextSlot>=0&&this.totalWrongAttempts(nextSlot)>=(blueprintForLevel(this.round.levelId)?.blueprint.campaignConfig?.answerHint.wrongAttemptsToShowIcon||5))this.showAnswerHint(nextSlot);
  if(this.round.complete&&this.resultReady&&!this.bossContext){gameButton(this,cx-180,955,'Về bản đồ',()=>this.back(),this.reduced);gameButton(this,cx+180,955,'Chơi lại',()=>{if(!this.resultReady)return;this.resultReady=false;requestPractice(this,this.round.levelId,practice=>this.scene.restart({levelId:this.round.levelId,practice}),()=>this.back());},this.reduced);}
 }
 private move(p:Phaser.Input.Pointer){const d=this.drag;if(!d||d.id!==p.id)return;if(Math.hypot(p.x-d.x,p.y-d.y)*this.scale.displaySize.width/this.scale.width>8)d.moved=true;if(d.moved){const t=this.tokens.get(d.value)!;t.x=p.x+d.dx;t.y=p.y+d.dy;const index=this.dropIndex(t);this.nests.forEach((n,i)=>n.setAlpha(i===index?.8:1));}}
 private release(p:Phaser.Input.Pointer){const d=this.drag;if(!d||d.id!==p.id)return;this.drag=undefined;this.nests.forEach(n=>n.setAlpha(1));if(d.moved){const t=this.tokens.get(d.value)!,index=this.dropIndex(t);if(index!==undefined)this.place(d.value,index);else this.restore(d.value);this.selected=undefined;}}
 private restore(value:number){const token=this.tokens.get(value),home=this.homes.get(value);if(!token||!home)return;token.setScale(1);if(this.reduced){token.x=home.x;token.y=home.y;}else this.tweens.add({targets:token,x:home.x,y:home.y,duration:220,ease:'Back.easeOut'});}
 private dropIndex(token:Phaser.GameObjects.Container){return nearestDrop(token,this.nests.map((_,i)=>i),i=>this.nests[i],i=>this.round.activeSlots.includes(i)&&!this.round.filled.has(i),190,150,110,140);}
 private place(value:number,index:number){
  if(this.placing||this.round.complete||!this.tokens.get(value)?.visible)return false;
  if(!this.round.activeSlots.includes(index)||this.round.filled.has(index)){this.restore(value);return false;}
  this.placing=true;this.selected=undefined;
  flyToTarget(this,this.tokens.get(value)!,this.nests[index],this.reduced,()=>{this.placing=false;this.commitPlace(value,index);},()=>{this.placing=false;});return true;
 }
 private commitPlace(value:number,index:number){if(!this.tokens.get(value)?.visible)return false;if(!this.round.activeSlots.includes(index)||this.round.filled.has(index)){this.restore(value);return false;}const isCorrect=value===this.round.sequence[index];this.recordSequenceAttempt(index,value,isCorrect);if(!this.round.place(value,index)){soundService.playSoftRetry();if(this.totalWrongAttempts(index)>=(blueprintForLevel(this.round.levelId)?.blueprint.campaignConfig?.answerHint.wrongAttemptsToShowIcon||5))this.showAnswerHint(index);this.restore(value);return false;}this.answerHint?.destroy();this.answerHint=undefined;this.answerReveal?.destroy();this.answerReveal=undefined;const nest=this.nests[index];nest.add([art(this,0,-35,'sorting_egg',115),numberDisplay(this,0,-35,value,60)]);this.tokens.get(value)!.disableInteractive().setVisible(false);this.selected=undefined;soundService.playCorrectChime();
  if(this.round.complete){
   this.hint?.remove();
   soundService.speakPrompt('Con đã xếp được dãy số rồi!');
   this.hero.destroy();this.hero=art(this,this.scale.width*.12,this.scale.height-90,this.heroId+'_celebrate',285).setOrigin(.5,1);
   this.nene.destroy();this.nene=art(this,this.scale.width*.89,this.scale.height-90,'nene_wave',205).setOrigin(.5,1);
   this.feedback=new FeedbackSequence(this,()=>{
    this.resultReady=true;
    if(finishPinned(this))return;
    if(this.bossContext){const context={...this.bossContext,activeRun:undefined,completed:[...this.bossContext.completed,{levelId:this.round.levelId,runId:this.runId}]};saveBossRun(context);this.scene.start('GameplayBossRunScene',{context});return;}
    const before=gameApi.getProfile(),wasCompleted=before.completedLevels.includes(this.round.levelId),oldStars=before.totalStars,oldAcorns=before.totalAcorns,policy=this.round.blueprint.campaignConfig;
    if(!this.practice||this.campaignReplay)gameApi.recordLevelCompletion(this.round.levelId,0,0,this.remediationQuestId,policy,this.campaignReplay);
    const after=gameApi.getProfile(),playsDone=this.practice&&!this.campaignReplay?0:gameApi.getCampaignPlayCount(this.round.levelId,policy),playsRequired=gameApi.getCampaignPlaysRequired(this.round.levelId,policy);
    if(this.practice)savePractice(this.practice,undefined,true);
    const result:LevelResult={contentVersionId:this.round.blueprint.contentVersionId??null,runId:this.runId,levelId:this.round.levelId,screenId:'03D',childId:after.childId,chosenAvatarId:this.heroId,timeSpentMs:Date.now()-this.startedAt,correctCount:this.round.activeSlots.length,totalQuestions:this.round.activeSlots.length,stars:after.totalStars-oldStars,acorns:after.totalAcorns-oldAcorns,firstCompletion:!wasCompleted&&(!this.practice||this.campaignReplay)&&!this.remediationQuestId&&playsDone>=playsRequired,playsDone,playsRequired,practice:this.practice,remediationQuestId:this.remediationQuestId,campaignReplay:this.campaignReplay};
    if(!this.bossContext&&!this.remediationQuestId&&(!this.practice||this.campaignReplay)&&advanceCampaignPlay(this,this.round.levelId,'03D',playsDone,playsRequired))return;
    this.registry.set('last-level-result',result);this.scene.start('VictoryScene',{result});
   },this.reduced);
   if(!this.reduced)for(const actor of [this.hero,this.nene])this.feedback.tween({targets:actor,y:actor.y-65,duration:260,yoyo:true,repeat:1,ease:'Sine.easeOut'});
  }else this.resetHint();return true;
 }
 private recordSequenceAttempt(index:number,value:number,isCorrect:boolean){const profile=gameApi.getProfile(),mapped={blueprint:this.round.blueprint},questionId=this.round.levelId+':sequence:'+index,attemptNumber=(this.questionAttempts.get(questionId)||0)+1;this.questionAttempts.set(questionId,attemptNumber);gameApi.pushAttempt({practice:this.practice,...(this.remediationQuestId?{remediationQuestId:this.remediationQuestId}:{}),eventId:this.runId+':sequence:'+index+':'+attemptNumber,runId:this.runId,answer:value,childId:profile.childId,levelId:this.round.levelId,contentVersionId:mapped?.blueprint.contentVersionId,questionId,skillId:mapped?.blueprint.targetSkillId||'',cognitiveLevel:mapped?.blueprint.cognitiveLevel||1,attemptNumber,isCorrect,timeSpentMs:Date.now()-this.startedAt,hintsUsed:0,interactionType:'sort',timestamp:Date.now()});}
 private totalWrongAttempts(index:number){const questionId=this.round.levelId+':sequence:'+index;return gameApi.getHistory().filter(event=>event.childId===gameApi.getProfile().childId&&event.levelId===this.round.levelId&&event.questionId===questionId&&!event.isCorrect).length;}
 private showAnswerHint(index:number){if(this.answerHint?.active)return;const x=this.scale.width-115,y=190;this.answerHint=this.add.container(x,y);this.answerHint.add(art(this,0,0,'caption_hint_mark',88));this.answerHint.setSize(112,112).setInteractive({useHandCursor:true}).on('pointerup',()=>{if(this.answerReveal?.active)return;const cx=this.scale.width/2,answer=this.round.sequence[index];this.answerReveal=this.add.container(cx,205);this.answerReveal.add(art(this,0,0,'wooden_sign',180).setDisplaySize(320,128));this.answerReveal.add(numberDisplay(this,0,0,answer,64));soundService.speakPrompt('Con đã cố gắng nhiều lần. Đáp án là '+answer+'. Con vẫn thử lại câu này nhé.');});}
 private hintFlash?:Phaser.Tweens.Tween;private visualCue?:Phaser.GameObjects.Image;
 private resetHint(){this.visualCue?.destroy();this.hintFlash?.stop();this.hintFlash=undefined;this.hint?.remove();if(!gamePreference('autoHints')||this.round.complete){this.tokens.forEach(token=>{token.setAlpha(1);});this.nests.forEach(nest=>{nest.setAlpha(1);});return;}this.hint=this.time.delayedCall(3000,()=>{if(!gamePreference('autoHints'))return;soundService.speakHint(this.round.order==='desc'?'Con xếp các số từ lớn đến bé nhé.':'Con xếp các số từ bé đến lớn nhé.');const index=this.round.sequence.findIndex((_,i)=>!this.round.filled.has(i));this.visualCue=visualHint(this,this.tokens.get(this.round.sequence[index])!.x,this.tokens.get(this.round.sequence[index])!.y);if(!this.reduced)this.hintFlash=this.tweens.add({targets:[this.nests[index],this.tokens.get(this.round.sequence[index])],alpha:.65,duration:300,yoyo:true,repeat:1});});}
 private key(e:KeyboardEvent){if(e.key==='Escape'){this.back();return;}const index=Number(e.key)-1;if(index>=0&&index<this.round.sequence.length){this.selected=this.round.sequence[index];this.tokens.get(this.selected)?.setScale(this.reduced?1:1.05);}if(e.key==='Enter'&&this.selected!==undefined){const slot=this.round.sequence.findIndex((_,i)=>!this.round.filled.has(i));if(slot>=0)this.place(this.selected,slot);}}
 private cancel(){const d=this.drag;this.drag=undefined;this.selected=undefined;if(d)this.restore(d.value);this.nests.forEach(n=>n.setAlpha(1));}
 applyReducedMotion(){const next=prefersReducedMotion();if(next===this.reduced)return;this.reduced=next;if(this.round.complete&&!this.resultReady){if(next){this.feedback?.skipMotion();for(const actor of [this.hero,this.nene]){this.tweens.killTweensOf(actor);actor.setY(this.scale.height-90);}}return;}this.resize();}
 private resize(){if(this.round.complete&&!this.resultReady)return;this.cancel();this.tweens.killAll();this.children.removeAll(true);this.draw();this.resetHint();}
 private back(){if(leavePinned(this))return;soundService.stopVoice();soundService.playPop();this.scene.start('WorldMapScene',{view:'region-level-path'});}
}
