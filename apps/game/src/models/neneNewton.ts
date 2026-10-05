export interface NewtonLayer {asset:string;x:number;y:number;w:number;h:number;angle:number;opacity:number;front?:boolean;spin?:number;handMask?:boolean;clips?:{x:number;y:number;w:number;h:number}[];}
export const W=640,H=800,DURATION=8.4;
// One unchanged canonical apple for tree, fall, pickup and every held pose.
export const APPLE_SIZE=56;
export const cues=[{time:0,name:'tap'},{time:.18,name:'fall'},{time:.75,name:'impact'},{time:1.05,name:'dizzy'},{time:3.55,name:'pickup'},{time:5.45,name:'idea'}];
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
const lerp=(a:number,b:number,u:number)=>a+(b-a)*u;
const smooth=(u:number)=>{u=clamp(u);return u*u*(3-2*u);};
function sprite(asset:string,x:number,y:number,w:number,h:number,angle=0,opacity=1): NewtonLayer{return {asset,x,y,w,h,angle,opacity};}
// Anchor FX to the illustrated head, rather than the centre of the tail-inclusive canvas.
function actorPoint(px:number,py:number,nx:number,ny:number,nw:number,nh:number,angle:number){
  const x=(px-256)*nw/512,y=(py-256)*nh/512;
  return {x:nx+x*Math.cos(angle)-y*Math.sin(angle),y:ny+x*Math.sin(angle)+y*Math.cos(angle)};
}
const liftGrips: [number,number][]=[[189,443],[152,407],[166,365],[166,341],[146,303],[151,306]];
const grabActor={x:168-(189-256)*450/512,y:736-(443-256)*450/512};
export function frameAt(t=-1){
  const layers: NewtonLayer[]=[];
  let apple={x:264,y:185,angle:-.08};
  let pose='idle',nx=350,ny=550,nw=450,nh=450,angle=0,phase='Chạm quả táo phía trên Nene';
  const active=t>=0;
  let grip: [number,number]|null=null;let twoHands=false;
  if(active && t<.18){apple.angle=Math.sin(t*90)*.18;phase='Táo lung lay';}
  else if(active && t<.75){const u=clamp((t-.18)/.57);apple.y=lerp(185,413,u*u);apple.angle=.4*u;phase='Táo rơi xuống đầu';}
  else if(active && t<1.05){pose='impact';phase='Cộp! Táo bật lệch';const u=clamp((t-.75)/.30);ny+=8*Math.sin(u*Math.PI);nh*=1-.04*Math.sin(u*Math.PI);}
  else if(active && t<2.9){pose='dizzy';angle=Math.sin((t-1.05)*9)*.035;nx+=Math.sin(t*8)*4;phase='Nene choáng — sao nhỏ quay quanh đầu';}
  else if(active && t<3.35){pose='lift-0';const u=smooth((t-2.9)/.45);nx=lerp(350,grabActor.x,u);ny=lerp(550,grabActor.y,u);phase='Nene cúi xuống, đưa hai tay đến quả táo';}
  else if(active && t<3.55){pose='lift-0';nx=grabActor.x;ny=grabActor.y;grip=liftGrips[0];twoHands=true;phase='Hai tay Nene nắm quả táo trên đất';}
  else if(active && t<4.45){const u=clamp((t-3.55)/.9),i=Math.min(5,Math.floor(u*6));pose='lift-'+i;grip=liftGrips[i];twoHands=true;nx=lerp(grabActor.x,350,smooth(u));ny=lerp(grabActor.y,550,smooth(u));phase='Nene giữ táo trong hai tay rồi đứng dậy';}
  else if(active && t<5.45){pose='lift-5';grip=liftGrips[5];twoHands=true;phase='Nene cầm táo giữa hai tay và nhìn xuống ngắm';}
  else if(active && t<7.1){pose='idea';grip=[100,308];phase='À! Một ý tưởng mới';ny-=8*Math.sin(Math.min(1,(t-5.45)/.36)*Math.PI);}
  else if(active){pose='recover';grip=[158,315];twoHands=true;phase='Nene vui vẻ giữ quả táo giữa hai tay';}
  if(active && t>=.75 && t<1.5){const u=clamp((t-.75)/.75);apple.x=lerp(264,177,u);apple.y=lerp(413,736,u)-195*Math.sin(Math.PI*u);apple.angle=lerp(.4,-2.5,u);}
  else if(active && t>=1.5 && t<1.84){const u=(t-1.5)/.34;apple={x:177-9*u,y:736-24*Math.sin(Math.PI*u),angle:-2.5-.6*u};}
  else if(active && t>=1.84){apple={x:168,y:736,angle:-3.1};}
  // After contact the apple is a child of the visible hand grip, never an independent flying tween.
  if(grip){const p=actorPoint(...grip,nx,ny,nw,nh,angle);apple={x:p.x,y:p.y,angle:lerp(-3.1,0,smooth((t-3.35)/.32))};}
  const stars: NewtonLayer[]=[];
  const orbitPoint: [number,number]=pose.startsWith('lift-')?[178,144]:[240,92];
  const orbit=actorPoint(...orbitPoint,nx,ny,nw,nh,angle);
  if(active && t>=1.05 && t<2.95){const fade=Math.min(1,(t-1.05)/.15,(2.95-t)/.25);for(let i=0;i<5;i++){const a=(t-1.05)*5+i*Math.PI*2/5;const z=Math.sin(a);stars.push({...sprite('star',orbit.x+77*Math.cos(a),orbit.y+21*z,20+4*(z+1),20+4*(z+1),a*.25,fade),front:z>0});}}
  if(stars.length)layers.push({...sprite('orbit-back',orbit.x,orbit.y,182,62,0,stars[0].opacity*.62),spin:t*5});
  layers.push(...stars.filter(s=>!s.front));
  layers.push(sprite(pose,nx,ny,nw,nh,angle));
  // Head contact is at .75s; apple changes horizontal velocity immediately.
  layers.push(sprite('apple',apple.x,apple.y,APPLE_SIZE,APPLE_SIZE,apple.angle));
  if(grip){
    const clips=twoHands?[
      {x:grip[0]-45,y:grip[1]-20,w:24,h:62},
      {x:grip[0]+21,y:grip[1]-20,w:24,h:62}
    ]:[{x:grip[0]-36,y:grip[1]+12,w:72,h:32}];
    layers.push({...sprite(pose,nx,ny,nw,nh,angle),clips,handMask:true});
  }
  layers.push(...stars.filter(s=>s.front));
  if(stars.length)layers.push({...sprite('orbit-front',orbit.x,orbit.y,182,62,0,stars[0].opacity*.48),spin:t*5});
  if(active && t>=5.45 && t<8.0){
    const dt=t-5.45,u=clamp(dt/.28),scale=u<1?(.6+.4*u+.13*Math.sin(Math.PI*u)):1+.025*Math.sin(t*6),opacity=Math.min(1,u*2,(8-t)/.25);
    const bulbOn=dt>=.66||(dt>=.14&&dt<.30)||(dt>=.44&&dt<.57);
    const crownPoint: [number,number]=pose==='recover'?[190,100]:[192,104];
    const crown=actorPoint(...crownPoint,nx,ny,nw,nh,angle);
    // The smallest connector is at (13,337) on the 480×352 cloud PNG.
    // Grow the cloud around that connector so it stays centred over Nene's head.
    const cloudX=crown.x-(13/480-.5)*240*scale;
    const cloudY=crown.y-44-(337/352-.5)*176*scale;
    layers.push(sprite('thought-cloud',cloudX,cloudY,240*scale,176*scale,0,opacity));
    layers.push(sprite(bulbOn?'bulb':'bulb-off',cloudX+8*scale,cloudY-17*scale,128*scale,128*scale,0,opacity));
  }
  return {layers,phase,pose,apple,active,grip,twoHands};
}

