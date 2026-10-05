import type Phaser from 'phaser';

/** One finite flight; destruction/resize cancels rather than submitting a stale answer. */
export function flyToTarget(scene:Phaser.Scene, token:Phaser.GameObjects.Container, target:Phaser.GameObjects.Container,
  reduced:boolean, done:()=>void, cancelled:()=>void=()=>{}, landing?:{x:number;y:number;arc?:boolean}) {
  let ended=false;
  const matrix=target.getWorldTransformMatrix();
  const destination=landing??{x:matrix.tx,y:matrix.ty};
  const point=token.parentContainer?token.parentContainer.getWorldTransformMatrix().applyInverse(destination.x,destination.y):destination;
  const cleanup=()=>{timer?.remove();token.off('destroy',cancel);scene.events.off('shutdown',cancel);};
  const finish=()=>{if(ended)return;ended=true;cleanup();if(token.active&&target.active&&scene.sys.isActive()){token.setPosition(point.x,point.y);done();}else cancelled();};
  const cancel=()=>{if(ended)return;ended=true;cleanup();cancelled();};
  let timer:Phaser.Time.TimerEvent|undefined;
  if(reduced){token.setPosition(point.x,point.y);finish();return;}
  token.once('destroy',cancel);scene.events.once('shutdown',cancel);
  scene.tweens.killTweensOf(token);
  if(landing?.arc){
    const midpoint=(token.x+point.x)/2,apex=Math.min(token.y,point.y)-110;
    token.setScale(1);
    scene.tweens.add({targets:token,x:midpoint,y:apex,duration:240,ease:'Sine.easeOut',onComplete:()=>{if(ended)return;scene.tweens.add({targets:token,x:point.x,y:point.y,duration:240,ease:'Sine.easeIn',onComplete:finish,onStop:cancel});},onStop:cancel});
  }else scene.tweens.add({targets:token,x:point.x,y:point.y,scaleX:1,scaleY:1,duration:260,ease:'Sine.easeInOut',onComplete:finish,onStop:cancel});
  if(!ended)timer=scene.time.delayedCall(900,finish);
}
