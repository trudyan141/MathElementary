import Phaser from 'phaser';
import { art } from './gameplayArt';
import type {LevelStepData} from '../models/regionPath';
/** Canonical node composition shared by played maps and Admin map preview. */
export function createPathNode(scene: Phaser.Scene, level: LevelStepData) {
    const container = scene.add.container(level.x, level.y);
    const glow = scene.add.image(0, 0, 'chibi_soft_glow').setDisplaySize(148, 148).setAlpha(.22);
    const disc = scene.add.image(0, 0, 'path_step_node').setDisplaySize(115, 115);
    const numberText = scene.add.text(0, 38, String(level.order), {
      fontFamily: "'Baloo 2', 'Fredoka', sans-serif", fontSize: '28px', fontStyle: '800',
      color: '#FFFFFF', stroke: '#5C3D2E', strokeThickness: 4,
      padding: { top: 3, bottom: 3 }
    }).setOrigin(.5);
    const label = scene.add.text(0, 80, level.nameVi, {
      fontFamily: "'Baloo 2', 'Fredoka', sans-serif", fontSize: '17px', color: '#FFF8EE',
      stroke: '#5C3D2E', strokeThickness: 3, align: 'center', wordWrap: { width: 174 },
      padding: { top: 4, bottom: 4 }
    }).setOrigin(.5);
    const plate = scene.add.image(0, 80, 'wooden_sign').setDisplaySize(188, Math.max(46, label.height + 12));
    const badge = scene.add.image(40, -35, 'icon_star').setDisplaySize(28, 28);
    const lock = scene.add.image(30, 5, 'wooden_lock_small').setDisplaySize(40, 40);
    const hit = scene.add.zone(0, 14, 170, 170).setData('pathLevelId', level.levelId);
    container.add([glow, disc, numberText, plate, label, badge, lock, hit]);

    if (level.isBoss) container.add(scene.add.image(22, 0, 'boss_flag_marker').setOrigin(.86, .97).setDisplaySize(58, 75));
  return {container,glow,disc,numberText,label,plate,badge,lock,hit};
}

export function footAnchoredMapActor(scene:Phaser.Scene,key:string,visibleHeight:number) {
    const anchors: Record<string, { x: number; y: number; height: number }> = {
      chibi_bo_superman: { x: 102, y: 309, height: 310 },
      chibi_miu_cat: { x: 96, y: 310, height: 311 },
      chibi_dino: { x: 92, y: 310, height: 311 },
      nene_idle: { x: 486, y: 918, height: 806 }
    };
    const anchor = anchors[key];
    if(!anchor)return art(scene,0,0,key,visibleHeight).setOrigin(.5,1);
    const sprite = scene.add.image(0, 0, key);
    if (anchor) sprite.setOrigin(anchor.x / sprite.width, anchor.y / sprite.height).setScale(visibleHeight / anchor.height);
    else sprite.setOrigin(.5, 1).setScale(visibleHeight / sprite.height);
    return sprite;
}
