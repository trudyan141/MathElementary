const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ts=require('../apps/game/node_modules/typescript'),root=path.resolve(__dirname,'..');
function environment(initial=new Map()){
 const cache=new Map(),storage=initial,ls={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 function load(file){if(cache.has(file))return cache.get(file);const module={exports:{}};const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 vm.runInNewContext(code,{module,exports:module.exports,require:id=>load(path.resolve(path.dirname(file),id)+'.ts'),localStorage:ls,Date,console},{filename:file});cache.set(file,module.exports);return module.exports;}
 return {storage,load,ls};
}
const env=environment(),{ProfileRoster}=env.load(root+'/apps/game/src/services/profileRoster.ts'),{newChildProfile,GUEST_PARENT_ID}=env.load(root+'/packages/shared-types/src/profiles.ts');
let roster=new ProfileRoster();assert.equal(roster.list().length,0);
for(let i=0;i<3;i++)roster.put(newChildProfile('guest-'+i,GUEST_PARENT_ID,'chibi_miu_cat','Miu '+i));
assert.throws(()=>roster.put(newChildProfile('fourth',GUEST_PARENT_ID,'chibi_dino','Dino')));
let first=roster.select('guest-0');first={...first,totalAcorns:42,completedLevels:['nf_001'],inventory:['cape_red_star']};roster.put(first);roster.select('guest-1');assert.equal(roster.active().totalAcorns,0);assert.equal(roster.active().completedLevels.length,0);
roster=new ProfileRoster();assert.equal(roster.active().childId,'guest-1');roster.select('guest-0');assert.equal(roster.active().totalAcorns,42);
roster.remove('guest-0');assert.equal(roster.list().length,2);assert.equal(roster.put(first),false,'Deleted progress cannot be resurrected by a delayed response');roster.put(newChildProfile('replacement',GUEST_PARENT_ID,'chibi_bo_superman','Bo mới'));assert.equal(roster.select('replacement').totalAcorns,0);
roster.scope('google-A');assert.equal(roster.list().length,0);const cloud=newChildProfile('cloud-A','google-A','chibi_dino','Bạn A');roster.replaceCloud('google-A',[cloud]);roster.select('cloud-A');roster.scope('google-B');assert.equal(roster.list().length,0);roster.scope(GUEST_PARENT_ID);assert.equal(roster.list().length,3);
roster.replaceCloud('google-A',[]);assert.equal(roster.put(cloud),false,'Remote deletion has a tombstone on this device');
assert.throws(()=>roster.replaceCloud('google-B',[cloud]),'Foreign account data is rejected');
const legacy=environment(new Map([['math_kids_active_child_profile',JSON.stringify(first)]]));const Old=legacy.load(root+'/apps/game/src/services/profileRoster.ts').ProfileRoster;let old=new Old();assert.equal(old.list().length,1);assert.equal(old.active().totalAcorns,42);old=new Old();assert.equal(old.list().length,1);assert.equal(old.active().childId,first.childId);assert.ok(legacy.storage.has('math_kids_active_child_profile_backup'));
const malformed=environment(new Map([['math_kids_active_child_profile','{broken']]));const Bad=malformed.load(root+'/apps/game/src/services/profileRoster.ts').ProfileRoster;assert.throws(()=>new Bad());assert.equal(malformed.storage.get('math_kids_active_child_profile'),'{broken');
console.log('PASS: three isolated saves, duplicate model, clean creation, restart/resume, delete/replacement/tombstones, account isolation, legacy idempotent migration and malformed-data preservation.');

const quota=environment(),QuotaRoster=quota.load(root+'/apps/game/src/services/profileRoster.ts').ProfileRoster,q=new QuotaRoster();q.put(newChildProfile('kept',GUEST_PARENT_ID,'chibi_dino','Dino'));q.select('kept');const disk=quota.storage.get('math_kids_profile_roster_v1');const writer=quota.ls.setItem;quota.ls.setItem=()=>{throw new Error('quota');};assert.throws(()=>q.remove('kept'));assert.equal(q.list().length,1);assert.equal(q.active().childId,'kept');assert.equal(quota.storage.get('math_kids_profile_roster_v1'),disk);assert.throws(()=>q.put(newChildProfile('not-saved',GUEST_PARENT_ID,'chibi_miu_cat','Miu')));assert.equal(q.list().length,1);quota.ls.setItem=writer;
const other=new QuotaRoster();other.put(newChildProfile('second',GUEST_PARENT_ID,'chibi_miu_cat','Miu'));q.put(newChildProfile('third',GUEST_PARENT_ID,'chibi_bo_superman','Bo'));assert.equal(q.list().length,3);assert.throws(()=>other.put(newChildProfile('fourth',GUEST_PARENT_ID,'chibi_dino','Dino')));
console.log('PASS: failed storage commit rolls roster back; sibling-tab slot creation is retained and sequential fourth creation rejected.');
