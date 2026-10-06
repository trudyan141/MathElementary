import {mkdir,readFile,writeFile,rename,open,unlink} from 'node:fs/promises';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {pool} from './pool';
import type {Pool,PoolClient} from 'pg';
import type {GalleryFingerprint} from './template-gallery-fingerprint';

export type GalleryPointer={revision:string;key:string;generation:string;storedAt:string;blueprint:string;runtimeRevision:string;fingerprint?:GalleryFingerprint;verified:boolean};
export type GalleryImageRecord={current:GalleryPointer;backup?:GalleryPointer;missing?:boolean;version:string};
export type GalleryTarget={fingerprint:GalleryFingerprint;pointerVersion:string|null;status:'pending'|'success'|'failed';attempts:number;error?:{code:string;message:string;stage:string}};
export type GalleryJob={id:string;kind:'all'|'changed'|'repair';createdAt:string;visualRevision:string;runtimeRevision:string;targets:Record<string,GalleryTarget>;confirmedAt?:string};
export type GalleryState={images:Record<string,GalleryImageRecord>;job?:GalleryJob;imported:boolean;unmapped:number;version:string};
const empty=():GalleryState=>({images:{},imported:false,unmapped:0,version:'initial'});
const directory=()=>join(process.cwd(),'.cache','template-gallery');
const file=()=>join(directory(),'library-v2.json');
export class GalleryStoreError extends Error{constructor(readonly code:string,message:string){super(message);}}
function unavailable(error:unknown):never{
 if((error as {code?:string})?.code==='42P01')throw new GalleryStoreError('GALLERY_SCHEMA_REQUIRED','Metadata gallery chưa được migrate. Chạy migration gallery đã chuẩn bị; ảnh R2 cũ được giữ nguyên.');
 throw error;
}
async function databaseState(client:Pick<Pool,'query'>|Pick<PoolClient,'query'>):Promise<GalleryState>{
 const result=await client.query(`SELECT COALESCE((SELECT jsonb_object_agg(template_id,payload) FROM admin_gallery_images),'{}'::jsonb) AS images,
 (SELECT payload FROM admin_gallery_jobs WHERE job_id=(SELECT active_job FROM admin_gallery_state WHERE id=1)) AS job,
 (SELECT payload FROM admin_gallery_state WHERE id=1) AS state`);
 return {...empty(),...result.rows[0].state,images:result.rows[0].images,job:result.rows[0].job||undefined};
}
export async function readGalleryState():Promise<GalleryState>{
 if(pool)try{return await databaseState(pool);}catch(error){unavailable(error);}
 if(process.env.NODE_ENV!=='development')throw new GalleryStoreError('GALLERY_DATABASE_REQUIRED','Index gallery cần Postgres hiện có.');
 try{return JSON.parse(await readFile(file(),'utf8'));}catch(error){if((error as {code?:string}).code==='ENOENT')return empty();throw error;}
}
/** Serialize pointer/job updates across tabs. Never initialize schema inside a request. */
export async function changeGalleryState<T>(change:(state:GalleryState)=>T|Promise<T>):Promise<T>{
 if(pool){const client=await pool.connect();try{
  await client.query('BEGIN');await client.query("SET LOCAL lock_timeout = '5s'");await client.query('SELECT pg_advisory_xact_lock(74712026)');
  const state=await databaseState(client),before=JSON.stringify(state.images),result=await change(state);state.version=randomUUID();
  const previous=JSON.parse(before) as GalleryState['images'];
  for(const [id,value] of Object.entries(state.images))if(JSON.stringify(value)!==JSON.stringify(previous[id]))await client.query(`INSERT INTO admin_gallery_images(template_id,payload) VALUES($1,$2::jsonb) ON CONFLICT(template_id) DO UPDATE SET payload=EXCLUDED.payload`,[id,JSON.stringify(value)]);
  if(state.job)await client.query(`INSERT INTO admin_gallery_jobs(job_id,payload) VALUES($1,$2::jsonb) ON CONFLICT(job_id) DO UPDATE SET payload=EXCLUDED.payload`,[state.job.id,JSON.stringify(state.job)]);
  await client.query(`INSERT INTO admin_gallery_state(id,active_job,payload) VALUES(1,$1,$2::jsonb) ON CONFLICT(id) DO UPDATE SET active_job=EXCLUDED.active_job,payload=EXCLUDED.payload`,[state.job?.id||null,JSON.stringify({imported:state.imported,unmapped:state.unmapped,version:state.version})]);
  await client.query('COMMIT');return result;
 }catch(error){await client.query('ROLLBACK');unavailable(error);}finally{client.release();}}
 if(process.env.NODE_ENV!=='development')throw new GalleryStoreError('GALLERY_DATABASE_REQUIRED','Index gallery cần Postgres hiện có.');
 await mkdir(directory(),{recursive:true});const lock=file()+'.lock';let handle;
 for(let attempt=0;attempt<40&&!handle;attempt++)try{handle=await open(lock,'wx');}catch(error){if((error as {code?:string}).code!=='EEXIST')throw error;await new Promise(resolve=>setTimeout(resolve,25));}
 if(!handle)throw new GalleryStoreError('GALLERY_INDEX_BUSY','Index đang được cập nhật ở tab khác. Thử lại.');
 try{const state=await readGalleryState(),result=await change(state);state.version=randomUUID();const temp=file()+'.'+randomUUID()+'.tmp';await writeFile(temp,JSON.stringify(state));await rename(temp,file());return result;}finally{await handle.close();await unlink(lock);}
}
