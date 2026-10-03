export const PICTURE_SUM_SCREEN_ID='03S';
export const PICTURE_SUM_TOKENS=[
 {assetId:'tree_apple',nameVi:'quả táo',kind:'fruit'},
 {assetId:'carrot',nameVi:'củ cà rốt',kind:'fruit'},
 {assetId:'berry',nameVi:'quả dâu',kind:'fruit'},
 {assetId:'pear',nameVi:'quả lê',kind:'fruit'},
 {assetId:'mushroom',nameVi:'cây nấm',kind:'fruit'},
 {assetId:'shape_circle',nameVi:'hình tròn',kind:'shape'},
 {assetId:'shape_square',nameVi:'hình vuông',kind:'shape'},
 {assetId:'shape_triangle',nameVi:'hình tam giác',kind:'shape'},
 {assetId:'shape_rectangle',nameVi:'hình chữ nhật',kind:'shape'},
 {assetId:'shape_pentagon',nameVi:'hình ngũ giác',kind:'shape'},
] as const;
export type PictureSumToken=typeof PICTURE_SUM_TOKENS[number]['assetId'];
export type PictureSumRow={rowId:string;a:number;b:number;tokenAssetId:PictureSumToken};
export type PictureSumPolicy='unique_slot'|'reuse_value';
export type PictureSumsData={rows:PictureSumRow[];reusePolicy:PictureSumPolicy;layoutSeed:number;sumRange:{min:number;max:number};practiceRange:{min:number;max:number}};
export type PictureSumCard={cardId:string;value:number;rowId?:string};
const isInt=(value:unknown,min=0,max=10)=>typeof value==='number'&&Number.isInteger(value)&&value>=min&&value<=max;
const makeResultCards=(rows:PictureSumRow[]):PictureSumCard[]=>rows.map(row=>({cardId:'card_'+row.rowId,value:row.a+row.b,rowId:row.rowId}));

export const defaultPictureSums=():PictureSumsData=>({
 rows:[
  {rowId:'sum_apple_1',a:2,b:5,tokenAssetId:'tree_apple'},
  {rowId:'sum_apple_2',a:4,b:1,tokenAssetId:'tree_apple'},
  {rowId:'sum_apple_3',a:1,b:1,tokenAssetId:'tree_apple'},
  {rowId:'sum_apple_4',a:3,b:5,tokenAssetId:'tree_apple'},
 ],reusePolicy:'unique_slot',layoutSeed:7,sumRange:{min:0,max:10},practiceRange:{min:1,max:5}
});

export function validatePictureSums(value:unknown):PictureSumsData{
 const d=value as Partial<PictureSumsData>|undefined;
 const fail=(message:string):never=>{throw new Error(message);};
 if(!d||typeof d!=='object'||Array.isArray(d))fail('Cấu hình nối tổng chưa hợp lệ.');
 if(!Array.isArray(d!.rows)||d!.rows.length<2||d!.rows.length>4)fail('Chọn từ hai đến bốn phép cộng hình.');
 if(!['unique_slot','reuse_value'].includes(d!.reusePolicy||''))fail('Chọn cách xử lý khi hai phép tính có cùng tổng.');
 if(!isInt(d!.layoutSeed,0,0xffffffff))fail('Seed xáo thẻ không hợp lệ.');
 for(const range of [d!.sumRange,d!.practiceRange])if(!range||!isInt(range.min)||!isInt(range.max)||range.min>range.max)fail('Miền tổng và miền luyện tập phải nằm trong 0–10.');
 const ids=new Set<string>();
 const rows=d!.rows!.map(row=>{
  if(!row||typeof row.rowId!=='string'||!/^sum_[a-zA-Z0-9_-]{1,40}$/.test(row.rowId)||ids.has(row.rowId))fail('Mỗi phép tính cần mã hàng riêng.');ids.add(row.rowId);
  if(!isInt(row.a)||!isInt(row.b))fail('Mỗi nhóm hình phải có từ 0 đến 10 vật.');
  if(!PICTURE_SUM_TOKENS.some(token=>token.assetId===row.tokenAssetId))fail('Chọn hình/đồ vật đã có asset được hỗ trợ.');
  const total=row.a+row.b;if(total<d!.sumRange!.min||total>d!.sumRange!.max)fail(`Không thể nối phép tính ${row.a} + ${row.b}: tổng ${total} nằm ngoài miền tổng đã chọn. Hãy sửa số lượng hoặc miền tổng.`);
  return {...row};
 });
 // Results are generated from the same validated rows, making one-to-one matching possible.
 const resultCards=makeResultCards(rows);
 if(resultCards.length!==rows.length||rows.some(row=>!resultCards.some(card=>card.value===row.a+row.b)))fail('Không thể nối đủ hai bên: mỗi hàng bên trái phải có đúng một thẻ tổng bên phải. Hãy sửa các phép tính rồi lưu lại.');
 return {rows,reusePolicy:d!.reusePolicy!,layoutSeed:d!.layoutSeed!,sumRange:{...d!.sumRange!},practiceRange:{...d!.practiceRange!}};
}

export function pictureSumCards(value:PictureSumsData):PictureSumCard[]{
 const d=validatePictureSums(value);
 return makeResultCards(d.rows);
}
export function pictureSumQuestions(levelId:string,value:PictureSumsData){
 const d=validatePictureSums(value),cards=pictureSumCards(d);
 return d.rows.map(row=>{const total=row.a+row.b,acceptedAnswers=cards.filter(card=>card.value===total).map(card=>card.cardId);return {id:`${levelId}:row:${row.rowId}`,rowId:row.rowId,expected:acceptedAnswers[0],acceptedAnswers,options:cards.map(card=>card.cardId),prompt:`Con tính ${row.a} cộng ${row.b} rồi nối với tổng nhé.`,a:row.a,b:row.b,tokenAssetId:row.tokenAssetId};});
}
export function pictureSumsPrompt(){return 'Con đếm hai nhóm hình, tính tổng rồi nối với kết quả nhé.';}
export function pictureSumAnswersAreUnique(value:PictureSumsData,answers:Record<string,unknown>,levelId:string){
 if(validatePictureSums(value).reusePolicy==='reuse_value')return true;
 const questions=pictureSumQuestions(levelId,value),picked=questions.map(question=>answers[question.id]);
 return picked.length===questions.length&&picked.every(answer=>typeof answer==='string')&&new Set(picked as string[]).size===picked.length;
}
export function randomPictureSums(value:PictureSumsData,int:(min:number,max:number)=>number):PictureSumsData{
 const d=validatePictureSums(value),rows=d.rows.map(row=>{
  for(let tries=0;tries<40;tries++){const a=int(d.practiceRange.min,d.practiceRange.max),b=int(d.practiceRange.min,d.practiceRange.max),sum=a+b;if(sum>=d.sumRange.min&&sum<=d.sumRange.max&&(a!==row.a||b!==row.b))return {...row,a,b};}
  return {...row};
 });
 if(rows.every((row,index)=>row.a===d.rows[index].a&&row.b===d.rows[index].b))return d;
 return validatePictureSums({...d,rows,layoutSeed:int(0,0xffffffff)});
}
