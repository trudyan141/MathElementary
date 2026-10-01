import { readFile } from 'node:fs/promises';
import './env.mjs';
import { Pool } from 'pg';
import { getMigrations } from 'better-auth/db/migration';
if (!process.env.DATABASE_URL || !process.env.BETTER_AUTH_SECRET) throw new Error('Set DATABASE_URL and BETTER_AUTH_SECRET before migration');
const pool = new Pool({connectionString:process.env.DATABASE_URL});
try {
 const migration = await getMigrations({database:pool,secret:process.env.BETTER_AUTH_SECRET});
 if (migration.unsafeChanges.length || migration.schemaProblems.length) throw new Error('Review schema conflicts before applying migration');
 await migration.runMigrations();
 await pool.query(await readFile(new URL('../src/lib/schema.sql',import.meta.url),'utf8'));
 console.log('Auth and Phase 1 tables ready');
} finally {await pool.end();}
