import Phaser from 'phaser';
import type {IslandCelebration} from '../models/islandCelebration';
import {art,framedArt,gameButton} from './gameplayArt';
import {soundService,type SceneSound} from '../services/audio';
import manifest from '../../public/assets/shared/asset-manifest.json';

export function celebrationLayout(width:number,height:number){
  // Keep original panel ratio. Inner parchment excludes leaves, flowers and the wooden rim.
  const scale=Math.min(1,(width-72)/1180,(height-72)/710);
  return {scale,w:1180,h:710,bossX:-330,bossFoot:220,bossHeight:345,textX:140,textWidth:540,titleY:-218,bodyY:-145,buttonY:210};
}
/** Canvas-only, input-blocking celebration. Rebuild on resize without replaying voice/sound. */
export class IslandCelebrationModal {
  readonly root:Phaser.GameObjects.Container;
  private timers:Phaser.Time.TimerEvent[]=[];
  private tweens:Phaser.Tweens.Tween[]=[];
  private applause?:SceneSound;
  private oldTopOnly:boolean;
  constructor(private scene:Phaser.Scene,private info:IslandCelebration,private reduced:boolean,onContinue:()=>void,announce:boolean,voicePending=announce,onVoiceStart:()=>void=()=>{}){
    const {width,height}=scene.scale,l=celebrationLayout(width,height);
    this.oldTopOnly=scene.input.topOnly;scene.input.topOnly=true;
    const dim=scene.add.rectangle(0,0,width,height,0x302319,.62).setInteractive();
    const content=scene.add.container(0,0).setScale(l.scale);
    this.root=scene.add.container(width/2,height/2,[dim,content]).setDepth(200);
    content.add(art(scene,0,0,'island_celebration_panel',l.h));
    let poses:Phaser.GameObjects.Image[]=[];
    if(info.clapAsset){
      poses=(info.clapAsset==='boss_measurement_yeti_clap'?['apart','together']:['open','closed']).map(frame=>framedArt(scene,l.bossX,l.bossFoot,info.clapAsset!,frame,l.bossHeight).setOrigin(.5,1));
      poses[0].setVisible(!reduced);poses[1].setVisible(reduced);content.add(poses);
      if(!reduced){let closed=false;this.timers.push(scene.time.addEvent({delay:180,repeat:15,callback:()=>{closed=!closed;poses[0].setVisible(!closed);poses[1].setVisible(closed);}}));}
    }else{
      const entries=Object.values(manifest.families).map(family=>family.assets as Record<string,{frames?:Record<string,unknown>}>);
      const frames=entries.find(assets=>assets[info.bossAsset])?.[info.bossAsset]?.frames;
      const frame=['celebrate','smile','offer','idle'].find(key=>frames?.[key]);
      content.add(frame?framedArt(scene,l.bossX,l.bossFoot,info.bossAsset,frame,l.bossHeight).setOrigin(.5,1):art(scene,l.bossX,l.bossFoot,info.bossAsset,l.bossHeight).setOrigin(.5,1));
    }
    const text=(y:number,value:string,size:number)=>scene.add.text(l.textX,y,value,{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:`${size}px`,fontStyle:'bold',color:'#5C3D2E',align:'center',wordWrap:{width:l.textWidth},padding:{top:7,bottom:7},lineSpacing:5}).setOrigin(.5,0);
    const title=text(l.titleY,'HOAN HÔ CON!',44);
    const message=text(l.bodyY,info.message,34);
    content.add([title,message]);
    // Content reserves its own vertical region, including measured wrapping and padding.
    const buttonY=Math.max(l.buttonY,l.bodyY+message.height+66);
    const button=gameButton(scene,l.textX,buttonY,'Về bản đồ thế giới',onContinue,reduced,440);
    const ratio=Math.max(.1,scene.game.canvas.clientWidth/width)*l.scale;
    button.setSize(Math.max(450,64/ratio),Math.max(120,88/ratio));
    content.add(button);button.setData('islandCelebrationContinue',true);
    if(announce){
      this.applause=soundService.playIslandApplause(scene.cache.audio.get('island_clear_applause'));
      if(!reduced){
        for(const [index,x,y] of [[0,-620,-180],[1,620,-180],[2,0,-385]])this.timers.push(scene.time.delayedCall(300+index*700,()=>this.firework(content,x,y)));
      }else{
        for(const x of [-500,500])content.add(art(scene,x,-140,'chibi_star_sparkle',38));
      }
    }
    if(voicePending)this.timers.push(scene.time.delayedCall(announce?3200:250,()=>{onVoiceStart();soundService.speakPrompt(`Hoan hô con! ${info.message}`);}));
  }
  private firework(parent:Phaser.GameObjects.Container,x:number,y:number){
    if(!this.root.active)return;
    for(let i=0;i<12;i++){
      const angle=i*Math.PI/6,color=[0xffc857,0xa9dfc5,0xffb3c1,0xa2d2ff][i%4];
      const star=art(this.scene,x,y,'chibi_star_sparkle',22).setTint(color);parent.add(star);
      this.tweens.push(this.scene.tweens.add({targets:star,x:x+Math.cos(angle)*85,y:y+Math.sin(angle)*85+16,alpha:0,duration:850,ease:'Cubic.easeOut',onComplete:()=>star.destroy()}));
    }
  }
  pause(){this.applause?.pause();}
  resume(){this.applause?.resume();}
  destroy(){
    this.timers.forEach(timer=>timer.remove());this.tweens.forEach(tween=>tween.remove());this.applause?.stop();
    this.scene.input.topOnly=this.oldTopOnly;
    this.root.destroy();
  }
}
