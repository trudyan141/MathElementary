import Phaser from 'phaser';
import { needsVisualVoice } from '../ui/visualHelp';
import { soundService } from '../services/audio';
import { gameApi } from '../services/api';
import { connectivityPresentation } from '../models/connectivity';
import { prefersReducedMotion } from '../services/preferences';
import { art,framedArt,loadShared } from '../ui/gameplayArt';
/** 20B: a small persistent corner state; never consumes play input. */
export class ConnectionStatusScene extends Phaser.Scene {
 private audioFallback=false;private state='';private timer?:Phaser.Time.TimerEvent;private signal?:Phaser.Time.TimerEvent;private doneHidden=false;
 constructor(){super('ConnectionStatusScene');}
 init(){this.state='';this.doneHidden=false;}
 preload(){loadShared(this,['courier_bird','sync_state_icons','audio_off','session_key']);}
 create(){this.refresh();this.timer=this.time.addEvent({delay:500,loop:true,callback:()=>this.refresh()});this.scale.on('resize',this.redraw,this);this.events.once('shutdown',()=>{this.timer?.remove();this.signal?.remove();this.scale.off('resize',this.redraw,this);});}
 private refresh(){const p=gameApi.getProfile(),next=connectivityPresentation(gameApi.syncStatus,navigator.onLine,p.parentId==='usr_parent_demo',gameApi.getPendingCount());const audio=needsVisualVoice();if(next===this.state&&audio===this.audioFallback)return;const changed=next!==this.state;this.audioFallback=audio;const prior=this.state;this.state=next;if(changed)this.doneHidden=next==='done'&&prior==='';if(changed)this.signal?.remove();this.redraw();if(changed&&next==='done'&&!this.doneHidden)this.signal=this.time.delayedCall(1800,()=>{this.doneHidden=true;this.redraw();});}
 private openRecovery(){if(this.scene.isActive('SessionRecoveryScene')||this.scene.isActive('PauseControlsScene'))return;const owner=this.scene.manager.getScenes(true).find(s=>!['ConnectionStatusScene','SessionRecoveryScene','PauseControlsScene'].includes(s.sys.settings.key));if(!owner)return;soundService.stopVoice();owner.input.enabled=false;if(owner.input.keyboard)owner.input.keyboard.enabled=false;this.scene.pause(owner.sys.settings.key);this.scene.launch('SessionRecoveryScene',{owner:owner.sys.settings.key});}
 private redraw(){this.tweens.killAll();this.children.removeAll(true);if(this.audioFallback&&this.textures.exists('audio_off'))art(this,this.scale.width-65,this.scale.height-45,'audio_off',55);if(this.state==='done'&&this.doneHidden)return;if(this.state==='expired'){if(this.textures.exists('session_key'))framedArt(this,85,this.scale.height-55,'session_key','dusty',70);this.add.zone(100,this.scale.height-60,180,110).setInteractive({useHandCursor:true}).on('pointerup',()=>this.openRecovery());this.scene.bringToTop();return;}if(!this.textures.exists('courier_bird')||!this.textures.exists('sync_state_icons'))return;const frame=this.state==='offline'?'sleep':this.state==='done'?'fly':'awake';const bird=framedArt(this,65,this.scale.height-45,'courier_bird',frame,70);framedArt(this,155,this.scale.height-45,'sync_state_icons',this.state==='sync'?'sync':this.state==='done'?'done':'local',55);if(this.state==='offline'&&!prefersReducedMotion())this.tweens.add({targets:bird,y:bird.y-3,duration:1400,yoyo:true,repeat:-1});this.scene.bringToTop();}
}
