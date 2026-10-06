import {createHash} from 'node:crypto';
import {readFileSync,existsSync,readdirSync,statSync} from 'node:fs';
import {resolve,relative,dirname} from 'node:path';

const scenes={'03':'TapCountScene','03A':'DragDropScene','03B':'NumberLineScene','03C':'CompareBalanceScene','03D':'SortingEggsScene','03E':'MissingNumberScene','03F':'PuzzleGateScene','03G':'FriendlyBossScene','03N':'SelectExtremeScene','03O':'CountCompositeScene','03P':'CountCategoryScene','03Q':'CountLifeShapesScene','03R':'MatchGroupsScene','03S':'MatchPictureSumScene',BossRun:'ForestBossRunScene'};
for(const id of ['03H','03I','03J','03K','03L','03M','03EPlus','03GPlus'])scenes[id]='Phase3GamesScene';
const hash=value=>createHash('sha256').update(value).digest('hex');
/** Explicit renderer roots plus transitive local imports; never traverse ENV or node_modules. */
export function createTemplateDependencies(root){
 const cache=new Map(),digests=new Map();
 function digest(file){const s=statSync(file),sig=s.size+':'+s.mtimeMs,old=digests.get(file);if(old?.sig===sig)return old.hash;const value=hash(readFileSync(file));digests.set(file,{sig,hash:value});return value;}
 function read(file){const s=statSync(file),sig=s.size+':'+s.mtimeMs,old=cache.get(file);if(old?.sig===sig)return old;const text=readFileSync(file),value={sig,text:text.toString(),hash:hash(text)};cache.set(file,value);return value;}
 function walk(file,seen){if(seen.has(file)||!existsSync(file)||!/\.(ts|tsx|js|mjs|json|css)$/.test(file))return;seen.add(file);
  // Registry content is hashed only for assets actually referenced, not as one global manifest.
  if(file.endsWith('asset-manifest.json'))return;
  const source=read(file).text;
  for(const match of source.matchAll(/(?:from\s*|import\s*\(|import\s*)['"]([^'"]+)['"]/g)){
   if(!match[1].startsWith('.'))continue;
   const base=resolve(dirname(file),match[1]);
   if(base===resolve(root,'src/main')||base===resolve(root,'src/main.ts'))continue;
   const dependency=[base,...['.ts','.tsx','.js','.mjs','.json','/index.ts'].map(ext=>base+ext)].find(p=>existsSync(p)&&statSync(p).isFile());
   if(dependency)walk(dependency,seen);
  }
 }
 function assets(){const path=resolve(root,'public/assets/shared/asset-manifest.json'),manifest=JSON.parse(read(path).text),result={};
  for(const family of Object.values(manifest.families))for(const [key,asset] of Object.entries(family.assets||{})){const file=resolve(root,'public',asset.path);if(existsSync(file))result[key]={path:asset.path,hash:digest(file),definition:hash(JSON.stringify(asset))};}
  return result;
 }
 function fonts(dir,result){if(!existsSync(dir))return;for(const entry of readdirSync(dir,{withFileTypes:true})){const p=resolve(dir,entry.name);if(entry.isDirectory())fonts(p,result);else if(/\.(ttf|woff2?)$/.test(p))result[relative(root,p)]=digest(p);}}
 function snapshot(screen){const seen=new Set(),unknown=!scenes[screen]||!existsSync(resolve(root,'src/scenes/'+scenes[screen]+'.ts'));
  walk(resolve(root,'src/scenes/'+(scenes[screen]||'LessonScene')+'.ts'),seen);
  // Preview bootstrap is a common rendering dependency; main scene registry is not all renderers.
  walk(resolve(root,'src/preview-entry.ts'),seen);
  if(screen==='BossRun'||screen==='03GPlus')for(const scene of new Set(Object.values(scenes)))walk(resolve(root,'src/scenes/'+scene+'.ts'),seen);
  const code={},ids=new Set(['chibi_bo_superman','chibi_bo_superman_think','chibi_bo_superman_celebrate','chibi_bo_superman_encourage']),direct={};
  const registry=assets();
  for(const file of [...seen].sort()){
   if(file.endsWith('asset-manifest.json'))continue;
   const value=read(file);code[relative(root,file)]=value.hash;
   for(const match of value.text.matchAll(/['"`]([^'"`\n]+)['"`]/g)){
    if(registry[match[1]]){ids.add(match[1]);for(const id of Object.keys(registry))if(id.startsWith(match[1]+'_'))ids.add(id);}
    if(match[1].endsWith('_'))for(const id of Object.keys(registry))if(id.startsWith(match[1]))ids.add(id);
    if(match[1].startsWith('assets/')&&!match[1].includes('${')){const p=resolve(root,'public',match[1]);if(existsSync(p)&&statSync(p).isFile())direct[match[1]]=digest(p);}
   }
  }
  const art=Object.fromEntries([...ids].sort().map(id=>[id,registry[id]])),font={};fonts(resolve(root,'public/assets'),font);
  // main config affects Canvas sizing/rendering; exclude the imported scene inventory from this hash.
  const main=read(resolve(root,'src/main.ts')).text;
  for(const match of main.matchAll(/import\s*['"]([^'"]+\.css)['"]/g)){const file=resolve(root,'src',match[1]);if(existsSync(file))code[relative(root,file)]=read(file).hash;}
  const packageFile=resolve(root,'package.json');if(existsSync(packageFile)){const dependencies=JSON.parse(read(packageFile).text).dependencies||{};code['package.json#render-dependencies']=hash(JSON.stringify(Object.fromEntries(Object.entries(dependencies).filter(([name])=>name==='phaser'||name.startsWith('@fontsource/')))));}
  code['src/main.ts#canvas-config']=hash(main.slice(main.indexOf('export const gameConfig'),main.indexOf('  scene: [')));
  for(const name of ['preview.html','vite.config.ts','asset-optimization-plugin.mjs','template-visual-dependencies.mjs'])if(existsSync(resolve(root,name)))code[name]=read(resolve(root,name)).hash;
  return {code,art,direct,font,registry,unknown};
 }
 return {snapshot,all:()=>Object.fromEntries(Object.keys(scenes).map(screen=>[screen,snapshot(screen)]))};
}
