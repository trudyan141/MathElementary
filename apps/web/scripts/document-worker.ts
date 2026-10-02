// Operator-run only: credentials are loaded by the existing env loader on the worker host.
import './env.mjs';
import { Pool } from 'pg';
import { workerTick,expireSources,cleanupTemp } from '../src/lib/document-worker';
if(!process.env.DATABASE_URL)throw Error('Configure DATABASE_URL on worker host');
const db=new Pool({connectionString:process.env.DATABASE_URL});let stopped=false;
process.on('SIGINT',()=>{stopped=true;});process.on('SIGTERM',()=>{stopped=true;});
async function main(){try{let sweeps=0;while(!stopped){if(sweeps++%60===0){await expireSources(db);await cleanupTemp();}const worked=await workerTick(db);if(!worked)await new Promise(r=>setTimeout(r,1000));}}finally{await db.end();}}
void main().catch(()=>{console.error('Document worker stopped; check infrastructure configuration.');process.exitCode=1;});
