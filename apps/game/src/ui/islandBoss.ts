import Phaser from 'phaser';
import {framedArt} from './gameplayArt';

/** Real generated facial/gesture frames; idle loops never delay question completion. */
export function islandBoss(scene:Phaser.Scene,key:string,x:number,y:number,height:number,reduced:boolean){
  for(const frame of ['idle','blink','encourage','celebrate'])framedArt(scene,0,0,key,frame,height).destroy();
  const sprite=scene.add.sprite(x,y,key,'idle').setOrigin(.5,1);
  sprite.setScale(height/sprite.height);
  const animation=key+':gentle-blink';
  if(!scene.anims.exists(animation))scene.anims.create({key:animation,frames:[{key,frame:'idle',duration:2500},{key,frame:'blink',duration:110}],frameRate:10,repeat:-1});
  if(!reduced)sprite.play(animation);
  return sprite;
}
