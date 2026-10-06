import Phaser from 'phaser';
import {art,framedArt} from './gameplayArt';
import {soundService} from '../services/audio';
import {prefersReducedMotion} from '../services/preferences';
export const ADDITION_REVEAL_ART=['wooden_lock_pieces'];
/** Three-second finite opening. Cancellation does not acknowledge it; skip reaches the final state. */
export function additionReveal(scene:Phaser.Scene,group:Phaser.GameObjects.Container,island:Phaser.GameObjects.Image,width:number,height:number,reduced:boolean,complete:()=>void,options:{grayKey:string;nameVi:string}={grayKey:'island_addition_village_gray',nameVi:'Làng Phép Cộng'}){
 const pieces:Phaser.GameObjects.GameObject[]=[],timers:Phaser.Time.TimerEvent[]=[],tweens:Phaser.Tweens.Tween[]=[];let ended=false,voiced=false;
 const announce=()=>{if(!voiced){voiced=true;soundService.speakPrompt(options.nameVi+' mở cửa rồi. Mình cùng khám phá nhé!');}};
 const gray=scene.add.image(0,0,options.grayKey).setDisplaySize(width,height);group.addAt(gray,2);pieces.push(gray);island.setAlpha(0);
 const clouds=[[-width*.25,-height*.05],[width*.22,-height*.03],[0,-height*.26]].map(([x,y])=>{const cloud=scene.add.image(x,y,'cloud_modular').setDisplaySize(width*.62,height*.36);group.add(cloud);pieces.push(cloud);return cloud;});
 const lock=scene.add.image(0,-10,'wooden_lock_small').setDisplaySize(84,94);group.add(lock);pieces.push(lock);
 const left=framedArt(scene,-16,-10,'wooden_lock_pieces','left',80).setAlpha(0),right=framedArt(scene,16,-10,'wooden_lock_pieces','right',80).setAlpha(0);group.add([left,right]);pieces.push(left,right);
 const cleanup=()=>{timers.forEach(timer=>timer.remove());tweens.forEach(tween=>tween.stop());pieces.forEach(piece=>piece.destroy());scene.events.off('update',watchMotion);scene.events.off('shutdown',cancel);};
 const finish=()=>{if(ended)return;ended=true;cleanup();island.setAlpha(1);group.setScale(1);announce();complete();};
 const cancel=()=>{if(ended)return;ended=true;cleanup();island.setAlpha(1);};
 const watchMotion=()=>{if(prefersReducedMotion())finish();};scene.events.on('update',watchMotion);scene.events.once('shutdown',cancel);
 const delay=(ms:number,fn:()=>void)=>timers.push(scene.time.delayedCall(ms,()=>{if(!ended)fn();}));
 const tween=(config:Phaser.Types.Tweens.TweenBuilderConfig)=>tweens.push(scene.tweens.add(config));
 if(reduced){finish();return finish;}
 soundService.stopVoice();
 tween({targets:group,scale:1.035,duration:350,ease:'Sine.easeOut'});
 delay(350,()=>{soundService.playMaterial('wood');tween({targets:lock,x:5,duration:65,yoyo:true,repeat:2,ease:'Sine.easeInOut'});});
 delay(650,()=>{left.setAlpha(1);right.setAlpha(1);tween({targets:lock,alpha:0,duration:130});tween({targets:left,x:-85,y:85,angle:-32,alpha:0,duration:650,ease:'Quad.easeIn'});tween({targets:right,x:85,y:85,angle:32,alpha:0,duration:650,ease:'Quad.easeIn'});});
 clouds.forEach((cloud,i)=>delay(650+i*90,()=>tween({targets:cloud,x:cloud.x+(i===0?-width*.65:i===1?width*.65:0),y:cloud.y-height*.28,alpha:0,duration:950,ease:'Sine.easeInOut'})));
 delay(700,()=>{tween({targets:island,alpha:1,duration:700});tween({targets:gray,alpha:0,duration:700});});
 [[193/793,292/675],[453/793,177/675],[546/793,166/675],[617/793,294/675]].forEach(([x,y],i)=>delay(1400+i*140,()=>{const light=art(scene,(x-.5)*width,(y-.5)*height,'chibi_soft_glow',height*.055).setTint(0xffd38c).setAlpha(0);group.add(light);pieces.push(light);tween({targets:light,alpha:.7,duration:170,yoyo:true,hold:180});}));
 delay(1550,()=>{soundService.playAdditionChime();const actors=group.list.filter(object=>object instanceof Phaser.GameObjects.Image&&(/chibi_|nene_/.test(object.texture.key))) as Phaser.GameObjects.Image[];actors.forEach(actor=>tween({targets:actor,y:actor.y-12,duration:220,yoyo:true,ease:'Sine.easeOut'}));});
 delay(2300,announce);
 delay(3000,finish);
 return finish;
}
