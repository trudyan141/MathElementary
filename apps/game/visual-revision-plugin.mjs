import {createHash} from 'node:crypto';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {resolve,relative} from 'node:path';

/** Hash only public art and allowlisted code. Never inspect environment files. */
export function createVisualRevision(root){
  const roots=[resolve(root,'src'),resolve(root,'public/assets'),resolve(root,'../../packages/shared-types/src')];
  const signatures=new Map();
  const relevant=file=>!file.split('/').pop().startsWith('.env')&&roots.some(dir=>file.startsWith(dir+'/'))&&/\.(?:ts|tsx|js|mjs|json|css|png|webp|svg|ttf|woff2?)$/.test(file);
  function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{const p=resolve(dir,entry.name);return entry.isDirectory()?files(p):relevant(p)?[p]:[];});}
  function revision(){
    const hash=createHash('sha256');
    for(const file of [...roots.flatMap(files),...['preview.html','vite.config.ts','asset-optimization-plugin.mjs','visual-revision-plugin.mjs'].map(name=>resolve(root,name))].sort()){
      const stat=statSync(file),signature=stat.size+':'+stat.mtimeMs,previous=signatures.get(file);
      const digest=previous?.signature===signature?previous.digest:createHash('sha256').update(readFileSync(file)).digest('hex');
      signatures.set(file,{signature,digest});hash.update(relative(root,file));hash.update(digest);
    }
    return hash.digest('hex').slice(0,24);
  }
  return {revision,roots,relevant};
}

export function visualRevisionPlugin(){
  const id='virtual:game-visual-revision',resolved='\0'+id;
  const {revision,roots,relevant}=createVisualRevision(process.cwd());
  return {name:'game-visual-revision',enforce:'pre',
    resolveId(source){if(source===id)return resolved;},
    load(source){if(source===resolved)return 'export const revision='+JSON.stringify(revision())+';';},
    configureServer(server){
      server.watcher.add(roots);
      // Public assets have no module importer: explicitly invalidate the revision on art changes.
      const refresh=file=>{if(!relevant(file))return;const module=server.moduleGraph.getModuleById(resolved);if(!module)return;server.moduleGraph.invalidateModule(module);server.ws.send({type:'update',updates:[{type:'js-update',path:module.url,acceptedPath:module.url,timestamp:Date.now()}]});};
      server.watcher.on('add',refresh);server.watcher.on('unlink',refresh);server.watcher.on('change',refresh);
      server.httpServer?.once('close',()=>{server.watcher.off('add',refresh);server.watcher.off('unlink',refresh);server.watcher.off('change',refresh);});
    },
  };
}
