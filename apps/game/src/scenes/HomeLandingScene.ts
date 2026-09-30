import Phaser from 'phaser';
import { soundService } from '../services/audio';
import { GameApiService } from '../services/api';
import { LANDING_ASSETS, queueMissingImages } from './loadingAssets';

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
export class HomeLandingScene extends Phaser.Scene {
  private apiService!: GameApiService;
  private prefersReducedMotion: boolean = false;
  
  // Game Objects
  private skyLayer!: Phaser.GameObjects.Image;
  private farHillsLayer!: Phaser.GameObjects.Image;
  private cloudsLayer!: Phaser.GameObjects.Image;
  private midTreesLayer!: Phaser.GameObjects.Image;
  private groundLayer!: Phaser.GameObjects.Image;
  private neneSprite!: Phaser.GameObjects.Sprite;
  private neneBlinkSprite!: Phaser.GameObjects.Image;
  private neneBlinkTimer?: Phaser.Time.TimerEvent;
  private neneBlinkRestore?: Phaser.Time.TimerEvent;
  private woodenSignContainer!: Phaser.GameObjects.Container;
  private ctaPlayContainer!: Phaser.GameObjects.Container;
  private ctaParentContainer!: Phaser.GameObjects.Container;
  private audioToggleContainer!: Phaser.GameObjects.Container;
  private audioStatusText!: Phaser.GameObjects.Text;
  private fallingLeaves: Phaser.GameObjects.Image[] = [];

  // State
  private isNeneWaving: boolean = false;
  private isMuted: boolean = false;
  private isDialogOpen: boolean = false;

  constructor() {
    super({ key: 'HomeLandingScene' });
  }

  init() {
    this.apiService = new GameApiService();
    this.isNeneWaving = false;
    if (typeof window !== 'undefined') {
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  }

  preload() {
    // 00C normally loaded these; direct entry only queues actual cache gaps.
    queueMissingImages(this, LANDING_ASSETS);
  }

  create() {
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

    // 5. Layer Cây Cổ Thụ Hai Bên (Mid Trees Framing)
    this.midTreesLayer = this.add.image(width / 2, height * 0.45, '00A_mid_trees')
      .setDisplaySize(width, height * 0.95)
      .setDepth(5);

    if (!this.prefersReducedMotion) {
      // Tán cây khẽ đu đưa trong gió nhẹ
      this.tweens.add({
        targets: this.midTreesLayer,
        scaleX: this.midTreesLayer.scaleX * 1.015,
        duration: 4000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // 6. Hiệu ứng Lá Rừng Chao Lượn Rơi Nhẹ (Falling Leaves)
    this.createFallingLeaves(width, height);

    // 7. Bảng Gỗ Tiêu Đề "Toán Cho Bé" (Diegetic Wooden Signboard)
    this.createWoodenSignboard(width);

    // 8. Chú Sóc Nene Mascot Thân Thiện
    this.createNeneMascot(width, height);

    // 9. Nút BẮT ĐẦU Lớn (CTA Play Button)
    this.createCtaPlayButton(width, height);

    // 10. Nút GIA ĐÌNH / PHỤ HUYNH
    this.createCtaParentButton(width);

    // 11. Nút Bật/Tắt Âm Thanh Trực Quan (Audio Fallback 20C)
    this.createAudioToggleButton(width);

    // 12. Tương tác Parallax nhẹ theo con trỏ chuột
    this.setupPointerParallax();

    // 13. Lắng nghe thay đổi kích thước màn hình Responsive
    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.neneBlinkTimer?.remove();
      this.cancelNeneBlink();
      this.scale.off('resize', this.handleResize, this);
    });
  }

  /**
   * Tạo bảng gỗ tiêu đề treo đu đưa nhẹ
   */
  private createWoodenSignboard(screenWidth: number) {
    this.woodenSignContainer = this.add.container(screenWidth / 2, 210).setDepth(10);

    const signPlate = this.add.image(0, 0, 'wooden_sign')
      .setDisplaySize(720, 400);

    const titleText = this.add.text(0, -10, 'Toán Cho Bé', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '60px',
      fontStyle: '900',
      color: '#FFFDF8',
      stroke: '#5C3D2E',
      strokeThickness: 10,
      align: 'center',
      padding: { top: 20, bottom: 16, left: 20, right: 20 }
    }).setOrigin(0.5);

    const subtitleText = this.add.text(0, 58, 'Vương Quốc Toán Tiểu Học', {
      fontFamily: 'Quicksand, Nunito, sans-serif',
      fontSize: '26px',
      fontStyle: '700',
      color: '#FFE49E',
      stroke: '#5C3D2E',
      strokeThickness: 6,
      align: 'center',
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

    // Hitbox rộng rãi chuẩn >= 64x88px
    this.neneSprite.input?.hitArea.setTo(100, 100, 824, 824);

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

    // Tương tác khi bé rê chuột hoặc chạm vào Nene
    this.neneSprite.on('pointerover', () => {
      this.triggerNeneGreeting();
    });

    this.neneSprite.on('pointerdown', () => {
      this.triggerNeneGreeting();
      soundService.playPop();
    });
  }

  private playNeneBlink(): void {
    if (this.prefersReducedMotion || this.isNeneWaving) return;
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
    if (this.isNeneWaving) return;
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

    soundService.speakPrompt('Chào mừng bạn nhỏ đến với Vương Quốc Toán Cho bé !');

    // Tự động trở về trạng thái idle sau 2 giây
    this.time.delayedCall(2000, () => {
      this.neneSprite.setTexture('nene_idle');
      this.isNeneWaving = false;
    });
  }

  /**
   * Nút BẮT ĐẦU lớn nổi bật (CTA Play Button)
   */
  private createCtaPlayButton(screenWidth: number, screenHeight: number) {
    const btnX = screenWidth * 0.58;
    const btnY = screenHeight * 0.68;

    this.ctaPlayContainer = this.add.container(btnX, btnY).setDepth(15);

    const plate = this.add.image(0, 0, 'cta_play_plate')
      .setDisplaySize(380, 255);

    const label = this.add.text(0, 4, 'BẮT ĐẦU', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '44px',
      fontStyle: '900',
      color: '#FFFDF8',
      stroke: '#5C3D2E',
      strokeThickness: 8,
      align: 'center',
      padding: { top: 20, bottom: 16, left: 20, right: 20 }
    }).setOrigin(0.5);

    this.ctaPlayContainer.add([plate, label]);
    this.ctaPlayContainer.setSize(380, 160);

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
    this.ctaParentContainer = this.add.container(screenWidth - 110, 95).setDepth(20);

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
      soundService.playPop();
      this.showDiegeticDialog('Góc Gia Đình', 'Cổng cài đặt và sổ theo dõi tiến độ của bé dành cho Bố Mẹ.');
    });
  }

