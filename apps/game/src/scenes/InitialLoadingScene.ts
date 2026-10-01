import { GAME_TITLE } from '../../../../packages/shared-types/src/branding';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import {
  LANDING_ASSETS, LOADING_BOOT_ASSETS, LOADING_CONTENT_FRAME,
  addLoadingContentFrames, missingImages, queueMissingImages,
} from './loadingAssets';

/** 
 * 00C — Initial Loading Scene
 * Hiển thị giao diện nạp tài nguyên đầu game chuẩn Chibi Storybook:
 * - Hiển thị đủ toàn bộ art (rừng cổ tích, bảng gỗ, rãnh gỗ, Sóc Nene) ngay khi vào scene
 * - Thanh tiến trình chạy mượt mà từ 0% đến đúng 100%
 * - Sóc Nene vẫy tay chào khi đạt 100% trước khi chuyển sang HomeLandingScene
 */
export class InitialLoadingScene extends Phaser.Scene {
  private reducedMotion = false;
  private preview = false;
  private isAssetsLoaded = false;
  private isFinished = false;
  private failed = false;

  private currentProgress = 0;
  private targetAssetProgress = 0;
  private readonly minLoadingDurationMs = 1500;
  private startTime = 0;

  private background!: Phaser.GameObjects.Image;
  private sign!: Phaser.GameObjects.Image;
  private title!: Phaser.GameObjects.Text;
  private track!: Phaser.GameObjects.Image;
  private fill!: Phaser.GameObjects.Image;
  private percent!: Phaser.GameObjects.Text;
  private nene!: Phaser.GameObjects.Image;
  private blinkSprite!: Phaser.GameObjects.Image;
  private blinkTimer?: Phaser.Time.TimerEvent;
  private status!: Phaser.GameObjects.Text;
  private retry!: Phaser.GameObjects.Container;
  private leaves: Phaser.GameObjects.Image[] = [];

  constructor() { super('InitialLoadingScene'); }

  init(): void {
    this.reducedMotion = prefersReducedMotion();
    this.preview = Boolean((import.meta as any).env?.DEV) && new URLSearchParams(window.location.search).get('preview') === 'loading';
    this.isAssetsLoaded = false;
    this.isFinished = false;
    this.failed = false;
    this.currentProgress = 0;
    this.targetAssetProgress = 0;
    this.leaves = [];
  }

  create(): void {
    if (missingImages(this, LOADING_BOOT_ASSETS).length > 0) {
      this.scene.start('LoadingBootstrapScene');
      return;
    }
    addLoadingContentFrames(this);
    this.startTime = this.time.now;

    // 1. Toàn bộ hình ảnh đồ họa của màn 00C hiển thị trọn vẹn
    this.background = this.add.image(0, 0, 'loading_forest_clearing');
    this.sign = this.add.image(0, 0, 'wooden_sign', LOADING_CONTENT_FRAME).setDepth(10);
    this.title = this.add.text(0, 0, GAME_TITLE, {
      fontFamily: 'Nunito, sans-serif', fontSize: '42px', fontStyle: '900',
      color: '#5C3D2E', align: 'center', padding: { top: 16, bottom: 16, left: 16, right: 16 },
    }).setOrigin(0.5).setDepth(11);

    this.track = this.add.image(0, 0, 'loading_wood_track', LOADING_CONTENT_FRAME).setDepth(12);
    this.fill = this.add.image(0, 0, 'loading_mint_fill', LOADING_CONTENT_FRAME)
      .setOrigin(0, 0.5).setDepth(13).setVisible(false);

    this.percent = this.add.text(0, 0, '0%', {
      fontFamily: 'Nunito, sans-serif', fontSize: '32px', fontStyle: '900',
      color: '#FFF8EE', stroke: '#5C3D2E', strokeThickness: 5,
      padding: { top: 10, bottom: 10, left: 10, right: 10 },
    }).setOrigin(0.5).setDepth(14);

    this.nene = this.add.image(0, 0, 'nene_idle', LOADING_CONTENT_FRAME).setOrigin(0.5, 1).setDepth(15);
    this.blinkSprite = this.add.image(0, 0, 'nene_blink', LOADING_CONTENT_FRAME)
      .setOrigin(0.5, 1).setDepth(15).setVisible(false);

    if (!this.reducedMotion) {
      this.blinkTimer = this.time.addEvent({ delay: 3800, loop: true, callback: this.playBlink, callbackScope: this });
    }

    this.status = this.add.text(0, 0, 'Đang chuẩn bị khu rừng…', {
      fontFamily: 'Nunito, sans-serif', fontSize: '26px', fontStyle: '800',
      color: '#5C3D2E', align: 'center', padding: { top: 12, bottom: 12, left: 12, right: 12 },
    }).setOrigin(0.5).setDepth(16);

    this.createRetryButton();
    this.createLeaves();

    this.scale.on('resize', this.layout, this);
    this.layout();

    this.input.keyboard?.on('keydown-ENTER', this.retryLoading, this);
    this.events.once('shutdown', this.cleanup, this);

    // 2. Bắt đầu tải các tài nguyên cho màn tiếp theo
    this.beginLandingLoad();
  }

