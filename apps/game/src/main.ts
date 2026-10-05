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
import { setupMobileFullscreen, MOBILE_HELP_CHANGE } from './services/mobileFullscreen';
import { getResponsiveGameDimensions, syncMobileViewport } from './services/mobileViewport';
import { MobileDisplayHelpScene } from './scenes/MobileDisplayHelpScene';
export { getResponsiveGameDimensions } from './services/mobileViewport';

if (typeof window !== 'undefined') {
  (window as unknown as { Phaser: typeof Phaser }).Phaser = Phaser;
}

if (typeof window !== 'undefined' && !isPreviewWindow()) syncMobileViewport();

const initialDimensions = getResponsiveGameDimensions();

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.CANVAS,
  parent: 'game-container',
  backgroundColor: '#2b1810',
  // DevTools can enable touch after desktop boot; register both input sources now.
  input: { mouse: true, touch: { capture: true } },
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
  scene: [LoadingBootstrapScene,MobileDisplayHelpScene,PlaceValueScene,MeasureLengthScene,ClockHourScene,CalendarDayScene,SpatialBlocksScene,BusTripScene,EnhancedTasksScene,TenQuestionReviewScene, InitialLoadingScene, HomeLandingScene, FamilyAuthScene, CharacterSelectScene, WorldMapScene, TapCountScene, PuzzleGateScene, CompareBalanceScene, SelectExtremeScene, CountCompositeScene, CountCategoryScene, CountLifeShapesScene, MatchGroupsScene, MatchPictureSumScene, DragDropScene, NumberLineScene, MissingNumberScene, FriendlyBossScene, ForestBossRunScene, SortingEggsScene, RemediationQuestScene, ExamLevelPathScene, ClosetScene, AdventureJournalScene, FamilySettingsScene, PauseControlsScene, ConnectionStatusScene, SessionRecoveryScene, SummaryRetryScene, VictoryScene]
};

export function setupResponsiveScale(game: Phaser.Game) {
  if (typeof window === 'undefined') return;
  let frame = 0;
  const update = () => {
    frame = 0;
    if (!isPreviewWindow()) syncMobileViewport();
    const { width, height } = getResponsiveGameDimensions();
    if (game.scale.width !== width || game.scale.height !== height) game.scale.setGameSize(width, height);
    // Even unchanged logical dimensions can have new CSS bounds / pointer coordinates.
    game.scale.refresh();
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const events = ['resize', 'orientationchange', MOBILE_HELP_CHANGE, 'pageshow'];
  events.forEach(event => window.addEventListener(event, schedule));
  document.addEventListener('fullscreenchange', schedule);
  document.addEventListener('webkitfullscreenchange', schedule);
  window.visualViewport?.addEventListener('resize', schedule);
  window.visualViewport?.addEventListener('scroll', schedule);
  schedule();
  game.events.once('destroy', () => {
    if (frame) cancelAnimationFrame(frame);
    events.forEach(event => window.removeEventListener(event, schedule));
    document.removeEventListener('fullscreenchange', schedule);
    document.removeEventListener('webkitfullscreenchange', schedule);
    window.visualViewport?.removeEventListener('resize', schedule);
    window.visualViewport?.removeEventListener('scroll', schedule);
  });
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
  game.events.once('destroy', setupMobileFullscreen());
  return game;
}

// Capture optional installation availability early; never request fullscreen on load.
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
