import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { Script } from 'node:vm';
export function offlineCachePlugin(resolveAsset = path => path.replace(/^\//, '')) {
  return { name: 'forest-offline-cache', apply: 'build', generateBundle(_options, bundle) {
    const publicDir = resolve(process.cwd(), 'public');
    const shared = JSON.parse(readFileSync(resolve(publicDir, 'assets/shared/asset-manifest.json')));
    const heroPaths=Object.fromEntries(Object.entries(shared.families.hero_characters.assets).filter(([id,a])=>id.startsWith('chibi_')&&/-idle(?:-v[0-9]+)?[.]png$/.test(a.path)).map(([id,a])=>[id,'/heroes/'+a.path.split('/heroes/')[1].split('/')[0]+'/']));
    const phase = JSON.parse(readFileSync(resolve(publicDir, 'assets/phase1/asset-manifest.json')));
    const files = new Set(), originals = new Map();
    function add(path) { const url = '/' + resolveAsset(path); files.add(url); originals.set(url, '/' + path); }
    function collect(value) {
      if (!value || typeof value !== 'object') return;
      if (value.status?.startsWith('rejected') || value.status?.startsWith('unused') || value.assetId?.includes('model_ref')) return;
      if (typeof value.path === 'string' && /\.(png|webp|svg|mp3)$/.test(value.path) && existsSync(resolve(publicDir, value.path))) add(value.path);
      Object.values(value).forEach(collect);
    }
    collect(shared.families); collect(phase.screens);
    const fonts = readdirSync(resolve(publicDir, 'assets/shared/fonts')).filter(name => /\.(css|ttf|woff2)$/.test(name))
      .map(name => { const path = 'assets/shared/fonts/' + name; add(path); return '/' + resolveAsset(path); });
    const bootSource = readFileSync(resolve(process.cwd(), 'src/scenes/loadingAssets.ts'), 'utf8');
    const bootPaths = [...bootSource.matchAll(/url: '([^']+)'/g)].map(match => match[1]);
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    const htmlImages = [...html.matchAll(/src="\/(assets\/[^"]+\.png)"/g)].map(match => match[1]);
    for (const path of [...bootPaths, ...htmlImages]) add(path);
    const boot = [...new Set([...bootPaths, ...htmlImages].map(path => '/' + resolveAsset(path)))];
    const icons = Object.keys(bundle).filter(key => /^assets\/media\/icon-.*\.png$/.test(key)).map(key => '/' + key);
    icons.forEach(url => files.add(url));
    const shell = ['/', '/index.html', '/manifest.webmanifest', '/favicon.ico', ...icons, ...fonts, ...boot,
      ...Object.keys(bundle).filter(key => /\.(js|css)$/.test(key)).map(key => '/' + key)];
    const revision = createHash('sha256');
    for (const item of Object.values(bundle)) revision.update(item.type === 'chunk' ? item.code : String(item.source));
    revision.update(readFileSync(resolve(process.cwd(), 'index.html')));
    const cacheName = 'math-kids-shell-' + revision.digest('hex').slice(0, 16);
    // Persistent blobs are content-addressed. No skipWaiting: old tabs keep their worker/shell.
    const source = `const CACHE=${JSON.stringify(cacheName)},ASSET_CACHE='math-kids-assets-v2',SHELL=${JSON.stringify([...new Set(shell)])},ART=${JSON.stringify([...files])},ORIGINALS=${JSON.stringify(Object.fromEntries(originals))};
const STATIC=[...new Set([...ART,...SHELL.filter(url=>url.startsWith('/assets/')&&url.endsWith('.js'))])],artSet=new Set(STATIC),shellSet=new Set(SHELL);
self.addEventListener('install',event=>event.waitUntil((async()=>{const shell=await caches.open(CACHE),assets=await caches.open(ASSET_CACHE);await shell.addAll(SHELL.filter(url=>!artSet.has(url)));async function store(url){if(await assets.match(url))return;const response=await fetch(url);if(!response.ok)throw new Error('Shell resource unavailable');await assets.put(url,response);}for(const url of SHELL.filter(url=>artSet.has(url)))await store(url);
// One-time legacy migration: preserve offline coverage of previously visited/warmed art.
// If fetching the new format fails, installation fails and the old worker/cache stays active.
const legacyKeys=(await caches.keys()).filter(key=>key.startsWith('math-kids-')&&key!==CACHE&&key!==ASSET_CACHE);for(const key of legacyKeys){const legacy=await caches.open(key);const saved=await legacy.match('/__asset-revisions');const prior=saved?await saved.clone().json():{};const byOriginal=new Map(Object.entries(prior).map(([url,original])=>[original,url]));for(const url of ART){if(await assets.match(url))continue;const old=ORIGINALS[url];if(old&&(await legacy.match(old)||await assets.match(byOriginal.get(old)||old)))await store(url);}}await shell.put('/__asset-revisions',new Response(JSON.stringify(ORIGINALS),{headers:{'Content-Type':'application/json'}}));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('math-kids-')&&key!==CACHE&&key!==ASSET_CACHE).map(key=>caches.delete(key)));const assets=await caches.open(ASSET_CACHE);if(assets.keys){const retained=new Set(STATIC);for(const request of await assets.keys()){if(!retained.has(new URL(request.url).pathname))await assets.delete(request);}}await self.clients.claim();})()));
function cacheable(request){const url=new URL(request.url);return request.method==='GET'&&url.origin===self.location.origin&&!url.pathname.startsWith('/api/')&&(artSet.has(url.pathname)||shellSet.has(url.pathname));}
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url);if(request.mode==='navigate'&&url.origin===self.location.origin&&!url.pathname.startsWith('/api/')){event.respondWith(fetch(request).catch(()=>caches.open(CACHE).then(cache=>cache.match('/index.html'))));return;}if(!cacheable(request))return;event.respondWith((async()=>{const cache=await caches.open(artSet.has(url.pathname)?ASSET_CACHE:CACHE),stored=await cache.match(url.pathname);if(stored)return stored;const response=await fetch(request);if(response.ok&&response.type!=='opaque')try{await cache.put(url.pathname,response.clone());}catch{}return response;})());});
const warming=new Map();
self.addEventListener('message',event=>{if(event.data?.type!=='WARM_FOREST')return;const hero=event.data.heroId,heroPaths=${JSON.stringify(heroPaths)};if(!heroPaths[hero])return;if(warming.has(hero)){event.waitUntil(warming.get(hero));return;}const task=(async()=>{const cache=await caches.open(ASSET_CACHE),urls=ART.filter(url=>{const path=ORIGINALS[url]||url;return !path.includes('/heroes/')||path.includes(heroPaths[hero])||/-selection-(blink|greet)-v[0-9]+[.]webp$/.test(path)||/-(idle|blink|greet)(-v[0-9]+)?[.]png$/.test(path);});let loaded=0;for(const url of urls){try{if(!await cache.match(url)){const response=await fetch(url,{credentials:'omit'});if(!response.ok)continue;await cache.put(url,response);}loaded++;}catch{}}event.source?.postMessage({type:'FOREST_CACHE',heroId:hero,ready:loaded===urls.length,loaded,total:urls.length});})().finally(()=>warming.delete(hero));warming.set(hero,task);event.waitUntil(task);});`;
    new Script(source, { filename: 'sw.js' });
    this.emitFile({ type: 'asset', fileName: 'sw.js', source });
  } };
}
