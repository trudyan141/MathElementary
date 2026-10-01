import { retryMissingArt } from '../ui/artFallback';
import Phaser from 'phaser';
import { gameApi } from '../services/api';
import { getFamilySession,beginGoogleSignIn } from '../services/auth';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { art,framedArt,gameButton,loadShared } from '../ui/gameplayArt';
const KEYS=['parchment_modal','session_key','nene_quiet_help','cta_play_plate','close_button'];
export class SessionRecoveryScene extends Phaser.Scene {
 private generation=0;private owner='';private busy=false;private leaving=false;private message='Hành trình của con đang được giữ trên máy.\nCha mẹ đăng nhập lại để lưu lên tài khoản nhé.';private controller?:AbortController;private keyArt?:Phaser.GameObjects.Image;
 constructor(){super('SessionRecoveryScene');}
 init(data:{owner?:string}={}){this.generation++;this.owner=data.owner||'';this.busy=false;this.leaving=false;this.message='Hành trình của con đang được giữ trên máy.\nCha mẹ đăng nhập lại để lưu lên tài khoản nhé.';}
 preload(){loadShared(this,KEYS);}
 create(){if(retryMissingArt(this,KEYS,{owner:this.owner},()=>this.close()))return;this.controller=new AbortController();this.draw();this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown-ESC',this.close,this);this.events.once('shutdown',()=>{this.controller?.abort();this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown-ESC',this.close,this);soundService.stopVoice();});}
 private draw(){const {width,height}=this.scale,cx=width/2;this.add.rectangle(cx,height/2,width,height,0x2B1810,.55).setInteractive();art(this,cx,540,'parchment_modal',970).setDisplaySize(1400,980);this.add.text(cx,255,'CHÌA KHÓA GIA ĐÌNH',{fontFamily:'Nunito',fontSize:'42px',fontStyle:'bold',color:'#5C3D2E'}).setOrigin(.5);this.keyArt=framedArt(this,cx-255,505,'session_key','dusty',270);art(this,cx+270,610,'nene_quiet_help',320).setOrigin(.5,1);this.add.text(cx,700,this.message,{fontFamily:'Nunito',fontSize:'29px',color:'#5C3D2E',align:'center',wordWrap:{width:1050}}).setOrigin(.5);gameButton(this,cx-280,900,this.busy?'ĐANG KẾT NỐI…':'CHA MẸ ĐĂNG NHẬP',()=>void this.recover(),true,480);gameButton(this,cx+300,900,'BÉ CHƠI TIẾP',()=>this.close(),true,450);}
 private async recover(){if(this.busy||this.leaving)return;const generation=this.generation;this.busy=true;this.message='Đang mở chìa khóa gia đình…';this.redraw();try{const session=await getFamilySession(this.controller?.signal);if(generation!==this.generation||this.leaving)return;if(session&&session.user.id===gameApi.getProfile().parentId){if(!this.sys.isActive())return;this.registry.set('familySession',session);gameApi.resumeAuthenticatedParent(session.user.id);if(prefersReducedMotion()){this.close();return;}this.keyArt?.destroy();this.keyArt=framedArt(this,this.scale.width/2-255,505,'session_key','wipe',270);this.time.delayedCall(200,()=>{this.keyArt?.destroy();this.keyArt=framedArt(this,this.scale.width/2-255,505,'session_key','clean',270);});this.time.delayedCall(550,()=>this.close());return;}await beginGoogleSignIn(this.controller?.signal);}catch{if(generation!==this.generation||this.leaving)return;this.message='Chưa kết nối được. Bé cứ chơi tiếp nhé.\nCha mẹ có thể thử lại sau.';this.busy=false;if(this.sys.isActive())this.redraw();}}
 private redraw(){this.children.removeAll(true);this.draw();}
 private close(){if(this.leaving)return;this.leaving=true;this.controller?.abort();if(this.owner&&this.scene.isPaused(this.owner)){const owner=this.scene.get(this.owner);owner.input.enabled=true;if(owner.input.keyboard)owner.input.keyboard.enabled=true;this.scene.resume(this.owner);}this.scene.stop();}
}
