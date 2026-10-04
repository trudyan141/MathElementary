import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ensureAdditionAdminCatalog,ensureAdditionRegionOpen} from '../apps/web/src/lib/addition-admin-catalog';
import {compileVersion} from '../apps/web/src/lib/content';
import {ADDITION_LEVELS} from '../packages/shared-types/src/addition-island';
class Bank {
 rows=new Map<string,any>();versions=new Map<string,any[]>();placements=new Set<string>();sql:string[]=[];connections=0;fail=false;regionActive=false;
 async query(sql:string){this.sql.push(sql);if(sql.startsWith('UPDATE game_region_catalogs')&&[...this.rows].some(([id,row])=>row.lifecycle_status==='published'&&this.placements.has(id)))this.regionActive=true;return {rows:[...this.rows].map(([blueprint_id,row])=>({blueprint_id,...row})),rowCount:this.rows.size};}
 async connect(){this.connections++;let snapshot:any;const bank=this;return {release(){},async query(sql:string,args:any[]=[]){bank.sql.push(sql);
 if(sql.includes('INSERT INTO game_region_catalogs'))bank.regionActive=true;
 if(sql==='BEGIN')snapshot=[new Map(bank.rows),new Map(bank.versions),new Set(bank.placements)];
 if(sql==='ROLLBACK')[bank.rows,bank.versions,bank.placements]=snapshot;
 if(sql.includes('INSERT INTO game_blueprints(')){const id=args[0];if(bank.rows.has(id))return {rows:[],rowCount:0};bank.rows.set(id,{lifecycle_status:'published',active_version_id:args[2],source_type:'prebuilt_sgk'});return {rows:[{blueprint_id:id}],rowCount:1};}
 if(sql.includes('INSERT INTO game_blueprint_versions(')){if(bank.fail)throw Error('test write failure');bank.versions.set(args[1],args);}
 if(sql.includes('SELECT b.lifecycle_status'))return {rows:[bank.rows.get(args[0])],rowCount:1};
 if(sql.startsWith('UPDATE game_blueprints'))bank.rows.set(args[0],{...bank.rows.get(args[0]),lifecycle_status:'published'});
 if(sql.includes('INSERT INTO game_level_placements'))bank.placements.add(args[2]);
 return {rows:[],rowCount:0};}};}
}
async function main(){
 const closed=new Bank();await ensureAdditionRegionOpen(closed as any);assert(!closed.regionActive);closed.rows.set('av_001',{lifecycle_status:'published'});closed.placements.add('av_001');await ensureAdditionRegionOpen(closed as any);assert(closed.regionActive,'Published Addition placements open the canonical region for Admin manual creation');
 const bank=new Bank();
 const original=ADDITION_LEVELS.find(l=>l.levelId==='av_002')!;
 bank.rows.set('av_002',{lifecycle_status:'draft',active_version_id:'av_002_cms_import_v3',source_type:'prebuilt_sgk',gameplay_payload:original.gameplayData,name_vi:original.nameVi,question_prompt_vi:original.questionPromptVi,campaign_config:original.campaignConfig||{}});
 const created=await ensureAdditionAdminCatalog(bank as any);assert.equal(created.length,12);assert.equal(bank.placements.size,12);assert(bank.regionActive);assert.equal(bank.rows.get('av_002').lifecycle_status,'published');
 for(const level of ADDITION_LEVELS.filter(l=>l.levelId!=='av_002')){const v=bank.versions.get(level.levelId)!;assert.deepEqual(JSON.parse(v[10]),level.gameplayData);assert.equal(v[8],level.nameVi);assert.equal(v[9],level.questionPromptVi);assert.deepEqual(JSON.parse(v[13]),level.campaignConfig||{});assert.deepEqual(JSON.parse(v[11]),level.deterministicValidation);}
 assert.equal((await ensureAdditionAdminCatalog(bank as any)).length,0);assert.equal(bank.connections,1);
 const edited=new Bank(),preserved={lifecycle_status:'draft',active_version_id:'author-edited',source_type:'prebuilt_sgk'};edited.rows.set('av_002',preserved);
 await ensureAdditionAdminCatalog(edited as any);assert.equal(edited.rows.get('av_002'),preserved);assert(!edited.placements.has('av_002'));
 for(const status of ['hidden','deleted','published']){const other=new Bank(),row={lifecycle_status:status,active_version_id:'author-version'};other.rows.set('av_002',row);await ensureAdditionAdminCatalog(other as any);assert.equal(other.rows.get('av_002'),row);}
 const failed=new Bank();failed.fail=true;await assert.rejects(()=>ensureAdditionAdminCatalog(failed as any));assert.equal(failed.rows.size,0);assert(failed.sql.includes('ROLLBACK'));
 const route=fs.readFileSync('../../apps/web/src/app/api/learning/catalog/route.ts','utf8');assert(route.includes("if(regionId==='addition_village')await ensureAdditionAdminCatalog(pool)"));assert(!route.includes('ADDITION_LEVELS'));assert(route.includes("b.lifecycle_status = 'published'"));
 if(fs.existsSync('/tmp/math-addition-catalog.json')){
 const actual=JSON.parse(fs.readFileSync('/tmp/math-addition-catalog.json','utf8'));assert.equal(actual.source,'database');assert.equal(actual.levels.length,12);
 for(const level of ADDITION_LEVELS){const db=actual.levels.find((l:any)=>l.levelId===level.levelId);assert.equal(db.status,'published');assert.equal(db.contentVersionId,`${level.levelId}_cms_import_v3`);const compiled=compileVersion({blueprint_id:db.levelId,mechanic_type:db.mechanicType,gameplay_payload:db.gameplayData,question_prompt_vi:db.questionPromptVi,name_vi:db.nameVi,campaign_config:db.campaignConfig});assert.deepEqual(Object.fromEntries(compiled.questions.map(q=>[q.id,q.expected])),level.deterministicValidation.answers);for(const key of ['order','nameVi','questionPromptVi','mechanicType','gameplayData','deterministicValidation','starThresholds','campaignConfig'])assert.deepEqual(db[key],key==='campaignConfig'?level.campaignConfig||{}:(level as any)[key],`${level.levelId} ${key} parity`);}
 console.log('PASS: actual database 12 published revisions match tested payload/answers/campaign/order.');
 }
 console.log('PASS: migration promotes only intact imported drafts, preserves edits/hidden/deleted/published rows, creates placements once, rolls back failures.');
}
void main();
