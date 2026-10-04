'use client';
import {Field,FieldGroup,FieldLabel,FieldDescription} from '@/src/components/ui/field';
import {Button} from '@/src/components/ui/button';
import {TeacherNumber,TeacherSelect,TeacherEquation} from './teacher-controls';
import type {BuilderValues} from '@/src/lib/game-builder';
const shapeOptions=[['circle','Hình tròn'],['square','Hình vuông'],['triangle','Hình tam giác'],['rectangle','Hình chữ nhật']];
export function LegacyTeacherFields({templateId,value,onChange}:{templateId:string;value:BuilderValues;onChange:(next:BuilderValues)=>void}){
 const patch=(next:Partial<BuilderValues>)=>onChange({...value,...next});
 const number=(key:'count'|'a'|'b'|'left'|'right'|'start'|'length',label:string,min=0,max=10)=><TeacherNumber label={label} value={value[key]} min={min} max={max} onChange={n=>patch({[key]:n,...(key==='length'&&Number.isFinite(n)?{missing:Math.min(value.missing,n),missingPositions:(value.missingPositions??[value.missing]).filter(i=>i<=n).slice(0,Math.max(1,n-1))}:{})})}/>;
 const equation=<TeacherEquation maxOperand={10} a={value.a} b={value.b} op={templateId==='subtraction'?'-':'+'} onChange={(key,n)=>patch({[key]:n})}/>;
 const comparison=<FieldGroup className="sm:grid sm:grid-cols-2">{number('left','Số bên trái')}{number('right','Số bên phải')}</FieldGroup>;
 if(templateId==='count')return <FieldGroup className="col-span-full">{number('count','Số đồ vật cần đếm',value.answerAfterCounting?0:1)}<TeacherSelect label="Đồ vật cho bé đếm" value={value.objectType} options={[['apple_red','Quả táo đỏ'],['acorn_gold','Quả sồi vàng']]} onChange={v=>patch({objectType:v})}/><TeacherSelect label="Cách bé trả lời" value={value.answerAfterCounting?'choose':'tap'} options={[['tap','Chạm từng vật để đếm'],['choose','Đánh dấu từng vật rồi chọn số lượng']]} onChange={v=>patch({answerAfterCounting:v==='choose'})}/></FieldGroup>;
 if(['addition','subtraction','story'].includes(templateId))return <FieldGroup className="col-span-full">{equation}{templateId==='story'&&<FieldDescription>Số đầu là số quả lê của Gấu; số thứ hai là số quả lê Nhím mang thêm.</FieldDescription>}</FieldGroup>;
 if(templateId==='compare-side'||templateId==='compare-sign')return <FieldGroup className="col-span-full">{comparison}{templateId==='compare-side'?<TeacherSelect label="Bé chọn nhóm nào?" value={value.sideTarget} options={[['max','Nhóm nhiều hơn'],['min','Nhóm ít hơn']]} onChange={v=>patch({sideTarget:v as 'max'|'min'})}/>:<FieldDescription>Bé chọn dấu &gt;, &lt; hoặc = giữa hai số.</FieldDescription>}</FieldGroup>;
 if(templateId==='number-line'){const positions=value.missingPositions??[value.missing];return <FieldGroup className="col-span-full"><FieldGroup className="sm:grid sm:grid-cols-2">{number('start','Số đầu dãy',0,80)}{number('length','Số ô trong dãy',2,20)}</FieldGroup><Field><FieldLabel>Chạm số muốn để trống</FieldLabel><div className="flex flex-wrap gap-2">{Array.from({length:Math.max(2,Math.min(20,value.length||2))},(_,i)=><Button type="button" key={i} variant={positions.includes(i+1)?'default':'outline'} aria-pressed={positions.includes(i+1)} aria-label={`Số ${value.start+i}${positions.includes(i+1)?', đang để trống':''}`} onClick={()=>{const next=positions.includes(i+1)?positions.filter(p=>p!==i+1):[...positions,i+1].sort((a,b)=>a-b);if(next.length>0&&next.length<value.length)patch({missing:next[0],missingPositions:next});}}>{positions.includes(i+1)?'?':value.start+i}</Button>)}</div><FieldDescription>Chọn nhiều ô “?”; giữ ít nhất một đá có số. Bé ghép lần lượt từ trái sang phải, mỗi lượt có 3 đáp án. Đáp án: {positions.map(p=>value.start+p-1).join(", ")}.</FieldDescription></Field></FieldGroup>;}
 if(templateId==='sorting'){
  const authored=value.sequenceText.trim()?value.sequenceText.split(',').map(Number):undefined;
  const sorted=authored?[...authored].sort((a,b)=>a-b):undefined;
  const invalid=sorted?.some((n,i)=>i>0&&n-sorted[i-1]!==1);
  const start=authored?Math.min(...authored):value.start;
  const length=authored?authored.length:value.length;
  const sequence=Array.from({length:Math.max(2,Math.min(6,length||4))},(_,i)=>start+i);
  if(value.sortOrder==='desc')sequence.reverse();
  const setRange=(next:Partial<BuilderValues>)=>patch({start,length,sequenceText:'',...next});
  return <FieldGroup className="col-span-full"><TeacherSelect label="Thứ tự bé cần xếp" value={value.sortOrder} options={[['asc','Từ bé đến lớn'],['desc','Từ lớn đến bé']]} onChange={v=>setRange({sortOrder:v as 'asc'|'desc'})}/><FieldGroup className="sm:grid sm:grid-cols-2"><TeacherNumber label="Số nhỏ nhất trên trứng" value={start} max={100-length} onChange={n=>setRange({start:n})}/><TeacherNumber label="Số lượng trứng" value={length} min={2} max={6} onChange={n=>setRange({length:n,start:Math.min(start,100-n)})}/></FieldGroup><FieldDescription>{invalid?'Dãy đã lưu bị nhảy số; hãy đổi số nhỏ nhất hoặc số lượng để sửa trước khi lưu. ':''}Các số luôn liên tiếp từng đơn vị. Dãy cần xếp: {sequence.join(', ')}. Đổi số nhỏ nhất hoặc số lượng để tạo dãy mới.</FieldDescription></FieldGroup>;
 }
 if(templateId==='shapes')return <Field className="col-span-full"><FieldLabel>Các hình bé cần ghép</FieldLabel><div className="flex flex-wrap gap-3">{shapeOptions.map(([key,name])=><label key={key} className="flex min-h-11 items-center gap-2 rounded-md border px-3"><input type="checkbox" checked={value.shapes.includes(key)} onChange={e=>patch({shapes:e.target.checked?[...value.shapes,key]:value.shapes.filter(v=>v!==key)})}/>{name}</label>)}</div></Field>;
 if(templateId==='boss')return <FieldGroup className="col-span-full"><FieldGroup className="rounded-lg border p-4"><p className="font-medium">Câu 1 — Đếm nấm</p>{number('count','Số cây nấm',1,10)}</FieldGroup>{equation}<FieldGroup className="rounded-lg border p-4"><p className="font-medium">Câu 3 — So sánh hai số</p>{comparison}</FieldGroup></FieldGroup>;
 return null;
}
