/**
 * Math for Kids — WorldMapScene (Màn 02: Bản Đồ Thế Giới & Đường Đi Màn Chơi)
 * 
 * Căn cứ:
 * - docs/phases/phase-01-mvp-client/02-asset-generation.md
 * - docs/phases/phase-01-mvp-client/03-client-ui-animation.md
 * - docs/phases/phase-01-mvp-client/screen-inventory.md
 * - docs/ui-mockups/02_world_map.png
 * - Chỉ đạo tinh chỉnh của Founder:
 *   + Ổ khóa: Ban đầu to lên 1.2 lần (84x94), khi hover chỉ rung lắc nhẹ (cấm tween scale to đùng)
 *   + Hòn đảo Sông Phép Trừ & Núi Đo Lường: Đã bo tròn mượt mà, chấm dứt hoàn toàn lỗi bị cắt clip phẳng mép
 *   + Typography: Sử dụng font 'Baloo 2', 'Fredoka' tròn trĩnh, uốn lượn, siêu dễ thương chuẩn Chibi Storybook
 *   + Rãnh Star & Sồi: Icon tách nền 100% trong suốt, cả icon và số lượng nằm CHÍNH GIỮA theo cả 2 trục
 *   + Mây: Nằm BÊN TRÊN đảo nhưng BÊN DƯỚI ổ khóa, khi thu lại thì ổ khóa nằm ở CHÍNH GIỮA điểm thu
 */

import Phaser from 'phaser';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';

interface RegionData {
  id: string;
  nameVi: string;
  textureKey: string;
  relX: number;
  relY: number;
  width: number;
  height: number;
  isActive: boolean;
  hintLockedVi?: string;
}

interface LevelStepData {
  levelId: string;
  order: number;
  nameVi: string;
  x: number;
  y: number;
  isBoss: boolean;
}

export class WorldMapScene extends Phaser.Scene {
  // State
  private currentView: 'world-overview' | 'region-level-path' = 'world-overview';
  private chosenAvatarKey: string = 'chibi_bo_superman';
  private childNickname: string = 'Bé Yêu';
  private totalStars: number = 0;
  private totalAcorns: number = 0;
  private currentLevelId: string = 'nf_001';
  private completedLevels: string[] = [];

  // Containers
  private overviewContainer!: Phaser.GameObjects.Container;
  private pathContainer!: Phaser.GameObjects.Container;
  private hudContainer!: Phaser.GameObjects.Container;

  // View A Components
  private overviewBg!: Phaser.GameObjects.Image;
  private realmTitle!: Phaser.GameObjects.Text;
  private realmSubtitle!: Phaser.GameObjects.Text;
  private forestIslandGroup!: Phaser.GameObjects.Container;
  private overviewHero!: Phaser.GameObjects.Image;
  private overviewNene!: Phaser.GameObjects.Image;
  private regionGroups: Phaser.GameObjects.Container[] = [];

  // View B Components
  private pathBg!: Phaser.GameObjects.Image;
  private pathHero!: Phaser.GameObjects.Image;
  private pathNene!: Phaser.GameObjects.Image;
  private pathScrollX: number = 0;
  private minScrollX: number = 0;
  private maxScrollX: number = 0;
  private isDraggingPath: boolean = false;
  private dragStartX: number = 0;
  private pathStartX: number = 0;

  // Top HUD Components
  private topBarContainer!: Phaser.GameObjects.Container;
  private starText!: Phaser.GameObjects.Text;
  private acornText!: Phaser.GameObjects.Text;
  private backButtonContainer!: Phaser.GameObjects.Container;
  private avatarMaskShape?: Phaser.GameObjects.Graphics;

  // Danh sách Text cần cập nhật khi Font nạp xong
  private gameTexts: Phaser.GameObjects.Text[] = [];

  // 10 Trạm chơi Rừng Số Học
  private readonly forestLevels: LevelStepData[] = [
    { levelId: 'nf_001', order: 1, nameVi: 'Đếm Táo Ngọt', x: 260, y: 780, isBoss: false },
    { levelId: 'nf_002', order: 2, nameVi: 'Thu Hoạch Sồi', x: 500, y: 700, isBoss: false },
    { levelId: 'nf_003', order: 3, nameVi: 'Vườn Hình Phẳng', x: 760, y: 790, isBoss: false },
    { levelId: 'nf_004', order: 4, nameVi: 'Bên Nào Nhiều?', x: 1020, y: 680, isBoss: false },
    { levelId: 'nf_005', order: 5, nameVi: 'Gộp Quả Vào Giỏ', x: 1280, y: 590, isBoss: false },
    { levelId: 'nf_006', order: 6, nameVi: 'Chia Cà Rốt', x: 1540, y: 670, isBoss: false },
    { levelId: 'nf_007', order: 7, nameVi: 'Cán Cân Bập Bênh', x: 1800, y: 570, isBoss: false },
    { levelId: 'nf_008', order: 8, nameVi: 'Bước Nhảy Đá Sỏi', x: 2060, y: 660, isBoss: false },
    { levelId: 'nf_009', order: 9, nameVi: 'Giúp Bác Gấu Nâu', x: 2320, y: 560, isBoss: false },
    { levelId: 'nf_010', order: 10, nameVi: 'Thử Thách Thần Rừng', x: 2600, y: 490, isBoss: true }
  ];

