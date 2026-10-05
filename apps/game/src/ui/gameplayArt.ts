import { SELECTABLE_AVATAR_IDS } from '../../../../packages/shared-types/src/avatars';
import Phaser from 'phaser';
import manifest from '../../public/assets/shared/asset-manifest.json';
import { queueMissingImages } from '../scenes/loadingAssets';

type ContentFrame = { x: number; y: number; width: number; height: number };
type Asset = { path: string; frames?: { content?: ContentFrame; [key: string]: ContentFrame | undefined } };
const assets: Record<string, Asset> = Object.assign({}, ...Object.values(manifest.families).map(family => family.assets));
export const HERO_IDS = SELECTABLE_AVATAR_IDS;
const oldFrames: Record<string, ContentFrame> = {
  tree_apple: { x: 34, y: 18, width: 188, height: 220 },
  icon_acorn: { x: 14, y: 9, width: 100, height: 110 },
  chibi_bo_superman: { x: 0, y: 0, width: 204, height: 310 },
  chibi_miu_cat: { x: 0, y: 0, width: 192, height: 311 },
  chibi_dino: { x: 0, y: 0, width: 184, height: 311 },
  nene_idle: { x: 220, y: 113, width: 734, height: 806 },
  nene_wave: { x: 220, y: 113, width: 734, height: 806 },
  wooden_sign: { x: 95, y: 46, width: 1185, height: 649 },
  cta_play_plate: { x: 58, y: 107, width: 1148, height: 616 },
};
export function loadShared(scene: Phaser.Scene, keys: string[]) {
  const missing = keys.filter(key => !assets[key]);
  if (missing.length) throw new Error(`Unknown shared assets: ${missing.join(', ')}`);
  queueMissingImages(scene, keys.map(key => ({ key, url: '/' + assets[key].path })));
}
export function contentFrame(scene: Phaser.Scene, key: string): string | undefined {
  const frame = assets[key]?.frames?.content || oldFrames[key];
  if (!frame) return undefined;
  const texture = scene.textures.get(key);
  if (!texture.has('game-content')) texture.add('game-content', 0, frame.x, frame.y, frame.width, frame.height);
  return 'game-content';
}
export function art(scene: Phaser.Scene, x: number, y: number, key: string, height: number) {
  const sprite = scene.add.image(x, y, key, contentFrame(scene, key));
  return sprite.setScale(height / sprite.height);
}
function singleDigit(scene: Phaser.Scene, x: number, y: number, digitChar: string, height: number): Phaser.GameObjects.Image {
  const texture = scene.textures.get('number_glyphs');
  const frame = assets.number_glyphs.frames?.[digitChar] || assets.number_glyphs.frames?.['0'];
  const name = frame ? digitChar : '0';
  if (frame && !texture.has(name)) texture.add(name, 0, frame.x, frame.y, frame.width, frame.height);
  const image = scene.add.image(x, y, 'number_glyphs', name);
  return image.setScale(height / image.height);
}
export function numberDisplay(scene: Phaser.Scene, x: number, y: number, value: number, height: number): Phaser.GameObjects.Container {
  const container = scene.add.container(x, y);
  const digits = String(Math.max(0, Math.floor(value))).split('');
  const spacing = height * .7;
  digits.forEach((val, index) => container.add(singleDigit(scene, (index - (digits.length - 1) / 2) * spacing, 0, val, height)));
  return container;
}
/** Reuse preallocated glyphs; allocate maximum digits before the reward animation. */
export function setNumberDisplayValue(scene: Phaser.Scene, container: Phaser.GameObjects.Container, value: number, height: number) {
  const digits = String(Math.max(0, Math.floor(value))).split('');
  while (container.list.length < digits.length) container.add(singleDigit(scene, 0, 0, '0', height));
  container.list.forEach((object, index) => {
    const image = object as Phaser.GameObjects.Image;
    image.setVisible(index < digits.length);
    if (index >= digits.length) return;
    const frame = assets.number_glyphs.frames?.[digits[index]];
    const texture = scene.textures.get('number_glyphs');
    if (frame && !texture.has(digits[index])) texture.add(digits[index], 0, frame.x, frame.y, frame.width, frame.height);
    image.setFrame(digits[index]).setScale(height / image.height).setX((index - (digits.length - 1) / 2) * height * .7);
  });
}
export function digit(scene: Phaser.Scene, x: number, y: number, number: number, height: number): Phaser.GameObjects.Image | Phaser.GameObjects.Container {
  const numStr = String(Math.max(0, Math.floor(number)));
  if (numStr.length > 1) {
    return numberDisplay(scene, x, y, number, height);
  }
  return singleDigit(scene, x, y, numStr, height);
}
export function framedArt(scene: Phaser.Scene, x: number, y: number, key: string, frameId: string, height: number) {
  const frame=assets[key]?.frames?.[frameId]; if(!frame) throw new Error('Missing frame '+key+':'+frameId);
  const texture=scene.textures.get(key);if(!texture.has(frameId))texture.add(frameId,0,frame.x,frame.y,frame.width,frame.height);
  const image=scene.add.image(x,y,key,frameId);return image.setScale(height/image.height);
}
export function mathSign(scene:Phaser.Scene,x:number,y:number,value:string,height:number){
  const frame:Record<string,string>={'>':'greater','<':'less','=':'equal','+':'plus','-':'minus'};
  // The minus is a short horizontal stroke inside the same glyph box as the plus.
  const signFrames=assets.math_signs.frames;
  const normalized=value==='-'&&signFrames?.minus&&signFrames?.plus?height*signFrames.minus.height/signFrames.plus.height:height;
  return framedArt(scene,x,y,'math_signs',frame[value],normalized);
}
export function gameButton(scene: Phaser.Scene, x: number, y: number, label: string, action: () => void, reduced: boolean, width = 250) {
  const button = scene.add.container(x, y);
  button.add([art(scene, 0, 0, 'cta_play_plate', 100).setDisplaySize(width, 100),
    scene.add.text(0, -3, label, { fontFamily: "'Baloo 2', Nunito, sans-serif", fontSize: '31px', color: '#5C3D2E', fontStyle: 'bold', padding: { top: 8, bottom: 8 } }).setOrigin(.5)]);
  button.setSize(width + 10, 120).setInteractive({ useHandCursor: true });
  let down = false;
  button.on('pointerdown', () => { down = true; if (!reduced) button.setScale(1.04, .96); });
  button.on('pointerout', () => { down = false; button.setScale(1); });
  button.on('pointerup', () => { button.setScale(1); if (down) action(); down = false; });
  return button;
}
