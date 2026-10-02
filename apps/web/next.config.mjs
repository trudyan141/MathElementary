import './scripts/env.mjs';

process.env.WS_NO_BUFFER_UTIL = '1';
process.env.WS_NO_UTF_8_VALIDATE = '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Preserve old documentation/bookmarks while canonical App Router URLs omit /admin.
    return ['dashboard', 'games', 'curriculum', 'documents', 'exams', 'users', 'settings/voice'].map(path => ({
      source: `/admin/${path}/:rest*`, destination: `/${path}/:rest*`, permanent: false,
    }));
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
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
  },
};

export default nextConfig;

