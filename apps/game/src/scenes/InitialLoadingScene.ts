import Phaser from 'phaser';
import {
  LANDING_ASSETS, LOADING_BOOT_ASSETS, LOADING_CONTENT_FRAME,
  addLoadingContentFrames, missingImages, queueMissingImages,
} from './loadingAssets';

/** 00C: display ready boot art first, then load 00A while the scene is running. */
export class InitialLoadingScene extends Phaser.Scene {
  private reducedMotion = false;
  private preview = false;
  private ready = false;
  private progress = 0;
  private failed = false;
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
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Explicit dev-only art inspection holds the REAL completed loader, not fake progress.
    this.preview = Boolean((import.meta as any).env?.DEV) && new URLSearchParams(window.location.search).get('preview') === 'loading';
    this.ready = false;
    this.progress = 0;
    this.failed = false;
    this.leaves = [];
  }

  create(): void {
    if (missingImages(this, LOADING_BOOT_ASSETS).length > 0) {
      this.scene.start('LoadingBootstrapScene');
      return;
    }
    addLoadingContentFrames(this);
    this.background = this.add.image(0, 0, 'loading_forest_clearing');
    this.sign = this.add.image(0, 0, 'wooden_sign', LOADING_CONTENT_FRAME).setDepth(10);
    this.title = this.add.text(0, 0, 'TOÁN CHO BÉ', {
      fontFamily: 'Nunito, sans-serif', fontSize: '52px', fontStyle: '900',
      color: '#5C3D2E', align: 'center', padding: { top: 18, bottom: 18, left: 16, right: 16 },
    }).setOrigin(0.5).setDepth(11);
    this.track = this.add.image(0, 0, 'loading_wood_track', LOADING_CONTENT_FRAME).setDepth(12);
    this.fill = this.add.image(0, 0, 'loading_mint_fill', LOADING_CONTENT_FRAME)
      .setOrigin(0, 0.5).setDepth(13).setVisible(false);
    this.percent = this.add.text(0, 0, '0%', {
      fontFamily: 'Nunito, sans-serif', fontSize: '34px', fontStyle: '900',
      color: '#FFF8EE', stroke: '#5C3D2E', strokeThickness: 5,
      padding: { top: 10, bottom: 10, left: 10, right: 10 },
    }).setOrigin(0.5).setDepth(14);
    // No selected-avatar texture exists yet: Nene-only, never a sample child.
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
    this.beginLandingLoad();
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
    if (this.ready || this.failed) return;
    // Normalize the generator's larger canvas while retaining the same feet anchor.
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
    if (this.ready && !this.preview) return;
    const portrait = this.scale.parentSize.height > this.scale.parentSize.width;
    const targetWidth = portrait ? 1080 : 1920;
    const targetHeight = portrait ? 1920 : 1080;
    // An orientation-specific FIT canvas keeps 00C readable in portrait.
    if (this.scale.width !== targetWidth || this.scale.height !== targetHeight) {
      this.scale.setGameSize(targetWidth, targetHeight);
      return; // setGameSize emits resize; the following layout uses new dimensions.
    }
    const width = this.scale.width;
    const height = this.scale.height;
    const bgScale = Math.max(width / this.background.width, height / this.background.height);
    this.background.setPosition(width / 2, height / 2).setScale(bgScale);
    const signWidth = portrait ? 800 : 600;
    this.sign.setPosition(width / 2, height * (portrait ? 0.22 : 0.17)).setScale(signWidth / 1185);
    this.title.setPosition(width / 2, this.sign.y + signWidth * 0.018).setFontSize(portrait ? 66 : 48);

    const trackWidth = portrait ? 920 : 1050;
    const trackScale = trackWidth / 1201;
    const trackY = height * (portrait ? 0.47 : 0.48);
    this.track.setPosition(width / 2, trackY).setScale(trackScale);
    // Measured ORIGINAL track coordinates, not guesses based on transparent canvas size.
    const left = width / 2 - trackWidth / 2;
    const grooveY = trackY + (349 + 44 - 195 - 353 / 2) * trackScale;
    this.fill.setPosition(left + (215 - 88) * trackScale, grooveY)
      .setDisplaySize(810 * trackScale, 88 * trackScale);
    this.percent.setPosition(left + (1100 - 88) * trackScale, grooveY).setFontSize(portrait ? 36 : 32);
    const neneHeight = portrait ? 430 : 300;
    this.nene.setPosition(width / 2, height * (portrait ? 0.86 : 0.91)).setScale(neneHeight / 806);
    this.blinkSprite.setVisible(false);
    this.nene.setAlpha(1);
    this.tweens.killTweensOf(this.nene);
    if (!this.reducedMotion && !this.failed) {
      this.tweens.add({
        targets: this.nene, scaleY: this.nene.scaleY * 1.025,
        duration: 1600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
      });
    }
    this.status.setPosition(width / 2, height * (this.failed ? (portrait ? 0.60 : 0.71) : 0.95))
      .setFontSize(portrait ? 34 : 26).setWordWrapWidth(width * 0.78);
    this.retry.setPosition(width / 2, height * (portrait ? 0.72 : 0.84));
    this.leaves.forEach((leaf, i) => {
      leaf.setPosition(width * (i % 2 === 0 ? 0.12 : 0.88), height * (0.30 + Math.floor(i / 2) * 0.30))
        .setScale((portrait ? 42 : 32) / 582);
    });
    this.updateProgress();
  }

  private beginLandingLoad(): void {
    this.detachLoaderListeners();
    this.failed = false;
    this.ready = false;
    this.retry.setVisible(false);
    this.nene.setVisible(true);
    this.status.setText('Đang chuẩn bị khu rừng…');
    this.layout();
    if (missingImages(this, LANDING_ASSETS).length === 0) {
      this.finishLoading();
      return;
    }
    this.load.on('progress', this.updateProgress, this);
    this.load.on('loaderror', this.onLoadError, this);
    this.load.once('complete', this.onPackComplete, this);
    queueMissingImages(this, LANDING_ASSETS);
    this.updateProgress();
    this.load.start(); // Scene is running: art and animation are visible during the load.
  }

  private updateProgress(): void {
    const complete = LANDING_ASSETS.length - missingImages(this, LANDING_ASSETS).length;
    this.progress = this.ready ? 1 : Math.min(complete / LANDING_ASSETS.length, 0.99);
    this.fill.setVisible(this.progress > 0);
    this.fill.setCrop(0, 0, this.fill.frame.width * this.progress, this.fill.frame.height);
    this.percent.setText(Math.floor(this.progress * 100) + '%');
  }

  private onLoadError(): void {
    this.failed = true;
    this.status.setText('Một trang sách chưa mở được.\nHãy thử lại nhé!');
  }

  private onPackComplete(): void {
    this.detachLoaderListeners();
    if (missingImages(this, LANDING_ASSETS).length > 0) {
      this.failed = true;
      this.status.setText('Một trang sách chưa mở được.\nHãy thử lại nhé!');
      this.retry.setVisible(true);
      this.nene.setVisible(false);
      this.layout();
      return;
    }
    this.finishLoading();
  }

  private retryLoading(): void {
    if (!this.failed || this.load.isLoading()) return;
    this.beginLandingLoad();
  }

  private finishLoading(): void {
    if (missingImages(this, LANDING_ASSETS).length > 0) return;
    this.ready = true;
    this.failed = false;
    this.updateProgress();
    this.blinkSprite.setVisible(false);
    this.nene.setAlpha(1);
    addLoadingContentFrames(this);
    this.nene.setTexture('nene_wave', LOADING_CONTENT_FRAME);
    this.status.setText('Khu rừng đã sẵn sàng!');
    if (this.preview) return;
    // No artificial delay, including cached start. Keep 00A's existing design canvas.
    this.scale.setGameSize(1920, 1080);
    this.scene.start('HomeLandingScene');
  }

  private detachLoaderListeners(): void {
    this.load.off('progress', this.updateProgress, this);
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
