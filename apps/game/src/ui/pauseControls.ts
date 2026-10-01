import type Phaser from 'phaser';
import { art } from './gameplayArt';
import { soundService } from '../services/audio';
export const PAUSE_ASSETS=['pause_gear'];
export function openPause(scene:Phaser.Scene){
 if(!scene.sys.isActive()||scene.scene.isActive('PauseControlsScene'))return;
 soundService.stopVoice();scene.input.enabled=false;if(scene.input.keyboard)scene.input.keyboard.enabled=false;
 scene.scene.launch('PauseControlsScene',{owner:scene.sys.settings.key});scene.scene.pause();
}
export function pauseButton(scene:Phaser.Scene){const button=scene.add.container(scene.scale.width-110,110);button.add(art(scene,0,0,'pause_gear',85));button.setSize(110,110).setInteractive({useHandCursor:true}).on('pointerup',()=>openPause(scene));return button;}