  // 6 Hòn Đảo Vùng Đất Đại lục Lớp 1 (Kích thước chuẩn không bị cắt clip)
  private readonly worldRegions: RegionData[] = [
    {
      id: 'number_forest',
      nameVi: 'RỪNG SỐ HỌC',
      textureKey: 'island_number_forest',
      relX: 0.22,
      relY: 0.74,
      width: 380,
      height: 420,
      isActive: true
    },
    {
      id: 'addition_village',
      nameVi: 'LÀNG PHÉP CỘNG',
      textureKey: 'island_addition_village',
      relX: 0.22,
      relY: 0.36,
      width: 380,
      height: 318,
      isActive: false,
      hintLockedVi: 'Làng Phép Cộng đang chuẩn bị quà, bé vượt qua Rừng Số Học để mở khóa nhé!'
    },
    {
      id: 'subtraction_river',
      nameVi: 'SÔNG PHÉP TRỪ',
      textureKey: 'island_subtraction_river',
      relX: 0.50,
      relY: 0.35,
      width: 380,
      height: 332,
      isActive: false,
      hintLockedVi: 'Dòng Sông Phép Trừ đang êm đềm chảy, bé khám phá Rừng Số Học trước nhé!'
    },
    {
      id: 'shape_city',
      nameVi: 'PHỐ HÌNH KHỐI',
      textureKey: 'island_shape_city',
      relX: 0.78,
      relY: 0.36,
      width: 380,
      height: 332,
      isActive: false,
      hintLockedVi: 'Thành Phố Hình Khối đang xây tháp, hãy vượt qua Rừng Số Học nào bé ơi!'
    },
    {
      id: 'measurement_mountain',
      nameVi: 'NÚI ĐO LƯỜNG',
      textureKey: 'island_measurement_mountain',
      relX: 0.50,
      relY: 0.74,
      width: 380,
      height: 328,
      isActive: false,
      hintLockedVi: 'Đỉnh Núi Đo Lường đang phủ mây tuyết, Rừng Số Học đang chờ bé trước nhé!'
    },
    {
      id: 'time_castle',
      nameVi: 'LÂU ĐÀI THỜI GIAN',
      textureKey: 'island_time_castle',
      relX: 0.78,
      relY: 0.74,
      width: 370,
      height: 326,
      isActive: false,
      hintLockedVi: 'Lâu Đài Thời Gian sẽ mở cánh cửa kỳ diệu sau khi bé tốt nghiệp Rừng Số Học!'
    }
  ];

  constructor() {
    super({ key: 'WorldMapScene' });
  }

  preload(): void {
    // 1. Tải nền biển nước pastel và con đường rừng cuộn ngang
    if (!this.textures.exists('02_world_overview_bg')) {
      this.load.image('02_world_overview_bg', 'assets/phase1/backgrounds/02/world-overview.png');
    }
    if (!this.textures.exists('02_forest_path_panoramic_bg')) {
      this.load.image('02_forest_path_panoramic_bg', 'assets/phase1/backgrounds/02/forest-path-panoramic.png');
    }

    // 2. Tải 6 hòn đảo Chibi
    if (!this.textures.exists('island_number_forest')) {
      this.load.image('island_number_forest', 'assets/phase1/props/nature/island-number-forest.png');
    }
    if (!this.textures.exists('island_addition_village')) {
      this.load.image('island_addition_village', 'assets/phase1/props/nature/island-addition-village.png');
    }
    if (!this.textures.exists('island_subtraction_river')) {
      this.load.image('island_subtraction_river', 'assets/phase1/props/nature/island-subtraction-river.png');
    }
    if (!this.textures.exists('island_shape_city')) {
      this.load.image('island_shape_city', 'assets/phase1/props/nature/island-shape-city.png');
    }
    if (!this.textures.exists('island_measurement_mountain')) {
      this.load.image('island_measurement_mountain', 'assets/phase1/props/nature/island-measurement-mountain.png');
    }
    if (!this.textures.exists('island_time_castle')) {
      this.load.image('island_time_castle', 'assets/phase1/props/nature/island-time-castle.png');
    }

    // 3. Tải Top Bar & UI Props Chibi
    if (!this.textures.exists('hud_top_bar')) {
      this.load.image('hud_top_bar', 'assets/shared/props/ui/hud-top-bar.png');
    }
    if (!this.textures.exists('icon_star')) {
      this.load.image('icon_star', 'assets/shared/props/ui/icon-star.png');
    }
    if (!this.textures.exists('icon_acorn')) {
      this.load.image('icon_acorn', 'assets/shared/props/ui/icon-acorn.png');
    }
    if (!this.textures.exists('cloud_modular')) {
      this.load.image('cloud_modular', 'assets/shared/props/nature/cloud-modular.png');
    }
    if (!this.textures.exists('wooden_lock_small')) {
      this.load.image('wooden_lock_small', 'assets/shared/props/ui/wooden-lock-small.png');
    }
    if (!this.textures.exists('path_step_node')) {
      this.load.image('path_step_node', 'assets/shared/props/ui/path-step-node.png');
    }
    if (!this.textures.exists('boss_flag_marker')) {
      this.load.image('boss_flag_marker', 'assets/shared/props/ui/boss-flag-marker.png');
    }
    if (!this.textures.exists('close_button')) {
      this.load.image('close_button', 'assets/shared/props/ui/close-button.png');
    }
    if (!this.textures.exists('wooden_sign')) {
      this.load.image('wooden_sign', 'assets/shared/props/ui/wooden-sign.png');
    }

    // 4. Tải Chibi VFX (Sao Chibi và Hào quang ấm)
    if (!this.textures.exists('chibi_star_sparkle')) {
      this.load.image('chibi_star_sparkle', 'assets/shared/fx/chibi-star-sparkle.png');
    }
    if (!this.textures.exists('chibi_soft_glow')) {
      this.load.image('chibi_soft_glow', 'assets/shared/fx/chibi-soft-glow.png');
    }

    // 5. Tải nhân vật Chibi và Sóc Nene
    if (!this.textures.exists('chibi_bo_superman')) {
      this.load.image('chibi_bo_superman', 'assets/shared/characters/heroes/bo/bo-idle.png');
    }
    if (!this.textures.exists('chibi_miu_cat')) {
      this.load.image('chibi_miu_cat', 'assets/shared/characters/heroes/miu/miu-idle.png');
    }
    if (!this.textures.exists('chibi_dino')) {
      this.load.image('chibi_dino', 'assets/shared/characters/heroes/dino/dino-idle.png');
    }
    if (!this.textures.exists('nene_idle')) {
      this.load.image('nene_idle', 'assets/shared/characters/nene/nene-idle.png');
    }
    if (!this.textures.exists('nene_wave')) {
      this.load.image('nene_wave', 'assets/shared/characters/nene/nene-wave.png');
    }
  }

