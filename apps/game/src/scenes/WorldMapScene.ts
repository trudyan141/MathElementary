import {PATH_TRAIL_STYLE} from '../ui/pathTrailStyle';
import {drawRiverMapTrail} from '../ui/riverMapTrail';
import {regionMapSnapshots} from '../services/regionMapSnapshot';
import {AUTHORED_MAP_REGIONS,RIVER_MAP_ASSETS,isAuthoredMapRegion,MAP_PREDECESSORS,type AuthoredMapRegionId,type RegionMapConfig} from '../../../../packages/shared-types/src/region-map';
import type {RegionMapSnapshot} from '../../../../packages/shared-types/src/region-map-snapshot';
import {createPathNode,footAnchoredMapActor} from '../ui/pathNode';
import {additionReveal,ADDITION_REVEAL_ART} from '../ui/additionReveal';
import { GAME_TITLE } from '../../../../packages/shared-types/src/branding';
import { prefetchMapView } from '../services/mapPrefetch';
import { loadShared,art,framedArt,gameButton,HERO_IDS } from '../ui/gameplayArt';
import { prefersReducedMotion } from '../services/preferences';
import { AUTHOR_EASTER_EGG_ART, UnbuiltIslandTaps, showAuthorEasterEgg } from '../ui/authorEasterEgg';
import { hasIslandEasterEggAccess, islandUnlockRevealKey } from '../../../../packages/shared-types/src/island-easter-egg';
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
import {requestPractice,savedPractice} from '../services/practiceSession';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import seed from '../../../../docs/seed-levels-phase1.json';
import { FOREST_CATALOG, getActiveCatalog, setDynamicCatalog, layoutPath, levelAccess, resumeRegion, resolveFocus, pathWidth, scrollForNode, hopPoint, blueprintForLevel, type LevelStepData, type LevelAccess } from '../models/regionPath';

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

interface LevelNodeView {
  container: Phaser.GameObjects.Container;
  stepDisc: Phaser.GameObjects.Image;
  numberText: Phaser.GameObjects.Text;
  glow: Phaser.GameObjects.Image;
  badge: Phaser.GameObjects.Image;
  lock: Phaser.GameObjects.Image;
  hit: Phaser.GameObjects.Zone;
  access: LevelAccess;
}

export class WorldMapScene extends Phaser.Scene {
  private unbuiltIslandTaps = new UnbuiltIslandTaps();
  private closeAuthorEasterEgg?: () => void;
  private optimisticIslands=new Set<string>();
  private pendingIslandEntry?:string;
  private islandTapQueue: Promise<void> = Promise.resolve();
  private rightNavigation?: Phaser.GameObjects.Container;
  // State
  private currentView: 'world-overview' | 'region-level-path' = 'world-overview';
  private chosenAvatarKey: string = '';
  private childNickname: string = 'Bé Yêu';
  private totalStars: number = 0;
  private totalAcorns: number = 0;
  private currentLevelId: string = 'nf_001';
  private selectedRegionId = 'number_forest';
  private resumeFromProfile = false;
  private finishAdditionReveal?:()=>void;
  private finishRiverReveal?:()=>void;
  private pendingManagedOverview=false;
  private completedLevels: string[] = [];

  // Containers
  private overviewContainer!: Phaser.GameObjects.Container;
  private pathContainer!: Phaser.GameObjects.Container;
  private hudContainer!: Phaser.GameObjects.Container;

  // View A Components
  private overviewBg!: Phaser.GameObjects.Image;
  private realmTitle!: Phaser.GameObjects.Text;
  private realmSubtitle!: Phaser.GameObjects.Text;
  private overviewHero!: Phaser.GameObjects.Image;
  private overviewNene!: Phaser.GameObjects.Image;
  private regionGroups: { group: Phaser.GameObjects.Container; region: RegionData }[] = [];

  // View B Components
  private pathBg?: Phaser.GameObjects.Image;
  private pathHero!: Phaser.GameObjects.Image;
  private pathNene!: Phaser.GameObjects.Image;
  private pathScrollX: number = 0;
  private minScrollX: number = 0;
  private maxScrollX: number = 0;
  private isDraggingPath: boolean = false;

  // Top HUD Components
  private topBarContainer!: Phaser.GameObjects.Container;
  private starText!: Phaser.GameObjects.Text;
  private acornText!: Phaser.GameObjects.Text;
  private backButtonContainer!: Phaser.GameObjects.Container;
  private avatarMaskShape?: Phaser.GameObjects.Graphics;

  // Danh sách Text cần cập nhật khi Font nạp xong
  private gameTexts: Phaser.GameObjects.Text[] = [];

  private forestLevels: LevelStepData[] = [];
  private levelNodes = new Map<string, LevelNodeView>();
  private pathActors!: Phaser.GameObjects.Container;
  private pathShadow!: Phaser.GameObjects.Graphics;
  private heroBody!: Phaser.GameObjects.Container;
  private neneBody!: Phaser.GameObjects.Container;
  private isMovingHero = false;
  private fastTrack = false;
  private reducedMotion = false;
  private viewTransitioning = false;
  private pendingCatalogApply?: () => void;
  private pendingMapApplies=new Map<AuthoredMapRegionId,()=>void>();
  private pendingIslandPermissionApply?: () => void;
  private finishViewTransition?: () => void;
  private viewFade?: Phaser.Tweens.Tween;
  private islandHopping = false;
  private builtViews = new Set<string>();
  private pathBuiltForRegion = '';
  private viewEpoch = 0;
  private pathWidth = 0;
  private bgPanels: Phaser.GameObjects.Image[] = [];
  private bgPanelWidth = 2880;
  private gesture?: { id: number; x: number; y: number; scroll: number; dragged: boolean; levelId?: string };
  private motionEpoch = 0;
  private leavingLevel = false;
  private pathNotice!: Phaser.GameObjects.Text;
  private catalogLoading = true;
  private mapSnapshots:Partial<Record<AuthoredMapRegionId,RegionMapSnapshot>>={};
  private mapAvailable:Partial<Record<AuthoredMapRegionId,boolean>>={};
  private mapRequests:Partial<Record<AuthoredMapRegionId,number>>={};
  private mapSnapshot(regionId:string){return isAuthoredMapRegion(regionId)?this.mapSnapshots[regionId]:undefined;}
  private pendingOverviewRefresh=false;
  private defaultAuthoredBackground(regionId:string){return regionId==='time_castle'?'time_castle_path_tile_v1':regionId==='measurement_mountain'?'measurement_mountain_path_tile_v2':regionId==='shape_city'?'shape_city_path_tile_v2':'subtraction_river_path_tile_v5';}
  private authoredConfig():RegionMapConfig|undefined{return this.mapSnapshot(this.selectedRegionId)?.map?.config;}
  private layoutLevels(){return layoutPath(getActiveCatalog(this.selectedRegionId),this.scale.height,this.selectedRegionId,this.authoredConfig());}
  private riverPlayable(regionId:AuthoredMapRegionId='subtraction_river'){const snapshot=this.mapSnapshot(regionId);return !!snapshot?.released&&!!snapshot.map&&snapshot.levels.filter(p=>p.isBoss).length===1&&snapshot.levels.filter(p=>!p.isBoss).length>=10;}
  private isRiverUnlocked(regionId:AuthoredMapRegionId='subtraction_river'){if(!gameApi.isMapAvailable(regionId))return false;const profile=gameApi.getProfile();return this.riverPlayable(regionId)&&(profile.isFastTrackEnabled||hasIslandEasterEggAccess(profile,regionId)||profile.islandEasterEgg?.parentOverride!==false&&this.optimisticIslands.has(regionId)||gameApi.getCachedLearningCatalog(MAP_PREDECESSORS[regionId]).some(level=>level.isBoss&&profile.completedLevels.includes(level.levelId)));}


  // 6 Hòn Đảo Vùng Đất Đại lục Lớp 1 (Kích thước chuẩn không bị cắt clip)
  private readonly worldRegions: RegionData[] = [
    {
      id: 'number_forest',
      nameVi: 'RỪNG SỐ HỌC',
      textureKey: 'island_number_forest',
      relX: 0.22,
      relY: 0.36,
      width: 380,
      height: 420,
      isActive: true
    },
    {
      id: 'addition_village',
      nameVi: 'LÀNG PHÉP CỘNG',
      textureKey: 'island_addition_village',
      relX: 0.50,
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
      relX: 0.78,
      relY: 0.35,
      width: 380,
      height: 332,
      isActive: false,
      hintLockedVi: 'Bé hoàn thành boss Làng Phép Cộng để khám phá Sông Phép Trừ nhé!'
    },
    {
      id: 'shape_city',
      nameVi: 'PHỐ HÌNH KHỐI',
      textureKey: 'island_shape_city',
      relX: 0.22,
      relY: 0.74,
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
      hintLockedVi: 'Con chinh phục Đỉnh Núi Đo Lường để đến Lâu Đài Thời Gian nhé!'
    }
  ];

  constructor() {
    super({ key: 'WorldMapScene' });
  }

