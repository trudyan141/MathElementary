import {gamePreference} from '../services/preferences';
import type Phaser from 'phaser';
import { art } from './gameplayArt';
import { soundService } from '../services/audio';
export const VISUAL_HELP_ASSETS=['caption_hint_mark','nene_quiet_help'];
export function needsVisualVoice(){return soundService.audioUnavailable||soundService.muted||soundService.settings.voice===0;}
/** Static cue also works with muted sound and reduced motion. */
export function visualHint(scene:Phaser.Scene,x:number,y:number){if(!gamePreference('autoHints'))return undefined;return art(scene,x,y-85,'caption_hint_mark',78).setDepth(50);}
