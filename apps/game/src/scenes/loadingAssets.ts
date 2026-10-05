import type Phaser from 'phaser';
import { NEWTON_IMAGES } from '../models/neneNewton';
import { claimSceneTextures } from '../services/textureBudget';

export interface ImageAsset { key: string; url: string }

// Canonical shared IDs, no scene-local copies of shared artwork.
export const LOADING_BOOT_ASSETS: readonly ImageAsset[] = [
  { key: 'loading_forest_clearing', url: 'assets/shared/backgrounds/forest-clearing/loading-clearing-v1.png' },
  { key: 'loading_mint_fill', url: 'assets/shared/props/ui/loading-mint-fill-v1.png' },
  { key: 'loading_wood_track', url: 'assets/shared/props/ui/loading-wood-track.png' },
  { key: 'wooden_sign', url: 'assets/shared/props/ui/wooden-sign.png' },
  { key: 'nene_idle', url: 'assets/shared/characters/nene/nene-idle.png' },
  { key: 'nene_blink', url: 'assets/shared/characters/nene/nene-blink-v1.png' },
  { key: 'leaf_particle', url: 'assets/shared/fx/leaf-particle.png' },
  { key: 'cta_play_plate', url: 'assets/shared/props/ui/cta-play-plate.png' },
];

export const LANDING_ASSETS: readonly ImageAsset[] = [
  ...NEWTON_IMAGES,
  { key: 'math_kingdom', url: 'assets/shared/props/world/math-kingdom-v1.png' },
  { key: 'author_idle', url: 'assets/shared/characters/author/author-idle-v1.png' },
  { key: 'author_blink', url: 'assets/shared/characters/author/author-blink-v1.png' },
  { key: 'author_wave', url: 'assets/shared/characters/author/author-wave-v1.png' },
  { key: 'author_look_left', url: 'assets/shared/characters/author/author-look-left-v1.png' },
  { key: 'author_look_right', url: 'assets/shared/characters/author/author-look-right-v1.png' },
  { key: 'close_button', url: 'assets/shared/props/ui/close-button.png' },
  { key: 'nene_blink', url: 'assets/shared/characters/nene/nene-blink-v1.png' },
  { key: '00A_sky', url: 'assets/phase1/backgrounds/00A/sky.png' },
  { key: '00A_far_hills', url: 'assets/phase1/backgrounds/00A/far-hills.png' },
  { key: '00A_clouds', url: 'assets/phase1/backgrounds/00A/clouds.png' },
  { key: '00A_mid_trees', url: 'assets/phase1/backgrounds/00A/mid-trees.png' },
  { key: '00A_ground', url: 'assets/phase1/backgrounds/00A/ground.png' },
  { key: 'nene_idle', url: 'assets/shared/characters/nene/nene-idle.png' },
  { key: 'nene_wave', url: 'assets/shared/characters/nene/nene-wave.png' },
  { key: 'wooden_sign', url: 'assets/shared/props/ui/wooden-sign.png' },
  { key: 'cta_play_plate', url: 'assets/shared/props/ui/cta-play-plate.png' },
  { key: 'cta_parent_plate', url: 'assets/shared/props/ui/cta-parent-plate.png' },
  { key: 'leaf_particle', url: 'assets/shared/fx/leaf-particle.png' },
  { key: 'tree_apple', url: 'assets/shared/props/nature/tree-apple-v1.png' },
];

export function missingImages(scene: Phaser.Scene, assets: readonly ImageAsset[]): ImageAsset[] {
  return assets.filter(({ key }) => !scene.textures.exists(key));
}

export function queueMissingImages(scene: Phaser.Scene, assets: readonly ImageAsset[]): number {
  claimSceneTextures(scene, assets.map(asset => asset.key));
  const missing = missingImages(scene, assets);
  for (const { key, url } of missing) scene.load.image(key, url);
  return missing.length;
}

// Frame only padding of generated production sprites; original PNGs remain intact.
// 00A still uses the default frame of each shared texture.
export const LOADING_CONTENT_FRAME = '00c-content';
const CONTENT_FRAMES: Record<string, [number, number, number, number]> = {
  loading_wood_track: [88, 195, 1201, 353],
  loading_mint_fill: [142, 229, 1888, 262],
  wooden_sign: [95, 46, 1185, 649],
  nene_idle: [220, 113, 734, 806],
  nene_blink: [269, 137, 902, 990],
  nene_wave: [220, 113, 734, 806],
  leaf_particle: [295, 221, 434, 582],
  cta_play_plate: [58, 107, 1148, 616],
};

export function addLoadingContentFrames(scene: Phaser.Scene): void {
  for (const [key, bounds] of Object.entries(CONTENT_FRAMES)) {
    if (!scene.textures.exists(key)) continue;
    const texture = scene.textures.get(key);
    if (!texture.has(LOADING_CONTENT_FRAME)) texture.add(LOADING_CONTENT_FRAME, 0, ...bounds);
  }
}
