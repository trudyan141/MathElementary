'use client';
import {useId} from 'react';
import {Input} from '@/src/components/ui/input';
import {Field,FieldGroup,FieldLabel,FieldDescription} from '@/src/components/ui/field';

export const teacherSelectClass='min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
export function TeacherNumber({label,value,onChange,min=0,max=99,readOnly=false,hint}:{label:string;value:number;onChange?:(value:number)=>void;min?:number;max?:number;readOnly?:boolean;hint?:string}){
 const id=useId();return <Field data-invalid={!Number.isFinite(value)}><FieldLabel htmlFor={id}>{label}</FieldLabel><Input id={id} className="min-h-11" required={!readOnly} aria-invalid={!Number.isFinite(value)} type="number" step={1} min={min} max={max} readOnly={readOnly} value={Number.isFinite(value)?value:''} onChange={e=>onChange?.(e.target.value===''?NaN:Number(e.target.value))}/>{hint&&<FieldDescription>{hint}</FieldDescription>}</Field>;
}
export function TeacherSelect({label,value,options,onChange}:{label:string;value:string|number;options:readonly (readonly [string,string])[];onChange:(value:string)=>void}){
 const id=useId();return <Field><FieldLabel htmlFor={id}>{label}</FieldLabel><select id={id} className={teacherSelectClass} value={String(value)} onChange={e=>onChange(e.target.value)}>{!options.some(([key])=>key===String(value))&&<option value={String(value)}>Lựa chọn đang lưu (cần kiểm tra)</option>}{options.map(([key,name])=><option key={key} value={key}>{name}</option>)}</select></Field>;
}
/** The result is derived, never independently authored out of sync with the equation. */
export function TeacherEquation({a,b,c,op='+',op2='+',onChange,onOperatorChange,answerSlot='result',label='Phép tính',comparison,maxOperand=20}:{a:number;b:number;c?:number;op?:string;op2?:string;onChange:(key:'a'|'b'|'c',value:number)=>void;onOperatorChange?:(key:'op1'|'op2',value:string)=>void;answerSlot?:string;label?:string;comparison?:boolean;maxOperand?:number}){
 const first=op==='-'?a-b:a+b,result=c===undefined?first:op2==='-'?first-c:first+c;
 const operand=(key:'a'|'b'|'c',value:number,name:string)=><div className="min-w-20 flex-1"><TeacherNumber label={name+(answerSlot===key?' (bé điền)':'')} value={value} min={0} max={maxOperand} onChange={n=>onChange(key,n)}/></div>;
 const sign=(key:'op1'|'op2',value:string)=>onOperatorChange?<div className="w-24"><TeacherSelect label="Dấu tính" value={value} options={[['+','+'],['-','−']]} onChange={v=>onOperatorChange(key,v)}/></div>:<span className="pb-2 text-2xl" aria-hidden="true">{value==='-'?'−':'+'}</span>;
 return <FieldGroup className="rounded-lg border bg-muted/20 p-4"><p className="font-medium">{label}</p><div className="flex flex-wrap items-end gap-3">{operand('a',a,'Số đầu')}{sign('op1',op)}{operand('b',b,'Số thứ hai')}{c!==undefined&&<>{sign('op2',op2)}{operand('c',c,'Số thứ ba')}</>}<span className="pb-2 text-2xl" aria-hidden="true">=</span><div className="min-w-24 flex-1"><TeacherNumber label={comparison?'Giá trị':answerSlot==='result'?'? — đáp án':'Kết quả'} value={result} min={0} max={20} readOnly hint="Tự tính từ các số bên trái."/></div></div></FieldGroup>;
}

export function TeacherText({label,value,onChange,maxLength=80}:{label:string;value:string;onChange:(value:string)=>void;maxLength?:number}){
 const id=useId();return <Field><FieldLabel htmlFor={id}>{label}</FieldLabel><Input id={id} className="min-h-11" maxLength={maxLength} value={value} onChange={e=>onChange(e.target.value)}/></Field>;
}
