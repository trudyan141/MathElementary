"use client";
import {useId} from 'react';
import {Input} from '@/src/components/ui/input';
import {Button} from '@/src/components/ui/button';
import {Field,FieldGroup,FieldLabel,FieldDescription,FieldError} from '@/src/components/ui/field';
import {LIFE_ASSETS,LIFE_NAMES,validateLife,type LifeData,type LifeObject,type LifeShape,lifeQuestions} from '../../../../../packages/shared-types/src/count-life-shapes';
const selectClass='w-full rounded-md border border-input bg-background px-3 py-2 text-sm';
export function LifeShapeFields({value,onChange}:{value:LifeData;onChange:(d:LifeData)=>void}){
 const id=useId();let error='',summary='';try{const d=validateLife(value);summary=lifeQuestions('admin',d).map(q=>`${LIFE_NAMES[q.shape]}: ${q.expected}`).join(' · ');}catch(e){error=(e as Error).message;}
 const update=(patch:Partial<LifeData>)=>onChange({...value,...patch});
 const replace=(index:number,patch:Partial<LifeObject>)=>update({objects:value.objects.map((o,i)=>i===index?{...o,...patch}:o)});
 const toggle=(shape:LifeShape)=>update({targetShapes:value.targetShapes.includes(shape)?value.targetShapes.filter(s=>s!==shape):[...value.targetShapes,shape]});
 return <FieldGroup className="sm:col-span-2">
  <FieldGroup className="rounded-lg border p-4"><FieldLabel>Đồ vật trên bàn ({value.objects.length}/12)</FieldLabel><FieldDescription>Mỗi dòng là một đồ vật có thể đếm. Hình được lấy từ sprite đã duyệt; tránh vật trang trí nền.</FieldDescription>
   {value.objects.map((o,i)=><FieldGroup key={o.objectId} className="sm:grid sm:grid-cols-[1fr_120px_auto] items-end"><Field><FieldLabel htmlFor={id+i+'asset'}>Vật {i+1}</FieldLabel><select id={id+i+'asset'} className={selectClass} value={o.assetId} onChange={e=>{const a=LIFE_ASSETS.find(v=>v.assetId===e.target.value)!;replace(i,{assetId:a.assetId,shapeClass:a.shapeClass});}}>{LIFE_ASSETS.map(a=><option key={a.assetId} value={a.assetId}>{a.nameVi} — {LIFE_NAMES[a.shapeClass]}</option>)}</select></Field><Field><FieldLabel htmlFor={id+i+'rotation'}>Xoay (°)</FieldLabel><Input id={id+i+'rotation'} type="number" min={-30} max={30} value={o.rotation} onChange={e=>replace(i,{rotation:e.target.value===''?NaN:Number(e.target.value)})}/></Field><Button type="button" variant="outline" disabled={value.objects.length<=4} onClick={()=>update({objects:value.objects.filter((_,n)=>n!==i)})}>Xóa</Button></FieldGroup>)}
   <Button type="button" variant="outline" disabled={value.objects.length>=12} onClick={()=>{const a=LIFE_ASSETS[value.objects.length%LIFE_ASSETS.length];let n=1;while(value.objects.some(o=>o.objectId==='object_'+n))n++;update({objects:[...value.objects,{objectId:'object_'+n,assetId:a.assetId,shapeClass:a.shapeClass,rotation:0}]});}}>Thêm đồ vật</Button>
  </FieldGroup>
  <Field><FieldLabel>Hỏi bé tìm hình nào?</FieldLabel><div className="flex flex-wrap gap-2">{(['square','circle','rectangle','triangle'] as LifeShape[]).map(s=><Button key={s} type="button" variant={value.targetShapes.includes(s)?'default':'outline'} aria-pressed={value.targetShapes.includes(s)} onClick={()=>toggle(s)}>{LIFE_NAMES[s]}</Button>)}</div><FieldDescription>Mỗi hình là một câu riêng. Quy ước: tính mỗi đồ vật chính một lần; họa tiết bên trong và cửa sổ không tính.</FieldDescription></Field>
  <FieldGroup className="sm:grid sm:grid-cols-3">{(['min','max'] as const).map(k=><Field key={k}><FieldLabel htmlFor={id+k}>Số đồ vật khi chơi lại — {k==='min'?'ít nhất':'nhiều nhất'}</FieldLabel><Input id={id+k} type="number" min={4} max={12} value={value.practiceRange[k]} onChange={e=>update({practiceRange:{...value.practiceRange,[k]:e.target.value===''?NaN:Number(e.target.value)}})}/></Field>)}<Field><FieldLabel htmlFor={id+'seed'}>Seed vị trí</FieldLabel><Input id={id+'seed'} type="number" min={0} max={4294967295} value={value.layoutSeed} onChange={e=>update({layoutSeed:e.target.value===''?NaN:Number(e.target.value)})}/></Field></FieldGroup>
  <Field data-invalid={Boolean(error)}><FieldDescription>{error?'Sửa thông số trước khi lưu hoặc chơi thử.':`Đáp án từ danh sách đồ vật: ${summary}. Chơi lại sinh bố cục và số lượng mới.`}</FieldDescription><FieldError errors={error?[{message:error}]:[]}/></Field>
 </FieldGroup>;
}
