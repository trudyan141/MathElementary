import Phaser from 'phaser';
import {revision} from 'virtual:game-visual-revision';
let visualRevision=revision;
if(import.meta.hot)import.meta.hot.accept('virtual:game-visual-revision',module=>{if(module){visualRevision=module.revision;send('PREVIEW_READY');}});
import {previewBootData} from './services/previewSceneBoot';
import { setPinned, pinned, CONTENT_RUNTIME_REVISION } from './services/pinnedRuntime';
import { compileContent } from '../../../packages/shared-types/src/content-runtime';
import { SELECTABLE_AVATAR_IDS } from '../../../packages/shared-types/src/avatars';
import {practiceBlueprint,isPractice,PRACTICE_MECHANICS} from '../../../packages/shared-types/src/practice';
const params=new URLSearchParams(location.hash.slice(1)),origin=params.get('origin'),sessionId=params.get('session');
let game:Phaser.Game|undefined,activeVersion='',generation=0,activeThumbnail=false,activeVisualRevision=visualRevision;
let retiring:Promise<void>=Promise.resolve();
// Wait for actual scene/renderer teardown before a new instance pins its content.
function stopGame(){
 const instance=game;game=undefined;if(!instance)return retiring;
 retiring=new Promise<void>(resolve=>{instance.events.once('destroy',()=>resolve());instance.destroy(true);});return retiring;
}
const send=(type:string,data:Record<string,unknown>={})=>{if(origin&&sessionId)parent.postMessage({type,sessionId,versionId:activeVersion,runtimeRevision:CONTENT_RUNTIME_REVISION,visualRevision:type==='PREVIEW_READY'?visualRevision:activeVisualRevision,...data},origin);};
if(origin&&new URL(origin).origin===origin&&parent!==window&&sessionId){
 window.addEventListener('message',async event=>{
  const b=event.data;if(event.source!==parent||event.origin!==origin||b?.sessionId!==sessionId)return;
  if(b.type==='PREVIEW_PING'){send('PREVIEW_READY');return;}
  if(b.type==='PREVIEW_STOP'){activeThumbnail=false;const epoch=++generation;void stopGame().then(()=>{if(epoch===generation)setPinned(undefined);});return;}
  if(b.type!=='PREVIEW_START'||b.runtimeRevision!==CONTENT_RUNTIME_REVISION||!SELECTABLE_AVATAR_IDS.includes(b.heroId)||typeof b.versionId!=='string'||(b.staticPreview!==undefined&&typeof b.staticPreview!=='boolean')||(b.thumbnail!==undefined&&typeof b.thumbnail!=='boolean'))return;
  const thumbnail=b.thumbnail===true,staticPreview=thumbnail||b.staticPreview===true;activeThumbnail=thumbnail;
  const epoch=++generation;activeVersion=b.versionId;activeVisualRevision=visualRevision;let failed=false;
  try{let compiled=compileContent(b.blueprint.levelId,b.blueprint.mechanicType,b.blueprint.gameplayData,b.blueprint.questionPromptVi,b.blueprint.nameVi);await stopGame();if(epoch!==generation)return;
   if(b.practiceSeed!==undefined){const p={version:2,seed:b.practiceSeed,levelId:compiled.blueprint.levelId};if(!isPractice(p,p.levelId)||!PRACTICE_MECHANICS.includes(compiled.blueprint.mechanicType))throw Error('Invalid preview practice');const next=practiceBlueprint(p.levelId,p,compiled.blueprint);compiled=compileContent(next.levelId,next.mechanicType,next.gameplayData,next.questionPromptVi,next.nameVi);}
   setPinned({mode:'preview',thumbnail,blueprint:{...b.blueprint,...compiled.blueprint,worldId:b.blueprint.worldId||compiled.blueprint.worldId,campaignConfig:b.blueprint.campaignConfig,contentVersionId:b.versionId},heroId:b.heroId,versionId:b.versionId,sessionId,answers:{},startedAt:Date.now(),finish:async answers=>{if(!staticPreview)send('PREVIEW_COMPLETE',{answers,bossRounds:pinned()?.bossRounds,contentHash:b.contentHash,practiceSeed:b.practiceSeed});}});
   if(thumbnail)send('PREVIEW_STAGE',{stage:'loading'});const {gameConfig,setupResponsiveScale}=await import('./main');if(epoch!==generation)return;
   if(thumbnail){await Promise.all([document.fonts.load('700 32px Nunito'),document.fonts.load('700 32px "Baloo 2"')]);await document.fonts.ready;if(epoch!==generation)return;}
   let bossContext:import('./models/bossRun').BossRunContext|undefined;
   if(compiled.screenId==='BossRun'){
     const {gameApi}=await import('./services/api'),{setDynamicCatalog,setBossBlueprintSnapshots}=await import('./models/regionPath'),{createBossRun}=await import('./models/bossRun');
     const root=pinned()!,draftReview=['shape_city','measurement_mountain','time_castle'].includes(root.blueprint.worldId)&&Array.isArray(b.authoringReviewPool);
     const levels=draftReview?b.authoringReviewPool:await gameApi.getLearningCatalog(root.blueprint.worldId);if(epoch!==generation)return;
     if(draftReview){
      if(levels.length<10||levels.length>100||new Set(levels.map((level:any)=>level.levelId)).size!==levels.length||levels.some((level:any)=>level.worldId!==root.blueprint.worldId||level.gradeLevel!==root.blueprint.gradeLevel||typeof level.contentVersionId!=='string'||['boss_review','review_manifest'].includes(level.mechanicType)||compileContent(level.levelId,level.mechanicType,level.gameplayData).questions.length!==1))throw Error('Bộ review cần ít nhất 10 revision Admin cùng vùng/lớp, mỗi game đúng một nhiệm vụ.');
      setBossBlueprintSnapshots(levels); // Memory only: drafts never enter the public/offline catalog.
     }else setDynamicCatalog(levels.map((level:any)=>({levelId:level.levelId,order:level.order,nameVi:level.nameVi,isBoss:Boolean(level.isBoss)})),levels,root.blueprint.worldId);
     bossContext=createBossRun('admin-preview',root.blueprint.campaignConfig,levels.map((level:any)=>({levelId:level.levelId,order:level.order,nameVi:level.nameVi,isBoss:Boolean(level.isBoss)})),root.blueprint.levelId,root.blueprint);
     bossContext.previewContext=root;bossContext.previewAnswers={};
   }
   const scenes=(gameConfig.scene as (new()=>Phaser.Scene)[]).map(S=>new S());const key='Gameplay'+compiled.screenId+'Scene';const first=scenes.find(s=>s.sys.settings.key===key);if(!first)throw Error('Unsupported scene');
   // Scene plugins/events do not exist until Systems.init; attach through the scene init hook.
   const target=first as Phaser.Scene & {init?:(data:unknown)=>void};const originalInit=target.init,bootData=previewBootData(bossContext?{context:bossContext}:{levelId:compiled.blueprint.levelId});
   target.init=function(data){
    this.load.on('loaderror',()=>{failed=true;if(epoch===generation)send('PREVIEW_ERROR',{error:'Không tải được hình của trò chơi. Hãy khởi động lại.',code:'ASSET_LOAD_FAILED'});});
    this.events.once('create',()=>{if(epoch===generation&&!failed){
      if(staticPreview)this.input.enabled=false;if(thumbnail){this.game.input.enabled=false;if(this.game.input.keyboard)this.game.input.keyboard.enabled=false;}send('PREVIEW_RUNNING');
      if(thumbnail){send('PREVIEW_STAGE',{stage:'rendering'});const instance=this.game;this.tweens.killAll();this.anims.pauseAll();for(const scene of instance.scene.scenes)scene.input.enabled=false;
       void document.fonts.ready.then(()=>{if(epoch!==generation||failed)return;
        // Two actual render passes after create/font readiness, not a timed guess or blank canvas.
        instance.events.once('postrender',()=>instance.events.once('postrender',()=>{
         if(epoch!==generation||failed)return;
         let image='';try{const canvas=document.createElement('canvas');canvas.width=480;canvas.height=270;const context=canvas.getContext('2d');if(!context)throw Error('Canvas unavailable');context.drawImage(instance.canvas,0,0,480,270);image=canvas.toDataURL('image/webp',.82);canvas.width=canvas.height=0;}
         catch{image='';}
         retiring=new Promise<void>(resolve=>instance.events.once('destroy',()=>resolve()));instance.events.once('destroy',()=>{if(epoch!==generation)return;if(game===instance)game=undefined;setPinned(undefined);if(image)send('PREVIEW_THUMBNAIL',{image,width:480,height:270});else send('PREVIEW_ERROR',{error:'Chưa chụp được ảnh mẫu. Hãy thử lại.',code:'THUMBNAIL_FAILED'});});instance.destroy(true);
        }));
       });
      }
     }});
    try{originalInit?.call(this,bootData(data));const issue=(this as Phaser.Scene & {error?:string}).error;if(issue){failed=true;if(epoch===generation)send('PREVIEW_ERROR',{error:issue,code:'SCENE_CONTENT_UNAVAILABLE'});}}catch(error){failed=true;if(epoch===generation)send('PREVIEW_ERROR',{error:'Không mở được nội dung trò chơi. Hãy khởi động lại.',code:'SCENE_INIT_FAILED'});throw error;}
   };
   game=new Phaser.Game({...gameConfig,autoFocus:false,fps:{forceSetTimeOut:true,target:staticPreview?30:60},...(thumbnail?{scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:1920,height:1080}}:{}),scene:[first,...scenes.filter(s=>bossContext?s!==first:s.sys.settings.key==='PauseControlsScene')],callbacks:{postBoot:g=>{if(thumbnail)return;gameConfig.callbacks?.postBoot?.(g);const unlock=()=>{void import('./services/audio').then(m=>m.soundService.unlock());};document.addEventListener('pointerdown',unlock);g.events.once('destroy',()=>document.removeEventListener('pointerdown',unlock));}}});if(!thumbnail)setupResponsiveScale(game);
  }catch(error){if(epoch!==generation)return;console.error('[Admin preview] initialization failed',error);setPinned(undefined);send('PREVIEW_ERROR',{error:'Không mở được trò chơi. Hãy khởi động lại.',code:'GAME_INIT_FAILED'});}
 });
 // Admin preview uses a timer loop; browser RAF culling must not stall capture/destruction.
 window.addEventListener('error',()=>{if(activeThumbnail)send('PREVIEW_ERROR',{error:'Không dựng được ảnh mẫu game. Hãy thử tải lại.',code:'THUMBNAIL_RUNTIME_FAILED'});});
 window.addEventListener('unhandledrejection',()=>{if(activeThumbnail)send('PREVIEW_ERROR',{error:'Không tải được tài nguyên ảnh mẫu. Hãy thử tải lại.',code:'THUMBNAIL_RESOURCE_FAILED'});});
 window.addEventListener('preview-closed',()=>send('PREVIEW_CLOSED'));
 send('PREVIEW_READY');
}
