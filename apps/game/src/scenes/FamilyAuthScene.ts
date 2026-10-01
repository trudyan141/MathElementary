import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import { beginGoogleSignIn, getFamilyProfile, getFamilySession } from '../services/auth';
import { soundService } from '../services/audio';
import { gameApi } from '../services/api';

/**
 * Màn 00B — Đăng Nhập Google Gia Đình (Family Auth Scene)
 * 
 * Bám sát đặc tả:
 * - docs/ui-mockups/00B_google_auth.png (Khung gỗ giấy da, Sóc Nene cầm chìa khóa vàng, nút Google 1-chạm)
 * - docs/phases/phase-01-mvp-client/02-asset-generation.md §8 (00B)
 * - docs/phases/phase-01-mvp-client/03-client-ui-animation.md
 * - Giữ vững Canvas 2D Phaser 4.2.1, Game scale 1920x1080 FIT, không co giật game size
 * - Hỗ trợ đăng nhập Google qua Better Auth hoặc chơi thử ngoại tuyến (Offline-first)
 */
export class FamilyAuthScene extends Phaser.Scene {
  private abortController?: AbortController;
  private isBusy: boolean = false;
  private statusMessage: string = '';
  private prefersReducedMotion: boolean = false;

  // Containers & Game Objects
  private backdropDim!: Phaser.GameObjects.Rectangle;
  private modalContainer!: Phaser.GameObjects.Container;
  private googleButtonContainer!: Phaser.GameObjects.Container;
  private statusText!: Phaser.GameObjects.Text;
  private neneKeySprite!: Phaser.GameObjects.Image;
  private neneSprite!: Phaser.GameObjects.Image;

  // Error Modal Objects
  private errorModalContainer?: Phaser.GameObjects.Container;
  private errorBackdrop?: Phaser.GameObjects.Rectangle;
  private pendingError?: { code: string; description?: string };

  // Modal dimensions
  private readonly modalWidth: number = 1020;
  private readonly modalHeight: number = 640;
  private canDismiss: boolean = false;

  constructor() {
    super({ key: 'FamilyAuthScene' });
  }

  init(data?: { errorCode?: string; errorDesc?: string; isAuthCallback?: boolean }): void {
    this.isBusy = false;
    this.canDismiss = false;
    this.statusMessage = '';
    this.abortController = new AbortController();
    this.errorModalContainer = undefined;
    this.errorBackdrop = undefined;
    this.pendingError = undefined;

    if (typeof window !== 'undefined') {
      this.prefersReducedMotion = prefersReducedMotion();
      const params = new URLSearchParams(window.location.search);
      const isAuthCallback = data?.isAuthCallback ?? (params.get('auth') === 'callback');
      const errorCode = data?.errorCode ?? params.get('error');
      const errorDesc = data?.errorDesc ?? params.get('error_description');
      if (errorCode) {
        this.pendingError = {
          code: errorCode,
          description: errorDesc || undefined,
        };
      }
      // Xóa query param trên URL ngay lập tức để F5 hoặc Back không bị kích hoạt lại callback
      if (isAuthCallback || errorCode || params.has('auth') || params.has('error')) {
        try {
          const cleanUrl = window.location.pathname;
          window.history.replaceState({}, document.title, cleanUrl);
        } catch {
          // ignore
        }
      }
    }
  }

  preload(): void {
    // 1. Tải các asset chuẩn của màn 00B
    if (!this.textures.exists('parchment_modal')) {
      this.load.image('parchment_modal', 'assets/shared/props/ui/parchment-modal-v1.png');
    }
    if (!this.textures.exists('alert_dialog_board')) {
      this.load.image('alert_dialog_board', 'assets/shared/props/ui/alert-dialog-board.png');
    }
    if (!this.textures.exists('nene_alert_helper')) {
      this.load.image('nene_alert_helper', 'assets/shared/characters/nene/nene-alert-helper.png');
    }
    if (!this.textures.exists('nene_key')) {
      this.load.image('nene_key', 'assets/shared/props/auth/nene-key-v1.png');
    }
    if (!this.textures.exists('close_button')) {
      this.load.image('close_button', 'assets/shared/props/ui/close-button.png');
    }
    if (!this.textures.exists('auth_forest')) {
      this.load.image('auth_forest', 'assets/shared/backgrounds/forest-clearing/loading-clearing-v1.png');
    }
    if (!this.textures.exists('nene_idle')) {
      this.load.image('nene_idle', 'assets/shared/characters/nene/nene-idle.png');
    }
    if (!this.textures.exists('cta_play_plate')) {
      this.load.image('cta_play_plate', 'assets/shared/props/ui/cta-play-plate.png');
    }
    if (!this.textures.exists('cta_google_plate')) {
      this.load.image('cta_google_plate', 'assets/shared/props/ui/cta-google-plate.png');
    }
    if (!this.textures.exists('google_brand')) {
      this.load.svg('google_brand', 'brand/google-g.svg', { width: 44, height: 44 });
    }
  }

