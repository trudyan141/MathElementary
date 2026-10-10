import {mountainActivityTask} from '../../../../packages/shared-types/src/mountain-activities';
type Data=Record<string,any>;
export type MountainWork={aligned:boolean;marker:number;placed:number[];selected:number[];matches:Record<number,number>;active?:number;guess?:number;measuring:boolean;done:boolean};
export function newMountainWork(d:Data):MountainWork{return {aligned:false,marker:d.mode==='basket_winch'?d.start:0,placed:[],selected:[],matches:{},measuring:false,done:false};}
export type MountainAction={type:'align'|'marker'|'unit'|'piece'|'unplace'|'select_row'|'label'|'guess'|'measure'|'submit';value?:number};
/** Editing is ungraded; only a complete commit sends one answer. Work survives redraws. */
export function mountainAct(d:Data,w:MountainWork,a:MountainAction):{changed:boolean;answer?:string|number}{
 if(w.done)return {changed:false};const n=a.value;
 if(a.type==='align'){w.aligned=true;return {changed:true};}
 if(a.type==='marker'&&Number.isInteger(n)&&n!>=0&&n!<=10){w.marker=n!;return {changed:true};}
 if(a.type==='unit'&&Number.isInteger(n)&&n!>=0&&n!<d.count&&!w.placed.includes(n!)){w.placed.push(n!);return {changed:true};}
 if(a.type==='piece'&&d.lengths?.includes(n)){
  if(d.mode==='sort_lengths'){
   if(w.selected.includes(n!))return {changed:false};
   // Correct work is retained; a misplaced piece does not erase the ordered prefix.
   if(n!==[...d.lengths].sort((a,b)=>a-b)[w.selected.length])return {changed:false};
   w.selected.push(n!);
  }else if(d.mode==='two_span_bridge'){
   if(w.selected.includes(n!))w.selected=w.selected.filter(v=>v!==n);
   else if(w.selected.length<2)w.selected.push(n!);else return {changed:false};
  }else return {changed:false};return {changed:true};
 }
 if(a.type==='unplace'){w.selected=w.selected.filter(v=>v!==n);return {changed:true};}
 if(a.type==='select_row'&&d.mode==='match_labels'&&n!>=0&&n!<3&&w.matches[n!]===undefined){w.active=n;return {changed:true};}
 if(a.type==='label'&&d.mode==='match_labels'&&w.active!==undefined&&d.labelOrder.includes(n)&&!Object.values(w.matches).includes(n!)){
  if(d.lengths[w.active]!==n)return {changed:false};w.matches[w.active]=n!;w.active=undefined;return {changed:true};
 }
 if(a.type==='guess'&&Number.isInteger(n)&&n!>=1&&n!<=10){w.guess=n;return {changed:true};}
 if(a.type==='measure'&&w.guess!==undefined){w.measuring=true;w.aligned=true;return {changed:true};}
 if(a.type!=='submit')return {changed:false};
 let answer:string|number|undefined;
 switch(d.mode){
  case 'align_read':if(w.aligned)answer=n;break;
  case 'ribbon_cut':case 'basket_winch':answer=w.marker;break;
  case 'unit_path':if(w.placed.length===d.count)answer=n;break;
  case 'sort_lengths':if(w.selected.length===3)answer=w.selected.join(',');break;
  case 'match_labels':if(Object.keys(w.matches).length===3)answer=d.lengths.map((_:number,i:number)=>w.matches[i]).join(',');break;
  case 'two_span_bridge':if(w.selected.length===2)answer=[...w.selected].sort((a,b)=>a-b).join('+');break;
  case 'estimate_measure':if(w.guess!==undefined&&w.measuring)answer=n;break;
  default:answer=n;
 }
 if(answer===undefined)return {changed:false};
 const expected=mountainActivityTask(d).expected;
 // Incorrect commits leave every manipulation intact for the next attempt.
 if(answer===expected)w.done=true;
 return {changed:true,answer};
}
