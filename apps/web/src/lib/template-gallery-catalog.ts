import {createHash} from 'node:crypto';
import {CONTENT_RUNTIME_REVISION} from '../../../../packages/shared-types/src/content-runtime';
import {GAME_TEMPLATES} from './game-builder';
import {templateBlueprint} from './game-template-presentation';
export const galleryKey=(blueprint:string)=>createHash('sha256').update(CONTENT_RUNTIME_REVISION+'|'+blueprint).digest('hex')+'.webp';
export const galleryCatalogRevision=()=>createHash('sha256').update(JSON.stringify(GAME_TEMPLATES.map(t=>templateBlueprint(t)))).digest('hex');
export const galleryImageUrl=(revision:string,key:string,generation='auto')=>'/api/admin/games/template-images?revision='+revision+'&key='+key+'&generation='+generation;
