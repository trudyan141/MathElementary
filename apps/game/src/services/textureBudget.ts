import type Phaser from 'phaser';

// Record cache hits too: a scene may need an image later, before it has a live sprite.
const claims = new WeakMap<Phaser.Scene, Set<string>>();
export function claimSceneTextures(scene: Phaser.Scene, keys: readonly string[]) {
  let declared = claims.get(scene);
  if (!declared) { declared = new Set(); claims.set(scene, declared); }
  keys.forEach(key => declared!.add(key));
}

/** Soft LRU budget for loaded images, including Phase 3/shared images with no consumers. */
export function installTextureBudget(game: Phaser.Game, budgetBytes = 96 * 1024 * 1024) {
  const eligible = new Set<string>(), used = new Map<string, number>();
  const cleanups: (() => void)[] = [];
  for (const scene of game.scene.scenes) {
    const start = () => claims.set(scene, new Set());
    const added = (key: string, type: string) => {
      claimSceneTextures(scene, [key]); used.set(key, performance.now());
      // Keys survive production URL hashing; generated canvases/atlases remain protected.
      if (type === 'image' && !key.startsWith('__')) eligible.add(key);
    };
    scene.events.on('start', start);
    scene.load.on('addfile', added);
    cleanups.push(() => { scene.events.off('start', start); scene.load.off('addfile', added); claims.delete(scene); });
  }
  const sweep = () => {
    const pinned = new Set<string>();
    for (const scene of game.scene.scenes) {
      if (!(scene.sys.isActive() || scene.sys.isPaused() || scene.sys.isSleeping() || scene.load.isLoading())) continue;
      for (const key of claims.get(scene) || []) pinned.add(key);
      const visit = (object: any) => {
        if (object.texture?.key) pinned.add(object.texture.key);
        if (Array.isArray(object.list)) object.list.forEach(visit);
      };
      scene.children.list.forEach(visit);
    }
    let bytes = 0;
    const sizes = new Map<string, number>();
    for (const key of game.textures.getTextureKeys()) {
      const size = game.textures.get(key).source.reduce((sum, source) => sum + source.width * source.height * 4, 0);
      sizes.set(key, size); bytes += size;
      if (pinned.has(key)) used.set(key, performance.now());
    }
    if (bytes <= budgetBytes) return;
    const candidates = [...eligible].filter(key => !pinned.has(key) && sizes.has(key)
      // Animation frames hold Texture/Frame references even without a live sprite.
      && game.anims.getAnimsFromTexture(key).length === 0)
      .sort((a, b) => (used.get(a) || 0) - (used.get(b) || 0));
    for (const key of candidates) {
      if (bytes <= budgetBytes) break;
      game.textures.remove(key); bytes -= sizes.get(key)!; used.delete(key);
    }
    game.events.emit('texturebudget', { decodedBytesEstimate: bytes, budgetBytes });
  };
  // Wait beyond handoff's first render so consumers are constructed and snapshot released.
  const ready = () => { game.events.off('postrender', sweep); game.events.once('postrender', sweep); };
  game.events.on('scenehandoffready', ready);
  game.events.once('destroy', () => {
    game.events.off('scenehandoffready', ready); game.events.off('postrender', sweep);
    cleanups.forEach(fn => fn());
  });
}
