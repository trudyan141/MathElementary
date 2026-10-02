"use client";
import {useId} from 'react';
import {Input} from '@/src/components/ui/input';
import {Button} from '@/src/components/ui/button';
import {Field,FieldGroup,FieldLabel,FieldDescription,FieldError} from '@/src/components/ui/field';
import {CATEGORY_ASSETS,countOptions,validateCategories,type CategoryData,type CategoryGroup} from '../../../../../packages/shared-types/src/count-category';
const selectClass='w-full rounded-md border border-input bg-background px-3 py-2 text-sm';
export function CategoryFields({value,onChange}:{value:CategoryData;onChange:(d:CategoryData)=>void}){
 const id=useId();let error='';try{validateCategories(value);}catch(e){error=(e as Error).message;}
 const update=(patch:Partial<CategoryData>)=>onChange({...value,...patch});
 const group=(index:number,patch:Partial<CategoryGroup>)=>update({groups:value.groups.map((g,i)=>i===index?{...g,...patch}:g)});
 return <FieldGroup className="sm:col-span-2">
  {value.groups.map((g,i)=><FieldGroup key={g.groupId} className="rounded-lg border p-4">
   <Field><FieldLabel htmlFor={id+i+'asset'}>Loại vật {i+1}</FieldLabel><select id={id+i+'asset'} className={selectClass} value={g.assetId} onChange={e=>group(i,{assetId:e.target.value})}>{CATEGORY_ASSETS.map(a=><option key={a.assetId} value={a.assetId}>{a.nameVi}</option>)}</select><FieldDescription>ID ổn định: {g.groupId}. Mỗi loại dùng asset khác nhau.</FieldDescription></Field>
   <Field><FieldLabel htmlFor={id+i+'count'}>Số lượng (0–10)</FieldLabel><Input id={id+i+'count'} type="number" min={0} max={10} required value={Number.isFinite(g.count)?g.count:''} onChange={e=>{const count=e.target.value===''?NaN:Number(e.target.value);group(i,{count,options:countOptions(count)});}}/></Field>
   <Field><FieldLabel htmlFor={id+i+'options'}>Ba phương án, cách nhau bằng dấu phẩy</FieldLabel><Input id={id+i+'options'} value={g.options.join(',')} onChange={e=>group(i,{options:e.target.value.split(',').map(v=>v.trim()===''?NaN:Number(v))})}/></Field>
   <FieldGroup className="sm:grid sm:grid-cols-2">{(['min','max'] as const).map(k=><Field key={k}><FieldLabel htmlFor={id+i+k}>Miền chơi lại — {k==='min'?'bé nhất':'lớn nhất'}</FieldLabel><Input id={id+i+k} type="number" min={0} max={10} required value={Number.isFinite(g.range[k])?g.range[k]:''} onChange={e=>group(i,{range:{...g.range,[k]:e.target.value===''?NaN:Number(e.target.value)}})}/></Field>)}</FieldGroup>
   <Button type="button" variant="outline" disabled={value.groups.length<=2} onClick={()=>update({groups:value.groups.filter((_,n)=>n!==i)})}>Xóa loại vật</Button>
  </FieldGroup>)}
  <Button type="button" variant="outline" disabled={value.groups.length>=3} onClick={()=>{const asset=CATEGORY_ASSETS.find(a=>!value.groups.some(g=>g.assetId===a.assetId))!;let n=1;while(value.groups.some(g=>g.groupId==='group_extra_'+n))n++;update({groups:[...value.groups,{groupId:'group_extra_'+n,assetId:asset.assetId,count:1,options:[0,1,2],range:{min:0,max:10}}]});}}>Thêm loại vật</Button>
  <Field><FieldLabel htmlFor={id+'layout'}>Bố cục</FieldLabel><select id={id+'layout'} className={selectClass} value={value.layout} onChange={e=>update({layout:e.target.value as CategoryData['layout']})}><option value="mixed">Trộn các loại vật</option><option value="grouped">Xếp theo từng loại</option></select></Field>
  <Field><FieldLabel htmlFor={id+'seed'}>Seed bố cục (0–4294967295)</FieldLabel><Input id={id+'seed'} type="number" min={0} max={4294967295} required value={Number.isFinite(value.layoutSeed)?value.layoutSeed:''} onChange={e=>update({layoutSeed:e.target.value===''?NaN:Number(e.target.value)})}/></Field>
  <Field data-invalid={Boolean(error)}><FieldDescription>Bé thấy toàn bộ vật trong một rổ, chọn số táo rồi đến cà rốt hoặc loại tiếp theo. Chỉ chạm thẻ số, không cần chạm ô hay đổi trang. Đáp án tính riêng từng loại. Chơi lại thay số lượng, bố cục và phương án theo seed.</FieldDescription><FieldError errors={error?[{message:error}]:[]}/></Field>
 </FieldGroup>;
}
