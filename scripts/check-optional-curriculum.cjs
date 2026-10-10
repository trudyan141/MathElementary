// Real CMS/OCR route SQL in isolated PostgreSQL. No ENV, browser, network or live mutation.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('../apps/web/node_modules/typescript'),{PGlite}=require('../apps/web/node_modules/@electric-sql/pglite');
const root=path.resolve(__dirname,'..');
(async()=>{
 const pg=new PGlite();await pg.exec(fs.readFileSync(path.join(root,'apps/web/src/lib/schema.sql'),'utf8'));
 const query=async(sql,values=[])=>{if(sql.startsWith('LOCK TABLE'))return {rows:[],rowCount:0};const r=await pg.query(sql,values);return {rows:r.rows,rowCount:r.affectedRows||r.rows.length};};
 const pool={query,connect:async()=>({query,release(){}})},cache=new Map();let signedIn=true,origin=true,canWrite=true;
 function load(file){const full=path.resolve(root,file);if(cache.has(full))return cache.get(full);if(full.endsWith('.json'))return JSON.parse(fs.readFileSync(full,'utf8'));
  const m={exports:{}};cache.set(full,m.exports);
  const req=id=>{
   if(id==='next/server')return {NextResponse:{json:(body,options)=>({body,status:options?.status||200})}};
   const target=id.startsWith('@/')?path.join(root,'apps/web',id.slice(2)):path.resolve(path.dirname(full),id);
   if(target.endsWith('/pool'))return {pool};
   if(target.endsWith('/access'))return {validOrigin:()=>origin};
   if(target.endsWith('/admin-auth'))return {getAdminSession:async()=>signedIn?{userId:'admin'}:null,adminDenied:async()=>canWrite?null:{status:403},recordAdminAudit:async()=>{}};
   if(id==='@math-for-kids/shared-types')return load('packages/shared-types/src/index.ts');
   if(id==='zod')return require('../apps/web/node_modules/zod');
   if(id.startsWith('.')||id.startsWith('@/'))return load(target.endsWith('.json')?target:target+'.ts');
   return require(id);
  };
  const source=ts.transpileModule(fs.readFileSync(full,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
  vm.runInNewContext(source,{module:m,exports:m.exports,require:req,console,URL,Headers,Date,crypto:require('node:crypto').webcrypto,structuredClone},{filename:full});cache.set(full,m.exports);return m.exports;
 }
 const content=load('apps/web/src/lib/content.ts'),create=load('apps/web/src/app/api/admin/games/route.ts'),edit=load('apps/web/src/app/api/admin/games/[id]/route.ts');
 const request=body=>({json:async()=>body});
 await query("INSERT INTO game_region_catalogs(region_id,name_vi,order_index,is_active) VALUES('number_forest','Rừng',1,true)");
 await query("INSERT INTO game_curriculum_nodes(node_id,region_id,topic_number,topic_name_vi,target_skill_id,skill_name_vi,is_verified) VALUES('unverified','number_forest',1,'Đếm','count','Đếm',false)");
 const body={regionId:'number_forest',mechanicType:'tap_count',nameVi:'Bé đếm táo',cognitiveLevel:1,questionPromptVi:'Có mấy quả táo?',gameplayData:{targetCount:3,objectType:'apple'}};
 const accept=async versionId=>{const row=await content.loadVersion(pool,versionId);await query(`INSERT INTO admin_preview_sessions(session_id,user_id,session_hash,version_id,content_hash,runtime_revision,expires_at,accepted_at) VALUES($1,'admin','test',$2,$3,$4,now()+interval '1 hour',now())`,['proof_'+versionId,versionId,content.contentHash(row),content.CONTENT_RUNTIME_REVISION]);};
 for(const curriculumNodeId of [undefined,'','unverified']){
  const created=await create.POST(request({...body,curriculumNodeId}));assert.equal(created.status,201,JSON.stringify(created.body));
  const {blueprintId,versionId}=created.body,row=await content.loadVersion(pool,versionId);
  assert.equal(row.target_skill_id,curriculumNodeId?'count':'unmapped');assert.equal(row.topic_number,curriculumNodeId?1:0);
  await assert.rejects(content.requirePublishable(pool,versionId),/chơi thử/,'Optional SGK must not bypass exact preview');
  await accept(versionId);await content.requirePublishable(pool,versionId);
  await query("UPDATE admin_preview_sessions SET runtime_revision='stale' WHERE version_id=$1",[versionId]);
  await assert.rejects(content.requirePublishable(pool,versionId),/chơi thử/);
  await query('UPDATE admin_preview_sessions SET runtime_revision=$2 WHERE version_id=$1',[versionId,content.CONTENT_RUNTIME_REVISION]);
  await query("UPDATE game_blueprint_versions SET question_prompt_vi='Đề đã đổi' WHERE version_id=$1",[versionId]);
  await assert.rejects(content.requirePublishable(pool,versionId),/chơi thử/,'Changed content cannot reuse proof');
  await query("UPDATE game_blueprint_versions SET audio_prompt_vi='audio-kept' WHERE version_id=$1",[versionId]);
  const patched=await edit.PATCH(request({versionId,curriculumNodeId:''}),{params:{id:blueprintId}});assert.equal(patched.status,200,JSON.stringify(patched.body));
  const cleared=await content.loadVersion(pool,patched.body.versionId);assert.equal(cleared.target_skill_id,'unmapped');assert.equal(cleared.topic_number,0);assert.equal(cleared.topic,'');assert.equal(cleared.grade_level,row.grade_level);assert.equal(cleared.audio_prompt_vi,'audio-kept');
  assert.equal((await content.loadVersion(pool,versionId)).target_skill_id,row.target_skill_id,'History immutable');
  await assert.rejects(content.requirePublishable(pool,patched.body.versionId),/chơi thử/);await accept(patched.body.versionId);await content.requirePublishable(pool,patched.body.versionId);
  assert.equal((await edit.PATCH(request({versionId,curriculumNodeId:''}),{params:{id:blueprintId}})).status,409,'Stale revision rejected');
  const saved=await edit.PUT(request({...body,curriculumNodeId:'unverified',gradeLevel:1}),{params:{id:blueprintId}});assert.equal(saved.status,200,JSON.stringify(saved.body));
  const removed=await edit.PUT(request({...body,curriculumNodeId:'',gradeLevel:1}),{params:{id:blueprintId}});assert.equal(removed.status,200,JSON.stringify(removed.body));assert.equal((await content.loadVersion(pool,removed.body.versionId)).target_skill_id,'unmapped');
 }
 assert.equal((await create.POST(request({...body,curriculumNodeId:'missing'}))).status,400,'Explicit invalid reference rejected');
 assert.equal((await create.POST(request({...body,gameplayData:{targetCount:-1}}))).status,400,'Math compiler still required');
 assert.equal((await query("SELECT is_verified FROM game_curriculum_nodes WHERE node_id='unverified'")).rows[0].is_verified,false);
 const review=load('apps/web/src/app/api/admin/documents/[jobId]/questions/[questionId]/route.ts');
 await query("INSERT INTO admin_ingestion_jobs(job_id,user_id,original_filename,file_type,status) VALUES('job','admin','test.pdf','application/pdf','ready_for_review')");
 await query("INSERT INTO admin_ingestion_questions(question_id,job_id,raw_question_vi,extracted_payload,validation_result) VALUES('q','job','Đếm táo','{}','{}')");
 const params={params:{jobId:'job',questionId:'q'}},ocr={disposition:'pending',regionId:'number_forest',suggestedMechanic:'tap_count',suggestedCognitiveLevel:1,extractedPayload:{nenePromptVi:'Đếm táo',gameplayData:body.gameplayData}};
 const draft=await review.PATCH(request(ocr),params);assert.equal(draft.status,200,JSON.stringify(draft.body));const ocrRow=await content.loadVersion(pool,draft.body.versionId);assert.equal(ocrRow.target_skill_id,'unmapped');assert.equal(ocrRow.topic_number,0);
 assert.equal((await review.PATCH(request({...ocr,disposition:'approved'}),params)).status,409,'OCR still requires accepted preview');
 await accept(draft.body.versionId);assert.equal((await review.PATCH(request({...ocr,disposition:'approved'}),params)).status,200,'OCR approves without SGK after exact preview');
 signedIn=false;assert.equal((await create.POST(request(body))).status,401);signedIn=true;origin=false;assert.equal((await create.POST(request(body))).status,403);origin=true;canWrite=false;assert.equal((await create.POST(request(body))).status,403);
 await pg.close();console.log('PASS: optional/missing/unverified SGK create, immutable clear/edit, stale revision, unchanged history/grade, exact preview/runtime/content guards, OCR no-mapping approval, compiler and auth/origin/capability guards. No live DB/browser/ENV.');
})().catch(error=>{console.error(error);process.exitCode=1;});
