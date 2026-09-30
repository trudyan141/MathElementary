import Phaser from 'phaser';
import { FamilyAuthScene } from './scenes/FamilyAuthScene';
import { LoadingBootstrapScene } from './scenes/LoadingBootstrapScene';
import { InitialLoadingScene } from './scenes/InitialLoadingScene';
import { HomeLandingScene } from './scenes/HomeLandingScene';

if (typeof window !== 'undefined') {
  (window as unknown as { Phaser: typeof Phaser }).Phaser = Phaser;
}

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.CANVAS,
  parent: 'game-container',
  backgroundColor: '#FFF8EE',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1920,
    height: 1080,
  },
  render: {
    antialias: true,
    roundPixels: true,
  },
  loader: { timeout: 15000, maxRetries: 1 },
  scene: [LoadingBootstrapScene, InitialLoadingScene, HomeLandingScene, FamilyAuthScene]
};

export function launchGame() {
  return new Phaser.Game(gameConfig);
}

// Chờ font Google tải xong trước khi khởi chạy game để text luôn sắc nét
if (typeof window !== 'undefined') {
  window.addEventListener('load', async () => {
    if (document.fonts) {
      try {
        await document.fonts.ready;
      } catch (e) {
        console.warn('Fonts ready check skipped', e);
      }
    }
    launchGame();
  });
}
