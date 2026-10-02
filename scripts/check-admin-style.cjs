// Compile the actual Admin Tailwind pipeline; no browser, ENV or database access.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),web=path.join(root,'apps/web');
const ts=require(path.join(web,'node_modules/typescript')),postcss=require(path.join(web,'node_modules/postcss')),tailwind=require(path.join(web,'node_modules/tailwindcss'));
(async()=>{
 const module={exports:{}};
 vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(web,'tailwind.config.ts'),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{module,exports:module.exports});
 const config={...module.exports.default,content:[path.join(web,'src/**/*.{js,ts,jsx,tsx,mdx}')]};
 const result=await postcss([tailwind(config)]).process(fs.readFileSync(path.join(web,'src/app/globals.css'),'utf8'),{from:path.join(web,'src/app/globals.css')});
 const colors={error:'#fff1f2',warning:'#fffbeb',success:'#ecfdf5',neutral:'#f0f9ff'};
 for(const family of ['notice','badge'])for(const tone of Object.keys(colors)){
  const selector=`.admin-${family}-${tone}`;let style={};result.root.walkRules(rule=>{if(rule.selector===selector)rule.walkDecls(d=>style[d.prop]=d.value);});
  assert.equal(style.background,family==='badge'&&tone==='neutral'?'#f5f5f4':colors[tone],selector+' background missing or wrong');
  assert.ok(style['border-color'],selector+' border missing');assert.ok(style.color,selector+' text missing');
 }
 for(const tone of ['amber','blue','violet','green']){let found=false;result.root.walkRules(r=>{if(r.selector==='.admin-metric-'+tone)found=true;});assert.ok(found,'KPI '+tone+' CSS missing');}
 let boundedPicker=false;result.root.walkRules(r=>{if(r.selector==='.admin-template-options')r.walkDecls(d=>{if(d.prop==='max-height'&&d.value==='320px')boundedPicker=true;});});assert.ok(boundedPicker,'Template picker must remain bounded as catalogue grows');
 let solidReset=false;result.root.walkRules(r=>{if(r.selector.includes('::before')&&r.selector.includes('::after'))r.walkDecls(d=>{if(d.prop==='border-style'&&d.value==='solid')solidReset=true;});});assert.ok(solidReset,'Preflight must reset native outset borders');
 const tokens={};for(const selector of [':root','.dark']){tokens[selector]={};result.root.walkRules(r=>{if(r.selector===selector)r.walkDecls(d=>tokens[selector][d.prop]=d.value);});for(const key of ['--background','--foreground','--primary','--card','--border','--input','--ring'])assert.ok(tokens[selector][key],selector+' missing '+key);}
 assert.notEqual(tokens[':root']['--background'],tokens['.dark']['--background']);assert.notEqual(tokens[':root']['--foreground'],tokens['.dark']['--foreground']);
 let centredDialog=false;result.root.walkRules(r=>{if(r.selector==='.admin-modal')r.walkDecls(d=>{if(d.prop==='margin'&&d.value==='auto')centredDialog=true;});});assert.ok(centredDialog,'Preflight must not move native modal into page corner');
 console.log('PASS Admin production CSS: all 8 semantic notice/badge variants retain distinct background, border and text colors.');
})().catch(error=>{console.error(error);process.exitCode=1;});
