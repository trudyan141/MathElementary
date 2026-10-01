import env from '@next/env';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

process.env.WS_NO_BUFFER_UTIL = '1';
process.env.WS_NO_UTF_8_VALIDATE = '1';

const webDir = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const rootDir = path.resolve(fileURLToPath(new URL('../../..', import.meta.url)));

// Load from apps/web first (where .env.local lives)
delete process.env.__NEXT_PROCESSED_ENV;
const webEnv = env.loadEnvConfig(webDir, true);
Object.assign(process.env, webEnv.combinedEnv);

// Also fill in from root if anything is missing
delete process.env.__NEXT_PROCESSED_ENV;
const rootEnv = env.loadEnvConfig(rootDir, true);
for (const [key, val] of Object.entries(rootEnv.combinedEnv)) {
  if (!process.env[key]) {
    process.env[key] = val;
  }
}
