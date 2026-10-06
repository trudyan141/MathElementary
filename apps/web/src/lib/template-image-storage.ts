import {DeleteObjectsCommand,GetObjectCommand,HeadObjectCommand,ListObjectsV2Command,PutObjectCommand} from '@aws-sdk/client-s3';
import {mkdir,readFile,readdir,rename,stat,unlink,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {storage,storageReady} from './document-storage';

const MAX_BYTES=750_000;
const local=()=>join(process.cwd(),'.cache','template-gallery');
export function galleryStorageMode(){return storageReady()?'r2':process.env.NODE_ENV==='development'?'local':'unavailable';}
export function galleryStorageLocation(revision:string){
 const mode=galleryStorageMode();
 return mode==='r2'?'Cloudflare R2 · template-gallery/v1/'+revision+'/':mode==='local'?join(local(),revision):'Chưa cấu hình kho lưu ảnh dùng chung';
}
export function validGalleryGeneration(generation:string){return generation==='auto'||/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(generation);}
function paths(revision:string,key:string,generation='auto'){
 if(!/^[a-f0-9]{24}$/.test(revision)||!/^[a-f0-9]{64}\.webp$/.test(key)||!validGalleryGeneration(generation))throw Error('INVALID_GALLERY_KEY');
 return {prefix:'template-gallery/v1/'+revision+'/'+generation+'/',file:join(local(),revision,generation,key)};
}
export async function galleryFiles(revision:string,generation='auto'){
 const {prefix}=paths(revision,'0'.repeat(64)+'.webp',generation),mode=galleryStorageMode();
 if(mode==='local'){try{return new Set(await readdir(join(local(),revision,generation)));}catch(error:any){if(error.code==='ENOENT')return new Set<string>();throw error;}}
 if(mode!=='r2')throw Error('GALLERY_STORAGE_UNAVAILABLE');
 const client=storage(),keys=new Set<string>();let token:string|undefined;
 do{const response=await client.send(new ListObjectsV2Command({Bucket:process.env.R2_BUCKET_NAME!,Prefix:prefix,ContinuationToken:token,MaxKeys:1000}));for(const item of response.Contents||[])if(item.Key)keys.add(item.Key.slice(prefix.length));token=response.IsTruncated?response.NextContinuationToken:undefined;}while(token);
 return keys;
}
export async function saveGalleryImage(revision:string,key:string,bytes:Uint8Array,generation='auto'){
 if(bytes.length>MAX_BYTES)throw Error('GALLERY_IMAGE_TOO_LARGE');
 const {prefix,file}=paths(revision,key,generation),mode=galleryStorageMode();
 if(mode==='local'){await mkdir(join(local(),revision,generation),{recursive:true});const temp=file+'.'+randomUUID()+'.tmp';await writeFile(temp,bytes);await rename(temp,file);return;}
 if(mode!=='r2')throw Error('GALLERY_STORAGE_UNAVAILABLE');
 await storage().send(new PutObjectCommand({Bucket:process.env.R2_BUCKET_NAME!,Key:prefix+key,Body:bytes,ContentType:'image/webp',CacheControl:'private, max-age=31536000, immutable',IfNoneMatch:'*'})).catch((error:any)=>{if(error.$metadata?.httpStatusCode!==412)throw error;});
}
export async function loadGalleryImage(revision:string,key:string,generation='auto'){
 const {prefix,file}=paths(revision,key,generation),mode=galleryStorageMode();
 if(mode==='local')return readFile(file);
 if(mode!=='r2')throw Error('GALLERY_STORAGE_UNAVAILABLE');
 const response=await storage().send(new GetObjectCommand({Bucket:process.env.R2_BUCKET_NAME!,Key:prefix+key}));
 if(!response.Body||!response.ContentLength||response.ContentLength>MAX_BYTES)throw Error('INVALID_GALLERY_IMAGE');
 return Buffer.from(await response.Body.transformToByteArray());
}
export async function galleryImageExists(revision:string,key:string,generation='auto'){
 const {prefix,file}=paths(revision,key,generation),mode=galleryStorageMode();
 try{if(mode==='local'){const info=await stat(file);return info.isFile()&&info.size>0&&info.size<=MAX_BYTES;}
  if(mode!=='r2')throw Error('GALLERY_STORAGE_UNAVAILABLE');
  const info=await storage().send(new HeadObjectCommand({Bucket:process.env.R2_BUCKET_NAME!,Key:prefix+key}));return Boolean(info.ContentLength&&info.ContentLength<=MAX_BYTES);
 }catch(error:any){if(error.code==='ENOENT'||error.$metadata?.httpStatusCode===404)return false;throw error;}
}

export type GalleryBatch={id:string;previousGeneration:string;catalogRevision:string;createdAt:string};
function batchPath(revision:string){paths(revision,'0'.repeat(64)+'.webp');return {file:join(local(),revision,'active-batch.json'),key:'template-gallery/v1/'+revision+'/active-batch.json'};}
export async function readGalleryBatch(revision:string):Promise<GalleryBatch|undefined>{
 const {file,key}=batchPath(revision),mode=galleryStorageMode();let bytes:Buffer;
 try{
  if(mode==='local')bytes=await readFile(file);
  else if(mode==='r2'){const response=await storage().send(new GetObjectCommand({Bucket:process.env.R2_BUCKET_NAME!,Key:key}));if(!response.Body||!response.ContentLength||response.ContentLength>1024)throw Error('INVALID_BATCH');bytes=Buffer.from(await response.Body.transformToByteArray());}
  else return undefined;
 }catch(error:any){if(error.code==='ENOENT'||error.$metadata?.httpStatusCode===404)return undefined;throw error;}
 const batch=JSON.parse(bytes.toString());
 if(!validGalleryGeneration(batch.id)||batch.id==='auto'||!validGalleryGeneration(batch.previousGeneration)||!/^[a-f0-9]{64}$/.test(batch.catalogRevision)||typeof batch.createdAt!=='string')throw Error('INVALID_BATCH');
 return batch;
}
export async function writeGalleryBatch(revision:string,batch:GalleryBatch){
 const {file,key}=batchPath(revision),bytes=Buffer.from(JSON.stringify(batch)),mode=galleryStorageMode();
 if(mode==='local'){await mkdir(join(local(),revision),{recursive:true});const temp=file+'.'+randomUUID()+'.tmp';await writeFile(temp,bytes);await rename(temp,file);return;}
 if(mode!=='r2')throw Error('GALLERY_STORAGE_UNAVAILABLE');
 await storage().send(new PutObjectCommand({Bucket:process.env.R2_BUCKET_NAME!,Key:key,Body:bytes,ContentType:'application/json',CacheControl:'no-store'}));
}

// A separate pointer per blueprint avoids lost updates when two cards are repaired concurrently.
export type GalleryRepair={generation:string;baseGeneration:string;previousGeneration?:string};
export async function galleryRepairs(revision:string):Promise<Record<string,GalleryRepair>>{
 paths(revision,'0'.repeat(64)+'.webp');
 const mode=galleryStorageMode(),prefix=`template-gallery/v1/${revision}/repairs/`;
 let names:string[]=[];
 if(mode==='local'){try{names=await readdir(join(local(),revision,'repairs'));}catch(error:any){if(error.code==='ENOENT')return {};throw error;}}
 else if(mode==='r2'){
  let token:string|undefined;
  do{const response=await storage().send(new ListObjectsV2Command({Bucket:process.env.R2_BUCKET_NAME!,Prefix:prefix,ContinuationToken:token}));for(const item of response.Contents||[])if(item.Key)names.push(item.Key.slice(prefix.length));token=response.IsTruncated?response.NextContinuationToken:undefined;}while(token);
 }else throw Error('GALLERY_STORAGE_UNAVAILABLE');
 const entries=await Promise.all(names.filter(n=>/^[a-f0-9]{64}\.webp\.json$/.test(n)).map(async name=>{
  let bytes:Buffer;
  if(mode==='local')bytes=await readFile(join(local(),revision,'repairs',name));
  else {const response=await storage().send(new GetObjectCommand({Bucket:process.env.R2_BUCKET_NAME!,Key:prefix+name}));if(!response.Body||!response.ContentLength||response.ContentLength>1024)throw Error('INVALID_REPAIR');bytes=Buffer.from(await response.Body.transformToByteArray());}
  const pointer=JSON.parse(bytes.toString()) as GalleryRepair;
  if(!validGalleryGeneration(pointer.generation)||pointer.generation==='auto'||!validGalleryGeneration(pointer.baseGeneration)||(pointer.previousGeneration&&!validGalleryGeneration(pointer.previousGeneration)))throw Error('INVALID_REPAIR');
  return [name.slice(0,-5),pointer] as const;
 }));
 return Object.fromEntries(entries);
}
export async function writeGalleryRepair(revision:string,key:string,pointer:GalleryRepair){
 paths(revision,key,pointer.generation);
 const bytes=Buffer.from(JSON.stringify(pointer)),mode=galleryStorageMode();
 if(mode==='local'){const dir=join(local(),revision,'repairs');await mkdir(dir,{recursive:true});const file=join(dir,key+'.json'),temp=file+'.'+randomUUID()+'.tmp';await writeFile(temp,bytes);await rename(temp,file);return;}
 if(mode!=='r2')throw Error('GALLERY_STORAGE_UNAVAILABLE');
 await storage().send(new PutObjectCommand({Bucket:process.env.R2_BUCKET_NAME!,Key:`template-gallery/v1/${revision}/repairs/${key}.json`,Body:bytes,ContentType:'application/json',CacheControl:'no-store'}));
}
/** Repairs belong to the current batch (or auto library); a fresh full rebuild supersedes them. */
export async function galleryRepairFiles(revision:string,baseGeneration:string){
 const pointers=await galleryRepairs(revision),files=new Map<string,string>();
 await Promise.all(Object.entries(pointers).map(async([key,pointer])=>{
  if(pointer.baseGeneration===baseGeneration&&(await galleryFiles(revision,pointer.generation)).has(key))files.set(key,pointer.generation);
 }));
 return files;
}

/** Only accept the actual 480×270 WebP format emitted by the Canvas capture. */
export function decodeGalleryImage(image:unknown){
 if(typeof image!=='string'||image.length>1_000_000||!/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(image))throw Error('INVALID_GALLERY_IMAGE');
 const bytes=Buffer.from(image.slice(image.indexOf(',')+1),'base64');
 if(bytes.length<30||bytes.length>MAX_BYTES||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP'||bytes.readUInt32LE(4)!==bytes.length-8)throw Error('INVALID_GALLERY_IMAGE');
 const chunk=bytes.toString('ascii',12,16);let width=0,height=0;
 if(chunk==='VP8 '&&bytes[23]===0x9d&&bytes[24]===0x01&&bytes[25]===0x2a){width=bytes.readUInt16LE(26)&0x3fff;height=bytes.readUInt16LE(28)&0x3fff;}
 else if(chunk==='VP8L'&&bytes[20]===0x2f){const bits=bytes.readUInt32LE(21);width=(bits&0x3fff)+1;height=((bits>>>14)&0x3fff)+1;}
 else if(chunk==='VP8X'){width=bytes.readUIntLE(24,3)+1;height=bytes.readUIntLE(27,3)+1;}
 if(width!==480||height!==270)throw Error('INVALID_GALLERY_DIMENSIONS');
 return bytes;
}


export type GalleryObject={key:string;revision:string;generation:string;filename:string;modified:number;size:number};
const galleryObjectPattern=/^template-gallery\/v1\/([a-f0-9]{24})\/(auto|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})\/([a-f0-9]{64}\.webp)$/;
/** Inventory only owned WebP objects; ignore documents, unknown keys and metadata. */
export async function galleryInventory():Promise<GalleryObject[]>{
 const objects:GalleryObject[]=[],mode=galleryStorageMode();
 function add(key:string,modified:number,size:number){const match=galleryObjectPattern.exec(key);if(match)objects.push({key,revision:match[1],generation:match[2],filename:match[3],modified,size});}
 if(mode==='local'){
  let revisions:string[];try{revisions=await readdir(local());}catch(error:any){if(error.code==='ENOENT')return [];throw error;}
  for(const revision of revisions.filter(r=>/^[a-f0-9]{24}$/.test(r))){
   for(const dir of await readdir(join(local(),revision),{withFileTypes:true}))if(dir.isDirectory()&&!dir.isSymbolicLink()&&validGalleryGeneration(dir.name)){
    for(const file of await readdir(join(local(),revision,dir.name),{withFileTypes:true}))if(file.isFile()&&/^[a-f0-9]{64}\.webp$/.test(file.name)){
     const info=await stat(join(local(),revision,dir.name,file.name));add(`template-gallery/v1/${revision}/${dir.name}/${file.name}`,info.mtimeMs,info.size);
    }
   }
  }
 }else if(mode==='r2'){
  let token:string|undefined;
  do{const response=await storage().send(new ListObjectsV2Command({Bucket:process.env.R2_BUCKET_NAME!,Prefix:'template-gallery/v1/',ContinuationToken:token,MaxKeys:1000}));for(const item of response.Contents||[])if(item.Key)add(item.Key,item.LastModified?.getTime()||Date.now(),item.Size||0);token=response.IsTruncated?response.NextContinuationToken:undefined;}while(token);
 }else throw Error('GALLERY_STORAGE_UNAVAILABLE');
 return objects;
}
export async function deleteGalleryObjects(objects:GalleryObject[]){
 // Validate the entire deletion list before touching storage.
 for(const object of objects)if(!galleryObjectPattern.test(object.key)||object.key!==`template-gallery/v1/${object.revision}/${object.generation}/${object.filename}`)throw Error('INVALID_GALLERY_KEY');
 const mode=galleryStorageMode();let deleted=0,bytes=0,failed=0;
 for(let offset=0;offset<objects.length;offset+=1000){
  const chunk=objects.slice(offset,offset+1000);
  if(mode==='r2'){
   const response=await storage().send(new DeleteObjectsCommand({Bucket:process.env.R2_BUCKET_NAME!,Delete:{Objects:chunk.map(o=>({Key:o.key})),Quiet:false}}));
   const acknowledged=new Set((response.Deleted||[]).map(o=>o.Key));
   for(const object of chunk){if(acknowledged.has(object.key)){deleted++;bytes+=object.size;}else failed++;}
  }else if(mode==='local'){
   for(const object of chunk){try{await unlink(paths(object.revision,object.filename,object.generation).file);deleted++;bytes+=object.size;}catch(error:any){if(error.code!=='ENOENT')failed++;}}
  }else throw Error('GALLERY_STORAGE_UNAVAILABLE');
 }
 return {deleted,bytes,failed};
}
