import { isSelectableAvatar } from '../../../packages/shared-types/src/avatars';
import {validateMapReviewConfig} from '../../../packages/shared-types/src/region-map-presets';
import Phaser from 'phaser';
import { MAP_PREVIEW_ASSETS, isMapAuthoringRegion, type MapPlacement } from '../../../packages/shared-types/src/region-map';
import {MAP_PREVIEW_PROGRESS,mapLayoutGuidePlacements} from '../../../packages/shared-types/src/region-map-preview';
import { RegionMapPreviewScene } from './scenes/RegionMapPreviewScene';
import { getResponsiveGameDimensions } from './services/mobileViewport';
const params=new URLSearchParams(location.hash.slice(1)),origin=params.get('origin'),session=params.get('session');
let game:Phaser.Game|undefined,epoch=0,versionId='';
const send=(type:string,message?:string)=>{if(origin&&session)parent.postMessage({type,sessionId:session,versionId,message},origin);};
let retiring:Promise<void>=Promise.resolve();
function stop(){const old=game;game=undefined;if(!old)return retiring;retiring=new Promise<void>(resolve=>{old.events.once('destroy',resolve);old.destroy(true);});return retiring;}
/** Same landscape viewport as the client; resizing the iframe must resize its logical Canvas too. */
function fitPreview(instance:Phaser.Game){
 let frame=0;
 const update=()=>{
  frame=0;
  const {width,height}=getResponsiveGameDimensions();
  if(instance.scale.width!==width||instance.scale.height!==height)instance.scale.setGameSize(width,height);
  instance.scale.refresh();
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
 window.addEventListener('resize',schedule);
 window.addEventListener('orientationchange',schedule);
 instance.events.once('destroy',()=>{
  if(frame)cancelAnimationFrame(frame);
  window.removeEventListener('resize',schedule);
  window.removeEventListener('orientationchange',schedule);
 });
 schedule();
}
if(origin&&/^https?:\/\//.test(origin)&&new URL(origin).origin===origin&&session&&parent!==window){
 window.addEventListener('message',async event=>{
  const b=event.data;if(event.source!==parent||event.origin!==origin||b?.sessionId!==session)return;
  if(b.type==='MAP_PREVIEW_PING'){send('MAP_PREVIEW_READY');return;}
  if(b.type==='MAP_PREVIEW_STOP'){++epoch;void stop();return;}
  if(b.type==='MAP_PREVIEW_NEXT_SEAM'&&b.versionId===versionId){const scene=game?.scene.getScene('RegionMapPreviewScene') as RegionMapPreviewScene|undefined;if(scene?.sys.isActive())scene.nextSeam();return;}
  if(b.type!=='MAP_PREVIEW_START'||typeof b.versionId!=='string')return;
  const generation=++epoch;versionId=b.versionId;
  try{
   const config=validateMapReviewConfig(b.config);
   if(!MAP_PREVIEW_ASSETS[config.backgroundAssetId])throw Error('Bản đồ chưa có background canonical để review.');
   if(!isSelectableAvatar(b.heroId)||!['native','mirror'].includes(b.repeatMode)||!MAP_PREVIEW_PROGRESS.includes(b.progress))throw Error('Thông số preview không hợp lệ.');
   if(!Array.isArray(b.placements)||b.placements.length>1000||b.placements.some((p:MapPlacement)=>!p||typeof p.placementId!=='string'||typeof p.levelId!=='string'||typeof p.contentVersionId!=='string'||typeof p.nameVi!=='string'||p.nameVi.length>300||!Number.isInteger(p.order)||p.order<1||typeof p.isBoss!=='boolean'||typeof p.status!=='string'))throw Error('Placements không hợp lệ.');
   if(b.layoutGuide!==undefined&&typeof b.layoutGuide!=='boolean')throw Error('Chế độ minh họa không hợp lệ.');
   if(b.layoutGuide&&(!isMapAuthoringRegion(config.regionId)||b.placements.length))throw Error('Chỉ minh họa bố cục khi chưa có trạm Admin; không trộn với tuyến thật.');
   await stop();await Promise.all([document.fonts.load('800 28px "Baloo 2"'),document.fonts.load('400 17px "Baloo 2"')]);
   if(generation!==epoch)return;
   const scene=new RegionMapPreviewScene({config,placements:b.layoutGuide?mapLayoutGuidePlacements():b.placements,layoutGuide:b.layoutGuide===true,heroId:b.heroId,repeatMode:b.repeatMode,progress:b.progress},(type,message)=>{if(generation===epoch)send(type,message);});
   const dimensions=getResponsiveGameDimensions();
   game=new Phaser.Game({type:Phaser.CANVAS,parent:'game-container',backgroundColor:'#FFF8EE',autoFocus:false,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,...dimensions},fps:{target:30,forceSetTimeOut:true},audio:{noAudio:true},scene:[scene]});
   fitPreview(game);
  }catch(error){if(generation===epoch)send('MAP_PREVIEW_ERROR',error instanceof Error?error.message:'Không mở được preview bản đồ.');}
 });
 send('MAP_PREVIEW_READY');
}
