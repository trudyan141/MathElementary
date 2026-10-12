import {getFamilySession} from '../services/auth';
import { claimSceneTextures, trimUnusedSceneTextures } from '../services/textureBudget';
import { queueMissingImages } from './loadingAssets';
import { resumeRegion } from '../models/regionPath';
import { AVATAR_CATALOG,SELECTABLE_AVATAR_IDS,isSelectableAvatar } from '../../../../packages/shared-types/src/avatars';
import { prefersReducedMotion } from '../services/preferences';
import { loadShared,framedArt,gameButton,art } from '../ui/gameplayArt';
import Phaser from 'phaser';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';

/**
 * Màn 01 — Chọn Nhân Vật Chibi & Tạo Hồ Sơ Bé (Character Select Scene)
 * 
 * Bám sát đặc tả:
 * - docs/ui-mockups/01_character_select.png
 * - docs/phases/phase-01-mvp-client/02-asset-generation.md §8 (01)
 * - docs/phases/phase-01-mvp-client/03-client-ui-animation.md
 * - screen_01_execution_plan.md
 * 
 * Quy tắc cốt lõi:
 * - Rule 1: 100% Game Sprites vẽ tay viền nâu sô-cô-la #5C3D2E, cấm icon HTML/SVG
 * - Rule 6 (Character Continuity Guarantee): chosenAvatarId được lưu vào ChildProfile và duy trì suốt game
 * - Zero-Text UI: Tương tác chạm nảy, giọng đọc tiếng Việt ấm áp, hitbox rộng >= 64x88px
 */

interface HeroOption {
  id: string;
  name: string;
  title: string;
  texture: string;
  locked: boolean;
  scale: number;
  tagline: string;
  voiceIntro: string;
}

export class CharacterSelectScene extends Phaser.Scene {
  private continueProfile(childId: string): void {
    if (this.rosterBusy) return;
    const profile = gameApi.selectProfile(childId);
    this.scene.start('WorldMapScene', { view: 'region-level-path', regionId: resumeRegion(profile), resume: true });
  }
  private selectedHeroId: string = 'chibi_bo_superman';
  private currentNickname: string = 'Bé Bo';
  private isTyping: boolean = false;
  private cursorBlinkTimer?: Phaser.Time.TimerEvent;
  private cursorVisible: boolean = true;

  // Visual components
  private bgImage!: Phaser.GameObjects.Image;
  private topSignContainer!: Phaser.GameObjects.Container;
  private cardsContainer!: Phaser.GameObjects.Container;
  private inputContainer!: Phaser.GameObjects.Container;
  private pillsContainer!: Phaser.GameObjects.Container;
  private ctaButtonContainer!: Phaser.GameObjects.Container;
  private backButtonContainer!: Phaser.GameObjects.Container;
  private hintText!: Phaser.GameObjects.Text;
  private nameDisplayText!: Phaser.GameObjects.Text;
  private cardGameObjects: Map<string, {
    container: Phaser.GameObjects.Container;
    bgSprite: Phaser.GameObjects.Image;
    heroSprite?: Phaser.GameObjects.Image;
    data: HeroOption;
    badge?:Phaser.GameObjects.Image;
  }> = new Map();

  private rosterRoot?:Phaser.GameObjects.Container;private rosterWidth=0;
  private creating=false;private rosterBusy=false;private rosterMessage='';
  private page=0;private reduced=false;private starting=false;private poseGeneration=0;private greetingId='';private heroBlink?:Phaser.Time.TimerEvent;
  private readonly heroes:HeroOption[]=AVATAR_CATALOG.map(hero=>({
    ...hero,texture:hero.id,locked:false,scale:.72,
    tagline:hero.name+' cùng khám phá!',voiceIntro:hero.name+'!',
  }));

  // Quick nickname suggestions
  private readonly suggestions: string[] = ['Bo', 'Bin', 'Bông', 'Nhím', 'Miu', 'Dino'];

  constructor() {
    super({ key: 'CharacterSelectScene' });
  }

