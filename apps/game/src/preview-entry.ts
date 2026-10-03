import Phaser from 'phaser';
import { setPinned, CONTENT_RUNTIME_REVISION } from './services/pinnedRuntime';
import { compileContent } from '../../../packages/shared-types/src/content-runtime';
import { SELECTABLE_AVATAR_IDS } from '../../../packages/shared-types/src/avatars';
import {practiceBlueprint,isPractice} from '../../../packages/shared-types/src/practice';
const params=new URLSearchParams(location.hash.slice(1)),origin=params.get('origin'),sessionId=params.get('session');
let game:Phaser.Game|undefined,activeVersion='',generation=0;
const send=(type:string,data:Record<string,unknown>={})=>{if(origin&&sessionId)parent.postMessage({type,sessionId,versionId:activeVersion,runtimeRevision:CONTENT_RUNTIME_REVISION,...data},origin);};
if(origin&&new URL(origin).origin===origin&&parent!==window&&sessionId){
 window.addEventListener('message',async event=>{
  const b=event.data;if(event.source!==parent||event.origin!==origin||b?.sessionId!==sessionId)return;
  if(b.type==='PREVIEW_PING'){send('PREVIEW_READY');return;}
  if(b.type==='PREVIEW_STOP'){generation++;game?.destroy(true);game=undefined;setPinned(undefined);return;}
  if(b.type!=='PREVIEW_START'||b.runtimeRevision!==CONTENT_RUNTIME_REVISION||!SELECTABLE_AVATAR_IDS.includes(b.heroId)||typeof b.versionId!=='string'||(b.staticPreview!==undefined&&typeof b.staticPreview!=='boolean'))return;
  const staticPreview=b.staticPreview===true;
  const epoch=++generation;let failed=false;
  try{let compiled=compileContent(b.blueprint.levelId,b.blueprint.mechanicType,b.blueprint.gameplayData,b.blueprint.questionPromptVi,b.blueprint.nameVi);activeVersion=b.versionId;game?.destroy(true);
   if(b.practiceSeed!==undefined){const p={version:1,seed:b.practiceSeed,levelId:compiled.blueprint.levelId};if(!isPractice(p,p.levelId)||!['select_extreme','count_composite','count_by_category','count_life_shapes','match_groups','match_picture_sum'].includes(compiled.blueprint.mechanicType))throw Error('Invalid preview practice');const next=practiceBlueprint(p.levelId,p,compiled.blueprint);compiled=compileContent(next.levelId,next.mechanicType,next.gameplayData,next.questionPromptVi,next.nameVi);}
   setPinned({mode:'preview',blueprint:compiled.blueprint,heroId:b.heroId,versionId:b.versionId,sessionId,answers:{},startedAt:Date.now(),finish:async answers=>{if(!staticPreview)send('PREVIEW_COMPLETE',{answers,contentHash:b.contentHash,practiceSeed:b.practiceSeed});}});
   const {gameConfig,setupResponsiveScale}=await import('./main');if(epoch!==generation)return;
   const scenes=(gameConfig.scene as (new()=>Phaser.Scene)[]).map(S=>new S());const key='Gameplay'+compiled.screenId+'Scene';const first=scenes.find(s=>s.sys.settings.key===key);if(!first)throw Error('Unsupported scene');
   // Scene plugins/events do not exist until Systems.init; attach through the scene init hook.
   const target=first as Phaser.Scene & {init?:(data:unknown)=>void};const originalInit=target.init;
   target.init=function(data){
    this.load.on('loaderror',()=>{failed=true;if(epoch===generation)send('PREVIEW_ERROR',{error:'Không tải được hình của trò chơi. Hãy khởi động lại.',code:'ASSET_LOAD_FAILED'});});
    this.events.once('create',()=>{if(epoch===generation&&!failed){if(staticPreview)this.input.enabled=false;send('PREVIEW_RUNNING');}});
    try{originalInit?.call(this,data);}catch(error){failed=true;if(epoch===generation)send('PREVIEW_ERROR',{error:'Không mở được nội dung trò chơi. Hãy khởi động lại.',code:'SCENE_INIT_FAILED'});throw error;}
   };
   game=new Phaser.Game({...gameConfig,scene:[first,...scenes.filter(s=>s.sys.settings.key==='PauseControlsScene')],callbacks:{postBoot:g=>{gameConfig.callbacks?.postBoot?.(g);const unlock=()=>{void import('./services/audio').then(m=>m.soundService.unlock());};document.addEventListener('pointerdown',unlock);g.events.once('destroy',()=>document.removeEventListener('pointerdown',unlock));}}});setupResponsiveScale(game);
  }catch(error){if(epoch!==generation)return;console.error('[Admin preview] initialization failed',error);setPinned(undefined);send('PREVIEW_ERROR',{error:'Không mở được trò chơi. Hãy khởi động lại.',code:'GAME_INIT_FAILED'});}
 });
 window.addEventListener('preview-closed',()=>send('PREVIEW_CLOSED'));
 send('PREVIEW_READY');
}
