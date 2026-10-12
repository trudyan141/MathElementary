import { requestPractice } from '../services/practiceSession';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import manifest from '../../public/assets/shared/asset-manifest.json';
import { type LevelResult } from '../models/tapCount';
import { getActiveCatalog, ADDITION_PATH_CATALOG, blueprintForLevel, levelAccess } from '../models/regionPath';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { HERO_IDS, loadShared, art, framedArt, gameButton, numberDisplay, setNumberDisplayValue, contentFrame } from '../ui/gameplayArt';
import {isPreviewWindow,pinned,leavePinned} from '../services/pinnedRuntime';
import {ISLAND_CELEBRATIONS,completedKingdomRegions,islandCelebrationFor,isIslandBossLevel,celebrationSeen,claimCelebration,type IslandCelebration} from '../models/islandCelebration';
import {IslandCelebrationModal} from '../ui/islandCelebrationModal';
import celebrationSound from '../../public/assets/shared/audio/sfx/celebration-sound-manifest.json';

const CHEST = manifest.families.reward_chest.assets.reward_chest_opening;
const CHEST_ANCHORS: [number, number][] = [
  [0.5265, 0.8915],
  [0.4825, 0.8899],
  [0.5311, 0.8485],
  [0.4976, 0.8525]
];

/** 04: actual result -> sequential stars -> chest -> reward -> replay or map. */
export class VictoryScene extends Phaser.Scene {
  private result?: LevelResult;
  private previewOnly=false;
  private riverBossAsset?:string;
  private reduced = false;
  private leaving = false;
  private chest!: Phaser.GameObjects.Sprite;
  private stars: Phaser.GameObjects.Image[] = [];
  private actors: (Phaser.GameObjects.Image | Phaser.GameObjects.Sprite)[] = [];
  private sequenceFinished = false;
  private rewardCount?: Phaser.GameObjects.Container;
  private targetAcornIcon?: Phaser.GameObjects.Image;
  private actionButtons: Phaser.GameObjects.Container[] = [];
  private acornPool: Phaser.GameObjects.Image[] = [];
  private sparklePool: Phaser.GameObjects.Image[] = [];
  private rewardElapsed = 0;
  private displayedReward = -1;
  private presentationEpoch = 0;
  private pendingResize = false;
  private presentationReady = false;
  private markStage(stage: string) { this.game?.events.emit('rewardstage', { stage }); }
  private backgroundKey() {
    if(this.result&&blueprintForLevel(this.result.levelId,this.result.practice,this.result.contentVersionId)?.blueprint.worldId==='subtraction_river')return 'river_lotus_bay_bg';
    return this.result?.levelId === 'av_019' ? 'arithmetic_festival_bg'
      : this.result && blueprintForLevel(this.result.levelId, this.result.practice, this.result.contentVersionId)?.blueprint.worldId === 'addition_village'
        ? 'phase3_addition_village_bg' : 'loading_forest_clearing';
  }
  private badge?: Phaser.GameObjects.Image;
  private celebration?:IslandCelebration;
  private celebrationActive=false;
  private celebrationVoiceStarted=false;
  private celebrationModal?:IslandCelebrationModal;

  constructor() { super('VictoryScene'); }

