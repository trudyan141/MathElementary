import { Pool } from 'pg';
const host = globalThis as unknown as { mathPool?: Pool };
export const pool = process.env.DATABASE_URL ? (host.mathPool ||= new Pool({ connectionString: process.env.DATABASE_URL, max: 5, connectionTimeoutMillis: 5000 })) : null;
