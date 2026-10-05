import type Phaser from 'phaser';
import {propOverlap} from './dropGeometry';
import {flyToTarget} from './flyToTarget';
const activePointers=new WeakMap<object,object>();
/** A single destination: tap flies, or drag until the useful token edge meets the prop. */
export function placeGesture(scene:Phaser.Scene,token:Phaser.GameObjects.Container,target:Phaser.GameObjects.Container,place:()=>boolean,reduced:boolean,dropArea?:{width:number;height:number;onDrag?:(p:Phaser.Input.Pointer)=>void;landing?:()=>{x:number;y:number;arc?:boolean}}){
 const home={x:token.x,y:token.y};let drag:{id:number;x:number;y:number;dx:number;dy:number;moved:boolean}|undefined,flying=false;
 const width=dropArea?.width||240,height=dropArea?.height||210;
 const inside=()=>propOverlap(token,target,width,height,120,140);
 const restore=()=>{if(!token.active)return;scene.tweens.killTweensOf(token);token.setScale(1);if(reduced)token.setPosition(home.x,home.y);else scene.tweens.add({targets:token,x:home.x,y:home.y,duration:220,ease:'Back.easeOut'});};
 const unlock=()=>{flying=false;if(activePointers.get(target)===token)activePointers.delete(target);};
 const commit=()=>{
  if(flying||!token.active||!token.visible||activePointers.has(target)&&activePointers.get(target)!==token)return;
  flying=true;activePointers.set(target,token);
  flyToTarget(scene,token,target,reduced,()=>{
   unlock();if(place()){if(token.active)token.disableInteractive().setVisible(false);if(!reduced&&target.active)scene.tweens.add({targets:target,scaleX:1.05,scaleY:.95,duration:120,yoyo:true});}else restore();
  },unlock,dropArea?.landing?.());
 };
 token.setSize(190,190).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>{if(drag||flying||activePointers.has(target)||!token.visible)return;activePointers.set(target,token);scene.tweens.killTweensOf(token);drag={id:p.id,x:p.x,y:p.y,dx:token.x-p.x,dy:token.y-p.y,moved:false};if(!reduced)token.setScale(1.05);});
 const move=(p:Phaser.Input.Pointer)=>{if(!drag||drag.id!==p.id)return;if(Math.hypot(p.x-drag.x,p.y-drag.y)*scene.scale.displaySize.width/scene.scale.width>8)drag.moved=true;if(drag.moved){token.setPosition(p.x+drag.dx,p.y+drag.dy);target.setAlpha(inside()?.8:1);dropArea?.onDrag?.(p);}};
 const up=(p:Phaser.Input.Pointer)=>{if(!drag||drag.id!==p.id)return;const moved=drag.moved;drag=undefined;unlock();target.setAlpha(1);if(!moved||inside())commit();else restore();};
 const cancel=()=>{drag=undefined;unlock();if(target.active)target.setAlpha(1);restore();};
 target.setSize(width,height);
 scene.input.on('pointermove',move);scene.input.on('pointerup',up);scene.input.on('gameout',cancel);
 const clean=()=>{scene.events.off('shutdown',clean);scene.events.off('pause',cancel);unlock();scene.input.off('pointermove',move);scene.input.off('pointerup',up);scene.input.off('gameout',cancel);};
 scene.events.once('shutdown',clean);token.on('destroy',clean);scene.events.on('pause',cancel);
 return {cancel,commit};
}