  init(data:{newProfile?:boolean}={}):void {
    const savedCount = gameApi.getSavedProfiles().length;
    if (savedCount >= 3) {
      this.creating = false;
      this.rosterMessage = 'Đã đủ 3 bạn. Xóa một bạn để thêm nhé.';
    } else if (savedCount === 0) {
      // Khi tài khoản chưa có nhân vật nào: Luôn luôn vào thẳng màn hình tạo nhân vật!
      this.creating = true;
      this.rosterMessage = '';
    } else {
      this.creating = data?.newProfile === true;
      this.rosterMessage = '';
    }
    this.rosterBusy = false;this.rosterRoot=undefined;this.rosterWidth=0;

    // Đảm bảo dọn sạch URL nếu còn sót query params từ auth callback
    if (typeof window !== 'undefined' && window.location.search) {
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
  preload(): void {
    const saved = gameApi.getSavedProfiles();
    const rosterOnly = saved.length > 0 && !this.creating;
    const shared = rosterOnly
      ? ['cta_play_plate', ...new Set(saved.map(profile => profile.chosenAvatarId + '_blink'))]
      : ['icon_star','chibi_star_sparkle','cta_play_plate',...SELECTABLE_AVATAR_IDS.flatMap(id=>[id+'_selection_blink',id+'_selection_greet'])];
    const images = [
      {key:'01_meadow_hill',url:'assets/phase1/backgrounds/01/meadow-hill.png'},
      {key:'wooden_sign',url:'assets/shared/props/ui/wooden-sign.png'},
      {key:'avatar_card_default',url:'assets/shared/props/ui/avatar-card-default.png'},
      {key:'close_button',url:'assets/shared/props/ui/close-button.png'},
      ...(!rosterOnly ? [
        {key:'avatar_card_selected',url:'assets/shared/props/ui/avatar-card-selected.png'},
        {key:'name_input_plate',url:'assets/shared/props/ui/name-input-plate.png'},
        {key:'name_suggestion_pill',url:'assets/shared/props/ui/name-suggestion-pill.png'},
        {key:'cta_green_plate',url:'assets/shared/props/ui/cta-green-plate.png'},
        {key:'chibi_bo_superman',url:'assets/shared/characters/heroes/bo/bo-idle.png'},
        {key:'chibi_miu_cat',url:'assets/shared/characters/heroes/miu/miu-idle.png'},
        {key:'chibi_dino',url:'assets/shared/characters/heroes/dino/dino-idle.png'},
      ] : []),
    ];
    // Preserve this screen's cache hits before releasing stopped gameplay textures.
    claimSceneTextures(this, [...shared, ...images.map(image=>image.key)]);
    trimUnusedSceneTextures(this.game, [...shared, ...images.map(image=>image.key)]);
    loadShared(this, shared);
    queueMissingImages(this, images);
  }

  create(): void {
    this.page=0;this.reduced=prefersReducedMotion();this.starting=false;this.poseGeneration++;this.greetingId='';this.cardGameObjects.clear();
    const { width, height } = this.scale;

    // Đọc thông tin đã lưu trước đó nếu có
    const savedProfile = gameApi.getProfile();
    if (savedProfile) {
      if (isSelectableAvatar(savedProfile.chosenAvatarId)) {
        this.selectedHeroId = savedProfile.chosenAvatarId;
      }
      if (savedProfile.nickname) {
        this.currentNickname = savedProfile.nickname;
      }
    }

    // 1. Nền đồi cỏ hoa dại tràn màn hình
    this.bgImage = this.add.image(width / 2, height / 2, '01_meadow_hill')
      .setDepth(0);
    this.updateBackgroundSize();

    // 2. Nút Quay Lại (Góc trên bên trái)
    this.createBackButton();

    if(gameApi.rosterError){this.add.text(width/2,400,gameApi.rosterError,{fontFamily:'Nunito',fontSize:'32px',color:'#5C3D2E',wordWrap:{width:900},align:'center'}).setOrigin(.5);return;}
    const savedProfiles = gameApi.getSavedProfiles();
    const importCandidates = gameApi.getImportCandidates();
    if(savedProfiles.length > 0 && (savedProfiles.length >= 3 || !this.creating)){
      this.creating = false;
      this.drawRoster();
      this.scale.on('resize',this.restartRoster,this);
      this.events.once('shutdown',()=>{this.poseGeneration++;this.scale.off('resize',this.restartRoster,this);});
      return;
    }
    this.creating=true;
    if (savedProfiles.length > 0) {
      gameButton(this,width-230,110,'Bạn đã lưu',()=>this.scene.restart({newProfile:false}),this.reduced,280);
    } else if (importCandidates.length > 0) {
      gameButton(this,width-230,110,'Bạn trên máy',()=>this.chooseImport(),this.reduced,280);
    }
    // 3. Bảng Gỗ Tiêu Đề Treo Dây Leo
    this.createTopSign();

    // 4. Lưới Thẻ Nhân Vật (12 ID: 3 Sẵn Sàng + 9 Sắp Ra Mắt, 6 thẻ mỗi trang)
    this.createCharacterCards();

    // 5. Ô Nhập Biệt Danh & Khay Gợi Ý Nhanh
    this.createNameInputSection();

    // 6. Nút Lớn "BẮT ĐẦU KHÁM PHÁ" 3D Xanh Lá
    this.createCtaButton();

    // 7. Lắng nghe phím gõ bàn phím vật lý để bé hoặc cha mẹ nhập tên trực tiếp
    this.setupKeyboardInput();
    if(!this.reduced)this.heroBlink=this.time.addEvent({delay:3800,loop:true,callback:()=>{const generation=this.poseGeneration;this.cardGameObjects.forEach(card=>{if(card.data.locked||card.data.id===this.greetingId)return;this.poseHero(card.data.id,'blink','closed');this.time.delayedCall(110,()=>{if(this.poseGeneration===generation&&card.data.id!==this.greetingId)this.poseHero(card.data.id,'blink','open');});});}});
    this.events.once('shutdown',()=>this.shutdown());

    // 8. Lắng nghe sự kiện co giãn / xoay màn hình
    this.scale.on('resize', this.handleResize, this);

    // 9. Lời chào giọng đọc tiếng Việt mở màn
    this.time.delayedCall(600, () => {
      soundService.speakPrompt('Bé hãy chọn một bạn nhỏ cùng đi khám phá nhé!');
    });
  }

  private updateBackgroundSize(): void {
    const { width, height } = this.scale;
    const bgScale = Math.max(width / this.bgImage.width, height / this.bgImage.height);
    this.bgImage.setPosition(width / 2, height / 2).setScale(bgScale);
  }

  /**
   * Tạo nút Quay Lại (Home) viền nâu Chibi
   * Đặt ở vị trí Safe Area rộng rãi (x=200, y=120) để tuyệt đối không bị che bởi góc bo tròn, notch camera hay viền thiết bị
   */
  private createBackButton(): void {
    const { width } = this.scale;
    // Tọa độ an toàn: neo cách mép trái 90px và mép trên 110px
    // Đảm bảo tuyệt đối không bị che bởi tai thỏ, Dynamic Island hay góc bo màn hình
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)));
    const safeY = 110;
    this.backButtonContainer = this.add.container(safeX, safeY).setDepth(20);

