import type { Config } from 'tailwindcss';
export default { content: ['./src/app/(admin)/settings/voice/**/*.{ts,tsx}'], corePlugins: { preflight: false }, theme: { extend: {} }, plugins: [] } satisfies Config;
