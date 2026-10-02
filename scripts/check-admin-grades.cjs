const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ts=require('../apps/web/node_modules/typescript'),{PGlite}=require('../apps/web/node_modules/@electric-sql/pglite');
function load(file,stubs={}){const module={exports:{}};vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{module,exports:module.exports,URL,console,require:id=>stubs[id]??require('../apps/web/node_modules/'+id)});return module.exports;}
async function run(){
 const db=new PGlite();await db.exec(fs.readFileSync('apps/web/src/lib/schema.sql','utf8'));await db.exec(fs.readFileSync('apps/web/src/lib/schema.sql','utf8'));
 await db.exec(`INSERT INTO game_region_catalogs(region_id,name_vi,order_index) VALUES('forest','Forest',1);
 INSERT INTO game_curriculum_nodes(node_id,region_id,grade_level,topic_number,topic_name_vi,target_skill_id,skill_name_vi) VALUES('g1','forest',1,1,'Numbers','count','Count Grade 1'),('g2','forest',2,1,'Numbers','count','Count Grade 2');`);
 for(const grade of [1,2]){
 await db.query(`INSERT INTO game_blueprints(blueprint_id,region_id,mechanic_type,lifecycle_status,active_version_id,source_type) VALUES($1,'forest','tap_count','draft',$2,'manual')`,['b'+grade,'v'+grade]);
 await db.query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds,grade_level) VALUES($1,$2,1,1,'leaf','leaf','count','Numbers',1,'Count','Count','{}','{}','{}',$3)`,['v'+grade,'b'+grade,grade]);
 await db.query(`INSERT INTO game_level_placements(placement_id,region_id,order_index,blueprint_id) VALUES($1,'forest',$2,$3)`,['p'+grade,grade,'b'+grade]);
 }
 const placement=load('apps/web/src/lib/game-placement.ts');
 const paging=load('apps/web/src/lib/admin-pagination.ts');
 const route=load('apps/web/src/app/api/admin/games/route.ts',{'@/src/lib/game-placement':placement,'@/src/lib/content':{},'@/src/lib/admin-pagination':paging,'next/server':{NextResponse:{json:(body,options)=>({body,status:options?.status??200})}},'../../../../lib/admin-auth':{getAdminSession:async()=>({userId:'admin'})},'../../../../lib/pool':{pool:db},'../../../../lib/access':{validOrigin:()=>true}});
 const request=url=>({url,nextUrl:new URL(url)});
 const result=await route.GET(request('https://admin.test/api/admin/games?summary=1&gradeLevel=2&targetSkillId=count&limit=25'));
 assert.equal(result.status,200);assert.equal(result.body.games.length,1);assert.equal(result.body.games[0].gradeLevel,2);assert.equal(result.body.games[0].skillNameVi,'Count Grade 2');assert.equal(result.body.games[0].pathOrder,1);
 const invalid=await route.GET(request('https://admin.test/api/admin/games?gradeLevel=6'));assert.equal(invalid.status,400);
 await assert.rejects(db.query("UPDATE game_blueprint_versions SET grade_level=6"));
 const schemas=load('apps/web/src/lib/admin-form-schemas.ts');assert.equal(schemas.curriculumFormSchema.safeParse({gradeLevel:6,nodeId:'n',targetSkillId:'s',topicNumber:1,topicNameVi:'t',skillNameVi:'s',isVerified:false}).success,false);
 await db.close();console.log('PASS: repeatable schema, Grade 1/2 same skill isolation, real list SQL/filter/label/ordinal and grade validation.');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