    const bg = this.add.image(0, 0, 'close_button')
      .setDisplaySize(76, 76);

    // BẮT BUỘC: Add bg vào container để container quản lý vị trí và scale
    this.backButtonContainer.add(bg);
    this.backButtonContainer.setSize(80, 80).setInteractive({ useHandCursor: true });

    this.backButtonContainer.on('pointerover', () => {
      this.tweens.add({ targets: this.backButtonContainer, scale: 1.1, duration: 150, ease: 'Back.easeOut' });
    });
    this.backButtonContainer.on('pointerout', () => {
      this.tweens.add({ targets: this.backButtonContainer, scale: 1.0, duration: 150, ease: 'Sine.easeOut' });
    });
    this.backButtonContainer.on('pointerdown', () => {
      if(this.starting||this.rosterBusy)return;
      soundService.playPop();
      if(this.creating && gameApi.getSavedProfiles().length > 0) this.scene.restart({newProfile:false});
      else this.scene.start('HomeLandingScene');
    });
  }

  /**
   * Tạo Bảng Gỗ Tiêu Đề Treo
   * Rút gọn text và giảm font size để hoàn toàn nằm gọn trong thân gỗ, không bị lá cây che
   */
  private createTopSign(): void {
    const { width } = this.scale;
    this.topSignContainer = this.add.container(width / 2, 115).setDepth(10);

    const sign = this.add.image(0, 0, 'wooden_sign').setDisplaySize(720, 165);

    const titleText = this.add.text(0, -12, 'BÉ CHỌN BẠN ĐỒNG HÀNH', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '26px',
      fontStyle: '900',
      color: '#5C3D2E',
      align: 'center',
      shadow: { offsetX: 0, offsetY: 2, color: 'rgba(255,255,255,0.7)', blur: 0, stroke: false, fill: true }
    }).setOrigin(0.5);

    this.hintText = this.add.text(0, 26, 'Chạm vào bạn nhỏ bé yêu thích nhất nhé!', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '18px',
      fontStyle: '800',
      color: '#4E342E',
      align: 'center',
      shadow: { offsetX: 0, offsetY: 1, color: 'rgba(255,255,255,0.8)', blur: 0, stroke: false, fill: true }
    }).setOrigin(0.5);

    this.topSignContainer.add([sign, titleText, this.hintText]);

    // Hiệu ứng đu đưa bảng gỗ nhẹ nhàng
    if(!this.reduced)this.tweens.add({
      targets: this.topSignContainer,
      angle: { from: -1.2, to: 1.2 },
      duration: 3400,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  /**
   * Tạo Dãy Thẻ Chọn Nhân Vật
   * Bố cục thẻ 200x280px với bảng tên 2 dòng cực kỳ gọn gàng, không bao giờ bị tràn layout
   */
  private createCharacterCards(): void {
    const { width } = this.scale;
    this.cardsContainer = this.add.container(width / 2, 420).setDepth(10);

    const cardWidth = 200;
    const cardHeight = 280;
    const gap = 20;
    const visible=this.heroes.slice(this.page*6,this.page*6+6);
    const totalCount = visible.length;
    const startX = -((totalCount - 1) * (cardWidth + gap)) / 2;

    visible.forEach((hero, index) => {
      const cardX = startX + index * (cardWidth + gap);
      const cardCont = this.add.container(cardX, 0);

      // Thẻ nền gỗ: mặc định, đã chọn, hoặc bị khóa
      const isSelected = hero.id === this.selectedHeroId;
      // Locked cards show the real companion; the nameplate communicates availability.
      const bgTexture = !hero.locked && isSelected ? 'avatar_card_selected' : 'avatar_card_default';

      const bgSprite = this.add.image(0, 0, bgTexture)
        .setDisplaySize(cardWidth, cardHeight)
        .setInteractive({ useHandCursor: true });

      cardCont.add(bgSprite);

      let heroSprite: Phaser.GameObjects.Image | undefined;

      if (!hero.locked && hero.texture) {
        // Vẽ nhân vật Chibi đứng giữa thẻ
        heroSprite = this.cardHeroPose(hero.id,'blink','open');
        cardCont.add(heroSprite);

        // Bảng tên nhân vật 2 dòng ở chân thẻ (Không bao giờ tràn ra ngoài)
        const plateWidth = cardWidth - 24; // 176px
        const plateHeight = 54;
        const plateY = cardHeight / 2 - 52;

        const namePlate=this.add.image(0,plateY+plateHeight/2,'name_suggestion_pill').setDisplaySize(plateWidth,plateHeight);
        cardCont.add(namePlate);

        // Dòng 1: Tên bé
        const nameLabel = this.add.text(0, plateY + 15, hero.name, {
          fontFamily: 'Nunito, sans-serif',
          fontSize: '20px',
          fontStyle: '900',
          color: '#5C3D2E',
          align: 'center'
        }).setOrigin(0.5);
        cardCont.add(nameLabel);

        // Dòng 2: Danh hiệu / Tính cách
        const titleLabel = this.add.text(0, plateY + 38, hero.title, {
          fontFamily: 'Nunito, sans-serif',
          fontSize: '16px',
          fontStyle: '800',
          color: '#5C3D2E',
          align: 'center'
        }).setOrigin(0.5);
        cardCont.add(titleLabel);

        // Hiệu ứng thở nhẹ (idle breathing)
        if(!this.reduced)this.tweens.add({
          targets: heroSprite,
          scaleY: heroSprite.scaleY * 1.025,
          duration: 1800 + index * 200,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
      } else {
        // Static384px derivative only: no bulk action packs on the selection screen.
        heroSprite = art(this,0,62,hero.texture,184).setOrigin(.5,1);
        heroSprite.setScale(Math.min(184/heroSprite.height,160/heroSprite.width));
        cardCont.add(heroSprite);
        // Bảng nhãn 'SẮP RA MẮT' cho nhân vật khóa (Đồng bộ kích thước với thẻ active, căn giữa hoàn hảo)
        const plateWidth = cardWidth - 24;
        const plateHeight = 54;
        const plateY = cardHeight / 2 - 52;

        const namePlate=this.add.image(0,plateY+plateHeight/2,'name_suggestion_pill').setDisplaySize(plateWidth,plateHeight);
        cardCont.add(namePlate);

        const lockLabel = this.add.text(0, plateY + plateHeight / 2, 'SẮP RA MẮT', {
          fontFamily: 'Nunito, sans-serif',
          fontSize: '15px',
          fontStyle: '900',
          color: '#5C3D2E',
          align: 'center'
        }).setOrigin(0.5);
        lockLabel.setY(plateY+38);cardCont.add(this.add.text(0,plateY+15,hero.name,{fontFamily:'Nunito',fontSize:'14px',color:'#5C3D2E'}).setOrigin(.5));
        cardCont.add(lockLabel);
      }

      // Xử lý sự kiện Tương tác Chạm / Hover
      bgSprite.on('pointerover', () => {
        if (!this.reduced && !hero.locked && hero.id !== this.selectedHeroId) {
          this.tweens.add({
            targets: cardCont,
            y: -10,
            scale: 1.03,
            duration: 180,
            ease: 'Back.easeOut'
          });
        }
      });

      bgSprite.on('pointerout', () => {
        if (!this.reduced && hero.id !== this.selectedHeroId) {
          this.tweens.add({
            targets: cardCont,
            y: 0,
            scale: 1.0,
            duration: 180,
            ease: 'Sine.easeOut'
          });
        }
      });

      let pressed:{id:number;x:number;y:number}|undefined;bgSprite.on('pointerdown',(p:Phaser.Input.Pointer)=>pressed={id:p.id,x:p.x,y:p.y});
      bgSprite.on('pointerout',()=>pressed=undefined);bgSprite.on('pointerup',(p:Phaser.Input.Pointer)=>{if(pressed?.id===p.id&&Math.hypot(p.x-pressed.x,p.y-pressed.y)*this.scale.displaySize.width/this.scale.width<8)this.handleSelectCard(hero.id);pressed=undefined;});

      const badge=this.add.image(72,-108,'icon_star').setDisplaySize(34,34).setVisible(isSelected&&!hero.locked);cardCont.add(badge);
      this.cardsContainer.add(cardCont);
      this.cardGameObjects.set(hero.id, {
        container: cardCont,
        bgSprite,
        heroSprite,
        badge,
        data: hero
      });
    });

    this.cardsContainer.add(gameButton(this,-820,0,'Trước',()=>this.changePage(-1),this.reduced,180));
    this.cardsContainer.add(gameButton(this,820,0,'Tiếp',()=>this.changePage(1),this.reduced,180));
    // Cập nhật vị trí thẻ được chọn ban đầu
    this.refreshCardsVisual();
  }

  /**
   * Xử lý khi bé chạm chọn một thẻ
   */
  private handleSelectCard(heroId: string): void {
    if(this.starting)return;
    const cardObj = this.cardGameObjects.get(heroId);
    if (!cardObj) return;

    if (cardObj.data.locked) {
      // Thẻ bị khóa: Rung rinh lắc đầu nhẹ nhàng
      soundService.playSoftRetry();
      if(!this.reduced)this.tweens.add({
        targets: cardObj.container,
        angle: { from: -5, to: 5 },
        duration: 80,
        yoyo: true,
        repeat: 3,
        onComplete: () => {
          cardObj.container.setAngle(0);
        }
      });

      // Lời thoại dịu dàng của Nene
      this.hintText.setText('Bạn nhỏ này đang chuẩn bị quà, sẽ sớm gia nhập nhé!');
      soundService.speakPrompt('Bạn nhỏ này đang chuẩn bị quà, sẽ sớm gia nhập cùng chúng mình nhé!');
      return;
    }

    const generation=++this.poseGeneration;this.greetingId=heroId;
    if(!this.reduced){this.poseHero(heroId,'greet','raise');this.time.delayedCall(250,()=>{if(this.poseGeneration===generation)this.poseHero(heroId,'greet','wave');});this.time.delayedCall(650,()=>{if(this.poseGeneration===generation){this.greetingId='';this.poseHero(heroId,'blink','open');}});}
    // Chọn nhân vật kích hoạt
    this.selectedHeroId = heroId;
    soundService.playPop();

    // Squash & Stretch nảy vui nhộn
    if(!this.reduced)this.tweens.add({
      targets: cardObj.container,
      scaleX: 1.15,
      scaleY: 0.88,
      duration: 120,
      yoyo: true,
      ease: 'Quad.easeInOut',
      onComplete: () => {
        cardObj.container.setScale(1.0);
      }
    });

    // Đọc tên nhân vật bằng tiếng Việt
    soundService.speakPrompt(cardObj.data.voiceIntro);
    this.hintText.setText(cardObj.data.tagline);

    // Tự động gợi ý tên mặc định nếu tên hiện tại đang là tên mặc định của bạn cũ
    const oldDefaults:readonly string[] = AVATAR_CATALOG.map(hero=>hero.name);
    if (oldDefaults.includes(this.currentNickname)) {
      this.setNickname(cardObj.data.name);
    }

    this.refreshCardsVisual();
  }

  /**
   * Cập nhật visual thẻ active / default
   */
  private refreshCardsVisual(): void {
    this.cardGameObjects.forEach((cardObj, id) => {
      if (cardObj.data.locked) return;
      cardObj.badge?.setVisible(id===this.selectedHeroId);

      const isSelected = id === this.selectedHeroId;
      if(this.reduced){cardObj.bgSprite.setTexture(isSelected?'avatar_card_selected':'avatar_card_default');cardObj.container.setY(isSelected?-12:0).setScale(1);return;}
      cardObj.bgSprite.setTexture(isSelected ? 'avatar_card_selected' : 'avatar_card_default');

      if (isSelected) {
        cardObj.container.setDepth(5);
        this.tweens.add({
          targets: cardObj.container,
          y: -12,
          duration: 200,
          ease: 'Back.easeOut'
        });
      } else {
        cardObj.container.setDepth(1);
        this.tweens.add({
          targets: cardObj.container,
          y: 0,
          scale: 1.0,
          duration: 200,
          ease: 'Sine.easeOut'
        });
      }
    });
  }

  /**
   * Tạo Khung Nhập Tên & Khay Gợi Ý Nhanh
   */
  private createNameInputSection(): void {
    const { width } = this.scale;

    // 1. Khung Nhập Tên
    this.inputContainer = this.add.container(width / 2, 650).setDepth(10);
    const inputPlate = this.add.image(0, 0, 'name_input_plate')
      .setDisplaySize(720, 96)
      .setInteractive({ useHandCursor: true });

    const labelPrefix = this.add.text(-280, 0, 'Tên Của Bé:', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '24px',
      fontStyle: '800',
      color: '#5C3D2E'
    }).setOrigin(0, 0.5);

    this.nameDisplayText = this.add.text(-120, 0, `${this.currentNickname} |`, {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '28px',
      fontStyle: '900',
      color: '#2E7D32'
    }).setOrigin(0, 0.5);

    this.inputContainer.add([inputPlate, labelPrefix, this.nameDisplayText]);

    // Nhấp vào khung tên để mở trạng thái nhập
    inputPlate.on('pointerdown', () => {
      soundService.playPop();
      this.isTyping = true;
      this.updateCursorState();
    });

    // Nhấp ra ngoài để đóng trạng thái gõ
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const bounds = inputPlate.getBounds();
      if (!bounds.contains(pointer.x, pointer.y)) {
        this.isTyping = false;
        this.updateCursorState();
      }
    });

    // Timer nhấp nháy con trỏ nhập text
    this.cursorBlinkTimer = this.time.addEvent({
      delay: 500,
      loop: true,
      callback: () => {
        this.cursorVisible = !this.cursorVisible;
        this.updateCursorState();
      }
    });

    // 2. Khay Gợi Ý Nhanh (Pills)
    this.pillsContainer = this.add.container(width / 2, 730).setDepth(10);
    const pillWidth = 110;
    const pillHeight = 88;
    const pillGap = 16;
    const pillStartX = -((this.suggestions.length - 1) * (pillWidth + pillGap)) / 2;

    this.suggestions.forEach((name, i) => {
      const px = pillStartX + i * (pillWidth + pillGap);
      const pillCont = this.add.container(px, 0);

      const pillBg = this.add.image(0, 0, 'name_suggestion_pill')
        .setDisplaySize(pillWidth, pillHeight)
        .setInteractive({ useHandCursor: true });

      const pillText = this.add.text(0, -2, name, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '20px',
        fontStyle: '800',
        color: '#5C3D2E',
        align: 'center'
      }).setOrigin(0.5);

      pillCont.add([pillBg, pillText]);

      pillBg.on('pointerover', () => {
        this.tweens.add({ targets: pillCont, scale: 1.08, duration: 120, ease: 'Back.easeOut' });
      });
      pillBg.on('pointerout', () => {
        this.tweens.add({ targets: pillCont, scale: 1.0, duration: 120, ease: 'Sine.easeOut' });
      });
      pillBg.on('pointerdown', () => {
        soundService.playPop();
        this.tweens.add({
          targets: pillCont,
          scaleX: 1.15,
          scaleY: 0.85,
          duration: 80,
          yoyo: true,
          onComplete: () => {
            pillCont.setScale(1.0);
          }
        });
        this.setNickname(`Bé ${name}`);
      });

      this.pillsContainer.add(pillCont);
    });
  }

  private setNickname(name: string): void {
    this.currentNickname = name.trim().slice(0, 15);
    this.updateCursorState();
  }

  private updateCursorState(): void {
    if (this.nameDisplayText) {
      const cursor = (this.isTyping && this.cursorVisible) ? ' |' : '';
      this.nameDisplayText.setText(`${this.currentNickname}${cursor}`);
    }
  }

  /**
   * Lắng nghe bàn phím khi nhập tên
   */
  private setupKeyboardInput(): void {
    if (!this.input.keyboard) return;

    this.input.keyboard.on('keydown', (event: KeyboardEvent) => {
      if(this.starting)return;
      if(!this.isTyping&&event.key==='ArrowRight'){this.changePage(1);return;}if(!this.isTyping&&event.key==='ArrowLeft'){this.changePage(-1);return;}if(!this.isTyping&&event.key!=='Enter')return;
      if (event.key === 'Backspace') {
        if (this.currentNickname.length > 0) {
          this.setNickname(this.currentNickname.slice(0, -1));
          soundService.playPop();
        }
      } else if (event.key === 'Enter') {
        this.isTyping = false;
        this.updateCursorState();
        this.handleStartAdventure();
      } else if (event.key.length === 1 && this.currentNickname.length < 15) {
        // Chỉ nhận ký tự chữ hoặc số hoặc khoảng trắng
        if (/^[\p{L}\p{N}\s]$/u.test(event.key)) {
          this.setNickname(this.currentNickname + event.key);
          soundService.playPop();
        }
      }
    });
  }

  /**
   * Tạo Nút Lớn 3D Xanh Lá "BẮT ĐẦU KHÁM PHÁ"
   */
  private createCtaButton(): void {
    const { width } = this.scale;
    this.ctaButtonContainer = this.add.container(width / 2, 860).setDepth(15);

    const ctaBg = this.add.image(0, 0, 'cta_green_plate')
      .setDisplaySize(380, 88)
      .setInteractive({ useHandCursor: true });

    const ctaText = this.add.text(0, -3, 'BẮT ĐẦU KHÁM PHÁ', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '30px',
      fontStyle: '900',
      color: '#FFFFFF',
      align: 'center'
    }).setOrigin(0.5);
    ctaText.setStroke('#33691E', 5);
    ctaText.setShadow(0, 4, 'rgba(0,0,0,0.3)', 2);

    this.ctaButtonContainer.add([ctaBg, ctaText]);

    // Squash & Stretch khi hover / click
    ctaBg.on('pointerover', () => {
      this.tweens.add({ targets: this.ctaButtonContainer, scale: 1.05, duration: 150, ease: 'Back.easeOut' });
    });

    ctaBg.on('pointerout', () => {
      this.tweens.add({ targets: this.ctaButtonContainer, scale: 1.0, duration: 150, ease: 'Sine.easeOut' });
    });

    ctaBg.on('pointerup', () => {
      if(this.starting)return;if(this.reduced){this.handleStartAdventure();return;}
      this.tweens.add({
        targets: this.ctaButtonContainer,
        scaleX: 0.95,
        scaleY: 0.92,
        duration: 80,
        yoyo: true,
        onComplete: () => {
          this.handleStartAdventure();
        }
      });
    });
  }

  /**
   * Lưu hồ sơ và bắt đầu hành trình
   */
  private async handleStartAdventure(): Promise<void> {
    if(this.starting||!isSelectableAvatar(this.selectedHeroId))return;
    if(gameApi.getSavedProfiles().length >= 3){
      this.starting = false;
      this.scene.restart({newProfile:false});
      return;
    }
    this.starting=true;
    soundService.playFanfare();

    // 1. Lưu hồ sơ bé vào LocalStorage và đồng bộ API (Quy tắc 6 Character Continuity)
    const finalNickname = this.currentNickname.trim() || 'Bé Yêu';
    try{await gameApi.createProfile(this.selectedHeroId, finalNickname);}catch(error){this.starting=false;this.hintText.setText(error instanceof Error?error.message:'Chưa lưu được bạn chơi.');return;}
    if(!this.sys.isActive())return;this.heroBlink?.remove();

    // 2. Giọng đọc Nene chúc mừng
    soundService.speakPrompt(`Tuyệt vời! Chúng mình cùng ${finalNickname} lên đường nào!`);

    // 3. Hiệu ứng hạt sao bùng nổ chúc mừng
    if(!this.reduced)this.playCelebrationBurst();

    // 4. Chuyển cảnh sang Màn 02 (Bản Đồ Thế Giới - WorldMapScene)
    this.time.delayedCall(1200, () => {
      const nextScene = 'WorldMapScene';
      if (this.scene.manager.keys[nextScene]) {
        this.scene.start(nextScene);
      } else {
        // Nếu WorldMapScene chưa có trong Phase 1 build hiện tại: hiển thị thông báo sẵn sàng
        this.hintText.setText(`Đã tạo hồ sơ cho ${finalNickname} thành công! Đang mở thế giới toán...`);
        this.time.delayedCall(1500, () => {
          this.scene.start('HomeLandingScene');
        });
      }
    });
  }

  /**
   * Hiệu ứng vỡ òa chúc mừng
   */
  private playCelebrationBurst(): void {
    const { width } = this.scale;
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const dist = Phaser.Math.Between(80, 220);
      const star = this.add.image(width / 2, 860, 'chibi_star_sparkle')
        .setDisplaySize(24, 24)
        .setDepth(25);

      this.tweens.add({
        targets: star,
        x: width / 2 + Math.cos(angle) * dist,
        y: 860 + Math.sin(angle) * dist,
        alpha: { from: 1, to: 0 },
        scale: { from: 1.2, to: 0.2 },
        duration: 800,
        ease: 'Cubic.easeOut',
        onComplete: () => {
          star.destroy();
        }
      });
    }
  }

  /**
   * Cập nhật vị trí khi co giãn màn hình
   */
  private handleResize(): void {
    this.updateBackgroundSize();
    const { width } = this.scale;
    if (this.backButtonContainer) {
      const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)));
      this.backButtonContainer.setPosition(safeX, 110);
    }
    if (this.topSignContainer) this.topSignContainer.setX(width / 2);
    if (this.cardsContainer) this.cardsContainer.setX(width / 2);
    if (this.inputContainer) this.inputContainer.setX(width / 2);
    if (this.pillsContainer) this.pillsContainer.setX(width / 2);
    if (this.ctaButtonContainer) this.ctaButtonContainer.setX(width / 2);
  }

  private restartRoster(){
    // Safari toolbar/viewport updates may emit resize without changing game dimensions.
    // Never restart/preload a saved-profile screen in response to those events.
    if(!this.sys.isActive())return;
    this.updateBackgroundSize();
    const width=this.scale.width;
    const safeX=Math.round(Math.max(90,Math.min(220,(width-1920)*.15+90)));
    this.backButtonContainer?.setPosition(safeX,110);
    if(this.rosterRoot){this.rosterRoot.x=(width-this.rosterWidth)/2;}
  }
  private drawRoster(){
    const {width}=this.scale,cx=width/2,profiles=gameApi.getSavedProfiles();
    if (profiles.length === 0) {
      this.scene.restart({newProfile:true});
      return;
    }
    const previous=new Set(this.children.list);this.rosterWidth=width;
    this.add.text(cx,190,'CÙNG BẠN CHƠI TIẾP',{fontFamily:'Nunito',fontSize:'44px',fontStyle:'bold',color:'#5C3D2E'}).setOrigin(.5);
    profiles.forEach((p,index)=>{const x=cx+(index-(profiles.length-1)/2)*420;
      this.add.image(x,500,'avatar_card_default').setDisplaySize(370,510);
      framedArt(this,x,535,p.chosenAvatarId+'_blink','open',245).setOrigin(.5,1);
      this.add.text(x,575,p.nickname,{fontFamily:'Nunito',fontSize:'32px',fontStyle:'bold',color:'#5C3D2E',align:'center',wordWrap:{width:280}}).setOrigin(.5);
      this.add.text(x,670,`${p.completedLevels.length} màn đã chơi · ${p.totalStars} sao
${p.totalAcorns} hạt sồi`,{fontFamily:'Nunito',fontSize:'25px',color:'#5C3D2E',align:'center'}).setOrigin(.5);
      gameButton(this,x,825,'Chơi tiếp',()=>this.continueProfile(p.childId),this.reduced,320);
      gameButton(this,x,950,'Xóa bạn này',()=>this.confirmDelete(p.childId,p.nickname),this.reduced,280);
    });
    const guests=gameApi.getImportCandidates();if(guests.length)gameButton(this,290,110,'Bạn trên máy',()=>this.chooseImport(),this.reduced,320);
    this.add.text(cx,1030,this.rosterMessage||(profiles.length>=3?'Đã đủ 3 bạn. Xóa một bạn để thêm nhé.':'Mỗi bạn có một hành trình riêng.'),{fontFamily:'Nunito',fontSize:'25px',color:'#5C3D2E',align:'center'}).setOrigin(.5);
    gameButton(this,width-230,110,'Thêm bạn chơi',()=>{if(this.rosterBusy)return;if(profiles.length>=3){this.rosterMessage='Đã đủ 3 bạn. Xóa một bạn để thêm nhé.';this.scene.restart({newProfile:false});return;}this.scene.restart({newProfile:true});},this.reduced,320).setAlpha(profiles.length>=3?.5:1);
    const objects=this.children.list.filter(object=>!previous.has(object));
    this.rosterRoot=this.add.container(0,0,objects);
  }
  private chooseImport(){
    if(this.rosterBusy)return;this.rosterBusy=true;const generation=this.poseGeneration;const {width,height}=this.scale;
    const shade=this.add.rectangle(width/2,height/2,width,height,0x2b1810,.65).setInteractive().setDepth(90),group=this.add.container(width/2,height/2).setDepth(100);
    group.add(this.add.image(0,0,'wooden_sign').setDisplaySize(1180,900).setInteractive());
    group.add(this.add.text(0,-230,'Đưa hành trình lên tài khoản?\nSao, sồi được tính lại từ lịch sử câu trả lời.\nTủ đồ và bản trên máy vẫn được giữ riêng.',{fontFamily:'Nunito',fontSize:'29px',color:'#5C3D2E',wordWrap:{width:880},align:'center'}).setOrigin(.5));
    const message=this.add.text(0,330,'',{fontFamily:'Nunito',fontSize:'26px',color:'#5C3D2E',wordWrap:{width:800},align:'center'}).setOrigin(.5);group.add(message);
    gameApi.getImportCandidates().forEach((p,i)=>group.add(gameButton(this,0,-70+i*110,'Chuyển '+p.nickname,()=>{if(group.getData('busy'))return;group.setData('busy',true);void gameApi.importGuest(p.childId).then(()=>{if(generation===this.poseGeneration&&this.sys.isActive())this.scene.restart();}).catch(error=>{if(generation!==this.poseGeneration||!this.sys.isActive())return;group.setData('busy',false);message.setText(error instanceof Error?error.message:'Chưa chuyển được.');});},true,640)));
    group.add(gameButton(this,0,420,'Giữ trên máy',()=>{this.rosterBusy=false;group.destroy(true);shade.destroy();},true,400));
  }
  private confirmDelete(childId:string,nickname:string){
    if(this.rosterBusy)return;this.rosterBusy=true;const generation=this.poseGeneration;const {width,height}=this.scale;
    const shade=this.add.rectangle(width/2,height/2,width,height,0x2b1810,.65).setInteractive().setDepth(90),group=this.add.container(width/2,height/2).setDepth(100);
    const panel=this.add.image(0,0,'wooden_sign').setDisplaySize(1050,650).setInteractive();group.add(panel);
    group.add(this.add.text(0,-70,`Xóa ${nickname}?
Xóa cả tiến trình của bạn này.`,{fontFamily:'Nunito',fontSize:'34px',color:'#5C3D2E',align:'center',wordWrap:{width:800}}).setOrigin(.5));
    const cancel=gameButton(this,-240,145,'Giữ lại',()=>{this.rosterBusy=false;group.destroy(true);shade.destroy();},true,320),remove=gameButton(this,240,145,'Xóa tiến trình',()=>{if(remove.getData('busy'))return;remove.setData('busy',true);void gameApi.deleteProfile(childId).then(()=>{if(generation===this.poseGeneration&&this.sys.isActive())this.scene.restart();}).catch(error=>{if(generation!==this.poseGeneration||!this.sys.isActive())return;this.rosterBusy=false;group.destroy(true);shade.destroy();this.add.text(width/2,1000,error instanceof Error?error.message:'Chưa xóa được.',{fontFamily:'Nunito',fontSize:'26px',color:'#5C3D2E'}).setOrigin(.5);});},true,320);group.add([cancel,remove]);
  }
  private cardHeroPose(id:string,action:'blink'|'greet',frame:string){
    const height=AVATAR_CATALOG.slice(0,3).some(hero=>hero.id===id)?202:184;
    const image=framedArt(this,0,62,id+'_selection_'+action,frame,height).setOrigin(.5,1);
    image.setScale(Math.min(height/image.height,160/image.width));
    return image;
  }
  private poseHero(id:string,action:'blink'|'greet',frame:string){const card=this.cardGameObjects.get(id);if(!card?.heroSprite||!card.container.active)return;this.tweens.killTweensOf(card.heroSprite);card.heroSprite.destroy();card.heroSprite=this.cardHeroPose(id,action,frame);card.container.addAt(card.heroSprite,1);if(!this.reduced&&action==='blink'&&frame==='open')this.tweens.add({targets:card.heroSprite,scaleY:card.heroSprite.scaleY*1.025,duration:1800,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});}
  private changePage(delta:number){if(this.starting)return;this.page=(this.page+delta+2)%2;this.poseGeneration++;this.greetingId='';this.cardGameObjects.forEach(card=>{if(card.heroSprite)this.tweens.killTweensOf(card.heroSprite);this.tweens.killTweensOf(card.container);});this.cardsContainer.destroy(true);this.cardGameObjects.clear();this.createCharacterCards();}
  shutdown(): void {
    this.heroBlink?.remove();this.poseGeneration++;soundService.stopVoice();
    this.input.off('pointerdown');this.cursorBlinkTimer?.remove();
    this.scale.off('resize', this.handleResize, this);
    if (this.input.keyboard) {
      this.input.keyboard.off('keydown');
    }
  }
}
