import type Phaser from 'phaser';

/** Finite feedback completes before navigation; idle loops never join this gate. */
export class FeedbackSequence {
  private pending=0;
  private minimumElapsed=false;
  private ended=false;
  private epoch=0;
  private hold?:Phaser.Time.TimerEvent;
  private timers:Phaser.Time.TimerEvent[]=[];
  constructor(private scene:Phaser.Scene,private next:()=>void,private reduced:boolean) {
    this.timers.push(scene.time.delayedCall(reduced?600:900,()=>{this.minimumElapsed=true;this.check();}));
    scene.events.once('shutdown',()=>this.cancel());
  }
  tween(config:Phaser.Types.Tweens.TweenBuilderConfig) {
    this.hold?.remove();this.hold=undefined;this.pending++;
    const epoch=this.epoch,complete=config.onComplete,stop=config.onStop;let released=false;
    const release=()=>{if(released)return;released=true;this.pending--;this.check();};
    return this.scene.tweens.add({...config,onComplete:(...args)=>{
      if(this.ended||epoch!==this.epoch)return;
      try{complete?.(...args);}finally{release();}
    },onStop:(...args)=>{
      if(this.ended||epoch!==this.epoch)return;
      try{stop?.(...args);}finally{release();}
    }});
  }
  delay(ms:number,callback:()=>void) {
    this.hold?.remove();this.hold=undefined;this.pending++;const epoch=this.epoch;
    const timer=this.scene.time.delayedCall(ms,()=>{
      if(this.ended||epoch!==this.epoch)return;
      try{callback();}finally{this.pending--;this.check();}
    });this.timers.push(timer);return timer;
  }
  skipMotion(){this.reduced=true;this.epoch++;this.pending=0;this.hold?.remove();this.hold=undefined;this.check();}
  cancel(){this.ended=true;this.epoch++;this.hold?.remove();this.timers.forEach(timer=>timer.remove());}
  private check(){
    if(this.ended||!this.minimumElapsed||this.pending||this.hold)return;
    this.hold=this.scene.time.delayedCall(this.reduced?200:500,()=>{
      if(this.ended||this.pending)return;this.ended=true;this.next();
    });
  }
}
