/** Seed the first boot only; scene restarts must receive the current run context. */
export function previewBootData(initial:unknown){
 let first=true;
 return (data:unknown)=>{
  const next=first&&initial!==undefined?initial:data;
  first=false;
  return next;
 };
}
