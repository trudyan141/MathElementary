/**
 * Math for Kids — Audio Service & Procedural Sound Synthesizer
 * 
 * Căn cứ: phaser-game-juice skill & MASTER_PLAN.md (§8.1, §8.3)
 * - 100% âm thanh dịu êm, thân thiện với trẻ nhỏ 5–7 tuổi
 * - Pop chime vui tươi khi làm đúng
 * - Bloop mềm mại khi làm sai (TUYỆT ĐỐI KHÔNG DÙNG CÒI HÚ HAY ÂM BÁO CHÁY)
 * - Giọng đọc tiếng Việt (vi-VN) qua Web Speech API / TTS hook khi trẻ dừng 3.0s
 */

import voiceManifest from '../../public/assets/shared/audio/voice-manifest.json';
class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private voicePlayer?:HTMLAudioElement;
  private voiceGeneration=0;
  private musicGain?:GainNode;
  private musicTimer?:ReturnType<typeof setInterval>;
  audioUnavailable=false;
  settings={music:.35,effects:.7,voice:.8,reducedMotion:false};
  constructor(){try{Object.assign(this.settings,JSON.parse(localStorage.getItem('math_kids_audio_settings')||'{}'));}catch{}}
  setVolume(channel:'music'|'effects'|'voice',value:number){this.settings[channel]=Math.max(0,Math.min(1,value));if(channel==='voice'){if(this.voicePlayer)this.voicePlayer.volume=this.settings.voice;if(!this.settings.voice)this.stopVoice();}if(channel==='music'&&this.musicGain)this.musicGain.gain.value=this.isMuted?0:this.settings.music;this.saveSettings();}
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

  speakPrompt(textVi: string) {
    if (this.isMuted||this.settings.voice===0) return;
    const path=(voiceManifest as Record<string,string>)[textVi],generation=++this.voiceGeneration;
    this.voicePlayer?.pause();window.speechSynthesis?.cancel();
    if(path&&typeof Audio!=='undefined'){
      const player=this.voicePlayer=new Audio(path);player.volume=this.settings.voice;
      void player.play().then(()=>this.audioUnavailable=false).catch(()=>{if(generation===this.voiceGeneration)this.speakFallback(textVi);});return;
    }
    this.speakFallback(textVi);
  }
  stopVoice(){this.voiceGeneration++;this.voicePlayer?.pause();window.speechSynthesis?.cancel();}
  private speakFallback(textVi:string){
    if (typeof window === 'undefined' || !('speechSynthesis' in window)){this.audioUnavailable=true;return;}
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textVi);
      utterance.lang = 'vi-VN';
      utterance.rate = 0.9; // Tốc độ ấm áp, từ tốn cho trẻ lớp 1
      utterance.pitch = 1.2; // Giọng hơi cao nhẹ vui tươi của linh vật Nene
      utterance.volume=this.settings.voice;
      utterance.onerror=()=>{this.audioUnavailable=true;};utterance.onstart=()=>{this.audioUnavailable=false;};
      window.speechSynthesis.speak(utterance);
    } catch {
      this.audioUnavailable=true;
    }
  }

  get muted(){return this.isMuted;}
  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if(this.musicGain)this.musicGain.gain.value=this.isMuted?0:this.settings.music;
    if(this.isMuted)this.stopVoice();
    return this.isMuted;
  }
}

export const soundService = new SoundSynthesizer();
