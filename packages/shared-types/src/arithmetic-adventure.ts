/** Opt-in illustrated arithmetic, with versioned one-expression or two-stop journeys. */
export const ARITHMETIC_ACTIVITIES=['stones','harvest','missing','recipe','delivery','compare','balance','cart','picnic','festival'] as const;
export type ArithmeticActivity=typeof ARITHMETIC_ACTIVITIES[number];
export type ArithmeticQuestion={id:string;expected:string|number;options:(string|number)[];prompt:string;data:Record<string,any>};
const integer=(v:unknown,label:string,min=0,max=20)=>{if(typeof v!=='number'||!Number.isInteger(v)||v<min||v>max)throw Error(`${label}: số nguyên ${min}–${max}`);return v;};
const operation=(v:unknown)=>{if(v!=='+'&&v!=='-')throw Error('Chỉ dùng dấu cộng hoặc trừ');return v;};
export const arithmeticResult=(a:number,op:string,b:number)=>op==='+'?a+b:a-b;
const options=(n:number)=>Array.from(new Set([n,Math.max(0,n-1),Math.min(20,n+1),n<2?n+2:n-2])).slice(0,3);
export function compileArithmeticAdventure(id:string,raw:Record<string,any>):ArithmeticQuestion[]{
 const d={...raw};if(d.adventureVersion!==2)throw Error('Phiên bản minh họa chưa hỗ trợ');
 const activity=d.activity as ArithmeticActivity;if(!ARITHMETIC_ACTIVITIES.includes(activity))throw Error('Bối cảnh mini game chưa hỗ trợ');
 if(d.tokenAsset!==undefined&&!['tree_apple','berry','carrot','life_square_cookie'].includes(d.tokenAsset))throw Error('Vật đếm chưa hỗ trợ');
 // Optional introductory stone domain; legacy payloads retain the 0–20 domain.
 const river=d.illustrationContext==='river_take',story=d.illustrationContext==='river_story';
 if(d.illustrationContext!==undefined&&!((river&&d.profile==='S03'&&activity==='missing'&&d.mode==='missing_sub'&&d.answerSlot==='b')||(story&&d.profile==='S04'&&activity==='recipe'&&d.mode==='expression_sub'&&d.tokenAsset==='life_square_cookie')))throw Error('Minh họa Sông cần đúng profile, bối cảnh và chế độ');
 const operandMax=(activity==='stones'||river||story)&&d.operandMax!==undefined?integer(d.operandMax,'Số lớn nhất trên đường đá',1,20):20;
 const a=integer(d.a,'Số đầu',0,operandMax),b=integer(d.b,'Số thứ hai',0,operandMax),op1=operation(d.op1??(String(d.mode).includes('sub')?'-':'+'));
 if((river||story)&&(op1!=='-'||a<1||b<1||a>10))throw Error('Minh họa Sông: 1 ≤ số lấy ≤ số đầu ≤ 10');
 const first=integer(arithmeticResult(a,op1,b),'Kết quả phép tính đầu');
 const double=d.mode==='two_ops';const c=double?integer(d.c,'Số thứ ba'):Number(d.c??0),op2=double?operation(d.op2):'+';
 const result=double?integer(arithmeticResult(first,op2,c),'Kết quả biểu thức'):first;
 const answerSlot=d.answerSlot??(String(d.mode).startsWith('missing')&&d.missing==='operand'?'b':'result');
 if(!['a','b','result',...(double?['c']:[])].includes(answerSlot))throw Error('Chỉ để thiếu một số hoặc kết quả');
 const base:Record<string,any>={...d,a,b,c,op1,op2,result,answerSlot};
 const question=(suffix:string,expected:string|number,choices:(string|number)[],prompt:string,data:Record<string,any>=base)=>({id:`${id}:p3:v2-${suffix}`,expected,options:choices,prompt,data});
 const word=(op:string)=>op==='+'?'thêm':'tặng đi';
 if(activity==='delivery'){
  if(!Array.isArray(d.orders)||d.orders.length!==2)throw Error('Giao giỏ cần đúng hai đơn');
  const orders=d.orders.map((row:any)=>{const x=integer(row?.a,'Đơn: nhóm đầu'),y=integer(row?.b,'Đơn: nhóm thêm');return {a:x,b:y,total:integer(x+y,'Tổng đơn')};});
  if(orders[0].total===orders[1].total)throw Error('Hai đơn cần tổng khác nhau để ghép duy nhất');
  return orders.map((row:any,index:number)=>question(String(index+1),row.total,orders.map((v:any)=>v.total),`Bạn cần ${row.a} quả và thêm ${row.b} quả. Con giao đúng giỏ nhé.`,{...base,a:row.a,b:row.b,result:row.total,orders,orderIndex:index}));
 }
 if(activity==='compare'){
  const secondA=integer(d.secondA,'Giỏ phải: nhóm đầu'),secondB=integer(d.secondB,'Giỏ phải: nhóm thêm'),right=integer(secondA+secondB,'Tổng giỏ phải');
  return [question('1',result>right?'>':result<right?'<':'=',['>','<','='],`Con so giỏ ${a} thêm ${b} với giỏ ${secondA} thêm ${secondB}, rồi đặt dấu nhé.`,{...base,secondA,secondB,right})];
 }
 if(story){
  if(d.storyVersion!==undefined&&![1,2,3,4].includes(d.storyVersion))throw Error('Phiên bản kể chuyện chưa hỗ trợ');
  const formula=`${a}-${b}=${result}`;
  const choices=[formula,`${a}+${b}=${a+b}`,result===b?`${a}-${b===a?b-1:b+1}=${a-(b===a?b-1:b+1)}`:`${a}-${result}=${b}`];
  return [question('1',formula,choices,[2,3,4].includes(d.storyVersion)?`Vịt có ${a} chiếc bánh, tặng bạn ${b} chiếc. Con chọn phép trừ đúng nhé. Chạm rổ để xem lại.`:`Vịt có ${a} chiếc bánh, mang đi ${b} chiếc. Con chọn phép trừ đúng nhé. Chạm khay để xem lại.`)];
 }
 if(activity==='recipe'){
  const formula=`${a}${op1}${b}`;
  return [question('1',formula,[formula,`${a}${op1==='+'?'-':'+'}${b}`,`${a}${op1}${b===20?b-1:b+1}`],`Có ${a} chiếc bánh, ${word(op1)} ${b} chiếc. Con gắn phép tính đúng lên bàn nhé.`)];
 }
 if(double&&['A03','S03'].includes(d.profile)&&(activity!=='missing'||d.journeyVersion===3))throw Error('Bài thiếu số hai bước dùng một giỏ và một ô trống');
 if(double&&d.journeyVersion===3){
  if(op1!=='+'||op2!=='+')throw Error('Hành trình hai chuyến mới chỉ dùng hai lần thêm quả');
  // One authored round, two independently scored stops; the second keeps the first load.
  return [
   question('stop-1',first,options(first),`Có ${a} quả, ${word(op1)} ${b} quả. Sau chuyến đầu có mấy quả?`,{...base,stage:0,a,b,op1,result:first,answerSlot:'result',journeyStart:a,firstLoad:first}),
   question('stop-2',result,options(result),`Giữ ${first} quả, ${word(op2)} ${c} quả. Bây giờ có mấy quả?`,{...base,stage:1,a:first,b:c,op1:op2,result,answerSlot:'result',journeyStart:a,firstLoad:first}),
  ];
 }
 const expected=answerSlot==='result'?result:base[answerSlot];
 const itemName=({tree_apple:'quả táo',berry:'quả dâu',carrot:'củ cà rốt',life_square_cookie:'chiếc bánh'} as Record<string,string>)[d.tokenAsset||'tree_apple']||'đồ vật';
 const prompt=double&&['A03','S03'].includes(d.profile)?`Con xem cùng một giỏ thay đổi hai bước: ${op1==='+'?'thêm':'bớt'} rồi ${op2==='+'?'thêm':'bớt'}. Điền số còn thiếu trong biểu thức. Chạm giỏ để xem lại.`:double?`${['picnic','festival'].includes(activity)?'Bàn giữa':'Xe'} có ${a} ${itemName}. ${op1==='+'?`Lấy thêm ${b} từ khay trái`:`${['picnic','festival'].includes(activity)?'Tặng':'Chuyển'} ${b} ${['picnic','festival'].includes(activity)?'vào giỏ phải':'từ xe vào khay trái'}`}, rồi ${op2==='+'?`lấy thêm ${c} từ khay trái`:`${['picnic','festival'].includes(activity)?'tặng':'chuyển'} ${c} ${['picnic','festival'].includes(activity)?'vào giỏ phải':'từ xe vào khay trái'}`}. Con chuyển từng vật, rồi điền ${answerSlot==='result'?'kết quả':'số còn thiếu'} nhé.`:
 river?'Con chạm hoặc kéo táo vào rổ Rái Cá, rồi chọn số quả đã mang đi nhé.':
 activity==='stones'?`Từ đá số ${a}, con ${op1==='+'?'tiến':'lùi'} ${b} bước. Đặt đá để qua suối nhé.`:
 ['missing','balance'].includes(activity)&&op1==='+'&&answerSlot!=='result'&&!double?`Cùng một giỏ: lúc đầu có ${answerSlot==='a'?b:a} ${itemName}, sau đó có ${result}. Con xem giỏ thay đổi rồi điền số vừa thêm nhé. Chạm giỏ để xem lại.`:
 d.prop==='cart'&&op1==='+'?`Khay một có ${a} ${itemName}. Con kéo thêm ${b} vào xe; quả sẽ nằm ở khay hai. Con đếm cả hai khay rồi điền tổng nhé.`:
 activity==='balance'||answerSlot!=='result'?`Giỏ có ${a} quả và cần đủ ${result}. Con tìm phần còn thiếu nhé.`:
 `Giỏ có ${a} quả, ${word(op1)} ${b} quả. Con giúp đếm và điền số nhé.`;
 return [question('1',expected,options(expected),prompt)];
}
/** Rejection sampling preserves the lesson's authored difficulty; bounded fallback is safe. */
export function randomArithmeticAdventure(raw:Record<string,any>,int:(min:number,max:number)=>number){
 const original=JSON.parse(JSON.stringify(raw));const min=Number(raw.resultMin??0),max=Number(raw.resultMax??20);
 for(let attempt=0;attempt<80;attempt++){
  const d={...original,a:int(1,Math.min(14,max)),b:int(1,5),c:int(1,5)};
  if(d.activity==='delivery')d.orders=[{a:int(1,4),b:int(1,5)},{a:int(1,4),b:int(1,5)}];
  if(d.activity==='compare'){d.secondA=int(1,5);d.secondB=int(1,5);}
  try{const questions=compileArithmeticAdventure('practice',d);if(Number(questions.at(-1)?.data.result)>=min&&Number(questions.at(-1)?.data.result)<=max&&questions.every(q=>Number(q.data.result)>=0&&Number(q.data.result)<=max))return d;}catch{/* Try another finite valid expression. */}
 }
 return original;
}