  update(time: number, delta: number): void {
    if (this.isFinished || this.failed) return;

    // Thời gian đã trôi qua
    const elapsed = time - this.startTime;
    const timeProgress = Math.min(elapsed / this.minLoadingDurationMs, 1.0);

    // Nếu asset chưa tải xong thực tế thì giữ tối đa ở 90%
    const maxAllowed = this.isAssetsLoaded ? 1.0 : Math.min(this.targetAssetProgress, 0.90);
    const target = Math.min(timeProgress, maxAllowed);

    // Tăng tiến trình mượt mà theo delta time
    const step = (delta / this.minLoadingDurationMs) * 1.5;
    if (this.currentProgress < target) {
      this.currentProgress = Math.min(this.currentProgress + step, target);
    }

    // Nếu cả thời gian và asset đều đã sẵn sàng, tiến thẳng về 1.0
    if (this.isAssetsLoaded && timeProgress >= 1.0) {
      this.currentProgress = Math.min(this.currentProgress + step, 1.0);
    }

    // Cập nhật giao diện thanh nạp và phần trăm số
    this.updateProgressDisplay();

    // Khi đã đạt 100% trọn vẹn
    if (this.currentProgress >= 1.0 && this.isAssetsLoaded && !this.isFinished) {
      this.isFinished = true;
      this.onLoadingSuccess();
    }
  }

  private updateProgressDisplay(): void {
    const pct = Math.min(Math.floor(this.currentProgress * 100), 100);
    this.percent.setText(pct + '%');

    if (this.fill && this.fill.frame) {
      this.fill.setVisible(this.currentProgress > 0.005);
      const targetW = this.fill.frame.width * this.currentProgress;
      this.fill.setCrop(0, 0, Math.max(1, targetW), this.fill.frame.height);
    }
  }

