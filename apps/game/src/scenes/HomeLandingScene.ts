import { GAME_TITLE, GAME_DESCRIPTION } from '../../../../packages/shared-types/src/branding';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import { soundService } from '../services/audio';
import { gameApi,GameApiService } from '../services/api';
import { LANDING_ASSETS, queueMissingImages } from './loadingAssets';
import { isMobileDevice, requestMobileFullscreen } from '../services/mobileFullscreen';
import { mobileDisplayHelpButton } from '../ui/mobileDisplayHelp';
import { newtonAppleHitArea } from '../models/neneNewton';
import { NeneNewtonEffect, newtonTreeX } from '../ui/neneNewtonEffect';

/**
 * 00A — Home Landing Scene (Cổng vào thế giới game)
 * 
 * Tuân thủ nghiêm ngặt:
 * - 100% Canvas Phaser 4.2.1 pinned
 * - Style Chibi Storybook viền nâu sô-cô-la #5C3D2E, bảng màu Pastel ấm
 * - Parallax background layers tách biệt (Sky, Clouds, Far Hills, Mid Trees, Ground)
 * - Nene mascot tương tác (idle thở, wave chào khi hover/chạm, giọng đọc tiếng Việt)
 * - Hitbox >= 64x88px cho mọi touch/click
 * - Squash & Stretch tween Back.easeOut
 * - Hỗ trợ Reduced-Motion và Audio Fallback (20C)
 * - Zero-Text hoặc 100% Tiếng Việt thuần túy cho trẻ lớp 1 (5–7 tuổi)
 */
// Keep the road endpoint visible above the CTA, including after resize.
const LANDING_LAYOUT = {
  signY: 170, signWidth: 576, signHeight: 320,
  playX: .58, playY: .86, playWidth: 304, playHeight: 204,
  kingdomX: .56, kingdomFootY: .735, kingdomWidthRatio: .34,
} as const;

export class HomeLandingScene extends Phaser.Scene {
  private apiService!: GameApiService;
  private prefersReducedMotion: boolean = false;
  
  // Game Objects
  private skyLayer!: Phaser.GameObjects.Image;
  private farHillsLayer!: Phaser.GameObjects.Image;
  private cloudsLayer!: Phaser.GameObjects.Image;
  private midTreesLayer!: Phaser.GameObjects.Image;
  private kingdomLayer!: Phaser.GameObjects.Image;
  private groundLayer!: Phaser.GameObjects.Image;
  private neneSprite!: Phaser.GameObjects.Sprite;
  private neneBlinkSprite!: Phaser.GameObjects.Image;
  private neneBlinkTimer?: Phaser.Time.TimerEvent;
  private neneBlinkRestore?: Phaser.Time.TimerEvent;
  private newtonEffect?: NeneNewtonEffect;
  private newtonApple?: Phaser.GameObjects.Container;
  private woodenSignContainer!: Phaser.GameObjects.Container;
  private ctaPlayContainer!: Phaser.GameObjects.Container;
  private ctaParentContainer!: Phaser.GameObjects.Container;
  private ctaAuthorContainer!: Phaser.GameObjects.Container;
  private displayHelpButton?: Phaser.GameObjects.Container;
  private audioToggleContainer!: Phaser.GameObjects.Container;
  private audioStatusText!: Phaser.GameObjects.Text;
  private authorDialogResize?: (width: number, height: number) => void;
  private fallingLeaves: Phaser.GameObjects.Image[] = [];

  // State
  private isNeneWaving: boolean = false;
  private isMuted: boolean = false;
  private isDialogOpen: boolean = false;

  constructor() {
    super({ key: 'HomeLandingScene' });
  }

