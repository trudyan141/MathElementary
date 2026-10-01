import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { GAME_TITLE, GAME_DESCRIPTION } from '../../packages/shared-types/src/branding.ts';

// Build-only derivatives. Originals, dimensions, frames and canonical IDs stay intact.
export function assetOptimizationPlugin() {
  const urls = new Map(), assets = [];
  let iconHtml = '';
  const resolveUrl = url => urls.get(url.replace(/^\//, '')) || url.replace(/^\//, '');
  const rewrite = code => code.replace(/(['"])(\/?assets\/[^'"\s]+\.(?:png|svg|mp3|ttf|css))\1/g, (_all, quote, url) =>
    quote + (url.startsWith('/') ? '/' : '') + resolveUrl(url) + quote);
  return {
    resolveUrl,
    plugin: {
      name: 'verified-lossless-assets', enforce: 'post', apply: 'build',
      async buildStart() {
        urls.clear(); assets.length = 0;
        const publicDir = resolve(process.cwd(), 'public');
        function walk(dir) { return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
          const path = resolve(dir, entry.name);
          return entry.isDirectory() ? walk(path) : /\.(png|svg|mp3)$/.test(entry.name) ? [path] : [];
        }); }
        // Bound encoder concurrency/native memory; no lossy conversion or resampling.
        sharp.concurrency(1);
        const encoderCache = resolve(process.cwd(), 'node_modules/.cache/lossless-assets-v1');
        mkdirSync(encoderCache, { recursive: true });
        for (const path of walk(resolve(publicDir, 'assets'))) {
          const original = readFileSync(path);
          if (!path.endsWith('.png')) {
            const output = 'assets/media/' + createHash('sha256').update(original).digest('hex').slice(0, 16) + '.' + path.split('.').at(-1);
            urls.set(path.slice(publicDir.length + 1), output);
            this.emitFile({ type: 'asset', fileName: output, source: original });
            continue;
          }
          const { data: before, info } = await sharp(original).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
          const cacheFile = resolve(encoderCache, createHash('sha256').update(original).digest('hex') + '.webp');
          const webp = existsSync(cacheFile) ? readFileSync(cacheFile) : await sharp(original).webp({ lossless: true, effort: 4 }).toBuffer();
          if (!existsSync(cacheFile)) writeFileSync(cacheFile, webp);
          const { data: after, info: afterInfo } = await sharp(webp).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
          if (info.width !== afterInfo.width || info.height !== afterInfo.height || before.length !== after.length)
            this.error('Lossless asset dimensions changed: ' + path);
          for (let i = 0; i < before.length; i += 4) {
            if (before[i + 3] !== after[i + 3] || (before[i + 3] &&
                (before[i] !== after[i] || before[i + 1] !== after[i + 1] || before[i + 2] !== after[i + 2])))
              this.error('Lossless asset visible pixels changed: ' + path);
          }
          const useWebp = webp.length < original.length;
          const bytes = useWebp ? webp : original;
          const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
          const source = path.slice(publicDir.length + 1);
          const output = `assets/media/${hash}.${useWebp ? 'webp' : 'png'}`;
          if (!assets.some(asset => asset.output === output)) this.emitFile({ type: 'asset', fileName: output, source: bytes });
          urls.set(source, output);
          assets.push({ source, output, originalBytes: original.length, bytes: bytes.length,
            width: info.width, height: info.height, verifiedVisiblePixels: true });
        }
        const fontDir = resolve(publicDir, 'assets/shared/fonts');
        for (const name of readdirSync(fontDir).filter(name => name.endsWith('.ttf'))) {
          const bytes = readFileSync(resolve(fontDir, name));
          const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
          const output = `assets/media/${hash}.ttf`;
          urls.set('assets/shared/fonts/' + name, output);
          this.emitFile({ type: 'asset', fileName: output, source: bytes });
        }
        const css = readFileSync(resolve(fontDir, 'fonts.css'), 'utf8').replace(/url\(\.\/([^)]*)\)/g,
          (_all, name) => 'url(/' + resolveUrl('assets/shared/fonts/' + name) + ')');
        const cssOutput = 'assets/media/' + createHash('sha256').update(css).digest('hex').slice(0, 16) + '.css';
        urls.set('assets/shared/fonts/fonts.css', cssOutput);
        this.emitFile({ type: 'asset', fileName: cssOutput, source: css });
        // Technical icon sizes from canonical Nene art; no new composition/game sprite.
        const nene = readFileSync(resolve(publicDir, 'assets/shared/characters/nene/nene-idle.png'));
        const icons = new Map();
        for (const size of [16, 32, 48, 180, 192, 512]) {
          // A 56% square fits completely inside the maskable 80%-diameter safe circle.
          // Đối với favicon (16, 32, 48), vẽ Nene chiếm 88% và nền TRONG SUỐT (transparent) hoàn toàn để tab browser sạch sẽ.
          const isFavicon = size <= 48;
          const content = Math.floor(size * (size >= 192 ? 0.56 : isFavicon ? 0.88 : 0.7));
          const sprite = await sharp(nene).trim().resize(content, content, { fit: 'inside' }).png().toBuffer();
          const background = isFavicon
            ? { r: 0, g: 0, b: 0, alpha: 0 }
            : (size === 180 ? { r: 0, g: 0, b: 0, alpha: 0 } : '#FFF3E0');
          const bytes = await sharp({ create: { width: size, height: size, channels: 4, background } })
            .composite([{ input: sprite, gravity: 'centre' }]).png().toBuffer();
          const output = 'assets/media/icon-' + createHash('sha256').update(bytes).digest('hex').slice(0, 16) + '.png';
          icons.set(size, { src: '/' + output, bytes });
          this.emitFile({ type: 'asset', fileName: output, source: bytes });
        }
        const icoHeader = Buffer.alloc(6 + 3 * 16); icoHeader.writeUInt16LE(1, 2); icoHeader.writeUInt16LE(3, 4);
        let icoOffset = icoHeader.length;
        for (const [index, size] of [16, 32, 48].entries()) {
          const offset = 6 + index * 16, bytes = icons.get(size).bytes;
          icoHeader[offset] = size; icoHeader[offset + 1] = size; icoHeader.writeUInt16LE(1, offset + 4);
          icoHeader.writeUInt16LE(32, offset + 6); icoHeader.writeUInt32LE(bytes.length, offset + 8);
          icoHeader.writeUInt32LE(icoOffset, offset + 12); icoOffset += bytes.length;
        }
        this.emitFile({ type: 'asset', fileName: 'favicon.ico', source: Buffer.concat([icoHeader, ...[16, 32, 48].map(size => icons.get(size).bytes)]) });
        iconHtml = `<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" sizes="32x32" href="${icons.get(32).src}"><link rel="apple-touch-icon" sizes="180x180" href="${icons.get(180).src}">`;
        const manifest = JSON.parse(readFileSync(resolve(publicDir, 'manifest.webmanifest'), 'utf8'));
        manifest.name = manifest.short_name = GAME_TITLE; manifest.description = GAME_DESCRIPTION;
        manifest.icons = [192, 512].map(size => ({ src: icons.get(size).src, sizes: `${size}x${size}`, type: 'image/png', purpose: 'any maskable' }));
        this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: JSON.stringify(manifest) });
        this.emitFile({ type: 'asset', fileName: 'performance-assets.json', source: JSON.stringify({
          originalBytes: assets.reduce((sum, asset) => sum + asset.originalBytes, 0),
          bytes: assets.reduce((sum, asset) => sum + asset.bytes, 0), assets,
        }, null, 2) });
      },
      transform(code, id) {
        if (!id.includes('/src/') && !id.includes('/public/assets/')) return null;
        const result = rewrite(code);
        return result === code ? null : { code: result, map: null };
      },
      transformIndexHtml: { order: 'post', handler: html => rewrite(html).replace('</head>', iconHtml + '</head>') },
    },
  };
}
