"use client";
import {useId} from 'react';
import {Button} from '@/src/components/ui/button';
import {Input} from '@/src/components/ui/input';
import {Field,FieldGroup,FieldLabel,FieldDescription,FieldError} from '@/src/components/ui/field';
import {EXTREME_OBJECTS,validateExtremeData,extremeAnswers,type ExtremeData} from '../../../../../packages/shared-types/src/select-extreme';

export function ExtremeFields({value,onChange}:{value:ExtremeData;onChange:(value:ExtremeData)=>void}){
  const id=useId(),groups=value.presentation==='groups',maximum=groups?10:99,minimum=value.target==='min';
  let error='';let correctValues:number[]=[];
  try{const validated=validateExtremeData(value),ids=extremeAnswers(validated);correctValues=validated.options.filter(x=>ids.includes(x.optionId)).map(x=>x.value);}catch(e){error=(e as Error).message;}
  const update=(patch:Partial<ExtremeData>)=>onChange({...value,...patch});
  const inputNumber=(name:string,label:string,n:number,change:(n:number)=>void,max=maximum)=>
    <Field><FieldLabel htmlFor={id+name}>{label}</FieldLabel><Input id={id+name} type="number" min={0} max={max} step={1} required value={Number.isFinite(n)?n:''} onChange={e=>change(e.target.value===''?NaN:Number(e.target.value))}/></Field>;
  return <FieldGroup className="sm:col-span-2">
    <Field><FieldLabel htmlFor={id+'presentation'}>Cách hiển thị cho bé</FieldLabel>
      <select id={id+'presentation'} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" value={value.presentation} onChange={e=>{
        const presentation=e.target.value as ExtremeData['presentation'];
        // Preserve authored data across modes; show validation instead of silently trimming it.
        update({presentation,objectAssetId:value.objectAssetId||'carrot'});
      }}><option value="groups">Rổ đồ vật — chọn rổ {minimum?'ít nhất':'nhiều nhất'}</option><option value="numbers">Dãy số — chọn số {minimum?'bé nhất':'lớn nhất'}</option></select>
      <FieldDescription>{groups?'Từ 3 đến 4 rổ, mỗi rổ 0–10 vật. Bé chạm cả rổ để chọn.':'Từ 3 đến 6 thẻ số, giá trị 0–99. Bé chạm số để chọn.'}</FieldDescription>
    </Field>
    {groups&&<Field><FieldLabel htmlFor={id+'object'}>Đồ vật trong các rổ</FieldLabel><select id={id+'object'} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" value={value.objectAssetId} onChange={e=>update({objectAssetId:e.target.value})}>{EXTREME_OBJECTS.map(x=><option key={x.assetId} value={x.assetId}>{x.nameVi}</option>)}</select></Field>}
    <FieldGroup className="sm:grid sm:grid-cols-2">
      {inputNumber('min','Giá trị nhỏ nhất khi chơi mới',value.range.min,min=>update({range:{...value.range,min}}))}
      {inputNumber('max','Giá trị lớn nhất khi chơi mới',value.range.max,max=>update({range:{...value.range,max}}))}
    </FieldGroup>
    <FieldDescription>Giá trị bài gốc cũng phải nằm trong phạm vi này. Đặt giá trị nhỏ nhất bằng 0 để cho phép số 0 hoặc rổ rỗng.</FieldDescription>
    <FieldGroup className="sm:grid sm:grid-cols-2">
      {value.options.map((option,index)=><FieldGroup key={option.optionId} className="gap-2">
        {inputNumber(option.optionId,groups?`Số đồ vật ở rổ ${index+1}`:`Giá trị thẻ số ${index+1}`,option.value,n=>update({options:value.options.map(x=>x.optionId===option.optionId?{...x,value:n}:x)}))}
        <Button type="button" variant="outline" size="sm" disabled={value.options.length<=3} onClick={()=>update({options:value.options.filter(x=>x.optionId!==option.optionId)})}>Xóa {groups?'rổ':'thẻ'} {index+1}</Button>
      </FieldGroup>)}
    </FieldGroup>
    <Button type="button" variant="outline" disabled={value.options.length>=(groups?4:6)} onClick={()=>{
      let n=1;while(value.options.some(x=>x.optionId==='option_'+n))n++;
      update({options:[...value.options,{optionId:'option_'+n,value:value.range.min}]});
    }}>Thêm {groups?'rổ':'thẻ số'}</Button>
    <Field><FieldLabel htmlFor={id+'tie'}>Khi có nhiều đáp án {minimum?'bé nhất':'lớn nhất'} bằng nhau</FieldLabel><select id={id+'tie'} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" value={value.tiePolicy} onChange={e=>update({tiePolicy:e.target.value as ExtremeData['tiePolicy']})}><option value="unique">Yêu cầu chỉ một đáp án {minimum?'bé nhất':'lớn nhất'}</option><option value="any">Bé chọn một trong các đáp án đồng hạng</option></select></Field>
    <Field data-invalid={Boolean(error)}><FieldDescription>{error?'Kiểm tra thông số trước khi lưu hoặc chơi thử.':`Đáp án compiler tính: ${correctValues.join(' hoặc ')}. ${groups?'Không in số lượng lên rổ khi bé chưa trả lời.':''}`}</FieldDescription><FieldError errors={error?[{message:error}]:[]}/></Field>
  </FieldGroup>;
}