  init(data: { result?: LevelResult;previewOnly?:boolean } = {}) {
    this.result = data.result || this.registry.get('last-level-result');
    if (this.result && /^av_\d{3}$/.test(this.result.levelId) && !this.result.practice && this.result.contentVersionId === undefined) {
      const event = gameApi.getHistory().find(e => e.levelId === this.result!.levelId && (e.runId || e.eventId) === this.result!.runId);
      this.result = { ...this.result, contentVersionId: event?.contentVersionId ?? null };
    }
    this.leaving = false;
    this.previewOnly=data.previewOnly===true&&isPreviewWindow()&&pinned()?.mode==='preview';
    this.riverBossAsset=undefined;
    this.sequenceFinished = false;
    this.stars = [];
    this.actors = [];
    this.actionButtons = [];
    this.acornPool = []; this.sparklePool = []; this.rewardElapsed = 0; this.displayedReward = -1; this.pendingResize = false; this.presentationReady = false;
    this.badge = undefined;
    this.reduced = prefersReducedMotion();
    this.celebration=undefined;
    this.celebrationActive=false;
    this.celebrationVoiceStarted=false;
    this.celebrationModal=undefined;

    if (!this.result || this.result.childId !== gameApi.getProfile().childId ||
      this.result.chosenAvatarId !== gameApi.getChosenAvatarId() ||
      !HERO_IDS.includes(this.result.chosenAvatarId as typeof HERO_IDS[number]) ||
      !Number.isInteger(this.result.stars) || this.result.stars < 0 || this.result.stars > 3 ||
      !Number.isInteger(this.result.acorns) || this.result.acorns < 0 ||
      !blueprintForLevel(this.result.levelId, this.result.practice, this.result.contentVersionId)) {
      this.result = undefined;
    }
    if(this.result){const level=blueprintForLevel(this.result.levelId,this.result.practice,this.result.contentVersionId)?.blueprint;if(level?.worldId==='subtraction_river'&&isIslandBossLevel(level,getActiveCatalog().some(entry=>entry.levelId===level.levelId&&entry.isBoss)))this.riverBossAsset=String(level.gameplayData.bossActorAssetId||level.campaignConfig?.boss?.actorAssetId||'boss_subtraction_beaver');}
    if(this.result&&!isPreviewWindow()){
      const mapped=blueprintForLevel(this.result.levelId,this.result.practice,this.result.contentVersionId);
      const boss=mapped?isIslandBossLevel(mapped.blueprint,getActiveCatalog().some(entry=>entry.levelId===this.result!.levelId&&entry.isBoss)):false;
      this.celebration=islandCelebrationFor(this.result,mapped?.blueprint,boss,gameApi.getProfile().childId,completedKingdomRegions(gameApi.getProfile().completedLevels,Object.fromEntries(Object.keys(ISLAND_CELEBRATIONS).map(region=>[region,gameApi.getCachedLearningCatalog(region)]))));
      if(this.celebration&&celebrationSeen(this.celebration))this.celebration=undefined;
    }
  }

  preload() {
    if(this.celebration){
      loadShared(this,['island_celebration_panel',this.celebration.clapAsset||this.celebration.bossAsset]);
      if(!this.cache.audio.exists(celebrationSound.assetId))this.load.audio(celebrationSound.assetId,'/'+celebrationSound.path);
    }
    loadShared(this, [
      ...(this.backgroundKey() === 'phase3_addition_village_bg' ? [] : [this.backgroundKey()]), 'wooden_sign', 'icon_star', 'icon_acorn', 'number_glyphs',
      'cta_play_plate', 'close_button', 'chibi_star_sparkle', 'reward_chest_opening', 'nene_idle', 'nene_wave',
      ...(this.result?.levelId === 'nf_010' && this.result.firstCompletion ? ['forest_badge'] : []),
      ...(this.result?.levelId === 'av_019' ? ['boss_addition_lion', 'addition_delivery_wave'] : []),
      ...(this.riverBossAsset?[this.riverBossAsset]:[]),
      ...(this.result ? [this.result.chosenAvatarId, this.result.chosenAvatarId + '_celebrate'] : [])
    ]);

    if (this.result?.levelId === 'av_019' && this.result.firstCompletion && !this.textures.exists('addition_badge')) {
      this.load.image('addition_badge', 'assets/phase-03/addition-badge-v1.png');
    }
    if (this.backgroundKey() === 'phase3_addition_village_bg' && !this.textures.exists('phase3_addition_village_bg')) {
      this.load.image('phase3_addition_village_bg', 'assets/phase-03/addition-village-path-tile.png');
    }
  }