export const NEWTON_IMAGES = [
  {key:'nene_newton_impact',url:'assets/shared/characters/nene/newton/impact-v1.png'},
  {key:'nene_newton_dizzy',url:'assets/shared/characters/nene/newton/dizzy-v1.png'},
  {key:'nene_newton_idea',url:'assets/shared/characters/nene/newton/idea-v1.png'},
  {key:'nene_newton_recover',url:'assets/shared/characters/nene/newton/recover-v1.png'},
  {key:'nene_newton_lift-0',url:'assets/shared/characters/nene/newton/lift-0-v1.png'},
  {key:'nene_newton_lift-1',url:'assets/shared/characters/nene/newton/lift-1-v1.png'},
  {key:'nene_newton_lift-2',url:'assets/shared/characters/nene/newton/lift-2-v1.png'},
  {key:'nene_newton_lift-3',url:'assets/shared/characters/nene/newton/lift-3-v1.png'},
  {key:'nene_newton_lift-4',url:'assets/shared/characters/nene/newton/lift-4-v1.png'},
  {key:'nene_newton_lift-5',url:'assets/shared/characters/nene/newton/lift-5-v1.png'},
  {key:'nene_newton_idea_paws',url:'assets/shared/characters/nene/newton/idea-paws-v1.png'},
  {key:'nene_newton_recover_paws',url:'assets/shared/characters/nene/newton/recover-paws-v1.png'},
  {key:'nene_newton_lift-0_paws',url:'assets/shared/characters/nene/newton/lift-0-paws-v1.png'},
  {key:'nene_newton_lift-1_paws',url:'assets/shared/characters/nene/newton/lift-1-paws-v1.png'},
  {key:'nene_newton_lift-2_paws',url:'assets/shared/characters/nene/newton/lift-2-paws-v1.png'},
  {key:'nene_newton_lift-3_paws',url:'assets/shared/characters/nene/newton/lift-3-paws-v1.png'},
  {key:'nene_newton_lift-4_paws',url:'assets/shared/characters/nene/newton/lift-4-paws-v1.png'},
  {key:'nene_newton_lift-5_paws',url:'assets/shared/characters/nene/newton/lift-5-paws-v1.png'},
  {key:'nene_newton_thought-cloud',url:'assets/shared/fx/newton/thought-cloud-v1.png'},
  {key:'nene_newton_bulb',url:'assets/shared/fx/newton/bulb-v1.png'},
  {key:'nene_newton_bulb-off',url:'assets/shared/fx/newton/bulb-off-v1.png'},
  {key:'chibi_star_sparkle',url:'assets/shared/fx/chibi-star-sparkle.png'},
] as const;

/** Container input coordinates include half its size; apple artwork pivots at y=15%. */
export function newtonAppleHitArea(appleWidth:number,appleHeight:number){
  return {x:0,y:appleHeight*.35,width:Math.max(88,appleWidth+48),height:Math.max(104,appleHeight+48)};
}
