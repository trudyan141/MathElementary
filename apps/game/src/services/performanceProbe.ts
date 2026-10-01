import type Phaser from 'phaser';

/** Opt-in local diagnostics. No profile, answers, API contents or telemetry. */
export function installPerformanceProbe(game: Phaser.Game) {
  if (typeof window === 'undefined' || new URLSearchParams(window.location.search).get('perf') !== '1') return;
  const intervals: number[] = [];
  const transitions: { key: string; durationMs: number; loaderMs?: number; createMs?: number }[] = [];
  const stages = new Map<string, { loaderMs: number; createMs: number }>();
  const cleanup: (() => void)[] = [];
  for (const scene of game.scene.scenes) {
    const key = scene.sys.settings.key; let loadingAt = 0;
    stages.set(key, {loaderMs: 0, createMs: 0});
    const start = () => { loadingAt = performance.now(); };
    const complete = () => { stages.get(key)!.loaderMs = loadingAt ? performance.now() - loadingAt : 0; loadingAt = 0; };
    scene.load.on('start', start); scene.load.on('complete', complete);
    const lifecycle = scene as Phaser.Scene & {create?: (data: unknown) => unknown};
    const original = lifecycle.create;
    if (original) {
      lifecycle.create = function(data) { const at = performance.now(); try { return original.call(this, data); } finally { stages.get(key)!.createMs = performance.now() - at; } };
      cleanup.push(() => { lifecycle.create = original; });
    }
    cleanup.push(() => { scene.load.off('start', start); scene.load.off('complete', complete); });
  }
  const beginning = ({key}: {key: string}) => { if (stages.has(key)) stages.set(key, {loaderMs: 0, createMs: 0}); };
  game.events.on('scenehandoff', beginning);
  const ready = (event: { key: string; durationMs: number }) => { transitions.push({...event, ...stages.get(event.key)}); if (transitions.length > 30) transitions.shift(); };
  game.events.on('scenehandoffready', ready);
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
      transitions: [...transitions],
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
    cleanup.forEach(dispose => dispose()); game.events.off('scenehandoff', beginning);
    game.events.off('scenehandoffready', ready); game.events.off('step', step); document.removeEventListener('visibilitychange', visibility);
    delete target.mathKidsPerformance;
  });
}
