import type Phaser from 'phaser';

/** Meaningful, centred prop areas; alpha margins and decorations are excluded. */
export function propOverlap(token: Phaser.GameObjects.Container, target: Phaser.GameObjects.Container,
  targetWidth: number, targetHeight: number, tokenWidth = 110, tokenHeight = 120, padding = 18) {
  const tm = token.getWorldTransformMatrix(), inverse = target.getWorldTransformMatrix();
  const corners = [[-tokenWidth/2,-tokenHeight/2],[tokenWidth/2,-tokenHeight/2],[-tokenWidth/2,tokenHeight/2],[tokenWidth/2,tokenHeight/2]];
  const points = corners.map(([x,y]) => { const world = tm.transformPoint(x,y); return inverse.applyInverse(world.x,world.y); });
  return Math.min(...points.map(p=>p.x)) <= targetWidth/2+padding && Math.max(...points.map(p=>p.x)) >= -targetWidth/2-padding
    && Math.min(...points.map(p=>p.y)) <= targetHeight/2+padding && Math.max(...points.map(p=>p.y)) >= -targetHeight/2-padding;
}

/** Nearest geometric destination; never consult the answer when choosing a drop. */
export function nearestDrop<T>(token: Phaser.GameObjects.Container, targets: T[], view: (t:T)=>Phaser.GameObjects.Container,
  available: (t:T)=>boolean, width: number, height: number, tokenWidth=110, tokenHeight=120): T | undefined {
  const from=token.getWorldTransformMatrix();
  return targets.filter(t=>available(t)&&propOverlap(token,view(t),width,height,tokenWidth,tokenHeight)).sort((a,b)=>{
    const aa=view(a).getWorldTransformMatrix(),bb=view(b).getWorldTransformMatrix();
    return Math.hypot(from.tx-aa.tx,from.ty-aa.ty)-Math.hypot(from.tx-bb.tx,from.ty-bb.ty);
  })[0];
}
