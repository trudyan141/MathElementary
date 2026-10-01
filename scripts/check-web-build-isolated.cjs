// Production compile in a disposable source mirror; never copies/reads ENV or touches running .next.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawnSync}=require('node:child_process');
const root=process.cwd(),mirror=fs.mkdtempSync(path.join(os.tmpdir(),'math-kids-voice-build-'));
const target=path.join(mirror,'apps/web');fs.mkdirSync(target,{recursive:true});
const allowed=p=>!p.split(path.sep).some(part=>part==='node_modules'||part.startsWith('.env')||part==='.next');
for(const file of ['src','scripts','package.json','tsconfig.json','next-env.d.ts','next.config.mjs','next.config.js','tailwind.config.ts','postcss.config.js']){
 const source=path.join(root,'apps/web',file);if(fs.existsSync(source))fs.cpSync(source,path.join(target,file),{recursive:true,filter:allowed});
}
fs.mkdirSync(path.join(mirror,'docs'),{recursive:true});fs.copyFileSync(path.join(root,'docs/seed-levels-phase1.json'),path.join(mirror,'docs/seed-levels-phase1.json'));
fs.mkdirSync(path.join(mirror,'packages'),{recursive:true});fs.cpSync(path.join(root,'packages/shared-types'),path.join(mirror,'packages/shared-types'),{recursive:true,filter:allowed});
fs.symlinkSync(path.join(root,'apps/web/node_modules'),path.join(target,'node_modules'),'dir');
const result=spawnSync(process.execPath,[path.join(root,'apps/web/node_modules/next/dist/bin/next'),'build'],{cwd:target,stdio:'inherit',env:{...process.env,DATABASE_URL:'',VOICE_WORKER_URL:'',NEXT_TELEMETRY_DISABLED:'1'}});
fs.rmSync(mirror,{recursive:true,force:true});process.exitCode=result.status === null ? 1 : result.status;
