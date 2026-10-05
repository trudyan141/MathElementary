import Phaser from 'phaser';
import { frameAt, DURATION } from '../models/neneNewton';
import { soundService, type SceneSound } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';

export const NEWTON_ACTOR_SIZE = 370;
export const newtonTreeX = (width:number) => width*.35-86*294/450;

/** The apple stays in its original, unscaled container. Hands only determine its world position. */
export class NeneNewtonEffect {
  private elapsed=0;
  private nodes=new Map<string,Phaser.GameObjects.Image|Phaser.GameObjects.Graphics>();
  private sound?:SceneSound;
  private ended=false;
  private baseX:number;
  private baseY:number;
  private readonly appleWidth:number;
  private readonly appleHeight:number;
  private readonly startCentre:{x:number;y:number;angle:number};
  constructor(private scene:Phaser.Scene,private nene:Phaser.GameObjects.Sprite,private apple:Phaser.GameObjects.Container,private appleImage:Phaser.GameObjects.Image,private complete:()=>void){
    this.baseX=nene.x;
    // Canonical idle feet at pixel917 on 1024px; action feet at y480 on 512px.
    this.baseY=nene.y+(917/1024-.5)*nene.displayHeight-(480/512-.5)*NEWTON_ACTOR_SIZE;
    this.appleWidth=appleImage.displayWidth;this.appleHeight=appleImage.displayHeight;
    const off=(.5-appleImage.originY)*this.appleHeight;
    this.startCentre={x:apple.x-Math.sin(apple.rotation)*off,y:apple.y+Math.cos(apple.rotation)*off,angle:apple.rotation};
    scene.tweens.killTweensOf(apple);scene.tweens.killTweensOf(nene);
    apple.setScale(1);nene.setAngle(0);
    soundService.unlock();soundService.stopVoice();
    if(!prefersReducedMotion())this.sound=soundService.playSceneEffect(scene.cache.audio.get('nene_newton_audio'));
    else soundService.playAdditionChime();
    scene.events.on('update',this.update,this);
    scene.events.on('pause',this.pause,this);scene.events.on('resume',this.resume,this);
    scene.events.once('shutdown',this.cancel,this);
    document.addEventListener('visibilitychange',this.visibility);
    this.render(0);
  }
  private pause=()=>this.sound?.pause();
  private resume=()=>{if(!document.hidden&&this.scene.scene.isActive())this.sound?.resume();};
  private visibility=()=>{if(document.hidden)this.pause();else this.resume();};
  private update = (_time:number,delta:number) => {
    if(document.hidden)return;
    this.elapsed+=delta/1000;
    const reduced=prefersReducedMotion();
    this.render(reduced?7.4:Math.min(this.elapsed,DURATION));
    if(this.elapsed>=(reduced?1.5:DURATION))this.cancel();
  };
  private render(t:number){
    const state=frameAt(t),factor=NEWTON_ACTOR_SIZE/450;
    for(const node of this.nodes.values())node.setVisible(false);
    this.nene.setVisible(t<.75);
    let stars=0;
    state.layers.forEach((layer,index)=>{
      const x=this.baseX+(layer.x-350)*factor,y=this.baseY+(layer.y-550)*factor;
      const depth=12+index*.02;
      if(layer.asset==='apple'){
        // Preserve the original texture, frame, origin and rendered dimensions in EVERY state.
        let angle=layer.angle,cx=x,cy=y;
        if(t<.75){
          const u=Math.max(0,(t-.18)/.57),progress=u*u;
          const contactX=this.baseX+(264-350)*factor,contactY=this.baseY+(413-550)*factor;
          cx=this.startCentre.x+(contactX-this.startCentre.x)*progress;
          cy=this.startCentre.y+(contactY-this.startCentre.y)*progress;
          angle=t<.18?this.startCentre.angle+Math.sin(t*90)*.18:this.startCentre.angle+(.4-this.startCentre.angle)*progress;
        }
        const off=(.5-this.appleImage.originY)*this.appleHeight;
        this.apple.setPosition(cx+Math.sin(angle)*off,cy-Math.cos(angle)*off).setRotation(angle).setScale(1).setDepth(depth);
        return;
      }
      if(layer.asset==='idle')return;
      const id=layer.asset+(layer.asset==='star'?stars++:'')+(layer.handMask?'-paws':'');
      let node=this.nodes.get(id);
      if(layer.asset.startsWith('orbit-')){
        if(!node){node=this.scene.add.graphics();this.nodes.set(id,node);}
        const graphics=node as Phaser.GameObjects.Graphics;
        graphics.clear().lineStyle(2*factor,0xffd779,.7).beginPath();
        const start=layer.asset==='orbit-back'?Math.PI:0;
        for(let i=0;i<=24;i++){
          const a=start+i*Math.PI/24,px=84*factor*Math.cos(a),py=22*factor*Math.sin(a);
          if(i===0)graphics.moveTo(px,py);else graphics.lineTo(px,py);
        }
        graphics.strokePath();
      }else{
        const key=layer.asset==='star'?'chibi_star_sparkle':'nene_newton_'+layer.asset+(layer.handMask?'_paws':'');
        if(!node){node=this.scene.add.image(x,y,key);this.nodes.set(id,node);}
        (node as Phaser.GameObjects.Image).setDisplaySize(layer.w*factor,layer.h*factor);
      }
      node.setPosition(x,y).setRotation(layer.angle).setAlpha(layer.opacity).setDepth(depth).setVisible(true);
    });
    // Never inherit an actor/hand scale, including on the foreground paw layers.
    if(this.appleImage.displayWidth!==this.appleWidth||this.appleImage.displayHeight!==this.appleHeight)
      this.appleImage.setDisplaySize(this.appleWidth,this.appleHeight);
  }
  cancel=()=>{
    if(this.ended)return;this.ended=true;
    this.scene.events.off('update',this.update,this);this.scene.events.off('pause',this.pause,this);this.scene.events.off('resume',this.resume,this);this.scene.events.off('shutdown',this.cancel,this);
    document.removeEventListener('visibilitychange',this.visibility);
    this.sound?.stop();for(const node of this.nodes.values())node.destroy();this.nodes.clear();
    this.nene.setVisible(true).setAlpha(1).setAngle(0);
    this.complete();
  };
}
