"use client";
import {useId} from 'react';
import {Input} from '@/src/components/ui/input';
import {Button} from '@/src/components/ui/button';
import {Field,FieldGroup,FieldLabel,FieldDescription,FieldError} from '@/src/components/ui/field';
import {EXTREME_OBJECTS} from '../../../../../packages/shared-types/src/select-extreme';
import {validateMatchGroups,type MatchGroupsData} from '../../../../../packages/shared-types/src/match-groups';
const selectClass='w-full rounded-md border border-input bg-background px-3 py-2 text-sm';
export function MatchGroupsFields({value,onChange}:{value:MatchGroupsData;onChange:(d:MatchGroupsData)=>void}){
 const id=useId();let error='';try{validateMatchGroups(value);}catch(e){error=(e as Error).message;}
 const group=(i:number,patch:Partial<MatchGroupsData['groups'][number]>)=>onChange({...value,groups:value.groups.map((g,n)=>n===i?{...g,...patch}:g)});
 return <FieldGroup className="sm:col-span-2">
  {value.groups.map((g,i)=><FieldGroup key={g.groupId} className="rounded-lg border p-4">
   <Field><FieldLabel htmlFor={id+i+'asset'}>Nhóm {i+1}</FieldLabel><select id={id+i+'asset'} className={selectClass} value={g.assetId} onChange={e=>group(i,{assetId:e.target.value})}>{EXTREME_OBJECTS.map(a=><option key={a.assetId} value={a.assetId}>{a.nameVi}</option>)}</select></Field>
   <Field><FieldLabel htmlFor={id+i+'count'}>Số lượng (0–10)</FieldLabel><Input id={id+i+'count'} type="number" min={0} max={10} value={Number.isFinite(g.count)?g.count:''} onChange={e=>group(i,{count:e.target.value===''?NaN:Number(e.target.value)})}/></Field>
   <Button type="button" variant="outline" disabled={value.groups.length<=2} onClick={()=>onChange({...value,groups:value.groups.filter((_,n)=>n!==i)})}>Xóa nhóm</Button>
  </FieldGroup>)}
  <Button type="button" variant="outline" disabled={value.groups.length>=4} onClick={()=>{const asset=EXTREME_OBJECTS.find(a=>!value.groups.some(g=>g.assetId===a.assetId));if(!asset)return;let n=1;while(value.groups.some(g=>g.groupId==='group_extra_'+n))n++;onChange({...value,groups:[...value.groups,{groupId:'group_extra_'+n,assetId:asset.assetId,count:2}]});}}>Thêm nhóm</Button>
  <Field><FieldLabel htmlFor={id+'policy'}>Khi hai nhóm có cùng số lượng</FieldLabel><select id={id+'policy'} className={selectClass} value={value.reusePolicy} onChange={e=>onChange({...value,reusePolicy:e.target.value as MatchGroupsData['reusePolicy']})}><option value="unique_slot">Mỗi nhóm có thẻ riêng (bắt buộc nối mỗi thẻ một lần)</option><option value="reuse_value">Dùng lại thẻ có cùng giá trị</option></select><FieldDescription>Chơi theo lượt: bé chạm nhóm đồ vật rồi chạm thẻ số để nối.</FieldDescription></Field>
  <FieldGroup className="sm:grid sm:grid-cols-2">{(['min','max'] as const).map(k=><Field key={k}><FieldLabel htmlFor={id+k}>Miền số khi chơi lại — {k==='min'?'từ':'đến'}</FieldLabel><Input id={id+k} type="number" min={0} max={10} value={Number.isFinite(value.practiceRange[k])?value.practiceRange[k]:''} onChange={e=>onChange({...value,practiceRange:{...value.practiceRange,[k]:e.target.value===''?NaN:Number(e.target.value)}})}/></Field>)}</FieldGroup>
  <Field><FieldLabel htmlFor={id+'seed'}>Seed xáo vị trí thẻ</FieldLabel><Input id={id+'seed'} type="number" min={0} max={4294967295} value={Number.isFinite(value.layoutSeed)?value.layoutSeed:''} onChange={e=>onChange({...value,layoutSeed:e.target.value===''?NaN:Number(e.target.value)})}/></Field>
  <Field data-invalid={Boolean(error)}><FieldDescription>Thẻ số được xáo vị trí. Bé chỉ thấy số lượng qua vật trong từng hàng; nối đúng sẽ hiện dây và chuyển sang nhóm tiếp theo.</FieldDescription><FieldError errors={error?[{message:error}]:[]}/></Field>
 </FieldGroup>;
}