  init() {
    this.apiService = gameApi;
    this.isNeneWaving = false;
    if (typeof window !== 'undefined') {
      this.prefersReducedMotion = prefersReducedMotion();
      if (window.location.search) {
        const params = new URLSearchParams(window.location.search);
        if (params.has('auth') || params.has('error')) {
          try {
            const cleanUrl = window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);
          } catch {
            // ignore
          }
        }
      }
    }
  }

  preload() {
    if(!this.cache.audio.exists('nene_newton_audio'))this.load.audio('nene_newton_audio','assets/shared/audio/sfx/nene-newton-v1.wav');
    // 00C normally loaded these; direct entry only queues actual cache gaps.
    queueMissingImages(this, LANDING_ASSETS);
    if (!this.textures.exists('tree_apple')) {
      this.load.image('tree_apple', 'assets/shared/props/nature/tree-apple-v1.png');
    }
  }

  create() {
    if(!this.scene.isActive('ConnectionStatusScene'))this.scene.launch('ConnectionStatusScene');
    const { width, height } = this.scale;

    // 1. Layer Nền Trời (Sky)
    this.skyLayer = this.add.image(width / 2, height / 2, '00A_sky')
      .setDisplaySize(width, height)
      .setDepth(1);

    // 2. Layer Mây Trôi (Clouds)
    this.cloudsLayer = this.add.image(width / 2, height * 0.35, '00A_clouds')
      .setDisplaySize(width, height * 0.7)
      .setDepth(2)
      .setAlpha(0.85);

    if (!this.prefersReducedMotion) {
      // Tween trôi mây bồng bềnh
      this.tweens.add({
        targets: this.cloudsLayer,
        x: '+=30',
        y: '-=10',
        duration: 8000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // 3. Layer Đồi Xa (Far Hills)
    this.farHillsLayer = this.add.image(width / 2, height, '00A_far_hills')
      .setOrigin(0.5, 1)
      .setDisplaySize(width, height * 0.58)
      .setDepth(3);

    // 4. Layer Mặt Đất & Đường Mòn Cổ Tích (Ground)
    this.groundLayer = this.add.image(width / 2, height, '00A_ground')
      .setOrigin(0.5, 1)
      .setDisplaySize(width, height * 0.55)
      .setDepth(4);

    const kingdomTexture = this.textures.get('math_kingdom');
    if (!kingdomTexture.has('content')) kingdomTexture.add('content', 0, 43, 12, 1711, 843);
    this.kingdomLayer = this.add.image(width * LANDING_LAYOUT.kingdomX, height * LANDING_LAYOUT.kingdomFootY, 'math_kingdom', 'content')
      .setOrigin(.5, 1).setDepth(4.5);
    this.layoutKingdom(width, height);

    // 5. Layer Cây Cổ Thụ Hai Bên (Mid Trees Framing - Cố định vững chãi, không rung giật)
    this.midTreesLayer = this.add.image(width / 2, height * 0.45, '00A_mid_trees')
      .setDisplaySize(width, height * 0.95)
      .setDepth(5);

    // 5.1. Các Trái Táo Rừng Tương Tác (Hover rung rinh, Bấm rơi xuống đất)
    this.createInteractiveApples(width, height);

    // 6. Hiệu ứng Lá Rừng Chao Lượn Rơi Nhẹ (Falling Leaves)
    this.createFallingLeaves(width, height);

    // 7. Bảng Gỗ Tiêu Đề "Vùng đất toán học" (Diegetic Wooden Signboard)
    this.createWoodenSignboard(width);

    // 8. Chú Sóc Nene Mascot Thân Thiện
    this.createNeneMascot(width, height);

    // 9. Nút BẮT ĐẦU Lớn (CTA Play Button)
    this.createCtaPlayButton(width, height);

    // 10. Nút GIA ĐÌNH / PHỤ HUYNH
    this.createCtaParentButton(width);

    // 10.1 Nút giới thiệu tác giả, đặt liền kề nút Gia Đình
    this.createCtaAuthorButton(width);

    // 11. Nút Bật/Tắt Âm Thanh Trực Quan (Audio Fallback 20C)
    this.createAudioToggleButton(width);
    this.displayHelpButton = mobileDisplayHelpButton(this, width - 420, 235, 480);

    // 12. Tương tác Parallax nhẹ theo con trỏ chuột
    this.setupPointerParallax();

    // 13. Lắng nghe thay đổi kích thước màn hình Responsive
    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.newtonEffect?.cancel();
      this.neneBlinkTimer?.remove();
      this.cancelNeneBlink();
      this.scale.off('resize', this.handleResize, this);
    });

    // 14. Trên Mobile: Chạm 1 lần đầu tiên vào bất kỳ đâu trên màn hình để mở khóa và chào mừng bé,
    // sau lần đầu đó thì chỉ khi bé chạm trực tiếp vào con sóc Nene thì mới nói câu đó nữa.
    if (isMobileDevice()) {
      let screenTouchDownPos: { x: number; y: number; time: number } | null = null;
      let hasScreenTappedOnce = false;

      this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        soundService.unlock();
        screenTouchDownPos = { x: pointer.x, y: pointer.y, time: Date.now() };
      });

      this.input.on('pointerup', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
        if (!screenTouchDownPos) return;
        const dist = Math.hypot(pointer.x - screenTouchDownPos.x, pointer.y - screenTouchDownPos.y);
        const elapsed = Date.now() - screenTouchDownPos.time;
        screenTouchDownPos = null;

        if (dist > 60 || elapsed > 800) return;

        // Nếu chạm vào các nút chức năng cụ thể (BẮT ĐẦU, Gia đình, Bật/Tắt loa) thì để các nút đó tự xử lý
        const hitButton = currentlyOver?.some(obj => {
          return obj === this.ctaPlayContainer ||
            obj === this.ctaParentContainer ||
            obj === this.ctaAuthorContainer ||
            obj === this.audioToggleContainer ||
            obj === this.displayHelpButton ||
            this.ctaPlayContainer?.list?.includes(obj) ||
            this.ctaParentContainer?.list?.includes(obj) ||
            this.ctaAuthorContainer?.list?.includes(obj) ||
            this.audioToggleContainer?.list?.includes(obj);
        });
        if (hitButton) return;

        // Chỉ kích hoạt toàn màn hình 1 LẦN DUY NHẤT để mở khóa giọng đọc đầu game
        if (!hasScreenTappedOnce) {
          hasScreenTappedOnce = true;
          soundService.playPop();
          this.triggerNeneGreeting();
        }
      });
    }
  }

  /**
   * Tạo bảng gỗ tiêu đề treo đu đưa nhẹ
   */
  private createWoodenSignboard(screenWidth: number) {
    this.woodenSignContainer = this.add.container(screenWidth / 2, LANDING_LAYOUT.signY).setDepth(10);

    const signPlate = this.add.image(0, 0, 'wooden_sign')
      .setDisplaySize(LANDING_LAYOUT.signWidth, LANDING_LAYOUT.signHeight);

    const titleText = this.add.text(0, -18, GAME_TITLE, {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '40px',
      fontStyle: '900',
      color: '#FFFDF8',
      stroke: '#5C3D2E',
      strokeThickness: 10,
      align: 'center',
      padding: { top: 20, bottom: 16, left: 20, right: 20 }
    }).setOrigin(0.5);

    const subtitleText = this.add.text(0, 52, GAME_DESCRIPTION, {
      fontFamily: 'Quicksand, Nunito, sans-serif',
      fontSize: '22px',
      fontStyle: '700',
      color: '#FFE49E',
      stroke: '#5C3D2E',
      strokeThickness: 6,
      align: 'center',
      wordWrap: { width: 448 },
      padding: { top: 12, bottom: 10, left: 16, right: 16 }
    }).setOrigin(0.5);

    this.woodenSignContainer.add([signPlate, titleText, subtitleText]);

    if (!this.prefersReducedMotion) {
      // Hiệu ứng con lắc đong đưa nhẹ nhàng
      this.tweens.add({
        targets: this.woodenSignContainer,
        angle: { from: -1.5, to: 1.5 },
        duration: 3500,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }
  }

  /**
   * Tạo nhân vật sóc Nene với biểu cảm và tương tác chạm
   */
  private createNeneMascot(screenWidth: number, screenHeight: number) {
    const neneX = screenWidth * 0.35;
    const neneY = screenHeight * 0.70;

    this.neneSprite = this.add.sprite(neneX, neneY, 'nene_idle')
      .setDisplaySize(310, 310)
      .setDepth(12)
      .setInteractive({ useHandCursor: true });

    // Same canonical blink texture as 00C, not a second landing-specific asset.
    // Full square canvases normalize idle 1024px and blink 1254px to the same size.
    this.neneBlinkSprite = this.add.image(neneX, neneY, 'nene_blink')
      .setDisplaySize(310, 310).setDepth(12).setVisible(false);

    if (!this.prefersReducedMotion) {
      this.neneBlinkTimer = this.time.addEvent({
        delay: 3800, loop: true, callback: this.playNeneBlink, callbackScope: this,
      });
      // Tween nhịp thở êm ái Squash & Stretch
      this.tweens.add({
        targets: this.neneSprite,
        scaleY: this.neneSprite.scaleY * 1.03,
        scaleX: this.neneSprite.scaleX * 0.98,
        duration: 1600,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // Hitbox chuẩn
    this.neneSprite.input?.hitArea.setTo(100, 100, 824, 824);

    // Tách riêng biệt 2 trường hợp Mobile và Desktop
    const isMobile = isMobileDevice();

    if (!isMobile) {
      // Nhánh Desktop (chuột): rê chuột qua Nene là vẫy tay nhún nhảy và cất giọng chào mừng ngay!
      this.neneSprite.on('pointerover', (pointer: Phaser.Input.Pointer) => {
        if (pointer.wasTouch) return;
        this.triggerNeneGreeting();
      });
      this.neneSprite.on('pointerdown', () => {
        soundService.playPop();
        this.triggerNeneGreeting();
      });
    } else {
      // Nhánh Mobile (cảm ứng): pointerdown để unlock AudioContext/TTS, pointerup để phát tiếng (chuẩn WebKit iOS)
      let neneDownPointer: { x: number; y: number; time: number } | null = null;
      this.neneSprite.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        soundService.unlock();
        neneDownPointer = { x: pointer.x, y: pointer.y, time: Date.now() };
      });
      this.neneSprite.on('pointerup', (pointer: Phaser.Input.Pointer) => {
        if (!neneDownPointer) return;
        const dist = Math.hypot(pointer.x - neneDownPointer.x, pointer.y - neneDownPointer.y);
        const elapsed = Date.now() - neneDownPointer.time;
        neneDownPointer = null;
        if (dist < 60 && elapsed < 800) {
          soundService.playPop();
          this.triggerNeneGreeting();
        }
      });
    }
  }

  private playNeneBlink(): void {
    if (this.prefersReducedMotion || this.isNeneWaving || this.newtonEffect) return;
    this.neneBlinkSprite.setPosition(this.neneSprite.x, this.neneSprite.y)
      .setDisplaySize(this.neneSprite.displayWidth, this.neneSprite.displayHeight)
      .setVisible(true);
    // Keep the original interactive sprite renderable so a tap during a blink still greets.
    this.neneSprite.setAlpha(0.001);
    this.neneBlinkRestore = this.time.delayedCall(110, () => this.cancelNeneBlink());
  }

  private cancelNeneBlink(): void {
    this.neneBlinkRestore?.remove();
    this.neneBlinkRestore = undefined;
    this.neneBlinkSprite?.setVisible(false);
    this.neneSprite?.setAlpha(1);
  }

  /**
   * Kích hoạt động tác vẫy tay chào của Nene
   */
  private triggerNeneGreeting() {
    if (this.isNeneWaving || this.newtonEffect) return;
    this.cancelNeneBlink();
    this.isNeneWaving = true;

    this.neneSprite.setTexture('nene_wave');
    
    // Nảy nhẹ vui tươi
    if (!this.prefersReducedMotion) {
      this.tweens.add({
        targets: this.neneSprite,
        y: this.neneSprite.y - 18,
        duration: 250,
        yoyo: true,
        ease: 'Back.easeOut'
      });
    }

    soundService.speakPrompt(`Chào mừng bạn nhỏ đến với ${GAME_TITLE}! ${GAME_DESCRIPTION} nhé!`);

    // Tự động trở về trạng thái idle sau 2.5 giây
    this.time.delayedCall(2500, () => {
      if(this.newtonEffect)return;
      this.neneSprite.setTexture('nene_idle');
      this.isNeneWaving = false;
    });
  }

  /**
   * Nút BẮT ĐẦU lớn nổi bật (CTA Play Button)
   */
  private createCtaPlayButton(screenWidth: number, screenHeight: number) {
    const btnX = screenWidth * LANDING_LAYOUT.playX;
    const btnY = screenHeight * LANDING_LAYOUT.playY;

    this.ctaPlayContainer = this.add.container(btnX, btnY).setDepth(15);

    const plate = this.add.image(0, 0, 'cta_play_plate')
      .setDisplaySize(LANDING_LAYOUT.playWidth, LANDING_LAYOUT.playHeight);

    const label = this.add.text(0, 4, 'BẮT ĐẦU', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '38px',
      fontStyle: '900',
      color: '#FFFDF8',
      stroke: '#5C3D2E',
      strokeThickness: 8,
      align: 'center',
      padding: { top: 20, bottom: 16, left: 20, right: 20 }
    }).setOrigin(0.5);

    this.ctaPlayContainer.add([plate, label]);
    this.ctaPlayContainer.setSize(LANDING_LAYOUT.playWidth, 160);

    // Kích thước tương tác chuẩn vượt xa 64x88px
    this.ctaPlayContainer.setInteractive({ useHandCursor: true });

    if (!this.prefersReducedMotion) {
      // Idle pulse êm dịu mời gọi bé bấm
      this.tweens.add({
        targets: this.ctaPlayContainer,
        scaleX: 1.04,
        scaleY: 1.04,
        duration: 1200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    this.ctaPlayContainer.on('pointerover', () => {
      if (this.isDialogOpen) return;
      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: this.ctaPlayContainer,
          scaleX: 1.08,
          scaleY: 1.08,
          duration: 200,
          ease: 'Back.easeOut'
        });
      }
    });

    this.ctaPlayContainer.on('pointerout', () => {
      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: this.ctaPlayContainer,
          scaleX: 1.0,
          scaleY: 1.0,
          duration: 200,
          ease: 'Sine.easeOut'
        });
      }
    });

    this.ctaPlayContainer.on('pointerdown', () => {
      if (this.isDialogOpen) return;
      // Squash effect
      this.tweens.add({
        targets: this.ctaPlayContainer,
        scaleX: 1.14,
        scaleY: 0.88,
        duration: 100,
        ease: 'Sine.easeOut'
      });
    });

    this.ctaPlayContainer.on('pointerup', () => {
      if (this.isDialogOpen) return;
      soundService.unlock();
      void requestMobileFullscreen();
      soundService.playPop();

      // Stretch & Settle
      this.tweens.add({
        targets: this.ctaPlayContainer,
        scaleX: 1.0,
        scaleY: 1.0,
        duration: 300,
        ease: 'Back.easeOut',
        onComplete: () => {
          this.handleStartGame();
        }
      });
    });
  }

  /**
   * Nút GIA ĐÌNH / PHỤ HUYNH
   */
  private createCtaParentButton(screenWidth: number) {
    this.ctaParentContainer = this.add.container(screenWidth - 235, 95).setDepth(20);

    const plate = this.add.image(0, 0, 'cta_parent_plate')
      .setDisplaySize(110, 110);

    const label = this.add.text(0, 0, 'Gia Đình', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '18px',
      fontStyle: '800',
      color: '#5C3D2E',
      align: 'center'
    }).setOrigin(0.5);

    this.ctaParentContainer.add([plate, label]);
    this.ctaParentContainer.setSize(100, 100);
    this.ctaParentContainer.setInteractive({ useHandCursor: true });

    this.ctaParentContainer.on('pointerover', () => {
      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: this.ctaParentContainer,
          scale: 1.1,
          duration: 200,
          ease: 'Back.easeOut'
        });
      }
    });

    this.ctaParentContainer.on('pointerout', () => {
      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: this.ctaParentContainer,
          scale: 1.0,
          duration: 200,
          ease: 'Sine.easeOut'
        });
      }
    });

    this.ctaParentContainer.on('pointerdown', () => {
      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: this.ctaParentContainer,
          scaleX: 1.08,
          scaleY: 0.92,
          duration: 90,
          ease: 'Sine.easeOut'
        });
      }
    });

    this.ctaParentContainer.on('pointerup', () => {
      if (this.isDialogOpen) return;
      soundService.playPop();
      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: this.ctaParentContainer,
          scaleX: 1.0,
          scaleY: 1.0,
          duration: 150,
          ease: 'Back.easeOut',
          onComplete: () => {
            this.scene.start('FamilyAuthScene');
          }
        });
      } else {
        this.scene.start('FamilyAuthScene');
      }
    });
  }

  /** Huy hiệu gỗ và chân dung pixel riêng của tác giả. */
  private createCtaAuthorButton(screenWidth: number) {
    this.ctaAuthorContainer = this.add.container(screenWidth - 110, 95).setDepth(20);
    const plate = this.add.image(0, 0, 'cta_parent_plate').setDisplaySize(110, 110);
    const portrait = this.add.image(0, 0, 'author_idle').setDisplaySize(52, 78);
    this.ctaAuthorContainer.add([plate, portrait]);
    this.ctaAuthorContainer.setSize(100, 100).setInteractive({ useHandCursor: true });
    this.ctaAuthorContainer.on('pointerover', () => {
      if (!this.prefersReducedMotion) this.tweens.add({ targets: this.ctaAuthorContainer, scale: 1.1, duration: 200, ease: 'Back.easeOut' });
    });
    this.ctaAuthorContainer.on('pointerout', () => {
      if (!this.prefersReducedMotion) this.tweens.add({ targets: this.ctaAuthorContainer, scale: 1, duration: 200, ease: 'Sine.easeOut' });
    });
    this.ctaAuthorContainer.on('pointerdown', () => {
      if (!this.prefersReducedMotion) this.tweens.add({ targets: this.ctaAuthorContainer, scaleX: 1.08, scaleY: 0.92, duration: 90, ease: 'Sine.easeOut' });
    });
    this.ctaAuthorContainer.on('pointerup', () => {
      if (this.isDialogOpen) return;
      soundService.playPop();
      this.showAuthorDialog();
    });
  }

  /** Modal giới thiệu bằng Canvas; sprite đổi pose theo pointer, chớp mắt và vẫy tay. */
  private showAuthorDialog() {
    if (this.isDialogOpen) return;
    this.isDialogOpen = true;
    const { width, height } = this.scale;
    const overlay = this.add.rectangle(width / 2, height / 2, width * 2, height * 2, 0x203322, 0.62)
      .setDepth(98).setInteractive();
    overlay.on('pointerdown', () => {});

    let modalWidth = Math.min(width * 0.94, 1200);
    let modalHeight = Math.min(height * 0.9, 720);
    const modal = this.add.container(width / 2, height / 2).setDepth(100);
    const board = this.add.image(0, 0, 'wooden_sign').setDisplaySize(modalWidth, modalHeight);
    const author = this.add.image(-modalWidth * 0.31, 30, 'author_idle')
      .setDisplaySize(Math.min(modalWidth * 0.29, 300), modalHeight * 0.78).setInteractive({ useHandCursor: true });
    const title = this.add.text(modalWidth * 0.13, -modalHeight * 0.34, 'Đôi lời từ người tạo game', {
      fontFamily: 'Nunito, sans-serif', fontSize: `${Math.max(30, Math.min(40, modalWidth * 0.034))}px`,
      fontStyle: '900', color: '#FFFDF8', stroke: '#5C3D2E', strokeThickness: 7,
      align: 'center', wordWrap: { width: modalWidth * 0.54 }, padding: { top: 8, bottom: 8 },
    }).setOrigin(0.5);
    const story = this.add.text(modalWidth * 0.13, -8,
      'Năm nay, con mình bước vào lớp Một. Nhìn con bắt đầu làm quen với những con số, mình mong việc học Toán sẽ luôn vui và đầy những điều để khám phá.\nVì vậy mình làm nên trò chơi nhỏ này — để các bé vừa học vừa chơi, tự tin tiến từng bước và thấy Toán học thật gần gũi. Mình cũng muốn gửi món quà ấy đến nhiều bạn nhỏ hơn, để mỗi giờ học Toán đều có thể trở thành một cuộc phiêu lưu đáng yêu.', {
        fontFamily: 'Nunito, sans-serif', fontSize: `${Math.max(24, Math.min(29, modalWidth * 0.025))}px`,
        fontStyle: '800', color: '#FFF8EE', stroke: '#5C3D2E', strokeThickness: 3,
        lineSpacing: 3, align: 'left', wordWrap: { width: modalWidth * 0.54 },
        padding: { top: 8, bottom: 8, left: 10, right: 10 },
      }).setOrigin(0.5);
    const mail = this.add.text(modalWidth * 0.13, modalHeight * 0.34, 'trudyan141@gmail.com', {
      fontFamily: 'Nunito, sans-serif', fontSize: `${Math.max(22, Math.min(27, modalWidth * 0.023))}px`,
      fontStyle: '900', color: '#FFF1B8', stroke: '#5C3D2E', strokeThickness: 4,
      align: 'center', padding: { top: 8, bottom: 8 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    mail.on('pointerup', () => { window.location.href = 'mailto:trudyan141@gmail.com'; });
    // The sign texture includes ropes/leaves above the usable wooden face.
    // Lay out measured text inside that face rather than around the texture centre.
    const layoutAuthorText = () => {
      const textX = modalWidth * 0.13;
      const top = -modalHeight * 0.29;
      const bottom = modalHeight * 0.40;
      const gap = modalHeight * 0.015;
      const blocks = [title, story, mail];
      blocks.forEach((block) => block.setScale(1).setOrigin(0.5, 0));
      const naturalHeight = title.height + story.height + mail.height;
      const fit = Math.min(1, (bottom - top - gap * 2) / naturalHeight);
      let y = top;
      for (const block of blocks) {
        block.setScale(fit).setPosition(textX, y);
        y += block.height * fit + gap;
      }
    };
    layoutAuthorText();
    let lookState = 'author_idle';
    let blinking = false;
    let waveResetTimer: Phaser.Time.TimerEvent | undefined;
    const waveAuthor = () => {
      if (!author.active) return;
      waveResetTimer?.remove();
      author.setTexture('author_wave');
      if (!this.prefersReducedMotion) this.tweens.add({ targets: author, y: author.y - 12, duration: 180, yoyo: true, ease: 'Back.easeOut' });
      waveResetTimer = this.time.delayedCall(1100, () => { if (author.active) author.setTexture(lookState); });
    };
    author.on('pointerdown', waveAuthor);

    const updateLook = (pointer: Phaser.Input.Pointer) => {
      const actorX = this.scale.width / 2 - modalWidth * 0.31;
      const actorY = this.scale.height / 2 + 30;
      const near = Math.hypot(pointer.x - actorX, pointer.y - actorY) < Math.max(290, modalWidth * 0.34);
      lookState = near ? (pointer.x < actorX ? 'author_look_left' : 'author_look_right') : 'author_idle';
      if (!blinking && author.texture.key !== 'author_wave') author.setTexture(lookState);
    };
    this.input.on('pointermove', updateLook);
    const initialWaveTimer = this.time.delayedCall(1000, waveAuthor);
    const blinkTimer = this.time.addEvent({
      delay: 3300, loop: true, callback: () => {
        if (this.prefersReducedMotion || author.texture.key === 'author_wave') return;
        blinking = true; author.setTexture('author_blink');
        this.time.delayedCall(130, () => { blinking = false; if (author.active) author.setTexture(lookState); });
      },
    });
    // Image hit areas use unscaled texture coordinates. Keep the padded target
    // on an unscaled container so it covers the entire displayed icon.
    const close = this.add.container(Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90))), 110)
      .setDepth(110);
    close.add(this.add.image(0, 0, 'close_button').setDisplaySize(76, 76));
    close.setSize(100, 100).setInteractive({ useHandCursor: true });
    close.on('pointerup', () => {
      soundService.playPop();
      this.input.off('pointermove', updateLook);
      blinkTimer.remove();
      initialWaveTimer.remove();
      waveResetTimer?.remove();
      this.authorDialogResize = undefined;
      close.destroy(); overlay.destroy(); modal.destroy();
      this.time.delayedCall(100, () => { this.isDialogOpen = false; });
    });
    this.authorDialogResize = (nextWidth, nextHeight) => {
      modalWidth = Math.min(nextWidth * 0.94, 1200);
      modalHeight = Math.min(nextHeight * 0.9, 720);
      modal.setPosition(nextWidth / 2, nextHeight / 2);
      board.setDisplaySize(modalWidth, modalHeight);
      author.setPosition(-modalWidth * 0.31, 30).setDisplaySize(Math.min(modalWidth * 0.29, 300), modalHeight * 0.78);
      title.setPosition(modalWidth * 0.13, -modalHeight * 0.34).setWordWrapWidth(modalWidth * 0.54);
      title.setFontSize(Math.max(30, Math.min(40, modalWidth * 0.034)));
      story.setPosition(modalWidth * 0.13, -8).setWordWrapWidth(modalWidth * 0.54);
      story.setFontSize(Math.max(24, Math.min(29, modalWidth * 0.025)));
      mail.setPosition(modalWidth * 0.13, modalHeight * 0.34);
      mail.setFontSize(Math.max(22, Math.min(27, modalWidth * 0.023)));
      layoutAuthorText();
      overlay.setPosition(nextWidth / 2, nextHeight / 2).setSize(nextWidth * 2, nextHeight * 2);
      close.setPosition(Math.round(Math.max(90, Math.min(220, (nextWidth - 1920) * 0.15 + 90))), 110);
    };
    modal.add([board, author, title, story, mail]);
    if (!this.prefersReducedMotion) {
      modal.setScale(0.9).setAlpha(0);
      this.tweens.add({ targets: modal, scale: 1, alpha: 1, duration: 240, ease: 'Back.easeOut' });
    }
  }

  /**
   * Nút Bật/Tắt Âm Thanh Trực Quan (Audio Fallback 20C)
   */
  private createAudioToggleButton(screenWidth: number) {
    this.audioToggleContainer = this.add.container(screenWidth - 360, 95).setDepth(20);

    const plate = this.add.image(0, 0, 'cta_parent_plate')
      .setDisplaySize(110, 110);

    this.audioStatusText = this.add.text(0, 0, 'Âm Thanh:\nBẬT', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '14px',
      fontStyle: '800',
      color: '#5C3D2E',
      align: 'center'
    }).setOrigin(0.5);

    this.audioToggleContainer.add([plate, this.audioStatusText]);
    this.audioToggleContainer.setSize(100, 100);
    this.audioToggleContainer.setInteractive({ useHandCursor: true });

    this.audioToggleContainer.on('pointerdown', () => {
      this.isMuted = soundService.toggleMute();
      this.audioStatusText.setText(this.isMuted ? 'Âm Thanh:\nTẮT' : 'Âm Thanh:\nBẬT');
      if (!this.isMuted) {
        soundService.playPop();
      }
    });
  }

  /**
   * Tạo những chiếc lá sồi rơi lững lờ
   */
  private createFallingLeaves(screenWidth: number, screenHeight: number) {
    if (this.prefersReducedMotion) return;

    for (let i = 0; i < 7; i++) {
      const startX = Phaser.Math.Between(50, screenWidth - 50);
      const startY = Phaser.Math.Between(-200, 0);
      const leaf = this.add.image(startX, startY, 'leaf_particle')
        .setDisplaySize(38, 38)
        .setDepth(6)
        .setAlpha(0.85);

      this.fallingLeaves.push(leaf);

      this.tweens.add({
        targets: leaf,
        y: screenHeight + 50,
        x: `+=${Phaser.Math.Between(-80, 80)}`,
        angle: 360,
        duration: Phaser.Math.Between(6000, 11000),
        repeat: -1,
        delay: Phaser.Math.Between(0, 4000),
        onRepeat: () => {
          leaf.x = Phaser.Math.Between(50, screenWidth - 50);
          leaf.y = -50;
        }
      });
    }
  }

  /**
   * Thiết lập Parallax mềm mại theo con trỏ chuột (Chỉ di chuyển đồi xa và mây, cây cổ thụ cố định)
   */
  private setupPointerParallax() {
    if (this.prefersReducedMotion) return;

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const offsetX = (pointer.x - this.scale.width / 2) * 0.015;
      const offsetY = (pointer.y - this.scale.height / 2) * 0.01;

      this.farHillsLayer.x = this.scale.width / 2 + offsetX * 0.4;
      this.cloudsLayer.x = this.scale.width / 2 + offsetX * 0.8;
      // Cây cổ thụ 2 bên được giữ cố định vững chãi theo yêu cầu Founder
    });
  }

  /**
   * Tạo các trái táo rừng tương tác trên 2 cây cổ thụ:
   * - Rung rinh nhún nhảy khi hover chuột
   * - Rơi xuống đất nảy nhẹ khi bấm (kèm âm thanh pop)
   * - Bé có thể bấm tiếp khi táo dưới đất để tâng lên vui mắt
   * - Tự động mọc lại sau 12 giây
   */
  private createInteractiveApples(screenWidth: number, screenHeight: number) {
    const scaleFactorX = screenWidth / 1920;
    const scaleFactorY = screenHeight / 1080;

    const APPLES = [
      // Cây bên trái
      { id: 'left_top_1', x: 248, y: 213, baseAngle: -5, groundY: 960 },
      { id: 'left_mid_1', x: 378, y: 291, baseAngle: 8, groundY: 940 },
      { id: 'left_mid_2', x: 465, y: 315, baseAngle: -10, groundY: 935 },
      { id: 'left_inner', x: 561, y: 383, baseAngle: 12, groundY: 930 },
      { id: 'left_low_outer', x: 103, y: 527, baseAngle: -15, groundY: 970 },
      { id: 'left_dangle_1', x: 467, y: 661, baseAngle: -6, groundY: 945 },
      { id: 'left_dangle_2', x: 527, y: 674, baseAngle: 8, groundY: 940 },
      // Cây bên phải
      { id: 'right_top_outer', x: 1773, y: 188, baseAngle: 10, groundY: 965 },
      { id: 'right_top_inner', x: 1430, y: 235, baseAngle: -8, groundY: 935 },
      { id: 'right_mid_outer', x: 1744, y: 458, baseAngle: 14, groundY: 960 },
      { id: 'right_mid_center', x: 1630, y: 482, baseAngle: -5, groundY: 945 },
      { id: 'right_dangle_1', x: 1402, y: 638, baseAngle: -10, groundY: 935 },
      { id: 'right_dangle_2', x: 1465, y: 652, baseAngle: 6, groundY: 940 }
    ];

    APPLES.forEach((appleData) => {
      const isNewtonApple=appleData.id==='left_inner';
      const origX = isNewtonApple?newtonTreeX(screenWidth):appleData.x * scaleFactorX;
      const origY = appleData.y * scaleFactorY;
      const targetGroundY = appleData.groundY * scaleFactorY;

      const appleContainer = this.add.container(origX, origY).setDepth(6);
      const appleImg = this.add.image(0, 0, 'tree_apple')
        .setDisplaySize(68 * scaleFactorX, 72 * scaleFactorY)
        .setOrigin(0.5, 0.15); // Pivot tại cuống táo để đung đưa tự nhiên

      appleContainer.add(appleImg);
      appleContainer.setAngle(appleData.baseAngle);
      if (isNewtonApple) {
        this.newtonApple = appleContainer;
        const hit = newtonAppleHitArea(appleImg.displayWidth, appleImg.displayHeight);
        appleContainer.setSize(hit.width, hit.height).setInteractive({
          useHandCursor: true,
          hitArea: new Phaser.Geom.Rectangle(hit.x, hit.y, hit.width, hit.height),
          hitAreaCallback: Phaser.Geom.Rectangle.Contains,
        });
      } else {
        appleContainer.setSize(68 * scaleFactorX, 72 * scaleFactorY);
        appleContainer.setInteractive({ useHandCursor: true });
      }
      let hasFallen = false;

      // 1. Hover chuột: Rung rinh qua lại vui mắt
      appleContainer.on('pointerover', () => {
        if (hasFallen || this.prefersReducedMotion || (isNewtonApple&&this.newtonEffect)) return;
        this.tweens.killTweensOf(appleContainer);
        this.tweens.add({
          targets: appleContainer,
          angle: { from: appleData.baseAngle - 16, to: appleData.baseAngle + 16 },
          scaleX: isNewtonApple ? 1 : 1.15,
          scaleY: isNewtonApple ? 1 : 1.15,
          duration: 110,
          yoyo: true,
          repeat: 3,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            if (!hasFallen) {
              this.tweens.add({
                targets: appleContainer,
                angle: appleData.baseAngle,
                scaleX: 1.0,
                scaleY: 1.0,
                duration: 200,
                ease: 'Sine.easeOut'
              });
            }
          }
        });
      });

      // 2. Click: Rơi xuống đất nảy tưng tưng
      appleContainer.on('pointerup', () => {
        if(isNewtonApple){
          if(this.newtonEffect)return;
          hasFallen=true;
          this.cancelNeneBlink();this.isNeneWaving=false;
          this.neneSprite.setTexture('nene_idle').setPosition(this.scale.width*.35,this.scale.height*.70).setDisplaySize(310,310);
          this.newtonEffect=new NeneNewtonEffect(this,this.neneSprite,appleContainer,appleImg,()=>{
            this.newtonEffect=undefined;hasFallen=false;
            if(!appleContainer.active)return;
            const {width,height}=this.scale;
            appleContainer.setPosition(newtonTreeX(width),383*height/1080).setAngle(appleData.baseAngle).setScale(1).setDepth(6).setAlpha(1);
            this.neneSprite.setTexture('nene_idle').setPosition(width*.35,height*.70).setDisplaySize(310,310);
            if(!this.prefersReducedMotion&&this.scene.isActive())this.tweens.add({targets:this.neneSprite,scaleY:this.neneSprite.scaleY*1.03,scaleX:this.neneSprite.scaleX*.98,duration:1600,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
          });
          return;
        }
        if (hasFallen) {
          // Đã rơi dưới đất: Bé chạm tiếp thì tâng lên vui mắt
          soundService.playPop();
          this.tweens.add({
            targets: appleContainer,
            y: appleContainer.y - 40,
            scaleX: 0.88,
            scaleY: 1.2,
            duration: 180,
            yoyo: true,
            ease: 'Sine.easeOut',
            onComplete: () => {
              this.tweens.add({
                targets: appleContainer,
                scaleX: 1.18,
                scaleY: 0.85,
                duration: 120,
                yoyo: true,
                ease: 'Bounce.easeOut'
              });
            }
          });
          return;
        }

        hasFallen = true;
        soundService.playPop();
        this.tweens.killTweensOf(appleContainer);

        const dropX = origX + Phaser.Math.Between(-30, 30);
        const dropY = targetGroundY + Phaser.Math.Between(-8, 12);
        const fallDuration = Phaser.Math.Between(550, 700);

        this.tweens.add({
          targets: appleContainer,
          x: dropX,
          y: dropY,
          angle: appleData.baseAngle + Phaser.Math.Between(70, 160) * (origX > screenWidth / 2 ? 1 : -1),
          duration: fallDuration,
          ease: 'Quad.easeIn',
          onComplete: () => {
            soundService.playPop();
            // Nảy nhẹ khi chạm mặt đất (Squash & Stretch)
            this.tweens.add({
              targets: appleContainer,
              scaleX: 1.25,
              scaleY: 0.75,
              duration: 110,
              yoyo: true,
              ease: 'Sine.easeInOut',
              onComplete: () => {
                appleContainer.setScale(1.0);
              }
            });

            // Sau 12 giây tự động mọc lại quả táo mới trên cành
            this.time.delayedCall(12000, () => {
              this.tweens.add({
                targets: appleContainer,
                alpha: 0,
                duration: 400,
                onComplete: () => {
                  appleContainer.setPosition(origX, origY);
                  appleContainer.setAngle(appleData.baseAngle);
                  appleContainer.setScale(0);
                  appleContainer.setAlpha(1);
                  hasFallen = false;

                  this.tweens.add({
                    targets: appleContainer,
                    scale: 1.0,
                    duration: 450,
                    ease: 'Back.easeOut'
                  });
                }
              });
            });
          }
        });
      });
    });
  }

  /**
   * Xử lý điều hướng khi bấm BẮT ĐẦU
   */
  private handleStartGame() {
    this.scene.start('FamilyAuthScene');
  }

  /**
   * Hiển thị hộp thoại giấy da cổ tích diegetic
   */
  private showDiegeticDialog(title: string, message: string) {
    if (this.isDialogOpen) return;
    this.isDialogOpen = true;

    const { width, height } = this.scale;

    // Lớp phủ mờ toàn màn hình ngăn chặn mọi click xuyên thấu
    const overlay = this.add.rectangle(width / 2, height / 2, width * 2, height * 2, 0x000000, 0.45)
      .setDepth(98)
      .setInteractive();

    overlay.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      // Nuốt sự kiện không cho lọt xuống gameplay bên dưới
    });

    const dialogContainer = this.add.container(width / 2, height / 2).setDepth(100);

    // Khung gỗ
    const bgPlate = this.add.image(0, 0, 'wooden_sign')
      .setDisplaySize(780, 480);

    const dialogTitle = this.add.text(0, -110, title, {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '38px',
      fontStyle: '900',
      color: '#FFFDF8',
      stroke: '#5C3D2E',
      strokeThickness: 8,
      align: 'center',
      padding: { top: 16, bottom: 12, left: 16, right: 16 }
    }).setOrigin(0.5);

    const dialogMsg = this.add.text(0, 10, message, {
      fontFamily: 'Quicksand, Nunito, sans-serif',
      fontSize: '24px',
      fontStyle: '700',
      color: '#FFFDF8',
      stroke: '#5C3D2E',
      strokeThickness: 5,
      align: 'center',
      wordWrap: { width: 620 },
      padding: { top: 14, bottom: 14, left: 16, right: 16 }
    }).setOrigin(0.5);

    // Nút đóng
    const closeBtn = this.add.container(0, 150);
    const closePlate = this.add.image(0, 0, 'cta_play_plate')
      .setDisplaySize(200, 120);
    const closeLabel = this.add.text(0, 3, 'ĐÃ HIỂU', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '24px',
      fontStyle: '900',
      color: '#FFFDF8',
      stroke: '#5C3D2E',
      strokeThickness: 6,
      align: 'center',
      padding: { top: 12, bottom: 10, left: 14, right: 14 }
    }).setOrigin(0.5);

    closeBtn.add([closePlate, closeLabel]);
    closeBtn.setSize(200, 80);
    closeBtn.setInteractive({ useHandCursor: true });

    closeBtn.on('pointerover', () => {
      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: closeBtn,
          scale: 1.08,
          duration: 150,
          ease: 'Back.easeOut'
        });
      }
    });

    closeBtn.on('pointerout', () => {
      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: closeBtn,
          scale: 1.0,
          duration: 150,
          ease: 'Sine.easeOut'
        });
      }
    });

    closeBtn.on('pointerdown', () => {
      this.tweens.add({
        targets: closeBtn,
        scaleX: 1.1,
        scaleY: 0.9,
        duration: 80,
        ease: 'Sine.easeOut'
      });
    });

    // Chỉ đóng khi pointerup để tránh rò rỉ sự kiện xuống nút BẮT ĐẦU bên dưới
    closeBtn.on('pointerup', () => {
      soundService.playPop();

      if (!this.prefersReducedMotion) {
        this.tweens.add({
          targets: dialogContainer,
          scale: 0.8,
          alpha: 0,
          duration: 180,
          ease: 'Sine.easeIn',
          onComplete: () => {
            overlay.destroy();
            dialogContainer.destroy();
            this.time.delayedCall(300, () => {
              this.isDialogOpen = false;
            });
          }
        });
      } else {
        overlay.destroy();
        dialogContainer.destroy();
        this.time.delayedCall(300, () => {
          this.isDialogOpen = false;
        });
      }
    });

    dialogContainer.add([bgPlate, dialogTitle, dialogMsg, closeBtn]);

    if (!this.prefersReducedMotion) {
      dialogContainer.setScale(0.8);
      dialogContainer.setAlpha(0);
      this.tweens.add({
        targets: dialogContainer,
        scale: 1.0,
        alpha: 1,
        duration: 250,
        ease: 'Back.easeOut'
      });
    }
  }

  /**
   * Cập nhật căn chỉnh kích thước Responsive
   */
  private layoutKingdom(width: number, height: number) {
    const size = Math.min(width * LANDING_LAYOUT.kingdomWidthRatio, height * .68);
    this.kingdomLayer?.setPosition(width * LANDING_LAYOUT.kingdomX, height * LANDING_LAYOUT.kingdomFootY)
      .setDisplaySize(size, size * 843 / 1711);
  }

  private handleResize() {
    const { width, height } = this.scale;
    this.newtonEffect?.cancel();
    this.newtonApple?.setPosition(newtonTreeX(width),383*height/1080);
    this.authorDialogResize?.(width, height);
    if (this.skyLayer) this.skyLayer.setPosition(width / 2, height / 2).setDisplaySize(width, height);
    if (this.farHillsLayer) this.farHillsLayer.setPosition(width / 2, height).setDisplaySize(width, height * 0.58);
    if (this.groundLayer) this.groundLayer.setPosition(width / 2, height).setDisplaySize(width, height * 0.55);
    this.layoutKingdom(width, height);
    if (this.midTreesLayer) this.midTreesLayer.setPosition(width / 2, height * 0.45).setDisplaySize(width, height * 0.95);
    if (this.woodenSignContainer) this.woodenSignContainer.setPosition(width / 2, LANDING_LAYOUT.signY);
    if (this.ctaAuthorContainer) this.ctaAuthorContainer.setPosition(width - 110, 95);
    if (this.ctaParentContainer) this.ctaParentContainer.setPosition(width - 235, 95);
    if (this.audioToggleContainer) this.audioToggleContainer.setPosition(width - 360, 95);
    this.displayHelpButton?.setPosition(width - 420, 235);
    if (this.neneSprite) {
      this.cancelNeneBlink();
      this.neneSprite.setPosition(width * 0.35, height * 0.70);
    }
    if (this.ctaPlayContainer) this.ctaPlayContainer.setPosition(width * LANDING_LAYOUT.playX, height * LANDING_LAYOUT.playY);
  }
}
