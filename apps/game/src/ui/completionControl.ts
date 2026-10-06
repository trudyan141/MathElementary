import type Phaser from 'phaser';
import {art} from './gameplayArt';

/** Shared completion gesture, independent of the mini-game story and mathematical equals. */
export function completionControl(scene:Phaser.Scene,x:number,y:number,action:()=>void,reduced:boolean,ratio=1){
 const c=scene.add.container(x,y),sprite=art(scene,0,0,'completion_button',130);c.add(sprite);
 c.setSize(Math.max(160,sprite.displayWidth+16,64/Math.max(.05,ratio)),Math.max(150,88/Math.max(.05,ratio))).setInteractive({useHandCursor:true});
 let down=false;
 c.on('pointerdown',()=>{down=true;if(!reduced)c.setScale(1.06,.94);});
 c.on('pointerout',()=>{down=false;c.setScale(1);});
 c.on('pointerup',()=>{c.setScale(1);if(!down)return;down=false;action();});
 return c.setData('action','complete');
}
