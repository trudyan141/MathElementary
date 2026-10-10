import {MOUNTAIN_ACTIVITY_PROFILES,mountainActivityDefault,compileMountainActivity,mountainActivityVariants} from './mountain-activities';
/** Mountain opt-in content contracts. Instances and placements belong to Admin. */
export const MOUNTAIN_PLANK_PROFILE = 'mountain-plank-compare';
export const MOUNTAIN_POLE_PROFILE = 'mountain-pole-compare';
export const MOUNTAIN_PROFILES = [
 [MOUNTAIN_PLANK_PROFILE, 'Ván nào dài hơn?', 'measure_length', 'visual_compare'],
 [MOUNTAIN_POLE_PROFILE, 'Cột cờ nào cao hơn?', 'measure_length', 'visual_compare'],
 ...MOUNTAIN_ACTIVITY_PROFILES,
] as const;

export function mountainDefault(profile:string=MOUNTAIN_PLANK_PROFILE): Record<string, any> {
 if(MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===profile))return mountainActivityDefault(profile);
 if(profile===MOUNTAIN_POLE_PROFILE)return {schemaVersion:1,profile,mountainVersion:1,
  mode:'visual_compare',axis:'vertical',comparison:'taller',heights:[4,7],
  columnOrder:'a_left',practiceRange:{min:2,max:8,minGap:2}};
 return {schemaVersion:1, profile:MOUNTAIN_PLANK_PROFILE, mountainVersion:1,
  mode:'visual_compare', axis:'horizontal', comparison:'longer', lengths:[3,6],
  rowOrder:'a_first', practiceRange:{min:2,max:10,minGap:2}};
}
export function mountainPairs(data:Record<string,any>):number[][] {
 const range=data.practiceRange;
 if(!range || !Number.isInteger(range.min) || !Number.isInteger(range.max) ||
  !Number.isInteger(range.minGap) || range.min<2 || range.max>10 ||
  range.min>=range.max || range.minGap<2 || range.minGap>8 ||
  data.profile===MOUNTAIN_POLE_PROFILE&&range.max>8)
  throw Error(data.profile===MOUNTAIN_POLE_PROFILE?'Miền luyện cột: từ 2–8, chênh ít nhất 2, phải có cặp hợp lệ':'Miền luyện ván: từ 2–10, chênh ít nhất 2, phải có cặp hợp lệ');
 const pairs:number[][]=[];
 for(let a=range.min;a<=range.max;a++)for(let b=a+range.minGap;b<=range.max;b++)pairs.push([a,b]);
 if(!pairs.length)throw Error('Miền luyện không có cặp hợp lệ');
 return pairs;
}
export function compileMountain(id:string,data:Record<string,any>) {
 if(MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===data.profile))return compileMountainActivity(id,data);
 const pole=data.profile===MOUNTAIN_POLE_PROFILE;
 if(!MOUNTAIN_PROFILES.some(p=>p[0]===data.profile) || data.mountainVersion!==1 ||
  data.schemaVersion!==1 || data.mode!=='visual_compare' ||
  data.axis!==(pole?'vertical':'horizontal') || data.comparison!==(pole?'taller':'longer'))
  throw Error('Mẫu so Núi cần version 1 và đúng trục/mục tiêu của profile');
 if(!(pole?['a_left','b_left'].includes(data.columnOrder):['a_first','b_first'].includes(data.rowOrder)))throw Error('Chọn thứ tự hai vật');
 const pairs=mountainPairs(data),lengths=pole?data.heights:data.lengths;
 if(!Array.isArray(lengths)||lengths.length!==2||lengths.some(n=>!Number.isInteger(n))||
  !pairs.some(([a,b])=>a===Math.min(...lengths)&&b===Math.max(...lengths)))
  throw Error(pole?'Cần đúng hai chiều cao khác nhau trong miền luyện, chênh ít nhất 2':'Cần đúng hai chiều dài khác nhau trong miền luyện, chênh ít nhất 2');
 return {data,screenId:'03I',questions:[{id:id+':p3:1',expected:Math.max(...lengths),
  options:[...lengths],prompt:pole?'Con chọn cột cao hơn nhé!':'Con chọn ván dài hơn nhé!',data}]};
}
export function randomMountain(data:Record<string,any>,int:(min:number,max:number)=>number) {
 if(MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===data.profile)){const variants=mountainActivityVariants(data);return variants.length?{...data,...variants[int(0,variants.length-1)]}:data;}
 const pairs=mountainPairs(data);
 if(data.profile===MOUNTAIN_POLE_PROFILE)return {...data,heights:[...pairs[int(0,pairs.length-1)]],columnOrder:int(0,1)?'b_left':'a_left'};
 return {...data,lengths:[...pairs[int(0,pairs.length-1)]],rowOrder:int(0,1)?'b_first':'a_first'};
}