  private queueMapAssets(view: 'world-overview' | 'region-level-path'): string[] {
    const required: string[] = ['quest_mailbox','cta_play_plate','wardrobe_navigation','pause_gear'];
    const image = (key: string, url: string) => { required.push(key); if (!this.textures.exists(key)) this.load.image(key, url); };
    loadShared(this,['quest_mailbox','cta_play_plate','wardrobe_navigation','pause_gear']);const chosen=gameApi.getChosenAvatarId();if(view==='region-level-path'&&HERO_IDS.includes(chosen as typeof HERO_IDS[number])){loadShared(this,[chosen+'_closet_turn',chosen+'_jump_land']);required.push(chosen+'_closet_turn',chosen+'_jump_land');}
    const orchardKeys=view==='world-overview'?ADDITION_REVEAL_ART:[];
    loadShared(this,orchardKeys);required.push(...orchardKeys);
    // 1. Tải nền biển nước pastel và con đường rừng cuộn ngang
    if (view === 'world-overview') image('02_world_overview_bg', 'assets/phase1/backgrounds/02/world-overview.png');
    // Optional surprise art must never prevent the map from opening on load failure.
    if (view === 'world-overview') loadShared(this, AUTHOR_EASTER_EGG_ART);
    if (view === 'region-level-path') {
      if(isAuthoredMapRegion(this.selectedRegionId)){const key=this.authoredConfig()?.backgroundAssetId||this.defaultAuthoredBackground(this.selectedRegionId);const asset=RIVER_MAP_ASSETS[key];if(asset)image(key,asset.path);}
      else if (this.selectedRegionId === 'addition_village') image('02_addition_village_path_bg', 'assets/phase-03/addition-village-path-tile.png');
      else image('02_forest_path_panoramic_bg', 'assets/phase1/backgrounds/02/forest-path-panoramic.webp');
    }

    // Load both states from the same landmark inventory before any normal/optimistic unlock.
    if(view==='world-overview')for(const region of this.worldRegions){
      const file=region.textureKey.replaceAll('_','-');
      image(region.textureKey,'assets/phase1/props/nature/'+file+'.png');
      if(region.id!=='number_forest')image(region.textureKey+'_gray','assets/phase1/derivatives/'+file+'-gray-v1.png');
    }

    // 3. Tải Top Bar & UI Props Chibi
    image('hud_top_bar', 'assets/shared/props/ui/hud-top-bar.png');
    image('icon_star', 'assets/shared/props/ui/icon-star.png');
    image('icon_acorn', 'assets/shared/props/ui/icon-acorn.png');
    if (view === 'world-overview') image('cloud_modular', 'assets/shared/props/nature/cloud-modular.png');
    image('wooden_lock_small', 'assets/shared/props/ui/wooden-lock-small.png');
    if (view === 'region-level-path') image('path_step_node', 'assets/shared/props/ui/path-step-node.png');
    if (view === 'region-level-path') image('boss_flag_marker', 'assets/shared/props/ui/boss-flag-marker.png');
    image('close_button', 'assets/shared/props/ui/close-button.png');
    image('wooden_sign', 'assets/shared/props/ui/wooden-sign.png');

    // 4. Tải Chibi VFX (Sao Chibi và Hào quang ấm)
    image('chibi_star_sparkle', 'assets/shared/fx/chibi-star-sparkle.png');
    image('chibi_soft_glow', 'assets/shared/fx/chibi-soft-glow.png');

    // 5. Tải nhân vật Chibi và Sóc Nene
    if(HERO_IDS.includes(chosen as typeof HERO_IDS[number])){loadShared(this,[chosen]);required.push(chosen);}
    image('nene_idle', 'assets/shared/characters/nene/nene-idle.png');
    if (view === 'world-overview') image('nene_wave', 'assets/shared/characters/nene/nene-wave.png');
    return required;
  }

  init(data: { view?: 'world-overview' | 'region-level-path'; regionId?: string; resume?: boolean } = {}) {
    this.closeAuthorEasterEgg?.();
    this.unbuiltIslandTaps.reset();
    this.optimisticIslands.clear();
    this.pendingIslandEntry=undefined;
    this.currentView = data.view || 'world-overview';
    this.resumeFromProfile = Boolean(data.resume);
    this.selectedRegionId = data.regionId || resumeRegion(gameApi.getProfile());
    const params = new URLSearchParams(window.location.search);
    if (params.get('view') === 'path' || params.get('scene') === '02_path') this.currentView = 'region-level-path';
    this.builtViews.clear(); this.viewEpoch++;
    for(const regionId of AUTHORED_MAP_REGIONS){this.mapRequests[regionId]=(this.mapRequests[regionId]||0)+1;this.mapSnapshots[regionId]=regionMapSnapshots.peek(regionId)||undefined;}
    this.mapAvailable={};this.pendingOverviewRefresh=false;
    this.overviewBg = this.realmTitle = this.realmSubtitle = undefined as never;
    this.pathActors = this.heroBody = this.neneBody = this.pathShadow = undefined as never;
  }
  preload(): void { this.queueMapAssets(this.currentView); }

  create(data: { view?: 'world-overview' | 'region-level-path' } = {}): void {
    this.leavingLevel = false;
    this.catalogLoading = true;
    const { width } = this.scale;
    this.viewTransitioning = false;
    this.pendingCatalogApply = undefined;this.pendingMapApplies.clear();
    this.pendingIslandPermissionApply = undefined;
    this.input.enabled = true;
    this.islandHopping = false;
    this.isMovingHero = false;
    this.gesture = undefined;
    this.gameTexts = [];
    this.regionGroups = [];
    this.levelNodes.clear();
    this.reducedMotion = prefersReducedMotion();
    const cached=gameApi.getCachedLearningCatalog(this.selectedRegionId);
    const initial=!gameApi.isMapAvailable(this.selectedRegionId)?[]:isAuthoredMapRegion(this.selectedRegionId)?(this.isRiverUnlocked(this.selectedRegionId)?this.mapSnapshot(this.selectedRegionId)?.levels||[]:[]):cached.length?cached:this.selectedRegionId==='number_forest'?seed.levels:[];
    setDynamicCatalog(initial.map(level=>({levelId:level.levelId,order:level.order,nameVi:level.nameVi,isBoss:Boolean(level.isBoss)})),initial,this.selectedRegionId);
    this.forestLevels = this.layoutLevels();

    // 1. Đồng bộ thông tin nhân vật từ hồ sơ bé (Character Continuity Guarantee)
    const profile = gameApi.getProfile();
    this.chosenAvatarKey = profile.chosenAvatarId;
    if (!this.chosenAvatarKey || !this.textures.exists(this.chosenAvatarKey)) {
      this.scene.start('CharacterSelectScene', { newProfile: false });
      return;
    }
    this.fastTrack = profile.isFastTrackEnabled;
    this.childNickname = profile.nickname || 'Bé Bo';
    this.totalStars = profile.totalStars || 0;
    this.totalAcorns = profile.totalAcorns || 0;
    this.currentLevelId = profile.currentLevel || 'nf_001';
    this.completedLevels = profile.completedLevels || [];

    // 2. Tạo Containers
    this.overviewContainer = this.add.container(0, 0).setDepth(1);
    this.pathContainer = this.add.container(0, 0).setDepth(2);
    this.hudContainer = this.add.container(0, 0).setDepth(30);

    // 3. Khởi tạo các View
    const required = this.queueMapAssets(this.currentView);
    if (required.some(key => !this.textures.exists(key))) {
      gameButton(this, width / 2, this.scale.height / 2, 'Thử lại', () => this.scene.restart({view: this.currentView,regionId:this.selectedRegionId}), true); return;
    }
    this.buildView(this.currentView);
    this.createTopHUD();
    void this.refreshCatalogAndPath();
    {const epoch=this.viewEpoch;void gameApi.refreshMapAvailability().then(changed=>{
      if(!changed||epoch!==this.viewEpoch||!this.sys.isActive())return;
      this.refreshManagedOverview();
      if(isAuthoredMapRegion(this.selectedRegionId))void this.refreshRiverMap(this.selectedRegionId);
      if(this.currentView==='region-level-path'&&!gameApi.isMapAvailable(this.selectedRegionId)){setDynamicCatalog([],[],this.selectedRegionId);this.forestLevels=[];this.rebuildPath();}
    });}
    for(const regionId of AUTHORED_MAP_REGIONS){
      if(this.currentView!=='world-overview'&&this.selectedRegionId!==regionId)continue;
      const epoch=this.viewEpoch;
      const refresh=()=>{if(epoch===this.viewEpoch&&this.sys.isActive()){this.refreshRiverOverview();if(this.selectedRegionId===regionId)void this.refreshRiverMap(regionId);}};
      void gameApi.getLearningCatalog(MAP_PREDECESSORS[regionId],refresh).then(refresh).catch(()=>{});
      void this.refreshRiverMap(regionId);
    }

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
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.shutdown, this);
    void this.refreshIslandPermissions();
    this.time.addEvent({delay:30_000,loop:true,callback:()=>void this.refreshIslandPermissions()});
    window.addEventListener('focus',this.onIslandPermissionFocus);
    prefetchMapView(this, this.currentView, this.selectedRegionId);

