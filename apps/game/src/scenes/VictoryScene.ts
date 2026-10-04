import {newPractice} from '../services/practiceSession';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import manifest from '../../public/assets/shared/asset-manifest.json';
import { type LevelResult } from '../models/tapCount';
import { getActiveCatalog, ADDITION_PATH_CATALOG, blueprintForLevel, layoutPath, levelAccess } from '../models/regionPath';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { HERO_IDS, loadShared, art, framedArt, gameButton, numberDisplay } from '../ui/gameplayArt';
const CHEST = manifest.families.reward_chest.assets.reward_chest_opening;
/** 04: actual result -> sequential stars -> chest -> reward -> replay or map. */
export class VictoryScene extends Phaser.Scene {
  private result?: LevelResult;
  private reduced = false;
  private leaving = false;
  private chest!: Phaser.GameObjects.Sprite;
  private stars: Phaser.GameObjects.Image[] = [];
  private actors: Phaser.GameObjects.Image[] = [];
  private sequenceFinished = false;
  private rewardCount?: Phaser.GameObjects.Container;
  private badge?: Phaser.GameObjects.Image;
  constructor() { super('VictoryScene'); }
  init(data: { result?: LevelResult } = {}) {
    this.result = data.result || this.registry.get('last-level-result');
    if(this.result&&/^av_\d{3}$/.test(this.result.levelId)&&!this.result.practice&&this.result.contentVersionId===undefined){const event=gameApi.getHistory().find(event=>event.levelId===this.result!.levelId&&(event.runId||event.eventId)===this.result!.runId);this.result={...this.result,contentVersionId:event?.contentVersionId??null};}
    this.leaving = false; this.sequenceFinished = false; this.stars = []; this.actors = []; this.badge=undefined;
    this.reduced = prefersReducedMotion();
    if (!this.result || this.result.childId !== gameApi.getProfile().childId || this.result.chosenAvatarId !== gameApi.getChosenAvatarId() || !HERO_IDS.includes(this.result.chosenAvatarId as typeof HERO_IDS[number]) ||
      !Number.isInteger(this.result.stars) || this.result.stars < 0 || this.result.stars > 3 || !Number.isInteger(this.result.acorns) || this.result.acorns < 0 ||
      !blueprintForLevel(this.result.levelId,this.result.practice,this.result.contentVersionId)) this.result = undefined;
  }
  preload() {
    loadShared(this, ['loading_forest_clearing', 'wooden_sign', 'icon_star', 'icon_acorn', 'number_glyphs',
      'cta_play_plate', 'close_button', 'chibi_star_sparkle', 'leaf_particle', 'reward_chest_opening', 'nene_idle', 'nene_wave',
      ...(this.result?.levelId==='nf_010'&&this.result.firstCompletion?['forest_badge']:[]),
      ...(this.result?.levelId==='av_019'?['arithmetic_festival_bg','boss_addition_lion','addition_delivery_wave']:[]),
      ...(this.result ? [this.result.chosenAvatarId, this.result.chosenAvatarId + '_celebrate'] : [])]);
    if(this.result?.levelId==='av_019'&&this.result.firstCompletion&&!this.textures.exists('addition_badge'))this.load.image('addition_badge','assets/phase-03/addition-badge-v1.png');
    if(this.result&&blueprintForLevel(this.result.levelId,this.result.practice,this.result.contentVersionId)?.blueprint.worldId==='addition_village'&&!this.textures.exists('phase3_addition_village_bg'))this.load.image('phase3_addition_village_bg','assets/phase-03/addition-village-path-tile.png');
  }
  create() {
    if (!this.result) { this.scene.start('WorldMapScene', { view: 'region-level-path' }); return; }
    const required = ['reward_chest_opening','loading_forest_clearing','wooden_sign','icon_star','icon_acorn','number_glyphs',
      'cta_play_plate','close_button','chibi_star_sparkle','leaf_particle','nene_idle','nene_wave',this.result.chosenAvatarId,this.result.chosenAvatarId+'_celebrate'];
    if(this.result.levelId==='nf_010'&&this.result.firstCompletion)required.push('forest_badge');
    if(this.result.levelId==='av_019'){required.push('arithmetic_festival_bg','boss_addition_lion','addition_delivery_wave');if(this.result.firstCompletion)required.push('addition_badge');}
    if(blueprintForLevel(this.result.levelId,this.result.practice,this.result.contentVersionId)?.blueprint.worldId==='addition_village')required.push('phase3_addition_village_bg');
    if (required.some(key => !this.textures.exists(key))) {
      this.add.text(this.scale.width / 2, this.scale.height / 2, 'Chưa tải đủ quà. Chạm để thử lại nhé.', { fontFamily: 'Nunito', fontSize: '36px', color: '#5C3D2E' }).setOrigin(.5);
      this.add.zone(this.scale.width / 2, this.scale.height / 2, 750, 180).setInteractive().on('pointerup', () => this.scene.restart({ result: this.result }));
      return;
    }
    this.draw();
    this.scale.on('resize', this.onResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.scale.off('resize', this.onResize, this); soundService.stopVoice(); });
    if (this.reduced) this.finishSequence(); else this.startSequence();
  }
  private draw() {
    const { width, height } = this.scale;
    const isAddition=blueprintForLevel(this.result!.levelId,this.result!.practice,this.result!.contentVersionId)?.blueprint.worldId==='addition_village';
    const background = this.add.image(width / 2, height / 2, this.result!.levelId==='av_019'?'arithmetic_festival_bg':isAddition?'phase3_addition_village_bg':'loading_forest_clearing');
    background.setScale(Math.max(width / background.width, height / background.height));
    art(this, width / 2, 160, 'wooden_sign', 220).setDisplaySize(710, 220);
    this.add.text(width / 2, 155, 'HOAN HÔ CON!', { fontFamily: "'Baloo 2', Nunito, sans-serif", fontSize: '60px', fontStyle: 'bold', color: '#FFF8EE', stroke: '#5C3D2E', strokeThickness: 5, padding: { top: 10, bottom: 10 } }).setOrigin(.5);
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * .15 + 90)));
    const close = this.add.container(safeX, 110);
    close.add(this.add.image(0, 0, 'close_button').setDisplaySize(76, 76));
    close.setSize(100, 100).setInteractive({ useHandCursor: true }).on('pointerup', () => this.continueToMap());
    if (this.result!.acorns === 5) this.add.text(width/2,height*.38,'Con học rất chăm chỉ!\nThưởng 5 hạt sồi động viên con nhé.',{fontFamily:'Nunito',fontSize:'30px',color:'#5C3D2E',align:'center'}).setOrigin(.5);
    else if(this.result!.acorns===0&&(!this.result!.practice||this.result!.campaignReplay))this.add.text(width/2,height*.38,'Rương kho báu còn đang ngủ.\nCùng chơi tiếp để đánh thức rương nhé!',{fontFamily:'Nunito',fontSize:'30px',color:'#5C3D2E',align:'center'}).setOrigin(.5);
    else if (this.result!.practice&&!this.result!.campaignReplay) this.add.text(width/2,height*.38,'Bài luyện đã hoàn thành!\nTiến trình và quà của hành trình được giữ nguyên.',{fontFamily:'Nunito',fontSize:'30px',color:'#5C3D2E',align:'center'}).setOrigin(.5);
    this.stars = Array.from({ length: this.result!.stars }, (_, index) => art(this, width / 2 + (index - (this.result!.stars - 1) / 2) * 160, height * .36, 'icon_star', index === 1 ? 145 : 115).setVisible(false));
    const texture = this.textures.get('reward_chest_opening');
    Object.entries(CHEST.frames).forEach(([key, frame]) => { if (!texture.has(key)) texture.add(key, 0, frame.x, frame.y, frame.width, frame.height); });
    this.chest = this.add.sprite(width / 2, height * .76, 'reward_chest_opening', '0').setScale(.72);
    this.anchorChest(0);
    this.chest.on('animationupdate', (_animation: Phaser.Animations.Animation, frame: Phaser.Animations.AnimationFrame) => this.anchorChest(Number(frame.textureFrame)));
    if (!this.anims.exists('reward-chest-open-v1')) this.anims.create({ key: 'reward-chest-open-v1', frames: ['0','1','2','3'].map(frame=>({key:'reward_chest_opening',frame})), frameRate: 7, repeat: 0 });
    this.actors = [art(this, width * .20, height * .78, this.result!.chosenAvatarId + '_celebrate', 315).setOrigin(.5, 1),
      art(this, width * .80, height * .78, 'nene_wave', 210).setOrigin(.5, 1)];
    if(this.result!.levelId==='av_019'){framedArt(this,width*.66,height*.69,'boss_addition_lion','celebrate',230).setOrigin(.5,1);framedArt(this,width*.35,height*.95,'addition_delivery_wave','cat',150).setOrigin(.5,1);framedArt(this,width*.65,height*.95,'addition_delivery_wave','puppy',150).setOrigin(.5,1);}
    art(this, width / 2 - 76, height * .83, 'icon_acorn', 48);
    if(this.result!.levelId==='nf_010'&&this.result!.firstCompletion&&!this.sequenceFinished)this.badge=art(this,width/2,height*.60,'forest_badge',115).setVisible(false);
    if(this.result!.levelId==='av_019'&&this.result!.firstCompletion&&!this.sequenceFinished)this.badge=art(this,width/2,height*.60,'addition_badge',130).setVisible(false);
    this.rewardCount = numberDisplay(this, width / 2 + 30, height * .83, this.sequenceFinished ? this.result!.acorns : 0, 51);
  }
  private anchorChest(frame: number) {
    const anchor = CHEST.frameFootAnchors[frame] || CHEST.frameFootAnchors[0];
    this.chest.setOrigin(anchor[0], anchor[1]);
  }
  private startSequence() {
    if(this.result!.acorns===0){this.time.delayedCall(350,()=>this.finishSequence());return;}
    this.stars.forEach((star, index) => {
      const sx = star.scaleX, sy = star.scaleY;
      star.setVisible(true).setScale(0);
      this.tweens.add({ targets: star, scaleX: sx, scaleY: sy, duration: 230, delay: index * 220, ease: 'Back.easeOut',
        onComplete: () => { soundService.playPop(); this.sparkle(star.x, star.y); } });
    });
    this.time.delayedCall(this.stars.length * 220 + 220, () => {
      if (this.leaving) return;
      this.chest.play('reward-chest-open-v1'); soundService.playFanfare();
      this.actors.forEach(actor => this.tweens.add({ targets: actor, y: actor.y - 25, duration: 220, yoyo: true, ease: 'Sine.easeOut' }));
      this.time.delayedCall(550, () => this.flyReward());
    });
  }
  private flyReward() {
    if (this.leaving) return;
    if (this.result!.acorns > 0) {
      for (let index = 0; index < Math.min(8,this.result!.acorns); index++) {
        const acorn = art(this, this.scale.width / 2 + (index - 1.5) * 30, this.scale.height * .61, 'icon_acorn', 42);
        this.tweens.add({ targets: acorn, x: this.scale.width / 2 - 76, y: this.scale.height * .83, duration: 430,
          delay: index * 70, ease: 'Sine.easeInOut', onComplete: () => acorn.destroy() });
      }
    }
    this.time.delayedCall(this.result!.acorns > 0 ? 1000 : 0, () => this.flyBadgeThenFinish());
  }
  private flyBadgeThenFinish(){
    if(this.leaving)return;
    if(!this.badge){this.finishSequence();return;}
    const badge=this.badge,targetX=this.scale.width*.20,targetY=this.scale.height*.64,sx=badge.scaleX,sy=badge.scaleY;
    badge.setVisible(true);
    if(this.reduced){badge.setPosition(targetX,targetY).setScale(sx*.42,sy*.42);this.badge=undefined;this.finishSequence();return;}
    this.tweens.add({targets:badge,x:targetX,y:targetY,scaleX:sx*.12,scaleY:sy*.12,alpha:0,angle:360,duration:900,ease:'Cubic.easeInOut',onComplete:()=>{
      if(this.leaving)return;badge.destroy();this.badge=undefined;this.sparkle(targetX,targetY);
      const hero=this.actors[0];if(hero?.active)this.tweens.add({targets:hero,y:hero.y-24,duration:170,yoyo:true,ease:'Back.easeOut'});
      this.finishSequence();
    }});
  }
  private finishSequence() {
    if (this.leaving || this.sequenceFinished) return;
    this.sequenceFinished = true;
    this.stars.forEach(star => star.setVisible(true));
    if(this.result!.acorns>0){this.chest.stop().setFrame('3');this.anchorChest(3);}else{this.chest.stop().setFrame('0');this.anchorChest(0);}
    this.rewardCount?.destroy();
    this.rewardCount = numberDisplay(this, this.scale.width / 2 + 30, this.scale.height * .83, this.result!.acorns, 51);
    this.actors.forEach(actor => actor.destroy());
    this.actors = [art(this, this.scale.width * .20, this.scale.height * .78, this.result!.chosenAvatarId, 315).setOrigin(.5, 1),
      art(this, this.scale.width * .80, this.scale.height * .78, 'nene_idle', 210).setOrigin(.5, 1)];
    gameButton(this, this.scale.width / 2 + 170, this.scale.height - 90, 'Tiếp tục', () => this.continueToMap(), this.reduced);
    gameButton(this, this.scale.width / 2 - 170, this.scale.height - 90, (this.result!.playsDone||0)<(this.result!.playsRequired||1)?'Chơi lượt tiếp':'Chơi lại', () => this.replay(), this.reduced);
  }
  private sparkle(x: number, y: number) {
    if (this.reduced || this.leaving) return;
    const star = art(this, x + 45, y - 42, 'chibi_star_sparkle', 30);
    this.tweens.add({ targets: star, alpha: 0, duration: 420, onComplete: () => star.destroy() });
  }
  private continueToMap() {
    if (this.leaving) return; this.leaving = true;
    const levels = layoutPath(blueprintForLevel(this.result!.levelId,this.result!.practice,this.result!.contentVersionId)?.blueprint.worldId==='addition_village'?ADDITION_PATH_CATALOG:getActiveCatalog(), this.scale.height), profile = gameApi.getProfile();
    const next = levels.find(level => levelAccess(levels, level.levelId, profile.completedLevels, profile.isFastTrackEnabled) === 'available')
      || levels.find(level => level.levelId === this.result?.levelId) || levels[0];
    const regionId=blueprintForLevel(this.result!.levelId,this.result!.practice,this.result!.contentVersionId)?.blueprint.worldId||'number_forest';
    this.registry.set('region-path-focus:'+regionId+':'+profile.childId, { levelId: next.levelId });
    this.scene.start('WorldMapScene', { view: 'region-level-path', regionId });
  }
  private replay() {
    if (this.leaving || !this.result || !this.sequenceFinished) return;
    const target = 'Gameplay' + this.result.screenId + 'Scene';
    if (this.scene.manager.keys[target]) {
      try {
        if(this.result.screenId==='BossRun'){this.leaving=true;this.scene.start(target,{levelId:this.result.levelId});return;}
        const source=blueprintForLevel(this.result.levelId,this.result.practice,this.result.contentVersionId);
        const removed=/^av_\d{3}$/.test(this.result.levelId)&&!ADDITION_PATH_CATALOG.some(level=>level.levelId===this.result!.levelId);
        const practice=newPractice(this.result.levelId,removed?source?.blueprint:undefined);
        this.leaving = true; this.scene.start(target, { practice, levelId: this.result.levelId,campaignReplay:true });
      } catch {
        this.add.text(this.scale.width/2,this.scale.height-210,'Chưa lưu được bài luyện. Cha mẹ kiểm tra bộ nhớ nhé.',{fontFamily:'Nunito',fontSize:'24px',color:'#5C3D2E'}).setOrigin(.5);
      }
    }
  }
  private onResize() {
    const finished = this.sequenceFinished;
    this.tweens.killAll(); this.time.removeAllEvents(); this.children.removeAll(true);
    this.draw(); this.sequenceFinished = false;
    if (finished || this.reduced) this.finishSequence(); else this.startSequence();
  }
}
