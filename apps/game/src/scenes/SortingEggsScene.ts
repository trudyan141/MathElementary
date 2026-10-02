import { pinned, finishPinned, leavePinned, recordPinned } from '../services/pinnedRuntime';
import { safeUUID } from '@math-for-kids/shared-types';
import {FeedbackSequence} from '../ui/feedbackSequence';
import {levelRequirements} from '../ui/levelRequirements';
import {newPractice} from '../services/practiceSession';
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
const KEYS=[...PAUSE_ASSETS,...VISUAL_HELP_ASSETS,'level_requirements_frame','loading_forest_clearing','forest_stream','forest_bridge','sorting_egg','sorting_nest','number_glyphs','close_button','cta_play_plate','nene_idle','nene_wave','chibi_star_sparkle'];
export class SortingEggsScene extends Phaser.Scene {
  private resultReady=false;
  private requirements?:Phaser.GameObjects.Container;
 private round!:SortingPractice;private heroId='';private reduced=false;private error='';private selected?:number;private hint?:Phaser.Time.TimerEvent;
 private tokens=new Map<number,Phaser.GameObjects.Container>();private nests:Phaser.GameObjects.Container[]=[];private homes=new Map<number,{x:number;y:number}>();
 private drag?:{id:number;value:number;x:number;y:number;dx:number;dy:number;moved:boolean};
 constructor(){super('Gameplay03DScene');}
 init(data:{practice?:PracticeDescriptor;levelId?:string}={}){this.resultReady=false;this.error='';this.selected=undefined;this.drag=undefined;this.heroId=pinned()?.heroId||gameApi.getChosenAvatarId();this.reduced=prefersReducedMotion();
  try{this.round=new SortingPractice(data.levelId,data.practice);const isUnlocked=pinned()||isLevelUnlocked(this.round.levelId,1080);if(!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])||!isUnlocked)throw new Error();}catch{this.error='Con quay lại hành trình nhé.';}}
 preload(){loadShared(this,[...KEYS,...(this.error?[]:[this.heroId,this.heroId+'_celebrate'])]);}
 create(){if(this.error||[...KEYS,this.heroId,this.heroId+'_celebrate'].some(key=>!this.textures.exists(key))){this.add.text(this.scale.width/2,400,this.error||'Mình thử tải hình lại nhé.',{fontSize:'36px',color:'#5C3D2E'}).setOrigin(.5);gameButton(this,this.scale.width/2,570,'Về bản đồ',()=>this.back(),true);return;}
  this.draw();this.events.once('shutdown',observeGamePreferences(key=>{if(key==='showLevelRequirements')this.requirements?.setVisible(gamePreference(key));if(key==='autoHints'){if(!gamePreference('autoHints')&&this.visualCue)soundService.stopVoice();this.resetHint();}}));this.resetHint();this.input.on('pointermove',this.move,this);this.input.on('pointerup',this.release,this);this.input.on('gameout',this.cancel,this);this.input.keyboard?.on('keydown',this.key,this);this.scale.on('resize',this.resize,this);
  this.events.once('shutdown',()=>{this.hint?.remove();this.events.off('pause',this.cancel,this);this.input.off('pointermove',this.move,this);this.input.off('pointerup',this.release,this);this.input.off('gameout',this.cancel,this);this.input.keyboard?.off('keydown',this.key,this);this.scale.off('resize',this.resize,this);soundService.stopVoice();});this.events.on('pause',this.cancel,this);
 }
 private draw(){const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'loading_forest_clearing');bg.setScale(Math.max(width/bg.width,height/bg.height));this.tokens.clear();this.nests=[];this.homes.clear();
  this.requirements=levelRequirements(this,'Xếp trứng theo thứ tự','Con xếp các số từ bé đến lớn nhé.');
  art(this,cx,570,'forest_stream',270).setDisplaySize(1320,270);art(this,cx,540,'forest_bridge',370).setDisplaySize(1280,370);
  this.round.sequence.forEach((value,index)=>{const x=cx+(index-(this.round.sequence.length-1)/2)*290,nest=this.add.container(x,500);nest.add(art(this,0,0,'sorting_nest',140));nest.add(numberDisplay(this,0,80,index+1,40));this.nests.push(nest);
   if(this.round.filled.has(index)){nest.add([art(this,0,-35,'sorting_egg',115),numberDisplay(this,0,-35,value,60)]);return;}
   let down:number|undefined;nest.setSize(210,180).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>down=p.id).on('pointerup',(p:Phaser.Input.Pointer)=>{if(down===p.id&&!this.drag&&this.selected!==undefined)this.place(this.selected!,index);down=undefined;});
  });
  [...this.round.sequence].reverse().forEach((value,index)=>{if(this.round.filled.has(this.round.sequence.indexOf(value)))return;const home={x:cx+(index-(this.round.sequence.length-1)/2)*260,y:810},token=this.add.container(home.x,home.y);token.add([art(this,0,0,'sorting_egg',155),numberDisplay(this,0,0,value,70)]);this.tokens.set(value,token);this.homes.set(value,home);
   token.setSize(190,200).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.drag||this.round.complete)return;this.selected=value;this.tweens.killTweensOf(token);this.drag={id:p.id,value,x:p.x,y:p.y,dx:token.x-p.x,dy:token.y-p.y,moved:false};if(!this.reduced)token.setScale(1.05);});
  });
  art(this,width*.12,height-90,this.heroId+(this.round.complete?'_celebrate':''),285).setOrigin(.5,1);art(this,width*.89,height-90,this.round.complete?'nene_wave':'nene_idle',205).setOrigin(.5,1);
  pauseButton(this);
  const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)));
  const close = this.add.container(safeX, 110);
  close.add(art(this, 0, 0, 'close_button', 76));
  close.setSize(100, 110).setInteractive({ useHandCursor: true }).on('pointerup', () => this.back());
  if(this.round.complete&&this.resultReady){gameButton(this,cx-180,955,'Về bản đồ',()=>this.back(),this.reduced);gameButton(this,cx+180,955,'Chơi lại',()=>{try{this.scene.restart({levelId:this.round.levelId,practice:newPractice(this.round.levelId)});}catch{}},this.reduced);}
 }
 private move(p:Phaser.Input.Pointer){const d=this.drag;if(!d||d.id!==p.id)return;if(Math.hypot(p.x-d.x,p.y-d.y)*this.scale.displaySize.width/this.scale.width>8)d.moved=true;if(d.moved){const t=this.tokens.get(d.value)!;t.x=p.x+d.dx;t.y=p.y+d.dy;this.nests.forEach((n,index)=>n.setAlpha(!this.round.filled.has(index)&&Math.hypot(t.x-n.x,t.y-n.y)<50?.8:1));}}
 private release(p:Phaser.Input.Pointer){const d=this.drag;if(!d||d.id!==p.id)return;this.drag=undefined;this.nests.forEach(n=>n.setAlpha(1));if(d.moved){const t=this.tokens.get(d.value)!,index=this.nests.findIndex(n=>Math.hypot(t.x-n.x,t.y-n.y)<50);if(index>=0)this.place(d.value,index);else this.restore(d.value);this.selected=undefined;}}
 private restore(value:number){const token=this.tokens.get(value),home=this.homes.get(value);if(!token||!home)return;token.setScale(1);if(this.reduced){token.x=home.x;token.y=home.y;}else this.tweens.add({targets:token,x:home.x,y:home.y,duration:220,ease:'Back.easeOut'});}
 private place(value:number,index:number){if(!this.round.place(value,index)){soundService.playSoftRetry();this.restore(value);return false;}const nest=this.nests[index];nest.add([art(this,0,-35,'sorting_egg',115),numberDisplay(this,0,-35,value,60)]);this.tokens.get(value)!.disableInteractive().setVisible(false);this.selected=undefined;soundService.playCorrectChime();
  if(this.round.complete){
   this.hint?.remove();
   soundService.speakPrompt('Con đã xếp được dãy số rồi!');
   recordPinned({
    questionId: this.round.levelId + ':sequence',
    answer: this.round.sequence.join(','),
    isCorrect: true,
    timeSpentMs: 0,
    timestamp: Date.now(),
    levelId: this.round.levelId,
    skillId: '',
    cognitiveLevel: 1,
    eventId: safeUUID()
   } as any);
   new FeedbackSequence(this,()=>{
    this.resultReady=true;
    this.resize();
    if(finishPinned(this))return;
   },this.reduced);
  }else this.resetHint();return true;
 }
 private hintFlash?:Phaser.Tweens.Tween;private visualCue?:Phaser.GameObjects.Image;
 private resetHint(){this.visualCue?.destroy();this.hintFlash?.stop();this.hintFlash=undefined;this.hint?.remove();if(!gamePreference('autoHints')||this.round.complete){this.tokens.forEach(token=>{token.setAlpha(1);});this.nests.forEach(nest=>{nest.setAlpha(1);});return;}this.hint=this.time.delayedCall(3000,()=>{if(!gamePreference('autoHints'))return;soundService.speakPrompt('Con xếp các số từ bé đến lớn nhé.');const index=this.round.sequence.findIndex((_,i)=>!this.round.filled.has(i));this.visualCue=visualHint(this,this.tokens.get(this.round.sequence[index])!.x,this.tokens.get(this.round.sequence[index])!.y);if(!this.reduced)this.hintFlash=this.tweens.add({targets:[this.nests[index],this.tokens.get(this.round.sequence[index])],alpha:.65,duration:300,yoyo:true,repeat:1});});}
 private key(e:KeyboardEvent){if(e.key==='Escape'){this.back();return;}const index=Number(e.key)-1;if(index>=0&&index<this.round.sequence.length){this.selected=this.round.sequence[index];this.tokens.get(this.selected)?.setScale(this.reduced?1:1.05);}if(e.key==='Enter'&&this.selected!==undefined){const slot=this.round.sequence.findIndex((_,i)=>!this.round.filled.has(i));if(slot>=0)this.place(this.selected,slot);}}
 private cancel(){const d=this.drag;this.drag=undefined;this.selected=undefined;if(d)this.restore(d.value);this.nests.forEach(n=>n.setAlpha(1));}
 applyReducedMotion(){const next=prefersReducedMotion();if(next===this.reduced)return;this.reduced=next;this.resize();}
 private resize(){this.cancel();this.tweens.killAll();this.children.removeAll(true);this.draw();this.resetHint();}
 private back(){if(leavePinned(this))return;soundService.stopVoice();soundService.playPop();this.scene.start('WorldMapScene',{view:'region-level-path'});}
}