  /**
   * Nút Bật/Tắt Âm Thanh Trực Quan (Audio Fallback 20C)
   */
  private createAudioToggleButton(screenWidth: number) {
    this.audioToggleContainer = this.add.container(screenWidth - 230, 95).setDepth(20);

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
   * Thiết lập Parallax mềm mại theo con trỏ chuột
   */
  private setupPointerParallax() {
    if (this.prefersReducedMotion) return;

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const offsetX = (pointer.x - this.scale.width / 2) * 0.015;
      const offsetY = (pointer.y - this.scale.height / 2) * 0.01;

      this.farHillsLayer.x = this.scale.width / 2 + offsetX * 0.4;
      this.cloudsLayer.x = this.scale.width / 2 + offsetX * 0.8;
      this.midTreesLayer.x = this.scale.width / 2 + offsetX * 1.2;
    });
  }

  /**
   * Xử lý điều hướng khi bấm BẮT ĐẦU
   */
  private handleStartGame() {
    const profile = this.apiService.getProfile();
    
    // Theo quy trình: Màn 00A là mốc đầu tiên được triển khai.
    // Các màn tiếp theo (00C loading, 00B auth, 01 character select, 02 world map) 
    // sẽ được kích hoạt tuần tự sau khi màn 00A được Founder nghiệm thu.
    this.showDiegeticDialog(
      'Xin Chào Bạn Nhỏ!',
      `Bé đã sẵn sàng bắt đầu hành trình toán học kỳ diệu cùng bạn Nene!\n(Hồ sơ hiện tại: ${profile.nickname || 'Bé Thỏ Ngoan'})\n\n[Màn 00A Landing hoàn chỉnh — Sẵn sàng cho Founder Manual QA]`
    );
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
  private handleResize() {
    const { width, height } = this.scale;
    if (this.skyLayer) this.skyLayer.setPosition(width / 2, height / 2).setDisplaySize(width, height);
    if (this.farHillsLayer) this.farHillsLayer.setPosition(width / 2, height).setDisplaySize(width, height * 0.58);
    if (this.groundLayer) this.groundLayer.setPosition(width / 2, height).setDisplaySize(width, height * 0.55);
    if (this.midTreesLayer) this.midTreesLayer.setPosition(width / 2, height * 0.45).setDisplaySize(width, height * 0.95);
    if (this.woodenSignContainer) this.woodenSignContainer.setPosition(width / 2, 210);
    if (this.ctaParentContainer) this.ctaParentContainer.setPosition(width - 110, 95);
    if (this.audioToggleContainer) this.audioToggleContainer.setPosition(width - 230, 95);
    if (this.neneSprite) {
      this.cancelNeneBlink();
      this.neneSprite.setPosition(width * 0.35, height * 0.70);
    }
    if (this.ctaPlayContainer) this.ctaPlayContainer.setPosition(width * 0.58, height * 0.68);
  }
}
