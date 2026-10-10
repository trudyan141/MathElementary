/** Public opt-in task contracts; content instances are immutable Admin revisions. */
export const MOUNTAIN_ACTIVITY_PROFILES=[
 ['mountain-align-choice','Cách đặt thước nào đúng?','measure_length','align_choice'],
 ['mountain-align-read','Kéo ván về vạch 0','measure_length','align_read'],
 ['mountain-ribbon-cut','Cắt ruy-băng cùng Alpaca','measure_length','ribbon_cut'],
 ['mountain-unit-count','Một ván dài mấy thanh đo?','measure_length','unit_count'],
 ['mountain-unit-path','Lát đường cho Alpaca','measure_length','unit_path'],
 ['mountain-rope-longest','Dây nào dài nhất?','measure_length','longest'],
 ['mountain-basket-winch','Tời giỏ dâu','measure_length','basket_winch'],
 ['mountain-plank-sort','Xếp thanh từ ngắn tới dài','measure_length','sort_lengths'],
 ['mountain-label-match','Gắn nhãn cho xưởng đo','measure_length','match_labels'],
 ['mountain-two-span-bridge','Ghép cầu hai nhịp','measure_length','two_span_bridge'],
 ['mountain-bridge-fit','Ván nào vừa chiếc cầu?','measure_length','bridge_fit'],
 ['mountain-estimate-measure','Đoán trước, đo lại','measure_length','estimate_measure'],
] as const;
type Data=Record<string,any>;
export function mountainActivityDefault(profile:string):Data {
 const item=MOUNTAIN_ACTIVITY_PROFILES.find(p=>p[0]===profile);if(!item)throw Error('Mẫu Núi chưa hỗ trợ');
 const base={schemaVersion:1,mountainVersion:1,profile,mode:item[3],rulerMax:10,practiceMin:3,practiceMax:8};
 switch(item[3]){
  case 'align_choice':return {...base,length:5,offset:2,correctSide:'top'};
  case 'align_read':return {...base,length:6,offset:2};
  case 'ribbon_cut':return {...base,target:6,total:10};
  case 'unit_count':case 'unit_path':return {...base,count:4,practiceMax:6};
  case 'basket_winch':return {...base,target:6,start:3};
  case 'longest':case 'sort_lengths':return {...base,lengths:[3,5,7]};
  case 'match_labels':return {...base,lengths:[3,5,7],labelOrder:[7,3,5]};
  case 'two_span_bridge':return {...base,span:5,lengths:[2,3,4],practiceMin:2,practiceMax:6};
  case 'bridge_fit':return {...base,span:6,lengths:[4,6,8],practiceMin:2};
  default:return {...base,length:6};
 }
}
const integer=(v:any,min:number,max:number,label:string)=>{if(!Number.isInteger(v)||v<min||v>max)throw Error(`${label}: cần số nguyên ${min}–${max}`);return v as number;};
export function bridgePair(d:Data){
 const result:string[]=[];for(let i=0;i<d.lengths.length;i++)for(let j=i+1;j<d.lengths.length;j++)if(d.lengths[i]+d.lengths[j]===d.span)result.push([d.lengths[i],d.lengths[j]].sort((a,b)=>a-b).join('+'));
 return result;
}
export function mountainActivityTask(d:Data){
 switch(d.mode){
  case 'align_choice':return {expected:d.correctSide,prompt:'Con chọn cách đặt thước đúng nhé!',options:['top','bottom']};
  case 'align_read':return {expected:d.length,prompt:'Con căn ván vào vạch không rồi đọc độ dài nhé!',options:near(d.length,d.rulerMax)};
  case 'ribbon_cut':return {expected:d.target,prompt:`Con cắt đoạn dài ${d.target} xăng-ti-mét nhé!`,options:Array.from({length:11},(_,i)=>i)};
  case 'unit_count':return {expected:d.count,prompt:'Ván dài mấy thanh đo?',options:near(d.count,6)};
  case 'unit_path':return {expected:d.count,prompt:'Con lát kín lối rồi đếm số viên nhé!',options:near(d.count,6)};
  case 'longest':return {expected:Math.max(...d.lengths),prompt:'Con chọn dây dài nhất nhé!',options:d.lengths};
  case 'basket_winch':return {expected:d.target,prompt:`Con thả dây dài ${d.target} xăng-ti-mét nhé!`,options:Array.from({length:11},(_,i)=>i)};
  case 'sort_lengths':return {expected:[...d.lengths].sort((a,b)=>a-b).join(','),prompt:'Con xếp thanh từ ngắn tới dài nhé!',options:[[...d.lengths].sort((a,b)=>a-b).join(',')]};
  case 'match_labels':return {expected:d.lengths.join(','),prompt:'Con gắn đúng nhãn cho ba thanh nhé!',options:[d.lengths.join(',')]};
  case 'two_span_bridge':return {expected:bridgePair(d)[0],prompt:'Con kéo hai ván vào cầu, rồi bấm nối nhé!',options:d.lengths.flatMap((a:number,i:number)=>d.lengths.slice(i+1).map((b:number)=>[a,b].sort((a,b)=>a-b).join('+')))};
  case 'bridge_fit':return {expected:d.span,prompt:'Con kéo ván vào cầu cho vừa khít nhé!',options:d.lengths};
  default:return {expected:d.length,prompt:'Con đoán trước, rồi đo kiểm tra nhé!',options:near(d.length,d.rulerMax)};
 }
}
export const near=(n:number,max:number)=>[n-1,n,n+1].filter(v=>v>=1&&v<=max);
export function compileMountainActivity(id:string,d:Data){
 const p=MOUNTAIN_ACTIVITY_PROFILES.find(p=>p[0]===d.profile);if(!p||d.mode!==p[3]||d.schemaVersion!==1||d.mountainVersion!==1)throw Error('Mẫu Núi không khớp mode/version');
 integer(d.rulerMax,10,10,'Thước chuẩn');integer(d.practiceMin,2,8,'Miền nhỏ nhất');integer(d.practiceMax,d.practiceMin,8,'Miền lớn nhất');
 if(['align_choice','align_read','estimate_measure'].includes(d.mode))integer(d.length,d.practiceMin,d.practiceMax,'Độ dài');
 if(['align_choice','align_read'].includes(d.mode)){integer(d.offset,1,2,'Lệch mốc');if(d.offset+d.length>d.rulerMax)throw Error('Vật vượt thước');}
 if(d.mode==='align_choice'&&!['top','bottom'].includes(d.correctSide))throw Error('Chọn thứ tự hai cách đo');
 if(['ribbon_cut','basket_winch'].includes(d.mode))integer(d.target,d.practiceMin,d.practiceMax,'Mục tiêu');
 if(d.mode==='ribbon_cut'){integer(d.total,10,10,'Dải ruy-băng');if(d.target>=d.total)throw Error('Phải có phần dư');}
 if(d.mode==='basket_winch'){integer(d.start,1,10,'Dây ban đầu');if(Math.abs(d.target-d.start)>3)throw Error('Giỏ bắt đầu cách đích tối đa ba nấc');}
 if(['unit_count','unit_path'].includes(d.mode)){integer(d.practiceMin,3,6,'Miền viên lát');integer(d.practiceMax,d.practiceMin,6,'Miền viên lát');integer(d.count,d.practiceMin,d.practiceMax,'Số đơn vị');}
 if(['longest','sort_lengths','match_labels','two_span_bridge','bridge_fit'].includes(d.mode)){
  if(!Array.isArray(d.lengths)||d.lengths.length!==3||new Set(d.lengths).size!==3)throw Error('Cần đúng ba độ dài khác nhau');
  d.lengths.forEach((n:any)=>integer(n,d.practiceMin,d.practiceMax,'Độ dài vật'));
 }
 if(d.mode==='match_labels'&&(!Array.isArray(d.labelOrder)||[...d.labelOrder].sort().join()!==[...d.lengths].sort().join()))throw Error('Nhãn phải một-một với độ dài');
 if(['two_span_bridge','bridge_fit'].includes(d.mode))integer(d.span,4,10,'Khoảng cầu');
 if(d.mode==='two_span_bridge'&&bridgePair(d).length!==1)throw Error('Cần đúng một cặp hai ván vừa cầu');
 if(d.mode==='bridge_fit'&&!d.lengths.includes(d.span))throw Error('Phải có đúng một ván vừa cầu');
 const task=mountainActivityTask(d);return {data:d,screenId:'03I',questions:[{id:id+':p3:1',...task,data:d}]};
}
/** Complete semantic variants: presentation order is excluded from task identity. */
export function mountainActivityVariants(d:Data):Data[]{
 const out:Data[]=[];const push=(p:Data)=>{const next={...d,...p};try{compileMountainActivity('variant',next);out.push(p);}catch{/* finite invalid combinations are excluded */}};
 if(['longest','sort_lengths','match_labels','two_span_bridge','bridge_fit'].includes(d.mode)){
  for(let a=d.practiceMin;a<=d.practiceMax;a++)for(let b=a+1;b<=d.practiceMax;b++)for(let c=b+1;c<=d.practiceMax;c++){
   const lengths=[a,b,c];
   if(d.mode==='two_span_bridge')for(const span of [a+b,a+c,b+c])push({lengths,span});
   else if(d.mode==='bridge_fit')for(const span of lengths)push({lengths,span});
   else push({lengths,...(d.mode==='match_labels'?{labelOrder:[c,a,b]}:{})});
  }
 }else for(let n=d.practiceMin;n<=d.practiceMax;n++){
  if(['align_choice','align_read'].includes(d.mode))for(const offset of [1,2])push({length:n,offset});
  else if(d.mode==='basket_winch')for(let start=Math.max(1,n-3);start<=Math.min(10,n+3);start++)push({target:n,start});
  else push({[d.mode==='ribbon_cut'?'target':d.mode.startsWith('unit_')?'count':'length']:n});
 }
 return out;
}
export function mountainActivityIdentity(d:Data){
 const clean:Data={mode:d.mode};for(const k of ['length','offset','target','total','start','span','count'])if(d[k]!==undefined)clean[k]=d[k];
 if(d.lengths)clean.lengths=[...d.lengths].sort((a,b)=>a-b);return clean;
}
