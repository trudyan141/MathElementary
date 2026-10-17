import './scripts/env.mjs';
import {fileURLToPath} from 'node:url';
import {createVisualRevision} from '../game/visual-revision-plugin.mjs';
import {createTemplateDependencies} from '../game/template-visual-dependencies.mjs';

const gameVisual=createVisualRevision(fileURLToPath(new URL('../game/',import.meta.url)));

process.env.WS_NO_BUFFER_UTIL = '1';
process.env.WS_NO_UTF_8_VALIDATE = '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Preserve old documentation/bookmarks while canonical App Router URLs omit /admin.
    return ['dashboard', 'games', 'maps', 'curriculum', 'documents', 'exams', 'users', 'settings/voice'].map(path => ({
      source: `/admin/${path}/:rest*`, destination: `/${path}/:rest*`, permanent: false,
    }));
  },
  webpack: (config, { isServer, webpack }) => {
    if (isServer) {
      // Only production/server code needs the build fingerprint. Dev APIs read
      // the live allowlisted source; browser code uses backend metadata + Canvas evidence.
      config.plugins.push(new webpack.DefinePlugin({GAME_GALLERY_VISUAL_REVISION:JSON.stringify(gameVisual.revision()),GAME_GALLERY_DEPENDENCIES:JSON.stringify(createTemplateDependencies(fileURLToPath(new URL('../game/',import.meta.url))).all())}));
      config.externals = config.externals || [];
      config.externals.push({
        bufferutil: 'commonjs bufferutil',
        'utf-8-validate': 'commonjs utf-8-validate',
      });
    }
    return config;
  },
  experimental: {
    serverComponentsExternalPackages: ['ws', 'bufferutil', 'utf-8-validate'],
    outputFileTracingExcludes: {
      '*': [
        'docs/**',
        './docs/**',
        '../../docs/**',
        'scripts/**',
        './scripts/**',
        '../../scripts/**',
        'tests/**',
        './tests/**',
        '../../tests/**',
        '.local/**',
        './.local/**',
        '../../.local/**',
      ],
    },
  },
};

export default nextConfig;
