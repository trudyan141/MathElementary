'use client';
import {FieldGroup,FieldDescription} from '@/src/components/ui/field';
import {TeacherNumber,TeacherSelect,TeacherText} from './teacher-controls';
import {CASTLE_PROFILES,CASTLE_WEEK_NAMES,castleDays} from '../../../../../packages/shared-types/src/time-castle-games';
export function TimeCastleFields({data:d,onChange}:{data:Record<string,any>;onChange:(d:Record<string,any>)=>void}){
 const patch=(delta:Record<string,any>)=>onChange({...d,...delta}),days=castleDays(d),week=CASTLE_WEEK_NAMES.map((name,i)=>[String(i),name] as const);
 const n=(key:string,label:string,min:number,max:number)=><TeacherNumber label={label} value={d[key]} min={min} max={max} onChange={value=>patch({[key]:value})}/>;
 const wd=(key:string,label:string)=><TeacherSelect label={label} value={d[key]} options={week} onChange={value=>patch({[key]:Number(value)})}/>;
 const clock=['read','set','assemble','activity','ticket'].includes(d.mode),window=['week_gap','week_sort','appointment_direct','appointment_next'].includes(d.mode);
 return <FieldGroup>
  <TeacherSelect label="Cách chơi công khai" value={d.mode} options={CASTLE_PROFILES.filter(p=>p[0]===d.profile).map(p=>[p[3],p[1]])} onChange={()=>{}}/>
  <FieldDescription>Đáp án tự tính từ giờ và ngày đã chọn. Có thể chơi thử bản nháp trước khi xuất bản. Các thiết lập dưới đây cũng dùng khi sửa bài và đối chiếu bài từ OCR.</FieldDescription>
  {clock&&<>{n('hour','Giờ đúng (giờ tròn)',1,12)}{n('practiceHourMin','Giờ nhỏ nhất khi chơi lại',1,12)}{n('practiceHourMax','Giờ lớn nhất khi chơi lại',1,12)}</>}
  {['set','assemble'].includes(d.mode)&&n('initialHour','Kim giờ ban đầu',1,12)}
  {d.mode==='assemble'&&<>{n('initialMinute','Kim phút ban đầu (vị trí 1–12)',1,12)}<FieldDescription>Bé tự gắn hai kim vào vai trò kim giờ/kim phút rồi xoay. Kim phút phải chỉ 12; đổi hai vai trò hoặc sai góc đều được chấm sai. Có thể sửa lại trước khi chạm hoàn thành.</FieldDescription></>}
  {d.mode==='activity'&&<TeacherText label="Tên hoạt động bữa sáng" value={d.activityVi} maxLength={60} onChange={value=>patch({activityVi:value})}/>}
  {window&&<TeacherSelect label="Thứ đầu đoạn ba ngày" value={d.windowStart} options={week} onChange={value=>{const windowStart=Number(value),next:Record<string,any>={...d,windowStart};if(d.mode==='appointment_direct'){const old=castleDays(d),fresh=castleDays(next);next.appointments=d.appointments.map((day:number)=>fresh[Math.max(0,old.indexOf(day))]);}onChange(next);}}/>}
  {d.mode==='week_gap'&&n('gapIndex','Ô còn thiếu (0, 1, 2)',0,2)}
  {d.mode==='week_sort'&&<FieldDescription>Bé xếp đủ ba thẻ trong một lượt, bắt đầu từ {CASTLE_WEEK_NAMES[days[0]]}. Một bộ thứ tự được chấm chung, không chỉ kiểm từng thẻ riêng.</FieldDescription>}
  {['tomorrow','yesterday'].includes(d.mode)&&wd('weekday','Hôm nay là thứ')}
  {d.mode==='lookup'&&<>{n('daysInMonth','Số ngày trong tháng',28,31)}{wd('firstWeekday','Ngày 1 là thứ')}{n('day','Ngày cần tìm (hiện cả trước và sau)',2,d.daysInMonth-1)}</>}
  {d.mode==='appointment_direct'&&['Cú','Rùa'].map((actor,i)=><TeacherSelect key={actor} label={`Ngày hẹn ${actor}`} value={d.appointments[i]} options={days.map(day=>[String(day),CASTLE_WEEK_NAMES[day]])} onChange={value=>patch({appointments:d.appointments.map((old:number,j:number)=>j===i?Number(value):old)})}/>)}
  {d.mode==='appointment_next'&&<TeacherSelect label="Ngày hẹn Cú trong đoạn lịch" value={d.anchorIndex} options={days.slice(0,2).map((day,i)=>[String(i),CASTLE_WEEK_NAMES[day]])} onChange={value=>patch({anchorIndex:Number(value)})}/>}
  {d.mode.startsWith('appointment_')&&<FieldDescription>Hai bạn được xếp đồng thời vào hai ngày khác nhau. Chạm bạn rồi ngày hoặc kéo bạn vào ô; ô đã có bạn sẽ trả bạn cũ về khay. Chỉ chấm khi đủ hai bạn, không tự tiết lộ đáp án.</FieldDescription>}
  {d.mode==='ticket'&&wd('weekday','Thứ đúng trên vé')}
 </FieldGroup>;
}
