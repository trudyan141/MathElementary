import type Phaser from 'phaser';
import { isMobileDisplayAvailable } from '../services/mobileFullscreen';
import { prefersReducedMotion } from '../services/preferences';
import { gameButton } from './gameplayArt';

/** Optional parent help; opening it never requests fullscreen or installation. */
export function mobileDisplayHelpButton(scene: Phaser.Scene, x: number, y: number, width = 380) {
  if (!isMobileDisplayAvailable()) return undefined;
  return gameButton(scene, x, y, 'MỞ RỘNG MÀN HÌNH', () => {
    if (!scene.scene.isActive('MobileDisplayHelpScene')) scene.scene.launch('MobileDisplayHelpScene', { owner: scene.scene.key });
  }, prefersReducedMotion(), width).setDepth(25);
}