    // Giọng đọc lời chào dịu êm của Sóc Nene
    this.time.delayedCall(600, () => {
      if (this.closeAuthorEasterEgg) return;
      if (this.currentView === 'world-overview') {
        soundService.speakPrompt(`Chào mừng bé đến với ${GAME_TITLE}! Hãy chạm vào Rừng Số Học nhé!`);
      } else {
        soundService.speakPrompt('Cùng bạn nhỏ bước vào trạm chơi tiếp theo nào!');
      }
    });
  }

  private buildView(view: 'world-overview' | 'region-level-path') {
    if (this.builtViews.has(view)) return;
    if (view === 'world-overview') this.createWorldOverviewView(); else this.createForestPathView();
    this.builtViews.add(view);
    if (view === 'region-level-path' && this.currentView === view) this.savePathFocus();
  }
  private ensureView(view: 'world-overview' | 'region-level-path', done: () => void) {
    if (view === 'region-level-path' && this.builtViews.has(view) && this.pathBuiltForRegion !== this.selectedRegionId) {
      this.tweens.killTweensOf(this.pathContainer.list);
      this.pathContainer.removeAll(true);
      this.gameTexts = this.gameTexts.filter(text => text.active);
      this.levelNodes.clear();
      this.builtViews.delete(view);
    }
    if (this.builtViews.has(view)) { done(); return; }
    this.viewTransitioning = true;
    const epoch = this.viewEpoch;
    const required = this.queueMapAssets(view);
    const finish = () => {
      if (epoch !== this.viewEpoch || !this.sys.isActive()) return;
      this.viewTransitioning = false;
      if (required.some(key => !this.textures.exists(key))) {
        soundService.speakPrompt('Chưa tải đủ hình. Bé chạm lại để thử nhé.'); return;
      }
      if (view === 'region-level-path') {
        this.forestLevels = this.layoutLevels();
      }
      this.buildView(view); done();
    };
    if (this.load.list.size === 0) finish();
    else { this.load.once('complete', finish); this.load.start(); }
  }

  private async refreshCatalogAndPath(): Promise<void> {
    if(isAuthoredMapRegion(this.selectedRegionId)){await this.refreshRiverMap(this.selectedRegionId);return;}
    try {
      const regionId = this.selectedRegionId;
      this.catalogLoading = true;
      const epoch=this.viewEpoch;
      const apply=(levels:any[])=>{
        if (regionId !== this.selectedRegionId || epoch!==this.viewEpoch || !this.sys.isActive()) return;
        // Catalog rebuilds destroy path tweens; wait until the view fade releases input.
        if (this.viewTransitioning) {
          this.pendingCatalogApply = () => apply(levels);
          return;
        }
        this.catalogLoading = false;
        const source = gameApi.isMapAvailable(regionId)?levels:[];
        if (Array.isArray(source)) {
          const catalog = source.map((lvl: any) => ({
            levelId: lvl.levelId,
            order: lvl.order,
            nameVi: lvl.nameVi,
            isBoss: Boolean(lvl.isBoss),
          }));
          setDynamicCatalog(catalog, levels,regionId);
          this.forestLevels = this.layoutLevels();
          if (this.currentView === 'region-level-path' && this.builtViews.has('region-level-path')) {
            this.cancelPathMotion();
            this.tweens.killTweensOf(this.pathContainer.list);
            this.pathContainer.removeAll(true);
            this.gameTexts = this.gameTexts.filter(text => text.active);
            this.levelNodes.clear();
            this.createForestPathView();
          }
        }
        };
      const levels=await gameApi.getLearningCatalog(regionId,apply);apply(levels);
    } catch {
      this.catalogLoading=false;
    }
  }
  private rebuildPath(){
    if(!this.builtViews.has('region-level-path'))return;
    this.cancelPathMotion();this.tweens.killTweensOf(this.pathContainer.list);this.pathContainer.removeAll(true);
    this.gameTexts=this.gameTexts.filter(text=>text.active);this.levelNodes.clear();this.createForestPathView();
  }
  private refreshManagedOverview(){
    if(this.viewTransitioning||this.islandHopping||this.finishRiverReveal||this.finishAdditionReveal){this.pendingManagedOverview=true;return;}
    this.pendingManagedOverview=false;
    if(this.builtViews.has('world-overview')){this.overviewContainer.removeAll(true);this.gameTexts=this.gameTexts.filter(text=>text.active);this.createWorldOverviewView();this.pauseView(this.overviewContainer,this.currentView!=='world-overview');}
  }
  private refreshRiverOverview(){
    if(!this.sys.isActive())return;
    const available=Object.fromEntries(AUTHORED_MAP_REGIONS.map(region=>[region,Boolean(this.isRiverUnlocked(region))]));
    if(AUTHORED_MAP_REGIONS.every(region=>available[region]===this.mapAvailable[region]))return;
    if(this.viewTransitioning||this.islandHopping||this.finishRiverReveal||this.finishAdditionReveal){this.pendingOverviewRefresh=true;return;}
    this.mapAvailable=available;this.pendingOverviewRefresh=false;
    if(this.builtViews.has('world-overview')){
      this.tweens.killTweensOf(this.overviewContainer.list);
      this.overviewContainer.removeAll(true);this.gameTexts=this.gameTexts.filter(text=>text.active);this.createWorldOverviewView();
      this.pauseView(this.overviewContainer,this.currentView!=='world-overview');
    }
  }
  private async refreshRiverMap(regionId:AuthoredMapRegionId='subtraction_river'){
    const epoch=this.viewEpoch,request=this.mapRequests[regionId]=(this.mapRequests[regionId]||0)+1,childId=gameApi.getProfile().childId;
    const alive=()=>epoch===this.viewEpoch&&request===this.mapRequests[regionId]&&childId===gameApi.getProfile().childId&&this.sys.isActive();
    const apply=(snapshot:RegionMapSnapshot)=>{
      if(!alive())return;
      if(this.viewTransitioning||this.islandHopping||this.isMovingHero){this.pendingMapApplies.set(regionId,()=>apply(snapshot));return;}
      this.mapSnapshots[regionId]=snapshot;this.refreshRiverOverview();
      if(this.selectedRegionId!==regionId)return;
      this.catalogLoading=false;
      const levels=this.isRiverUnlocked(regionId)?snapshot.levels:[];
      setDynamicCatalog(levels.map(level=>({levelId:level.levelId,order:level.order,nameVi:level.nameVi,isBoss:level.isBoss})),levels,regionId);
      this.forestLevels=this.layoutLevels();
      const required=this.queueMapAssets('region-level-path');
      const finish=()=>{if(alive()&&this.selectedRegionId===regionId&&this.mapSnapshot(regionId)?.catalogRevisionId===snapshot.catalogRevisionId){
        if(this.viewTransitioning||this.islandHopping||this.isMovingHero){this.pendingMapApplies.set(regionId,finish);return;}
        if(required.some(key=>!this.textures.exists(key))){this.cancelPathMotion();this.pathContainer.removeAll(true);this.levelNodes.clear();this.forestLevels=[];this.bgPanels=[];this.pathActors=undefined as never;
          this.pathContainer.setX(0);this.minScrollX=this.maxScrollX=this.pathScrollX=0;
          this.pathContainer.add(this.add.text(this.scale.width/2,this.scale.height*.43,'Chưa tải đủ hình. Con thử lại nhé.',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'34px',color:'#5C3D2E',stroke:'#FFF8EE',strokeThickness:5}).setOrigin(.5));
          this.pathContainer.add(gameButton(this,this.scale.width/2,this.scale.height*.6,'Thử lại',()=>void this.refreshRiverMap(regionId),this.reducedMotion));return;}
        this.rebuildPath();
      }};
      if(this.load.isLoading()){this.load.once('complete',finish);}
      else if(this.load.list.size){this.load.once('complete',finish);this.load.start();}else finish();
    };
    let delivered=false;
    try{const snapshot=await regionMapSnapshots.read(regionId,{alive,fresh:s=>{delivered=true;apply(s);}});if(alive()&&!delivered)apply(snapshot);}
    catch{if(alive()&&this.selectedRegionId===regionId){this.catalogLoading=false;this.rebuildPath();}}
  }
  private isAdditionIslandUnlocked(): boolean {
    const profile=gameApi.getProfile();
    return gameApi.isMapAvailable('addition_village')&&(profile.isFastTrackEnabled || hasIslandEasterEggAccess(profile,'addition_village') || profile.islandEasterEgg?.parentOverride!==false&&this.optimisticIslands.has('addition_village') ||
      profile.islandEasterEgg?.parentOverride!==false&&this.completedLevels.some(id=>/^av_\d{3}$/.test(id)) || FOREST_CATALOG.every(level => this.completedLevels.includes(level.levelId)));
  }
  private onIslandPermissionFocus=()=>{void this.refreshIslandPermissions();};
  private async refreshIslandPermissions(){
    const epoch=this.viewEpoch,childId=gameApi.getProfile().childId;
    if(!await gameApi.refreshIslandAccess()||epoch!==this.viewEpoch||childId!==gameApi.getProfile().childId||!this.sys.isActive())return;
    this.fastTrack=gameApi.getProfile().isFastTrackEnabled;
    const apply=()=>{
      if(epoch!==this.viewEpoch||!this.sys.isActive())return;
      this.fastTrack=gameApi.getProfile().isFastTrackEnabled;
      this.refreshManagedOverview();
      if(this.currentView==='region-level-path'){
        if(this.selectedRegionId==='addition_village'&&!this.isAdditionIslandUnlocked()||isAuthoredMapRegion(this.selectedRegionId)&&!this.isRiverUnlocked(this.selectedRegionId))this.transitionToWorldOverview();
        else{for(const [id,node] of this.levelNodes){node.access=levelAccess(this.forestLevels,id,this.completedLevels,this.fastTrack);this.updateNodeState(id);}}
      }
    };
    if(this.viewTransitioning||this.islandHopping||this.isMovingHero||this.finishAdditionReveal||this.finishRiverReveal)this.pendingIslandPermissionApply=apply;else apply();
  }

  private async tapLockedPublishedIsland(regionId:string){
    const epoch=this.viewEpoch,childId=gameApi.getProfile().childId;
    const alive=()=>epoch===this.viewEpoch&&childId===gameApi.getProfile().childId&&this.sys.isActive();
    // A rapid tap during initial prefetch must wait for readiness, not become an unbuilt-island tap.
    if(isAuthoredMapRegion(regionId)&&(!this.riverPlayable(regionId)||!gameApi.isMapAvailable(regionId))){
      // A closed snapshot can predate Admin publication. Never decide from that stale negative.
      try{
        const [snapshot,freshAvailability]=await Promise.all([
          regionMapSnapshots.read(regionId,{alive,waitForFresh:true}),gameApi.refreshMapAvailability(true)
        ]);
        if(!alive())return;
        if(!freshAvailability){soundService.speakPrompt('Chưa kiểm tra được đảo. Con thử lại khi có kết nối nhé.');return;}
        this.mapSnapshots[regionId]=snapshot;
      }catch{if(alive())soundService.speakPrompt('Chưa kiểm tra được đảo. Con thử lại khi có kết nối nhé.');return;}
    }
    if(!alive())return;
    const eligible=regionId==='addition_village'?gameApi.isMapAvailable(regionId):isAuthoredMapRegion(regionId)&&gameApi.isMapAvailable(regionId)&&this.riverPlayable(regionId);
    if(!eligible){
      if(!this.unbuiltIslandTaps.tap(regionId)||this.closeAuthorEasterEgg||AUTHOR_EASTER_EGG_ART.some(key=>!this.textures.exists(key)))return;
      this.closeAuthorEasterEgg=showAuthorEasterEgg(this,this.reducedMotion,()=>{this.closeAuthorEasterEgg=undefined;});
      return;
    }
    const result=await gameApi.tapPublishedIsland(regionId,()=>{
      if(!alive())return;
      this.optimisticIslands.add(regionId);
      try{localStorage.setItem(islandUnlockRevealKey(childId,regionId),'true');}catch{}
      this.registry.set(islandUnlockRevealKey(childId,regionId),true);
      if(this.currentView==='world-overview')this.refreshManagedOverview();
    });
    if(epoch!==this.viewEpoch||childId!==gameApi.getProfile().childId||!this.sys.isActive())return;
    const wasOptimistic=this.optimisticIslands.has(regionId);
    if(result!=='pending'||gameApi.getProfile().islandEasterEgg?.parentOverride===false)this.optimisticIslands.delete(regionId);
    if(result==='unlocked'){
      if(!wasOptimistic){
        this.registry.set(islandUnlockRevealKey(childId,regionId),true);
        if(this.currentView==='world-overview')this.refreshManagedOverview();
      }
      if(this.pendingIslandEntry===regionId){
        this.pendingIslandEntry=undefined;
        const entry=this.regionGroups.find(({region})=>region.id===regionId);
        if(entry)this.hopToIsland(entry.region,entry.group);
      }
    }else if(wasOptimistic&&result!=='pending'){
      if(this.pendingIslandEntry===regionId)this.pendingIslandEntry=undefined;
      this.finishAdditionReveal?.();this.finishRiverReveal?.();
      this.registry.set(islandUnlockRevealKey(childId,regionId),false);
      try{localStorage.removeItem(islandUnlockRevealKey(childId,regionId));}catch{}
      this.refreshManagedOverview();
      soundService.speakPrompt(result==='blocked'?'Cha mẹ đã tắt quyền mở sớm. Con chơi theo đường đi nhé.':'Chưa xác nhận được quyền mở đảo. Con thử lại nhé.');
    }else if(result==='blocked')soundService.speakPrompt('Cha mẹ đã tắt quyền mở sớm. Con chơi theo đường đi nhé.');
    else if(result==='error')soundService.speakPrompt('Chưa lưu được. Con thử lại khi có kết nối nhé.');
  }
  private pauseView(container: Phaser.GameObjects.Container, paused: boolean) {
    const objects: Phaser.GameObjects.GameObject[] = [];
    const visit = (object: Phaser.GameObjects.GameObject) => {
      objects.push(object); if (object instanceof Phaser.GameObjects.Container) object.list.forEach(visit);
    };
    visit(container);
    for (const tween of this.tweens.getTweensOf(objects)) { if (paused) tween.pause(); else tween.resume(); }
  }

  private createWorldOverviewView(): void {
    const { width, height } = this.scale;
    this.regionGroups = [];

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
      const additionUnlocked = region.id === 'addition_village' && this.isAdditionIslandUnlocked();
      const riverUnlocked=isAuthoredMapRegion(region.id)&&this.isRiverUnlocked(region.id);
      if ((region.id === 'number_forest'&&gameApi.isMapAvailable(region.id)) || additionUnlocked || riverUnlocked) {
        this.createAvailableIsland(region, additionUnlocked);
      } else {
        this.createLockedGrayscaleIsland(region);
      }
    });
  }

  /**
   * Tạo Đảo 1: Rừng Số Học (Active)
   */
  private createAvailableIsland(region: RegionData, newlyUnlocked = false): void {
    const { width, height } = this.scale;
    const posX = width * region.relX;
    const posY = height * region.relY;

    const islandGroup = this.add.container(posX, posY).setDepth(10);
    this.regionGroups.push({ group: islandGroup, region });

    const preferredRegion=resumeRegion(gameApi.getProfile());
    const focusRegionId=isAuthoredMapRegion(preferredRegion)&&this.isRiverUnlocked(preferredRegion)?preferredRegion:preferredRegion==='addition_village'&&this.isAdditionIslandUnlocked()?'addition_village':'number_forest';
    const isCurrentIsland = region.id === focusRegionId;

    // Hào quang và sao chỉ đánh dấu đảo có nhân vật của bé.
    const softGlow = this.add.image(0, 10, 'chibi_soft_glow')
      .setDisplaySize(500, 500)
      .setTint(0xFFE082)
      .setAlpha(isCurrentIsland ? 0.75 : 0);

    if (isCurrentIsland) this.tweens.add({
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

    (isCurrentIsland ? starConfigs : []).forEach(cfg => {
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
    // Keep one selected child/Nene pair on the active destination. Rendering
    // one pair per available island duplicated both characters on the map.
    const islandHero=region.id===focusRegionId?this.addFootAnchoredActor(this.chosenAvatarKey,140)
      .setPosition(0,50).setDepth(12):undefined;
    const islandNene=region.id===focusRegionId?art(this,65,25,'nene_wave',70)
      .setOrigin(0.5,1).setDepth(12):undefined;
    if(islandHero)this.overviewHero=islandHero;
    if(islandNene)this.overviewNene=islandNene;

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

    islandGroup.add([
      softGlow,
      islandImg,
      ...activeStars,
      ...(islandHero?[islandHero]:[]),
      ...(islandNene?[islandNene]:[]),
      namePlate,
      nameText
    ]);
    this.overviewContainer.add(islandGroup);

    // Tương tác hover
    islandImg.on('pointerover', () => {
      if (this.islandHopping || this.viewTransitioning) return;
      this.tweens.add({ targets: islandGroup, scale: 1.05, duration: 180, ease: 'Back.easeOut' });
    });
    islandImg.on('pointerout', () => {
      if (this.islandHopping || this.viewTransitioning) return;
      this.tweens.add({ targets: islandGroup, scale: 1.0, duration: 180, ease: 'Sine.easeOut' });
    });

    islandImg.on('pointerdown', () => this.hopToIsland(region, islandGroup));
    if(isAuthoredMapRegion(region.id))islandGroup.setData('riverRevealImage',islandImg);
    if(newlyUnlocked&&region.id==='addition_village')islandGroup.setData('additionRevealImage',islandImg);
  }

  private revealAdditionIsland(){
    if(this.currentView!=='world-overview'||this.viewTransitioning||this.islandHopping||this.finishAdditionReveal||this.finishRiverReveal||!this.isAdditionIslandUnlocked())return;
    const entry=this.regionGroups.find(({region,group})=>region.id==='addition_village'&&group.getData('additionRevealImage'));
    if(!entry)return;
    const childId=gameApi.getProfile().childId,key='math_kids_addition_reveal_seen_v3_'+childId,registryKey='addition-island-reveal-seen-v3:'+childId;
    let seen=Boolean(this.registry.get(registryKey));try{seen ||= localStorage.getItem(key)==='true';}catch{}
    const pendingKey=islandUnlockRevealKey(childId,'addition_village');
    let pending=Boolean(this.registry.get(pendingKey));try{pending ||= localStorage.getItem(pendingKey)==='true';}catch{}
    if(seen&&!pending)return;
    const acknowledge=()=>{this.finishAdditionReveal=undefined;this.registry.set(registryKey,true);this.registry.set(pendingKey,false);this.registry.set('addition-island-reveal-pending:'+childId,false);try{localStorage.setItem(key,'true');localStorage.removeItem(pendingKey);localStorage.removeItem('math_kids_addition_reveal_pending_'+childId);}catch{}};
    const finish=additionReveal(this,entry.group,entry.group.getData('additionRevealImage'),entry.region.width,entry.region.height,this.reducedMotion,acknowledge);
    if(!this.reducedMotion)this.finishAdditionReveal=finish;
  }

  private revealRiverIsland(regionId:AuthoredMapRegionId='subtraction_river'){
    if(this.currentView!=='world-overview'||this.viewTransitioning||this.islandHopping||this.finishAdditionReveal||this.finishRiverReveal||!this.isRiverUnlocked(regionId))return;
    const entry=this.regionGroups.find(({region,group})=>region.id===regionId&&group.getData('riverRevealImage'));
    if(!entry)return;
    const childId=gameApi.getProfile().childId,key='math_island_reveal_v2:'+childId+':1:'+regionId;
    let seen=Boolean(this.registry.get(key));try{seen ||= localStorage.getItem(key)==='shown';}catch{}
    const pendingKey=islandUnlockRevealKey(childId,regionId);
    let pending=Boolean(this.registry.get(pendingKey));try{pending ||= localStorage.getItem(pendingKey)==='true';}catch{}
    if(seen&&!pending)return;
    const acknowledge=()=>{this.finishRiverReveal=undefined;this.registry.set(key,true);this.registry.set(pendingKey,false);try{localStorage.setItem(key,'shown');localStorage.removeItem(pendingKey);}catch{}};
    const finish=additionReveal(this,entry.group,entry.group.getData('riverRevealImage'),entry.region.width,entry.region.height,this.reducedMotion,acknowledge,{grayKey:'island_'+regionId+'_gray',nameVi:entry.region.nameVi});
    if(!this.reducedMotion)this.finishRiverReveal=finish;
  }

  /** Move the selected child and Nene, never the island landmark. */
  private hopToIsland(region: RegionData, destination: Phaser.GameObjects.Container): void {
    if (this.islandHopping || this.viewTransitioning || this.currentView !== 'world-overview') return;
    if(this.optimisticIslands.has(region.id)){this.pendingIslandEntry=region.id;soundService.speakPrompt('Đang lưu quyền mở đảo. Con chờ một chút nhé.');return;}
    this.pendingIslandEntry=undefined;
    const hero = this.overviewHero, nene = this.overviewNene;
    if (!hero?.active || !nene?.active) return;
    this.islandHopping = true;
    this.finishAdditionReveal?.();this.finishRiverReveal?.();
    const epoch = this.viewEpoch;
    // Normalize hover scale before moving sprites into the shared overview layer.
    this.regionGroups.forEach(({group}) => { this.tweens.killTweensOf(group); group.setScale(1); });
    const actors = [hero, nene], feet = [{x:0,y:50},{x:65,y:25}];
    const scales = actors.map(actor => ({x:actor.scaleX,y:actor.scaleY}));
    const localPoint = (group: Phaser.GameObjects.Container, x: number, y: number) => {
      const world = group.getWorldTransformMatrix().transformPoint(x,y);
      return this.overviewContainer.getWorldTransformMatrix().applyInverse(world.x,world.y);
    };
    const starts = actors.map(actor => localPoint(actor.parentContainer,actor.x,actor.y));
    actors.forEach((actor,index) => {
      this.tweens.killTweensOf(actor);
      actor.parentContainer.remove(actor);
      this.overviewContainer.add(actor);
      actor.setPosition(starts[index].x,starts[index].y);
    });
    const alive = () => epoch === this.viewEpoch && hero.active && nene.active;
    const arrive = () => {
      if (!alive()) return;
      actors.forEach((actor,index) => {
        this.overviewContainer.remove(actor); destination.add(actor);
        actor.setPosition(feet[index].x,feet[index].y).setScale(scales[index].x,scales[index].y);
      });
      this.islandHopping = false;
      this.transitionToRegionPath(region.id);
    };
    if (this.reducedMotion) { arrive(); return; }
    soundService.playPop();
    actors.forEach((actor,index) => actor.setScale(scales[index].x*1.08,scales[index].y*.92));
    const flight = {t:0};
    this.tweens.add({targets:flight,t:1,delay:90,duration:650,ease:'Sine.easeInOut',
      onUpdate:()=>{
        if (!alive()) return;
        actors.forEach((actor,index) => {
          const end = localPoint(destination,feet[index].x,feet[index].y);
          const point = hopPoint(starts[index],end,flight.t,100);
          actor.setPosition(point.x,point.y).setScale(scales[index].x,scales[index].y);
        });
      },
      onComplete:()=>{
        if (!alive()) return;
        actors.forEach((actor,index) => actor.setScale(scales[index].x*1.08,scales[index].y*.92));
        soundService.playPop();
        this.time.delayedCall(120,arrive);
      }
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
    this.regionGroups.push({ group: islandGroup, region });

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

    const clouds: Phaser.GameObjects.Container[] = [];

    cloudConfigs.forEach((cfg) => {
      // Transition owns the parent; idle bobbing owns only the child.
      const sprite = this.add.image(0, 0, 'cloud_modular');
      const c = this.add.container(cfg.x, cfg.y, [sprite])
        .setScale(cfg.scale).setAlpha(cfg.alpha);
      clouds.push(c);
      islandGroup.add(c);
      if (!this.reducedMotion) this.tweens.add({
        targets: sprite,
        y: Math.random() > 0.5 ? 7 : -7,
        duration: 2400 + Math.random() * 800,
        yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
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

    const moveClouds = (gathered: boolean) => {
      clouds.forEach((cloud, i) => {
        const cfg = cloudConfigs[i];
        this.tweens.killTweensOf(cloud);
        const x = gathered ? cfg.targetX : cfg.x;
        const y = gathered ? cfg.targetY : cfg.y;
        const scale = gathered ? cfg.targetScale : cfg.scale;
        const alpha = gathered ? .96 : cfg.alpha;
        if (this.reducedMotion) cloud.setPosition(x, y).setScale(scale).setAlpha(alpha);
        else this.tweens.add({ targets: cloud, x, y, scale, alpha,
          duration: gathered ? 320 : 420, ease: 'Sine.easeInOut' });
      });
    };
    islandImg.on('pointerover', () => {
      moveClouds(true);
      this.tweens.killTweensOf(lockSprite);
      if (!this.reducedMotion) this.tweens.add({ targets: lockSprite,
        angle: { from: -6, to: 6 }, duration: 90, yoyo: true, repeat: 2,
        onComplete: () => lockSprite.setAngle(0) });
    });
    const releaseClouds = () => {
      this.tweens.killTweensOf(lockSprite);
      lockSprite.setPosition(lockCenter.x,lockCenter.y).setAngle(0);
      moveClouds(false);
    };
    let pressedPointerId: number | undefined;
    islandImg.on('pointerout', () => { pressedPointerId = undefined; releaseClouds(); });
    islandImg.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      releaseClouds();
      const completedTap = pressedPointerId === pointer.id;
      pressedPointerId = undefined;
      if (!completedTap) return;
      if (this.currentView !== 'world-overview' || this.viewTransitioning || this.islandHopping || this.closeAuthorEasterEgg) return;
      const epoch=this.viewEpoch,childId=gameApi.getProfile().childId;
      // Counts run immediately; an in-flight confirmation never queues taps on another island.
      if(epoch!==this.viewEpoch||childId!==gameApi.getProfile().childId||!this.sys.isActive())return;
      const task=this.tapLockedPublishedIsland(region.id).catch(()=>{});
      this.islandTapQueue=Promise.all([this.islandTapQueue,task]).then(()=>{});
    });

    // Khi click vào đảo xám: Rung nhẹ và Sóc Nene phát giọng đọc tiếng Việt
    islandImg.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      pressedPointerId = pointer.id;
      moveClouds(true);
      soundService.playSoftRetry();
      // Keep the hit target fixed: moving the island cancels taps via pointerout after resize.
      this.tweens.killTweensOf(lockSprite);
      if (!this.reducedMotion) this.tweens.add({
        targets: lockSprite,
        x: { from: lockCenter.x, to: lockCenter.x + 5 },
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
    this.pathBuiltForRegion = this.selectedRegionId;
    this.pathNotice?.destroy();
    const { width, height } = this.scale;
    this.pathWidth = pathWidth(this.forestLevels, this.selectedRegionId,this.authoredConfig());
    const backgroundKey = isAuthoredMapRegion(this.selectedRegionId)?(this.authoredConfig()?.backgroundAssetId||this.defaultAuthoredBackground(this.selectedRegionId)):this.selectedRegionId === 'addition_village' ? '02_addition_village_path_bg' : '02_forest_path_panoramic_bg';
    const background = this.textures.get(backgroundKey).getSourceImage();
    // Keep the source ratio; recycle a fixed 2–3 panel pool as the child pans.
    this.bgPanelWidth = Math.round(background.width * (height / background.height));
    const neededPanels = Math.min(3, Math.max(2, Math.ceil((width + this.bgPanelWidth) / this.bgPanelWidth)));
    this.bgPanels = [];
    for (let i = 0; i < neededPanels; i++) {
      const p = this.add.image(i * this.bgPanelWidth, height / 2, backgroundKey)
        .setOrigin(0, 0.5)
        .setScale(height / background.height)
        .setFlipX(!isAuthoredMapRegion(this.selectedRegionId)&&i % 2 === 1);
      this.bgPanels.push(p);
      this.pathContainer.add(p);
    }
    const trail = this.add.graphics();
    if(isAuthoredMapRegion(this.selectedRegionId))drawRiverMapTrail(trail,this.forestLevels);
    else {
      trail.lineStyle(PATH_TRAIL_STYLE.width,PATH_TRAIL_STYLE.color,PATH_TRAIL_STYLE.alpha);
      this.forestLevels.slice(1).forEach((level,index)=>{
        const previous=this.forestLevels[index];
        trail.strokeLineShape(new Phaser.Geom.Line(previous.x,previous.y,level.x,level.y));
      });
    }
    this.pathContainer.add(trail);
    const saved = this.registry.get('region-path-focus:'+this.selectedRegionId+':'+gameApi.getProfile().childId) as { levelId: string; scrollX: number } | undefined;
    const step = resolveFocus(this.forestLevels, (this.resumeFromProfile ? this.currentLevelId : saved?.levelId) || this.currentLevelId, this.completedLevels, this.fastTrack);
    if(!step){
      this.pathActors=this.heroBody=this.neneBody=undefined as never;
      const text=this.add.text(width/2,height*.43,this.catalogLoading?'Đang nạp các trạm chơi…':isAuthoredMapRegion(this.selectedRegionId)&&!this.isRiverUnlocked(this.selectedRegionId)?'Đảo chưa mở. Con quay về bản đồ thế giới nhé.':'Chưa có trạm đã xuất bản. Con thử lại nhé.',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'34px',color:'#5C3D2E',stroke:'#FFF8EE',strokeThickness:5,align:'center',wordWrap:{width:width*.7}}).setOrigin(.5);
      this.pathContainer.add(text);this.gameTexts.push(text);
      if(!this.catalogLoading)this.pathContainer.add(gameButton(this,width/2,height*.6,'Thử lại',()=>void this.refreshCatalogAndPath(),this.reducedMotion));
      this.minScrollX=this.maxScrollX=this.pathScrollX=0;this.pathContainer.setX(0);return;
    }
    this.currentLevelId = step.levelId;
    this.forestLevels.forEach(level => this.createLevelNode(level));

    // Foot coordinates use the visible artwork, not the bottom of its transparent canvas.
    this.pathActors = this.add.container(step.x, step.y + 14);
    const shadow = this.add.graphics().fillStyle(0x5C3D2E, .18);
    this.pathShadow = shadow;
    shadow.fillEllipse(-16, 0, 45, 13).fillEllipse(31, 0, 27, 9);
    this.heroBody = this.add.container(-16, 0);
    this.neneBody = this.add.container(31, 0);
    this.pathHero = this.addFootAnchoredActor(this.chosenAvatarKey, 130);
    this.pathNene = this.addFootAnchoredActor('nene_idle', 58);
    this.heroBody.add(this.pathHero); this.neneBody.add(this.pathNene);
    this.pathActors.add([shadow, this.heroBody, this.neneBody]);
    this.pathContainer.add(this.pathActors);
    if (this.selectedRegionId === 'addition_village') this.addOrchardSparkles();
    this.startPathIdle();
    this.setupPathScroll(width, this.pathWidth, step.x, !this.resumeFromProfile && saved?.levelId === step.levelId ? saved.scrollX : undefined);
    this.pathNotice = this.add.text(width / 2, height - 46, '', {
      fontFamily: "'Baloo 2', 'Fredoka', sans-serif", fontSize: '25px', color: '#FFF8EE',
      stroke: '#5C3D2E', strokeThickness: 5, padding: { top: 8, bottom: 8 }, align: 'center'
    }).setOrigin(.5).setVisible(false);
    this.hudContainer.add(this.pathNotice);
  }

  private addOrchardSparkles(): void {
    if (this.reducedMotion) return;
    for (let i = 0; i < 8; i++) {
      const x = 520 + i * 590;
      const y = this.scale.height * ([.34, .47, .30, .55][i % 4]);
      const sparkle = this.add.image(x, y, 'chibi_star_sparkle').setDisplaySize(26 + (i % 3) * 4, 26 + (i % 3) * 4).setAlpha(.2).setDepth(1);
      this.pathContainer.add(sparkle);
      this.tweens.add({ targets: sparkle, y: y - 16, alpha: .7, angle: 90, duration: 1500 + i * 170, delay: i * 230, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }
  }

  private addFootAnchoredActor(key: string, visibleHeight: number): Phaser.GameObjects.Image {
    return footAnchoredMapActor(this,key,visibleHeight);
  }

  private lookTimer?:Phaser.Time.TimerEvent;private lookReset?:Phaser.Time.TimerEvent;
  private pathPose(key:string,frame?:string){if(!this.heroBody?.active)return;this.pathHero?.destroy();this.pathHero=frame?framedArt(this,0,0,key,frame,130).setOrigin(.5,1):this.addFootAnchoredActor(key,130);this.heroBody.add(this.pathHero);}
  private stopLooking(){this.lookTimer?.remove();this.lookReset?.remove();}
  private startPathIdle(): void {
    this.stopLooking();
    if(!this.pathActors?.active||!this.heroBody?.active||!this.neneBody?.active)return;
    this.pathPose(this.chosenAvatarKey);
    this.tweens.killTweensOf([this.heroBody, this.neneBody]);
    this.heroBody.setScale(1); this.neneBody.setScale(1);
    if (this.reducedMotion || this.currentView !== 'region-level-path') return;
    let right=false;this.lookTimer=this.time.addEvent({delay:4800,loop:true,callback:()=>{if(this.isMovingHero||this.currentView!=='region-level-path')return;right=!right;this.pathPose(this.chosenAvatarKey+'_closet_turn',right?'right':'left');this.lookReset=this.time.delayedCall(800,()=>{if(!this.isMovingHero&&this.currentView==='region-level-path')this.pathPose(this.chosenAvatarKey);});}});
    // Breathe at the foot pivot; never bob the feet off their platform.
    this.tweens.add({ targets: [this.heroBody, this.neneBody], scaleY: 1.015, duration: 1500,
      yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  private createLevelNode(level: LevelStepData): void {
    const {container,glow,disc,numberText,label,badge,lock,hit} = createPathNode(this,level);
    this.gameTexts.push(numberText, label);
    this.levelNodes.set(level.levelId, { container, stepDisc: disc, numberText, glow, badge, lock, hit,
      access: levelAccess(this.forestLevels, level.levelId, this.completedLevels, this.fastTrack) });
    this.pathContainer.add(container);
    this.updateNodeState(level.levelId);
    hit.on('pointerover', () => {
      const node = this.levelNodes.get(level.levelId)!;
      if (node.access === 'locked' || this.isMovingHero || this.gesture?.dragged || this.reducedMotion) return;
      this.tweens.killTweensOf(container);
      this.tweens.add({ targets: container, scale: 1.035, duration: 140, ease: 'Sine.easeOut' });
    });
    hit.on('pointerout', () => {
      this.tweens.killTweensOf(container); container.setScale(1);
    });
  }

  private updateNodeState(levelId: string): void {
    const node = this.levelNodes.get(levelId);
    if (!node) return;
    const current = levelId === this.currentLevelId && node.access !== 'locked';
    node.glow.setVisible(current);
    node.badge.setVisible(node.access === 'completed');
    node.lock.setVisible(node.access === 'locked');
    node.stepDisc.setTint(node.access === 'locked' ? 0xB6ADA3 : 0xffffff).setAlpha(node.access === 'locked' ? .75 : 1);
    node.numberText.setColor(current ? '#FFE49E' : '#FFF8EE');
    // Locked stations are inert: no hover, click, shaking or misleading button states.
    if (node.access === 'locked') node.hit.disableInteractive();
    else node.hit.setInteractive({ useHandCursor: true });
    node.container.setScale(1);
  }

  private setupPathScroll(screenWidth: number, contentWidth: number, focusX: number, savedScroll?: number): void {
    this.maxScrollX = 0; this.minScrollX = Math.min(0, screenWidth - contentWidth);
    this.pathScrollX = savedScroll === undefined ? scrollForNode(focusX, screenWidth, contentWidth)
      : Phaser.Math.Clamp(savedScroll, this.minScrollX, this.maxScrollX);
    this.pathContainer.setX(this.pathScrollX);
    // Catalog refresh and responsive rebuild reuse the same scene input manager.
    this.input.off('pointerdown', this.onPathPointerDown, this);
    this.input.off('pointermove', this.onPathPointerMove, this);
    this.input.off('pointerup', this.onPathPointerUp, this);
    this.input.off('pointerupoutside', this.onPathPointerOutside, this);
    window.removeEventListener('blur', this.onPathBlur);
    this.input.on('pointerdown', this.onPathPointerDown, this);
    this.input.on('pointermove', this.onPathPointerMove, this);
    this.input.on('pointerup', this.onPathPointerUp, this);
    this.input.on('pointerupoutside', this.onPathPointerOutside, this);
    window.addEventListener('blur', this.onPathBlur);
  }

  private gestureDistance(pointer: Phaser.Input.Pointer): number {
    return this.gesture ? Math.hypot(pointer.x - this.gesture.x, pointer.y - this.gesture.y) : 0;
  }
  private dragThreshold(): number { return 10 * this.scale.width / (this.scale.displaySize.width || this.scale.width); }
  private pathLevelAt(pointer: Phaser.Input.Pointer, objects: Phaser.GameObjects.GameObject[]): string | undefined {
    // HUD/modal controls own their pointer; decorative actors never participate.
    if (objects.some(object => object.input?.enabled && !object.getData('pathLevelId'))) return;
    return [...this.levelNodes.entries()].filter(([, node]) => {
      if (node.access === 'locked' || !node.container.visible || !node.hit.input?.enabled) return false;
      const p = node.hit.getWorldTransformMatrix().applyInverse(pointer.x, pointer.y);
      return Math.abs(p.x) <= 85 && Math.abs(p.y) <= 85;
    }).sort(([, a], [, b]) => {
      const ma=a.hit.getWorldTransformMatrix(), mb=b.hit.getWorldTransformMatrix();
      return Math.hypot(pointer.x-ma.tx,pointer.y-ma.ty)-Math.hypot(pointer.x-mb.tx,pointer.y-mb.ty);
    })[0]?.[0];
  }
  private onPathPointerDown(pointer: Phaser.Input.Pointer, objects: Phaser.GameObjects.GameObject[]): void {
    if (this.currentView !== 'region-level-path' || this.isMovingHero || this.gesture || pointer.y < 185) return;
    this.tweens.killTweensOf(this.pathContainer);
    this.gesture = { id: pointer.id, x: pointer.x, y: pointer.y, scroll: this.pathContainer.x, dragged: false,
      levelId: this.pathLevelAt(pointer, objects) };
  }
  private onPathPointerMove(pointer: Phaser.Input.Pointer): void {
    if (!this.gesture || pointer.id !== this.gesture.id || !pointer.isDown) return;
    if (this.gestureDistance(pointer) >= this.dragThreshold()) this.gesture.dragged = true;
    if (!this.gesture.dragged) return;
    this.isDraggingPath = true;
    this.pathScrollX = Phaser.Math.Clamp(this.gesture.scroll + pointer.x - this.gesture.x, this.minScrollX, this.maxScrollX);
    this.pathContainer.setX(this.pathScrollX);
  }
  private onPathPointerUp(pointer: Phaser.Input.Pointer, objects: Phaser.GameObjects.GameObject[]): void {
    if (!this.gesture || pointer.id !== this.gesture.id) return;
    const gesture = this.gesture;
    const dragged = gesture.dragged || this.gestureDistance(pointer) >= this.dragThreshold();
    this.gesture = undefined; this.isDraggingPath = false;
    this.savePathFocus();
    const releasedLevel = this.pathLevelAt(pointer, objects);
    if (!dragged && gesture.levelId && gesture.levelId === releasedLevel) {
      const target = this.forestLevels.find(level => level.levelId === gesture.levelId);
      if (target) this.moveHeroToNode(target);
    }
  }
  private onPathPointerOutside(pointer: Phaser.Input.Pointer): void {
    if (pointer.id === this.gesture?.id) this.onPathBlur();
  }
  private onPathBlur = (): void => { this.gesture = undefined; this.isDraggingPath = false; this.savePathFocus(); };

  private moveHeroToNode(target: LevelStepData): void {
    const node = this.levelNodes.get(target.levelId);
    if (this.isMovingHero || !node || node.access === 'locked' || this.currentView !== 'region-level-path') return;
    this.isMovingHero = true;this.stopLooking();
    const epoch = ++this.motionEpoch;
    this.pathNotice.setVisible(false);
    this.tweens.killTweensOf([this.heroBody, this.neneBody, this.pathActors, this.pathContainer]);
    this.levelNodes.forEach(view => { this.tweens.killTweensOf(view.container); view.container.setScale(1); });
    this.heroBody.setScale(1); this.neneBody.setScale(1);
    const start = { x: this.pathActors.x, y: this.pathActors.y };
    const end = { x: target.x, y: target.y + 14 };
    const direction = end.x - start.x;
    // Nene's asymmetric tail must remain on its canonical side; no full-body somersault.
    if(!this.reducedMotion){this.pathPose(this.chosenAvatarKey+'_jump_land','jump');if(direction)this.pathHero.setFlipX(direction<0);}
    let finished = false;
    const finish = () => {
      if (finished || epoch !== this.motionEpoch || this.currentView !== 'region-level-path') return;
      finished = true;
      this.pathActors.setPosition(end.x, end.y);
      this.pathShadow.setY(0).setAlpha(1);
      this.heroBody.setScale(1); this.neneBody.setScale(1);
      const old = this.currentLevelId; this.currentLevelId = target.levelId;
      this.updateNodeState(old); this.updateNodeState(target.levelId);
      this.isMovingHero = false; this.savePathFocus(); this.startPathIdle();
      soundService.speakPrompt(`Chúng mình cùng khám phá ${target.nameVi} nhé!`);
      this.openLevel(target);
    };
    // Recover if a tween is destroyed without invoking its completion callback.
    this.time.delayedCall(1600, () => { if (this.sys.isActive()) finish(); });
    if (this.reducedMotion) {
      this.pathScrollX = scrollForNode(target.x, this.scale.width, this.pathWidth);
      this.pathContainer.setX(this.pathScrollX); finish(); return;
    }
    soundService.playPop();
    const duration = Phaser.Math.Clamp(Math.hypot(direction, end.y - start.y) * .65, 350, 550);
    this.tweens.add({ targets: [this.heroBody, this.neneBody], scaleX: 1.06, scaleY: .94, duration: 80,
      onComplete: () => {
        if (epoch !== this.motionEpoch) return;
        this.heroBody.setScale(1); this.neneBody.setScale(1);
        const progress = { t: 0 };
        this.pathHopTween = this.tweens.add({ targets: progress, t: 1, duration, ease: 'Linear',
          onUpdate: () => {
            const point = hopPoint(start, end, progress.t, this.authoredConfig()?.layout.hopArc??42);
            this.pathActors.setPosition(point.x, point.y);
            this.pathShadow.setY(4 * (this.authoredConfig()?.layout.hopArc??42) * progress.t * (1 - progress.t)).setAlpha(1 - .4 * Math.sin(Math.PI * progress.t));
          },
          onComplete: () => {
            if (epoch !== this.motionEpoch) return;
            this.pathActors.setPosition(end.x, end.y);
            this.tweens.add({ targets: [this.heroBody, this.neneBody], scaleX: 1.05, scaleY: .95,
              duration: 75, yoyo: true, onComplete: finish });
            this.showLandingSparkles(target);
          }
        });
        this.smoothPanToNode(target.x, duration + 150);
      }
    });
  }
  private pathHopTween?: Phaser.Tweens.Tween;
  private smoothPanToNode(nodeX: number, duration: number): void {
    this.tweens.killTweensOf(this.pathContainer);
    this.tweens.add({ targets: this.pathContainer, x: scrollForNode(nodeX, this.scale.width, this.pathWidth),
      duration, ease: 'Sine.easeInOut', onUpdate: () => { this.pathScrollX = this.pathContainer.x; } });
  }
  private showLandingSparkles(target: LevelStepData): void {
    [-28, 0, 28].forEach((x, index) => {
      const star = this.add.image(target.x + x, target.y + 20, 'chibi_star_sparkle').setDisplaySize(14, 14);
      this.pathContainer.add(star);
      this.tweens.add({ targets: star, y: star.y - 22, alpha: 0, duration: 260, delay: index * 35,
        onComplete: () => star.destroy() });
    });
  }
  private openLevel(level: LevelStepData): void {
    if (this.leavingLevel || levelAccess(this.forestLevels,level.levelId,this.completedLevels,this.fastTrack)==='locked') return;
    const mapped = blueprintForLevel(level.levelId);
    if (!mapped) { this.pathNotice.setText('Bài chơi chưa tải xong. Con thử chọn lại nhé.').setVisible(true); return; }
    const played=gameApi.getCampaignPlayCount(level.levelId,mapped.blueprint.campaignConfig);
    const previous=savedPractice(level.levelId);
    const repeat=!level.isBoss&&(played>0||this.completedLevels.includes(level.levelId));
    const enter=(practice?:import('../../../../packages/shared-types/src/practice').PracticeDescriptor)=>{
      const request={...mapped,...(practice?{practice,campaignReplay:true}:{}),levelId:level.levelId,returnView:'region-level-path',regionId:this.selectedRegionId};
      const target=`Gameplay${mapped.screenId}Scene`;
      if(this.scene.manager.keys[target]){this.leavingLevel=true;gameApi.updateProfile({currentWorld:this.selectedRegionId,currentLevel:level.levelId});this.scene.start(target,request);}
      else{this.leavingLevel=false;this.game.events.emit('region-level-selected',request);this.pathNotice.setText('Bài chơi đang được chuẩn bị. Con có thể chọn trạm đã mở khác nhé.').setVisible(true);}
    };
    if(!repeat)enter();
    else if(previous&&!previous.finished&&previous.practice.contentVersionId===mapped.blueprint.contentVersionId)enter(previous.practice);
    else{this.leavingLevel=true;requestPractice(this,level.levelId,enter,()=>{this.leavingLevel=false;this.pathNotice.setText('Chưa tạo được đề. Con thử lại nhé.').setVisible(true);},mapped.blueprint);}
  }

  private savePathFocus(): void {
    if (!this.builtViews.has('region-level-path')||!this.forestLevels.length) return;
    this.registry.set('region-path-focus:'+this.selectedRegionId+':'+gameApi.getProfile().childId, { levelId: this.currentLevelId, scrollX: this.pathContainer.x });
    if (this.currentView === 'region-level-path') {
      const profile = gameApi.getProfile();
      if (profile.currentWorld !== this.selectedRegionId || profile.currentLevel !== this.currentLevelId) {
        gameApi.updateProfile({ currentWorld: this.selectedRegionId, currentLevel: this.currentLevelId });
      }
    }
  }
  private cancelPathMotion(): void {
    this.stopLooking();
    const wasMoving = this.isMovingHero;
    ++this.motionEpoch;
    this.pathHopTween?.stop(); this.pathHopTween = undefined;
    this.tweens.killTweensOf([...(this.viewTransitioning?[]:[this.pathContainer]), this.pathActors, this.heroBody, this.neneBody].filter(Boolean));
    this.gesture = undefined; this.isDraggingPath = false; this.isMovingHero = false;
    const step = this.forestLevels.find(level => level.levelId === this.currentLevelId);
    if (step && this.pathActors) {
      this.pathActors.setPosition(step.x, step.y + 14);
      if (wasMoving) {
        this.pathScrollX = scrollForNode(step.x, this.scale.width, this.pathWidth);
        this.pathContainer.setX(this.pathScrollX);
      }
    }
    this.heroBody?.setScale(1); this.neneBody?.setScale(1);
    this.pathShadow?.setY(0).setAlpha(1);
  }

  // ===========================================================================
  // 🧭 CHUYỂN CẢNH GIỮA VIEW A & VIEW B
  // ===========================================================================
  private transitionToRegionPath(regionId: string): void {
    this.closeAuthorEasterEgg?.();
    if (this.viewTransitioning) return;
    if(isAuthoredMapRegion(regionId)&&!this.isRiverUnlocked(regionId))return;
    this.resumeFromProfile = false;
    this.selectedRegionId = regionId;
    this.registry.set('world-map-region', regionId);
    this.completedLevels = gameApi.getProfile().completedLevels || [];
    if(!gameApi.isMapAvailable(regionId))return;
    if (regionId === 'addition_village' && !this.isAdditionIslandUnlocked()) return;
    const cached=gameApi.getCachedLearningCatalog(regionId);
    const initial=isAuthoredMapRegion(regionId)?this.mapSnapshot(regionId)?.levels||[]:cached.length?cached:regionId==='number_forest'?seed.levels:[];
    setDynamicCatalog(initial.map(level=>({levelId:level.levelId,order:level.order,nameVi:level.nameVi,isBoss:Boolean(level.isBoss)})),initial,regionId);
    void this.refreshCatalogAndPath();
    this.forestLevels = this.layoutLevels();
    soundService.stopVoice();
    this.ensureView('region-level-path', () => {
      this.currentView = 'region-level-path'; this.savePathFocus(); this.startPathIdle();
      this.pauseView(this.pathContainer, false);
      this.revealMapView(this.overviewContainer, this.pathContainer, () => {
        this.pauseView(this.overviewContainer, true);
        soundService.speakPrompt(this.selectedRegionId === 'addition_village' ? 'Làng Phép Cộng có nhiều trạm vui lắm. Bé chạm vào trạm phát sáng để chơi nhé!' : 'Bé chạm vào trạm chơi phát sáng để vào bài học nhé!');
      });
    });
  }

  private transitionToWorldOverview(): void {
    if (this.viewTransitioning) return;
    this.cancelPathMotion();
    this.savePathFocus();
    this.pathNotice?.setVisible(false); soundService.stopVoice();
    void this.refreshRiverMap();
    const profile = gameApi.getProfile();
    this.completedLevels = profile.completedLevels || [];
    this.totalStars = profile.totalStars || 0;
    this.totalAcorns = profile.totalAcorns || 0;
    this.starText?.setText(String(this.totalStars));
    this.acornText?.setText(String(this.totalAcorns));
    this.tweens.killAll();
    this.overviewContainer.removeAll(true);
    this.builtViews.delete('world-overview');
    this.ensureView('world-overview', () => {
      this.currentView = 'world-overview'; this.pauseView(this.overviewContainer, false);
      this.revealMapView(this.pathContainer, this.overviewContainer, () => this.pauseView(this.pathContainer, true));
    });
  }

  /** Fade the incoming view OVER an opaque outgoing view; never fade to canvas clear. */
  private revealMapView(outgoing: Phaser.GameObjects.Container, incoming: Phaser.GameObjects.Container, done?: () => void): void {
    this.viewTransitioning = true;
    const inputEnabled = this.input.enabled;
    const epoch = this.viewEpoch;
    let finished = false;
    let deadline: Phaser.Time.TimerEvent | undefined;
    this.input.enabled = false;
    outgoing.setDepth(1).setVisible(true).setAlpha(1);
    incoming.setDepth(2).setVisible(true).setAlpha(this.reducedMotion ? 1 : 0);
    const finish = () => {
      if (finished || epoch !== this.viewEpoch) return;
      finished = true;
      deadline?.remove();
      this.viewFade?.remove();
      this.viewFade = undefined;
      this.finishViewTransition = undefined;
      outgoing.setVisible(false).setAlpha(0);
      incoming.setAlpha(1);
      this.viewTransitioning = false;
      this.input.enabled = inputEnabled;
      done?.();
      const apply = this.pendingCatalogApply;
      this.pendingCatalogApply = undefined;
      apply?.();
    };
    this.finishViewTransition = finish;
    if (this.reducedMotion) { finish(); return; }
    this.viewFade = this.tweens.add({ targets: incoming, alpha: 1, duration: 350, ease: 'Sine.easeOut', onComplete: finish, onStop: finish });
    // killTweensOf destroys without onStop; recover if another lifecycle path cancels it.
    deadline = this.time.delayedCall(750, finish);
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
    this.rightNavigation=this.add.container(this.scale.width-150,0).setDepth(35);
    this.hudContainer.add(this.rightNavigation);
    const mailbox=framedArt(this, 0,230,'quest_mailbox','closed',125).setDepth(35);
    mailbox.setInteractive({useHandCursor:true}).on('pointerup',()=>this.scene.start('RemediationQuestScene'));
    this.rightNavigation.add(mailbox);
    const navigation = (y: number, key: string, label: string, target: string) => {
      const control = this.add.container(0, y).setDepth(35);
      control.add([art(this, 0, -10, key, 100), this.add.text(0, 65, label, {
        fontFamily: "'Baloo 2', Nunito, sans-serif", fontSize: '24px', color: '#FFF8EE',
        stroke: '#5C3D2E', strokeThickness: 4, padding: {top: 6, bottom: 6}
      }).setOrigin(.5)]);
      control.setSize(150, 160).setInteractive({useHandCursor:true});
      let pressed = false;
      control.on('pointerdown', () => { pressed = true; if (!this.reducedMotion) control.setScale(1.04, .96); });
      control.on('pointerout', () => { pressed = false; control.setScale(1); });
      control.on('pointerup', () => { control.setScale(1); if (pressed) { if(target==='FamilySettingsScene')this.scene.start(target,{returnScene:'WorldMapScene',returnView:this.currentView,regionId:this.selectedRegionId});else this.scene.start(target); } pressed = false; });
      this.rightNavigation!.add(control);
    };
    navigation(405, 'wardrobe_navigation', 'Tủ đồ', 'ClosetScene');
    navigation(600, 'pause_gear', 'Cài đặt', 'FamilySettingsScene');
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
    // Canh chỉnh riêng từng nhân vật để khuôn mặt vào đúng tâm khung tròn (Bé Bo được cân chỉnh riêng, không ảnh hưởng Miu & Dino)
    const portraitTuning: Record<string, { dx: number; dy: number; angle?: number }> = {
      chibi_bo_superman: { dx: 9, dy: -2, angle: 2 },
      chibi_miu_cat: { dx: 0, dy: 0, angle: 0 },
      chibi_dino: { dx: 0, dy: 0, angle: 0 }
    };
    const tuning = portraitTuning[this.chosenAvatarKey] || { dx: 0, dy: 0, angle: 0 };
    const avatarHero = this.add.image(avatarOffsetX + tuning.dx, avatarOffsetY + 18 + tuning.dy, this.chosenAvatarKey)
      .setDisplaySize(120, 160);
    if (tuning.angle) {
      avatarHero.setAngle(tuning.angle);
    }

    // Circular mask ôm sát vòng tròn gỗ: cắt bỏ sạch thân và chân tay, CHỈ HIỆN ĐẦU KHUÔN MẶT BÉ!
    this.avatarMaskShape = this.make.graphics({});
    this.avatarMaskShape.fillStyle(0xffffff);
    this.avatarMaskShape.fillCircle(width / 2 + avatarOffsetX, hudY + avatarOffsetY, 36);
    const mask = this.avatarMaskShape.createGeometryMask();
    avatarHero.setMask(mask);
    const journalHit=this.add.zone(avatarOffsetX,avatarOffsetY,110,110).setInteractive({useHandCursor:true}).on('pointerup',()=>this.scene.start('AdventureJournalScene'));this.topBarContainer.add(journalHit);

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
        this.scene.start('CharacterSelectScene', { newProfile: false });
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
    // Settle the fade before resize rebuilds and cancels path tweens.
    this.finishViewTransition?.();
    const { width, height } = this.scale;

    // Căn giữa background biển nước
    if (this.overviewBg) {
      this.overviewBg.setPosition(width / 2, height / 2)
        .setDisplaySize(Math.max(width, 1920), Math.max(height, 1080));
    }

    // Keep all right-side actions inside the resized canvas in both map views.
    this.rightNavigation?.setPosition(width-150,0);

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
    this.regionGroups.forEach(({ group, region }) => group.setPosition(width * region.relX, height * region.relY));

    if(isAuthoredMapRegion(this.selectedRegionId)&&this.builtViews.has('region-level-path')){this.forestLevels=this.layoutLevels();this.rebuildPath();}
    // Cập nhật scroll bounds cho Path
    if (this.builtViews.has('region-level-path')) {
      this.maxScrollX = 0;
      this.cancelPathMotion();
      this.minScrollX = Math.min(0, width - this.pathWidth);
      const clampedX = Phaser.Math.Clamp(this.pathContainer.x, this.minScrollX, this.maxScrollX);
      this.pathContainer.setX(clampedX);
      this.pathScrollX = clampedX;
      this.pathNotice?.setPosition(width / 2, height - 46);
      this.savePathFocus();
      this.startPathIdle();
    }
  }

  private updateVirtualPathView(): void {
    if (this.currentView !== 'region-level-path') return;
    const scrollX = this.pathContainer.x;
    const screenW = this.scale.width;

    // 1. Virtual Background Panel Recycling (Tái sử dụng tuần hoàn 2-3 tấm nền)
    if (this.bgPanels.length > 0) {
      const viewLeft = -scrollX;
      const viewRight = viewLeft + screenW;
      const totalSpan = this.bgPanels.length * this.bgPanelWidth;

      for (const panel of this.bgPanels) {
        while (panel.x + this.bgPanelWidth < viewLeft - 200) {
          panel.x += totalSpan;
        }
        while (panel.x > viewRight + 200) {
          panel.x -= totalSpan;
        }
        const panelIdx = Math.round(panel.x / this.bgPanelWidth);
        panel.setFlipX(!isAuthoredMapRegion(this.selectedRegionId)&&Math.abs(panelIdx) % 2 === 1);
      }
    }

    // 2. Viewport Culling cho Level Nodes (Chỉ render node trong tầm nhìn, Draw Call = 0 cho node khuất)
    const buffer = 400;
    const cullLeft = -scrollX - buffer;
    const cullRight = -scrollX + screenW + buffer;

    this.levelNodes.forEach((node, levelId) => {
      const lvl = this.forestLevels.find(l => l.levelId === levelId);
      if (!lvl) return;
      const inView = lvl.x >= cullLeft && lvl.x <= cullRight;
      if (node.container.visible !== inView) {
        node.container.setVisible(inView);
        if (inView) {
          if (node.access !== 'locked') node.hit.setInteractive({ useHandCursor: true });
        } else {
          node.hit.disableInteractive();
        }
      }
    });
  }

  update(): void {
    if(!this.viewTransitioning&&!this.islandHopping&&!this.isMovingHero&&!this.finishAdditionReveal&&!this.finishRiverReveal){
      const apply=this.pendingIslandPermissionApply;this.pendingIslandPermissionApply=undefined;apply?.();
    }
    this.revealAdditionIsland();
    for(const regionId of AUTHORED_MAP_REGIONS)this.revealRiverIsland(regionId);
    if(this.pendingManagedOverview)this.refreshManagedOverview();
    if(!this.viewTransitioning&&!this.islandHopping&&!this.isMovingHero){
      if(this.pendingOverviewRefresh)this.refreshRiverOverview();
      const apply=this.pendingCatalogApply;this.pendingCatalogApply=undefined;apply?.();
      const mapApplies=[...this.pendingMapApplies.values()];this.pendingMapApplies.clear();mapApplies.forEach(apply=>apply());
    }
    if (this.currentView === 'region-level-path') {
      this.updateVirtualPathView();
    }
  }

  shutdown(): void {
    this.pendingIslandPermissionApply=undefined;
    window.removeEventListener('focus',this.onIslandPermissionFocus);
    this.closeAuthorEasterEgg?.();
    this.unbuiltIslandTaps.reset();
    this.optimisticIslands.clear();
    this.pendingIslandEntry=undefined;
    this.viewEpoch++; soundService.stopVoice();
    this.pendingCatalogApply = undefined;this.pendingMapApplies.clear();
    this.finishViewTransition = undefined;
    this.viewFade?.remove(); this.viewFade = undefined;
    this.finishAdditionReveal=undefined;this.finishRiverReveal=undefined;this.pendingManagedOverview=false;
    this.stopLooking();
    this.scale.off('resize', this.handleResize, this);
    this.cancelPathMotion();
    this.savePathFocus();
    this.input.off('pointerdown', this.onPathPointerDown, this);
    this.input.off('pointermove', this.onPathPointerMove, this);
    this.input.off('pointerup', this.onPathPointerUp, this);
    this.input.off('pointerupoutside', this.onPathPointerOutside, this);
    window.removeEventListener('blur', this.onPathBlur);
    this.avatarMaskShape?.destroy();
    this.avatarMaskShape = undefined;
  }
}