  create() {
    if (!this.result) {
      if(this.previewOnly){leavePinned(this);return;}
      this.scene.start('WorldMapScene', { view: 'region-level-path' });
      return;
    }

    const required = [
      'reward_chest_opening', this.backgroundKey(), 'wooden_sign', 'icon_star', 'icon_acorn', 'number_glyphs',
      'cta_play_plate', 'close_button', 'chibi_star_sparkle', 'nene_idle', 'nene_wave',
      this.result.chosenAvatarId, this.result.chosenAvatarId + '_celebrate'
    ];
    if (this.result.levelId === 'nf_010' && this.result.firstCompletion) required.push('forest_badge');
    if(this.riverBossAsset)required.push(this.riverBossAsset);
    if(this.celebration)required.push('island_celebration_panel',this.celebration.clapAsset||this.celebration.bossAsset);
    if (this.result.levelId === 'av_019') {
      required.push('arithmetic_festival_bg', 'boss_addition_lion', 'addition_delivery_wave');
      if (this.result.firstCompletion) required.push('addition_badge');
    }

    if (required.some(key => !this.textures.exists(key))) {
      this.add.text(this.scale.width / 2, this.scale.height / 2, 'Chưa tải đủ quà. Chạm để thử lại nhé.', {
        fontFamily: 'Nunito', fontSize: '36px', color: '#5C3D2E'
      }).setOrigin(0.5);
      this.add.zone(this.scale.width / 2, this.scale.height / 2, 750, 180).setInteractive().on('pointerup', () => this.scene.restart({ result: this.result,previewOnly:this.previewOnly }));
      return;
    }

    this.draw();
    this.scale.on('resize', this.onResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.celebrationModal?.destroy();this.celebrationModal=undefined;
      this.scale.off('resize', this.onResize, this);
      this.leaving = true; this.markStage('shutdown');
      soundService.stopVoice();
    });
    this.events.on(Phaser.Scenes.Events.PAUSE,this.pauseCelebration,this);
    this.events.on(Phaser.Scenes.Events.RESUME,this.resumeCelebration,this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN,()=>{
      this.events.off(Phaser.Scenes.Events.PAUSE,this.pauseCelebration,this);
      this.events.off(Phaser.Scenes.Events.RESUME,this.resumeCelebration,this);
    });

