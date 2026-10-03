import type Phaser from 'phaser';
import { art } from './gameplayArt';
import { gamePreference } from '../services/preferences';
import { soundService } from '../services/audio';

/** Shared parchment, runtime question text; preference only hides this caption. */
export function levelRequirements(scene: Phaser.Scene, title: string, prompt: string) {
  // Read the instruction whenever a question is shown; Grade 1 players may not
  // be able to read the caption. speakPrompt respects the voice/mute settings.
  soundService.speakPrompt(prompt);
  const width = Math.min(1100, scene.scale.width - 360);
  const panel = scene.add.container(scene.scale.width / 2, 90).setDepth(25);
  panel.add([
    art(scene, 0, 0, 'level_requirements_frame', 150).setDisplaySize(width, 150),
    scene.add.text(0, -34, title, {
      fontFamily: 'Nunito, sans-serif', fontSize: '24px', fontStyle: 'bold',
      color: '#5C3D2E', align: 'center', wordWrap: { width: width - 150 }
    }).setOrigin(.5),
    scene.add.text(0, 20, prompt, {
      fontFamily: 'Nunito, sans-serif', fontSize: '22px', fontStyle: 'bold',
      color: '#5C3D2E', align: 'center', wordWrap: { width: width - 150 }
    }).setOrigin(.5)
  ]);
  return panel.setVisible(gamePreference('showLevelRequirements'));
}