  create(): void {
    const { width, height } = this.scale;
    this.canDismiss = false;

    // 1. Nền rừng cổ tích mờ ảo phía sau
    this.add.image(width / 2, height / 2, 'auth_forest')
      .setDisplaySize(width, height)
      .setDepth(1);

    // 2. Lớp màn tối phủ nhẹ (Backdrop Dim)
    this.backdropDim = this.add.rectangle(width / 2, height / 2, width, height, 0x392419, 0.6)
      .setDepth(2)
      .setInteractive();

    // Chạm ra ngoài backdrop để đóng modal quay về Home (kèm debounce 400ms tránh ăn nhầm click từ màn trước)
    this.backdropDim.on('pointerup', () => {
      if (!this.isBusy && this.canDismiss && !this.errorModalContainer) {
        this.closeModal();
      }
    });

    // Sau khi hiệu ứng mở modal hoàn tất mới kích hoạt cờ cho phép đóng
    this.time.delayedCall(400, () => {
      this.canDismiss = true;
    });

    // 3. Khung bảng gỗ giấy da ở trung tâm
    this.createModalPanel(width / 2, height / 2);

    // 4. Phím tắt ESC / Enter
    this.input.keyboard?.on('keydown-ESC', () => {
      if (this.errorModalContainer) {
        this.closeErrorModal();
        return;
      }
      if (this.canDismiss) this.closeModal();
    });
    this.input.keyboard?.on('keydown-ENTER', () => {
      if (this.errorModalContainer) {
        this.closeErrorModal();
        void this.handleGoogleSignIn();
        return;
      }
      void this.handleGoogleSignIn();
    });

    // 5. Nếu có lỗi từ URL callback -> Mở Modal Thông Báo Lỗi Chibi ngay
    if (this.pendingError) {
      const err = this.pendingError;
      this.pendingError = undefined;
      this.time.delayedCall(150, () => {
        if (this.sys.isActive()) {
          this.showErrorModal(err.code, err.description);
        }
      });
    } else {
      // 5. Giọng đọc tiếng Việt hướng dẫn sau 1.5 giây
      this.time.delayedCall(1500, () => {
        if (!this.isBusy && this.scene.isActive() && !this.errorModalContainer) {
          soundService.speakPrompt('Cha mẹ chạm nút Google để lưu hành trình của con nhé.');
        }
      });

      // 6. Kiểm tra khôi phục phiên đăng nhập có sẵn
      void this.checkExistingSession();
    }

    // 7. Cleanup khi shutdown
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.abortController?.abort();
      soundService.stopVoice();
      this.closeErrorModal();
    });
  }

  /**
   * Tạo khung bảng gỗ giấy da ở trung tâm
   */
  private createModalPanel(centerX: number, centerY: number): void {
    this.modalContainer = this.add.container(centerX, centerY).setDepth(10);

    // Ảnh khung gỗ lót giấy da - Đặt interactive để nuốt click, không cho click trên bảng lọt xuống backdrop
    const modalFrame = this.add.image(0, 0, 'parchment_modal')
      .setDisplaySize(this.modalWidth, this.modalHeight)
      .setInteractive();

    // Nút Đóng (X) tròn bằng gỗ ở góc trên bên phải bọc trong Container để scale chuẩn xác
    const closeBtnContainer = this.add.container(this.modalWidth / 2 - 44, -this.modalHeight / 2 + 44);
    const closeImg = this.add.image(0, 0, 'close_button')
      .setDisplaySize(68, 68);
    closeBtnContainer.add(closeImg);
    closeBtnContainer.setSize(68, 68).setInteractive({ useHandCursor: true });

    closeBtnContainer.on('pointerover', () => {
      if (!this.prefersReducedMotion) closeBtnContainer.setScale(1.12);
    });
    closeBtnContainer.on('pointerout', () => closeBtnContainer.setScale(1.0));
    closeBtnContainer.on('pointerup', () => {
      soundService.playPop();
      this.closeModal();
    });

    // Tiêu đề & Lời nhắn
    const titleText = this.add.text(0, -190, 'Đăng Nhập Gia Đình', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '42px',
      fontStyle: '900',
      color: '#5C3D2E',
      align: 'center',
      padding: { top: 10, bottom: 10, left: 16, right: 16 }
    }).setOrigin(0.5);

    const subtitleText = this.add.text(0, -125, 'Để lưu giữ hành trình và thành tích toán học của con nhé!', {
      fontFamily: 'Quicksand, Nunito, sans-serif',
      fontSize: '21px',
      fontStyle: '700',
      color: '#7C5238',
      align: 'center',
      padding: { top: 6, bottom: 6, left: 16, right: 16 }
    }).setOrigin(0.5);

    // Nút Đăng nhập Google 1-chạm (Google Sign-In Button)
    this.createGoogleButton(0, -25);

    // Nhãn trạng thái
    this.statusText = this.add.text(0, 60, 'Tiến độ học tập sẽ được lưu trữ an toàn trên đám mây.', {
      fontFamily: 'Quicksand, Nunito, sans-serif',
      fontSize: '18px',
      fontStyle: '600',
      color: '#8C6246',
      align: 'center',
      padding: { top: 6, bottom: 6, left: 12, right: 12 }
    }).setOrigin(0.5);

    // Sóc Nene đứng ở góc dưới bên trái
    const neneX = -this.modalWidth * 0.36;
    const neneY = 175;
    this.neneSprite = this.add.image(neneX, neneY, 'nene_idle')
      .setDisplaySize(230, 230);

    // Chìa khóa vàng phép thuật gắn CHÍNH XÁC vào bàn tay Nene (paw position)
    // Tay Nene ở offset (+34px, +38px) so với tâm Nene. Vòng tròn chìa khóa nằm gọn trong tay bé Nene.
    const keyContainer = this.add.container(neneX + 28, neneY + 60);
    this.neneKeySprite = this.add.image(0, 0, 'nene_key')
      .setDisplaySize(84, 84)
      .setOrigin(0.26, 0.74) // Pivot ngay tại vòng khuyên tay cầm chìa khóa
      .setAngle(12);
    keyContainer.add(this.neneKeySprite);

    if (!this.prefersReducedMotion) {
      // Chìa khóa đung đưa nhẹ nhàng quanh bàn tay Nene
      this.tweens.add({
        targets: keyContainer,
        angle: { from: -4, to: 8 },
        scale: { from: 1.0, to: 1.06 },
        duration: 1200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // Nút "BÉ CHƠI THỬ (NGOẠI TUYẾN)" cho phép bỏ qua đăng nhập
    const offlineBtn = this.add.container(this.modalWidth * 0.18, 190);
    const offlinePlate = this.add.image(0, 0, 'cta_play_plate')
      .setDisplaySize(280, 130);
    const offlineText = this.add.text(0, -4, 'Bé Chơi Thử\n(Ngoại Tuyến)', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '20px',
      fontStyle: '800',
      color: '#5C3D2E',
      align: 'center',
      padding: { top: 6, bottom: 6, left: 10, right: 10 }
    }).setOrigin(0.5);

    offlineBtn.add([offlinePlate, offlineText]);
    offlineBtn.setSize(220, 75).setInteractive({ useHandCursor: true });

    offlineBtn.on('pointerover', () => {
      if (!this.prefersReducedMotion) offlineBtn.setScale(1.05);
    });
    offlineBtn.on('pointerout', () => offlineBtn.setScale(1.0));
    offlineBtn.on('pointerup', () => {
      soundService.playPop();
      this.continueOffline();
    });

    this.modalContainer.add([
      modalFrame,
      closeBtnContainer,
      titleText,
      subtitleText,
      this.googleButtonContainer,
      this.statusText,
      this.neneSprite,
      keyContainer,
      offlineBtn
    ]);

    // Hiệu ứng Pop-in nảy nhẹ khi mở modal
    if (!this.prefersReducedMotion) {
      this.modalContainer.setScale(0.85);
      this.modalContainer.setAlpha(0);
      this.tweens.add({
        targets: this.modalContainer,
        scaleX: 1.0,
        scaleY: 1.0,
        alpha: 1.0,
        duration: 280,
        ease: 'Back.easeOut'
      });
    }
  }

  /**
   * Tạo nút Google Sign-In 1-chạm
   */
  private createGoogleButton(x: number, y: number): void {
    this.googleButtonContainer = this.add.container(x, y);

    const btnWidth = 490;
    const btnHeight = 88;

    // Tấm plate game 3D diegetic Chibi Storybook viền nâu sô-cô-la #5C3D2E chuẩn nút game
    const plate = this.add.image(0, 0, 'cta_google_plate')
      .setDisplaySize(btnWidth, btnHeight);

    // Biểu tượng Google G mark
    const gMark = this.add.image(-btnWidth / 2 + 58, -2, 'google_brand')
      .setDisplaySize(44, 44);

    // Chữ Đăng nhập game typography nổi bật có viền trắng sáng
    const gText = this.add.text(28, -2, 'Tiếp Tục Với Google', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '26px',
      fontStyle: '900',
      color: '#4A2E1F',
      stroke: '#FFFFFF',
      strokeThickness: 3,
      align: 'center',
      padding: { top: 6, bottom: 6, left: 10, right: 10 }
    }).setOrigin(0.5);

    this.googleButtonContainer.add([plate, gMark, gText]);
    this.googleButtonContainer.setSize(btnWidth, btnHeight).setInteractive({ useHandCursor: true });

    // Hiệu ứng Hover & Squash & Stretch
    this.googleButtonContainer.on('pointerover', () => {
      if (!this.isBusy && !this.prefersReducedMotion) {
        this.tweens.add({
          targets: this.googleButtonContainer,
          scaleX: 1.03,
          scaleY: 1.03,
          duration: 150,
          ease: 'Sine.easeOut'
        });
      }
    });

    this.googleButtonContainer.on('pointerout', () => {
      this.googleButtonContainer.setScale(1.0);
    });

    this.googleButtonContainer.on('pointerdown', () => {
      if (!this.isBusy && !this.prefersReducedMotion) {
        this.tweens.add({
          targets: this.googleButtonContainer,
          scaleX: 1.05,
          scaleY: 0.94,
          duration: 90,
          ease: 'Sine.easeOut'
        });
      }
    });

    this.googleButtonContainer.on('pointerup', () => {
      this.googleButtonContainer.setScale(1.0);
      soundService.playPop();
      void this.handleGoogleSignIn();
    });
  }

  /**
   * Gọi Next.js Route Handlers qua Better Auth để mở đăng nhập Google
   */
  private async handleGoogleSignIn(): Promise<void> {
    if (this.isBusy) return;

    this.setBusy(true);
    this.showStatus('Đang kết nối cổng Google an toàn...');

    try {
      await beginGoogleSignIn(this.abortController?.signal);
    } catch (error) {
      if (!this.abortController?.signal.aborted) {
        this.setBusy(false);
        const msg = error instanceof Error ? error.message : 'Chưa kết nối được. Cha mẹ thử lại nhé.';
        this.showStatus(msg);
        this.showErrorModal('signin_failed', msg);
      }
    }
  }

  /**
   * Kiểm tra phiên đăng nhập đã tồn tại
   */
  private async checkExistingSession(): Promise<void> {
    this.setBusy(true);
    this.showStatus('Đang kiểm tra tài khoản gia đình...');

    try {
      const session = await getFamilySession(this.abortController?.signal);
      if (!session) {
        this.showStatus('Tiến độ học tập sẽ được lưu trữ an toàn trên đám mây.');
        return;
      }

      await gameApi.loadFamilyRoster(session.user.id,this.abortController?.signal);
      const profile = null;
      if (this.abortController?.signal.aborted) return;

      this.registry.set('familySession', session);
      this.registry.set('familyProfile', profile);
      if(profile)gameApi.adoptProfile(profile);

      this.showStatus('Đã nhận diện gia đình! Đang mở thế giới toán...');
      this.time.delayedCall(600, () => {
        // Nếu đã có hồ sơ bé -> Vào WorldMap, nếu chưa -> Vào Màn 01 Chọn nhân vật
        const nextScene = 'CharacterSelectScene';
        if (this.scene.manager.keys[nextScene]) {
          this.scene.start(nextScene);
        } else {
          this.showStatus('Đã kết nối thành công! Đang chuẩn bị hành trình tiếp theo...');
        }
      });
    } catch {
      // Ngoại tuyến hoặc chưa đăng nhập: Trở về trạng thái sẵn sàng
      this.showStatus('Tiến độ học tập sẽ được lưu trữ an toàn trên đám mây.');
    } finally {
      if (!this.abortController?.signal.aborted) {
        this.setBusy(false);
      }
    }
  }

  /**
   * Tiếp tục chơi thử nghiệm ngoại tuyến (Offline)
   */
  private continueOffline(): void {
    this.abortController?.abort();gameApi.enterGuest();
    // Chuyển sang Màn 01 Chọn nhân vật cho bé
    const nextScene = 'CharacterSelectScene';
    if (this.scene.manager.keys[nextScene]) {
      this.scene.start(nextScene);
    } else {
      // Nếu chưa có 01, quay lại 00A và thông báo
      this.closeModal();
    }
  }

  /**
   * Đóng modal quay về Cổng vào game (00A)
   */
  private closeModal(): void {
    this.abortController?.abort();
    if (!this.prefersReducedMotion && this.modalContainer) {
      this.tweens.add({
        targets: this.modalContainer,
        scaleX: 0.85,
        scaleY: 0.85,
        alpha: 0,
        duration: 180,
        ease: 'Sine.easeIn',
        onComplete: () => {
          this.scene.start('HomeLandingScene');
        }
      });
    } else {
      this.scene.start('HomeLandingScene');
    }
  }

  private setBusy(busy: boolean): void {
    this.isBusy = busy;
    if (this.googleButtonContainer) {
      this.googleButtonContainer.setAlpha(busy ? 0.6 : 1.0);
    }
  }

  private showStatus(msg: string): void {
    this.statusMessage = msg;
    if (this.statusText) {
      this.statusText.setText(msg);
    }
  }

  /**
   * Hiển thị Modal Thông Báo Lỗi chuẩn Chibi Storybook viền nâu sô-cô-la #5C3D2E
   */
  private showErrorModal(code: string, description?: string): void {
    if (this.errorModalContainer) {
      this.closeErrorModal();
    }

    const { width, height } = this.scale;

    // 1. Lớp phủ mờ backdrop dim riêng cho error modal (depth 40)
    this.errorBackdrop = this.add.rectangle(width / 2, height / 2, width, height, 0x24160E, 0.72)
      .setDepth(40)
      .setInteractive();

    this.errorBackdrop.on('pointerup', () => {
      this.closeErrorModal();
    });

    // 2. Container chính chứa khung thông báo (depth 50)
    this.errorModalContainer = this.add.container(width / 2, height / 2).setDepth(50);

    const dialogW = 780;
    const dialogH = 540;

    // Khung bảng gỗ giấy da Chibi Storybook mới tạo (alert_dialog_board)
    const dialogBoard = this.add.image(0, 0, 'alert_dialog_board')
      .setDisplaySize(dialogW, dialogH)
      .setInteractive(); // Chặn click lọt xuống backdrop

    // Nút đóng tròn gỗ ở góc trên bên phải
    const closeBtn = this.add.container(dialogW / 2 - 50, -dialogH / 2 + 50);
    const closeImg = this.add.image(0, 0, 'close_button').setDisplaySize(64, 64);
    closeBtn.add(closeImg);
    closeBtn.setSize(64, 64).setInteractive({ useHandCursor: true });

    closeBtn.on('pointerover', () => {
      if (!this.prefersReducedMotion) closeBtn.setScale(1.12);
    });
    closeBtn.on('pointerout', () => closeBtn.setScale(1.0));
    closeBtn.on('pointerup', () => {
      soundService.playPop();
      this.closeErrorModal();
    });

    // Chú Sóc Nene mascot Chibi hướng dẫn ở bên trái
    const neneHelper = this.add.image(-dialogW * 0.3, 20, 'nene_alert_helper')
      .setDisplaySize(210, 235);

    if (!this.prefersReducedMotion) {
      this.tweens.add({
        targets: neneHelper,
        y: '+=6',
        duration: 1400,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // Tiêu đề thông báo
    const title = this.add.text(dialogW * 0.13, -155, 'Thông Báo Kết Nối', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '32px',
      fontStyle: '900',
      color: '#5C3D2E',
      align: 'center',
      padding: { top: 6, bottom: 6, left: 10, right: 10 }
    }).setOrigin(0.5);

    // Xử lý thông điệp tiếng Việt thân thiện theo mã lỗi
    let message = 'Chưa thể kết nối với tài khoản Google. Cha mẹ vui lòng kiểm tra kết nối mạng và thử lại nhé!';
    let voicePrompt = 'Chưa kết nối được với Google, cha mẹ kiểm tra lại nhé.';

    if (code === 'state_mismatch') {
      message = 'Phiên kết nối Google bị gián đoạn hoặc hết hạn.\n\nCha mẹ vui lòng chạm "Thử Lại" để kết nối lại nhé!';
      voicePrompt = 'Phiên kết nối bị gián đoạn, cha mẹ vui lòng thử lại nhé.';
    } else if (code === 'access_denied') {
      message = 'Quá trình đăng nhập Google đã được dừng lại.\n\nCha mẹ có thể thử lại bất cứ lúc nào để lưu hành trình học tập của con!';
      voicePrompt = 'Đăng nhập Google đã dừng lại, cha mẹ có thể thử lại nhé.';
    } else if (description) {
      message = `${description}\n\nCha mẹ vui lòng thử lại nhé!`;
    }

    const messageText = this.add.text(dialogW * 0.13, -40, message, {
      fontFamily: 'Quicksand, Nunito, sans-serif',
      fontSize: '20px',
      fontStyle: '700',
      color: '#6E452B',
      align: 'center',
      wordWrap: { width: 390 },
      lineSpacing: 8,
      padding: { top: 6, bottom: 6, left: 8, right: 8 }
    }).setOrigin(0.5);

    // Nút "THỬ LẠI" (Chibi Wood Plate)
    const retryBtn = this.add.container(dialogW * 0.13, 85);
    const retryPlate = this.add.image(0, 0, 'cta_play_plate').setDisplaySize(240, 96);
    const retryText = this.add.text(0, -2, 'THỬ LẠI', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '24px',
      fontStyle: '900',
      color: '#5C3D2E',
      align: 'center',
      padding: { top: 6, bottom: 6, left: 10, right: 10 }
    }).setOrigin(0.5);

    retryBtn.add([retryPlate, retryText]);
    retryBtn.setSize(220, 80).setInteractive({ useHandCursor: true });

    retryBtn.on('pointerover', () => {
      if (!this.prefersReducedMotion) retryBtn.setScale(1.06);
    });
    retryBtn.on('pointerout', () => retryBtn.setScale(1.0));
    retryBtn.on('pointerdown', () => {
      if (!this.prefersReducedMotion) retryBtn.setScale(1.08, 0.92);
    });
    retryBtn.on('pointerup', () => {
      retryBtn.setScale(1.0);
      soundService.playPop();
      this.closeErrorModal();
      void this.handleGoogleSignIn();
    });

    // Nút chơi thử ngoại tuyến không cần tài khoản
    const offlineLink = this.add.text(dialogW * 0.13, 168, 'Bé Chơi Thử Không Cần Tài Khoản ➔', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '18px',
      fontStyle: '800',
      color: '#8C5226',
      align: 'center',
      padding: { top: 6, bottom: 6, left: 10, right: 10 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    offlineLink.on('pointerover', () => {
      offlineLink.setColor('#5C3D2E');
      if (!this.prefersReducedMotion) offlineLink.setScale(1.05);
    });
    offlineLink.on('pointerout', () => {
      offlineLink.setColor('#8C5226');
      offlineLink.setScale(1.0);
    });
    offlineLink.on('pointerup', () => {
      soundService.playPop();
      this.closeErrorModal();
      this.continueOffline();
    });

    this.errorModalContainer.add([
      dialogBoard,
      closeBtn,
      neneHelper,
      title,
      messageText,
      retryBtn,
      offlineLink
    ]);

    // Âm thanh thông báo và giọng đọc tiếng Việt
    soundService.playPop();
    soundService.speakPrompt(voicePrompt);

    // Hiệu ứng Pop-in nảy nhẹ
    if (!this.prefersReducedMotion) {
      this.errorModalContainer.setScale(0.85);
      this.errorModalContainer.setAlpha(0);
      this.tweens.add({
        targets: this.errorModalContainer,
        scaleX: 1.0,
        scaleY: 1.0,
        alpha: 1.0,
        duration: 260,
        ease: 'Back.easeOut'
      });
    }
  }

  /**
   * Đóng Modal Thông Báo Lỗi
   */
  private closeErrorModal(): void {
    if (!this.errorModalContainer) return;
    const container = this.errorModalContainer;
    const backdrop = this.errorBackdrop;
    this.errorModalContainer = undefined;
    this.errorBackdrop = undefined;

    if (!this.prefersReducedMotion && container) {
      this.tweens.add({
        targets: container,
        scaleX: 0.85,
        scaleY: 0.85,
        alpha: 0,
        duration: 160,
        ease: 'Sine.easeIn',
        onComplete: () => {
          container.destroy();
          backdrop?.destroy();
        }
      });
    } else {
      container.destroy();
      backdrop?.destroy();
    }
  }
}
