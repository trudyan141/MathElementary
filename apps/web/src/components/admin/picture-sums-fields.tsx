"use client";
import {useId} from 'react';
import {Input} from '@/src/components/ui/input';
import {Button} from '@/src/components/ui/button';
import {Field,FieldGroup,FieldLabel,FieldDescription,FieldError} from '@/src/components/ui/field';
import {PICTURE_SUM_TOKENS,validatePictureSums,type PictureSumsData} from '../../../../../packages/shared-types/src/picture-sums';
const selectClass='w-full rounded-md border border-input bg-background px-3 py-2 text-sm';
export function PictureSumsFields({value,onChange}:{value:PictureSumsData;onChange:(data:PictureSumsData)=>void}){
 const id=useId();let error='';try{validatePictureSums(value);}catch(e){error=(e as Error).message;}
 const patchRow=(index:number,patch:Partial<PictureSumsData['rows'][number]>)=>onChange({...value,rows:value.rows.map((row,i)=>i===index?{...row,...patch}:row)});
 return <FieldGroup className="sm:col-span-2">
  {value.rows.map((row,index)=><FieldGroup key={row.rowId} className="rounded-lg border p-4">
   <p className="text-sm font-semibold">Phép cộng {index+1}</p>
   <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
    <Field><FieldLabel htmlFor={id+index+'a'}>Số hình bên trái (a)</FieldLabel><Input id={id+index+'a'} type="number" min={0} max={10} value={Number.isFinite(row.a)?row.a:''} onChange={e=>patchRow(index,{a:e.target.value===''?NaN:Number(e.target.value)})}/></Field>
    <Field><FieldLabel htmlFor={id+index+'b'}>Số hình bên phải (b)</FieldLabel><Input id={id+index+'b'} type="number" min={0} max={10} value={Number.isFinite(row.b)?row.b:''} onChange={e=>patchRow(index,{b:e.target.value===''?NaN:Number(e.target.value)})}/></Field>
    <Field><FieldLabel htmlFor={id+index+'token'}>Hình/đồ vật</FieldLabel><select id={id+index+'token'} className={selectClass} value={row.tokenAssetId} onChange={e=>patchRow(index,{tokenAssetId:e.target.value as PictureSumsData['rows'][number]['tokenAssetId']})}>{PICTURE_SUM_TOKENS.map(token=><option key={token.assetId} value={token.assetId}>{token.nameVi}</option>)}</select></Field>
   </div>
   <Button type="button" variant="outline" disabled={value.rows.length<=2} onClick={()=>onChange({...value,rows:value.rows.filter((_,i)=>i!==index)})}>Xóa phép cộng</Button>
  </FieldGroup>)}
  <Button type="button" variant="outline" disabled={value.rows.length>=4} onClick={()=>{let n=1;while(value.rows.some(row=>row.rowId==='sum_extra_'+n))n++;const used=new Set(value.rows.map(row=>row.a+row.b));let pair:{a:number;b:number}|undefined;for(let a=value.practiceRange.min;a<=value.practiceRange.max&&!pair;a++)for(let b=value.practiceRange.min;b<=value.practiceRange.max;b++){const sum=a+b;if(sum>=value.sumRange.min&&sum<=value.sumRange.max&&!used.has(sum)){pair={a,b};break;}}if(pair)onChange({...value,rows:[...value.rows,{rowId:'sum_extra_'+n,...pair,tokenAssetId:'tree_apple'}]});}}>Thêm phép cộng</Button>
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
   <Field><FieldLabel>Đáp án từng hàng</FieldLabel><FieldDescription>Mỗi phép tính phải có tổng riêng; thẻ kết quả không bao giờ lặp số.</FieldDescription></Field>
   <Field><FieldDescription>Số thẻ tổng luôn bằng số phép tính; mỗi hàng bên trái có thẻ tương ứng ở bên phải.</FieldDescription></Field>
  </div>
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
   <Field><FieldLabel htmlFor={id+'sum-min'}>Tổng hợp lệ — từ</FieldLabel><Input id={id+'sum-min'} type="number" min={0} max={10} value={value.sumRange.min} onChange={e=>onChange({...value,sumRange:{...value.sumRange,min:e.target.value===''?NaN:Number(e.target.value)}})}/></Field>
   <Field><FieldLabel htmlFor={id+'sum-max'}>Tổng hợp lệ — đến</FieldLabel><Input id={id+'sum-max'} type="number" min={0} max={10} value={value.sumRange.max} onChange={e=>onChange({...value,sumRange:{...value.sumRange,max:e.target.value===''?NaN:Number(e.target.value)}})}/></Field>
   <Field><FieldLabel htmlFor={id+'seed'}>Seed xáo thẻ</FieldLabel><Input id={id+'seed'} type="number" min={0} max={4294967295} value={value.layoutSeed} onChange={e=>onChange({...value,layoutSeed:e.target.value===''?NaN:Number(e.target.value)})}/></Field>
  </div>
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{(['min','max'] as const).map(key=><Field key={key}><FieldLabel htmlFor={id+'practice-'+key}>Số lượng khi chơi mới — {key==='min'?'từ':'đến'}</FieldLabel><Input id={id+'practice-'+key} type="number" min={0} max={10} value={Number.isFinite(value.practiceRange[key])?value.practiceRange[key]:''} onChange={e=>onChange({...value,practiceRange:{...value.practiceRange,[key]:e.target.value===''?NaN:Number(e.target.value)}})}/></Field>)}</div>
  <Field data-invalid={Boolean(error)}><FieldDescription>Từng hàng có hai nhóm vật, dấu cộng và một thẻ tổng. Mặc định tổng từ 0 đến 10.</FieldDescription><FieldError errors={error?[{message:error}]:[]}/></Field>
 </FieldGroup>;
}
