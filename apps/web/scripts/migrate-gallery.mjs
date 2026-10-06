// Explicit operator command only. Uses existing configured database; never creates game content.
import {readFile} from 'node:fs/promises';
import './env.mjs';
import {Pool} from 'pg';
if(!process.env.DATABASE_URL)throw Error('Configure DATABASE_URL before the gallery migration');
const pool=new Pool({connectionString:process.env.DATABASE_URL});
const client=await pool.connect();
try{await client.query('BEGIN');await client.query(await readFile(new URL('./migrations/gallery-library-v2.sql',import.meta.url),'utf8'));await client.query('COMMIT');console.log('Gallery metadata tables ready; existing images and game revisions retained.');}
catch(error){await client.query('ROLLBACK');throw error;}
finally{client.release();await pool.end();}
