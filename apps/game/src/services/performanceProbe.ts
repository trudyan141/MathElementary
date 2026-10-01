import type Phaser from 'phaser';

/** Opt-in local diagnostics. No profile, answers, API contents or telemetry. */
export function installPerformanceProbe(game: Phaser.Game) {
  if (typeof window === 'undefined' || new URLSearchParams(window.location.search).get('perf') !== '1') return;
  const intervals: number[] = [];
  let previous = 0;
  const step = (time: number) => {
    if (previous && !document.hidden) {
      intervals.push(time - previous);
      if (intervals.length > 600) intervals.shift();
    }
    previous = time;
  };
  const visibility = () => { previous = 0; };
  const snapshot = () => {
    const sorted = [...intervals].sort((a, b) => a - b);
    let decodedBytesEstimate = 0;
    const keys = game.textures.getTextureKeys();
    for (const key of keys) for (const source of game.textures.get(key).source)
      decodedBytesEstimate += source.width * source.height * 4;
    return {
      sampleCount: sorted.length,
      frameIntervalMedianMs: sorted.length ? sorted[Math.floor((sorted.length - 1) * .5)] : null,
      frameIntervalP95Ms: sorted.length ? sorted[Math.floor((sorted.length - 1) * .95)] : null,
      textureCount: keys.length, decodedBytesEstimate,
      // Includes roots only; not total nested game objects or measured device RAM.
      scenes: game.scene.getScenes(true).map(scene => ({ key: scene.sys.settings.key,
        rootObjects: scene.children.length })),
    };
  };
  const target = window as unknown as { mathKidsPerformance?: { snapshot: typeof snapshot } };
  target.mathKidsPerformance = { snapshot };
  game.events.on('step', step);
  document.addEventListener('visibilitychange', visibility);
  game.events.once('destroy', () => {
    game.events.off('step', step); document.removeEventListener('visibilitychange', visibility);
    delete target.mathKidsPerformance;
  });
}
