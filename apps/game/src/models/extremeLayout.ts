/** Keep complete choices visible; a small landscape phone uses two rows. */
export function extremeLayout(width:number,displayWidth:number,count:number,groups:boolean){
  const scale=displayWidth/width||1;
  const columns=groups?Math.min(count,scale<.36?2:4):Math.min(count,3);
  const rows=Math.ceil(count/columns),spacing=groups?430:420;
  const hitWidth=Math.max(groups?360:320,64/scale),hitHeight=Math.max(groups?420:300,88/scale);
  return Array.from({length:count},(_,i)=>{
    const row=Math.floor(i/columns),rowCount=Math.min(columns,count-row*columns);
    return {x:width/2+(i%columns-(rowCount-1)/2)*spacing,y:rows===1?545:groups?390+row*430:365+row*Math.max(350,hitHeight+20),hitWidth,hitHeight};
  });
}
