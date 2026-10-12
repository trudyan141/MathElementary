import {CASTLE_PROFILES,castleDefault,compileCastle,castleVariants} from './time-castle-games';
import {CITY_PROFILES,cityDefault,compileCity,cityVariants} from './shape-city-games';
import {MOUNTAIN_PROFILES,mountainDefault,compileMountain,randomMountain} from './mountain-games';
import {RIVER_PROFILES,riverDefault,compileRiver,randomRiver} from './river-games';
import {ISLAND_BOSSES,CLOCK_ACTIVITY_ASSETS} from './island-cast';
import {compileArithmeticAdventure,randomArithmeticAdventure} from './arithmetic-adventure';
/** Opt-in Phase 3 contracts. No legacy payload is reinterpreted. */
export type Phase3Mechanic='place_value'|'measure_length'|'clock_hour'|'calendar_day'|'spatial_blocks'|'bus_trip'|'task_variant'|'review_manifest';
export const PHASE3_SCREENS:Record<string,string>={place_value:'03H',measure_length:'03I',clock_hour:'03J',calendar_day:'03K',spatial_blocks:'03L',bus_trip:'03M',task_variant:'03EPlus',review_manifest:'03GPlus'};
export const PHASE3_PROFILES=[
 ['H1','Dựng số chục–đơn vị','place_value','build'],['H2','Bó / tách chục','place_value','bundle'],['H3','Bảng số còn thiếu','place_value','grid'],
 ['I1','Căn vạch 0 và đo cm','measure_length','ruler'],['I2','So sánh / xếp độ dài','measure_length','compare'],['I3','Ước lượng rồi đo','measure_length','estimate'],
 ['J1','Đọc giờ đúng','clock_hour','read'],['J2','Đặt kim giờ','clock_hour','set'],['J3','Ghép hoạt động với giờ','clock_hour','activity'],
 ['K1','Dải thứ trong tuần','calendar_day','week'],['K2','Tìm ngày trên lịch','calendar_day','lookup'],['K3','Hôm qua và ngày mai','calendar_day','relative'],
 ['L1','Nhận dạng hình khối','spatial_blocks','solid'],['L2','Đặt vật theo vị trí','spatial_blocks','position'],['L3','Xây mô hình khối','spatial_blocks','build'],
 ['M1','Xe buýt đón khách','bus_trip','boarding'],['M2','Xe buýt trả khách','bus_trip','exit'],['M3','Xe buýt nhiều trạm','bus_trip','route'],['M4','Thuyền cập cảng','bus_trip','route'],
 ['A02','Nhảy tiến trên tia số','task_variant','jump_add'],['A03','Phép cộng thiếu số','task_variant','missing_add'],['A04','Chọn phép tính đúng','task_variant','expression_add'],['A05','So sánh hai phép tính','task_variant','compare_expression'],['A06','Biểu thức hai phép tính','task_variant','two_add'],
 ['S02','Nhảy lùi trên tia số','task_variant','jump_sub'],['S03','Phép trừ thiếu số','task_variant','missing_sub'],['S04','Chọn phép trừ theo tranh','task_variant','expression_sub'],['S05','Trừ qua hai bước','task_variant','two_sub'],['S06','Chọn dấu cộng hoặc trừ','task_variant','operator'],
 ['G01','Nghe tên và chọn hình','task_variant','shape_name'],['G02','Phân loại hình vào khay','task_variant','shape_sort'],['G07','Ghép tranh rồi đếm hình','task_variant','shape_build'],
 ...RIVER_PROFILES,
 ...CITY_PROFILES,
 ...MOUNTAIN_PROFILES,
 ...CASTLE_PROFILES,
 ['B10','Boss đúng 10 câu','review_manifest','review'],
] as const;
export type Phase3Question={id:string;expected:string|number;options:(string|number)[];prompt:string;data:Record<string,any>};
const num=(v:unknown,min:number,max:number,label:string)=>{if(typeof v!=='number'||!Number.isInteger(v)||v<min||v>max)throw Error(`${label}: cần số nguyên ${min}–${max}`);return v;};
const list=(v:unknown,min:number,max:number,label:string)=>{if(!Array.isArray(v)||v.length<min||v.length>max)throw Error(`${label}: cần ${min}–${max} phần tử`);return v;};
const choices=(n:number,max=99)=>[n-1,n,n+1].filter(x=>x>=0&&x<=max);
export const SOLID_ASSETS:Record<string,string>={cube:'phase3_cube',cuboid:'phase3_cuboid',cylinder:'phase3_cylinder',cone:'phase3_cone'};
export const SOLID_IDS=Object.keys(SOLID_ASSETS);
export const SHAPE_NAMES:Record<string,string>={circle:'hình tròn',square:'hình vuông',triangle:'hình tam giác',rectangle:'hình chữ nhật',cube:'khối lập phương',cuboid:'khối hộp chữ nhật',cylinder:'khối trụ',cone:'khối nón'};
export const WEEK_NAMES=['thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy','chủ nhật'];
export function phase3Default(profile:string):Record<string,any>{
 if(CASTLE_PROFILES.some(p=>p[0]===profile))return castleDefault(profile);
 if(MOUNTAIN_PROFILES.some(p=>p[0]===profile))return mountainDefault(profile);
 if(CITY_PROFILES.some(p=>p[0]===profile))return cityDefault(profile);
 if(RIVER_PROFILES.some(p=>p[0]===profile))return riverDefault(profile);
 const p=PHASE3_PROFILES.find(x=>x[0]===profile);if(!p)throw Error('Hồ sơ game chưa hỗ trợ');const mode=p[3],base={schemaVersion:1,profile,mode};
 if(p[2]==='place_value')return {...base,target:23,direction:'bundle',start:20,columns:5,rows:2,missing:3};
 if(p[2]==='measure_length')return {...base,length:mode==='compare'?5:6,lengths:[3,7,5],task:'longest',rulerMax:10,objectAsset:'math_rope_segment'};
 if(p[2]==='clock_hour')return {...base,hour:mode==='activity'?3:7,activityAsset:mode==='activity'?'phase3_food_cake':'phase3_food_breakfast',activityVi:mode==='activity'?'ăn bánh':'ăn sáng'};
 if(p[2]==='calendar_day')return {...base,weekday:2,day:15,daysInMonth:30,firstWeekday:0,direction:'tomorrow',task:mode==='lookup'?'dateAtWeekday':'missing',weekIndex:2,relativeKind:'weekday'};
 if(p[2]==='spatial_blocks')return {...base,solid:'cube',relation:'left',task:'recognize',cells:[0,1,3],objectAsset:'tree_apple'};
 if(profile==='M4')return {...base,transport:'boat',initial:7,stops:[{off:2,on:1}],maxPassengers:10};
 if(p[2]==='bus_trip')return {...base,initial:mode==='boarding'?2:7,stops:mode==='boarding'?[{off:0,on:3}]:mode==='exit'?[{off:2,on:0}]:[{off:2,on:1},{off:1,on:3}],maxPassengers:20};
 if(p[2]==='review_manifest')return {...base,bossActorAssetId:ISLAND_BOSSES[0].assetId,questions:[{mode:'jump_add',a:1,b:1},{mode:'jump_add',a:2,b:1},{mode:'missing_add',a:2,b:2,missing:'result'},{mode:'missing_add',a:3,b:2,missing:'operand'},{mode:'missing_sub',a:6,b:2,missing:'result'},{mode:'expression_add',a:3,b:3},{mode:'expression_sub',a:8,b:3},{mode:'operator',a:4,b:3},{mode:'compare_expression',a:4,b:3,c:2},{mode:'compare_expression',a:6,b:4,c:3}]};
 if(/^A0[2-6]$|^S0[2-5]$/.test(profile)){
  const double=profile==='A06'||profile==='S05',sub=profile.startsWith('S');
  return {...base,...(profile==='A06'?{journeyVersion:3}:{}),adventureVersion:2,mode:double?'two_ops':mode,activity:double?'cart':mode.startsWith('jump')?'stones':mode.startsWith('expression')?'recipe':mode==='compare_expression'?'compare':'missing',a:sub?9:profile==='A02'||profile==='A04'||profile==='A05'||profile==='A06'?2:3,b:['A02','A04','A05','A06'].includes(profile)?3:2,c:profile==='A06'?4:double?3:1,op1:sub?'-':'+',op2:sub?'-':'+',answerSlot:double?'result':mode.startsWith('missing')?'b':'result',tokenAsset:profile==='A04'?'life_square_cookie':'tree_apple',secondA:profile==='A05'?4:2,secondB:2,resultMin:0,resultMax:sub?20:10};
 }
 return {...base,a:mode.includes('sub')?8:3,b:2,c:1,missing:'operand',...(mode==='operator'?{operatorTarget:'+'}:{}),targetShape:'triangle',shapes:['circle','square','triangle'],assembly:['square','triangle','circle']};
}
export function compilePhase3(id:string,mechanic:string,raw:Record<string,any>){
 const d=JSON.parse(JSON.stringify(raw)) as Record<string,any>;if(d.schemaVersion!==1)throw Error('Phase 3 cần schemaVersion 1');
 if(mechanic==='measure_length'&&(d.mountainVersion!==undefined||MOUNTAIN_PROFILES.some(p=>p[0]===d.profile)))return compileMountain(id,d);
 if(d.castleVersion!==undefined||CASTLE_PROFILES.some(p=>p[0]===d.profile))return compileCastle(id,mechanic,d);
 const profile=PHASE3_PROFILES.find(p=>p[0]===d.profile&&p[2]===mechanic);if(!profile||d.mode!==profile[3]&&!(d.adventureVersion===2&&['A03','S03','A06','S05'].includes(d.profile)&&d.mode==='two_ops'))throw Error('Profile / chế độ không khớp mechanic');
 if(mechanic==='task_variant'&&d.cityVersion===1)return compileCity(id,d);
 if(mechanic==='task_variant'&&d.riverVersion===1)return {data:d,questions:compileRiver(id,d),screenId:PHASE3_SCREENS[mechanic]};
 if(mechanic==='task_variant'&&d.adventureVersion===2)return {data:d,questions:compileArithmeticAdventure(id,d),screenId:PHASE3_SCREENS[mechanic]};
 if(mechanic==='review_manifest'&&d.bossSelection!==undefined&&!['manual','published_region'].includes(d.bossSelection))throw Error('Nguồn trò chơi boss không hợp lệ');
 if(mechanic==='review_manifest'&&d.bossSourceProfiles!==undefined&&(!Array.isArray(d.bossSourceProfiles)||d.bossSourceProfiles.length<10||new Set(d.bossSourceProfiles).size!==d.bossSourceProfiles.length||d.bossSourceProfiles.some((profile:unknown)=>!PHASE3_PROFILES.some(p=>p[0]===profile&&p[2]!=='review_manifest'))))throw Error('Bộ dạng bài boss cần ít nhất 10 mẫu khác nhau được hỗ trợ');
 const qs:Phase3Question[]=[];const q=(expected:string|number,options:(string|number)[],prompt:string,data=d,suffix=String(qs.length+1))=>{if(!options.includes(expected)||new Set(options).size!==options.length)throw Error('Lựa chọn đáp án không hợp lệ');qs.push({id:id+':p3:'+suffix,expected,options,prompt,data});};
 if(mechanic==='place_value'){
  if(d.mode==='build'){const n=num(d.target,0,99,'Số mục tiêu');q(n,Array.from({length:100},(_,i)=>i),`Con kéo bó chục và que đơn vị để tạo số ${n} nhé.`);}
  else if(d.mode==='bundle'){if(d.distractorCount!==undefined)num(d.distractorCount,0,4,'Que gây nhiễu');if(d.layoutSeed!==undefined)num(d.layoutSeed,0,0xffffffff,'Seed bố cục');if(!['bundle','split'].includes(d.direction))throw Error('Chọn bó hoặc tách');q(10,[10],d.direction==='split'?'Con tách một bó thành mười que nhé.':'Con gom đúng mười que thành một bó nhé.');}
  else {const start=num(d.start,0,90,'Số đầu'),cols=num(d.columns,3,5,'Cột'),rows=num(d.rows,1,3,'Hàng'),missing=num(d.missing,0,cols*rows-1,'Ô trống');if(start+cols*rows>100)throw Error('Bảng số vượt 99');q(start+missing,choices(start+missing),'Con tìm số còn thiếu trong bảng nhé.');}
 }else if(mechanic==='measure_length'){
  num(d.rulerMax,5,20,'Thước');const n=num(d.length,1,d.rulerMax,'Độ dài');if(d.objectAsset!=='math_rope_segment')throw Error('Đạo cụ đo không hỗ trợ');
  const lengths=list(d.lengths,2,4,'Danh sách độ dài').map(v=>num(v,1,d.rulerMax,'Độ dài'));if(new Set(lengths).size!==lengths.length)throw Error('Các độ dài cần khác nhau');
  if(d.mode==='compare'){if(!['longest','shortest','sort','match','application'].includes(d.task))throw Error('Bài đo không hỗ trợ');if(['match','application'].includes(d.task)&&!lengths.includes(n))throw Error('Độ dài mục tiêu phải có trong danh sách vật');if(d.task==='sort') [...lengths].sort((a,b)=>a-b).forEach((n,i)=>q(n,lengths,`Con chọn vật ngắn thứ ${i+1} nhé.`,{...d,lengths,slot:i}));else q(d.task==='shortest'?Math.min(...lengths):d.task==='match'||d.task==='application'?n:Math.max(...lengths),d.task==='match'||d.task==='application'?[...new Set([...lengths,n])]:lengths,d.task==='match'||d.task==='application'?`Con chọn vật dài ${n} xăng ti mét nhé.`:`Con chọn vật ${d.task==='shortest'?'ngắn':'dài'} nhất nhé.`,{...d,lengths:d.task==='match'||d.task==='application'?[...new Set([...lengths,n])]:lengths});}
  else q(n,choices(n,d.rulerMax),d.mode==='estimate'?'Con ước lượng vật dài mấy xăng ti mét, rồi đo kiểm tra nhé.':'Con đặt đầu vật vào vạch không rồi đọc độ dài nhé.');
 }else if(mechanic==='clock_hour'){
  const h=num(d.hour,1,12,'Giờ');d.activityAsset??='life_round_plate';d.activityVi??='ăn sáng';if(!CLOCK_ACTIVITY_ASSETS.some(key=>key===d.activityAsset))throw Error('Hình hoạt động không hỗ trợ');
  q(h,d.mode==='set'?Array.from({length:12},(_,i)=>i+1):[h%12+1,h,(h+10)%12+1],d.mode==='set'?`Con đặt kim giờ đúng ${h} giờ nhé.`:d.mode==='activity'?`${String(d.activityVi).slice(0,80)} lúc ${h} giờ. Con chọn đồng hồ phù hợp nhé.`:'Con xem đồng hồ chỉ mấy giờ nhé.');
 }else if(mechanic==='calendar_day'){
  const wd=num(d.weekday,0,6,'Thứ'),days=num(d.daysInMonth,28,31,'Số ngày'),day=num(d.day,1,days,'Ngày'),first=num(d.firstWeekday,0,6,'Thứ ngày 1');
  if(d.mode==='week'){if(!['missing','sort','gap'].includes(d.task))throw Error('Bài tuần không hỗ trợ');if(d.task==='sort')Array.from({length:7},(_,i)=>i).forEach((v,i)=>q(v,[0,1,2,3,4,5,6],`Con điền thứ vào vị trí ${i+1} trong tuần bắt đầu từ thứ hai nhé.`,{...d,slot:i}));else q(wd,[0,1,2,3,4,5,6],d.task==='gap'?`Sau ${WEEK_NAMES[(wd+6)%7]} là thứ mấy?`:'Con tìm thứ còn thiếu trong dải tuần nhé.');}
  else if(d.mode==='lookup'){const task=d.task??'date';if(!['date','weekday','dateAtWeekday'].includes(task))throw Error('Bài lịch không hỗ trợ');if(task==='weekday')q((first+day-1)%7,[0,1,2,3,4,5,6],`Ngày ${day} là thứ mấy?`);else if(task==='dateAtWeekday'){const week=num(d.weekIndex,0,4,'Tuần (từ 0)'),answer=week*7+wd-first+1;if(answer<1||answer>days)throw Error('Ngày theo thứ/tuần nằm ngoài tháng');q(answer,Array.from({length:days},(_,i)=>i+1),`Con tìm ${WEEK_NAMES[wd]} của tuần thứ ${week+1}, đó là ngày mấy?`);}else q(day,Array.from({length:days},(_,i)=>i+1),`Con tìm ngày ${day} trong lịch nhé.`);}
  else {if(!['yesterday','tomorrow'].includes(d.direction))throw Error('Chọn hôm qua / ngày mai');const delta=d.direction==='yesterday'?-1:1;if(d.relativeKind==='weekday'){const answer=(first+day-1+delta+7)%7;q(answer,[(answer+6)%7,answer,(answer+1)%7],`Hôm nay là ${WEEK_NAMES[(first+day-1)%7]}. ${d.direction==='yesterday'?'Hôm qua':'Ngày mai'} là thứ mấy?`);}else{if(d.relativeKind!==undefined&&d.relativeKind!=='date')throw Error('Chọn weekday hoặc date');const answer=day+delta;if(answer<1||answer>days)throw Error('Mốc cần nằm trong tháng, không qua tháng');q(answer,choices(answer,days).filter(x=>x>0),`Hôm nay là ngày ${day}, ${WEEK_NAMES[(first+day-1)%7]}. ${d.direction==='yesterday'?'Hôm qua':'Ngày mai'} là ngày mấy?`);}}
 }else if(mechanic==='spatial_blocks'){
  if(!SOLID_IDS.includes(d.solid))throw Error('Khối mục tiêu không hỗ trợ');
  if(d.mode==='solid'){if(!['recognize','match'].includes(d.task))throw Error('Bài hình khối không hỗ trợ');const solids=d.solids===undefined?(d.solid==='cylinder'||d.solid==='cone'?SOLID_IDS:['cube','cuboid']):d.solids;if(!Array.isArray(solids)||solids.length<2||solids.length>4||new Set(solids).size!==solids.length||!solids.every((key:unknown)=>typeof key==='string'&&SOLID_IDS.includes(key))||!solids.includes(d.solid))throw Error('Chọn 2–4 khối khác nhau, gồm khối mục tiêu');q(d.solid,solids,d.task==='match'?`Con chọn ${SHAPE_NAMES[d.solid]} giống đồ vật mẫu nhé.`:`Con chọn ${SHAPE_NAMES[d.solid]} nhé.`);}
  else if(d.mode==='position'){if(!['left','right','above','below','front','behind'].includes(d.relation))throw Error('Vị trí không hỗ trợ');if(d.objectAsset!=='tree_apple')throw Error('Đạo cụ vị trí không hỗ trợ');q(d.relation,['left','right','above','below','front','behind'],`Con đặt quả táo ${({left:'bên trái',right:'bên phải',above:'ở trên',below:'ở dưới',front:'phía trước',behind:'phía sau'} as Record<string,string>)[d.relation]} chiếc hộp nhé.`);}
  else{const cells=list(d.cells,1,6,'Ô mô hình').map(v=>num(v,0,8,'Ô')).sort((a,b)=>a-b);if(new Set(cells).size!==cells.length)throw Error('Ô khối không trùng');d.cells=cells;q(cells.join(','),Array.from({length:512},(_,mask)=>Array.from({length:9},(_,i)=>i).filter(i=>mask&(1<<i)).join(',')),'Con dựng các khối theo mô hình bên cạnh nhé.',{...d,cells});}
 }else if(mechanic==='bus_trip'){
  if(d.profile==='M4'&&d.transport!=='boat'||d.profile!=='M4'&&d.transport!==undefined)throw Error('Phương tiện không khớp mẫu');
  const vehicle=d.transport==='boat'?'Thuyền':'Xe',aboard=d.transport==='boat'?'thuyền':'xe';
  const max=num(d.maxPassengers,5,d.transport==='boat'?10:20,'Sức chứa');let n=num(d.initial,0,max,'Khách ban đầu');const stops=list(d.stops,1,5,'Trạm');stops.forEach((stop,i)=>{if(!stop||typeof stop!=='object')throw Error('Trạm không hợp lệ');const before=n,off=num(stop.off,0,n,'Khách xuống'),on=num(stop.on,0,max,'Khách lên');if(d.mode==='boarding'&&off!==0||d.mode==='exit'&&on!==0)throw Error('Trạm không khớp chế độ');n=n-off+on;if(n>max)throw Error(vehicle+' vượt sức chứa');q(n,choices(n,max),`${vehicle} đang có ${before} bạn. ${off?`${off} bạn xuống. `:''}${on?`${on} bạn lên. `:''}Trên ${aboard} còn bao nhiêu bạn?`,{...d,before,off,on,stopIndex:i});});
 }else if(mechanic==='task_variant'||mechanic==='review_manifest'){
  if(mechanic==='review_manifest'&&d.bossActorAssetId!==undefined&&!ISLAND_BOSSES.some(b=>b.assetId===d.bossActorAssetId))throw Error('Nhân vật boss không hỗ trợ');
  const tasks=mechanic==='review_manifest'?list(d.questions,10,10,'Boss'): [d];
  tasks.forEach((t,i)=>{if(!t||typeof t!=='object')throw Error('Câu không hợp lệ');if(mechanic==='review_manifest'&&t.profile){const child=PHASE3_PROFILES.find(p=>p[0]===t.profile&&p[2]!=='review_manifest');if(!child||!t.gameplayData||t.gameplayData.profile!==t.profile)throw Error('Boss cần profile và gameplayData khớp nhau');const compiled=compilePhase3(id+':item:'+i,child[2],t.gameplayData),index=num(t.questionIndex??0,0,compiled.questions.length-1,'Câu con'),item=compiled.questions[index];q(item.expected,item.options,item.prompt,{...item.data,familyMechanic:child[2]});return;}const mode=t.mode;const data={...t,schemaVersion:1};
   if(['shape_name','shape_sort','shape_build'].includes(mode)){
    const shapes=list(t.shapes||d.shapes,2,4,'Hình');if(new Set(shapes).size!==shapes.length||shapes.some(x=>!['circle','square','triangle','rectangle'].includes(x)))throw Error('Hình không hỗ trợ');
    if(mode==='shape_build'){const assembly=list(t.assembly||d.assembly,2,6,'Mảnh ghép');if(assembly.some(x=>!shapes.includes(x)))throw Error('Mảnh ghép không có trong khay');const combinations=[''];for(let size=1;size<=assembly.length;size++){const count=shapes.length**size;for(let index=0;index<count;index++){let value=index;const pieces=[];for(let j=0;j<size;j++){pieces.push(shapes[value%shapes.length]);value=Math.floor(value/shapes.length);}combinations.push(pieces.join(','));}}q(assembly.join(','),combinations,'Con ghép các hình theo tranh mẫu nhé.',{...data,shapes,assembly});q(assembly.length,choices(assembly.length),'Con đếm tranh vừa ghép có bao nhiêu mảnh hình nhé.',{...data,mode:'shape_count',shapes,assembly});}
    else if(mode==='shape_sort')shapes.forEach((shape,j)=>q(shape,shapes,`Con đặt ${SHAPE_NAMES[shape]} vào khay cùng loại nhé.`,{...data,shapes,targetShape:shape},`${i+1}-${j+1}`));
    else {if(!shapes.includes(t.targetShape))throw Error('Hình mục tiêu không trong lựa chọn');q(t.targetShape,shapes,`Con chọn ${SHAPE_NAMES[t.targetShape]} nhé.`,{...data,shapes});}
    return;
   }
   if(!['jump_add','jump_sub','missing_add','missing_sub','expression_add','expression_sub','compare_expression','two_add','two_sub','operator'].includes(mode))throw Error('Dạng bài tăng cường chưa hỗ trợ');
   const a=num(t.a,0,20,'a'),b=num(t.b,0,20,'b'),c=num(t.c??1,0,20,'c'),sub=mode.includes('sub')||mode==='operator'&&t.operatorTarget==='-',r=sub?a-b:a+b;if(r<0||r>20)throw Error('Kết quả cần trong 0–20');
   if(mode==='two_add'||mode==='two_sub'){const end=sub?r-c:r+c;if(end<0||end>20)throw Error('Bước hai vượt 0–20');q(r,choices(r,20),`Con tính ${a} ${sub?'trừ':'cộng'} ${b} trước nhé.`,{...data,a,b,c,stage:0});q(end,choices(end,20),`Được ${r}, rồi ${sub?'bớt':'thêm'} ${c}. Kết quả là mấy?`,{...data,a:r,b:c,c,stage:1});}
   else if(mode==='compare_expression'){const right=b+c;if(right>20)throw Error('Biểu thức bên phải vượt 20');const sign=r>right?'>':r<right?'<':'=';q(sign,['>','<','='],`Con so sánh ${a} cộng ${b} với ${b} cộng ${c} nhé.`,{...data,a,b,c});}
   else if(mode==='operator'){if(t.operatorTarget!==undefined&&!['+','-'].includes(t.operatorTarget))throw Error('Chọn dấu cộng hoặc trừ');if(b===0)throw Error('Chọn dấu cần b lớn hơn 0 để đáp án duy nhất');q(sub?'-':'+',['+','-'],`Con chọn dấu để ${a} và ${b} được ${r} nhé.`,{...data,a,b,c,result:r});}
   else if(mode.startsWith('expression')){const formula=`${a}${sub?'-':'+'}${b}`;q(formula,[formula,`${a}${sub?'+':'-'}${b}`,`${a}${sub?'-':'+'}${b+1}`],`Con chọn phép tính đúng với tranh nhé.`,{...data,a,b,c});}
   else if(mode.startsWith('missing')){if(!['operand','result'].includes(t.missing))throw Error('Chọn vị trí khuyết');q(t.missing==='operand'?b:r,choices(t.missing==='operand'?b:r,20),t.missing==='operand'?`${a} ${sub?'trừ':'cộng'} mấy được ${r}?`:`${a} ${sub?'trừ':'cộng'} ${b} được mấy?`,{...data,a,b,c,result:r});}
   else q(r,choices(r,20),`Con nhảy ${b} bước ${sub?'lùi':'tới'} từ số ${a} nhé.`,{...data,a,b,c,result:r});
  });
  if(mechanic==='review_manifest'&&qs.length!==10)throw Error('Boss phải sinh đúng 10 câu; không dùng dạng hai câu / ghép rồi đếm trong boss');
 }
 if(!qs.length)throw Error('Không có câu chơi');return {data:d,questions:qs,screenId:mechanic==='review_manifest'&&d.bossSelection==='published_region'?'BossRun':PHASE3_SCREENS[mechanic]};
}
/** Finite deterministic recipes; caller recompiles and falls back to original on invalid authoring. */
export function randomPhase3(mechanic:string,data:Record<string,any>,int:(min:number,max:number)=>number){
 if(data.castleVersion===1){const variants=castleVariants(data);return variants.length?variants[int(0,variants.length-1)]:data;}
 if(mechanic==='measure_length'&&data.mountainVersion===1)return randomMountain(data,int);
 if(mechanic==='task_variant'&&data.cityVersion===1){const variants=cityVariants(data);return variants[int(0,variants.length-1)];}
 if(mechanic==='task_variant'&&data.riverVersion===1)return randomRiver(data,int);
 if(mechanic==='task_variant'&&data.adventureVersion===2)return randomArithmeticAdventure(data,int);
 const d=JSON.parse(JSON.stringify(data));
 if(mechanic==='place_value'){d.target=int(10,99);if(d.mode==='bundle'){d.layoutSeed=int(0,0xffffffff);d.distractorCount=int(0,4);}if(d.mode==='grid'){d.start=int(0,99-d.columns*d.rows);d.missing=int(0,d.columns*d.rows-1);}}
 else if(mechanic==='measure_length'){d.length=int(1,d.rulerMax);const pool=Array.from({length:d.rulerMax},(_,i)=>i+1);for(let i=pool.length-1;i>0;i--){const j=int(0,i);[pool[i],pool[j]]=[pool[j],pool[i]];}d.lengths=pool.slice(0,d.lengths.length);if(d.mode==='compare'&&['match','application'].includes(d.task))d.length=d.lengths[int(0,d.lengths.length-1)];}
 else if(mechanic==='clock_hour')d.hour=int(1,12);
 else if(mechanic==='calendar_day'){d.weekday=int(0,6);d.firstWeekday=int(0,6);d.day=int(2,d.daysInMonth-1);d.weekIndex=int(0,2);}
 else if(mechanic==='spatial_blocks'){if(d.mode==='solid'&&d.solids===undefined&&(d.solid==='cylinder'||d.solid==='cone'))d.solids=[...SOLID_IDS];const solids=d.solids||['cuboid','cube'];d.solid=solids[int(0,solids.length-1)];if(d.mode==='position')d.relation=['left','right','above','below','front','behind'][int(0,5)];if(d.mode==='build'){const pool=Array.from({length:9},(_,i)=>i);for(let i=8;i>0;i--){const j=int(0,i);[pool[i],pool[j]]=[pool[j],pool[i]];}d.cells=pool.slice(0,d.cells.length).sort((a,b)=>a-b);}}
 else if(mechanic==='bus_trip'){let n=d.initial=int(2,Math.min(8,d.maxPassengers));d.stops=d.stops.map(()=>{const off=d.mode==='boarding'?0:int(0,n),capacity=d.maxPassengers-(n-off),on=d.mode==='exit'||capacity===0?0:int(1,Math.min(3,capacity));n=n-off+on;return {off,on};});}
 else if(mechanic==='task_variant'||mechanic==='review_manifest'){const randomTask=(task:Record<string,any>)=>{const t={...task};if(String(t.mode).startsWith('shape')){const shapes=[...(t.shapes||d.shapes)];t.targetShape=shapes[int(0,shapes.length-1)];if(t.mode==='shape_build')t.assembly=(t.assembly||d.assembly).map(()=>shapes[int(0,shapes.length-1)]);}else {t.a=int(String(t.mode).includes('sub')?5:1,String(t.mode).includes('sub')?10:5);t.b=int(1,Math.min(4,t.a));t.c=int(0,String(t.mode).includes('sub')?t.a-t.b:3);}return t;};if(mechanic==='review_manifest')d.questions=d.questions.map((t:Record<string,any>)=>{if(t.profile){const child=PHASE3_PROFILES.find(p=>p[0]===t.profile&&p[2]!=='review_manifest');return child?{...t,gameplayData:randomPhase3(child[2],t.gameplayData,int)}:t;}return randomTask(t);});else Object.assign(d,randomTask(d));}
 return d;
}
