import type Phaser from 'phaser';

/** One finite flight; destruction/resize cancels rather than submitting a stale answer. */
export function flyToTarget(scene:Phaser.Scene, token:Phaser.GameObjects.Container, target:Phaser.GameObjects.Container,
  reduced:boolean, done:()=>void, cancelled:()=>void=()=>{}) {
  let ended=false;
  const matrix=target.getWorldTransformMatrix();
  const point=token.parentContainer?token.parentContainer.getWorldTransformMatrix().applyInverse(matrix.tx,matrix.ty):{x:matrix.tx,y:matrix.ty};
  const cleanup=()=>{timer?.remove();token.off('destroy',cancel);scene.events.off('shutdown',cancel);};
  const finish=()=>{if(ended)return;ended=true;cleanup();if(token.active&&target.active&&scene.sys.isActive()){token.setPosition(point.x,point.y);done();}else cancelled();};
  const cancel=()=>{if(ended)return;ended=true;cleanup();cancelled();};
  let timer:Phaser.Time.TimerEvent|undefined;
  if(reduced){token.setPosition(point.x,point.y);finish();return;}
  token.once('destroy',cancel);scene.events.once('shutdown',cancel);
  scene.tweens.killTweensOf(token);
  scene.tweens.add({targets:token,x:point.x,y:point.y,scaleX:1,scaleY:1,duration:260,ease:'Sine.easeInOut',onComplete:finish,onStop:cancel});
  if(!ended)timer=scene.time.delayedCall(900,finish);
}
