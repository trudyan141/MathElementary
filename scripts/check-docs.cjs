const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {getIndex}=require('./read-doc-log.cjs');
const root=path.resolve(__dirname,'..'),skip=new Set(['.git','node_modules','.next','dist','.cache','.venv','__pycache__']);
const files=[];function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(e.isDirectory()&&!skip.has(e.name))walk(path.join(dir,e.name));else if(e.isFile()&&e.name.endsWith('.md'))files.push(path.join(dir,e.name));}}
walk(root);const errors=[];
const sha=t=>crypto.createHash('sha256').update(t).digest('hex');
const slug=t=>t.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu,'').replaceAll(' ','-');
const bodies=new Map(files.map(f=>[f,fs.readFileSync(f,'utf8')])),anchors=new Map();
for(const [file,text]of bodies){let fence=false;const seen=new Map(),ids=new Set([...text.matchAll(/<a\s+id="([^"]+)"/g)].map(m=>m[1]));for(const line of text.split('\n')){if(/^\s*(```|~~~)/.test(line)){fence=!fence;continue;}if(!fence&&/^#{1,6} /.test(line)){const s=slug(line.replace(/^#+ /,'')),n=seen.get(s)||0;seen.set(s,n+1);ids.add(s+(n?'-'+n:''));}}anchors.set(file,ids);}
for(const [file,text]of bodies){let fence=false;for(const [i,line]of text.split('\n').entries()){
 if(/^\s*(```|~~~)/.test(line)){fence=!fence;continue;}if(fence)continue;
 for(const match of line.matchAll(/\]\((<[^>]+>|[^\s)]+)(?:\s+"[^"]*")?\)/g)){
  const link=match[1].replace(/^<|>$/g,'');if(/^[a-z]+:\/\//i.test(link)||/^(mailto:|app:|codex:|data:)/.test(link)||/[{}]/.test(link))continue;
  const split=link.indexOf('#'),relative=split<0?link:link.slice(0,split),fragment=split<0?'':decodeURIComponent(link.slice(split+1));
  const target=relative?path.resolve(path.dirname(file),decodeURIComponent(relative)):file;
  const label=path.relative(root,file)+':'+(i+1);
  if(!fs.existsSync(target)){errors.push(`${label}: missing path ${link}`);continue;}
  if(fragment&&target.endsWith('.md')&&anchors.has(target)&&!anchors.get(target).has(fragment))errors.push(`${label}: missing anchor ${link}`);
 }
}}
const migration=JSON.parse(fs.readFileSync(path.join(root,'docs/documentation-migration-map.json'),'utf8'));
for(const row of migration.sources){
 const dst=path.join(root,row.destination),body=fs.readFileSync(dst,'utf8');
 if(!anchors.get(dst)?.has(row.anchor))errors.push(`Migration missing destination anchor: ${row.source}`);
 if(row.marker){const open=`<!-- preserved-source: ${row.marker} -->\n`,close=`<!-- /preserved-source: ${row.marker} -->`;const start=body.indexOf(open),end=body.indexOf(close,start+open.length);if(start<0||end<0||sha(body.slice(start+open.length,end))!==row.preservedBodyHash)errors.push(`Migration preserved body changed/missing: ${row.source}`);}
 for(const id of Object.values(Array.isArray(row.headings)?{}:row.headings)){if(!anchors.get(dst)?.has(id))errors.push(`Migration heading lost: ${row.source} → ${id}`);}
 if(['redirect-only','full-body-preserved','exact-appendix-duplicate'].includes(row.mode)&&row.source!=='docs/phases/phase-03-grade1-expansion/implementation-plan.md'&&fs.existsSync(path.join(root,row.source)))errors.push(`Retired duplicate source still exists: ${row.source}`);
}
// Retired docs may remain as historical provenance, but not as source/config consumers.
const retired=migration.sources.filter(r=>['redirect-only','full-body-preserved','exact-appendix-duplicate'].includes(r.mode)&&r.source!=='docs/phases/phase-03-grade1-expansion/implementation-plan.md').map(r=>r.source);
for(const base of ['apps/game/src','apps/web/src','packages','scripts']){
 const scan=dir=>{for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(e.isDirectory()&&!skip.has(e.name))scan(path.join(dir,e.name));else if(e.isFile()&&/\.(?:ts|tsx|js|cjs|mjs|py)$/.test(e.name)){const f=path.join(dir,e.name),s=fs.readFileSync(f,'utf8');for(const old of retired)if(s.includes(old))errors.push(`Retired doc still consumed by ${path.relative(root,f)}: ${old}`);}}};scan(path.join(root,base));
}
const cleanup=JSON.parse(fs.readFileSync(path.join(root,'docs/asset-version-cleanup-manifest.json'),'utf8'));
for(const item of cleanup.deleted){for(const file of [item.image,item.prompt])if(fs.existsSync(path.join(root,file)))errors.push(`Approved obsolete asset still exists: ${file}`);if(!fs.existsSync(path.join(root,item.replacement)))errors.push(`Missing retained replacement: ${item.replacement}`);}
for(const file of cleanup.held)if(!fs.existsSync(path.join(root,file)))errors.push(`Held dependency removed: ${file}`);
const agents=bodies.get(path.join(root,'AGENTS.md'));for(let n=1;n<=26;n++)if(!new RegExp(`(?:^|\\n)(?:## )?${n}\\. `).test(agents))errors.push(`Missing AGENTS rule ${n}`);
try{
 const text=fs.readFileSync(path.join(root,'docs/CHANGELOG.md'),'utf8'),file=path.join(root,'docs/changelog-index.json');
 // Local/CI cache is not tracked: rebuild for clean checkout or branch switch,
 // then strictly verify the generated file. Invalid source metadata still fails.
 getIndex(text,file);
 getIndex(text,file,true);
}catch(e){errors.push(e.message);}
for(const f of ['docs/README.md','docs/documentation-policy.md','router/AGENTS.md','.agents/skills/phase-workflow-navigator/SKILL.md'])if(!fs.readFileSync(path.join(root,f),'utf8').includes('docs:log'))errors.push(`Missing task log route: ${f}`);
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`PASS: ${files.length} Markdown paths/anchors, ${migration.sources.length} source coverage mappings, AGENTS 1–26 and fresh metadata index. No actual ENV files read.`);
