import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {AUTHORING_SET_SCHEMA,bindAuthoringEntry,sameAuthoredPayload} from '../apps/web/src/lib/game-authoring-set';
const require=createRequire(process.cwd()+'/package.json');
const {PGlite}=require('@electric-sql/pglite');
async function main(){const db=new PGlite();await db.exec('CREATE TABLE game_blueprints(blueprint_id text PRIMARY KEY); INSERT INTO game_blueprints VALUES (\'a\'),(\'b\');');await db.exec(AUTHORING_SET_SCHEMA);await db.exec(AUTHORING_SET_SCHEMA);
 await bindAuthoringEntry(db,'city','HK01','a');await bindAuthoringEntry(db,'city','HK01','a');await bindAuthoringEntry(db,'city','HK01','b');
 assert.deepEqual((await db.query('SELECT blueprint_id FROM game_authoring_set_entries')).rows,[{blueprint_id:'a'}]);
 await assert.rejects(()=>bindAuthoringEntry(db,'city','HK02','a'));await assert.rejects(()=>bindAuthoringEntry(db,'city','HK03','missing'));
 assert(sameAuthoredPayload({groups:[{count:2,asset:'cube'}],authoringSet:'set',stationCode:'HK10'},{groups:[{asset:'cube',count:2}]}));assert(!sameAuthoredPayload({count:2},{count:3}));
 await db.close();console.log('PASS: actual additive PostgreSQL authoring provenance, idempotent resume, no reassignment/duplicate/FK orphan, immutable payload comparison ignores only authoring labels.');}
void main();
