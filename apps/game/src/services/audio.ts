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
class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private voiceSource?:AudioBufferSourceNode;
  private voiceGain?:GainNode;
  private decoded = new Map<ArrayBuffer, AudioBuffer>();
  private decodePending = new Map<ArrayBuffer, Promise<AudioBuffer>>();
  private voiceGeneration=0;
  private musicGain?:GainNode;
  private musicTimer?:ReturnType<typeof setInterval>;
  audioUnavailable=false;
  settings={music:.35,effects:.7,voice:.8,reducedMotion:false};
  constructor(){try{Object.assign(this.settings,JSON.parse(localStorage.getItem('math_kids_audio_settings')||'{}'));}catch{}}
  setVolume(channel:'music'|'effects'|'voice',value:number){this.settings[channel]=Math.max(0,Math.min(1,value));if(channel==='voice'){if(this.voiceGain)this.voiceGain.gain.value=this.settings.voice;if(!this.settings.voice)this.stopVoice();}if(channel==='music'&&this.musicGain)this.musicGain.gain.value=this.isMuted?0:this.settings.music;this.saveSettings();}
  setReducedMotion(value:boolean){this.settings.reducedMotion=value;this.saveSettings();}
  private saveSettings(){try{localStorage.setItem('math_kids_audio_settings',JSON.stringify(this.settings));}catch{}}

  private getContext(): AudioContext | null {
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

    osc.start(now);
    osc.stop(now + 0.09);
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

      osc.start(start);
      osc.stop(start + 0.42);
    });
  }

  /** Called synchronously from a touch/key gesture, before any network awaits. */
  unlock() {
    if(this.isMuted)return;
    const ctx=this.getContext();
    if(ctx){const source=ctx.createBufferSource();source.buffer=ctx.createBuffer(1,1,ctx.sampleRate);source.connect(ctx.destination);source.start();}
    void voiceClient.refresh();
  }
  prepareVoice(textVi:string) {
    if(this.isMuted||!this.settings.voice)return;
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
  speakPrompt(textVi: string) {
    if (this.isMuted||this.settings.voice===0) return;
    this.stopVoice();const generation=this.voiceGeneration,config=voiceClient.config;
    // Config is pinned for this utterance; refresh affects subsequent questions only.
    void voiceClient.refresh();
    const cloudEnabled = config?.policy?.secondary?.enabled !== false;
    const browserEnabled = Boolean(config?.policy?.browser?.enabled);

    if (!cloudEnabled && !browserEnabled) return;
    if (!cloudEnabled) {
      this.speakFallback(textVi, config, generation);
      return;
    }

    void voiceClient.prepare(textVi,config).then(async voice=>{
      if(generation!==this.voiceGeneration||this.isMuted||!this.settings.voice)return;
      if(!voice){
        if (browserEnabled) this.speakFallback(textVi,config,generation);
        return;
      }
      if(!this.ctx||this.ctx.state!=='running'){
        if (browserEnabled) this.speakFallback(textVi,config,generation);
        return;
      }
      try{const buffer=await this.decode(voice);if(generation!==this.voiceGeneration||this.isMuted||!this.settings.voice)return;
        const source=this.voiceSource=this.ctx.createBufferSource(),gain=this.voiceGain=this.ctx.createGain();
        source.buffer=buffer;gain.gain.value=this.settings.voice;source.connect(gain);gain.connect(this.ctx.destination);
        source.onended=()=>{source.disconnect();gain.disconnect();if(this.voiceSource===source){this.voiceSource=undefined;this.voiceGain=undefined;}};
        source.start();this.audioUnavailable=false;
      }catch{if(generation===this.voiceGeneration && browserEnabled)this.speakFallback(textVi,config,generation);}
    });
  }
  stopVoice(){this.voiceGeneration++;try{this.voiceSource?.stop();}catch{}this.voiceSource=undefined;window.speechSynthesis?.cancel();}
  private speakFallback(textVi:string,config:VoiceConfig,generation:number){
    if(generation!==this.voiceGeneration)return;
    if(!config?.policy?.browser?.enabled)return;
    if(typeof window==='undefined'||!('speechSynthesis' in window)){this.audioUnavailable=true;return;}
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(normalizeVoiceText(textVi));
      utterance.lang = 'vi-VN';
      utterance.rate = config?.policy?.browser?.rate || 0.9;
      utterance.pitch = config?.policy?.browser?.pitch || 1.1;
      utterance.volume = this.settings.voice;
      let voice = voiceClient.browserVoice(config);
      if (!voice && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const voices = window.speechSynthesis.getVoices();
        voice = voices.find(v => /^vi(?:-|$|_)/i.test(v.lang) || /tiếng việt|vietnamese/i.test(v.name));
      }
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang || 'vi-VN';
      }
      utterance.onerror=()=>{if(generation===this.voiceGeneration)this.audioUnavailable=true;};
      utterance.onstart=()=>{if(generation===this.voiceGeneration)this.audioUnavailable=false;};
      window.speechSynthesis.speak(utterance);
      this.audioUnavailable=false;
    }catch{this.audioUnavailable=true;}
  }

  get muted(){return this.isMuted;}
  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if(this.musicGain)this.musicGain.gain.value=this.isMuted?0:this.settings.music;
    if(this.isMuted)this.stopVoice();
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
}

export const soundService = new SoundSynthesizer();
