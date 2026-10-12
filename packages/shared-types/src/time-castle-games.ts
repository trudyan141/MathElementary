/** Public, opt-in castle templates. Content IDs/revisions belong to Admin. */
export const CASTLE_PROFILES = [
 ['castle-clock-read','Đồng hồ chỉ mấy giờ?','clock_hour','read'],
 ['castle-clock-assemble','Lắp đồng hồ cho Cú','clock_hour','assemble'],
 ['castle-clock-set','Đặt giờ cho chuông','clock_hour','set'],
 ['castle-clock-activity','Rùa ăn sáng lúc nào?','clock_hour','activity'],
 ['castle-week-gap','Thứ còn thiếu trong vườn lịch','calendar_day','week_gap'],
 ['castle-week-sort','Xếp ba ngày đi chơi','calendar_day','week_sort'],
 ['castle-tomorrow','Ngày mai Rùa đi đâu?','calendar_day','tomorrow'],
 ['castle-yesterday','Hôm qua Cú đọc sách','calendar_day','yesterday'],
 ['castle-calendar-read','Ngày này là thứ mấy?','calendar_day','lookup'],
 ['castle-appointments','Xếp lịch hẹn hai bạn','calendar_day','appointment_direct'],
 ['castle-appointment-next','Hẹn Rùa vào ngày mai','calendar_day','appointment_next'],
 ['castle-ticket','Gửi đúng vé ngày và giờ','clock_hour','ticket'],
] as const;
export const CASTLE_WEEK_NAMES=['thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy','chủ nhật'];
export const CASTLE_ACTORS=['npc_castle_owl','npc_castle_turtle'] as const;
type Data=Record<string,any>;
export const castleWeek=(n:number)=>(n%7+7)%7;
export function castleDefault(profile:string):Data {
 const p=CASTLE_PROFILES.find(p=>p[0]===profile);if(!p)throw Error('Mẫu Lâu Đài chưa hỗ trợ');
 const base={schemaVersion:1,castleVersion:1,profile,mode:p[3],hour:7,practiceHourMin:1,practiceHourMax:12,windowStart:0,weekday:4,day:15,firstWeekday:0,daysInMonth:30};
 switch(p[3]){
  case 'assemble':return {...base,hour:3,initialHour:6,initialMinute:6};
  case 'set':return {...base,hour:9,initialHour:12};
  case 'activity':return {...base,practiceHourMin:6,practiceHourMax:9,activityVi:'Rùa ăn sáng',activityAsset:'phase3_food_breakfast'};
  case 'week_gap':return {...base,gapIndex:1};
  case 'week_sort':return {...base};
  case 'tomorrow':return {...base,weekday:4};
  case 'yesterday':return {...base,weekday:0};
  case 'lookup':return {...base,firstWeekday:0,day:15};
  case 'appointment_direct':return {...base,appointments:[0,2]};
  case 'appointment_next':return {...base,anchorIndex:1};
  case 'ticket':return {...base,weekday:2,hour:3};
  default:return base;
 }
}
export function castleDays(d:Data){return [0,1,2].map(i=>castleWeek(d.windowStart+i));}
export function castleAppointmentDays(d:Data){return d.mode==='appointment_next'?[castleWeek(d.windowStart+d.anchorIndex),castleWeek(d.windowStart+d.anchorIndex+1)]:d.appointments;}
export const castleAppointmentAnswer=(days:number[])=>CASTLE_ACTORS.map((actor,i)=>actor+'='+days[i]).join('|');
export const castleClockAnswer=(shortRole:string,longRole:string,hour:number,minute:number)=>`hourHand=${shortRole}|minuteHand=${longRole}|hour=${hour}|minute=${minute}`;
export const castleTicketAnswer=(weekday:number,hour:number)=>`${weekday}:${hour}`;
const integer=(n:any,min:number,max:number,label:string)=>{if(!Number.isInteger(n)||n<min||n>max)throw Error(`${label}: cần số nguyên ${min}–${max}`);return n as number;};
export function castleTask(d:Data):{expected:string|number;options:(string|number)[];prompt:string}{
 const hourChoices=[d.hour%12+1,d.hour,(d.hour+10)%12+1];
 switch(d.mode){
  case 'read':return {expected:d.hour,options:hourChoices,prompt:'Con xem đồng hồ chỉ mấy giờ nhé!'};
  case 'set':return {expected:d.hour,options:Array.from({length:12},(_,i)=>i+1),prompt:`Con đặt kim giờ đúng ${d.hour} giờ nhé!`};
  case 'activity':return {expected:d.hour,options:hourChoices,prompt:`${d.activityVi} lúc ${d.hour} giờ. Con chọn đồng hồ nhé!`};
  case 'assemble':return {expected:castleClockAnswer('short','long',d.hour,12),options:['short','long'].flatMap(role=>Array.from({length:12},(_,h)=>h+1).flatMap(h=>Array.from({length:12},(_,m)=>castleClockAnswer(role,role==='short'?'long':'short',h,m+1)))),prompt:`Con lắp đồng hồ chỉ ${d.hour} giờ nhé!`};
  case 'week_gap':return {expected:castleDays(d)[d.gapIndex],options:castleDays(d),prompt:'Con tìm thứ còn thiếu nhé!'};
  case 'week_sort':{const days=castleDays(d);return {expected:days.join(','),options:days.flatMap(a=>days.filter(b=>b!==a).map(b=>[a,b,days.find(c=>c!==a&&c!==b)!].join(','))),prompt:`Con xếp ba ngày, bắt đầu từ ${CASTLE_WEEK_NAMES[days[0]]} nhé!`};}
  case 'tomorrow':case 'yesterday':{const delta=d.mode==='tomorrow'?1:-1;return {expected:castleWeek(d.weekday+delta),options:[castleWeek(d.weekday-1),d.weekday,castleWeek(d.weekday+1)],prompt:`Hôm nay là ${CASTLE_WEEK_NAMES[d.weekday]}. ${delta===1?'Ngày mai':'Hôm qua'} là thứ mấy?`};}
  case 'lookup':{const wd=castleWeek(d.firstWeekday+d.day-1);return {expected:wd,options:[castleWeek(wd-1),wd,castleWeek(wd+1)],prompt:`Ngày ${d.day} là thứ mấy?`};}
  case 'appointment_direct':case 'appointment_next':{const days=castleDays(d),target=castleAppointmentDays(d);return {expected:castleAppointmentAnswer(target),options:days.flatMap(a=>days.filter(b=>b!==a).map(b=>castleAppointmentAnswer([a,b]))),prompt:d.mode==='appointment_next'?`Cú đến ${CASTLE_WEEK_NAMES[target[0]]}. Rùa đến ngày sau Cú. Con xếp lịch nhé!`:`Cú đến ${CASTLE_WEEK_NAMES[target[0]]}. Rùa đến ${CASTLE_WEEK_NAMES[target[1]]}. Con xếp lịch nhé!`};}
  case 'ticket':return {expected:castleTicketAnswer(d.weekday,d.hour),options:[castleTicketAnswer(castleWeek(d.weekday+1),d.hour),castleTicketAnswer(d.weekday,d.hour),castleTicketAnswer(d.weekday,d.hour%12+1)],prompt:`Cú đến ${CASTLE_WEEK_NAMES[d.weekday]}, ${d.hour} giờ. Con chọn vé nhé!`};
  default:throw Error('Chế độ Lâu Đài chưa hỗ trợ');
 }
}
export function compileCastle(id:string,mechanic:string,d:Data){
 const profile=CASTLE_PROFILES.find(p=>p[0]===d.profile);if(!profile||profile[2]!==mechanic||profile[3]!==d.mode||d.schemaVersion!==1||d.castleVersion!==1)throw Error('Mẫu Lâu Đài không khớp mechanic/mode/version');
 integer(d.practiceHourMin,1,12,'Giờ nhỏ nhất');integer(d.practiceHourMax,d.practiceHourMin,12,'Giờ lớn nhất');integer(d.hour,d.practiceHourMin,d.practiceHourMax,'Giờ');
 integer(d.windowStart,0,6,'Ngày đầu');integer(d.weekday,0,6,'Thứ');integer(d.daysInMonth,28,31,'Số ngày tháng');integer(d.firstWeekday,0,6,'Thứ ngày 1');integer(d.day,2,d.daysInMonth-1,'Ngày giữa đoạn lịch');
 if(d.mode==='assemble'){integer(d.initialHour,1,12,'Kim giờ ban đầu');integer(d.initialMinute,1,12,'Kim phút ban đầu');}
 if(d.mode==='set')integer(d.initialHour,1,12,'Kim giờ ban đầu');
 if(d.mode==='activity'&&(d.activityAsset!=='phase3_food_breakfast'||typeof d.activityVi!=='string'||!d.activityVi.trim()||d.activityVi.length>60))throw Error('Hoạt động cần tên ngắn và hình bữa sáng canonical');
 if(d.mode==='week_gap')integer(d.gapIndex,0,2,'Ô thiếu');
 if(d.mode==='appointment_direct'&&(!Array.isArray(d.appointments)||d.appointments.length!==2||new Set(d.appointments).size!==2||d.appointments.some((n:any)=>!castleDays(d).includes(n))))throw Error('Hai hẹn phải ở hai ngày khác nhau trong đoạn lịch');
 if(d.mode==='appointment_next')integer(d.anchorIndex,0,1,'Mốc hẹn Cú');
 const task=castleTask(d);return {data:d,screenId:mechanic==='clock_hour'?'03J':'03K',questions:[{id:id+':p3:1',...task,data:d}]};
}
/** Semantic fields only; tray order/initial pose never inflates practice coverage. */
export function castleIdentity(d:Data){
 const task=castleTask(d);
 return ['read','set','assemble','activity'].includes(d.mode)?[d.mode,d.hour,...(d.mode==='activity'?[d.activityVi]:[])]:['week_gap','week_sort'].includes(d.mode)?[d.mode,d.windowStart,d.mode==='week_gap'?d.gapIndex:null]:['tomorrow','yesterday'].includes(d.mode)?[d.mode,d.weekday]:d.mode==='lookup'?[d.mode,d.firstWeekday,d.day,d.daysInMonth]:d.mode==='ticket'?[d.mode,d.weekday,d.hour]:[d.mode,d.windowStart,task.expected];
}
export function castleVariants(d:Data):Data[]{
 const out:Data[]=[];const push=(delta:Data)=>out.push({...d,...delta});
 if(['read','set','assemble','activity'].includes(d.mode))for(let hour=d.practiceHourMin;hour<=d.practiceHourMax;hour++)push({hour,...(d.mode==='set'||d.mode==='assemble'?{initialHour:hour%12+1}:{})});
 else if(d.mode==='lookup')for(let firstWeekday=0;firstWeekday<7;firstWeekday++)for(let day=2;day<d.daysInMonth;day++)push({firstWeekday,day});
 else if(d.mode==='ticket')for(let weekday=0;weekday<7;weekday++)for(let hour=d.practiceHourMin;hour<=d.practiceHourMax;hour++)push({weekday,hour});
 else for(let weekday=0;weekday<7;weekday++){
  if(['tomorrow','yesterday'].includes(d.mode))push({weekday});
  else if(d.mode==='week_gap')for(let gapIndex=0;gapIndex<3;gapIndex++)push({windowStart:weekday,gapIndex});
  else if(d.mode==='appointment_direct'){const days=castleDays({...d,windowStart:weekday});for(const a of days)for(const b of days)if(a!==b)push({windowStart:weekday,appointments:[a,b]});}
  else if(d.mode==='appointment_next')for(let anchorIndex=0;anchorIndex<2;anchorIndex++)push({windowStart:weekday,anchorIndex});
  else push({windowStart:weekday});
 }
 return out;
}
