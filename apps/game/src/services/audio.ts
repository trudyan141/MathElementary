import { isPreviewWindow,pinned } from './pinnedRuntime';
/**
 * Math for Kids — Audio Service & Procedural Sound Synthesizer
 * 
 * Căn cứ: phaser-game-juice skill & MASTER_PLAN.md (§8.1, §8.3)
 * - 100% âm thanh dịu êm, thân thiện với trẻ nhỏ 5–7 tuổi
 * - Pop chime vui tươi khi làm đúng
 * - Bloop mềm mại khi làm sai (TUYỆT ĐỐI KHÔNG DÙNG CÒI HÚ HAY ÂM BÁO CHÁY)
 * - Giọng đọc tiếng Việt (vi-VN) qua Web Speech API / TTS hook khi trẻ dừng 3.0s
 */

import { voiceClient, type PreparedVoice } from './voiceClient';
import { normalizeVoiceText, type VoiceConfig } from '../../../../packages/shared-types/src/voice';
import { initVoice, speak as browserSpeak, unlockTTS, stopTTS } from './browserTts';
export type SceneSound = {stop:()=>void;pause:()=>void;resume:()=>void;refreshVolume:()=>void};
class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private voiceSource?:AudioBufferSourceNode;
  private voiceGain?:GainNode;
  private decoded = new Map<ArrayBuffer, AudioBuffer>();
  private decodePending = new Map<ArrayBuffer, Promise<AudioBuffer>>();
  private voiceGeneration=0;
  private manualQuestionUntil=0;
  private musicGain?:GainNode;
  private musicTimer?:ReturnType<typeof setInterval>;
  private sceneSounds=new Set<SceneSound>();
  private deliveryBellBuffer?:AudioBuffer;
  audioUnavailable=false;
  settings={music:.35,effects:.7,voice:.8,reducedMotion:false};
  constructor(){if(isPreviewWindow())return;try{Object.assign(this.settings,JSON.parse(localStorage.getItem('math_kids_audio_settings')||'{}'));}catch{}}
  setVolume(channel:'music'|'effects'|'voice',value:number){this.settings[channel]=Math.max(0,Math.min(1,value));if(channel==='voice'){if(this.voiceGain)this.voiceGain.gain.value=this.settings.voice;if(!this.settings.voice)this.stopVoice();}if(channel==='music'&&this.musicGain)this.musicGain.gain.value=this.isMuted?0:this.settings.music;if(channel==='effects')this.sceneSounds.forEach(sound=>this.settings.effects?sound.refreshVolume():sound.stop());this.saveSettings();}
  setReducedMotion(value:boolean){this.settings.reducedMotion=value;this.saveSettings();}
  private saveSettings(){try{!isPreviewWindow() && localStorage.setItem('math_kids_audio_settings',JSON.stringify(this.settings));}catch{}}

  private getContext(): AudioContext | null {
    if(pinned()?.thumbnail)return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        try{this.ctx = new AudioCtx();}catch{this.audioUnavailable=true;return null;}
      }else this.audioUnavailable=true;
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(()=>{this.audioUnavailable=true;});
    }
    if(this.ctx&&!this.musicTimer)this.startMusic(this.ctx);
    return this.ctx;
  }
  private startMusic(ctx:AudioContext){
    this.musicGain=ctx.createGain();this.musicGain.gain.value=this.isMuted?0:this.settings.music;this.musicGain.connect(ctx.destination);
    const melody=[261.63,329.63,392,329.63,293.66,349.23,440,349.23,0,0];let step=0;
    this.musicTimer=setInterval(()=>{const frequency=melody[step++%melody.length];if(!frequency||this.isMuted||ctx.state!=='running'||typeof document!=='undefined'&&document.hidden)return;
      const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;osc.type='sine';osc.frequency.value=frequency;
      gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(.025,now+.08);gain.gain.exponentialRampToValueAtTime(.0001,now+.65);
      osc.connect(gain);gain.connect(this.musicGain!);osc.start(now);osc.stop(now+.7);
    },900);
  }

  /** Short material cues, synthesized locally; no network or asset download. */
  playMaterial(kind:'wood'|'paper'|'clock'|'step'|'water') {
    if(this.isMuted||!this.settings.effects)return;
    const ctx=this.getContext();if(!ctx)return;
    const now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();
    const pitch={wood:330,paper:720,clock:1150,step:210,water:540}[kind],duration=kind==='water'?.24:kind==='paper'?.13:.07;
    osc.type=kind==='wood'?'triangle':'sine';osc.frequency.setValueAtTime(pitch,now);osc.frequency.exponentialRampToValueAtTime(pitch*.65,now+duration);
    gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(.09*this.settings.effects,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    osc.connect(gain);gain.connect(ctx.destination);osc.onended=()=>{osc.disconnect();gain.disconnect();};osc.start(now);osc.stop(now+duration+.01);
  }

  /** Soft toy-engine acceleration; explicitly owned and stopped by its scene. */
  playBusDeparture(durationMs=1150):SceneSound {return this.playDeparture(false,durationMs);}
  playBoatDeparture(durationMs=1150):SceneSound {return this.playDeparture(true,durationMs);}
  private playDeparture(boat:boolean,durationMs:number):SceneSound {
    const ctx=this.getContext();let remaining=durationMs,started=0,nodes:AudioScheduledSourceNode[]=[],gain:GainNode|undefined,filter:BiquadFilterNode|undefined,ended=false;
    const detach=()=>{for(const node of nodes){node.onended=null;try{node.stop();}catch{}node.disconnect();}nodes=[];gain?.disconnect();filter?.disconnect();gain=undefined;filter=undefined;};
    const sound:SceneSound={
      stop:()=>{if(ended)return;ended=true;remaining=0;detach();this.sceneSounds.delete(sound);},
      pause:()=>{if(!nodes.length||!ctx)return;remaining=Math.max(0,remaining-(ctx.currentTime-started)*1000);detach();},
      resume:()=>{
        if(ended||nodes.length||!ctx||remaining<=0||this.isMuted||!this.settings.effects){if(!ctx||remaining<=0||this.isMuted||!this.settings.effects)sound.stop();return;}
        started=ctx.currentTime;const seconds=remaining/1000;
        gain=ctx.createGain();filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=boat?1200:450;
        gain.gain.setValueAtTime(.0001,started);gain.gain.linearRampToValueAtTime(.065*this.settings.effects,started+.06);gain.gain.exponentialRampToValueAtTime(.0001,started+seconds);
        filter.connect(gain);gain.connect(ctx.destination);
        nodes=[1,2].map(harmonic=>{const node=ctx.createOscillator();node.type=boat?'sine':'triangle';node.frequency.setValueAtTime((boat?90:65)*harmonic,started);node.frequency.linearRampToValueAtTime((boat?110:135)*harmonic,started+seconds*.65);node.connect(filter!);node.start(started);node.stop(started+seconds+.02);return node;});
        if(boat){
          const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*seconds),ctx.sampleRate),samples=buffer.getChannelData(0);
          let wave=0;for(let i=0;i<samples.length;i++){wave=(wave+(Math.random()*2-1)*.16)*.9;samples[i]=wave;}
          const wash=ctx.createBufferSource();wash.buffer=buffer;wash.connect(filter);wash.start(started);wash.stop(started+seconds);nodes.push(wash);
          const horn=ctx.createOscillator();horn.type='sine';horn.frequency.value=330;horn.connect(filter);horn.start(started);horn.stop(started+Math.min(.22,seconds));nodes.push(horn);
        }
        nodes[0].onended=()=>sound.stop();
      },
      refreshVolume:()=>{if(gain&&ctx)gain.gain.setValueAtTime(.065*this.settings.effects,ctx.currentTime);},
    };
    this.sceneSounds.add(sound);sound.resume();return sound;
  }

  playPop() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);

    gain.gain.setValueAtTime(0.2*this.settings.effects, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.onended = () => { try { osc.disconnect(); gain.disconnect(); } catch {} };

    osc.start(now);
    osc.stop(now + 0.09);
  }

  /** Generated soft applause, owned by the modal; mute/volume/scene teardown are immediate. */
  playIslandApplause(buffer?: AudioBuffer): SceneSound { return this.playSceneEffect(buffer); }

  playSceneEffect(buffer?: AudioBuffer): SceneSound {
    const ctx=this.getContext();let source:AudioBufferSourceNode|undefined,gain:GainNode|undefined,offset=0,started=0,ended=false;
    const detach=()=>{if(source){source.onended=null;try{source.stop();}catch{}source.disconnect();source=undefined;}gain?.disconnect();gain=undefined;};
    const sound:SceneSound={
      stop:()=>{ended=true;detach();this.sceneSounds.delete(sound);},
      pause:()=>{if(source&&ctx)offset+=ctx.currentTime-started;detach();},
      resume:()=>{
        if(ended||source)return;
        if(!ctx||!buffer||offset>=buffer.duration||this.isMuted||!this.settings.effects){sound.stop();return;}
        // Unsupported/failed audio decoding must never interrupt the reward modal.
        try {
          started=ctx.currentTime;source=ctx.createBufferSource();source.buffer=buffer;gain=ctx.createGain();
          gain.gain.value=this.settings.effects*.65;source.connect(gain);gain.connect(ctx.destination);
          source.onended=()=>sound.stop();source.start(0,offset);
        } catch { sound.stop(); }
      },
      refreshVolume:()=>{if(gain&&ctx)gain.gain.setValueAtTime(this.settings.effects*.65,ctx.currentTime);},
    };
    this.sceneSounds.add(sound);sound.resume();return sound;
  }

  /** A soft struck brass bell; scene-owned so pause, mute and shutdown stop it. */
  playDeliveryBell():SceneSound {
    const silent:SceneSound={stop:()=>{},pause:()=>{},resume:()=>{},refreshVolume:()=>{}};
    if(this.isMuted||!this.settings.effects)return silent;
    const ctx=this.getContext();if(!ctx)return silent;
    if(!this.deliveryBellBuffer){
      const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.75),ctx.sampleRate),samples=buffer.getChannelData(0);
      for(let i=0;i<samples.length;i++){
        const t=i/ctx.sampleRate,attack=Math.min(1,t/.006),release=Math.min(1,(.75-t)/.05);
        samples[i]=attack*release*(.25*Math.sin(2*Math.PI*880*t)*Math.exp(-5*t)+.10*Math.sin(2*Math.PI*1773*t)*Math.exp(-8*t)+.045*Math.sin(2*Math.PI*2350*t)*Math.exp(-12*t));
      }
      this.deliveryBellBuffer=buffer;
    }
    return this.playSceneEffect(this.deliveryBellBuffer);
  }

  /** A short warm bell cue for opening Làng Phép Cộng; never starts background audio. */
  playAdditionChime() {
    if (this.isMuted || !this.settings.effects) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [392, 493.88, 587.33].forEach((frequency, index) => {
      const start = now + index * .105;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(.0001, start);
      gain.gain.linearRampToValueAtTime(.12 * this.settings.effects, start + .025);
      gain.gain.exponentialRampToValueAtTime(.0001, start + .42);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.onended = () => { osc.disconnect(); gain.disconnect(); };
      osc.start(start); osc.stop(start + .44);
    });
  }

  playCorrectChime() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Chuỗi nốt vui nhộn Đô - Mi - Sol - Đố (C5 - E5 - G5 - C6)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      const start = now + idx * 0.07;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.25*this.settings.effects, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.onended = () => { try { osc.disconnect(); gain.disconnect(); } catch {} };

      osc.start(start);
      osc.stop(start + 0.26);
    });
  }

  playSoftRetry() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Âm "bloop" nhẹ nhàng (220Hz -> 180Hz), hoàn toàn không chói tai
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.2);

    gain.gain.setValueAtTime(0.18*this.settings.effects, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.onended = () => { try { osc.disconnect(); gain.disconnect(); } catch {} };

    osc.start(now);
    osc.stop(now + 0.23);
  }

  playFanfare() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Giai điệu chiến thắng rộn ràng
    const chords = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    const now = ctx.currentTime;

    chords.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      const start = now + idx * 0.08;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.3*this.settings.effects, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.onended = () => { try { osc.disconnect(); gain.disconnect(); } catch {} };

      osc.start(start);
      osc.stop(start + 0.42);
    });
  }

  /** Called synchronously from a touch/key gesture, before any network awaits. */
  unlock() {
    if(this.isMuted)return;
    const ctx=this.getContext();
    if(ctx){const source=ctx.createBufferSource();source.buffer=ctx.createBuffer(1,1,ctx.sampleRate);source.connect(ctx.destination);source.start();}
    unlockTTS();
    void initVoice();
    void voiceClient.refresh();
  }
  prepareVoice(textVi:string) {
    if(pinned()?.thumbnail||this.isMuted||!this.settings.voice)return;
    void voiceClient.refresh().then(() => voiceClient.prepare(textVi)).then(async voice=>{if(voice&&this.ctx?.state==='running')try{await this.decode(voice);}catch{}});
  }
  private async decode(voice:PreparedVoice): Promise<AudioBuffer> {
    const cached = this.decoded.get(voice.data); if (cached) return cached;
    const pending = this.decodePending.get(voice.data); if (pending) return pending;
    if (!this.ctx) throw new Error('Audio not unlocked');
    const task = this.ctx.decodeAudioData(voice.data.slice(0)).then(buffer => {
      this.decoded.set(voice.data, buffer);
      let size=0; for (const b of this.decoded.values()) size+=b.length*b.numberOfChannels*4;
      while(this.decoded.size>8||size>12*1024*1024){const oldest=this.decoded.keys().next().value!;const b=this.decoded.get(oldest)!;size-=b.length*b.numberOfChannels*4;this.decoded.delete(oldest);}
      return buffer;
    }).finally(() => this.decodePending.delete(voice.data));
    this.decodePending.set(voice.data,task);return task;
  }
  replayQuestion(textVi: string) {
    this.speakPrompt(textVi);
    this.manualQuestionUntil = Date.now() + Math.min(30000, Math.max(5000, textVi.length * 160));
  }
  speakHint(textVi: string) {
    if (Date.now() < this.manualQuestionUntil) return;
    this.speakPrompt(textVi);
  }
  speakPrompt(textVi: string) {
    if (pinned()?.thumbnail||this.isMuted||this.settings.voice===0) return;
    this.stopVoice();const generation=this.voiceGeneration;

    let fallbackStarted = false;
    const playCloudFallback = () => {
      if (generation !== this.voiceGeneration || this.isMuted || !this.settings.voice) return;
      if (fallbackStarted) return;
      fallbackStarted = true;
      this.audioUnavailable = true;
      const config = voiceClient.config;
      this.getContext();

      void voiceClient.prepare(textVi, config, true).then(async voice => {
        if (generation !== this.voiceGeneration || this.isMuted || !this.settings.voice) return;
        if (!voice || !this.ctx || this.ctx.state !== 'running') return;
        try {
          const buffer = await this.decode(voice);
          if (generation !== this.voiceGeneration || this.isMuted || !this.settings.voice) return;
          const source = this.voiceSource = this.ctx.createBufferSource(), gain = this.voiceGain = this.ctx.createGain();
          source.buffer = buffer; gain.gain.value = this.settings.voice; source.connect(gain); gain.connect(this.ctx.destination);
          source.onended = () => { source.disconnect(); gain.disconnect(); if (this.voiceSource === source) { this.voiceSource = undefined; this.voiceGain = undefined; } };
          source.start(); this.audioUnavailable = false;
        } catch { if (generation === this.voiceGeneration) this.audioUnavailable = true; }
      });
    };

    // Set default browser voice trực tiếp trên thiết bị (0ms network delay)
    const browserHandled = browserSpeak(textVi, {
      rate: 0.95,
      pitch: 1.0,
      volume: this.settings.voice,
      onError: () => {
        if (generation === this.voiceGeneration) {
          this.audioUnavailable = true;
          // Tự động kích hoạt Cloud Voice ngay khi Browser TTS báo lỗi trên thiết bị
          playCloudFallback();
        }
      },
      onEnd: () => { if (generation === this.voiceGeneration) this.audioUnavailable = false; },
    });
    if (browserHandled) {
      if (!fallbackStarted) this.audioUnavailable = false;
      return;
    }

    // Fallback cloud voice nếu browser speech synthesis không khả dụng (ví dụ mobile không có voice tiếng Việt)
    playCloudFallback();
  }
  stopVoice(){this.manualQuestionUntil=0;this.voiceGeneration++;try{this.voiceSource?.stop();}catch{}this.voiceSource=undefined;stopTTS();}
  private speakFallback(textVi:string,config:VoiceConfig,generation:number){
    if(generation!==this.voiceGeneration)return;
    if(!config?.policy?.browser?.enabled)return;
    const rate = config?.policy?.browser?.rate || 0.95;
    const pitch = config?.policy?.browser?.pitch || 1.0;
    const ok = browserSpeak(textVi, {
      rate,
      pitch,
      volume: this.settings.voice,
      onError: () => { if (generation === this.voiceGeneration) this.audioUnavailable = true; },
      onEnd: () => { if (generation === this.voiceGeneration) this.audioUnavailable = false; },
    });
    if (!ok) this.audioUnavailable = true;
    else this.audioUnavailable = false;
  }

  get muted(){return this.isMuted;}
  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if(this.musicGain)this.musicGain.gain.value=this.isMuted?0:this.settings.music;
    if(this.isMuted){this.stopVoice();this.sceneSounds.forEach(sound=>sound.stop());}
    return this.isMuted;
  }
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      try { window.speechSynthesis.getVoices(); } catch {}
    };
  } catch {}
  void initVoice();
}

export const soundService = new SoundSynthesizer();
