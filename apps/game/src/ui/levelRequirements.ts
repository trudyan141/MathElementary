import Phaser from 'phaser';
import { art } from './gameplayArt';
import { gamePreference } from '../services/preferences';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';

const questionContexts = new WeakMap<Phaser.Scene, string>();

/** Shared parchment, runtime question text; preference only hides this caption. */
export function levelRequirements(scene: Phaser.Scene, title: string, prompt: string,options:{large?:boolean}={}) {
  // Read the instruction whenever a question is shown; Grade 1 players may not
  // be able to read the caption. speakPrompt respects the voice/mute settings.
  if (!questionContexts.has(scene)) scene.events.once('shutdown', () => { questionContexts.delete(scene); soundService.stopVoice(); });
  if (questionContexts.get(scene) !== prompt) soundService.speakPrompt(prompt);
  questionContexts.set(scene, prompt);
  const width = Math.max(260, Math.min(1100, scene.scale.width - 620));
  const panel = scene.add.container(scene.scale.width / 2 - 60, 90).setDepth(25);
  panel.add([
    art(scene, 0, 0, 'level_requirements_frame', 150).setDisplaySize(width, 150),
    scene.add.text(0, -34, title, {
      fontFamily: 'Nunito, sans-serif', fontSize: '24px', fontStyle: 'bold',
      color: '#5C3D2E', align: 'center', wordWrap: { width: width - 110 }
    }).setOrigin(.5),
    scene.add.text(0, 20, prompt, {
      fontFamily: 'Nunito, sans-serif', fontSize: '22px', fontStyle: 'bold',
      color: '#5C3D2E', align: 'center', wordWrap: { width: width - 110 }
    }).setOrigin(.5)
  ]);
  const titleText=panel.list[1] as Phaser.GameObjects.Text, questionText=panel.list[2] as Phaser.GameObjects.Text;
  if(options.large){
    const padding=24,contentWidth=width*.84-padding*2;
    titleText.setFontSize(32).setWordWrapWidth(contentWidth);
    questionText.setFontSize(48).setWordWrapWidth(contentWidth);
  }
  const contentHeight=titleText.height+questionText.height+56;
  // Large-caption consumers use the parchment interior (18%..82%), excluding wood/leaves.
  const panelHeight=options.large?Math.max(220,(titleText.height+questionText.height+14+40)/.64):Math.max(150,contentHeight);
  (panel.list[0] as Phaser.GameObjects.Image).setDisplaySize(width,panelHeight);
  panel.setY(Math.max(90,panelHeight/2+12));
  titleText.setY(-panelHeight/2+24+titleText.height/2);
  questionText.setY(titleText.y+titleText.height/2+12+questionText.height/2);
  if(options.large){
    titleText.setY(-panelHeight*.32+20+titleText.height/2);
    questionText.setY(titleText.y+titleText.height/2+14+questionText.height/2);
  }
  // A sibling of the caption: hiding words does not hide the replay control.
  const listen = scene.add.container(panel.x + width / 2 + 70, 110).setDepth(26);
  const speaker = art(scene, 0, 0, 'audio_speaker', 62);
  listen.add(speaker).setSize(96, 96).setInteractive({ useHandCursor: true });
  panel.setData('listenControl',listen);
  let pressed: number | undefined, lastTap = -Infinity;
  listen.on('pointerdown', (p: Phaser.Input.Pointer) => { pressed = p.id; });
  listen.on('pointerout', () => { pressed = undefined; });
  listen.on('pointerup', (p: Phaser.Input.Pointer) => {
    if (pressed !== p.id || scene.time.now - lastTap < 350) return;
    pressed = undefined; lastTap = scene.time.now;
    const current = panel.list[2] as Phaser.GameObjects.Text;
    soundService.replayQuestion(current.text);
    if (!prefersReducedMotion()) scene.tweens.add({ targets: listen, scaleX: 1.06, scaleY: .94, duration: 100, yoyo: true });
  });
  const refresh = () => speaker.setAlpha(soundService.muted || !soundService.settings.voice || soundService.audioUnavailable ? .5 : 1);
  scene.events.on('update', refresh);
  panel.once('destroy', () => {
    scene.events.off('update', refresh);
    listen.destroy();
  });
  return panel.setVisible(gamePreference('showLevelRequirements'));
}
