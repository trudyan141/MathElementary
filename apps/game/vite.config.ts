import { defineConfig } from 'vite';
import { offlineCachePlugin } from './offline-cache-plugin.mjs';
import { assetOptimizationPlugin } from './asset-optimization-plugin.mjs';
const optimizedAssets = assetOptimizationPlugin();

export default defineConfig({
  plugins:[optimizedAssets.plugin, offlineCachePlugin(optimizedAssets.resolveUrl)],
  build: { rollupOptions: { input: {game:'index.html',preview:'preview.html'}, output: { manualChunks: { 'phaser-engine': ['phaser'] } } } },
  server: {
    port: 5174,
    host: true,
    proxy: { '/api': { target: 'http://localhost:3000', changeOrigin: false } },
  },
  define: {
    CANVAS_RENDERER: JSON.stringify(true),
    WEBGL_RENDERER: JSON.stringify(false),
  },
});
