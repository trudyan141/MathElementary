const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {parse,select,getIndex}=require('./read-doc-log.cjs');
const entry=(id,meta,body)=>`<a id="${id}"></a>\n<!-- log-meta: ${JSON.stringify({taskId:id,features:['gallery'],ids:[],...meta})} -->\n## ${id}\n${body}\n`;
const text=entry('old-open',{eventDate:'2025-01-01',status:'open'},'gallery blocker')+entry('old-decision',{eventDate:'2025-02-01',status:'closed',decisionStatus:'active'},'gallery approved')+entry('recent',{eventDate:'2026-10-05',status:'closed'},'gallery current')+entry('retired',{eventDate:'2026-10-06',status:'historical'},'gallery retired')+'<a id="legacy"></a>\n### Snapshot without date\ngallery pending at old time\n';
const unrelated=entry('other',{eventDate:'2026-10-05',status:'open',features:['documentation']},'mentions gallery in body only');
assert(!select(parse(text+unrelated),text+unrelated,{feature:'gallery'}).entries.some(e=>e.anchor==='other'));
const index=parse(text);const result=select(index,text,{feature:'gallery',limit:1,since:'2026-10-01'});
assert.deepEqual(new Set(result.entries.map(e=>e.anchor)),new Set(['recent','old-open','old-decision']));
assert.equal(index.entries.find(e=>e.anchor==='legacy').status,'unknown');assert.equal(index.entries.find(e=>e.anchor==='legacy').eventDate,null);
assert.equal(select(index,text,{id:'not-a-real-id'}).entries.length,0);
assert.equal(select(index,text,{feature:'gallery',history:true,limit:1}).entries[0].anchor,'retired');
assert.throws(()=>parse(text+'<a id="recent"></a>'),/Duplicate/);
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'math-log-reader-')),file=path.join(dir,'index.json');
try{
 assert.equal(getIndex(text,file).rebuilt,true);assert.equal(getIndex(text,file,true).rebuilt,false);
 assert.throws(()=>getIndex(text+'changed',file,true),/stale/);assert.equal(getIndex(text+'changed',file).rebuilt,true);
 const corrupt=JSON.parse(fs.readFileSync(file));corrupt.entries[0].startLine=900;fs.writeFileSync(file,JSON.stringify(corrupt));assert.throws(()=>getIndex(text+'changed',file,true),/corrupt/);
 assert.equal(getIndex(text+'changed',file).rebuilt,true);assert.equal(getIndex(text+'changed',file,true).rebuilt,false);
 const branchText=entry('feature-only',{eventDate:'2026-10-06',status:'open'},'new feature')+text;
 getIndex(branchText,file);assert.deepEqual(getIndex(branchText,file,true).index,parse(branchText));
 getIndex(text,file);assert.deepEqual(getIndex(text,file,true).index,parse(text),'Switching back drops unrelated branch entries and restores line ranges');
 fs.writeFileSync(file,'<<<<<<< HEAD\n{}\n=======\n{}\n>>>>>>> branch\n');
 assert.equal(getIndex(text,file).rebuilt,true);assert.deepEqual(getIndex(text,file,true).index,parse(text),'Historical merge markers in cache are regenerated');
 fs.rmSync(file);assert.equal(getIndex(text,file).rebuilt,true,'Clean checkout has no cache');
 assert.throws(()=>getIndex(text+'<a id="recent"></a>',file),/Duplicate/,'Invalid source is never repaired or hidden');
 const long=entry('long',{eventDate:'2026-10-05',status:'closed'},Array.from({length:250},(_,i)=>i===180?'sr_001 regression':'evidence '+i).join('\n'));
 const excerpt=select(parse(long),long,{id:'sr_001',maxLines:12}).entries[0];assert.equal(excerpt.truncated,true);assert(excerpt.excerpt.includes('sr_001'));assert(excerpt.excerpt.split('\n').length<=12);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: relevant selection, historical exclusion, old open/active decisions, unknown legacy dates, stale/corrupt index, duplicate anchors and bounded ID excerpts.');