    if (this.reduced) this.finishSequence();
    else this.startSequence();
  }

  private draw() {
    this.presentationEpoch++;
    const { width, height } = this.scale;

    // 1. Background (Depth 0)
    const bgKey = this.backgroundKey();
    const background = this.add.image(width / 2, height / 2, bgKey).setDepth(0);
    background.setScale(Math.max(width / background.width, height / background.height));

    // 2. Wooden Sign & Title (Depth 10-11)
    art(this, width / 2, 140, 'wooden_sign', 200).setDisplaySize(710, 200).setDepth(10);
    this.add.text(width / 2, 135, 'HOAN HÔ CON!', {
      fontFamily: "'Baloo 2', Nunito, sans-serif",
      fontSize: '56px',
      fontStyle: 'bold',
      color: '#FFF8EE',
      stroke: '#5C3D2E',
      strokeThickness: 5,
      padding: { top: 8, bottom: 8 }
    }).setOrigin(0.5).setDepth(11);

    // 3. Global Close Button (Depth 40, Rule 12 standard placement)
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)));
    const close = this.add.container(safeX, 110).setDepth(40);
    close.add(this.add.image(0, 0, 'close_button').setDisplaySize(76, 76));
    close.setSize(100, 100).setInteractive({ useHandCursor: true }).on('pointerup', () => this.continueToMap());

    // 4. Stars (Depth 15, positioned cleanly under the sign)
    this.stars = Array.from({ length: this.result!.stars }, (_, index) => {
      const star = art(this, width / 2 + (index - (this.result!.stars - 1) / 2) * 150, Math.round(height * 0.28), 'icon_star', index === 1 ? 135 : 110);
      star.setDepth(15).setVisible(false);
      return star;
    });

    // 5. Congratulation / Encouragement Message (Depth 15, well-spaced)
    let message = '';
    if (this.result!.acorns === 5) {
      message = 'Con học rất chăm chỉ!\nThưởng 5 hạt sồi động viên con nhé.';
    } else if (this.result!.acorns === 0 && (!this.result!.practice || this.result!.campaignReplay)) {
      message = 'Rương kho báu còn đang ngủ.\nCùng chơi tiếp để đánh thức rương nhé!';
    } else if (this.result!.practice && !this.result!.campaignReplay) {
      message = 'Bài luyện đã hoàn thành!\nTiến trình và quà của hành trình được giữ nguyên.';
    }
    if (message) {
      this.add.text(width / 2, Math.round(height * 0.38), message, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '28px',
        color: '#5C3D2E',
        align: 'center',
        stroke: '#FFF8EE',
        strokeThickness: 3,
        wordWrap: { width: 750 }
      }).setOrigin(0.5).setDepth(15);
    }

    // 6. Chest Sprite (Depth 20)
    const texture = this.textures.get('reward_chest_opening');
    Object.entries(CHEST.frames).forEach(([key, frame]) => {
      if (!texture.has(key)) texture.add(key, 0, frame.x, frame.y, frame.width, frame.height);
    });

    this.chest = this.add.sprite(width / 2, Math.round(height * 0.74), 'reward_chest_opening', '0').setScale(0.72).setDepth(20);
    this.anchorChest(0);
    this.chest.on('animationupdate', (_animation: Phaser.Animations.Animation, frame: Phaser.Animations.AnimationFrame) => {
      this.anchorChest(Number(frame.textureFrame));
    });

    if (!this.anims.exists('reward-chest-open-v1')) {
      this.anims.create({
        key: 'reward-chest-open-v1',
        frames: ['0', '1', '2', '3'].map(frame => ({ key: 'reward_chest_opening', frame })),
        frameRate: 14,
        repeat: 0
      });
    }

    // 7. Actors (Depth 20)
    this.actors = [
      art(this, width * 0.20, Math.round(height * 0.78), this.result!.chosenAvatarId + '_celebrate', 315).setOrigin(0.5, 1).setDepth(20),
      art(this, width * 0.80, Math.round(height * 0.78), 'nene_wave', 210).setOrigin(0.5, 1).setDepth(20)
    ];

    if(this.riverBossAsset)this.actors.push(framedArt(this,width*.66,Math.round(height*.73),this.riverBossAsset,'celebrate',250).setOrigin(.5,1).setDepth(20));

    if (this.result!.levelId === 'av_019') {
      framedArt(this, width * 0.66, Math.round(height * 0.69), 'boss_addition_lion', 'celebrate', 230).setOrigin(0.5, 1).setDepth(20);
      framedArt(this, width * 0.35, Math.round(height * 0.95), 'addition_delivery_wave', 'cat', 150).setOrigin(0.5, 1).setDepth(20);
      framedArt(this, width * 0.65, Math.round(height * 0.95), 'addition_delivery_wave', 'puppy', 150).setOrigin(0.5, 1).setDepth(20);
    }

    // 8. Stone Mound Acorn Target & Counter (Depth 25)
    this.targetAcornIcon = art(this, width / 2 - 50, Math.round(height * 0.84), 'icon_acorn', 48).setDepth(25);
    this.rewardCount = numberDisplay(this, width / 2 + 30, Math.round(height * 0.84), this.result!.acorns, 51).setDepth(25);

    this.displayedReward = -1;
    setNumberDisplayValue(this, this.rewardCount, this.sequenceFinished ? this.result!.acorns : 0, 51);
    this.acornPool = Array.from({ length: Math.min(8, this.result!.acorns) }, () => art(this, 0, 0, 'icon_acorn', 44).setDepth(30).setVisible(false));
    this.sparklePool = Array.from({ length: this.reduced ? 0 : 10 }, () => art(this, 0, 0, 'chibi_star_sparkle', 32).setDepth(35).setVisible(false));

    // 9. Badges if first completion (Depth 35)
    if (this.result!.levelId === 'nf_010' && this.result!.firstCompletion && !this.sequenceFinished) {
      this.badge = art(this, width / 2, Math.round(height * 0.60), 'forest_badge', 115).setDepth(35).setVisible(false);
    }
    if (this.result!.levelId === 'av_019' && this.result!.firstCompletion && !this.sequenceFinished) {
      this.badge = art(this, width / 2, Math.round(height * 0.60), 'addition_badge', 130).setDepth(35).setVisible(false);
    }

    // 10. Action Buttons (Depth 30, pre-created to avoid CPU frame drops at sequence end)
    this.actionButtons = [];
    if(this.previewOnly){
      const closePreview=gameButton(this,width/2,height-90,'Đóng xem trước',()=>this.continueToMap(),this.reduced,310).setDepth(30);
      this.actionButtons=[closePreview];
    }else{
      const continueBtn=gameButton(this,width/2+170,height-90,'Tiếp tục',()=>this.continueToMap(),this.reduced).setDepth(30);
      const replayLabel=(this.result!.playsDone||0)<(this.result!.playsRequired||1)?'Chơi lượt tiếp':'Chơi lại';
      const replayBtn=gameButton(this,width/2-170,height-90,replayLabel,()=>this.replay(),this.reduced).setDepth(30);
      this.actionButtons=[continueBtn,replayBtn];
    }
    if(!this.sequenceFinished&&!this.reduced)this.actionButtons.forEach(button=>button.setVisible(false).setAlpha(0));
    this.presentationReady = true;
  }

  private anchorChest(frame: number) {
    const anchor = CHEST_ANCHORS[frame] || CHEST_ANCHORS[0];
    this.chest.setOrigin(anchor[0], anchor[1]);
  }

  private tween(config: Phaser.Types.Tweens.TweenBuilderConfig) {
    const epoch = this.presentationEpoch;
    const complete = config.onComplete;
    const update = config.onUpdate;
    return this.tweens.add({ ...config,
      onComplete: complete ? (...args: Parameters<NonNullable<typeof complete>>) => {
        if (!this.leaving && epoch === this.presentationEpoch) complete.apply(config.callbackScope ?? this, args);
      } : undefined,
      onUpdate: update ? (...args: Parameters<NonNullable<typeof update>>) => {
        if (!this.leaving && epoch === this.presentationEpoch) update.apply(config.callbackScope ?? this, args);
      } : undefined,
    });
  }

  private later(delay: number, callback: () => void) {
    const epoch = this.presentationEpoch;
    return this.time.delayedCall(delay, () => {
      if (epoch === this.presentationEpoch && !this.leaving && !this.sequenceFinished) callback();
    });
  }

  private startSequence() {
    this.markStage('stars');
    if (this.result!.acorns === 0) {
      this.later(400, () => this.finishSequence());
      return;
    }

    // 1. Sequential Stars with Pop Sound & Sparkle
    this.stars.forEach((star, index) => {
      const sx = star.scaleX, sy = star.scaleY;
      star.setVisible(true).setScale(0);
      this.tween({
        targets: star,
        scaleX: sx,
        scaleY: sy,
        duration: 230,
        delay: index * 200,
        ease: 'Back.easeOut',
        onComplete: () => {
          soundService.playPop();
          this.sparkle(star.x, star.y);
        }
      });
    });

    const starWaitTime = this.stars.length > 0 ? this.stars.length * 200 + 150 : 200;

    this.later(starWaitTime, () => {
      if (this.leaving) return;

      // 2. Anticipation squash & tactile rumble on closed chest
      this.tween({
        targets: this.chest,
        scaleX: 0.76,
        scaleY: 0.67,
        angle: -2.5,
        duration: 90,
        yoyo: true,
        repeat: 1,
        ease: 'Sine.easeInOut',
        onComplete: () => {
          if (this.leaving) return;
          this.chest.setAngle(0);

          this.markStage('chest');
          // 3. Snappy 14 FPS open animation (~214ms)
          this.chest.play('reward-chest-open-v1');
          soundService.playFanfare();

          // Golden sparkle fountain erupting from chest
          this.burstChestSparkles(this.chest.x, this.chest.y - 45);

          // Actors cheer & jump
          this.actors.forEach(actor => {
            if (actor.active) {
              this.tween({
                targets: actor,
                y: actor.y - 28,
                duration: 220,
                yoyo: true,
                ease: 'Sine.easeOut'
              });
            }
          });

          // 4. Elastic settling bounce when lid hits fully open
          this.later(220, () => {
            if (this.leaving) return;
            this.tween({
              targets: this.chest,
              scaleX: 0.72,
              scaleY: 0.72,
              duration: 200,
              ease: 'Back.easeOut'
            });

            // 5. Parabolic fountain flight of acorns
            this.flyReward();
          });
        }
      });
    });
  }

  private burstChestSparkles(x: number, y: number) {
    if (this.reduced || this.leaving || this.sequenceFinished) return;
    for (let i = 0; i < 6; i++) {
      const angle = Phaser.Math.FloatBetween(-Math.PI * 0.85, -Math.PI * 0.15);
      const dist = Phaser.Math.Between(40, 95);
      const targetX = x + Math.cos(angle) * dist;
      const targetY = y + Math.sin(angle) * dist;
      const sp = this.sparklePool.find(item => !item.visible);
      if (!sp) break;
      const targetScale = Phaser.Math.Between(24, 36) / sp.height;
      sp.setPosition(x, y).setVisible(true).setAlpha(1).setScale(0).setAngle(0);
      this.tween({
        targets: sp,
        x: targetX,
        y: targetY,
        scaleX: targetScale,
        scaleY: targetScale,
        alpha: { from: 1, to: 0 },
        duration: Phaser.Math.Between(450, 650),
        ease: 'Cubic.easeOut',
        onComplete: () => sp.setVisible(false)
      });
    }
  }

  private flyReward() {
    if (this.leaving) return;
    this.markStage('flight');
    const totalAcorns = this.result?.acorns ?? 0;
    if (totalAcorns <= 0) {
      this.later(300, () => this.flyBadgeThenFinish());
      return;
    }

    const startBaseX = this.scale.width / 2;
    const startBaseY = this.chest.y - 50;
    const targetX = this.scale.width / 2 - 50;
    const targetY = Math.round(this.scale.height * 0.84);
    const countToFly = Math.min(8, totalAcorns);
    let collected = 0;

    for (let index = 0; index < countToFly; index++) {
      this.later(index * 95, () => {
        if (this.leaving || !this.chest.active) return;
        const startX = startBaseX + (index - (countToFly - 1) / 2) * 22;
        const startY = startBaseY + Phaser.Math.Between(-10, 5);
        const peakX = startX + (targetX - startX) * 0.35 + (index % 2 === 0 ? -18 : 18);
        const peakY = this.scale.height * 0.46 - (index * 6);

        const acorn = this.acornPool[index];
        acorn.setPosition(startX, startY).setVisible(true).setAlpha(1).setAngle(0).setScale(0);

        // Pop up scale
        this.tween({
          targets: acorn,
          scaleX: 44 / acorn.height,
          scaleY: 44 / acorn.height,
          duration: 120,
          ease: 'Back.easeOut'
        });

        // Rotation wobble
        this.tween({
          targets: acorn,
          angle: (index % 2 === 0 ? 1 : -1) * 22,
          duration: 460,
          ease: 'Sine.easeInOut'
        });

        // Silky smooth Quadratic Bezier trajectory (60 FPS on mobile Canvas 2D)
        const tObj = { t: 0 };
        this.tween({
          targets: tObj,
          t: 1,
          duration: 460,
          ease: 'Sine.easeIn',
          onUpdate: () => {
            if (!acorn.active || !acorn.visible || this.sequenceFinished) return;
            const t = tObj.t;
            const inv = 1 - t;
            acorn.x = inv * inv * startX + 2 * inv * t * peakX + t * t * targetX;
            acorn.y = inv * inv * startY + 2 * inv * t * peakY + t * t * targetY;
          },
          onComplete: () => {
            if (!acorn.active || !acorn.visible || this.sequenceFinished) return;
            acorn.setVisible(false);
            collected++;
            const displayValue = Math.min(totalAcorns, Math.round((collected / countToFly) * totalAcorns));
            this.updateRewardCount(displayValue);
            this.punchTargetAcorn();
            soundService.playPop();
            this.sparkle(targetX, targetY);

            if (collected >= countToFly) {
              this.later(350, () => this.flyBadgeThenFinish());
            }
          }
        });
      });
    }
  }

  private punchTargetAcorn() {
    if (!this.targetAcornIcon?.active) return;
    const baseScale = 48 / this.targetAcornIcon.height;
    this.tweens.killTweensOf(this.targetAcornIcon);
    this.targetAcornIcon.setScale(baseScale * 1.25);
    this.tween({
      targets: this.targetAcornIcon,
      scaleX: baseScale,
      scaleY: baseScale,
      duration: 130,
      ease: 'Back.easeOut'
    });
  }

  private updateRewardCount(value: number) {
    if (this.leaving) return;
    if (!this.rewardCount || this.displayedReward === value) return;
    this.displayedReward = value;
    setNumberDisplayValue(this, this.rewardCount, value, 51);
    this.tweens.killTweensOf(this.rewardCount);
    this.rewardCount.setScale(1.22);
    this.tween({
      targets: this.rewardCount,
      scaleX: 1,
      scaleY: 1,
      duration: 130,
      ease: 'Back.easeOut'
    });
  }

  private flyBadgeThenFinish() {
    if (this.leaving) return;
    if (!this.badge) {
      this.finishSequence();
      return;
    }
    const badge = this.badge;
    const targetX = this.scale.width * 0.20;
    const targetY = this.scale.height * 0.64;
    const sx = badge.scaleX;
    const sy = badge.scaleY;

    badge.setVisible(true).setDepth(35);
    if (this.reduced) {
      badge.setPosition(targetX, targetY).setScale(sx * 0.42, sy * 0.42);
      this.badge = undefined;
      this.finishSequence();
      return;
    }

    this.tween({
      targets: badge,
      x: targetX,
      y: targetY,
      scaleX: sx * 0.12,
      scaleY: sy * 0.12,
      alpha: 0,
      angle: 360,
      duration: 850,
      ease: 'Cubic.easeInOut',
      onComplete: () => {
        if (this.leaving) return;
        badge.destroy();
        this.badge = undefined;
        this.sparkle(targetX, targetY);
        const hero = this.actors[0];
        if (hero?.active) {
          this.tween({ targets: hero, y: hero.y - 24, duration: 170, yoyo: true, ease: 'Back.easeOut' });
        }
        this.finishSequence();
      }
    });
  }

  private finishSequence() {
    if (this.leaving || this.sequenceFinished) return;
    this.sequenceFinished = true; this.presentationEpoch++;
    this.tweens.killAll(); this.time.removeAllEvents();
    this.acornPool.forEach(item => item.setVisible(false));
    this.sparklePool.forEach(item => item.setVisible(false));
    this.badge?.setVisible(false);
    this.markStage('controls-ready');
    this.stars.forEach((star, index) => star.setVisible(true).setScale((index === 1 ? 135 : 110) / star.height));

    if (this.result!.acorns > 0) {
      this.chest.stop().setFrame('3');
      this.anchorChest(3);
    } else {
      this.chest.stop().setFrame('0');
      this.anchorChest(0);
    }

    this.chest.setScale(.72).setAngle(0);
    this.updateRewardCount(this.result!.acorns);

    // Transition actors to calm/idle pose cleanly
    if (this.actors.length >= 2) {
      [this.result!.chosenAvatarId, 'nene_idle'].forEach((key, index) => {
        const actor = this.actors[index];
        actor.setTexture(key, contentFrame(this, key)).setScale((index === 0 ? 315 : 210) / actor.height)
          .setPosition(this.scale.width * (index === 0 ? .20 : .80), Math.round(this.scale.height * .78));
      });
    }

    // Smoothly reveal pre-created action buttons without UI freezing
    this.actionButtons.forEach(btn => {
      btn.setVisible(true).setAlpha(1).setScale(0.85);
      this.tween({
        targets: btn,
        alpha: 1,
        scaleX: 1,
        scaleY: 1,
        duration: 240,
        ease: 'Back.easeOut'
      });
    });
    if(this.celebration&&(this.celebrationActive||!celebrationSeen(this.celebration))){
      this.actionButtons.forEach(button=>button.setVisible(false).disableInteractive());
      const announce=!this.celebrationActive;
      this.celebrationModal=new IslandCelebrationModal(this,this.celebration,this.reduced,()=>this.continueCelebration(),announce,!this.celebrationVoiceStarted,()=>{this.celebrationVoiceStarted=true;});
      if(announce)claimCelebration(this.celebration);
      this.celebrationActive=true;
    }
  }

  private pauseCelebration(){this.celebrationModal?.pause();}
  private resumeCelebration(){this.celebrationModal?.resume();}
  private continueCelebration(){
    if(this.leaving||!this.celebrationActive)return;
    this.leaving=true;this.celebrationModal?.destroy();this.celebrationModal=undefined;
    soundService.stopVoice();
    this.scene.start('WorldMapScene',{view:'world-overview',regionId:this.celebration!.regionId});
  }

  private sparkle(x: number, y: number) {
    if (this.reduced || this.leaving || this.sequenceFinished) return;
    const star = this.sparklePool.find(item => !item.visible);
    if (!star) return;
    const baseScale = 32 / star.height;
    star.setPosition(x + 35, y - 30).setScale(baseScale).setVisible(true).setAlpha(1).setAngle(0);
    this.tween({
      targets: star,
      alpha: 0,
      scale: baseScale * .5,
      duration: 380,
      ease: 'Sine.easeOut',
      onComplete: () => star.setVisible(false)
    });
  }

  private continueToMap() {
    if(this.previewOnly){leavePinned(this);return;}
    if (this.leaving) return;
    this.leaving = true;
    const regionId = blueprintForLevel(this.result!.levelId, this.result!.practice, this.result!.contentVersionId)?.blueprint.worldId || 'number_forest';
    const levels = [...getActiveCatalog(regionId)].sort((a,b)=>a.order-b.order).map(level=>({...level,x:0,y:0}));
    const profile = gameApi.getProfile();
    const next = levels.find(level => levelAccess(levels, level.levelId, profile.completedLevels, profile.isFastTrackEnabled) === 'available')
      || levels.find(level => level.levelId === this.result?.levelId)
      || levels[0];
    if(!next){this.scene.start('WorldMapScene',{view:'world-overview',regionId});return;}
    this.registry.set('region-path-focus:' + regionId + ':' + profile.childId, { levelId: next.levelId });
    this.scene.start('WorldMapScene', { view: 'region-level-path', regionId });
  }

  private replay() {
    if(this.previewOnly)return;
    if (this.leaving || !this.result || !this.sequenceFinished) return;
    const target = 'Gameplay' + this.result.screenId + 'Scene';
    if (this.scene.manager.keys[target]) {
      try {
        if (this.result.screenId === 'BossRun') {
          this.leaving = true;
          this.scene.start(target, { levelId: this.result.levelId });
          return;
        }
        const source = blueprintForLevel(this.result.levelId, this.result.practice, this.result.contentVersionId);
        const removed = /^av_\d{3}$/.test(this.result.levelId) && !ADDITION_PATH_CATALOG.some(level => level.levelId === this.result!.levelId);
        this.leaving = true;
        requestPractice(this,this.result.levelId,practice=>this.scene.start(target,{practice,levelId:this.result!.levelId,campaignReplay:true}),()=>{this.leaving=false;this.scene.start('WorldMapScene',{view:'region-level-path'});},removed?source?.blueprint:undefined);
      } catch {
        this.add.text(this.scale.width / 2, this.scale.height - 210, 'Chưa lưu được bài luyện. Cha mẹ kiểm tra bộ nhớ nhé.', {
          fontFamily: 'Nunito', fontSize: '24px', color: '#5C3D2E'
        }).setOrigin(0.5);
      }
    }
  }

  update(_time: number, delta: number) {
    if (this.leaving || !this.result || !this.presentationReady || (typeof document !== 'undefined' && document.hidden)) return;
    if (this.pendingResize) { this.pendingResize = false; this.onResize(); return; }
    if (this.sequenceFinished) return;
    this.rewardElapsed += delta;
    // Scene update pauses with Phaser; hidden tabs never consume the active-time deadline.
    if (this.rewardElapsed >= 6000) this.finishSequence();
  }

  private onResize() {
    if (this.leaving) return;
    if ((typeof document !== 'undefined' && document.hidden) || this.sys?.isPaused?.() || this.sys?.isSleeping?.()) { this.pendingResize = true; return; }
    this.celebrationModal?.destroy(); this.celebrationModal = undefined;
    this.tweens.killAll(); this.time.removeAllEvents();
    this.children.removeAll(true);
    this.sequenceFinished = false;
    this.draw();
    // Finish presentation instead of replaying audio/rewards on viewport changes.
    this.finishSequence();
  }
}