  private onLoadingSuccess(): void {
    this.percent.setText('100%');
    if (this.fill && this.fill.frame) {
      this.fill.setVisible(true);
      this.fill.setCrop(0, 0, this.fill.frame.width, this.fill.frame.height);
    }

    this.blinkSprite.setVisible(false);
    this.nene.setAlpha(1);
    addLoadingContentFrames(this);
    this.nene.setTexture('nene_wave', LOADING_CONTENT_FRAME);
    this.status.setText('Khu rừng đã sẵn sàng! Chào mừng bé! ✨');

    if (this.preview) return;

    // Dừng lại 500ms để bé nhìn ngắm 100% và Nene vẫy tay chào, sau đó chuyển cảnh
    this.time.delayedCall(500, () => {
      this.cameras.main.fadeOut(300, 255, 248, 238);
      this.time.delayedCall(320, () => {
        if (typeof window !== 'undefined') {
          const params = new URLSearchParams(window.location.search);
          const target = params.get('scene') || params.get('preview');
          const isAuthCallback = params.get('auth') === 'callback';
          const errorCode = params.get('error');
          const errorDesc = params.get('error_description');
          if (isAuthCallback || errorCode) {
            try {
              window.history.replaceState({}, document.title, window.location.pathname);
            } catch {
              // ignore
            }
            this.scene.start('FamilyAuthScene', {
              errorCode: errorCode || undefined,
              errorDesc: errorDesc || undefined,
              isAuthCallback,
            });
            return;
          }
          if(import.meta.env.DEV&&target==='03C'){this.scene.start('Gameplay03CScene',{levelId:params.get('level')||'nf_004'});return;}
          if(import.meta.env.DEV&&target==='03A'){this.scene.start('Gameplay03AScene',{levelId:params.get('level')||'nf_005'});return;}
          if(import.meta.env.DEV&&target==='03B'){this.scene.start('Gameplay03BScene',{levelId:params.get('level')||'nf_008'});return;}
          if(import.meta.env.DEV&&target==='03E'){this.scene.start('Gameplay03EScene',{levelId:params.get('level')||'nf_009'});return;}
          if(import.meta.env.DEV&&target==='03G'){this.scene.start('Gameplay03GScene',{levelId:params.get('level')||'nf_010'});return;}
          if(import.meta.env.DEV&&target==='08'){this.scene.start('FamilySettingsScene');return;}
          if(import.meta.env.DEV&&target==='07'){this.scene.start('AdventureJournalScene');return;}
          if(import.meta.env.DEV&&target==='06'){this.scene.start('ClosetScene');return;}
          if(import.meta.env.DEV&&target==='05'){this.scene.start('RemediationQuestScene');return;}
          if(import.meta.env.DEV&&target==='03D'){this.scene.start('Gameplay03DScene',{levelId:'nf_008'});return;}
          if (import.meta.env.DEV && target === '03F') {
            this.scene.start('Gameplay03FScene', { levelId: params.get('level') || 'nf_003' });
            return;
          }
          if (import.meta.env.DEV && target === '03') {
            this.scene.start('Gameplay03Scene', { levelId: params.get('level') || 'nf_001' });
            return;
          }
          if (target === '01' || target === 'character-select') {
            this.scene.start('CharacterSelectScene');
            return;
          }
          if (target === '02' || target === '02_path' || target === 'world-map') {
            this.scene.start('WorldMapScene');
            return;
          }
        }
        this.scene.start('HomeLandingScene');
      });
    });
  }

  private createRetryButton(): void {
    const plate = this.add.image(0, 0, 'cta_play_plate', LOADING_CONTENT_FRAME).setDisplaySize(360, 148);
    const label = this.add.text(0, 0, 'THỬ LẠI', {
      fontFamily: 'Nunito, sans-serif', fontSize: '30px', fontStyle: '900', color: '#5C3D2E',
      padding: { top: 10, bottom: 10, left: 12, right: 12 },
    }).setOrigin(0.5);
    this.retry = this.add.container(0, 0, [plate, label]).setSize(360, 148).setDepth(20).setVisible(false);
    this.retry.setInteractive(new Phaser.Geom.Rectangle(-180, -74, 360, 148), Phaser.Geom.Rectangle.Contains);
    this.retry.on('pointerover', () => this.retry.setAlpha(0.88));
    this.retry.on('pointerout', () => this.retry.setAlpha(1));
    this.retry.on('pointerup', this.retryLoading, this);
  }

  private playBlink(): void {
    if (this.isFinished || this.failed) return;
    this.blinkSprite.setPosition(this.nene.x, this.nene.y)
      .setScale(this.nene.scaleX * 806 / 990, this.nene.scaleY * 806 / 990).setVisible(true);
    this.nene.setAlpha(0);
    this.time.delayedCall(110, () => {
      this.blinkSprite.setVisible(false);
      this.nene.setAlpha(1);
    });
  }

  private createLeaves(): void {
    if (this.reducedMotion) return;
    for (let i = 0; i < 4; i++) {
      const leaf = this.add.image(0, 0, 'leaf_particle', LOADING_CONTENT_FRAME).setDepth(4).setAlpha(0.7);
      this.leaves.push(leaf);
      this.tweens.add({
        targets: leaf, angle: { from: -18, to: 18 }, duration: 3200 + i * 450,
        alpha: { from: 0.45, to: 0.8 }, yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
      });
    }
  }

