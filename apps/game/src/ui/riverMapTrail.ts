import type Phaser from 'phaser';
import {PATH_TRAIL_STYLE} from './pathTrailStyle';
/** Shared review/client trail: curved connector matching Forest / Addition, underneath canonical nodes. */
export function drawRiverMapTrail(graphics:Phaser.GameObjects.Graphics,points:readonly {x:number;y:number}[],scroll=0,viewportWidth=Infinity){
 graphics.clear();
 graphics.lineStyle(PATH_TRAIL_STYLE.width,PATH_TRAIL_STYLE.color,PATH_TRAIL_STYLE.alpha);
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i];
   if(b.x-scroll<-120||a.x-scroll>viewportWidth+120)continue;
   graphics.beginPath();graphics.moveTo(a.x-scroll,a.y);
   for(let step=1;step<=24;step++){
    const t=step/24,s=t*t*(3-2*t);
    graphics.lineTo(a.x+(b.x-a.x)*t-scroll,a.y+(b.y-a.y)*s);
   }
   graphics.strokePath();
  }
}
