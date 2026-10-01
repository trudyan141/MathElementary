import Phaser from 'phaser';
import { journalSnapshot,type RetryGroup } from '../models/journal';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { HERO_IDS,art,framedArt,loadShared,numberDisplay,gameButton } from '../ui/gameplayArt';
const KEYS=['closet_attic','journal_open','journal_cover','journal_turn','avatar_card_default','name_suggestion_pill','nene_wave','nene_think','icon_star','icon_acorn','forest_badge','leaf_particle','cognitive_branch','number_glyphs','close_button','cta_play_plate'];
export class AdventureJournalScene extends Phaser.Scene {
 private heroId='';private reduced=false;private error=false;private page=0;private busy=false;private snapshot=journalSnapshot([]);private selected?:RetryGroup;
 constructor(){super('AdventureJournalScene');}
 init(){this.heroId=gameApi.getChosenAvatarId();this.error=!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number]);this.reduced=prefersReducedMotion();this.page=0;this.busy=false;this.snapshot=journalSnapshot(gameApi.getHistory());this.selected=undefined;}
 preload(){loadShared(this,[...KEYS,...(this.error?[]:[this.heroId+'_encourage'])]);}
 create(){if(this.error){gameButton(this,this.scale.width/2,500,'Chọn nhân vật',()=>this.scene.start('CharacterSelectScene'),true);return;}if([...KEYS,this.heroId+'_encourage'].some(key=>!this.textures.exists(key))){gameButton(this,this.scale.width/2,500,'Thử tải lại',()=>this.scene.restart(),true);return;}
  this.draw();void gameApi.waitForHistory().then(()=>{if(this.sys.isActive()&&!this.busy){this.snapshot=journalSnapshot(gameApi.getHistory());this.redraw();}});this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown',this.key,this);this.events.once('shutdown',()=>{this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown',this.key,this);soundService.stopVoice();});
 }
 private draw(){const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'closet_attic');bg.setScale(Math.max(width/bg.width,height/bg.height)).setTint(0xB9A48D);art(this,cx,535,'journal_open',870).setDisplaySize(1680,890);
  const p=gameApi.getProfile();art(this,cx-420,370,'avatar_card_default',335).setDisplaySize(250,335);art(this,cx-420,455,this.heroId+'_encourage',290).setOrigin(.5,1);
  art(this,cx-420,565,'name_suggestion_pill',98).setDisplaySize(430,98);this.add.text(cx-420,565,p.nickname,{fontFamily:'Nunito',fontSize:'30px',fontStyle:'bold',color:'#5C3D2E',align:'center',wordWrap:{width:370},padding:{top:5,bottom:5}}).setOrigin(.5);
  art(this,cx-635,690,'icon_star',60);numberDisplay(this,cx-500,690,p.totalStars,60);art(this,cx-370,690,'icon_acorn',60);numberDisplay(this,cx-235,690,p.totalAcorns,60);
  if(p.inventory.includes('forest_badge'))art(this,cx-420,800,'forest_badge',165);else this.add.text(cx-420,800,'Mỗi ngày một bước nhỏ!',{fontFamily:'Nunito',fontSize:'28px',color:'#5C3D2E'}).setOrigin(.5);
  this.add.text(cx+390,220,'NHẬT KÝ CÙNG CON',{fontFamily:'Nunito',fontSize:'35px',fontStyle:'bold',color:'#5C3D2E'}).setOrigin(.5);
  this.add.text(cx+210,300,'Phút tuần này',{fontFamily:'Nunito',fontSize:'27px',color:'#5C3D2E'}).setOrigin(.5);numberDisplay(this,cx+600,300,Math.floor(this.snapshot.weekTimeMs/60000),55);
  this.snapshot.levels.forEach((stat,index)=>{const y=405+index*105;art(this,cx+180,y,index===0?'leaf_particle':index===1?'cognitive_branch':'icon_star',65);numberDisplay(this,cx+325,y,stat.correct,50);numberDisplay(this,cx+480,y,stat.practising,50);this.add.text(cx+690,y,'Đúng / Luyện',{fontFamily:'Nunito',fontSize:'20px',color:'#5C3D2E'}).setOrigin(.5);});
  const rows=this.snapshot.retry.slice(this.page*2,this.page*2+2);rows.forEach((quest,index)=>{const row=gameButton(this,cx+385,740+index*115,'Trạm '+Number(quest.levelId.slice(-3)),()=>{this.selected=quest;this.redraw();},this.reduced,430);if(this.selected?.levelId===quest.levelId)row.setScale(1.03);});
  if(this.snapshot.retry.length)gameButton(this,cx+385,1010,'LÀM LẠI CÂU SAI',()=>{this.selected=this.selected||this.snapshot.retry[this.page*2];this.retry();},this.reduced,440);
  if(!this.snapshot.retry.length){art(this,cx+400,775,'icon_star',90);this.add.text(cx+400,875,'Con đang tiến bộ từng ngày!',{fontFamily:'Nunito',fontSize:'26px',color:'#5C3D2E'}).setOrigin(.5);}
  if(this.snapshot.retry.length>2){gameButton(this,cx+80,1010,'Trước',()=>this.change(-1),this.reduced,170);gameButton(this,cx+700,1010,'Tiếp',()=>this.change(1),this.reduced,170);}
  art(this,width-110,height-65,this.snapshot.retry.length?'nene_think':'nene_wave',200).setOrigin(.5,1);
  if(this.snapshot.practiceRuns)this.add.text(cx,185,`Đã chơi ${this.snapshot.practiceRuns} lượt luyện riêng`,{fontFamily:'Nunito',fontSize:'24px',color:'#5C3D2E'}).setOrigin(.5);
  const close=this.add.container(110,110);close.add(art(this,0,0,'close_button',76));close.setSize(100,110).setInteractive({useHandCursor:true}).on('pointerup',()=>this.back());
 }
 private retry(){if(this.busy||!this.selected)return;const current=journalSnapshot(gameApi.getHistory()).retry.find(q=>q.levelId===this.selected!.levelId);if(!current){this.snapshot=journalSnapshot(gameApi.getHistory());this.redraw();return;}this.busy=true;this.scene.start('Gameplay'+current.screenId+'Scene',{levelId:current.levelId,retryQuestionIds:current.questionIds});}
 private change(delta:number){if(this.busy)return;const pages=Math.max(1,Math.ceil(this.snapshot.retry.length/2));this.page=(this.page+delta+pages)%pages;if(this.reduced){this.redraw();return;}this.busy=true;this.children.removeAll(true);const book=framedArt(this,this.scale.width/2,535,'journal_turn','open',870).setDisplaySize(1680,890);['lift','cross','settle'].forEach((frame,index)=>this.time.delayedCall((index+1)*100,()=>{const state=framedArt(this,book.x,book.y,'journal_turn',frame,870).setDisplaySize(1680,890);book.setVisible(false);this.time.delayedCall(100,()=>state.destroy());}));this.time.delayedCall(420,()=>{this.busy=false;this.redraw();});}
 private back(){if(this.busy)return;if(this.reduced){this.scene.start('WorldMapScene',{view:'region-level-path'});return;}this.busy=true;this.children.removeAll(true);art(this,this.scale.width/2,535,'journal_cover',760);this.time.delayedCall(250,()=>this.scene.start('WorldMapScene',{view:'region-level-path'}));}
 private key(event:KeyboardEvent){if(event.key==='Escape')this.back();else if(event.key==='ArrowRight')this.change(1);else if(event.key==='ArrowLeft')this.change(-1);else if(event.key==='Enter'){this.selected=this.snapshot.retry[this.page*2];this.retry();}}
 private redraw(){if(this.busy)return;this.tweens.killAll();this.children.removeAll(true);this.draw();}
}
