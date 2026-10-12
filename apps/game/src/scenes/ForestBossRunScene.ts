import {normalizeGameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';
import {pinned,setPinned} from '../services/pinnedRuntime';
import type {PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import Phaser from 'phaser';
import type {LevelResult} from '../models/tapCount';
import {clearBossRun,createBossRun,readBossRun,saveBossRun,type BossRunContext} from '../models/bossRun';
import {blueprintForLevel,clearBossBlueprintSnapshots,setBossBlueprintSnapshots,setDynamicCatalog,getActiveCatalog} from '../models/regionPath';
import {requestPractice} from '../services/practiceSession';
import {gameApi} from '../services/api';
import {safeUUID} from '@math-for-kids/shared-types';
import {art,framedArt,gameButton,loadShared,numberDisplay} from '../ui/gameplayArt';
import {bossPresentation,mountainSummitLayout} from '../ui/bossRoundMarker';
import manifest from '../../public/assets/shared/asset-manifest.json';
import {soundService} from '../services/audio';

/** Runs ten distinct, randomized forest games in ascending difficulty before resolving the boss reward. */
export class ForestBossRunScene extends Phaser.Scene {
  private context?:BossRunContext;
  private bossLevelId='nf_010';
  private unavailable=false;
  private lightingCompleteShown=false;
  constructor(){super('GameplayBossRunScene');}
  init(data:{context?:BossRunContext;levelId?:string}={}){this.lightingCompleteShown=false;this.unavailable=false;this.context=undefined;const childId=gameApi.getProfile().childId;this.bossLevelId=data.context?.bossLevelId||data.levelId||'nf_010';this.context=data.context||(pinned()?.mode==='preview'?undefined:readBossRun(childId,this.bossLevelId));}
  private regionId(){return (this.context?.bossBlueprint||blueprintForLevel(this.bossLevelId)?.blueprint)?.worldId||'number_forest';}
  private backgroundKey(){return this.regionId()==='time_castle'?'castle_garden_bg':this.regionId()==='measurement_mountain'?'mountain_garden_bg':this.regionId()==='shape_city'?'shape_city_path_tile_v1':this.regionId()==='subtraction_river'?'river_lotus_bay_bg':this.regionId()==='addition_village'?'phase3_addition_village_bg':'loading_forest_clearing';}
  preload(){const boss=this.context?.bossBlueprint||blueprintForLevel(this.bossLevelId)?.blueprint,policy=bossPresentation(this.context||{bossRunId:'',bossLevelId:this.bossLevelId,childId:'',levelIds:[],blueprints:[],bossBlueprint:boss,completed:[]});loadShared(this,['loading_forest_clearing',...(this.regionId()==='time_castle'?['castle_garden_bg']:[]),...(this.regionId()==='measurement_mountain'?['mountain_garden_bg','mountain_summit_station','boss_measurement_yeti_clap']:[]),...(this.regionId()==='shape_city'?['shape_city_path_tile_v1']:[]),...(this.regionId()==='subtraction_river'?['river_lotus_bay_bg']:[]),'wooden_sign','cta_play_plate','number_glyphs','nene_idle',gameApi.getChosenAvatarId(),...(policy.actorAssetId?[policy.actorAssetId]:[]),...(policy.progressItemAssetId?[policy.progressItemAssetId]:[]),...(policy.isLightingChallenge?['nene_newton_bulb-off']:[])]);if(this.regionId()==='addition_village'&&!this.textures.exists('phase3_addition_village_bg'))this.load.image('phase3_addition_village_bg','assets/phase-03/addition-village-path-tile.png');}
  create(){
    if(this.context){
      setBossBlueprintSnapshots([...this.context.blueprints,...(this.context.bossBlueprint?[this.context.bossBlueprint]:[])]);
      if(!this.context.introSeen)this.showChallenge();else this.runCurrentRound();
      return;
    }
    this.showPreparing();
    void this.prepareFreshRun();
  }
  private showPreparing(){
    const {width,height}=this.scale,bg=this.add.image(width/2,height/2,this.backgroundKey());bg.setScale(Math.max(width/bg.width,height/bg.height));
    art(this,width/2,height*.34,'wooden_sign',150).setDisplaySize(Math.min(850,width*.66),150);
    this.add.text(width/2,height*.34,'Các bạn đang chuẩn bị thử thách nhé!',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'34px',fontStyle:'bold',color:'#5C3D2E',align:'center',wordWrap:{width:width*.58}}).setOrigin(.5);
    art(this,width/2,height*.83,'nene_idle',Math.min(240,height*.28)).setOrigin(.5,1);
  }
  private async prepareFreshRun(){
    const regionId=this.regionId(),levels=await gameApi.getLearningCatalog(regionId);
    if(levels.length||regionId!=='number_forest'){setDynamicCatalog(levels.map((level:any)=>({levelId:level.levelId,order:level.order,nameVi:level.nameVi,isBoss:Boolean(level.isBoss)})),levels,regionId);}
    if(!this.sys.isActive())return;
    this.children.removeAll(true);
    if(!this.context){
      try{this.context=createBossRun(gameApi.getProfile().childId,blueprintForLevel(this.bossLevelId)?.blueprint.campaignConfig,getActiveCatalog(),this.bossLevelId);}catch{this.unavailable=true;}
    }
    if(this.unavailable||!this.context){const {width,height}=this.scale;this.add.image(width/2,height/2,this.backgroundKey()).setDisplaySize(width,height);this.add.text(width/2,height*.42,'Các bạn đang chuẩn bị đủ trò chơi cho thử thách nhé!',{fontFamily:'Nunito',fontSize:'34px',color:'#5C3D2E',align:'center',wordWrap:{width:width*.72}}).setOrigin(.5);this.add.image(width/2,height*.62,'cta_play_plate').setDisplaySize(290,110).setInteractive({useHandCursor:true}).on('pointerup',()=>this.scene.start('WorldMapScene',{view:'region-level-path',regionId:this.regionId()}));this.add.text(width/2,height*.62,'Về bản đồ',{fontFamily:'Nunito',fontSize:'30px',color:'#5C3D2E'}).setOrigin(.5);return;}
    setBossBlueprintSnapshots([...this.context.blueprints,...(this.context.bossBlueprint?[this.context.bossBlueprint]:[])]);
    if(!this.context.introSeen){this.showChallenge();return;}
    this.runCurrentRound();
  }
  private showChallenge(complete=false){
    const context=this.context!,presentation=bossPresentation(context),{width,height}=this.scale;
    const bg=this.add.image(width/2,height/2,this.backgroundKey());bg.setScale(Math.max(width/bg.width,height/bg.height));
    const bossName=context.bossBlueprint?.nameVi||'Người bạn trong rừng';
    art(this,width*.49,145,'wooden_sign',170).setDisplaySize(Math.min(900,width*.68),175);
    const titleWidth=Math.min(820,width*.60);
    this.add.text(width*.49,140,presentation.isLightingChallenge?(complete?'Hoan hô!\nThành phố sáng rồi!':'Con giúp Robot\nthắp sáng thành phố nhé!'):(complete&&presentation.isTimeCastle?'Hoan hô!\nĐủ bánh răng rồi!':complete&&presentation.isMountainSummit?'Hoan hô!\nTrạm ngắm sao mở rồi!':`${bossName}\ncần ${presentation.rounds} ${presentation.progressItemNameVi}!`),{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'35px',fontStyle:'bold',color:'#5C3D2E',align:'center',wordWrap:{width:titleWidth},padding:{top:6,bottom:6},lineSpacing:-2}).setOrigin(.5).setFixedSize(titleWidth,112);
    const actorX=width*.80,actorY=height*.65,summit=mountainSummitLayout(width,height);
    if(presentation.isMountainSummit)framedArt(this,summit.stationX,summit.stationY,'mountain_summit_station',complete?'open':'closed',summit.stationHeight).setOrigin(.5,1);
    if(complete&&presentation.isMountainSummit){
      for(const pose of ['apart','together'])framedArt(this,0,0,'boss_measurement_yeti_clap',pose,360).destroy();
      const key='mountain-yeti:clap';if(!this.anims.exists(key))this.anims.create({key,frames:[{key:'boss_measurement_yeti_clap',frame:'apart'},{key:'boss_measurement_yeti_clap',frame:'together'}],frameRate:5,repeat:1});
      const actor=this.add.sprite(actorX,actorY,'boss_measurement_yeti_clap','together').setOrigin(.5,1);actor.setScale(Math.min(360,height*.43)/actor.height);if(!soundService.settings.reducedMotion)actor.play(key);
    }else if(presentation.actorAssetId){
      const actorAsset=Object.values(manifest.families).map(family=>family.assets as Record<string,{frames?:Record<string,unknown>}>).find(assets=>assets[presentation.actorAssetId!])?.[presentation.actorAssetId!];
      if(actorAsset?.frames?.idle)framedArt(this,actorX,actorY,presentation.actorAssetId,complete&&actorAsset.frames?.celebrate?'celebrate':'idle',Math.min(360,height*.43)).setOrigin(.5,1);
      else art(this,actorX,actorY,presentation.actorAssetId,Math.min(360,height*.43)).setOrigin(.5,1);
    }
    art(this,width*.18,height*.76,gameApi.getChosenAvatarId(),Math.min(260,height*.35)).setOrigin(.5,1);
    art(this,width*.90,height*.91,'nene_idle',Math.min(200,height*.25)).setOrigin(.5,1);
    const total=Math.min(10,presentation.rounds),cols=5,spacing=presentation.isLightingChallenge?Math.min(130,width*.085):Math.min(92,width*.065),logSize=presentation.isLightingChallenge?Math.min(140,height*.16,width*.10):Math.min(76,height*.1),rowStep=presentation.isLightingChallenge?Math.min(130,height*.145):Math.min(92,height*.105),startX=width*.46-(Math.min(cols,total)-1)*spacing/2;
    if(presentation.progressItemAssetId)for(let index=0;index<total;index++)art(this,presentation.isMountainSummit?summit.startX+(index%cols)*summit.spacing:startX+(index%cols)*spacing,presentation.isMountainSummit?summit.firstFlagY+Math.floor(index/cols)*summit.rowStep:height*.46+Math.floor(index/cols)*rowStep,presentation.isLightingChallenge?(complete?'nene_newton_bulb':'nene_newton_bulb-off'):presentation.progressItemAssetId,presentation.isMountainSummit?summit.flagHeight:logSize);
    if(!presentation.isLightingChallenge)numberDisplay(this,presentation.isMountainSummit?summit.countX:width*.46,presentation.isMountainSummit?summit.countY:height*.68,presentation.rounds,presentation.isMountainSummit?48:55);
    if(complete){soundService.playCorrectChime();this.time.delayedCall(soundService.settings.reducedMotion?600:1100,()=>this.runCurrentRound());return;}
    gameButton(this,presentation.isMountainSummit?summit.stationX:width/2,height-92,'Giúp bạn ấy',()=>{this.context={...context,introSeen:true};saveBossRun(this.context);this.runCurrentRound();},false,310);
  }
  private runCurrentRound(){
    const index=this.context!.completed.length;
    if(index<this.context!.levelIds.length){
      const levelId=this.context!.levelIds[index],mapped=blueprintForLevel(levelId);
      if(!mapped){this.scene.start('WorldMapScene',{view:'region-level-path',regionId:this.regionId()});return;}
      if(this.context!.previewContext){
        const context=this.context!,root=context.previewContext!,runId=safeUUID();
        setPinned({...root,blueprint:mapped.blueprint,versionId:mapped.blueprint.contentVersionId||root.versionId,answers:{},startedAt:Date.now(),finish:async (answers,finishedScene)=>{
          if(context.completed.some(run=>run.runId===runId))return;
          if(!finishedScene?.sys.isActive())throw Error('Preview game is no longer active');
          if(!mapped.blueprint.contentVersionId)throw Error('Published preview revision unavailable');
          (root.bossRounds??=[]).push({levelId,contentVersionId:mapped.blueprint.contentVersionId,answers:{...answers}});
          context.previewAnswers={...context.previewAnswers,...answers};context.completed.push({levelId,runId});
          setPinned(root);
          if(context.completed.length===context.levelIds.length)await root.finish(context.previewAnswers);
          finishedScene.scene.start('GameplayBossRunScene',{context});
        }});
        this.scene.start('Gameplay'+mapped.screenId+'Scene',{levelId,bossContext:context,runId});return;
      }
      try{const enter=(practice:PracticeDescriptor)=>{const active={levelId,runId:safeUUID(),practice};this.context={...this.context!,activeRun:active};saveBossRun(this.context);this.scene.start('Gameplay'+mapped.screenId+'Scene',{levelId,practice,bossContext:this.context,runId:active.runId});};if(this.context!.activeRun?.levelId===levelId)enter(this.context!.activeRun.practice);else requestPractice(this,levelId,enter,()=>this.scene.start('WorldMapScene',{view:'region-level-path',regionId:this.regionId()}));}
      catch{this.scene.start('WorldMapScene',{view:'region-level-path',regionId:this.regionId()});}
      return;
    }
    if(!this.lightingCompleteShown&&(bossPresentation(this.context).isLightingChallenge||bossPresentation(this.context).isMountainSummit||bossPresentation(this.context).isTimeCastle)){this.lightingCompleteShown=true;this.children.removeAll(true);this.showChallenge(true);return;}
    if(this.context!.previewContext){
      const context=this.context!,profile=gameApi.getProfile(),policy=normalizeGameplayPolicy(context.bossBlueprint?.campaignConfig,true);
      const result:LevelResult={contentVersionId:context.bossBlueprint?.contentVersionId??null,runId:context.bossRunId,levelId:context.bossLevelId,screenId:'BossRun',childId:profile.childId,
        chosenAvatarId:gameApi.getChosenAvatarId(),timeSpentMs:0,correctCount:context.completed.length,totalQuestions:context.levelIds.length,stars:policy.reward.stars,acorns:policy.reward.acorns,
        firstCompletion:false,playsDone:1,playsRequired:1};
      this.scene.start('VictoryScene',{result,previewOnly:true});return;
    }
    const before=gameApi.getProfile(),oldStars=before.totalStars,oldAcorns=before.totalAcorns,bossLevelId=this.context!.bossLevelId;
    const first=!before.completedLevels.includes(bossLevelId),bossPolicy=blueprintForLevel(bossLevelId)?.blueprint.campaignConfig;
    clearBossRun(this.context!.childId,bossLevelId);clearBossBlueprintSnapshots([...this.context!.blueprints,...(this.context!.bossBlueprint?[this.context!.bossBlueprint]:[])]);
    gameApi.recordBossCompletion(bossLevelId,this.context!.bossRunId,this.context!.completed,bossPolicy,this.context!.bossBlueprint?.contentVersionId);
    const profile=gameApi.getProfile(),result:LevelResult={contentVersionId:this.context!.bossBlueprint?.contentVersionId??null,runId:this.context!.bossRunId,levelId:bossLevelId,screenId:'BossRun',childId:profile.childId,
      chosenAvatarId:gameApi.getChosenAvatarId(),timeSpentMs:0,correctCount:this.context!.completed.length,totalQuestions:this.context!.completed.length,stars:profile.totalStars-oldStars,
      acorns:profile.totalAcorns-oldAcorns,firstCompletion:first,playsDone:1,playsRequired:1};
    this.registry.set('last-level-result',result);this.scene.start('VictoryScene',{result});
  }
}
