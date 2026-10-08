/** Certified finite planar families. Geometry, rendering and scoring share these coordinates. */
export const COMPOSITE_SCREEN_ID='03O';
export const COMPOSITE_SHAPES=['triangle','square','rectangle','pentagon'] as const;
export type CompositeShape=typeof COMPOSITE_SHAPES[number];
export const SHAPE_NAMES:Record<CompositeShape,string>={triangle:'tam giác',square:'hình vuông',rectangle:'hình chữ nhật',pentagon:'ngũ giác'};
export type CompositeData={family:'city-house'|'triangle-fan'|'square-grid'|'rectangle-grid'|'pentagon-house';parts:number;rows:number;columns:number;targetShapes:CompositeShape[];includeSquares:boolean;rotation:0|90|180|270;optionOrder:number;markingMode?:'trace'};
export type Point={x:number;y:number};
export type Diagram={vertices:Point[];segments:[number,number][]};
export type CountedPolygon={vertices:number[];corners:number[];shape:CompositeShape;area:number};
export const defaultComposite=():CompositeData=>({family:'triangle-fan',parts:3,rows:2,columns:2,targetShapes:['triangle'],includeSquares:false,rotation:0,optionOrder:0});
const int=(x:unknown,min:number,max:number)=>typeof x==='number'&&Number.isInteger(x)&&x>=min&&x<=max;
export function validateComposite(payload:unknown):CompositeData{
 const d=payload as CompositeData;
 if(!d||Array.isArray(d)||!['triangle-fan','square-grid','rectangle-grid','pentagon-house','city-house'].includes(d.family))throw Error('Chọn một mẫu hình ghép được hỗ trợ; sơ đồ tùy ý cần biên soạn riêng.');
 if(!int(d.parts,1,3)||!int(d.rows,1,2)||!int(d.columns,1,3)||!int(d.optionOrder,0,5)||![0,90,180,270].includes(d.rotation))throw Error('Thông số sơ đồ hoặc thứ tự đáp án chưa hợp lệ.');
 if(!Array.isArray(d.targetShapes)||!d.targetShapes.length||d.targetShapes.length>4||new Set(d.targetShapes).size!==d.targetShapes.length||d.targetShapes.some(s=>!COMPOSITE_SHAPES.includes(s)))throw Error('Chọn từ một đến bốn loại hình cần đếm.');
 if(typeof d.includeSquares!=='boolean')throw Error('Cần chọn rõ có tính hình vuông vào hình chữ nhật hay không.');
 if(d.markingMode!==undefined&&d.markingMode!=='trace')throw Error('Chế độ đánh dấu hình chưa hỗ trợ.');
 return {family:d.family,parts:d.parts,rows:d.rows,columns:d.columns,targetShapes:[...d.targetShapes],includeSquares:d.includeSquares,rotation:d.rotation,optionOrder:d.optionOrder,...(d.markingMode?{markingMode:d.markingMode}:{})};
}
export function compositeDiagram(data:CompositeData):Diagram{
 const d=validateComposite(data),vertices:Point[]=[],segments:[number,number][]=[];
 const vertex=(x:number,y:number)=>{const i=vertices.findIndex(p=>p.x===x&&p.y===y);if(i>=0)return i;vertices.push({x,y});return vertices.length-1;};
 const edge=(a:number,b:number)=>segments.push([a,b]);
 if(d.family==='city-house'){
  const a=vertex(0,0),b=vertex(2,0),roof=vertex(1,-1),c=vertex(0,2),e=vertex(2,2),dl=vertex(.75,2),dr=vertex(1.25,2),tl=vertex(.75,1),tr=vertex(1.25,1);
  [[a,b],[a,roof],[roof,b],[a,c],[b,e],[c,dl],[dl,dr],[dr,e],[dl,tl],[tl,tr],[tr,dr]].forEach(([u,v])=>edge(u,v));
 }else if(d.family==='triangle-fan'){
  const top=vertex(1.5,0),bottom=Array.from({length:d.parts+1},(_,i)=>vertex(3*i/d.parts,2));
  bottom.forEach(v=>edge(top,v));bottom.slice(1).forEach((v,i)=>edge(bottom[i],v));
 }else if(d.family==='square-grid'||d.family==='rectangle-grid'){
  for(let y=0;y<=d.rows;y++)for(let x=0;x<=d.columns;x++){
   const a=vertex(x,y);if(x<d.columns)edge(a,vertex(x+1,y));if(y<d.rows)edge(a,vertex(x,y+1));
  }
 }else{
  // House boundary plus 0/1/2 parallel cuts yields exactly 1/2/4 pentagons.
  const cuts=d.parts===1?[]:d.parts===2?[1]:[1,3];
  const roof=[[0,1],...[...cuts.filter(x=>x<2)].map(x=>[x,1-x/2]),[2,0],...cuts.filter(x=>x>2).map(x=>[x,(x-2)/2]),[4,1]];
  const bottom=[0,...cuts,4].map(x=>vertex(x,2));
  const upper=roof.map(([x,y])=>vertex(x,y));
  upper.slice(1).forEach((v,i)=>edge(upper[i],v));bottom.slice(1).forEach((v,i)=>edge(bottom[i],v));
  edge(upper[0],bottom[0]);edge(upper.at(-1)!,bottom.at(-1)!);cuts.forEach(x=>edge(vertex(x,x<2?1-x/2:(x-2)/2),vertex(x,2)));
 }
 const a=d.rotation*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 return {vertices:vertices.map(p=>({x:Math.round((p.x*c-p.y*s)*1e8)/1e8,y:Math.round((p.x*s+p.y*c)*1e8)/1e8})),segments};
}
const cross=(a:Point,b:Point,c:Point)=>(b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x);
const near=(a:number,b=0)=>Math.abs(a-b)<1e-7;
/** Enumerate simple cycles; prune by smallest start vertex, dedupe reversal, remove collinear points. */
export function compositePolygons(diagram:Diagram):CountedPolygon[]{
 const {vertices:v,segments}=diagram;
 if(v.length>12||segments.length>20)throw Error('Sơ đồ vượt giới hạn kiểm toán.');
 const adjacent=v.map(()=>[] as number[]);segments.forEach(([a,b])=>{adjacent[a].push(b);adjacent[b].push(a);});
 const seen=new Set<string>(),result:CountedPolygon[]=[];
 const audit=(path:number[])=>{
  const reverse=[path[0],...path.slice(1).reverse()],key=[path.join(','),reverse.join(',')].sort()[0];if(seen.has(key))return;seen.add(key);
  const corners=path.filter((id,i)=>!near(cross(v[path[(i+path.length-1)%path.length]],v[id],v[path[(i+1)%path.length]])));
  if(corners.length<3)return;
  const p=corners.map(id=>v[id]);
  // Reject a crossing boundary even if new templates later accidentally add crossed edges.
  for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){
   if(j===i+1||i===0&&j===p.length-1)continue;
   const a=p[i],b=p[(i+1)%p.length],c=p[j],d=p[(j+1)%p.length];
   if(cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0)return;
  }
  const area=Math.abs(p.reduce((n,a,i)=>{const b=p[(i+1)%p.length];return n+a.x*b.y-a.y*b.x;},0))/2;if(near(area))return;
  let shape:CompositeShape|undefined;
  if(p.length===3)shape='triangle';else if(p.length===5)shape='pentagon';else if(p.length===4){
   const sides=p.map((a,i)=>({x:p[(i+1)%4].x-a.x,y:p[(i+1)%4].y-a.y}));
   if(sides.every((a,i)=>near(a.x*sides[(i+1)%4].x+a.y*sides[(i+1)%4].y))){const lengths=sides.map(a=>a.x*a.x+a.y*a.y);shape=lengths.every(n=>near(n,lengths[0]))?'square':'rectangle';}
  }
  if(shape)result.push({vertices:[...path],corners,shape,area});
 };
 for(let start=0;start<v.length;start++){
  const visit=(path:number[])=>{for(const next of adjacent[path.at(-1)!]){if(next===start){if(path.length>=3)audit(path);}else if(next>start&&!path.includes(next))visit([...path,next]);}};
  visit([start]);
 }
 return result.sort((a,b)=>a.area-b.area||a.vertices.join(',').localeCompare(b.vertices.join(',')));
}
export function polygonsFor(data:CompositeData,shape:CompositeShape){return compositePolygons(compositeDiagram(data)).filter(p=>p.shape===shape||(shape==='rectangle'&&data.includeSquares&&p.shape==='square'));}
export function compositePrompt(data:CompositeData,shape?:CompositeShape){const shapes=shape?[shape]:data.targetShapes;return `Con đếm ${shapes.map(s=>SHAPE_NAMES[s]).join(' và ')} trong sơ đồ, kể cả hình ghép lớn, rồi chọn số nhé.${shapes.includes('rectangle')?(data.includeSquares?' Tính cả hình vuông vào hình chữ nhật.':' Không tính hình vuông vào hình chữ nhật.'):''}${data.markingMode==='trace'?' Con có thể chạm các đỉnh quanh một hình, rồi chạm lại đỉnh đầu để đánh dấu hình đã đếm.':''}`;}
export function compositeQuestions(id:string,data:CompositeData){
 return data.targetShapes.map(shape=>{const expected=polygonsFor(data,shape).length;
  const options=expected===0?[0,1,2]:[expected-1,expected,expected+1];
  const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
  return {id:id+':shape:'+shape,expected,options:orders[data.optionOrder].map(i=>options[i]),shape,prompt:compositePrompt(data,shape)};
 });
}
export function randomComposite(data:CompositeData,int:(min:number,max:number)=>number):CompositeData{
 const d=validateComposite(data),next={...d,rotation:([0,90,180,270] as const)[int(0,3)],optionOrder:int(0,5)};
 if(d.family==='triangle-fan'||d.family==='pentagon-house')next.parts=1+(d.parts-1+int(1,2))%3;
 else{const configs=[[1,1],[1,2],[1,3],[2,1],[2,2],[2,3]],index=configs.findIndex(([r,c])=>r===d.rows&&c===d.columns);[next.rows,next.columns]=configs[(index+int(1,5))%6];}
 return next;
}
