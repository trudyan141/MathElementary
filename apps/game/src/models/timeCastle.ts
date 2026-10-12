import {castleClockAnswer,castleAppointmentAnswer} from '../../../../packages/shared-types/src/time-castle-games';
export type CastleWork={hour:number;minute:number;roles:Array<string|null>;days:Array<number|null>;appointments:Array<number|null>;selected?:string|number;activeHand:0|1};
export function newCastleWork(d:Record<string,any>):CastleWork{return {hour:d.initialHour??12,minute:d.initialMinute??12,roles:[null,null],days:[null,null,null],appointments:[null,null],activeHand:0};}
/** Unique movable tokens: occupied destinations return the displaced token to its tray. */
export function castlePlace<T>(slots:Array<T|null>,value:T,index:number){if(index<0||index>=slots.length)return false;for(let i=0;i<slots.length;i++)if(slots[i]===value)slots[i]=null;slots[index]=value;return true;}
export function castleSelectHand(w:CastleWork,index:number){if((index!==0&&index!==1)||!w.roles[index])return false;w.activeHand=index;delete w.selected;return true;}
export function castlePlaceHand(w:CastleWork,role:string,index:number){if((index!==0&&index!==1)||!['short','long'].includes(role)||!castlePlace(w.roles,role,index))return false;return castleSelectHand(w,index);}
export function castleTurnHand(d:Record<string,any>,w:CastleWork,position:number){if(!Number.isInteger(position)||position<1||position>12||d.mode==='assemble'&&!w.roles[w.activeHand])return false;if(d.mode==='assemble'&&w.activeHand===1)w.minute=position;else w.hour=position;return true;}
export function castleAssignAppointment(w:CastleWork,actor:number,day:number){if(actor<0||actor>1||!Number.isInteger(day)||day<0||day>6)return false;for(let i=0;i<2;i++)if(i!==actor&&w.appointments[i]===day)w.appointments[i]=null;w.appointments[actor]=day;return true;}
export function restoreCastleWork(d:Record<string,any>,raw:unknown):CastleWork{
 const fresh=newCastleWork(d);if(!raw||typeof raw!=='object')return fresh;const w=raw as CastleWork;
 if(!Number.isInteger(w.hour)||w.hour<1||w.hour>12||!Number.isInteger(w.minute)||w.minute<1||w.minute>12||![0,1].includes(w.activeHand))return fresh;
 const slots=(a:unknown,n:number,allowed:unknown[])=>Array.isArray(a)&&a.length===n&&a.every(v=>v===null||allowed.includes(v))&&new Set(a.filter(v=>v!==null)).size===a.filter(v=>v!==null).length;
 const days=[0,1,2].map(i=>(d.windowStart+i)%7);
 if(!slots(w.roles,2,['short','long'])||!slots(w.days,3,days)||!slots(w.appointments,2,days))return fresh;
 return {hour:w.hour,minute:w.minute,activeHand:w.activeHand,roles:[...w.roles],days:[...w.days],appointments:[...w.appointments]};
}
export function castleSnapHour(x:number,y:number){const angle=Math.atan2(x,-y);return ((Math.round(angle/(Math.PI/6))+11)%12+12)%12+1;}
export function castleWorkAnswer(d:Record<string,any>,w:CastleWork):string|number|undefined{
 if(d.mode==='assemble')return w.roles.every(Boolean)?castleClockAnswer(w.roles[0]!,w.roles[1]!,w.hour,w.minute):undefined;
 if(d.mode==='set')return w.hour;
 if(d.mode==='week_sort')return w.days.every(n=>n!==null)?w.days.join(','):undefined;
 if(d.mode.startsWith('appointment_'))return w.appointments.every(n=>n!==null)?castleAppointmentAnswer(w.appointments as number[]):undefined;
 return w.selected;
}
