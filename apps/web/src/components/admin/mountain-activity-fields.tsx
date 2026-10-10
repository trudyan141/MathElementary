'use client';
import {FieldGroup,FieldDescription} from '@/src/components/ui/field';
import {TeacherNumber,TeacherSelect} from './teacher-controls';
export function MountainActivityFields({data:d,onChange}:{data:Record<string,any>;onChange:(d:Record<string,any>)=>void}){
 const patch=(p:Record<string,any>)=>onChange({...d,...p});
 const number=(key:string,label:string,min=1,max=10)=><TeacherNumber label={label} value={d[key]} min={min} max={max} onChange={n=>patch({[key]:n})}/>;
 return <FieldGroup>
  <FieldDescription>Mẫu Núi dùng thước chuẩn 0–10; số đo là dữ kiện toán, không lấy pixel ảnh. Các thao tác trước xác nhận không tính sai; game thường hai lượt, SGK tùy chọn. Các trò cắt, lát, tời và ráp cầu là nhiệm vụ tương tác mới của Núi.</FieldDescription>
  {['align_choice','align_read','estimate_measure'].includes(d.mode)&&number('length','Độ dài cần đo',2,8)}
  {['align_choice','align_read'].includes(d.mode)&&number('offset','Số khoảng lệch mốc',1,2)}
  {d.mode==='align_choice'&&<TeacherSelect label="Cách đo đúng nằm ở" value={d.correctSide} options={[["top","Hàng trên"],["bottom","Hàng dưới"]]} onChange={correctSide=>patch({correctSide})}/>}
  {['ribbon_cut','basket_winch'].includes(d.mode)&&number('target',d.mode==='ribbon_cut'?'Độ dài đoạn cắt (cm)':'Độ dài dây đến móc giỏ (cm)',3,8)}
  {d.mode==='ribbon_cut'&&number('total','Tổng chiều dài ruy-băng',10,10)}
  {d.mode==='basket_winch'&&number('start','Chiều dài dây ban đầu',1,10)}
  {d.mode.startsWith('unit_')&&number('count','Số thanh đo / viên lát',3,6)}
  {d.lengths&&d.lengths.map((n:number,i:number)=><TeacherNumber key={i} label={`Độ dài vật ${i+1}`} value={n} min={2} max={8} onChange={v=>patch({lengths:d.lengths.map((old:number,j:number)=>i===j?v:old),...(d.mode==='match_labels'?{labelOrder:d.lengths.map((old:number,j:number)=>i===j?v:old).slice().reverse()}:{})})}/>)}
  {['bridge_fit','two_span_bridge'].includes(d.mode)&&number('span','Khoảng cầu cần phủ kín',4,10)}
  {d.mode==='match_labels'&&d.labelOrder.map((n:number,i:number)=><TeacherSelect key={i} label={`Nhãn ở vị trí ${i+1}`} value={n} options={d.lengths.map((v:number)=>[String(v),`${v} cm`])} onChange={v=>patch({labelOrder:d.labelOrder.map((old:number,j:number)=>i===j?Number(v):old)})}/>)}
  {number('practiceMin','Miền luyện: nhỏ nhất',d.mode.startsWith('unit_')?3:2,d.mode.startsWith('unit_')?6:8)}
  {number('practiceMax','Miền luyện: lớn nhất',d.mode.startsWith('unit_')?3:2,d.mode.startsWith('unit_')?6:8)}
  <FieldDescription>Compiler kiểm miền, sự khác nhau và nghiệm duy nhất. Cầu hai nhịp cần đúng một cặp hai ván; dây tời bắt đầu cách đích tối đa ba nấc. OCR chỉ nhận số ghi rõ, không tự đo ảnh hoặc bật trạng thái đối chiếu SGK.</FieldDescription>
 </FieldGroup>;
}
