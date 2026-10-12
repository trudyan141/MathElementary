// Real route/helper SQL, isolated PostgreSQL; never reads ENV or connects to Neon.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('../apps/web/node_modules/typescript'),{PGlite}=require('../apps/web/node_modules/@electric-sql/pglite');
const root=path.resolve(__dirname,'..');
(async()=>{
 const pg=new PGlite();await pg.exec(fs.readFileSync(path.join(root,'apps/web/src/lib/schema.sql'),'utf8'));
 let queries=0,connections=0,parent='owner-a',allowed=true,tail=Promise.resolve(),actor={id:'admin-a',email:'admin@test',name:'Admin',emailVerified:true},sid='oauth-session-a';let fetchImpl=async()=>{throw Error('No external network in tests');};const storageObjects=new Map();let storageTouches=0;const storageKeys=[];
 const query=async(text,values)=>{queries++;const r=await pg.query(text,values);return {rows:r.rows,rowCount:r.affectedRows||r.rows.length};};
 const pool={query,connect:async()=>{connections++;let release;const prior=tail;tail=new Promise(resolve=>release=resolve);await prior;return {query,release};}};
 const cache=new Map();
 function load(file,overrides={},globals={}){
  const full=path.resolve(root,file);if(cache.has(full)&&!Object.keys(overrides).length)return cache.get(full);
  const module={exports:{}};const requireLocal=id=>{
   if(id in overrides)return overrides[id];
   if(id==='virtual:game-visual-revision')return {revision:'a'.repeat(24)};
   if(id==='zod')return require('../apps/web/node_modules/zod');
   if(id==='@math-for-kids/shared-types')return load('packages/shared-types/src/index.ts');
   if(id==='next/server'){class NextResponse{constructor(body,options={}){this.body=body;this.status=options.status||200;this.headers=new Headers(options.headers);}static next(){return new NextResponse();}static json(body,options){return {status:options?.status||200,headers:options?.headers,body};}}return {NextResponse};}
   if(id==='@/src/lib/access')return {parentFor:async()=>parent,validOrigin:()=>allowed};
   if(id==='@/src/lib/pool'||id==='./pool')return {pool};
   if(id==='./auth')return {auth:{api:{getSession:async()=>({user:actor,session:{id:sid}})}}};
   if(id==='./document-storage')return {deleteDocument:async key=>{storageObjects.delete(key);return {absent:true};},readDocument:async key=>{const bytes=storageObjects.get(key);if(!bytes)throw Error('MISSING_OBJECT');return {bytes,type:'application/pdf'};},putDocument:async(key,bytes)=>storageObjects.set(key,bytes),validateBytes:()=>{},MAX_DOCUMENT_BYTES:10*1024*1024,uploadUrl:async()=> 'https://r2.test/signed'};
   if(id==='./profile-import')return {importProofs:()=>{throw Error('Not used');}};
   const resolved=id.startsWith('@/')?path.join(root,'apps/web',id.slice(2)):path.resolve(path.dirname(full),id);
   if(resolved===path.join(root,'apps/web/src/lib/pool'))return {pool};
   if(id.startsWith('.')||id.startsWith('@/'))return load(resolved.endsWith('.json')?resolved:resolved+'.ts');
   return require(id);
  };
  if(full.endsWith('.json'))return JSON.parse(fs.readFileSync(full,'utf8'));
  const source=ts.transpileModule(fs.readFileSync(full,'utf8').replaceAll('import.meta.hot','undefined').replaceAll('import.meta.env', '({ VITE_API_BASE_URL: "https://api.test" })'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
  vm.runInNewContext(source,{module,exports:module.exports,require:requireLocal,console,URL,Headers,structuredClone,localStorage:{getItem(key){storageKeys.push(key);storageTouches++;throw Error('Preview storage read');},setItem(){storageTouches++;throw Error('Preview storage write');},removeItem(){storageTouches++;throw Error('Preview storage delete');}},indexedDB:{open(){storageTouches++;throw Error('Preview IDB open');}},process:{env:{GAME_ORIGIN:'https://game.test',BETTER_AUTH_SECRET:'isolated-test-key-not-production',GEMINI_API_KEY:'test-key',GEMINI_OCR_MODEL:'test-model'}},Buffer,location:{pathname:'/preview.html'},setTimeout,clearTimeout,AbortSignal,fetch:(...a)=>fetchImpl(...a),crypto:require('node:crypto').webcrypto,...globals},{filename:full});
  if(!Object.keys(overrides).length)cache.set(full,module.exports);return module.exports;
 }

 const forms=load('apps/web/src/lib/admin-form-schemas.ts');assert.equal(forms.gameMetadataSchema.safeParse({name:'  ',prompt:'',level:1}).success,false);assert.equal(forms.gameMetadataSchema.parse({name:'  Táo  ',prompt:'',level:1}).name,'Táo');assert.equal(forms.examFormSchema.safeParse({titleVi:'Đề',descriptionVi:'',hasSandTimer:true,suggestedMinutes:NaN,completionStars:3,completionAcorns:50}).success,false);assert.equal(forms.curriculumFormSchema.safeParse({nodeId:'bad space',targetSkillId:'count',topicNumber:1,topicNameVi:'Chủ đề',skillNameVi:'Đếm',isVerified:false}).success,false);console.log('PASS Admin forms: blank titles, invalid numbers/IDs rejected; titles trimmed.');
 const capability=load('apps/web/src/lib/admin-capabilities.ts'),mfa=load('apps/web/src/lib/admin-mfa.ts');
 assert.equal(capability.hasCapability('editor','publish'),false);assert.equal(capability.hasCapability('admin','dispatch'),true);assert.equal(capability.hasCapability('toString','read'),false);
 // RFC 6238 SHA1 vector at t=59; six digit truncation of 94287082.
 const secret=mfa.base32(Buffer.from('12345678901234567890'));assert.equal(mfa.totp(secret,1),'287082');assert.equal(mfa.verifyTotp(secret,'287082',-1,59000),1);assert.equal(mfa.verifyTotp(secret,'287082',1,59000),null);
 const encrypted=mfa.encryptSecret(secret);assert.notEqual(encrypted,secret);assert.equal(mfa.decryptSecret(encrypted),secret);
 await query("INSERT INTO admin_memberships(user_id,role) VALUES('admin-a','admin'),('editor-a','editor')");
 const auth=load('apps/web/src/lib/admin-auth.ts'),mfaRoute=load('apps/web/src/app/api/admin/mfa/route.ts');
 function req(body={},method='POST'){return {url:'https://api.test/api/admin',method,headers:new Headers({origin:'https://game.test'}),nextUrl:new URL('https://api.test/api/admin'),json:async()=>body};}
 actor={...actor,id:'no-membership'};assert.equal(await auth.getAdminSession(req()),null);actor={...actor,id:'admin-a'};
 const admin=await auth.getAdminSession(req());
 for(const cap of ['read','author','publish','delete','dispatch','settings'])assert.equal(await auth.adminDenied(admin,cap),null);
 const mfaStatus=await mfaRoute.GET();assert.equal(mfaStatus.body.disabled,true);assert.equal(mfaStatus.body.fresh,true);
 const retiredEnroll=await mfaRoute.POST(req({action:'enroll'}));assert.equal(retiredEnroll.body.disabled,true);assert.equal(retiredEnroll.body.secret,undefined);
 assert.equal((await query('SELECT count(*) AS n FROM admin_mfa_grants')).rows[0].n,0,'Retired endpoint cannot create an MFA grant');
 sid='other-session';assert.equal(await auth.adminDenied(await auth.getAdminSession(req()),'author'),null);sid='oauth-session-a';
 actor={...actor,id:'editor-a'};const editor=await auth.getAdminSession(req());
 for(const cap of ['read','author'])assert.equal(await auth.adminDenied(editor,cap),null);
 for(const cap of ['publish','delete','dispatch','settings'])assert.equal((await auth.adminDenied(editor,cap)).status,403);
 actor={...actor,id:'admin-a'};
 console.log('PASS Admin auth: OAuth membership/capabilities, all editor write denials, retired MFA endpoint grants no secret/access; historical TOTP crypto vectors preserved.');
 const content=load('packages/shared-types/src/content-runtime.ts'),seed=JSON.parse(fs.readFileSync(path.join(root,'docs/seed-levels-phase1.json')));
 for(const level of seed.levels){content.compileContent(level.levelId,level.mechanicType,Object.fromEntries(Object.entries(level.gameplayData).reverse()));const c=content.compileContent(level.levelId,level.mechanicType,level.gameplayData,level.questionPromptVi,level.nameVi);const answers=Object.fromEntries(c.questions.map(q=>[q.id,q.expected]));assert.equal(content.scoreContent(c,answers),true);assert.throws(()=>content.scoreContent(c,{}));}
 assert.throws(()=>content.compileContent('x','unknown',{}));assert.throws(()=>content.compileContent('x','compare_balance',{leftValue:2,rightValue:3,expectedAnswer:'!'}));assert.throws(()=>content.compileContent('x','drag_drop',{formula:'junk 3+2',correctNumber:5}));
 console.log('PASS content: current archived seeds compile; unknown mechanic, malformed arithmetic and incomplete responses rejected.');
 const lib=load('apps/web/src/lib/content.ts');await query("INSERT INTO game_region_catalogs(region_id,name_vi,order_index) VALUES('number_forest','Forest',1)");
 const level=seed.levels[0];await query("INSERT INTO game_blueprints(blueprint_id,region_id,mechanic_type,active_version_id) VALUES('nf_001','number_forest','tap_count','v1')");
 await query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds) VALUES('v1','nf_001',1,1,'leaf','leaf','count_0_5','topic',1,'Count','Count apples',$1,$2,$3)`,[level.gameplayData,{isValid:true},{threeStarTimeSec:60,maxMistakesForThreeStars:0}]);
 await assert.rejects(lib.requirePublishable(pool,'v1'));await query("INSERT INTO game_curriculum_nodes(node_id,region_id,topic_number,topic_name_vi,target_skill_id,skill_name_vi,is_verified) VALUES('node','number_forest',1,'Topic','count_0_5','Count',true)");await assert.rejects(lib.requirePublishable(pool,'v1'));
 const preview=load('apps/web/src/app/api/admin/games/[id]/preview/route.ts');
 const sessionsBefore=(await query('SELECT count(*)::int AS n FROM admin_preview_sessions')).rows[0].n;
 const start=await preview.POST(req({action:'start',versionId:'v1'}),{params:{id:'nf_001'}});assert.equal(start.status,200);
 assert.equal((await query('SELECT count(*)::int AS n FROM admin_preview_sessions')).rows[0].n,sessionsBefore,'Viewing preview cannot accept it');
 assert.equal((await preview.POST(req({action:'accept',versionId:'v1',sessionId:start.body.sessionId,previewToken:start.body.previewToken,runtimeRevision:content.CONTENT_RUNTIME_REVISION,answers:{}}),{params:{id:'nf_001'}})).status,409,'Incomplete answers cannot accept the exact revision');
 const compiled=lib.compileVersion(await lib.loadVersion(pool,'v1'));const answers=Object.fromEntries(compiled.questions.map(q=>[q.id,q.expected]));
 assert.equal((await preview.POST(req({action:'accept',versionId:'v1',sessionId:start.body.sessionId,previewToken:start.body.previewToken,runtimeRevision:'stale',answers}),{params:{id:'nf_001'}})).status,409);
 assert.equal((await preview.POST(req({action:'accept',versionId:'v1',sessionId:start.body.sessionId,previewToken:start.body.previewToken,runtimeRevision:content.CONTENT_RUNTIME_REVISION,answers}),{params:{id:'nf_001'}})).status,200);await lib.requirePublishable(pool,'v1');
 assert.equal((await preview.POST(req({action:'accept',versionId:'v1',sessionId:start.body.sessionId,previewToken:start.body.previewToken+'tampered',runtimeRevision:content.CONTENT_RUNTIME_REVISION,answers}),{params:{id:'nf_001'}})).status,409);
 await query("UPDATE game_blueprint_versions SET question_prompt_vi='Changed' WHERE version_id='v1'");await assert.rejects(lib.requirePublishable(pool,'v1'));await query("UPDATE game_blueprint_versions SET question_prompt_vi='Count apples' WHERE version_id='v1'");
 const createGame=load('apps/web/src/app/api/admin/games/route.ts');assert.equal((await createGame.POST(req({regionId:'number_forest',mechanicType:'tap_count',nameVi:'Fake',gameplayData:level.gameplayData,publishImmediately:true}))).status,409);
 const builder=load('apps/web/src/lib/game-builder.ts');const supported=builder.GAME_TEMPLATES.filter(t=>!t.disabled);assert.ok(supported.length>=9);assert.equal(new Set(supported.map(t=>t.id)).size,supported.length);
 for(const t of supported){const payload=builder.builderPayload(t.id,builder.templateBuilderValues(t.id));const compiled=content.compileContent('builder',t.mechanic,payload);assert.equal(content.scoreContent(compiled,Object.fromEntries(compiled.questions.map(q=>[q.id,q.expected]))),true);}
 assert.throws(()=>builder.builderPayload('unsupported-template',builder.DEFAULT_BUILDER_VALUES));const sorted=content.compileContent('sorting','sort',builder.builderPayload('sorting',builder.templateBuilderValues('sorting')));assert.equal(content.scoreContent(sorted,Object.fromEntries(sorted.questions.map(q=>[q.id,q.expected]))),true);assert.throws(()=>content.compileContent('bad','drag_drop',builder.builderPayload('subtraction',{...builder.DEFAULT_BUILDER_VALUES,a:2,b:3})));
 const draftBody={regionId:'number_forest',mechanicType:'tap_count',nameVi:'Draft without SGK',cognitiveLevel:1,questionPromptVi:'Count apples',gameplayData:level.gameplayData};
 const builderDraft=await createGame.POST(req(draftBody));assert.equal(builderDraft.status,201);const draftRow=await lib.loadVersion(pool,builderDraft.body.versionId);assert.equal(draftRow.target_skill_id,'unmapped');assert.equal(draftRow.topic_number,0);assert.equal((await preview.POST(req({action:'start',versionId:builderDraft.body.versionId}),{params:{id:builderDraft.body.blueprintId}})).status,200);await assert.rejects(lib.requirePublishable(pool,builderDraft.body.versionId),/chơi thử/);
 const mapped=await createGame.POST(req({...draftBody,curriculumNodeId:'node',targetSkillId:'spoof',topic:'spoof',topicNumber:99}));assert.equal(mapped.status,201);const mappedRow=await lib.loadVersion(pool,mapped.body.versionId);assert.equal(mappedRow.target_skill_id,'count_0_5');assert.equal(mappedRow.topic_number,1);assert.equal(mappedRow.topic,'Topic');assert.equal((await createGame.POST(req({...draftBody,curriculumNodeId:'missing-node'}))).status,400);
 const gameDetail=load('apps/web/src/app/api/admin/games/[id]/route.ts');const mappedRevision=await gameDetail.PATCH(req({versionId:builderDraft.body.versionId,curriculumNodeId:'node'}),{params:{id:builderDraft.body.blueprintId}});assert.equal(mappedRevision.status,200);assert.equal((await lib.loadVersion(pool,builderDraft.body.versionId)).target_skill_id,'unmapped');assert.equal((await lib.loadVersion(pool,mappedRevision.body.versionId)).target_skill_id,'count_0_5');await assert.rejects(lib.requirePublishable(pool,mappedRevision.body.versionId),/chơi thử/);assert.equal((await gameDetail.PATCH(req({versionId:builderDraft.body.versionId,curriculumNodeId:'node'}),{params:{id:builderDraft.body.blueprintId}})).status,409);
 console.log('PASS builder: all current templates compile and score, unsupported sorting/invalid arithmetic rejected; optional unmapped draft previews, exact preview still required, server derives canonical mapping when selected.');
 const visibility=load('apps/web/src/app/api/admin/games/[id]/visibility/route.ts');assert.equal((await visibility.POST(req({status:'published'}),{params:{id:'nf_001'}})).status,200);
 console.log('PASS publish: create cannot bypass draft; unknown/stale runtime or changed payload cannot reuse acceptance; verified exact revision publishes.');
 const worker=load('apps/web/src/lib/document-worker.ts');await query("INSERT INTO admin_ingestion_jobs(job_id,user_id,original_filename,file_type,status,source_r2_key,cleanup_status) VALUES('job_real','admin-a','source.pdf','application/pdf','finalized','phase2/job_real/source.pdf','pending')");
 for(const key of ['phase2/job_real/source.pdf','phase2/job_real/rendered.pdf']){await query("INSERT INTO admin_source_objects(object_key,job_id,kind,sha256) VALUES($1,'job_real','source','hash')",[key]);storageObjects.set(key,new Uint8Array([1]));}
 let deletions=0;await assert.rejects(worker.purgeJob(pool,'job_real',async key=>{if(++deletions===2)throw Error('DELETE_FAILED');storageObjects.delete(key);}));assert.equal((await query("SELECT cleanup_status FROM admin_ingestion_jobs WHERE job_id='job_real'")).rows[0].cleanup_status,'pending');
 await worker.purgeJob(pool,'job_real');assert.equal(storageObjects.size,0);assert.equal((await query("SELECT cleanup_status FROM admin_ingestion_jobs WHERE job_id='job_real'")).rows[0].cleanup_status,'purged');
 await query("INSERT INTO admin_ingestion_jobs(job_id,user_id,original_filename,file_type,status,source_r2_key) VALUES('legacy','admin-a','legacy.pdf','application/pdf','finalized','temp/old')");await assert.rejects(worker.purgeJob(pool,'legacy'),/UNTRACKED_SOURCE/);
 await query("INSERT INTO admin_ingestion_jobs(job_id,user_id,original_filename,file_type,status,source_r2_key,upload_expires_at) VALUES('active_url','admin-a','file.pdf','application/pdf','finalized','phase2/active_url/source.pdf',now()+interval '5 minutes')");await assert.rejects(worker.purgeJob(pool,'active_url'),/UPLOAD_URL_ACTIVE/);
 fetchImpl=async()=>({ok:true,json:async()=>({candidates:[{content:{parts:[{text:JSON.stringify({pageCount:1,items:[{pageIndex:0,boundingBox:{x:0,y:0,width:1,height:1},rawQuestionVi:'True source',confidenceScore:null,mechanicType:null}]})}]}}]})});assert.equal((await worker.geminiOcr(new Uint8Array([1]),'application/pdf')).items[0].rawQuestionVi,'True source');
 fetchImpl=async()=>({ok:true,json:async()=>({candidates:[{content:{parts:[{text:'{}'}]}}]})});await assert.rejects(worker.geminiOcr(new Uint8Array([1]),'application/pdf'),/OCR_SCHEMA/);
 console.log('PASS documents: purge failure cannot ACK; retry verifies all objects; legacy/unexpired-upload sources cannot falsely purge; malformed OCR rejected.');
 const jobs=load('apps/web/src/lib/document-jobs.ts');const sourceBytes=new Uint8Array(Buffer.from('%PDF-1.7 actual distinct question'));
 const upload=await jobs.createUpload('admin-a',{filename:'real.pdf',type:'application/pdf',size:sourceBytes.length,sha256:jobs.sha256(sourceBytes)});
 const uploadRow=(await query('SELECT * FROM admin_ingestion_jobs WHERE job_id=$1',[upload.jobId])).rows[0];storageObjects.set(uploadRow.source_r2_key,sourceBytes);
 await assert.rejects(jobs.confirmUpload('other',upload.jobId));await jobs.confirmUpload('admin-a',upload.jobId);await jobs.confirmUpload('admin-a',upload.jobId);
 fetchImpl=async()=>({ok:true,json:async()=>({candidates:[{content:{parts:[{text:JSON.stringify({pageCount:1,items:[{pageIndex:0,boundingBox:{x:.1,y:.2,width:.6,height:.3},rawQuestionVi:'Count real source apples',confidenceScore:null,mechanicType:'tap_count',cognitiveLevel:1,nenePromptVi:'Count apples',gameplayData:level.gameplayData}]})}]}}]})});
 await worker.workerTick(pool);assert.equal((await query('SELECT status FROM admin_ingestion_jobs WHERE job_id=$1',[upload.jobId])).rows[0].status,'ready_for_review');
 const question=(await query('SELECT * FROM admin_ingestion_questions WHERE job_id=$1',[upload.jobId])).rows[0];assert.equal(question.raw_question_vi,'Count real source apples');assert.equal(question.bounding_box.x,.1);
 const review=load('apps/web/src/app/api/admin/documents/[jobId]/questions/[questionId]/route.ts'),finalize=load('apps/web/src/app/api/admin/documents/[jobId]/finalize/route.ts');
 const params={params:{jobId:upload.jobId,questionId:question.question_id}},payload={disposition:'pending',suggestedMechanic:'tap_count',suggestedCognitiveLevel:1,extractedPayload:{gameplayData:level.gameplayData,nenePromptVi:'Count apples',targetSkillId:'count_0_5',topicNumber:1}};
 assert.equal((await finalize.POST(req(),{params:{jobId:upload.jobId}})).status,409);
 const draft=await review.PATCH(req(payload),params);assert.equal(draft.status,200);
 assert.equal((await review.PATCH(req({...payload,disposition:'approved'}),params)).status,409);
 const p=await preview.POST(req({action:'start',versionId:draft.body.versionId}),{params:{id:draft.body.blueprintId}});assert.equal(p.status,200);
 const compiledDoc=lib.compileVersion(await lib.loadVersion(pool,draft.body.versionId));const docAnswers=Object.fromEntries(compiledDoc.questions.map(q=>[q.id,q.expected]));
 assert.equal((await preview.POST(req({action:'accept',versionId:draft.body.versionId,sessionId:p.body.sessionId,previewToken:p.body.previewToken,runtimeRevision:content.CONTENT_RUNTIME_REVISION,answers:docAnswers}),{params:{id:draft.body.blueprintId}})).status,200);
 assert.equal((await review.PATCH(req({...payload,disposition:'approved'}),params)).status,200);
 assert.equal((await finalize.POST(req(),{params:{jobId:upload.jobId}})).body.cleanupStatus,'pending');
 await query("UPDATE admin_ingestion_jobs SET upload_expires_at=now()-interval '1 second' WHERE job_id=$1",[upload.jobId]);await worker.workerTick(pool);
 assert.equal((await query('SELECT cleanup_status FROM admin_ingestion_jobs WHERE job_id=$1',[upload.jobId])).rows[0].cleanup_status,'purged');assert.equal(storageObjects.has(uploadRow.source_r2_key),false);
 await query("UPDATE admin_ingestion_jobs SET cleanup_status='purged' WHERE job_id='legacy'");await query("INSERT INTO admin_ingestion_questions(question_id,job_id,page_index,raw_question_vi,disposition,extracted_payload,validation_result) VALUES('legacy-q','legacy',0,'legacy','discarded','{}','{}')");assert.equal((await finalize.POST(req(),{params:{jobId:'legacy'}})).body.cleanupStatus,'pending');
 console.log('PASS document chain: signed intent, owner/checksum confirm, leased OCR from distinct bytes, pending/proof gates, exact approval, async verified purge.');
 const profile={childId:'child-a',parentId:'owner-a',chosenAvatarId:'chibi_miu_cat',totalStars:0,totalAcorns:30,inventory:['hat'],equippedItems:['hat'],completedLevels:[],updatedAt:new Date().toISOString()};
 await query(`INSERT INTO game_child_profiles(child_id,parent_id,profile) VALUES('child-a','owner-a',$1)`,[profile]);await query("INSERT INTO game_exams(exam_id,title_vi,status,active_version_id) VALUES('exam','Exam','published','ev1')");await query("INSERT INTO game_exam_versions(exam_version_id,exam_id,version_number,reward_config) VALUES('ev1','exam',1,$1)",[{completionStars:3,completionAcorns:50,condition:'all_correct'}]);await query("INSERT INTO game_exam_items(item_id,exam_version_id,order_index,blueprint_version_id) VALUES('item','ev1',1,'v1')");await query("INSERT INTO game_exam_dispatches(dispatch_id,exam_version_id,dispatch_key) VALUES('dispatch','ev1','test-dispatch')");await query("INSERT INTO game_exam_assignments(assignment_id,dispatch_id,child_id,exam_version_id) VALUES('assignment','dispatch','child-a','ev1')");
 const exam=load('apps/web/src/lib/exam-store.ts');await assert.rejects(exam.examRun('other','child-a','assignment',{action:'start',mode:'first',runId:'r1'}),e=>e.status===403);await assert.rejects(exam.completeAssignment('owner-a','child-a','assignment'),e=>e.status===409);
 const run=await exam.examRun('owner-a','child-a','assignment',{action:'start',mode:'first',runId:'r1'});assert.equal(run.runId,'r1');assert.equal((await exam.examRun('owner-a','child-a','assignment',{action:'start',mode:'first',runId:'r2'})).runId,'r1');await assert.rejects(exam.examRun('owner-a','child-a','assignment',{action:'answer',runId:'r1',itemId:'foreign',answers}),e=>e.status===409);
 await assert.rejects(exam.examRun('owner-a','child-a','assignment',{action:'answer',runId:'r1',itemId:'item',answers:{}}),e=>e.status===400);
 assert.equal((await exam.examRun('owner-a','child-a','assignment',{action:'answer',runId:'r1',itemId:'item',answers})).isCorrect,true);await exam.examRun('owner-a','child-a','assignment',{action:'answer',runId:'r1',itemId:'item',answers});
 const completed=await exam.completeAssignment('owner-a','child-a','assignment');assert.equal(completed.rewarded,true);assert.equal(completed.profile.totalAcorns,80);assert.equal(completed.profile.equippedItems[0],'hat');assert.equal((await exam.completeAssignment('owner-a','child-a','assignment')).rewarded,false);
 const practice=await exam.examRun('owner-a','child-a','assignment',{action:'start',mode:'practice',runId:'practice'});await exam.examRun('owner-a','child-a','assignment',{action:'answer',runId:practice.runId,itemId:'item',answers});assert.equal((await query("SELECT count(*)::int AS n FROM game_exam_rewards")).rows[0].n,1);
 console.log('PASS exam: owned pinned run, first idempotency, no proof no reward, server score, response replay, exactly-once reward and practice isolation.');
 const dispatch=load('apps/web/src/app/api/admin/exams/[examId]/dispatch/route.ts');const dispatchPayload={audienceType:'selected',selectedChildIds:['child-a'],dispatchKey:'dispatch-repeat-key'};
 const send=await dispatch.POST(req(dispatchPayload),{params:{examId:'exam'}});assert.equal(send.status,200);const repeat=await dispatch.POST(req(dispatchPayload),{params:{examId:'exam'}});assert.equal(repeat.body.dispatchId,send.body.dispatchId);assert.equal(repeat.body.assignedCount,1);
 assert.equal((await dispatch.POST(req({...dispatchPayload,selectedChildIds:['other-child']}),{params:{examId:'exam'}})).status,409);
 actor={...actor,id:'editor-a'};assert.equal((await dispatch.POST(req(dispatchPayload),{params:{examId:'exam'}})).status,403);actor={...actor,id:'admin-a'};
 allowed=false;assert.equal((await dispatch.POST(req(dispatchPayload),{params:{examId:'exam'}})).status,403);allowed=true;
 console.log('PASS dispatch: stable snapshot/idempotency, changed recipients conflict, editor and foreign origin denied.');
 // Retry preserves the first score; existing all_correct policy awards once after correcting mistakes.
 await query("INSERT INTO game_blueprints(blueprint_id,region_id,mechanic_type,active_version_id) VALUES('puzzle','number_forest','puzzle_gate','pv1')");
 await query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds) SELECT 'pv1','puzzle',1,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,$1,deterministic_validation,star_thresholds FROM game_blueprint_versions WHERE version_id='v1'`,[{availableShapes:['circle','square','triangle'],targetSlots:['slot_circle','slot_square']}]);
 await query("INSERT INTO game_exam_versions(exam_version_id,exam_id,version_number,reward_config) SELECT 'evwrong','exam',2,reward_config FROM game_exam_versions WHERE exam_version_id='ev1'");
 await query("INSERT INTO game_exam_items(item_id,exam_version_id,order_index,blueprint_version_id) VALUES('puzzle-item','evwrong',1,'pv1')");
 await query("INSERT INTO game_exam_dispatches(dispatch_id,exam_version_id,dispatch_key) VALUES('wrong-dispatch','evwrong','wrong-dispatch')");await query("INSERT INTO game_exam_assignments(assignment_id,dispatch_id,child_id,exam_version_id) VALUES('wrong-assignment','wrong-dispatch','child-a','evwrong')");
 const puzzle=lib.compileVersion(await lib.loadVersion(pool,'pv1')),rightPuzzle=Object.fromEntries(puzzle.questions.map(q=>[q.id,q.expected]));const wrong={...rightPuzzle,[puzzle.questions[1].id]:'triangle'};
 await exam.examRun('owner-a','child-a','wrong-assignment',{action:'start',mode:'first',runId:'wrong-first'});await exam.examRun('owner-a','child-a','wrong-assignment',{action:'answer',runId:'wrong-first',itemId:'puzzle-item',answers:wrong});
 const retryRun=await exam.examRun('owner-a','child-a','wrong-assignment',{action:'start',mode:'retry',runId:'wrong-retry'});assert.deepEqual(Array.from(retryRun.requiredItemIds),['puzzle-item']);assert.equal(retryRun.carryForward['puzzle-item'][puzzle.questions[0].id],'circle');
 await assert.rejects(exam.examRun('owner-a','child-a','wrong-assignment',{action:'answer',runId:'wrong-retry',itemId:'puzzle-item',answers:{...rightPuzzle,[puzzle.questions[0].id]:'triangle'}}),e=>e.status===400);
 await exam.examRun('owner-a','child-a','wrong-assignment',{action:'answer',runId:'wrong-retry',itemId:'puzzle-item',answers:rightPuzzle});assert.equal((await exam.completeAssignment('owner-a','child-a','wrong-assignment')).rewarded,true);assert.equal((await exam.examRun('owner-a','child-a','wrong-assignment',{action:'start',mode:'retry',runId:'wrong-retry'})).runId,'wrong-retry');assert.equal((await query("SELECT score FROM game_exam_runs WHERE run_id='wrong-first'")).rows[0].score,0);assert.equal((await exam.completeAssignment('owner-a','child-a','wrong-assignment')).rewarded,false);
 console.log('PASS retry: incorrect-only item list, carried correct subquestions cannot change; first score preserved and retry reward awarded once.');
 const pinned=load('apps/game/src/services/pinnedRuntime.ts');pinned.setPinned({mode:'preview',blueprint:level,heroId:'chibi_miu_cat',versionId:'v1',answers:{},startedAt:0,finish:async()=>{}});assert.equal(pinned.pinnedBlueprint().blueprint.levelId,'nf_001');assert.equal(pinned.recordPinned({questionId:'nf_001:count',answer:4}),true);pinned.recordPinned({questionId:'nf_001:count',answer:5});assert.equal(pinned.pinned().answers['nf_001:count'],5,'Preview keeps corrected answers');pinned.setPinned({...pinned.pinned(),mode:'first',answers:{}});pinned.recordPinned({questionId:'nf_001:count',answer:4});pinned.recordPinned({questionId:'nf_001:count',answer:5});assert.equal(pinned.pinned().answers['nf_001:count'],4,'Exam retains first response');pinned.setPinned({...pinned.pinned(),mode:'preview',answers:{}});
 const apiModule=load('apps/game/src/services/api.ts',{'./profileRoster':{ProfileRoster:class{constructor(){storageTouches++;throw Error('Preview roster access');}}},'../models/journal':{journalSnapshot:()=>({})}});
 const memoryApi=new apiModule.GameApiService();await memoryApi.ready;memoryApi.pushAttempt({questionId:'nf_001:count',answer:5});await memoryApi.flushPendingAttempts();assert.equal(memoryApi.getChosenAvatarId(),'chibi_miu_cat');assert.equal(storageTouches,0,JSON.stringify(storageKeys));
 console.log('PASS pinned runtime: actual GameApi constructor, attempt and flush touch neither localStorage nor IndexedDB; selected hero and first answer retained.');
 const {EventEmitter}=require('node:events');const messages=[],handlers={},gameOptions=[];
 let failAsset=false;
 const parentWindow={postMessage:(message,origin)=>messages.push({message,origin})},fakeWindow={addEventListener:(type,handler)=>handlers[type]=handler};
 class CountScene{constructor(){this.sys={settings:{key:'Gameplay03Scene'}};this.init=()=>{};}}
 class PauseScene{constructor(){this.sys={settings:{key:'PauseControlsScene'}};}}
 class FakeGame{constructor(config){this.events=new EventEmitter();gameOptions.push(config);const scene=config.scene[0];scene.sys.events=new EventEmitter();scene.events=scene.sys.events;scene.load=new EventEmitter();scene.sys.events.emit('boot');scene.init({});if(failAsset)scene.load.emit('loaderror');scene.sys.events.emit('create');config.callbacks.postBoot(this);}destroy(){this.events.emit('destroy');}}
 load('apps/game/src/preview-entry.ts',{'phaser':{Game:FakeGame},'./main':{gameConfig:{scene:[CountScene,PauseScene]},setupResponsiveScale:()=>{}}},{window:fakeWindow,parent:parentWindow,location:{pathname:'/preview.html',hash:'#origin=https%3A%2F%2Fapi.test&session=bridge-session'},URLSearchParams,document:{addEventListener(){},removeEventListener(){}}});
 assert.equal(messages.at(-1).message.type,'PREVIEW_READY');
 const startMessage={type:'PREVIEW_START',sessionId:'bridge-session',versionId:'v1',runtimeRevision:content.CONTENT_RUNTIME_REVISION,blueprint:level,heroId:'chibi_dino',contentHash:'hash'};
 await handlers.message({source:{},origin:'https://api.test',data:startMessage});assert.equal(gameOptions.length,0);
 await handlers.message({source:parentWindow,origin:'https://foreign.test',data:startMessage});assert.equal(gameOptions.length,0);
 await handlers.message({source:parentWindow,origin:'https://api.test',data:{type:'PREVIEW_PING',sessionId:'bridge-session'}});assert.equal(messages.at(-1).message.type,'PREVIEW_READY');
 await handlers.message({source:parentWindow,origin:'https://api.test',data:startMessage});assert.equal(gameOptions.length,1);assert.equal(messages.at(-1).message.type,'PREVIEW_RUNNING');assert.equal(pinned.pinned().heroId,'chibi_dino');
 await pinned.pinned().finish({'nf_001:count':4});assert.equal(messages.at(-1).message.type,'PREVIEW_COMPLETE');
 await handlers.message({source:parentWindow,origin:'https://api.test',data:{type:'PREVIEW_STOP',sessionId:'bridge-session'}});assert.equal(pinned.pinned(),undefined);
 failAsset=true;await handlers.message({source:parentWindow,origin:'https://api.test',data:startMessage});assert.equal(messages.at(-1).message.type,'PREVIEW_ERROR');assert.equal(messages.at(-1).message.code,'ASSET_LOAD_FAILED');
 await handlers.message({source:parentWindow,origin:'https://api.test',data:{type:'PREVIEW_STOP',sessionId:'bridge-session'}});
 console.log('PASS preview regression: start is read-only; incomplete/stale/tampered proofs fail closed; actual entry handshake/source/origin/Dino/boot/completion/stop tested with headless Phaser stub.');
 await pg.exec(fs.readFileSync(path.join(root,'apps/web/src/lib/schema.sql'),'utf8'));console.log('PASS migration: additive schema replay is idempotent.');
 await pg.close();
})().catch(e=>{console.error(e);process.exitCode=1;});
