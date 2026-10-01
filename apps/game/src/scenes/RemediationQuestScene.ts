import Phaser from 'phaser';
import { journalSnapshot,type RetryGroup } from '../models/journal';
import { FOREST_CATALOG,layoutPath,levelAccess } from '../models/regionPath';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { HERO_IDS,art,framedArt,gameButton,loadShared,numberDisplay } from '../ui/gameplayArt';

const KEYS=['loading_forest_clearing','quest_mailbox','quest_letter','wicker_basket','close_button','cta_play_plate','nene_wave','number_glyphs','chibi_star_sparkle','icon_acorn'];
/** Actual wrong-question queue; a same-run correction still needs a fresh retry. */
export class RemediationQuestScene extends Phaser.Scene {
 private heroId='';private reduced=false;private page=0;private quests:RetryGroup[]=[];private busy=false;private error=false;
 constructor(){super('RemediationQuestScene');}
 init(){this.heroId=gameApi.getChosenAvatarId();this.reduced=prefersReducedMotion();this.page=0;this.busy=false;this.error=!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number]);this.quests=journalSnapshot(gameApi.getHistory()).retry;}
 preload(){loadShared(this,[...KEYS,...(this.error?[]:[this.heroId+'_encourage'])]);}
 create(){if(this.error){gameButton(this,this.scale.width/2,500,'Chọn nhân vật',()=>this.scene.start('CharacterSelectScene'),true);return;}
  if([...KEYS,this.heroId+'_encourage'].some(key=>!this.textures.exists(key))){gameButton(this,this.scale.width/2,500,'Thử tải lại',()=>this.scene.restart(),true);return;}
  this.draw();void gameApi.waitForHistory().then(()=>{if(this.sys.isActive()&&!this.busy){this.quests=journalSnapshot(gameApi.getHistory()).retry;this.page=0;this.redraw();}});this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown',this.key,this);
  this.events.once('shutdown',()=>{this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown',this.key,this);soundService.stopVoice();});
 }
 private draw(){const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'loading_forest_clearing');bg.setScale(Math.max(width/bg.width,height/bg.height));
  const mailbox=framedArt(this,cx-670,560,'quest_mailbox',this.quests.length?'open':'closed',350);
  const letter=framedArt(this,cx,510,'quest_letter','open',700).setDisplaySize(1000,700);
  if(!this.reduced){letter.setScale(letter.scaleX,letter.scaleY*.15);this.tweens.add({targets:letter,scaleY:letter.scaleY/.15,duration:420,ease:'Back.easeOut'});if(this.quests.length)this.tweens.add({targets:mailbox,angle:3,duration:1300,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});}
  art(this,cx+700,height-105,this.heroId+'_encourage',340).setOrigin(.5,1);art(this,cx+490,height-90,'nene_wave',220).setOrigin(.5,1);art(this,cx+590,height-60,'wicker_basket',115).setOrigin(.5,1);
  const quest=this.quests[this.page];
  this.add.text(cx,320,quest?'MÌNH CÙNG LUYỆN THÊM':'HÔM NAY CON ĐÃ CỐ GẮNG!',{fontFamily:'Nunito',fontSize:'34px',fontStyle:'bold',color:'#5C3D2E'}).setOrigin(.5);
  if(quest){numberDisplay(this,cx,455,Number(quest.levelId.slice(-3)),95);numberDisplay(this,cx-90,600,quest.questionIds.length,65);art(this,cx+65,600,'chibi_star_sparkle',70);
   art(this,cx-100,665,'icon_acorn',45);art(this,cx-45,665,'icon_acorn',45);numberDisplay(this,cx+65,665,60,45);
   gameButton(this,cx,745,'Nhận nhiệm vụ',()=>this.startQuest(),this.reduced,340);
   if(this.quests.length>1){gameButton(this,cx-320,615,'Trước',()=>this.change(-1),this.reduced,180);gameButton(this,cx+320,615,'Tiếp',()=>this.change(1),this.reduced,180);}
  }else{art(this,cx,505,'chibi_star_sparkle',140);this.add.text(cx,660,'Hòm thư đang nghỉ ngơi.',{fontFamily:'Nunito',fontSize:'30px',color:'#5C3D2E'}).setOrigin(.5);}
  const p=gameApi.getProfile();if(levelAccess(layoutPath(FOREST_CATALOG,1080),'nf_008',p.completedLevels,p.isFastTrackEnabled)!=='locked')gameButton(this,cx-650,835,'Xếp trứng',()=>this.practice(),this.reduced,270);
  const close=this.add.container(110,110);close.add(art(this,0,0,'close_button',76));close.setSize(100,110).setInteractive({useHandCursor:true}).on('pointerup',()=>this.back());
  soundService.speakPrompt(quest?'Nene có thư cho con. Mình cùng luyện lại những câu còn nhầm nhé.':'Hòm thư đang nghỉ ngơi. Con trở lại hành trình nhé.');
 }
 private startQuest(){if(this.busy)return;const quest=this.quests[this.page];if(!quest)return;const current=journalSnapshot(gameApi.getHistory()).retry.find(q=>q.levelId===quest.levelId);if(!current){this.quests=journalSnapshot(gameApi.getHistory()).retry;this.page=0;this.redraw();return;}this.busy=true;soundService.playPop();this.scene.start('Gameplay'+current.screenId+'Scene',{levelId:current.levelId,retryQuestionIds:current.questionIds,remediationQuestId:current.questId});}
 private practice(){if(this.busy)return;this.busy=true;this.scene.start('Gameplay03DScene',{levelId:'nf_008'});}
 private change(delta:number){if(!this.quests.length)return;this.page=(this.page+delta+this.quests.length)%this.quests.length;this.redraw();}
 private key(event:KeyboardEvent){if(event.key==='Escape')this.back();else if(event.key==='Enter')this.startQuest();else if(event.key==='ArrowRight')this.change(1);else if(event.key==='ArrowLeft')this.change(-1);}
 private redraw(){this.tweens.killAll();this.children.removeAll(true);this.draw();}
 private back(){this.scene.start('WorldMapScene',{view:'region-level-path'});}
}
