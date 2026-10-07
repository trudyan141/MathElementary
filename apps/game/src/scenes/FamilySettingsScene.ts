import { hasAnyEarlyIslandAccess } from '../../../../packages/shared-types/src/island-easter-egg';
import { mobileDisplayHelpButton } from '../ui/mobileDisplayHelp';
import { retryMissingArt } from '../ui/artFallback';
import Phaser from 'phaser';
import { gameApi } from '../services/api';
import { getFamilySession, signOutFamily } from '../services/auth';
import { GUEST_PARENT_ID } from '../../../../packages/shared-types/src/profiles';
import { soundService } from '../services/audio';
import { gamePreference,setGamePreference,prefersReducedMotion } from '../services/preferences';
import { art,framedArt,gameButton,loadShared,HERO_IDS } from '../ui/gameplayArt';
const KEYS=['closet_attic','parchment_modal','family_shield','settings_toggle_track','settings_toggle_knob','audio_speaker','motion_leaf','close_button','cta_play_plate'];
/** 08: account controls require a fresh, matching parent session. */
export class FamilySettingsScene extends Phaser.Scene {
 private hasSession=false;private generation=0;private verified=false;private busy=false;private message='Đang kiểm tra tài khoản gia đình…';private controller?:AbortController;private heroId='';private origin='WorldMapScene';private returnView:'world-overview'|'region-level-path'='world-overview';private regionId='number_forest';private showUnlockedIsland=false;
 constructor(){super('FamilySettingsScene');}
 init(data:{returnScene?:string;returnView?:'world-overview'|'region-level-path';regionId?:string}={}){this.generation++;this.origin=data.returnScene==='HomeLandingScene'?'HomeLandingScene':'WorldMapScene';this.returnView=data.returnView||'world-overview';this.regionId=data.regionId||'number_forest';this.showUnlockedIsland=false;this.hasSession=false;this.verified=false;this.busy=false;this.message='Đang kiểm tra tài khoản gia đình…';this.heroId=gameApi.getChosenAvatarId();}
 preload(){loadShared(this,[...KEYS,...(HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])?[this.heroId+'_encourage']:[])]);}
 create(){if(retryMissingArt(this,KEYS,{returnScene:this.origin},()=>this.back()))return;this.draw();this.controller=new AbortController();void this.verify();this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown-ESC',this.back,this);this.events.once('shutdown',()=>{this.generation++;this.controller?.abort();this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown-ESC',this.back,this);soundService.stopVoice();});}
 private async verify(){const generation=this.generation;try{const session=await getFamilySession(this.controller?.signal);if(generation!==this.generation||this.busy)return;this.hasSession=!!session;this.verified=!!session&&session.user.id===gameApi.getProfile().parentId;if(this.verified){await gameApi.refreshIslandAccess();if(generation!==this.generation||this.busy)return;}this.message=this.verified?'Đăng xuất để dùng Google khác.':'Cha mẹ đăng nhập để quản lý hồ sơ nhé.';}catch{if(generation!==this.generation||this.busy)return;this.verified=false;this.message='Chưa kết nối được tài khoản. Bé vẫn chơi được nhé.';}if(this.sys.isActive())this.redraw();}
 private draw(){const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'closet_attic');bg.setScale(Math.max(width/bg.width,height/bg.height));art(this,cx,540,'parchment_modal',960).setDisplaySize(1400,980);
  this.label(cx,210,'CÀI ĐẶT',44);
  mobileDisplayHelpButton(this,cx-385,964,420);
  art(this,cx-385,295,'family_shield',95);
  this.label(cx-385,380,gameApi.getProfile().nickname,36);
  if(this.textures.exists(this.heroId+'_encourage'))art(this,cx-385,735,this.heroId+'_encourage',310).setOrigin(.5,1);
  this.label(cx-385,770,'Cha mẹ quyết định quyền mở sớm.\nTắt sẽ khóa lại đảo mở bằng bấm.',22).setWordWrapWidth(420);
  const rowY=[280,390,500,610,720];
  this.label(cx+60,rowY[0],'Vượt cấp',34);this.toggle(cx+440,rowY[0],hasAnyEarlyIslandAccess(gameApi.getProfile()),()=>void this.fastTrack(),this.verified&&!this.busy);
  this.label(cx+70,rowY[1],'Âm thanh',34);art(this,cx-180,rowY[1],'audio_speaker',75);this.toggle(cx+440,rowY[1],soundService.settings.voice>0,()=>{const on=soundService.settings.voice>0;(['music','effects','voice'] as const).forEach(c=>soundService.setVolume(c,on?0:c==='music'?.35:.7));this.redraw();},true);
  this.label(cx+65,rowY[2],'Giảm chuyển động',31);art(this,cx-180,rowY[2],'motion_leaf',75);this.toggle(cx+440,rowY[2],prefersReducedMotion(),()=>{soundService.setReducedMotion(!soundService.settings.reducedMotion);this.redraw();},true);
  this.label(cx+70,rowY[3],'Gợi ý tự động',31);this.toggle(cx+440,rowY[3],gamePreference('autoHints'),()=>{setGamePreference('autoHints',!gamePreference('autoHints'));this.redraw();},true);
  this.label(cx+70,rowY[4],'Hiện yêu cầu màn chơi',29);this.toggle(cx+440,rowY[4],gamePreference('showLevelRequirements'),()=>{setGamePreference('showLevelRequirements',!gamePreference('showLevelRequirements'));this.redraw();},true);
  this.label(cx+120,815,this.message,23).setWordWrapWidth(760);
  const signedIn=this.hasSession||gameApi.getProfileOwner()!==GUEST_PARENT_ID;
  if(signedIn){
   const logout=gameButton(this,cx+120,910,this.busy?'ĐANG XỬ LÝ…':'ĐĂNG XUẤT',()=>void this.logout(),prefersReducedMotion(),440);
   if(this.busy)logout.disableInteractive().setAlpha(.6);
   if(this.verified){const manage=gameButton(this,cx-385,855,'Quản lý bạn chơi',()=>this.scene.start('CharacterSelectScene'),prefersReducedMotion(),370);if(this.busy)manage.disableInteractive().setAlpha(.6);}
  }else {const login=gameButton(this,cx+120,910,'CHA MẸ ĐĂNG NHẬP',()=>this.scene.start('FamilyAuthScene'),true,440);if(this.busy)login.disableInteractive();}
  const safeX=Math.round(Math.max(90,Math.min(220,(width-1920)*.15+90)));
  const close=this.add.container(safeX,110);
  close.add(art(this,0,0,'close_button',76));
  close.setSize(80,80).setInteractive({useHandCursor:true}).on('pointerup',()=>this.back());
 }
 private label(x:number,y:number,text:string,size:number){return this.add.text(x,y,text,{fontFamily:'Nunito',fontSize:size+'px',color:'#5C3D2E',align:'center',wordWrap:{width:850}}).setOrigin(.5);}
 private toggle(x:number,y:number,on:boolean,action:()=>void,enabled:boolean){const control=this.add.container(x,y);control.add(framedArt(this,0,0,'settings_toggle_track',on?'on':'off',80).setDisplaySize(180,80));control.add(art(this,on?42:-42,0,'settings_toggle_knob',66));control.setSize(190,90).setAlpha(enabled?1:.45);if(enabled)control.setInteractive({useHandCursor:true}).on('pointerup',action);return control;}
 private async fastTrack(){if(!this.verified||this.busy)return;const wasEnabled=hasAnyEarlyIslandAccess(gameApi.getProfile()),generation=this.generation;this.busy=true;this.message='Đang lưu…';this.redraw();try{const session=await getFamilySession(this.controller?.signal);if(generation!==this.generation)return;if(!session||session.user.id!==gameApi.getProfile().parentId){this.verified=false;this.message='Cha mẹ đăng nhập lại nhé.';return;}const saved=await gameApi.saveFamilyProfile({isFastTrackEnabled:!wasEnabled});if(generation!==this.generation)return;this.message=saved?'Đã lưu cài đặt gia đình.':'Chưa lưu được. Cài đặt cũ vẫn được giữ.';if(saved){soundService.playPop();if(!wasEnabled){this.showUnlockedIsland=true;const childId=gameApi.getProfile().childId,key='math_kids_addition_reveal_pending_'+childId;this.registry.set('addition-island-reveal-pending:'+childId,true);try{localStorage.setItem(key,'true');}catch{/* Registry keeps the reveal pending for this app session. */}}}}catch{if(generation!==this.generation)return;this.verified=false;this.message='Chưa kết nối được. Cha mẹ thử lại nhé.';}finally{if(generation!==this.generation)return;this.busy=false;if(this.sys.isActive())this.redraw();}}
 private async logout(){
  if(this.busy)return;
  const generation=this.generation;
  this.busy=true;this.message='Đang đăng xuất. Tiến độ vẫn được giữ.';this.redraw();
  try{
   await signOutFamily(this.controller?.signal);
   if(generation!==this.generation||this.controller?.signal.aborted)return;
   gameApi.enterGuest();
   this.registry.set('familySession',null);this.registry.set('familyProfile',null);
   this.verified=false;this.hasSession=false;
   this.scene.start('FamilyAuthScene');
  }catch(error){
   if(generation!==this.generation||this.controller?.signal.aborted)return;
   this.message=error instanceof Error?error.message:'Chưa đăng xuất được. Cha mẹ thử lại nhé.';
  }finally{
   if(generation===this.generation){this.busy=false;if(this.sys.isActive())this.redraw();}
  }
 }
 private redraw(){this.children.removeAll(true);this.draw();}
 private back(){if(this.busy)return;this.scene.start(this.origin,this.origin==='WorldMapScene'?{view:this.showUnlockedIsland?'world-overview':this.returnView,regionId:this.regionId}:{});}
}