  create(): void {
    const { width } = this.scale;

    // 1. Đồng bộ thông tin nhân vật từ hồ sơ bé (Character Continuity Guarantee)
    const profile = gameApi.getProfile();
    this.chosenAvatarKey = profile.chosenAvatarId || 'chibi_bo_superman';
    this.childNickname = profile.nickname || 'Bé Bo';
    this.totalStars = profile.totalStars || 0;
    this.totalAcorns = profile.totalAcorns || 0;
    this.currentLevelId = profile.currentLevel || 'nf_001';
    this.completedLevels = profile.completedLevels || [];

    // Tạo Grayscale Texture động cho 5 hòn đảo từ file full-color gốc
    const lockedRegionKeys = [
      'island_addition_village',
      'island_subtraction_river',
      'island_shape_city',
      'island_measurement_mountain',
      'island_time_castle'
    ];
    lockedRegionKeys.forEach(key => {
      this.createGrayscaleTexture(key, `${key}_gray`);
    });

    // Kiểm tra URL param nếu test trực tiếp View B
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('view') === 'path' || urlParams.get('scene') === '02_path') {
        this.currentView = 'region-level-path';
      }
    }

    // 2. Tạo Containers
    this.overviewContainer = this.add.container(0, 0).setDepth(1);
    this.pathContainer = this.add.container(0, 0).setDepth(2);
    this.hudContainer = this.add.container(0, 0).setDepth(30);

    // 3. Khởi tạo các View
    this.createWorldOverviewView();
    this.createForestPathView();
    this.createTopHUD();

    // 4. Thiết lập hiển thị View ban đầu
    if (this.currentView === 'world-overview') {
      this.overviewContainer.setVisible(true).setAlpha(1);
      this.pathContainer.setVisible(false).setAlpha(0);
    } else {
      this.overviewContainer.setVisible(false).setAlpha(0);
      this.pathContainer.setVisible(true).setAlpha(1);
    }

    // Đảm bảo font 'Baloo 2' / 'Fredoka' luôn render đúng khi tải xong
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        this.gameTexts.forEach(txt => {
          if (txt && txt.active) {
            txt.setFontFamily("'Baloo 2', 'Fredoka', cursive, sans-serif");
          }
        });
      });
    }

    // Lắng nghe co giãn cửa sổ
    this.scale.on('resize', this.handleResize, this);

    // Giọng đọc lời chào dịu êm của Sóc Nene
    this.time.delayedCall(600, () => {
      if (this.currentView === 'world-overview') {
        soundService.speakPrompt('Chào mừng bé đến với Vương Quốc Toán Học! Hãy chạm vào Rừng Số Học nhé!');
      } else {
        soundService.speakPrompt('Cùng bạn nhỏ bước vào trạm chơi tiếp theo nào!');
      }
    });
  }

  /**
   * Tạo texture xám động bằng CSS Filter trên HTML5 Canvas
   */
  private createGrayscaleTexture(sourceKey: string, targetKey: string): void {
    if (this.textures.exists(targetKey)) return;
    if (!this.textures.exists(sourceKey)) return;

    const sourceImg = this.textures.get(sourceKey).getSourceImage() as HTMLImageElement | HTMLCanvasElement;
    if (!sourceImg || !sourceImg.width || !sourceImg.height) return;

    const canvas = document.createElement('canvas');
    canvas.width = sourceImg.width;
    canvas.height = sourceImg.height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.filter = 'grayscale(100%) brightness(0.92) contrast(0.95)';
      ctx.drawImage(sourceImg, 0, 0);
      this.textures.addCanvas(targetKey, canvas);
    }
  }

  // ===========================================================================
  // 🗺️ VIEW A: WORLD OVERVIEW (Bản Đồ Đại Lục 6 Hòn Đảo Chibi)
  // ===========================================================================
  private createWorldOverviewView(): void {
    const { width, height } = this.scale;

    // Nền biển nước pastel trong vắt gợn sóng và ánh sao
    this.overviewBg = this.add.image(width / 2, height / 2, '02_world_overview_bg')
      .setDisplaySize(Math.max(width, 1920), Math.max(height, 1080));
    this.overviewContainer.add(this.overviewBg);

    // Tiêu đề to rõ, tròn trĩnh đậm chất hoạt hình Disney/Chibi góc trên bên trái (liền kề nút Close chuẩn Rule 12)
    const { x: safeCloseX } = this.getSafeClosePos();
    const titleX = safeCloseX + 64;

    this.realmTitle = this.add.text(titleX, 96, 'VƯƠNG QUỐC LỚP 1', {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '32px',
      fontStyle: '800',
      color: '#3E2723',
      stroke: '#FFFFFF',
      strokeThickness: 8,
      align: 'left'
    }).setOrigin(0, 0.5);
    this.gameTexts.push(this.realmTitle);

    this.realmSubtitle = this.add.text(titleX, 126, 'Bản Đồ Thế Giới', {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '20px',
      fontStyle: '700',
      color: '#5D4037',
      stroke: '#FFFFFF',
      strokeThickness: 5,
      align: 'left'
    }).setOrigin(0, 0.5);
    this.gameTexts.push(this.realmSubtitle);

    this.overviewContainer.add([this.realmTitle, this.realmSubtitle]);

    // Dựng 6 hòn đảo Chibi
    this.worldRegions.forEach((region) => {
      if (region.isActive) {
        this.createActiveForestIsland(region);
      } else {
        this.createLockedGrayscaleIsland(region);
      }
    });
  }

  /**
   * Tạo Đảo 1: Rừng Số Học (Active)
   */
  private createActiveForestIsland(region: RegionData): void {
    const { width, height } = this.scale;
    const posX = width * region.relX;
    const posY = height * region.relY;

    this.forestIslandGroup = this.add.container(posX, posY).setDepth(10);

    // 1. Hào quang vàng nắng dịu êm phía sau đảo (Soft Golden Aura)
    const softGlow = this.add.image(0, 10, 'chibi_soft_glow')
      .setDisplaySize(500, 500)
      .setTint(0xFFE082)
      .setAlpha(0.75);

    this.tweens.add({
      targets: softGlow,
      scale: 1.08,
      alpha: 0.9,
      duration: 2200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // 2. Sprite Đảo Rừng Số Học
    const islandImg = this.add.image(0, 0, region.textureKey)
      .setDisplaySize(region.width, region.height)
      .setInteractive({ useHandCursor: true });

    // 3. Đúng 3 Ngôi sao Sparkle nhỏ xinh nằm so le tinh tế xung quanh đảo
    // Kích thước nhỏ nhắn (36px - 42px), nhấp nháy êm dịu, không phóng to quá trớn
    const starConfigs = [
      { x: -145, y: -80, size: 38, dur: 2200, delay: 0 },    // So le 1: Góc trái trên
      { x: 75, y: -165, size: 42, dur: 2500, delay: 500 },    // So le 2: Đỉnh chếch phải
      { x: 155, y: 30, size: 36, dur: 2000, delay: 250 }      // So le 3: Góc phải dưới
    ];

    const activeStars: Phaser.GameObjects.Image[] = [];

    starConfigs.forEach(cfg => {
      const star = this.add.image(cfg.x, cfg.y, 'chibi_star_sparkle')
        .setDisplaySize(cfg.size, cfg.size)
        .setDepth(14);
      activeStars.push(star);

      // Lấp lánh nhẹ nhàng, xoay êm ái, bồng bềnh nhẹ
      this.tweens.add({
        targets: star,
        angle: 180,
        scale: (cfg.size / 128) * 1.1,
        y: cfg.y - 6,
        alpha: { from: 0.45, to: 0.95 },
        duration: cfg.dur,
        delay: cfg.delay,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    });

    // 4. Nhân vật của bé đứng trên thảm cỏ lối vào vẫy tay chào
    this.overviewHero = this.add.image(0, 50, this.chosenAvatarKey)
      .setDisplaySize(105, 140)
      .setOrigin(0.5, 0.9)
      .setDepth(12);

    // Sóc Nene bay bên cạnh bé
    this.overviewNene = this.add.image(65, 25, 'nene_wave')
      .setDisplaySize(70, 70)
      .setOrigin(0.5, 0.9)
      .setDepth(12);

    // 5. Bảng tên gỗ thanh nhã dưới chân đảo
    const namePlate = this.add.image(0, region.height * 0.46, 'wooden_sign').setDisplaySize(220, 56);
    const nameText = this.add.text(0, region.height * 0.46 - 1, region.nameVi, {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '22px',
      fontStyle: '800',
      color: '#FFFFFF',
      stroke: '#5C3D2E',
      strokeThickness: 6,
      align: 'center'
    }).setOrigin(0.5);
    this.gameTexts.push(nameText);

    this.forestIslandGroup.add([
      softGlow,
      islandImg,
      ...activeStars,
      this.overviewHero,
      this.overviewNene,
      namePlate,
      nameText
    ]);
    this.overviewContainer.add(this.forestIslandGroup);

    // 7. Toàn bộ hòn đảo bồng bềnh êm ái trên mặt biển (Floating Sway)
    this.tweens.add({
      targets: this.forestIslandGroup,
      y: posY - 7,
      duration: 2500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Nhún nhảy nhẹ nhàng mời gọi
    this.tweens.add({
      targets: [this.overviewHero, this.overviewNene],
      y: '-=10',
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Tương tác hover
    islandImg.on('pointerover', () => {
      this.tweens.add({ targets: this.forestIslandGroup, scale: 1.05, duration: 180, ease: 'Back.easeOut' });
    });
    islandImg.on('pointerout', () => {
      this.tweens.add({ targets: this.forestIslandGroup, scale: 1.0, duration: 180, ease: 'Sine.easeOut' });
    });

    // Bấm vào Rừng Số Học: Nhảy ăn mừng rồi chuyển cảnh vào đường đi 10 trạm chơi!
    islandImg.on('pointerdown', () => {
      soundService.playPop();

      this.tweens.add({
        targets: this.overviewHero,
        scaleY: 0.8,
        scaleX: 1.2,
        duration: 90,
        yoyo: true,
        ease: 'Sine.easeIn',
        onComplete: () => {
          this.tweens.add({
            targets: this.overviewHero,
            y: 10,
            scaleY: 1.15,
            scaleX: 0.9,
            duration: 220,
            yoyo: true,
            ease: 'Back.easeOut',
            onComplete: () => {
              this.transitionToForestPath();
            }
          });
        }
      });

      this.tweens.add({
        targets: this.overviewNene,
        angle: 360,
        y: -10,
        duration: 350,
        ease: 'Cubic.easeOut'
      });
    });
  }

  /**
   * Tạo 5 Đảo Grayscale còn lại (Locked)
   * YÊU CẦU FOUNDER:
   * - Ổ khóa to lên 1.2 lần lúc mới xuất hiện (84x94), khi hover CHỈ RUNG LẮC (cấm tween scale to đùng)
   * - Đám mây to bồng bềnh, hiện lên BÊN TRÊN hòn đảo nhưng BÊN DƯỚI ổ khóa
   * - Khi thu đám mây lại (hover): ổ khóa ở CHÍNH GIỮA điểm thu của các đám mây
   */
  private createLockedGrayscaleIsland(region: RegionData): void {
    const { width, height } = this.scale;
    const posX = width * region.relX;
    const posY = height * region.relY;

    const islandGroup = this.add.container(posX, posY).setDepth(8);
    this.regionGroups.push(islandGroup);

    // 1. Sprite Đảo Grayscale (LỚP ĐÁY - Z thấp nhất trong group)
    const textureKey = `${region.textureKey}_gray`;
    const islandImg = this.add.image(0, 0, textureKey)
      .setDisplaySize(region.width, region.height)
      .setInteractive({ useHandCursor: true });
    islandGroup.add(islandImg);

    // 2. 3 Cụm mây hoạt hình to bồng bềnh (NẰM TRÊN ĐẢO NHƯNG DƯỚI Ổ KHÓA)
    const lockCenter = { x: 0, y: -10 };

    const cloudConfigs = [
      { x: -130, y: 15, scale: 0.54, alpha: 0.80, targetX: lockCenter.x - 28, targetY: lockCenter.y, targetScale: 0.70 },
      { x: 135, y: 15, scale: 0.56, alpha: 0.80, targetX: lockCenter.x + 28, targetY: lockCenter.y, targetScale: 0.70 },
      { x: 0, y: 60, scale: 0.58, alpha: 0.82, targetX: lockCenter.x, targetY: lockCenter.y + 6, targetScale: 0.74 }
    ];

    const clouds: Phaser.GameObjects.Image[] = [];

    cloudConfigs.forEach((cfg) => {
      const c = this.add.image(cfg.x, cfg.y, 'cloud_modular')
        .setScale(cfg.scale)
        .setAlpha(cfg.alpha);
      clouds.push(c);
      islandGroup.add(c); // Mây add trước ổ khóa -> Mây nằm DƯỚI ổ khóa!

      // Bồng bềnh nhẹ nhàng
      this.tweens.add({
        targets: c,
        y: cfg.y + (Math.random() > 0.5 ? 7 : -7),
        duration: 2400 + Math.random() * 800,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    });

    // 3. Ổ khóa gỗ Chibi (To lên 1.2 lần lúc mới xuất hiện: 84x94px, NẰM TRÊN MÂY)
    const lockSprite = this.add.image(lockCenter.x, lockCenter.y, 'wooden_lock_small')
      .setDisplaySize(84, 94);
    islandGroup.add(lockSprite);

    // 4. Bảng tên vùng xám to rõ đậm chất game (DƯỚI CHÂN ĐẢO)
    const namePlate = this.add.image(0, region.height * 0.46, 'wooden_sign').setDisplaySize(200, 50);
    const nameText = this.add.text(0, region.height * 0.46 - 1, region.nameVi, {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '20px',
      fontStyle: '800',
      color: '#ECEFF1',
      stroke: '#455A64',
      strokeThickness: 5,
      align: 'center'
    }).setOrigin(0.5);
    this.gameTexts.push(nameText);
    islandGroup.add([namePlate, nameText]);

    this.overviewContainer.add(islandGroup);

    // Khi hover chuột: CHỈ RUNG LẮC Ổ KHÓA (CẤM TWEEN SCALE TO ĐÙNG)
    // Các đám mây co cụm lại chụm vào tâm ổ khóa (ổ khóa nằm ở chính giữa điểm thu)
    islandImg.on('pointerover', () => {
      this.tweens.add({
        targets: lockSprite,
        angle: { from: -6, to: 6 },
        duration: 90,
        yoyo: true,
        repeat: 2,
        onComplete: () => {
          lockSprite.setAngle(0);
        }
      });

      clouds.forEach((c, i) => {
        this.tweens.add({
          targets: c,
          x: cloudConfigs[i].targetX,
          y: cloudConfigs[i].targetY,
          scale: cloudConfigs[i].targetScale,
          alpha: 0.96,
          duration: 260,
          ease: 'Cubic.easeOut'
        });
      });
    });

    // Khi hover out: Mây to tản đều ra xung quanh đảo
    islandImg.on('pointerout', () => {
      lockSprite.setAngle(0);

      clouds.forEach((c, i) => {
        this.tweens.add({
          targets: c,
          x: cloudConfigs[i].x,
          y: cloudConfigs[i].y,
          scale: cloudConfigs[i].scale,
          alpha: cloudConfigs[i].alpha,
          duration: 350,
          ease: 'Sine.easeOut'
        });
      });
    });

    // Khi click vào đảo xám: Rung nhẹ và Sóc Nene phát giọng đọc tiếng Việt
    islandImg.on('pointerdown', () => {
      soundService.playSoftRetry();
      this.tweens.add({
        targets: islandGroup,
        x: posX + 5,
        duration: 50,
        yoyo: true,
        repeat: 3
      });

      if (region.hintLockedVi) {
        soundService.speakPrompt(region.hintLockedVi);
      }
    });
  }

  // ===========================================================================
  // 🌲 VIEW B: REGION LEVEL PATH (Đường Đi 10 Trạm Chơi Rừng Số Học)
  // ===========================================================================
  private createForestPathView(): void {
    const { width, height } = this.scale;
    const totalPathWidth = 2880;

    // Nền phong cảnh con đường rừng trải dài 2880px
    this.pathBg = this.add.image(0, height / 2, '02_forest_path_panoramic_bg')
      .setOrigin(0, 0.5)
      .setDisplaySize(totalPathWidth, height);
    this.pathContainer.add(this.pathBg);

    // Vẽ đường nét đứt kết nối giữa các trạm chơi
    const pathGraphics = this.add.graphics();
    pathGraphics.lineStyle(8, 0xE0A96D, 0.7);

    for (let i = 0; i < this.forestLevels.length - 1; i++) {
      const p1 = this.forestLevels[i];
      const p2 = this.forestLevels[i + 1];
      pathGraphics.strokeLineShape(new Phaser.Geom.Line(p1.x, p1.y, p2.x, p2.y));
    }
    this.pathContainer.add(pathGraphics);

    // Tìm trạm hiện tại của bé
    const currentStep = this.forestLevels.find(s => s.levelId === this.currentLevelId) || this.forestLevels[0];

    // Tạo 10 Trạm chơi
    this.forestLevels.forEach((level) => {
      this.createLevelNode(level, level.levelId === currentStep.levelId);
    });

    // Nhân vật của bé và Sóc Nene đứng ở Trạm Hiện Tại
    this.pathHero = this.add.image(currentStep.x - 30, currentStep.y - 40, this.chosenAvatarKey)
      .setDisplaySize(110, 150)
      .setOrigin(0.5, 0.9)
      .setDepth(15);

    this.pathNene = this.add.image(currentStep.x + 35, currentStep.y - 30, 'nene_idle')
      .setDisplaySize(70, 70)
      .setOrigin(0.5, 0.9)
      .setDepth(15);

    this.pathContainer.add([this.pathHero, this.pathNene]);

    // Nhún nhảy vui nhộn ở trạm hiện tại
    this.tweens.add({
      targets: [this.pathHero, this.pathNene],
      y: '-=12',
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Thiết lập cơ chế Cuộn Ngang (Horizontal Drag / Touch Scroll)
    this.setupPathScroll(width, totalPathWidth, currentStep.x);
  }

  /**
   * Tạo Đĩa Gỗ Dậm Bước Cho Từng Trạm Chơi
   */
  private createLevelNode(level: LevelStepData, isCurrent: boolean): void {
    const nodeCont = this.add.container(level.x, level.y).setDepth(10);

    // Hào quang vàng xoay tròn cho trạm hiện tại
    if (isCurrent) {
      const softGlow = this.add.image(0, 0, 'chibi_soft_glow')
        .setDisplaySize(180, 180)
        .setAlpha(0.7);

      this.tweens.add({
        targets: softGlow,
        scale: 1.15,
        alpha: 0.9,
        duration: 2000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
      nodeCont.add(softGlow);
    }

    // Đĩa đá dậm bước Chibi
    const stepDisc = this.add.image(0, 0, 'path_step_node')
      .setDisplaySize(115, 115)
      .setInteractive({ useHandCursor: true });

    // Số thứ tự màn chơi nổi khối (1..10)
    const numberText = this.add.text(0, -2, level.order.toString(), {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '40px',
      fontStyle: '800',
      color: isCurrent ? '#FFD54F' : '#FFFFFF',
      stroke: '#5C3D2E',
      strokeThickness: 6,
      align: 'center'
    }).setOrigin(0.5);
    this.gameTexts.push(numberText);

    // Cắm cờ Boss ở trạm số 10
    if (level.isBoss) {
      const bossFlag = this.add.image(38, -48, 'boss_flag_marker')
        .setDisplaySize(68, 88);
      nodeCont.add(bossFlag);

      this.tweens.add({
        targets: bossFlag,
        angle: { from: -3, to: 3 },
        duration: 1600,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // Bảng tên trạm chơi nhỏ bên dưới
    const nameTag = this.add.image(0, 68, 'wooden_sign').setDisplaySize(145, 38);
    const labelText = this.add.text(0, 67, level.nameVi, {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '14px',
      fontStyle: '700',
      color: '#FFFFFF',
      stroke: '#5C3D2E',
      strokeThickness: 4,
      align: 'center'
    }).setOrigin(0.5);
    this.gameTexts.push(labelText);

    nodeCont.add([stepDisc, numberText, nameTag, labelText]);
    this.pathContainer.add(nodeCont);

    // Tương tác hover & click
    stepDisc.on('pointerover', () => {
      this.tweens.add({ targets: nodeCont, scale: 1.1, duration: 150, ease: 'Back.easeOut' });
    });
    stepDisc.on('pointerout', () => {
      this.tweens.add({ targets: nodeCont, scale: 1.0, duration: 150, ease: 'Sine.easeOut' });
    });

    stepDisc.on('pointerdown', () => {
      soundService.playPop();

      if (isCurrent) {
        this.tweens.add({
          targets: this.pathHero,
          y: '-=40',
          scaleY: 1.15,
          scaleX: 0.9,
          duration: 200,
          yoyo: true,
          ease: 'Back.easeOut',
          onComplete: () => {
            soundService.speakPrompt(`Bắt đầu bài chơi ${level.nameVi}!`);
            gameApi.updateProfile({ currentLevel: level.levelId });
          }
        });
      } else {
        soundService.speakPrompt(`Đây là bài chơi ${level.nameVi}!`);
      }
    });
  }

  /**
   * Thiết lập cơ chế Cuộn Ngang (Horizontal Scroll)
   */
  private setupPathScroll(screenWidth: number, totalPathWidth: number, focusX: number): void {
    this.maxScrollX = 0;
    this.minScrollX = Math.min(0, screenWidth - totalPathWidth);

    const initialTargetX = Math.max(this.minScrollX, Math.min(this.maxScrollX, screenWidth / 2 - focusX));
    this.pathContainer.setX(initialTargetX);
    this.pathScrollX = initialTargetX;

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.currentView !== 'region-level-path') return;
      this.isDraggingPath = true;
      this.dragStartX = pointer.x;
      this.pathStartX = this.pathContainer.x;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDraggingPath || this.currentView !== 'region-level-path') return;
      const dx = pointer.x - this.dragStartX;
      const newX = Phaser.Math.Clamp(this.pathStartX + dx, this.minScrollX - 60, this.maxScrollX + 60);
      this.pathContainer.setX(newX);
      this.pathScrollX = newX;
    });

    this.input.on('pointerup', () => {
      if (!this.isDraggingPath) return;
      this.isDraggingPath = false;
      const clampedX = Phaser.Math.Clamp(this.pathScrollX, this.minScrollX, this.maxScrollX);
      this.tweens.add({
        targets: this.pathContainer,
        x: clampedX,
        duration: 250,
        ease: 'Cubic.easeOut'
      });
      this.pathScrollX = clampedX;
    });
  }

  // ===========================================================================
  // 🧭 CHUYỂN CẢNH GIỮA VIEW A & VIEW B
  // ===========================================================================
  private transitionToForestPath(): void {
    this.currentView = 'region-level-path';

    this.tweens.add({
      targets: this.overviewContainer,
      alpha: 0,
      duration: 350,
      ease: 'Sine.easeIn',
      onComplete: () => {
        this.overviewContainer.setVisible(false);
        this.pathContainer.setVisible(true).setAlpha(0);

        this.tweens.add({
          targets: this.pathContainer,
          alpha: 1,
          duration: 350,
          ease: 'Sine.easeOut',
          onComplete: () => {
            soundService.speakPrompt('Bé chạm vào trạm chơi phát sáng để vào bài học nhé!');
          }
        });
      }
    });
  }

  private transitionToWorldOverview(): void {
    this.currentView = 'world-overview';

    this.tweens.add({
      targets: this.pathContainer,
      alpha: 0,
      duration: 300,
      ease: 'Sine.easeIn',
      onComplete: () => {
        this.pathContainer.setVisible(false);
        this.overviewContainer.setVisible(true).setAlpha(0);

        this.tweens.add({
          targets: this.overviewContainer,
          alpha: 1,
          duration: 300,
          ease: 'Sine.easeOut'
        });
      }
    });
  }

  // ===========================================================================
  // 👑 TOP HUD LIỀN KHỐI CHIBI (Gôm về 1 chỗ chuẩn Mockup)
  // YÊU CẦU FOUNDER:
  // - Top bar chuẩn tỉ lệ gốc 2.33:1
  // - Avatar chỉ hiện CÁI ĐẦU trong vòng tròn (headshot portrait)
  // - Icon Star & Hạt Dẻ (Acorn) ĐÃ TÁCH NỀN TRONG SUỐT 100%
  // - Cả Icon và Số lượng 3 & 5 nằm CHÍNH GIỮA rãnh theo cả 2 trục ngang và dọc!
  // ===========================================================================
  private createTopHUD(): void {
    const { width } = this.scale;

    // 1. Thanh Top Bar gỗ Chibi nguyên khối ở giữa trên cùng
    const barScale = 0.44;
    const hudY = 78;
    this.topBarContainer = this.add.container(width / 2, hudY).setDepth(30);

    // Thân gỗ sồi Chibi (1200x514 -> scale 0.44 giữ nguyên tỉ lệ 2.33:1 không bị méo)
    const barBg = this.add.image(0, 0, 'hud_top_bar')
      .setScale(barScale);

    // Tâm vòng tròn avatar trong ảnh gốc: x=269, y=248.5 (độ lệch so với tâm bar 600, 257)
    const avatarOffsetX = -331 * barScale; // ~ -146px
    const avatarOffsetY = -8.5 * barScale;  // ~ -4px

    // AVATAR CHỈ HIỆN CÁI ĐẦU (Headshot Portrait):
    // Phóng to sprite nhân vật (120x160) và dịch lên trên Y để thấy trọn vẹn cả khuôn mặt (mắt, mũi, miệng, cằm)!
    const avatarHero = this.add.image(avatarOffsetX, avatarOffsetY + 18, this.chosenAvatarKey)
      .setDisplaySize(120, 160);

    // Circular mask ôm sát vòng tròn gỗ: cắt bỏ sạch thân và chân tay, CHỈ HIỆN ĐẦU KHUÔN MẶT BÉ!
    this.avatarMaskShape = this.make.graphics({});
    this.avatarMaskShape.fillStyle(0xffffff);
    this.avatarMaskShape.fillCircle(width / 2 + avatarOffsetX, hudY + avatarOffsetY, 36);
    const mask = this.avatarMaskShape.createGeometryMask();
    avatarHero.setMask(mask);

    // Bảng tên gỗ nhỏ treo dưới khung avatar
    const namePlate = this.add.image(avatarOffsetX, 68, 'wooden_sign').setDisplaySize(105, 28);
    const nameText = this.add.text(avatarOffsetX, 67, this.childNickname, {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '14px',
      fontStyle: '800',
      color: '#5C3D2E',
      align: 'center'
    }).setOrigin(0.5);
    this.gameTexts.push(nameText);

    // Ô RÃNH 1: Icon Ngôi Sao Vàng & Số Sao (Tâm rãnh x = -5, đường trung tuyến y = -3)
    // Cả cụm nằm CHÍNH GIỮA ô rãnh theo cả 2 chiều X và Y!
    const starIcon = this.add.image(-28, -3, 'icon_star').setDisplaySize(34, 34);
    this.starText = this.add.text(14, -3, this.totalStars.toString(), {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '26px',
      fontStyle: '800',
      color: '#FFFFFF',
      stroke: '#5C3D2E',
      strokeThickness: 6,
      align: 'center'
    }).setOrigin(0.5);
    this.gameTexts.push(this.starText);

    // Ô RÃNH 2: Icon Hạt Dẻ & Số Hạt Dẻ (Tâm rãnh x = +132, đường trung tuyến y = -3)
    // Cả cụm nằm CHÍNH GIỮA ô rãnh theo cả 2 chiều X và Y!
    const acornIcon = this.add.image(110, -3, 'icon_acorn').setDisplaySize(34, 34);
    this.acornText = this.add.text(152, -3, this.totalAcorns.toString(), {
      fontFamily: "'Baloo 2', 'Fredoka', cursive, sans-serif",
      fontSize: '26px',
      fontStyle: '800',
      color: '#FFFFFF',
      stroke: '#5C3D2E',
      strokeThickness: 6,
      align: 'center'
    }).setOrigin(0.5);
    this.gameTexts.push(this.acornText);

    this.topBarContainer.add([
      barBg,
      avatarHero,
      namePlate,
      nameText,
      starIcon,
      this.starText,
      acornIcon,
      this.acornText
    ]);

    // 2. Nút Quay Lại (Close) gỗ Chibi đặt cố định ở góc trên bên trái theo Rule 12 (đồng nhất với CharacterSelectScene)
    const { x: safeCloseX, y: safeCloseY } = this.getSafeClosePos();
    this.backButtonContainer = this.add.container(safeCloseX, safeCloseY).setDepth(30);

    const backBg = this.add.image(0, 0, 'close_button').setDisplaySize(76, 76);
    this.backButtonContainer.add(backBg);
    this.backButtonContainer.setSize(80, 80).setInteractive({ useHandCursor: true });

    this.backButtonContainer.on('pointerover', () => {
      this.tweens.add({ targets: this.backButtonContainer, scale: 1.1, duration: 150, ease: 'Back.easeOut' });
    });
    this.backButtonContainer.on('pointerout', () => {
      this.tweens.add({ targets: this.backButtonContainer, scale: 1.0, duration: 150, ease: 'Sine.easeOut' });
    });
    this.backButtonContainer.on('pointerdown', () => {
      soundService.playPop();
      if (this.currentView === 'region-level-path') {
        this.transitionToWorldOverview();
      } else {
        this.scene.start('CharacterSelectScene');
      }
    });

    this.hudContainer.add([this.topBarContainer, this.backButtonContainer]);
  }

  /**
   * Tính tọa độ an toàn cho nút Close tròn theo quy tắc Rule 12
   * Đồng nhất trên tất cả màn hình (CharacterSelectScene, WorldMapScene,...)
   */
  private getSafeClosePos(): { x: number; y: number } {
    const { width } = this.scale;
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)));
    const safeY = 110;
    return { x: safeX, y: safeY };
  }

  // ===========================================================================
  // 📐 RESPONSIVE RESIZE
  // ===========================================================================
  private handleResize(): void {
    const { width, height } = this.scale;

    // Căn giữa background biển nước
    if (this.overviewBg) {
      this.overviewBg.setPosition(width / 2, height / 2)
        .setDisplaySize(Math.max(width, 1920), Math.max(height, 1080));
    }

    // Căn giữa Top HUD liền khối
    const hudY = 78;
    const barScale = 0.44;
    const avatarOffsetX = -331 * barScale;
    const avatarOffsetY = -8.5 * barScale;

    if (this.topBarContainer) {
      this.topBarContainer.setPosition(width / 2, hudY);
    }
    const { x: safeCloseX, y: safeCloseY } = this.getSafeClosePos();
    if (this.backButtonContainer) {
      this.backButtonContainer.setPosition(safeCloseX, safeCloseY);
    }
    if (this.realmTitle) {
      this.realmTitle.setPosition(safeCloseX + 64, 96);
    }
    if (this.realmSubtitle) {
      this.realmSubtitle.setPosition(safeCloseX + 64, 126);
    }
    if (this.avatarMaskShape) {
      this.avatarMaskShape.clear();
      this.avatarMaskShape.fillStyle(0xffffff);
      this.avatarMaskShape.fillCircle(width / 2 + avatarOffsetX, hudY + avatarOffsetY, 36);
    }

    // Cập nhật vị trí các hòn đảo theo tỉ lệ màn hình
    if (this.forestIslandGroup) {
      this.forestIslandGroup.setPosition(width * 0.22, height * 0.74);
    }
    this.regionGroups.forEach((group, index) => {
      const reg = this.worldRegions[index + 1];
      if (reg) {
        group.setPosition(width * reg.relX, height * reg.relY);
      }
    });

    // Cập nhật scroll bounds cho Path
    if (this.pathContainer) {
      this.maxScrollX = 0;
      this.minScrollX = Math.min(0, width - 2880);
      const clampedX = Phaser.Math.Clamp(this.pathContainer.x, this.minScrollX, this.maxScrollX);
      this.pathContainer.setX(clampedX);
      this.pathScrollX = clampedX;
    }
  }

  shutdown(): void {
    this.scale.off('resize', this.handleResize, this);
    this.input.off('pointerdown');
    this.input.off('pointermove');
    this.input.off('pointerup');
  }
}
