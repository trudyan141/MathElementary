/** Explicit, Admin-authored subtraction activities. No campaign instances live here. */
export const RIVER_PROFILES = [
 ['R01','Lá trôi theo dòng nước','task_variant','river_leaf_removal'],
 ['R02','Bè gỗ rời bến','task_variant','river_log_batches'],
 ['R03','Thu hoạch vừa đủ','task_variant','river_target_remaining'],
 ['R04','Hai bến còn bao nhiêu?','task_variant','river_compare_remaining'],
 ['R05','Cổng chọn dấu','task_variant','river_operator_action'],
 ['R06','Bến vắng và số không','task_variant','river_zero'],
 ['R07','Chọn cầu về nhà','task_variant','river_route_remainder'],
 ['R08','Ô quả dần vơi','task_variant','river_ten_frame'],
 ['R09','Đèn hoa sen về bến','task_variant','river_lotus_lanterns'],
] as const;
/** Decorative green canopy is separate from these counted, detachable components. */
export const RIVER_TREE_TOKENS=[
 {assetId:'leaf_particle',label:'Lá vàng',unit:'chiếc lá vàng',short:'lá'},
 {assetId:'tree_apple',label:'Quả táo',unit:'quả táo',short:'quả táo'},
 {assetId:'pear',label:'Quả lê',unit:'quả lê',short:'quả lê'},
 {assetId:'berry',label:'Quả dâu',unit:'quả dâu',short:'quả dâu'},
] as const;
export function riverTreeToken(assetId?:string){return RIVER_TREE_TOKENS.find(t=>t.assetId===assetId)??RIVER_TREE_TOKENS[0];}
export type RiverData=Record<string,any>;
export function riverDefault(profile:string):RiverData{
 const p=RIVER_PROFILES.find(p=>p[0]===profile);if(!p)throw Error('Mẫu Sông chưa hỗ trợ');
 return {schemaVersion:1,riverVersion:1,profile,mode:p[3],a:profile==='R09'?14:profile==='R08'?10:profile==='R02'?8:7,b:profile==='R08'?6:profile==='R02'?4:profile==='R06'?7:3,secondA:6,secondB:2,operatorTarget:'-',zeroCase:'all',groups:[2,2,2,2],...(profile==='R02'?{raftVersion:2}:{}),...(profile==='R01'?{leafVersion:3,treeTokenAssetId:'leaf_particle'}:{}),...(profile==='R03'?{harvestVersion:3}:{}),...(['R04','R05','R06'].includes(profile)?{observationVersion:2}:{}),...(profile==='R04'?{treeTokenAssetId:'leaf_particle'}:{}),maxQuantity:profile==='R09'?20:10};
}
const integer=(v:any,min:number,max:number,label:string)=>{if(!Number.isInteger(v)||v<min||v>max)throw Error(`${label}: cần số nguyên ${min}–${max}`);return v as number;};
export function groupTotals(groups:number[]){let totals=new Set([0]);for(const n of groups)totals=new Set([...totals,...[...totals].map(x=>x+n)]);return [...totals].sort((a,b)=>a-b);}
export function compileRiver(id:string,raw:RiverData){
 const d=JSON.parse(JSON.stringify(raw));const p=RIVER_PROFILES.find(p=>p[0]===d.profile&&p[3]===d.mode);
 if(!p||d.riverVersion!==1)throw Error('Mẫu / phiên bản Sông không hợp lệ');
 if(d.observationVersion!==undefined&&![1,2].includes(d.observationVersion))throw Error('Phiên bản quan sát chưa hỗ trợ');if(d.treeTokenAssetId!==undefined&&!RIVER_TREE_TOKENS.some(t=>t.assetId===d.treeTokenAssetId))throw Error('Vật đếm chưa hỗ trợ');
 const max=['R08','R09'].includes(d.profile)?integer(d.maxQuantity??10,10,20,'Miền số'):10;if(['R08','R09'].includes(d.profile)&&![10,20].includes(max))throw Error('Miền số cần 10 hoặc 20');const a=integer(d.a,1,max,'Lượng ban đầu'),b=integer(d.b,0,a,'Lượng bớt');
 const result=a-b;let expected:string|number=result,prompt='';
 switch(d.profile){
 case 'R01':{
  if(d.leafVersion!==undefined&&![1,2,3].includes(d.leafVersion))throw Error('Phiên bản cây chưa hỗ trợ');
  if(d.treeTokenAssetId!==undefined&&!RIVER_TREE_TOKENS.some(t=>t.assetId===d.treeTokenAssetId))throw Error('Vật trên cây chưa hỗ trợ');
  if(![2,3].includes(d.leafVersion)&&d.treeTokenAssetId!==undefined&&d.treeTokenAssetId!=='leaf_particle')throw Error('Trái cây cần kiểu cây trên đảo');
  const token=riverTreeToken(d.treeTokenAssetId);
  prompt=[2,3].includes(d.leafVersion)?`Cây có ${a} ${token.unit}. Con chạm ${b} ${token.short} cho rơi xuống sông, rồi chọn số còn lại điền vào ô trống nhé.`:`Có ${a} chiếc lá. Con chạm ${b} lá cho trôi đi, rồi chạm nút hoàn thành nhé.`;break;
 }
 case 'R02':{
  if(d.raftVersion!==undefined&&![1,2].includes(d.raftVersion))throw Error('Phiên bản bè chưa hỗ trợ');
  if(d.raftVersion===2){prompt=`Có ${a} khúc gỗ trên bờ. Con ghép ${b} khúc thành bè, rồi chạm nút hoàn thành để thả bè nhé.`;break;}
  if(!Array.isArray(d.groups)||d.groups.length<2||d.groups.length>5)throw Error('Cần 2–5 bè gỗ');
  d.groups.forEach((n:any)=>integer(n,1,3,'Số khúc trên bè'));if(d.groups.reduce((x:number,y:number)=>x+y,0)!==a)throw Error('Tổng số gỗ phải bằng lượng ban đầu');
  if(!groupTotals(d.groups).includes(b))throw Error('Không có cách lấy các bè đủ lượng bớt');
  prompt=`Có ${a} khúc gỗ. Con chạm các bè để thả ${b} khúc đi, rồi chạm nút hoàn thành nhé.`;break;
 }
 case 'R03':if(d.harvestVersion!==undefined&&![1,2,3].includes(d.harvestVersion))throw Error('Phiên bản thu hoạch chưa hỗ trợ');expected=b;prompt=[2,3].includes(d.harvestVersion)?`Cây có ${a} quả táo. Con hái táo để còn ${result} quả, rồi chọn số điền vào ô trống nhé.`:`Có ${a} quả táo. Con hái bớt để trên cây còn ${result} quả, rồi chạm nút hoàn thành nhé.`;break;
 case 'R04':{
  const secondA=integer(d.secondA,1,10,'Bến phải ban đầu'),secondB=integer(d.secondB,0,secondA,'Bến phải bớt');d.right=secondA-secondB;
  expected=result>d.right?'>':result<d.right?'<':'=';
  prompt=`Bến trái ${a} bớt ${b}, bến phải ${secondA} bớt ${secondB}. Con chọn dấu so sánh số còn lại nhé.`;break;
 }
 case 'R05':{
  if(!['+','-'].includes(d.operatorTarget)||b===0)throw Error('Dấu phải là cộng/trừ và lượng thay đổi lớn hơn 0');
  d.result=d.operatorTarget==='+'?a+b:result;if(d.result>10)throw Error('Kết quả vượt 10');expected=d.operatorTarget;
  prompt=`Có ${a} quả, ${d.operatorTarget==='-'?'rơi xuống':'thêm vào'} ${b} quả. Con chọn dấu đúng nhé.`;break;
 }
 case 'R06':if(!['all','none'].includes(d.zeroCase)||b!==(d.zeroCase==='all'?a:0))throw Error('Số không: bớt hết hoặc không bớt');prompt=d.zeroCase==='all'?`Có ${a} chiếc lá, tất cả trôi đi. Còn mấy lá?`:`Có ${a} chiếc lá, không lá nào trôi đi. Còn mấy lá?`;break;
 case 'R07':prompt=`Có ${a} khúc gỗ, ${b} khúc trôi đi. Con chọn cầu có số bằng số gỗ còn lại nhé.`;break;
 case 'R09':if(a>10&&a%10<b%10)throw Error('Lớp 1: phép trừ trong 20 không nhớ');prompt=`Có ${a} đèn sen. ${b} đèn trôi về bến. Còn mấy đèn ở vịnh?`;break;
 case 'R08':if(a>10&&a%10<b%10)throw Error('Lớp 1: phép trừ trong 20 không nhớ');prompt=`Có ${a} quả. Con chạm lấy bớt ${b} quả, rồi chọn số còn lại nhé.`;break;
 }
 if(d.profile!=='R05')d.result=result;
 const choiceTarget=d.profile==='R03'?b:result;
 const harvestChoices=[choiceTarget,Math.max(0,choiceTarget-1),Math.min(10,choiceTarget+1),0,1,2,3].filter((v,i,all)=>all.indexOf(v)===i).slice(0,3);
 const lotusChoices=[result,Math.max(0,result-1),Math.min(max,result+1),0,1,2].filter((n,i,all)=>all.indexOf(n)===i).slice(0,3);
 const shift=(a+b)%3;
 const options=d.profile==='R09'?[...lotusChoices.slice(shift),...lotusChoices.slice(0,shift)]:(d.profile==='R03'&&d.harvestVersion===3||d.profile==='R01'&&d.leafVersion===3)?harvestChoices:d.profile==='R04'?['>','<','=']:d.profile==='R05'?['+','-']:[result-1,result,result+1].filter(n=>n>=0&&n<=max);
 // Direct manipulation confirms its actual amount, including incorrect attempts.
 const answers=['R01','R02','R03'].includes(d.profile)&&!(d.profile==='R03'&&d.harvestVersion===3||d.profile==='R01'&&d.leafVersion===3)?Array.from({length:a+1},(_,i)=>i):options;
 return [{id:id+':river:1',expected,options:answers,prompt,data:d}];
}
/** Same finite domain for deterministic replay and legacy PRNG. */
export function riverDomain(d:RiverData):number[][]{
 const rows:number[][]=[],max=['R08','R09'].includes(d.profile)?(d.maxQuantity??10):10;
 for(let a=1;a<=max;a++)for(let b=0;b<=a;b++){
  if(d.profile==='R02'&&d.raftVersion!==2&&a!==d.groups.reduce((x:number,y:number)=>x+y,0))continue;
  if(d.profile==='R04'){
   for(let c=1;c<=10;c++)for(let e=0;e<=c;e++){try{compileRiver('domain',{...d,a,b,secondA:c,secondB:e});rows.push([a,b,c,e]);}catch{}}
  }else try{compileRiver('domain',{...d,a,b});rows.push([a,b]);}catch{}
 }
 return rows;
}
export function randomRiver(d:RiverData,int:(a:number,b:number)=>number){const rows=riverDomain(d);if(!rows.length)return d;const [a,b,secondA,secondB]=rows[int(0,rows.length-1)];return {...d,a,b,...(d.profile==='R04'?{secondA,secondB}:{})};}
