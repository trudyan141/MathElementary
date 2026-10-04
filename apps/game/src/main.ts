import {PlaceValueScene,MeasureLengthScene,ClockHourScene,CalendarDayScene,SpatialBlocksScene,BusTripScene,EnhancedTasksScene,TenQuestionReviewScene} from './scenes/Phase3GamesScene';
import {CountLifeShapesScene} from './scenes/CountLifeShapesScene';
import {MatchGroupsScene} from './scenes/MatchGroupsScene';
import {MatchPictureSumScene} from './scenes/MatchPictureSumScene';
import {CountCategoryScene} from './scenes/CountCategoryScene';
import {CountCompositeScene} from './scenes/CountCompositeScene';
import { isPreviewWindow } from './services/pinnedRuntime';
import Phaser from 'phaser';
import { soundService } from './services/audio';
import { installTextureBudget } from './services/textureBudget';
import { voiceClient } from './services/voiceClient';
import { SessionRecoveryScene } from './scenes/SessionRecoveryScene';
import { registerOfflineCache } from './services/offline';
import { installPerformanceProbe } from './services/performanceProbe';
import { installSceneHandoff } from './services/sceneHandoff';
import { trackGameVisit } from './services/analytics';
import { ConnectionStatusScene } from './scenes/ConnectionStatusScene';
import { PauseControlsScene } from './scenes/PauseControlsScene';
import { FamilySettingsScene } from './scenes/FamilySettingsScene';
import { VictoryScene } from './scenes/VictoryScene';
import { TapCountScene } from './scenes/TapCountScene';
import { FamilyAuthScene } from './scenes/FamilyAuthScene';
import { LoadingBootstrapScene } from './scenes/LoadingBootstrapScene';
import { InitialLoadingScene } from './scenes/InitialLoadingScene';
import { HomeLandingScene } from './scenes/HomeLandingScene';
import { CharacterSelectScene } from './scenes/CharacterSelectScene';
import { WorldMapScene } from './scenes/WorldMapScene';
import { PuzzleGateScene } from './scenes/PuzzleGateScene';
import { SummaryRetryScene } from './scenes/SummaryRetryScene';
import { CompareBalanceScene } from './scenes/CompareBalanceScene';
import {SelectExtremeScene} from './scenes/SelectExtremeScene';
import { DragDropScene } from './scenes/DragDropScene';
import { NumberLineScene } from './scenes/NumberLineScene';
import { MissingNumberScene } from './scenes/MissingNumberScene';
import { FriendlyBossScene } from './scenes/FriendlyBossScene';
import { ForestBossRunScene } from './scenes/ForestBossRunScene';
import { AdventureJournalScene } from './scenes/AdventureJournalScene';
import { ClosetScene } from './scenes/ClosetScene';
import { RemediationQuestScene } from './scenes/RemediationQuestScene';
import { SortingEggsScene } from './scenes/SortingEggsScene';
import { ExamLevelPathScene } from './scenes/ExamLevelPathScene';
import { setupMobileFullscreen } from './services/mobileFullscreen';

if (typeof window !== 'undefined') {
  (window as unknown as { Phaser: typeof Phaser }).Phaser = Phaser;
}

/**
 * Tính toán kích thước canvas ngang tối ưu theo tỉ lệ màn hình thiết bị thực tế
 * Base height luôn là 1080px.
 * Dynamic width chạy từ 1920 (chuẩn 16:9) tới 2560 (màn hình điện thoại 20:9 hoặc 21:9 dài)
 * Giúp màn hình khi xoay ngang luôn FULL 100%, không bị viền đen hay dải kem ở 2 bên.
 */
export function getResponsiveGameDimensions(): { width: number; height: number } {
  if (typeof window === 'undefined') {
    return { width: 1920, height: 1080 };
  }
  const screenW = window.innerWidth;
  const screenH = window.innerHeight;
  // Luôn tính aspect ratio theo chiều ngang (cạnh dài chia cạnh ngắn)
  const aspect = Math.max(screenW, screenH) / (Math.min(screenW, screenH) || 1);
  const baseHeight = 1080;
  const dynamicWidth = Math.max(1920, Math.min(2560, Math.round(baseHeight * aspect)));
  return { width: dynamicWidth, height: baseHeight };
}

