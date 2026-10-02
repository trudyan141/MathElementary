const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ts=require('../apps/web/node_modules/typescript');
const {PGlite}=require('../apps/web/node_modules/@electric-sql/pglite');
async function run(){
 const db=new PGlite();
 await db.exec(`CREATE TABLE game_region_catalogs(region_id text PRIMARY KEY,total_core_levels int);
 CREATE TABLE game_level_placements(placement_id text PRIMARY KEY,region_id text,order_index int,blueprint_id text,prerequisite_placement_id text,UNIQUE(region_id,order_index));
 INSERT INTO game_region_catalogs VALUES('forest',6),('river',1);
 INSERT INTO game_level_placements VALUES
 ('a','forest',1,'seed1',null),('b','forest',2,'delete-me','a'),
 ('c','forest',4,'seed2','b'),('d','forest',6,'delete-me','c'),
 ('e','forest',8,'seed3','d'),('f','forest',9,'last','e'),('r','river',7,'river-game',null);`);
 const module={exports:{}};
 vm.runInNewContext(ts.transpileModule(fs.readFileSync('apps/web/src/lib/game-placement.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{module,exports:module.exports,Set});
 await db.exec('BEGIN');await module.exports.removeGamePlacements(db,'delete-me');await db.exec('COMMIT');
 const rows=(await db.query("SELECT * FROM game_level_placements WHERE region_id='forest' ORDER BY order_index")).rows;
 assert.deepEqual(rows.map(p=>p.order_index),[1,2,3,4]);
 assert.deepEqual(rows.map(p=>p.placement_id),['a','c','e','f']);
 assert.deepEqual(rows.map(p=>p.prerequisite_placement_id),[null,'a','c','e']);
 assert.equal((await db.query("SELECT order_index FROM game_level_placements WHERE placement_id='r'")).rows[0].order_index,7);
 assert.equal((await db.query("SELECT total_core_levels FROM game_region_catalogs WHERE region_id='forest'")).rows[0].total_core_levels,4);
 await db.exec('BEGIN');await module.exports.removeGamePlacements(db,'seed2');await db.exec('ROLLBACK');
 assert.equal((await db.query("SELECT count(*)::int AS n FROM game_level_placements WHERE region_id='forest'")).rows[0].n,4);
 await db.exec('BEGIN');await module.exports.removeGamePlacements(db,'last');await db.exec('COMMIT');
 assert.deepEqual((await db.query("SELECT order_index FROM game_level_placements WHERE region_id='forest' ORDER BY order_index")).rows.map(p=>p.order_index),[1,2,3]);
 await db.exec(`CREATE TABLE game_blueprints(blueprint_id text PRIMARY KEY,lifecycle_status text);
 INSERT INTO game_blueprints VALUES('seed1','published'),('seed2','hidden'),('seed3','published'),('river-game','published');
 ALTER TABLE game_blueprints ADD COLUMN active_version_id text;
 CREATE TABLE game_blueprint_versions(version_id text,grade_level int);
 UPDATE game_blueprints SET active_version_id=blueprint_id;
 INSERT INTO game_blueprint_versions SELECT blueprint_id,1 FROM game_blueprints;
 UPDATE game_level_placements SET order_index=-order_index*2 WHERE region_id='forest';
 UPDATE game_level_placements SET order_index=-order_index WHERE region_id='forest';`);
 const cte=module.exports.ORDERED_PLACEMENTS_CTE;
 const web=(await db.query(`WITH ${cte} SELECT blueprint_id,display_order FROM ordered_placements WHERE region_id='forest' ORDER BY display_order`)).rows;
 const game=(await db.query(`WITH ${cte} SELECT p.blueprint_id,p.display_order FROM ordered_placements p JOIN game_blueprints b ON p.blueprint_id=b.blueprint_id WHERE p.region_id='forest' AND b.lifecycle_status='published' ORDER BY display_order`)).rows;
 assert.deepEqual(web.map(p=>p.display_order),[1,2,3]);
 assert.deepEqual(game.map(p=>p.display_order),[1,3]);
 for(const entry of game)assert.equal(entry.display_order,web.find(p=>p.blueprint_id===entry.blueprint_id).display_order);
 for(const file of ['apps/web/src/app/api/admin/games/route.ts','apps/web/src/app/api/learning/catalog/route.ts'])assert.ok(fs.readFileSync(file,'utf8').includes('WITH ${ORDERED_PLACEMENTS_CTE}'));
 console.log('PASS: Admin and Game share ordinals across old gaps and hidden levels.');
 await db.close();
 console.log('PASS: deletion compacts existing gaps, relinks multiple placements, preserves IDs/other islands, updates count and rolls back atomically.');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
