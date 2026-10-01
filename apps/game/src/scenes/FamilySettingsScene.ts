import { retryMissingArt } from '../ui/artFallback';
import Phaser from 'phaser';
import { gameApi } from '../services/api';
import { getFamilySession } from '../services/auth';
import { soundService } from '../services/audio';
import { gamePreference,setGamePreference,prefersReducedMotion } from '../services/preferences';
import { art,framedArt,gameButton,loadShared,HERO_IDS } from '../ui/gameplayArt';
const KEYS=['closet_attic','parchment_modal','family_shield','settings_toggle_track','settings_toggle_knob','audio_speaker','motion_leaf','close_button','cta_play_plate'];
/** 08: account controls require a fresh, matching parent session. */
export class FamilySettingsScene extends Phaser.Scene {
 private generation=0;private verified=false;private busy=false;private message='Đang kiểm tra tài khoản gia đình…';private controller?:AbortController;private heroId='';private origin='WorldMapScene';
 constructor(){super('FamilySettingsScene');}
 init(data:{returnScene?:string}={}){this.generation++;this.origin=data.returnScene==='HomeLandingScene'?'HomeLandingScene':'WorldMapScene';this.verified=false;this.busy=false;this.message='Đang kiểm tra tài khoản gia đình…';this.heroId=gameApi.getChosenAvatarId();}
 preload(){loadShared(this,[...KEYS,...(HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])?[this.heroId+'_encourage']:[])]);}
 create(){if(retryMissingArt(this,KEYS,{returnScene:this.origin},()=>this.back()))return;this.draw();this.controller=new AbortController();void this.verify();this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown-ESC',this.back,this);this.events.once('shutdown',()=>{this.generation++;this.controller?.abort();this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown-ESC',this.back,this);soundService.stopVoice();});}
 private async verify(){const generation=this.generation;try{const session=await getFamilySession(this.controller?.signal);if(generation!==this.generation)return;this.verified=!!session&&session.user.id===gameApi.getProfile().parentId;this.message=this.verified?'Cài đặt được lưu vào tài khoản gia đình.':'Cha mẹ đăng nhập để quản lý hồ sơ nhé.';}catch{if(generation!==this.generation)return;this.verified=false;this.message='Chưa kết nối được tài khoản. Bé vẫn chơi được nhé.';}if(this.sys.isActive())this.redraw();}
 private draw(){const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'closet_attic');bg.setScale(Math.max(width/bg.width,height/bg.height));art(this,cx,540,'parchment_modal',960).setDisplaySize(1400,980);art(this,cx-435,270,'family_shield',110);
  this.label(cx,220,'CÀI ĐẶT',44);this.label(cx,305,gameApi.getProfile().nickname,38);
  if(this.textures.exists(this.heroId+'_encourage'))art(this,cx-385,835,this.heroId+'_encourage',330).setOrigin(.5,1);
  this.label(cx+60,385,'Vượt cấp',35);this.toggle(cx+440,385,gameApi.getProfile().isFastTrackEnabled,()=>void this.fastTrack(),this.verified&&!this.busy);
  this.label(cx+70,490,'Âm thanh',35);art(this,cx-180,490,'audio_speaker',85);this.toggle(cx+440,490,soundService.settings.voice>0,()=>{const on=soundService.settings.voice>0;(['music','effects','voice'] as const).forEach(c=>soundService.setVolume(c,on?0:c==='music'?.35:.7));this.redraw();},true);
  this.label(cx+65,595,'Giảm chuyển động',32);art(this,cx-180,595,'motion_leaf',85);this.toggle(cx+440,595,prefersReducedMotion(),()=>{soundService.setReducedMotion(!soundService.settings.reducedMotion);this.redraw();},true);
  this.label(cx+90,885,this.message,24);if(!this.verified)gameButton(this,cx+85,975,'CHA MẸ ĐĂNG NHẬP',()=>this.scene.start('FamilyAuthScene'),true,470);else gameButton(this,cx+85,975,'Quản lý bạn chơi',()=>this.scene.start('CharacterSelectScene'),prefersReducedMotion(),430);
  this.label(cx-375,935,'Hành trình thuộc về gia đình.\nChỉ cha mẹ đổi quyền vượt cấp.',26).setWordWrapWidth(460);
  this.label(cx+70,700,'Gợi ý tự động',32);this.toggle(cx+440,700,gamePreference('autoHints'),()=>{setGamePreference('autoHints',!gamePreference('autoHints'));this.redraw();},true);
  this.label(cx+70,805,'Hiện yêu cầu màn chơi',30);this.toggle(cx+440,805,gamePreference('showLevelRequirements'),()=>{setGamePreference('showLevelRequirements',!gamePreference('showLevelRequirements'));this.redraw();},true);gameButton(this,110,110,'Đóng',()=>this.back(),true,170);
 }
 private label(x:number,y:number,text:string,size:number){return this.add.text(x,y,text,{fontFamily:'Nunito',fontSize:size+'px',color:'#5C3D2E',align:'center',wordWrap:{width:850}}).setOrigin(.5);}
 private toggle(x:number,y:number,on:boolean,action:()=>void,enabled:boolean){const control=this.add.container(x,y);control.add(framedArt(this,0,0,'settings_toggle_track',on?'on':'off',105).setDisplaySize(210,105));control.add(art(this,on?50:-50,0,'settings_toggle_knob',82));control.setSize(230,125).setAlpha(enabled?1:.45);if(enabled)control.setInteractive({useHandCursor:true}).on('pointerup',action);return control;}
 private async fastTrack(){if(!this.verified||this.busy)return;const generation=this.generation;this.busy=true;this.message='Đang lưu…';this.redraw();try{const session=await getFamilySession(this.controller?.signal);if(generation!==this.generation)return;if(!session||session.user.id!==gameApi.getProfile().parentId){this.verified=false;this.message='Cha mẹ đăng nhập lại nhé.';return;}const saved=await gameApi.saveFamilyProfile({isFastTrackEnabled:!gameApi.getProfile().isFastTrackEnabled});if(generation!==this.generation)return;this.message=saved?'Đã lưu cài đặt gia đình.':'Chưa lưu được. Cài đặt cũ vẫn được giữ.';if(saved)soundService.playPop();}catch{if(generation!==this.generation)return;this.verified=false;this.message='Chưa kết nối được. Cha mẹ thử lại nhé.';}finally{if(generation!==this.generation)return;this.busy=false;if(this.sys.isActive())this.redraw();}}
 private redraw(){this.children.removeAll(true);this.draw();}
 private back(){this.scene.start(this.origin,this.origin==='WorldMapScene'?{view:'region-level-path'}:{});}
}
