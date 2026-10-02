export const EXTREME_SCREEN_ID = '03N';
export const EXTREME_OBJECTS = [
  {assetId:'tree_apple',nameVi:'quả táo'},
  {assetId:'carrot',nameVi:'củ cà rốt'},
  {assetId:'berry',nameVi:'quả dâu'},
  {assetId:'pear',nameVi:'quả lê'},
  {assetId:'mushroom',nameVi:'cây nấm'},
] as const;
export interface ExtremeOption {optionId:string;value:number}
export interface ExtremeData {
  target:'max'|'min'; presentation:'numbers'|'groups'; options:ExtremeOption[];
  objectAssetId?:string; tiePolicy:'unique'|'any'; range:{min:number;max:number};
}
/** Validate all authoring/OCR input before drawing; answers are always derived. */
export function validateExtremeData(payload:unknown):ExtremeData {
  const d=payload as Partial<ExtremeData>|undefined;
  const fail=(message:string):never=>{throw new Error(message);};
  if(!d||typeof d!=='object'||Array.isArray(d)||!['max','min'].includes(d.target||'')||!['numbers','groups'].includes(d.presentation||''))fail('Chọn mục tiêu và chế độ số hoặc rổ hợp lệ.');
  const max=d!.presentation==='groups'?10:99;
  const integer=(v:unknown)=>typeof v==='number'&&Number.isInteger(v)&&v>=0&&v<=max;
  if(!d!.range||!integer(d!.range.min)||!integer(d!.range.max)||d!.range.min>=d!.range.max)fail(`Phạm vi phải gồm ít nhất hai giá trị nguyên từ 0 đến ${max}.`);
  if(!['unique','any'].includes(d!.tiePolicy||''))fail('Chọn quy tắc đáp án đồng hạng.');
  if(!Array.isArray(d!.options)||d!.options.length<3||d!.options.length>(d!.presentation==='groups'?4:6))fail(d!.presentation==='groups'?'Chọn từ 3 đến 4 rổ.':'Chọn từ 3 đến 6 thẻ số.');
  const ids=new Set<string>();
  for(const option of d!.options!){
    if(!option||typeof option.optionId!=='string'||!/^option_[a-zA-Z0-9_-]{1,40}$/.test(option.optionId)||ids.has(option.optionId))fail('Mỗi thẻ hoặc rổ phải có mã riêng hợp lệ.');
    ids.add(option.optionId);
    if(!integer(option.value)||option.value<d!.range!.min||option.value>d!.range!.max)fail(`Giá trị mỗi thẻ/rổ phải thuộc phạm vi ${d!.range!.min}–${d!.range!.max}.`);
  }
  if(d!.presentation==='groups'&&!EXTREME_OBJECTS.some(x=>x.assetId===d!.objectAssetId))fail('Chọn loại đồ vật có asset đã hỗ trợ.');
  const data:ExtremeData={target:d!.target!,presentation:d!.presentation!,options:d!.options!.map(x=>({optionId:x.optionId,value:x.value})),tiePolicy:d!.tiePolicy!,range:{...d!.range!}};
  if(data.presentation==='groups')data.objectAssetId=d!.objectAssetId;
  if(data.tiePolicy==='unique'&&extremeAnswers(data).length!==1)fail('Cần một đáp án lớn nhất/bé nhất duy nhất; đổi số hoặc cho phép đồng hạng.');
  return data;
}
export function extremeAnswers(data:ExtremeData):string[] {
  const values=data.options.map(x=>x.value),best=data.target==='max'?Math.max(...values):Math.min(...values);
  return data.options.filter(x=>x.value===best).map(x=>x.optionId);
}
export function extremePrompt(data:ExtremeData):string {
  if(data.presentation==='numbers')return `Con chọn số ${data.target==='max'?'lớn':'bé'} nhất nhé.`;
  const object=EXTREME_OBJECTS.find(x=>x.assetId===data.objectAssetId)?.nameVi||'đồ vật';
  return `Con chọn rổ có ${data.target==='max'?'nhiều':'ít'} ${object} nhất nhé.`;
}
/** Bounded generation with a unique extremum and no extra texture variants. */
export function randomExtreme(data:ExtremeData,int:(min:number,max:number)=>number):ExtremeData {
  const next={...data,range:{...data.range},options:data.options.map(x=>({...x}))};
  const best=data.target==='max'?int(data.range.min+1,data.range.max):int(data.range.min,data.range.max-1);
  const winner=int(0,next.options.length-1);
  next.options.forEach((option,index)=>{option.value=index===winner?best:data.target==='max'?int(data.range.min,best-1):int(best+1,data.range.max);});
  // Deterministically avoid an unchanged question even in a tiny number domain.
  if(next.options.every((x,i)=>x.value===data.options[i].value)){
    const other=(winner+1)%next.options.length;
    [next.options[winner].value,next.options[other].value]=[next.options[other].value,next.options[winner].value];
  }
  return next;
}