  private layout(): void {
    if (this.isFinished && !this.preview) return;
    const width = this.scale.width;
    const height = this.scale.height;
    const bgScale = Math.max(width / this.background.width, height / this.background.height);
    this.background.setPosition(width / 2, height / 2).setScale(bgScale);

    const signWidth = 600;
    this.sign.setPosition(width / 2, height * 0.17).setScale(signWidth / 1185);
    this.title.setPosition(width / 2, this.sign.y + signWidth * 0.018).setFontSize(42);

    const trackWidth = 1050;
    const trackScale = trackWidth / 1201;
    const trackY = height * 0.48;
    this.track.setPosition(width / 2, trackY).setScale(trackScale);

    const left = width / 2 - trackWidth / 2;
    const grooveY = trackY + (349 + 44 - 195 - 353 / 2) * trackScale;
    this.fill.setPosition(left + (215 - 88) * trackScale, grooveY)
      .setDisplaySize(810 * trackScale, 88 * trackScale);
    this.percent.setPosition(left + (1100 - 88) * trackScale, grooveY).setFontSize(32);

    const neneHeight = 300;
    this.nene.setPosition(width / 2, height * 0.91).setScale(neneHeight / 806);
    this.blinkSprite.setVisible(false);
    this.nene.setAlpha(1);

    this.tweens.killTweensOf(this.nene);
    if (!this.reducedMotion && !this.failed) {
      this.tweens.add({
        targets: this.nene, scaleY: this.nene.scaleY * 1.025,
        duration: 1600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
      });
    }

    this.status.setPosition(width / 2, height * (this.failed ? 0.71 : 0.95))
      .setFontSize(26).setWordWrapWidth(width * 0.78);
    this.retry.setPosition(width / 2, height * 0.84);

    this.leaves.forEach((leaf, i) => {
      leaf.setPosition(width * (i % 2 === 0 ? 0.12 : 0.88), height * (0.30 + Math.floor(i / 2) * 0.30))
        .setScale(32 / 582);
    });

    this.updateProgressDisplay();
  }

  private beginLandingLoad(): void {
    this.detachLoaderListeners();
    this.failed = false;
    this.isAssetsLoaded = false;
    this.retry.setVisible(false);
    this.nene.setVisible(true);
    this.status.setText('Đang chuẩn bị khu rừng…');
    this.layout();

    if (missingImages(this, LANDING_ASSETS).length === 0) {
      this.isAssetsLoaded = true;
      this.targetAssetProgress = 1.0;
      return;
    }

    this.load.on('progress', (val: number) => {
      this.targetAssetProgress = val;
    }, this);

    this.load.on('loaderror', this.onLoadError, this);
    this.load.once('complete', this.onPackComplete, this);

    queueMissingImages(this, LANDING_ASSETS);
    this.load.start();
  }

  private onLoadError(): void {
    this.failed = true;
    this.status.setText('Một trang sách chưa mở được.\nHãy thử lại nhé!');
    this.retry.setVisible(true);
    this.nene.setVisible(false);
    this.layout();
  }

  private onPackComplete(): void {
    this.detachLoaderListeners();
    if (missingImages(this, LANDING_ASSETS).length > 0) {
      this.onLoadError();
      return;
    }
    this.isAssetsLoaded = true;
    this.targetAssetProgress = 1.0;
  }

  private retryLoading(): void {
    if (!this.failed || this.load.isLoading()) return;
    this.startTime = this.time.now;
    this.currentProgress = 0;
    this.beginLandingLoad();
  }

  private detachLoaderListeners(): void {
    this.load.off('progress');
    this.load.off('loaderror', this.onLoadError, this);
    this.load.off('complete', this.onPackComplete, this);
  }

  private cleanup(): void {
    this.blinkTimer?.remove();
    this.detachLoaderListeners();
    this.scale.off('resize', this.layout, this);
    this.input.keyboard?.off('keydown-ENTER', this.retryLoading, this);
    this.leaves = [];
  }
}
