import { mobileDisplayHelpButton } from '../ui/mobileDisplayHelp';
import { leavePinned } from '../services/pinnedRuntime';
import { retryMissingArt } from '../ui/artFallback';
import Phaser from 'phaser';
import { soundService } from '../services/audio';
import {gamePreference,setGamePreference,prefersReducedMotion} from '../services/preferences';
import { art,framedArt,loadShared } from '../ui/gameplayArt';
const KEYS=['cta_play_plate','parchment_modal','pause_leaf_button','volume_slider_track','icon_acorn','audio_speaker','motion_leaf','settings_toggle_track','settings_toggle_knob'];
type Pausable=Phaser.Scene&{applyReducedMotion?:()=>void};
export class PauseControlsScene extends Phaser.Scene {
 private owner='';private confirming=false;private closing=false;private drag?:{id:number;channel:'music'|'effects'|'voice';x:number;knob:Phaser.GameObjects.Image};
 constructor(){super('PauseControlsScene');}
 init(data:{owner?:string}={}){this.owner=data.owner||'';this.confirming=false;this.closing=false;this.drag=undefined;}
 preload(){loadShared(this,KEYS);}
 create(){if(!this.owner||!this.scene.isPaused(this.owner)){this.scene.stop();return;}if(retryMissingArt(this,KEYS,{owner:this.owner},()=>this.resume()))return;this.draw();this.input.on('pointermove',this.move,this);this.input.on('pointerup',this.release,this);this.input.on('gameout',this.cancel,this);this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown-ESC',this.resume,this);this.events.once('shutdown',()=>{this.input.off('pointermove',this.move,this);this.input.off('pointerup',this.release,this);this.input.off('gameout',this.cancel,this);this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown-ESC',this.resume,this);this.cancel();});}
 private draw(){const {width,height}=this.scale,cx=width/2;this.add.rectangle(cx,height/2,width,height,0x2B1810,.55).setInteractive();art(this,cx,540,'parchment_modal',980).setDisplaySize(1400,1000);this.label(cx,210,this.confirming?'Về bản đồ nhé?':'NGHỈ MỘT CHÚT',43);
  if(!this.confirming)mobileDisplayHelpButton(this,cx,100,460);
  if(this.confirming){this.label(cx,430,'Các câu đã làm được giữ lại.\nCon có thể quay lại trạm để chơi tiếp.',32);this.button(cx-290,735,'Ở LẠI',()=>{this.confirming=false;this.redraw();});this.button(cx+290,735,'VỀ BẢN ĐỒ',()=>this.leave());return;}
  (['music','effects','voice'] as const).forEach((channel,index)=>{const y=335+index*100;art(this,cx-490,y,'audio_speaker',85);this.label(cx-240,y,['Nhạc nền','Hiệu ứng','Giọng đọc'][index],31);art(this,cx+245,y,'volume_slider_track',85).setDisplaySize(560,85);const x=cx-25,knob=art(this,x+soundService.settings[channel]*540,y,'icon_acorn',85),hit=this.add.zone(cx+245,y,610,125).setInteractive({useHandCursor:true});hit.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(this.drag)return;this.drag={id:p.id,channel,x,knob};this.move(p);});});
  art(this,cx-490,650,'motion_leaf',85);this.label(cx-180,650,'Giảm chuyển động',31);const on=prefersReducedMotion(),toggle=this.add.container(cx+395,650);toggle.add(framedArt(this,0,0,'settings_toggle_track',on?'on':'off',105).setDisplaySize(210,105));toggle.add(art(this,on?50:-50,0,'settings_toggle_knob',82));toggle.setSize(230,125).setInteractive({useHandCursor:true}).on('pointerup',()=>{soundService.setReducedMotion(!soundService.settings.reducedMotion);const owner=this.scene.get(this.owner) as Pausable;try{owner.applyReducedMotion?.();}catch(error){console.error('Could not update motion preference',error);}this.redraw();});
  this.preferenceToggle(cx,755,'Gợi ý tự động','autoHints');this.preferenceToggle(cx,855,'Hiện yêu cầu màn chơi','showLevelRequirements');
  this.button(cx-290,975,'TIẾP TỤC',()=>this.resume());this.button(cx+290,975,'VỀ BẢN ĐỒ',()=>{this.confirming=true;this.redraw();});
 }
 private preferenceToggle(cx:number,y:number,label:string,key:'autoHints'|'showLevelRequirements'){
  this.label(cx-180,y,label,30);const on=gamePreference(key),toggle=this.add.container(cx+395,y);
  toggle.add(framedArt(this,0,0,'settings_toggle_track',on?'on':'off',90).setDisplaySize(210,90));toggle.add(art(this,on?50:-50,0,'settings_toggle_knob',78));toggle.setSize(230,100).setInteractive({useHandCursor:true}).on('pointerup',()=>{setGamePreference(key,!gamePreference(key));this.redraw();});
 }
 private label(x:number,y:number,text:string,size:number){this.add.text(x,y,text,{fontFamily:'Nunito',fontSize:size+'px',fontStyle:'bold',color:'#5C3D2E',align:'center'}).setOrigin(.5);}
 private button(x:number,y:number,label:string,action:()=>void){const c=this.add.container(x,y);c.add(art(this,0,0,'pause_leaf_button',125).setDisplaySize(480,125));c.add(this.add.text(0,0,label,{fontFamily:'Nunito',fontSize:'32px',fontStyle:'bold',color:'#5C3D2E'}).setOrigin(.5));c.setSize(490,140).setInteractive({useHandCursor:true}).on('pointerup',action);}
 private move(p:Phaser.Input.Pointer){const d=this.drag;if(!d||d.id!==p.id)return;const value=Math.max(0,Math.min(1,(p.x-d.x)/540));d.knob.x=d.x+value*540;soundService.setVolume(d.channel,value);}
 private release(p:Phaser.Input.Pointer){if(this.drag?.id!==p.id)return;const channel=this.drag.channel;this.move(p);this.drag=undefined;if(channel==='effects')soundService.playPop();else if(channel==='voice')soundService.speakPrompt('Mình cùng chơi nhé.');}
 private cancel(){this.drag=undefined;}
 private redraw(){this.cancel();this.children.removeAll(true);this.draw();}
 private resume(){
  if(this.closing)return;this.closing=true;
  const owner=this.scene.get(this.owner) as Pausable|undefined;
  try{owner?.applyReducedMotion?.();}catch(error){console.error('Could not update motion preference',error);}
  finally{if(owner){owner.input.enabled=true;if(owner.input.keyboard)owner.input.keyboard.enabled=true;this.scene.resume(this.owner);}this.scene.stop();}
 }
 private leave(){if(this.closing)return;this.closing=true;const owner=this.scene.get(this.owner);this.scene.stop(this.owner);owner.input.enabled=true;if(owner.input.keyboard)owner.input.keyboard.enabled=true;if(leavePinned(this))return;this.scene.start('WorldMapScene',{view:'region-level-path'});}
}
