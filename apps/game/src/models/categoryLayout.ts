/** Match the existing small counting basket: larger fruit in a loose, lightly overlapping pile. */
export function categoryLayout(width:number,displayWidth:number,count=0,layoutSeed=1){
 const scale=displayWidth/width||1,basket={x:width/2,y:490,height:190};
 let state=layoutSeed>>>0;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 const size=count<=6?84:count<=12?64:count<=18?48:count<=24?40:34;
 const columns=Math.min(count<=12?4:6,Math.max(1,count)),rows=Math.max(1,Math.ceil(count/columns));
 const stepX=size*.79,stepY=size*.66;
 const slots=Array.from({length:count},(_,i)=>{
  const row=Math.floor(i/columns),rowCount=Math.min(columns,count-row*columns);
  return {x:width/2+(i%columns-(rowCount-1)/2)*stepX+(random()*2-1)*size*.04,
   y:435+(row-(rows-1)/2)*stepY+(random()*2-1)*size*.04,angle:(random()*2-1)*10};
 });
 // Assign mixed types to irregular positions, rather than rows of one fruit category.
 for(let i=slots.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]];}
 return {scale,basket,tokenSize:size,slots,answers:[-410,0,410].map(offset=>({x:width/2+offset,y:860,hitWidth:Math.max(340,64/scale),hitHeight:Math.max(230,88/scale)}))};
}
