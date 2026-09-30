import Phaser from 'phaser';

/**
 * Temporary Phaser bootstrap only. Phase 1 presentation has been removed while
 * the approved art and per-screen assets are specified/generated.
 * Source of truth: docs/ANTIGRAVITY_PHASE1_UI_UX_BUILD_BRIEF.md and
 * docs/PHASE1_ASSET_GENERATION_PROMPTS.md.
 */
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
  scene: []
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
