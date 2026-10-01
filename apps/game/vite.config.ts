import { defineConfig } from 'vite';
import { offlineCachePlugin } from './offline-cache-plugin.mjs';

export default defineConfig({
  plugins:[offlineCachePlugin()],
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
