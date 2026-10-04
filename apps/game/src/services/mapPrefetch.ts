import type Phaser from 'phaser';
/** At most two encoded assets for the nearest map view. No image/texture decoding. */
export function prefetchMapView(scene: Phaser.Scene, current: 'world-overview' | 'region-level-path', regionId = 'number_forest') {
  const network = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!navigator.onLine || network?.saveData || /(^|-)2g$/.test(network?.effectiveType || '')) return;
  const urls = current === 'world-overview'
    ? ['assets/phase1/backgrounds/02/forest-path-panoramic.webp', 'assets/shared/props/ui/path-step-node.png']
    : ['assets/phase1/backgrounds/02/world-overview.png', regionId === 'addition_village' ? 'assets/phase-03/addition-village-path-tile.png' : 'assets/phase1/props/nature/island-number-forest.png'];
  const controller = new AbortController();
  const timer = scene.time.delayedCall(1200, () => {
    for (const url of urls) void fetch(url, { cache: 'force-cache', signal: controller.signal }).then(async response => {
      const reader = response.body?.getReader();
      if (reader) while (!(await reader.read()).done) { /* Drain encoded bytes without retaining/decode. */ }
    }).catch(() => { /* Best effort; actual scene loader retains normal retry behavior. */ });
  });
  scene.events.once('shutdown', () => { timer.remove(); controller.abort(); });
}