const initialDimensions = getResponsiveGameDimensions();

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.CANVAS,
  parent: 'game-container',
  backgroundColor: '#2b1810',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: initialDimensions.width,
    height: initialDimensions.height,
  },
  render: {
    antialias: true,
    roundPixels: true,
  },
  loader: { timeout: 15000, maxRetries: 1 },
  callbacks: { postBoot: game => {
    installSceneHandoff(game); installTextureBudget(game); installPerformanceProbe(game);
    trackGameVisit();
    for (const scene of game.scene.scenes) {
      scene.events.on('shutdown', () => soundService.stopVoice());
      scene.events.on('pause', () => soundService.stopVoice());
    }
  } },
  scene: [LoadingBootstrapScene,PlaceValueScene,MeasureLengthScene,ClockHourScene,CalendarDayScene,SpatialBlocksScene,BusTripScene,EnhancedTasksScene,TenQuestionReviewScene, InitialLoadingScene, HomeLandingScene, FamilyAuthScene, CharacterSelectScene, WorldMapScene, TapCountScene, PuzzleGateScene, CompareBalanceScene, SelectExtremeScene, CountCompositeScene, CountCategoryScene, CountLifeShapesScene, MatchGroupsScene, MatchPictureSumScene, DragDropScene, NumberLineScene, MissingNumberScene, FriendlyBossScene, ForestBossRunScene, SortingEggsScene, RemediationQuestScene, ExamLevelPathScene, ClosetScene, AdventureJournalScene, FamilySettingsScene, PauseControlsScene, ConnectionStatusScene, SessionRecoveryScene, SummaryRetryScene, VictoryScene]
};

export function setupResponsiveScale(game: Phaser.Game) {
  if (typeof window === 'undefined') return;

  const updateSize = () => {
    const { width, height } = getResponsiveGameDimensions();
    if (game.scale.width !== width || game.scale.height !== height) {
      game.scale.setGameSize(width, height);
      game.scale.refresh();
    }
  };

  const timers=new Set<ReturnType<typeof setTimeout>>();
  const deferred=()=>{const timer=setTimeout(()=>{timers.delete(timer);updateSize();},150);timers.add(timer);};
  window.addEventListener('resize',updateSize);
  window.addEventListener('orientationchange',deferred);
  document.addEventListener('fullscreenchange',deferred);
  document.addEventListener('webkitfullscreenchange',deferred);
  game.events.once('destroy',()=>{window.removeEventListener('resize',updateSize);window.removeEventListener('orientationchange',deferred);document.removeEventListener('fullscreenchange',deferred);document.removeEventListener('webkitfullscreenchange',deferred);for(const timer of timers)clearTimeout(timer);});
}

export function launchGame() {
  void registerOfflineCache();
  const game = new Phaser.Game(gameConfig);
  void voiceClient.refresh();
  const unlock = () => soundService.unlock();
  document.addEventListener('pointerdown', unlock, { capture: true });
  document.addEventListener('touchstart', unlock, { capture: true, passive: true });
  document.addEventListener('touchend', unlock, { capture: true, passive: true });
  document.addEventListener('keydown', unlock);
  game.events.once('destroy', () => {
    document.removeEventListener('pointerdown', unlock, { capture: true });
    document.removeEventListener('touchstart', unlock, { capture: true });
    document.removeEventListener('touchend', unlock, { capture: true });
    document.removeEventListener('keydown', unlock);
    soundService.stopVoice();
  });
  setupResponsiveScale(game);
  setupMobileFullscreen(game);
  return game;
}

// Đăng ký sớm bộ bắt sự kiện fullscreen cho mobile ngay khi module được load
if (typeof window !== 'undefined' && !isPreviewWindow()) {
  setupMobileFullscreen();
  window.addEventListener('load', async () => {
    if (document.fonts) {
      try {
        await document.fonts.ready;
      } catch (e) {
        console.warn('Fonts ready check skipped', e);
      }
    }
    launchGame();
  });
}
