import {createHash} from 'node:crypto';
import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {createTemplateDependencies} from '../../../game/template-visual-dependencies.mjs';
import {compileContent,CONTENT_RUNTIME_REVISION} from '../../../../packages/shared-types/src/content-runtime';
import {templateBlueprint,type GameTemplate} from './game-template-presentation';
import {galleryRevision} from './template-gallery-revision';

export type GalleryFingerprint={value:string;parts:Record<string,string>;unknown:boolean};
const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const root=existsSync(resolve(process.cwd(),'../game/src'))?resolve(process.cwd(),'../game'):resolve(process.cwd(),'apps/game');
const snapshots=new Map<string,{time:number;value:ReturnType<ReturnType<typeof createTemplateDependencies>['snapshot']>}>();
const dependencies=createTemplateDependencies(root),cache=new Map<string,{time:number;fingerprint:GalleryFingerprint}>();
export function templateFingerprint(template:GameTemplate):GalleryFingerprint{
 const blueprint=templateBlueprint(template),compiled=compileContent(blueprint.levelId,blueprint.mechanicType,blueprint.gameplayData,blueprint.questionPromptVi,blueprint.nameVi),key=template.id+'|'+JSON.stringify(blueprint),old=cache.get(key);
 if(old&&Date.now()-old.time<1000)return old.fingerprint;
 let snapshot=typeof GAME_GALLERY_DEPENDENCIES!=='undefined'?GAME_GALLERY_DEPENDENCIES[compiled.screenId]:undefined;
 if(process.env.NODE_ENV==='development'){const saved=snapshots.get(compiled.screenId);if(saved&&Date.now()-saved.time<1000)snapshot=saved.value;else{snapshot=dependencies.snapshot(compiled.screenId);snapshots.set(compiled.screenId,{time:Date.now(),value:snapshot});}}
 const unknown=!snapshot||snapshot.unknown,art={...snapshot?.art};
 for(const value of JSON.stringify(blueprint).matchAll(/"([^"\\]+)"/g))if(snapshot?.registry[value[1]])art[value[1]]=snapshot.registry[value[1]];
 const parts={blueprint:hash(blueprint),runtime:hash(CONTENT_RUNTIME_REVISION),code:hash(snapshot?.code),art:hash({art,direct:snapshot?.direct}),font:hash(snapshot?.font),capture:hash({width:480,height:270,hero:'chibi_bo_superman',format:'webp',quality:.82}),...(unknown?{unknown:galleryRevision()}: {})};
 const fingerprint={value:hash(parts),parts,unknown};cache.set(key,{time:Date.now(),fingerprint});return fingerprint;
}
export function fingerprintReasons(saved:GalleryFingerprint|undefined,current:GalleryFingerprint){
 if(!saved)return ['Ảnh legacy chưa có fingerprint theo mẫu; cần đồng bộ'];
 const labels:Record<string,string>={blueprint:'Cấu hình mẫu đổi',runtime:'Runtime đổi',code:'Scene hoặc code dùng chung đổi',art:'Asset hoặc cấu hình asset đổi',font:'Font đổi',capture:'Cấu hình chụp đổi',unknown:'Chưa xác định phạm vi thay đổi'};
 return [...new Set(Object.keys(current.parts).filter(part=>current.parts[part]!==saved.parts[part]).map(part=>labels[part]||part))];
}
