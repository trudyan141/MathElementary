import type Phaser from 'phaser';
const selectedTokens=new WeakMap<object,object>();
const activePointers=new WeakMap<object,object>();
/** One owned pointer; tap selects then tap target, or drag into a <50px socket. */
export function placeGesture(scene:Phaser.Scene,token:Phaser.GameObjects.Container,target:Phaser.GameObjects.Container,place:()=>boolean,reduced:boolean,dropArea?:{width:number;height:number;onDrag?:(p:Phaser.Input.Pointer)=>void}){
 const getTargetPos=()=>{try{const m=target.getWorldTransformMatrix();return{x:m.tx,y:m.ty};}catch{return{x:target.x,y:target.y};}};
 const inside=(x:number,y:number)=>{const pos=getTargetPos();return dropArea?Math.abs(x-pos.x)<=dropArea.width/2&&Math.abs(y-pos.y)<=dropArea.height/2:Math.hypot(x-pos.x,y-pos.y)<65;};
 const home={x:token.x,y:token.y};let drag:{id:number;x:number;y:number;dx:number;dy:number;moved:boolean}|undefined,selected=false;
 const restore=()=>{scene.tweens.killTweensOf(token);token.setScale(1);if(reduced){token.x=home.x;token.y=home.y;}else scene.tweens.add({targets:token,x:home.x,y:home.y,duration:220,ease:'Back.easeOut'});};
 const commit=()=>{if(place()){token.disableInteractive().setVisible(false);if(!reduced)scene.tweens.add({targets:target,scaleX:1.05,scaleY:.95,duration:120,yoyo:true});}else restore();selected=false;};
 token.setSize(190,190).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>{if(drag||activePointers.has(target)||!token.visible)return;activePointers.set(target,token);selected=true;selectedTokens.set(target,token);scene.tweens.killTweensOf(token);drag={id:p.id,x:p.x,y:p.y,dx:token.x-p.x,dy:token.y-p.y,moved:false};if(!reduced)token.setScale(1.05);});
 const move=(p:Phaser.Input.Pointer)=>{if(!drag||drag.id!==p.id)return;if(Math.hypot(p.x-drag.x,p.y-drag.y)*scene.scale.displaySize.width/scene.scale.width>8)drag.moved=true;if(drag.moved){token.x=p.x+drag.dx;token.y=p.y+drag.dy;target.setAlpha(inside(p.x,p.y)?.8:1);dropArea?.onDrag?.(p);}};
 const up=(p:Phaser.Input.Pointer)=>{if(!drag||drag.id!==p.id)return;const moved=drag.moved;drag=undefined;activePointers.delete(target);target.setAlpha(1);if(moved){if(inside(p.x,p.y))commit();else {restore();selected=false;}}};
 const cancel=()=>{drag=undefined;selected=false;if(activePointers.get(target)===token)activePointers.delete(target);if(target.active)target.setAlpha(1);if(token.active)restore();};
 let targetDown:number|undefined;target.setSize(dropArea?.width||240,dropArea?.height||210).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>targetDown=p.id).on('pointerup',(p:Phaser.Input.Pointer)=>{if(targetDown===p.id&&selected&&selectedTokens.get(target)===token&&!drag)commit();targetDown=undefined;});
 scene.input.on('pointermove',move);scene.input.on('pointerup',up);scene.input.on('gameout',cancel);
 const clean=()=>{scene.events.off('shutdown',clean);scene.events.off('pause',cancel);if(selectedTokens.get(target)===token)selectedTokens.delete(target);if(activePointers.get(target)===token)activePointers.delete(target);scene.input.off('pointermove',move);scene.input.off('pointerup',up);scene.input.off('gameout',cancel);};
 scene.events.once('shutdown',clean);token.on('destroy',clean);scene.events.on('pause',cancel);
 return {cancel,commit};
}
