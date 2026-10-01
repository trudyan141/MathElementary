import type Phaser from 'phaser';
/** Evict only proven scene-exclusive images. Shared art/atlases and live consumers stay pinned. */
export function installTextureBudget(game: Phaser.Game, budgetBytes = 96 * 1024 * 1024) {
  const owners = new Map<Phaser.Scene, Set<string>>(), exclusive = new Set<string>(), used = new Map<string, number>();
  const cleanups: (() => void)[] = [];
  for (const scene of game.scene.scenes) {
    const declared = new Set<string>(); owners.set(scene, declared);
    const added = (key: string, type: string, _loader: unknown, file: { url?: unknown }) => {
      declared.add(key); used.set(key, performance.now());
      // Production URLs are hashed. These two keys are canonical map-only backgrounds;
      // development also records phase background URLs. Shared art is never eligible.
      if (type === 'image' && typeof file.url === 'string' && (/assets\/phase1\/backgrounds\//.test(file.url) || ['02_world_overview_bg', '02_forest_path_panoramic_bg'].includes(key))) exclusive.add(key);
    };
    scene.load.on('addfile', added); cleanups.push(() => scene.load.off('addfile', added));
  }
  const sweep = () => {
    const pinned = new Set<string>();
    for (const scene of game.scene.scenes) {
      if (!(scene.sys.isActive() || scene.sys.isPaused() || scene.sys.isSleeping() || scene.load.isLoading())) continue;
      for (const key of owners.get(scene) || []) pinned.add(key);
      const visit = (object: any) => { if (object.texture?.key) pinned.add(object.texture.key); if (Array.isArray(object.list)) object.list.forEach(visit); };
      scene.children.list.forEach(visit);
    }
    let bytes = 0;
    for (const key of game.textures.getTextureKeys()) {
      for (const source of game.textures.get(key).source) bytes += source.width * source.height * 4;
      if (pinned.has(key)) used.set(key, performance.now());
    }
    const candidates = [...exclusive].filter(key => !pinned.has(key) && game.textures.exists(key)).sort((a,b) => (used.get(a)||0) - (used.get(b)||0));
    for (const key of candidates) {
      if (bytes <= budgetBytes) break;
      const size = game.textures.get(key).source.reduce((sum, source) => sum + source.width * source.height * 4, 0);
      game.textures.remove(key); bytes -= size; used.delete(key);
    }
  };
  const ready = () => { game.events.once('postrender', sweep); };
  game.events.on('scenehandoffready', ready);
  game.events.once('destroy', () => { game.events.off('scenehandoffready', ready); game.events.off('postrender', sweep); cleanups.forEach(fn => fn()); });
}
