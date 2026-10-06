import Phaser from 'phaser';

// Centerline authored against forest_stream's real content frame (0,215,2172,339).
// Coordinates belong to that asset, not the screen: scale and translate together.
const CHANNEL=[{x:0,y:340},{x:240,y:337},{x:480,y:409},{x:780,y:373},{x:1050,y:410},{x:1280,y:447},{x:1550,y:389},{x:1840,y:342},{x:2172,y:379}];
export function riverPoint(x:number,height=320,centerY=640){
 const scale=height/339,nativeX=Phaser.Math.Clamp(x/scale+1086,0,2172);
 let i=0;while(i<CHANNEL.length-2&&nativeX>CHANNEL[i+1].x)i++;
 const t=(nativeX-CHANNEL[i].x)/(CHANNEL[i+1].x-CHANNEL[i].x),smooth=t*t*(3-2*t);
 return {x,y:centerY+(Phaser.Math.Linear(CHANNEL[i].y,CHANNEL[i+1].y,smooth)-384.5)*scale};
}
type Floating=Phaser.GameObjects.Container|Phaser.GameObjects.Image;
/** Follow this river's bends, finite and cancellable; never travel diagonally across its banks. */
export function driftAlongRiver(scene:Phaser.Scene,target:Floating,fromX:number,toX:number,reduced:boolean,done:()=>void,options:{duration?:number;originX?:number;originY?:number;alpha?:number}={}){
 const duration=options.duration??1500,originX=options.originX??0,originY=options.originY??0,start=target.alpha,progress={value:0};let ended=false;
 let deadline:Phaser.Time.TimerEvent|undefined,tween:Phaser.Tweens.Tween|undefined;
 const cleanup=()=>{deadline?.remove();scene.events.off('shutdown',cancel);target.off('destroy',cancel);};
 const pose=(t:number)=>{const x=Phaser.Math.Linear(fromX,toX,t),p=riverPoint(x),ahead=riverPoint(Math.min(toX,x+10));target.setPosition(p.x-originX,p.y-originY).setAngle(Phaser.Math.RadToDeg(Math.atan2(ahead.y-p.y,Math.max(1,ahead.x-p.x)))*.65);if(options.alpha!==undefined)target.setAlpha(Phaser.Math.Linear(start,options.alpha,Phaser.Math.Clamp((t-.75)/.25,0,1)));};
 const finish=()=>{if(ended)return;ended=true;cleanup();tween?.remove();if(target.active&&scene.sys.isActive()){pose(1);done();}};
 const cancel=()=>{if(ended)return;ended=true;cleanup();tween?.remove();};
 if(reduced){finish();return {cancel};}
 target.once('destroy',cancel);scene.events.once('shutdown',cancel);pose(0);
 tween=scene.tweens.add({targets:progress,value:1,duration,ease:'Sine.easeInOut',onUpdate:()=>{if(!ended&&target.active)pose(progress.value);},onComplete:finish,onStop:cancel});
 deadline=scene.time.delayedCall(duration+350,finish);
 return {cancel};
}
