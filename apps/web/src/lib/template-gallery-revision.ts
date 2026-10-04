import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {createVisualRevision} from '../../../game/visual-revision-plugin.mjs';

// Development routes are compiled lazily. A compile-time constant can differ
// between the index, rebuild and upload routes after Game source changes.
const gameRoot=existsSync(resolve(process.cwd(),'../game/src'))?resolve(process.cwd(),'../game'):resolve(process.cwd(),'apps/game');
const live=createVisualRevision(gameRoot);
export function galleryRevision(){return process.env.NODE_ENV==='development'?live.revision():GAME_GALLERY_VISUAL_REVISION;}
