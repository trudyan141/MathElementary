// Next dev servers in the same checkout share .next, even on different ports.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const lock = join(tmpdir(), `math-web-dev-${createHash('sha256').update(root).digest('hex').slice(0, 16)}`);
try {
  mkdirSync(lock);
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  const owner = Number(readFileSync(join(lock, 'pid'), 'utf8'));
  if (!Number.isSafeInteger(owner) || owner < 1) throw new Error('Invalid dev lock; stop all Web servers before removing it.');
  let alive = true;
  try { process.kill(owner, 0); } catch (error) { if (error.code === 'ESRCH') alive = false; else throw error; }
  if (alive) {
    console.error('Web dev is already running for this checkout. Reuse its port or stop it first; a second server would corrupt the shared .next cache.');
    process.exit(1);
  }
  rmSync(lock, { recursive: true });
  mkdirSync(lock);
}
writeFileSync(join(lock, 'pid'), String(process.pid));
const release = () => rmSync(lock, { recursive: true, force: true });
process.on('exit', release);
const require = createRequire(import.meta.url);
const child = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'dev', ...process.argv.slice(2)], { cwd: root, stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.on('error', error => { console.error(error.message); process.exit(1); });
child.on('exit', (code, signal) => process.exit(code ?? (signal === 'SIGINT' ? 130 : 1)));
