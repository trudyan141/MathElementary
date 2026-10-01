import env from '@next/env';
import {fileURLToPath} from 'node:url';
env.loadEnvConfig(fileURLToPath(new URL('../../../',import.meta.url)),process.env.NODE_ENV!=='production');
