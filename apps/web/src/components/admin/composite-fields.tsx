"use client";
import {useId} from 'react';
import {Input} from '@/src/components/ui/input';
import {Field,FieldGroup,FieldLabel,FieldDescription,FieldError} from '@/src/components/ui/field';
import {COMPOSITE_SHAPES,SHAPE_NAMES,validateComposite,compositeQuestions,type CompositeData,type CompositeShape} from '../../../../../packages/shared-types/src/composite-shapes';
const selectClass='w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring';
export function CompositeFields({value,onChange}:{value:CompositeData;onChange:(d:CompositeData)=>void}){
 const id=useId(),grid=value.family.endsWith('grid');let error='',answers='';
 try{const d=validateComposite(value);answers=compositeQuestions('admin',d).map(q=>SHAPE_NAMES[q.shape]+': '+q.expected).join('; ');}catch(e){error=(e as Error).message;}
 const update=(patch:Partial<CompositeData>)=>onChange({...value,...patch});
 const count=(field:'parts'|'rows'|'columns',label:string,max:number)=><Field><FieldLabel htmlFor={id+field}>{label}</FieldLabel><Input id={id+field} type="number" min={1} max={max} step={1} required value={Number.isFinite(value[field])?value[field]:''} onChange={e=>update({[field]:e.target.value===''?NaN:Number(e.target.value)})}/></Field>;
 return <FieldGroup className="sm:col-span-2">
  <Field><FieldLabel htmlFor={id+'family'}>Mẫu sơ đồ đã kiểm toán</FieldLabel><select id={id+'family'} className={selectClass} value={value.family} onChange={e=>{
   const family=e.target.value as CompositeData['family'],shape:CompositeShape=family==='triangle-fan'?'triangle':family==='pentagon-house'?'pentagon':family==='square-grid'?'square':'rectangle';update({family,targetShapes:[shape]});
  }}><option value="triangle-fan">Quạt tam giác — chung đỉnh</option><option value="square-grid">Lưới hình vuông</option><option value="rectangle-grid">Lưới hình chữ nhật</option><option value="pentagon-house">Ngũ giác mái nhà — hình nhỏ và ghép lớn</option></select><FieldDescription>Sơ đồ tùy ý từ ảnh đề cần biên soạn riêng; không tự suy số hình từ ảnh OCR. Chỉ thay family nếu sơ đồ nguồn tương đương.</FieldDescription></Field>
  {grid?<FieldGroup className="sm:grid sm:grid-cols-2">{count('rows','Số hàng ô vuông',2)}{count('columns','Số cột ô vuông',3)}</FieldGroup>:count('parts',value.family==='triangle-fan'?'Số phần quạt (1–3)':'Biến thể ngũ giác (1: nguyên; 2: một đường chia; 3: hai đường chia)',3)}
  <Field><FieldLabel htmlFor={id+'targets'}>Các loại hình cần trả lời riêng</FieldLabel><select id={id+'targets'} multiple className={selectClass} value={value.targetShapes} onChange={e=>update({targetShapes:Array.from(e.target.selectedOptions,option=>option.value as CompositeShape)})}>{COMPOSITE_SHAPES.map(s=><option key={s} value={s}>{SHAPE_NAMES[s]}</option>)}</select><FieldDescription>Chọn 1–4 loại. Mỗi loại có câu con riêng, kể cả khi kết quả là 0; retry chỉ giữ câu sai.</FieldDescription></Field>
  <Field><FieldLabel htmlFor={id+'squares'}>Quy ước đếm hình chữ nhật</FieldLabel><select id={id+'squares'} className={selectClass} value={String(value.includeSquares)} onChange={e=>update({includeSquares:e.target.value==='true'})}><option value="false">Không tính hình vuông</option><option value="true">Tính cả hình vuông</option></select><FieldDescription>Giọng đọc và yêu cầu chơi nói rõ quy ước này khi có câu hình chữ nhật.</FieldDescription></Field>
  <FieldGroup className="sm:grid sm:grid-cols-2"><Field><FieldLabel htmlFor={id+'rotation'}>Xoay toàn sơ đồ</FieldLabel><select id={id+'rotation'} className={selectClass} value={value.rotation} onChange={e=>update({rotation:Number(e.target.value) as CompositeData['rotation']})}>{[0,90,180,270].map(n=><option key={n} value={n}>{n} độ</option>)}</select></Field>
  <Field><FieldLabel htmlFor={id+'order'}>Thứ tự ba phương án</FieldLabel><select id={id+'order'} className={selectClass} value={value.optionOrder} onChange={e=>update({optionOrder:Number(e.target.value)})}>{['Tăng dần','Nhỏ / lớn / giữa','Giữa / nhỏ / lớn','Giữa / lớn / nhỏ','Lớn / nhỏ / giữa','Giảm dần'].map((label,i)=><option key={i} value={i}>{label}</option>)}</select></Field></FieldGroup>
  <Field data-invalid={Boolean(error)}><FieldDescription>{error?'Sửa thông số trước khi lưu hoặc chơi thử.':`Đáp án compiler: ${answers}. Bé chỉ thấy đáp án sau khi chọn.`}</FieldDescription><FieldError errors={error?[{message:error}]:[]}/></Field>
 </FieldGroup>;
}
