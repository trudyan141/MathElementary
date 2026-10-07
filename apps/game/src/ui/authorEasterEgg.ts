import Phaser from 'phaser';
import { art } from './gameplayArt';
import { soundService } from '../services/audio';

export const AUTHOR_EASTER_EGG_ART = ['author_idle', 'author_bow', 'author_speech_bubble', 'close_button'];
export const AUTHOR_APOLOGY = 'Tôi hết tokens làm tiếp rồi các bạn chịu khó chờ đợi 1 thời gian nhé.';
const UNBUILT_ISLANDS = new Set(['shape_city', 'measurement_mountain', 'time_castle']);

/** Counts completed taps per island, only for the three future lands. Scene-local. */
export class UnbuiltIslandTaps {
  private counts = new Map<string, number>();
  tap(regionId: string): boolean {
    if (!UNBUILT_ISLANDS.has(regionId)) return false;
    const count = (this.counts.get(regionId) || 0) + 1;
    this.counts.set(regionId, count % 3);
    return count === 3;
  }
  reset(): void { this.counts.clear(); }
}

/** Owns its input shield, looping bow, resize listener and cleanup. */
export function showAuthorEasterEgg(scene: Phaser.Scene, reducedMotion: boolean, onClose: () => void): () => void {
  const root = scene.add.container(0, 0).setDepth(200);
  const shield = scene.add.rectangle(0, 0, 1, 1, 0x203322, .52).setOrigin(0).setInteractive();
  const bubble = art(scene, 0, 0, 'author_speech_bubble', 200).setOrigin(0);
  const copy = scene.add.text(0, 0, AUTHOR_APOLOGY, {
    fontFamily: "'Baloo 2', 'Fredoka', sans-serif", fontSize: '36px',
    color: '#5C3D2E', align: 'center', lineSpacing: 5,
    padding: { left: 4, right: 4, top: 6, bottom: 6 },
  }).setOrigin(.5, 0);
  const actor = scene.add.container(0, 0);
  const idle = art(scene, 0, 0, 'author_idle', 460).setOrigin(.5, 1);
  const bow = art(scene, 0, 0, 'author_bow', 400).setOrigin(.5, 1).setAlpha(reducedMotion ? 1 : 0);
  idle.setAlpha(reducedMotion ? 0 : 1);
  actor.add([idle, bow]);
  const closeImage = art(scene, 0, 0, 'close_button', 76).setDisplaySize(76, 76);
  const closeHit = scene.add.zone(0, 0, 88, 88).setInteractive({ useHandCursor: true });
  root.add([shield, bubble, copy, actor, closeImage, closeHit]);
  let closed = false;
  const ownedTweens: Phaser.Tweens.Tween[] = [];
  const layout = () => {
    const { width, height } = scene.scale;
    shield.setSize(width, height);
    shield.setInteractive(new Phaser.Geom.Rectangle(0, 0, width, height), Phaser.Geom.Rectangle.Contains);
    const bubbleWidth = Math.min(830, width - 64);
    copy.setWordWrapWidth(bubbleWidth * .84 - 8);
    // The generated bubble body occupies y=0..84%; its tail owns the rest.
    // Measure wrapped text first, then grow the body instead of shrinking the font.
    const bubbleHeight = Math.max(210, (copy.height + 46) / .84);
    const actorHeight = Math.min(460, Math.max(220, height - bubbleHeight - 200));
    const bubbleX = (width - bubbleWidth) / 2;
    const bubbleY = Math.max(165, (height - bubbleHeight - actorHeight) / 2);
    bubble.setPosition(bubbleX, bubbleY).setDisplaySize(bubbleWidth, bubbleHeight);
    copy.setPosition(width / 2, bubbleY + (bubbleHeight * .84 - copy.height) / 2);
    // Tail tip ends beside the head; feet and art never enter the text body.
    const actorX = Math.min(width - actorHeight * .34 - 24, bubbleX + bubbleWidth * .86);
    actor.setPosition(actorX, bubbleY + bubbleHeight - 8 + actorHeight);
    idle.setScale(actorHeight / idle.height);
    bow.setScale(actorHeight * .88 / bow.height);
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * .15 + 90)));
    closeImage.setPosition(safeX, 110);
    closeHit.setPosition(safeX, 110);
  };
  const cleanup = () => {
    if (closed) return;
    closed = true;
    scene.scale.off('resize', layout);
    scene.input.keyboard?.off('keydown-ESC', cleanup);
    scene.events.off(Phaser.Scenes.Events.SHUTDOWN, cleanup);
    ownedTweens.forEach(tween => tween.remove());
    soundService.stopVoice();
    root.destroy(true);
    onClose();
  };
  closeHit.on('pointerup', cleanup);
  scene.scale.on('resize', layout);
  scene.input.keyboard?.on('keydown-ESC', cleanup);
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, cleanup);
  layout();
  if (!reducedMotion) {
    // Keep bowing while the popup is open; cleanup removes the owned loop.
    const pose = { progress: 0 };
    ownedTweens.push(scene.tweens.add({
      targets: pose, progress: 1, delay: 350, duration: 450, hold: 1300,
      yoyo: true, repeat: -1, repeatDelay: 650, ease: 'Sine.easeInOut',
      onUpdate: () => { idle.setAlpha(1 - pose.progress); bow.setAlpha(pose.progress); },
    }));
  }
  soundService.stopVoice();
  soundService.speakPrompt(AUTHOR_APOLOGY);
  return cleanup;
}
