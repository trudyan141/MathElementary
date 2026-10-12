import type Phaser from 'phaser';
import {art} from './gameplayArt';
import {soundService,type SceneSound} from '../services/audio';
import {prefersReducedMotion} from '../services/preferences';

/** Canonical completion bell. Ringing is feedback, never a scoring/navigation dependency. */
export function completionControl(scene:Phaser.Scene,x:number,y:number,action:()=>void,reduced:boolean,ratio=1,enabled:()=>boolean=()=>true){
 const c=scene.add.container(x,y),pivot=scene.add.container(0,-65),sprite=art(scene,0,0,'completion_button',130).setOrigin(.5,0);pivot.add(sprite);c.add(pivot);
 c.setSize(Math.max(160,sprite.displayWidth+16,64/Math.max(.05,ratio)),Math.max(150,88/Math.max(.05,ratio))).setInteractive({useHandCursor:true});
 let pointerId:number|undefined,ringing=false,sound:SceneSound|undefined,motion:Phaser.Tweens.Tween|undefined;
 let resetTimer:Phaser.Time.TimerEvent|undefined,soundTimer:Phaser.Time.TimerEvent|undefined;
 const resetPress=()=>{pointerId=undefined;c.setScale(1);};
 const finishRing=()=>{resetTimer?.remove();resetTimer=undefined;motion?.remove();motion=undefined;if(pivot.active)pivot.setAngle(0);ringing=false;};
 const pause=()=>{resetPress();sound?.pause();},resume=()=>sound?.resume();
 const cleanup=()=>{resetPress();finishRing();soundTimer?.remove();sound?.stop();sound=undefined;scene.events.off('pause',pause);scene.events.off('sleep',pause);scene.events.off('resume',resume);scene.events.off('wake',resume);scene.events.off('shutdown',cleanup);};
 scene.events.on('pause',pause);scene.events.on('sleep',pause);scene.events.on('resume',resume);scene.events.on('wake',resume);scene.events.once('shutdown',cleanup);c.once('destroy',cleanup);
 c.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(ringing||!enabled())return;pointerId=p.id;if(!reduced&&!prefersReducedMotion())c.setScale(1.06,.94);});
 c.on('pointerout',resetPress);
 c.on('pointerup',(p:Phaser.Input.Pointer)=>{
  const accept=pointerId===p.id&&!ringing&&enabled();resetPress();if(!accept)return;ringing=true;
  soundTimer?.remove();sound?.stop();sound=soundService.playDeliveryBell();soundTimer=scene.time.delayedCall(900,()=>{sound?.stop();sound=undefined;});
  if(!reduced&&!prefersReducedMotion())motion=scene.tweens.add({targets:pivot,angle:[0,18,-16,12,-8,0],duration:450,ease:'Sine.easeInOut',onComplete:finishRing});
  // Finite recovery also settles the bell if resize/reduced motion destroys its tween.
  resetTimer=scene.time.delayedCall(480,finishRing);
  action();
 });
 return c.setData('action','complete');
}
