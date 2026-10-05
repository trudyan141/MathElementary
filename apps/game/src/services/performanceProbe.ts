import type Phaser from 'phaser';

/** Opt-in local diagnostics. No profile, answers, API contents or telemetry. */
export function installPerformanceProbe(game: Phaser.Game) {
  if (typeof window === 'undefined' || new URLSearchParams(window.location.search).get('perf') !== '1') return;
  const intervals: number[] = [];
  const rewards: { stage: string; intervals: number[] }[] = [];
  let rewardWindow: typeof rewards[number] | undefined;
  let resizeCount = 0;
  const rewardStage = ({ stage }: { stage: string }) => {
    if (!['stars', 'chest', 'flight', 'controls-ready', 'shutdown'].includes(stage)) return;
    rewardWindow = undefined;
    if (stage === 'controls-ready' || stage === 'shutdown') return;
    rewardWindow = { stage, intervals: [] }; rewards.push(rewardWindow);
    if (rewards.length > 30) rewards.shift();
    previous = 0;
  };
  const resize = () => { resizeCount++; previous = 0; };
  const summarize = (samples: number[]) => {
    const sorted = [...samples].sort((a, b) => a - b);
    return { sampleCount: sorted.length,
      frameIntervalMedianMs: sorted.length ? sorted[Math.floor((sorted.length - 1) * .5)] : null,
      frameIntervalP95Ms: sorted.length ? sorted[Math.floor((sorted.length - 1) * .95)] : null,
      framesOver33Ms: sorted.filter(ms => ms > 33).length,
      framesOver50Ms: sorted.filter(ms => ms > 50).length,
      framesOver100Ms: sorted.filter(ms => ms > 100).length };
  };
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
    if (document.hidden || (rewardWindow && !game.scene.getScenes(true).some(scene => scene.sys.settings.key === 'VictoryScene' && scene.sys.isActive()))) { previous = 0; return; }
    if (previous) {
      const interval = time - previous;
      intervals.push(interval);
      if (rewardWindow) { rewardWindow.intervals.push(interval); if (rewardWindow.intervals.length > 600) rewardWindow.intervals.shift(); }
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
      rewardStages: rewards.map(window => ({ stage: window.stage, ...summarize(window.intervals) })),
      resizeCount,
      canvas: game.canvas ? { backingWidth: game.canvas.width, backingHeight: game.canvas.height,
        cssWidth: game.canvas.clientWidth, cssHeight: game.canvas.clientHeight } : undefined,
      largestTextures: keys.map(key => ({ key, bytes: game.textures.get(key).source.reduce((sum, source) => sum + source.width * source.height * 4, 0) }))
        .sort((a, b) => b.bytes - a.bytes).slice(0, 10),
      sampleCount: sorted.length,
      frameIntervalMedianMs: sorted.length ? sorted[Math.floor((sorted.length - 1) * .5)] : null,
      frameIntervalP95Ms: sorted.length ? sorted[Math.floor((sorted.length - 1) * .95)] : null,
      textureCount: keys.length, decodedBytesEstimate,
      // Includes roots only; not total nested game objects or measured device RAM.
      scenes: game.scene.getScenes(true).map(scene => ({ key: scene.sys.settings.key,
        rootObjects: scene.children.length,
        activeTweens: scene.tweens?.getTweens().length })),
    };
  };
  const target = window as unknown as { mathKidsPerformance?: { snapshot: typeof snapshot } };
  target.mathKidsPerformance = { snapshot };
  game.events.on('step', step);
  game.events.on('rewardstage', rewardStage);
  game.scale?.on('resize', resize);
  document.addEventListener('visibilitychange', visibility);
  game.events.once('destroy', () => {
    cleanup.forEach(dispose => dispose()); game.events.off('scenehandoff', beginning);
    game.events.off('scenehandoffready', ready); game.events.off('step', step); document.removeEventListener('visibilitychange', visibility);
    game.events.off('rewardstage', rewardStage); game.scale?.off('resize', resize);
    delete target.mathKidsPerformance;
  });
}
