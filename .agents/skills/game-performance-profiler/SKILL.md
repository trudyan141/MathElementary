---
name: game-performance-profiler
description: "Comprehensive guide for optimizing 2D HTML5 Canvas Game (Phaser 4 / Vite) performance. Covers bundle splitting, texture memory disposal, Draw Call reduction, Object Pooling, audio buffer caching, and network SWR caching."
---

# Game Performance Profiler & Optimization Skill (Phaser 4 & Vite)

Use this skill when auditing, profiling, or optimizing HTML5 Game Client performance, memory usage, frame rate (60 FPS target), and bundle sizes.

---

## 1. Bundle & Loading Optimization (Vite & Network)

### 1.1 Vite Vendor Chunk Splitting (`manualChunks`):
By default, Vite packs Phaser, polyfills, and all scene code into a single massive JS file ($> 2.0\text{MB}$).
Configure `vite.config.ts` to separate vendor dependencies:
```ts
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        'phaser-engine': ['phaser'],
      },
    },
  },
}
```
*Benefits:* The `phaser-engine` vendor chunk rarely changes and gets cached forever by the browser HTTP Cache (`Cache-Control: immutable`), while app/scene updates remain tiny ($< 200\text{KB}$).

### 1.2 Diegetic Asset Preloading & Progress:
- Load only the assets needed for the immediate Scene.
- Defer Phase 2/3 assets until the specific scene is entered.
- Pre-decode audio files (`audioContext.decodeAudioData`) to prevent frame drops on first sound effect play.

---

## 2. In-Game Network & API Caching (SWR Pattern for Phaser)

Phaser scenes often switch rapidly (e.g. from `WorldMapScene` to `RemediationQuestScene` or `FamilySettingsScene`).
Repeated raw `fetch()` calls on each scene entry cause:
1. Micro-stutters and blank waiting spinners.
2. Unnecessary database round-trips.

### Pattern: In-Memory Client Cache with TTL / SWR:
```ts
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export class GameDataCache {
  private static cache = new Map<string, CacheEntry<any>>();

  static async fetchWithCache<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttlMs: number = 60_000
  ): Promise<T> {
    const cached = this.cache.get(key);
    const now = Date.now();

    if (cached && now - cached.timestamp < ttlMs) {
      return cached.data;
    }

    const fresh = await fetcher();
    this.cache.set(key, { data: fresh, timestamp: now });
    return fresh;
  }

  static invalidate(keyPrefix: string) {
    for (const key of this.cache.keys()) {
      if (key.startsWith(keyPrefix)) this.cache.delete(key);
    }
  }
}
```

---

## 3. GPU & Memory Management (Phaser 4 Canvas 2D)

### 3.1 Texture Memory Ceiling:
- GPU VRAM allocation must stay under $100\text{MB}$.
- Use WebP with Alpha channel ($40\%-60\%$ size reduction compared to PNG).
- Texture Atlas dimensions $\le 2048 \times 2048\text{px}$ (Power of Two) to prevent mobile GPU context crashes.

### 3.2 Texture Lifecycle Disposal:
When leaving scenes with large unique backgrounds (e.g. `02_forest_path_panoramic_bg` 2880px):
```ts
this.events.on('shutdown', () => {
  // Dispose scene-specific large textures if not reused immediately
  // this.textures.remove('large_panoramic_bg');
});
```

---

## 4. Draw Call & Garbage Collection (GC) Optimization

### 4.1 Object Pooling (Particle & Token Recycling):
Avoid `new Sprite()` or `this.add.image()` inside high-frequency loops (e.g., celebratory star cascades, coin bursts, acorn hops).
Use Phaser Object Pool:
```ts
class StarParticlePool {
  private pool: Phaser.GameObjects.Image[] = [];

  constructor(private scene: Phaser.Scene, count: number = 30) {
    for (let i = 0; i < count; i++) {
      const star = scene.add.image(0, 0, 'icon_star').setVisible(false);
      this.pool.push(star);
    }
  }

  spawn(x: number, y: number) {
    const star = this.pool.find(s => !s.visible);
    if (!star) return;
    star.setPosition(x, y).setVisible(true).setAlpha(1).setScale(0.8);
    this.scene.tweens.add({
      targets: star,
      y: y - 60,
      alpha: 0,
      duration: 800,
      onComplete: () => star.setVisible(false),
    });
  }
}
```

### 4.2 Tween Reuse & Lifecycle Cleanup:
Always kill active tweens on scene shutdown to prevent memory leaks and zombie RAF callbacks:
```ts
this.events.on('shutdown', () => {
  this.tweens.killAll();
  this.time.removeAllEvents();
});
```
