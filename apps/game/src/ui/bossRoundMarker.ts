import Phaser from 'phaser';
import manifest from '../../public/assets/shared/asset-manifest.json';
import { normalizeGameplayPolicy } from '../../../../packages/shared-types/src/gameplay-policy';
import type { BossRunContext } from '../models/bossRun';
import { art, framedArt, numberDisplay } from './gameplayArt';

const sharedAssets = new Set(Object.values(manifest.families).flatMap(family => Object.keys(family.assets)));

export function bossPresentation(context?: BossRunContext) {
  const policy = normalizeGameplayPolicy(context?.bossBlueprint?.campaignConfig, true).boss!;
  const isForestBoss = !context || context.bossLevelId === 'nf_010';
  const configured = context?.bossBlueprint?.campaignConfig?.boss;
  const publishedPool=context?.bossBlueprint?.gameplayData.bossSelection==='published_region';
  const payloadActor=context?.bossBlueprint?.gameplayData.bossActorAssetId;
  const actor = (publishedPool&&typeof payloadActor==='string'?payloadActor:undefined) || configured?.actorAssetId || (isForestBoss ? policy.actorAssetId : undefined);
  const isLightingChallenge=actor==='boss_geometry_robot';
  const isTimeCastle=actor==='boss_time_dragon'&&context?.bossBlueprint?.worldId==='time_castle';
  const isMountainSummit=actor==='boss_measurement_yeti'&&context?.bossBlueprint?.worldId==='measurement_mountain';
  const progressItem = isLightingChallenge?'nene_newton_bulb':configured?.progressItemAssetId || (isMountainSummit?'mountain_flag':publishedPool?'forest_log':undefined) || (isForestBoss ? policy.progressItemAssetId : undefined);
  return {
    isTimeCastle,
    isLightingChallenge,
    isMountainSummit,
    actorAssetId: actor && sharedAssets.has(actor) ? actor : undefined,
    progressItemAssetId: progressItem && sharedAssets.has(progressItem) ? progressItem : undefined,
    progressItemNameVi: isLightingChallenge?'đèn':configured?.progressItemNameVi || (isMountainSummit?'lá cờ':isForestBoss||publishedPool ? policy.progressItemNameVi : 'vật phẩm'),
    rounds: context?.levelIds.length || policy.rounds,
  };
}

export function bossPresentationAssets(context?: BossRunContext) {
  const presentation = bossPresentation(context);
  return [presentation.actorAssetId, presentation.progressItemAssetId,...(presentation.isLightingChallenge?['nene_newton_bulb-off']:[])].filter((asset): asset is string => Boolean(asset));
}

export function drawBossRoundMarker(scene: Phaser.Scene, context?: BossRunContext) {
  if (!context) return;
  const { actorAssetId, progressItemAssetId, rounds,isLightingChallenge,isMountainSummit,isTimeCastle } = bossPresentation(context);
  if (!actorAssetId || !progressItemAssetId) return;
  const { width, height } = scene.scale;
  const centerX = width * .855;
  const total = Math.min(rounds, 10);
  const remaining = Math.max(0, total - context.completed.length);
  const markerY = height * .27;
  art(scene, centerX, markerY, 'wooden_sign', 80).setDisplaySize(Math.min(260, width * .2), 84);
  numberDisplay(scene, centerX, markerY, isLightingChallenge?Math.min(total,context.completed.length):remaining, 31);
  for (let index = 0; index < total; index++) {
    const col = index % 5, row = Math.floor(index / 5);
    const x = centerX + (col - 2) * Math.min(38, width * .03);
    const y = height * (.355 + row * .045);
    if(isLightingChallenge)art(scene,x,y,index<context.completed.length?'nene_newton_bulb':'nene_newton_bulb-off',42);
    else art(scene, x, y, progressItemAssetId, 35).setAlpha(context.bossLevelId==='av_019'||isMountainSummit||isTimeCastle?(index<context.completed.length?1:.28):(index<context.completed.length ? .28 : 1));
  }
  const actorAsset=Object.values(manifest.families).map(family=>family.assets as Record<string,{frames?:Record<string,unknown>}>).find(assets=>assets[actorAssetId])?.[actorAssetId];
  if (actorAsset?.frames?.idle) framedArt(scene, centerX, height * .64, actorAssetId, 'idle', Math.min(225,height*.29)).setOrigin(.5, 1);
  else art(scene, centerX, height * .64, actorAssetId, Math.min(225,height*.29)).setOrigin(.5, 1);
}

/** One reserved area for each prop, shared by closed/open summit states. */
export function mountainSummitLayout(width:number,height:number){
  const stationHeight=Math.min(320,height*.31),stationX=width*.46,stationY=height*.83;
  const flagHeight=Math.min(64,height*.065,width*.065/(1387/819));
  const spacing=flagHeight*(1387/819)+14,rowStep=flagHeight+22;
  const lastFlagY=stationY-stationHeight-18-flagHeight/2;
  const startX=stationX-2*spacing;
  return {stationX,stationY,stationHeight,flagHeight,spacing,rowStep,startX,
    firstFlagY:lastFlagY-rowStep,countX:startX-flagHeight*(1387/819)/2-70,countY:lastFlagY-rowStep/2};
}
