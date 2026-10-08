/** Versioned activities, not a client content catalog. Instances are authored as Admin revisions. */
export const CITY_SHAPES=['circle','square','triangle','rectangle'] as const;
export const CITY_PROFILES=[
 ['SC01','Robot soi lỗi — cửa sổ nhà bánh','task_variant','city_window'],
 ['SC02','Xưởng ghép tranh — chiếc xe','task_variant','city_vehicle'],
 ['SC03','Đơn hàng cần trục','task_variant','city_crane'],
 ['SC04','Robot giao hàng theo mốc','task_variant','city_delivery'],
 ['SC05','Kiến trúc sư nhí','task_variant','city_model'],
 ['CPost','Bưu điện phân hình — nhiều kiện','task_variant','city_post'],
 ['CShelf','Kệ trên và dưới','task_variant','city_shelf'],
 ['CTrain','Tàu trước và sau','task_variant','city_train'],
 ['CFountain','Hai bên đài phun','task_variant','city_fountain'],
 ['CGift','Quà vuông — đồ vật hình khối','task_variant','city_gift'],
 ['CMatch','Ghép khối với đồ thật','task_variant','city_match'],
 ['CStage','Sân khấu trước và sau','task_variant','city_stage'],
 ['CRadio','Trạm phát thanh','task_variant','city_radio'],
] as const;
export const CITY_NAMES:Record<string,string>={circle:'hình tròn',square:'hình vuông',triangle:'hình tam giác',rectangle:'hình chữ nhật',cube:'khối lập phương',cuboid:'khối hộp chữ nhật',above:'ở trên',below:'ở dưới',front:'phía trước',behind:'phía sau',left:'bên trái',right:'bên phải',between:'ở giữa'};
export type CitySlot={id:string;shape:string;x:number;y:number;height:number;supports?:string[]};
export type CityData=Record<string,any>;
export function cityDefault(profile:string):CityData{
 const p=CITY_PROFILES.find(p=>p[0]===profile);if(!p)throw Error('Mẫu thành phố không hợp lệ');
 const base={schemaVersion:1,cityVersion:1,profile,mode:p[3],layoutSeed:1};
 switch(profile){
 case 'SC01':return {...base,model:['square','rectangle','square'],faultIndex:1,wrongShape:'square',choices:['square','rectangle','triangle'],introMissing:false};
 case 'SC02':return {...base,slots:[{id:'body',shape:'rectangle',x:0,y:0,height:100},{id:'cabin',shape:'square',x:85,y:-95,height:100},{id:'wheel_l',shape:'circle',x:-85,y:70,height:65},{id:'wheel_r',shape:'circle',x:85,y:70,height:65}]};
 case 'SC03':return {...base,order:{cube:2,cuboid:1}};
 case 'SC04':return {...base,relation:'between'};
 case 'SC05':return {...base,slots:[{id:'base_l',shape:'cube',x:-65,y:80,height:110},{id:'base_r',shape:'cube',x:65,y:80,height:110},{id:'beam',shape:'cuboid',x:0,y:-25,height:85,supports:['base_l','base_r']},{id:'top',shape:'cube',x:0,y:-120,height:100,supports:['beam']}]};
 case 'CPost':return {...base,shapes:['circle','square','triangle'],parcels:['circle','square','triangle','circle','square','triangle']};
 case 'CShelf':return {...base,relation:'above'};
 case 'CTrain':return {...base,relation:'front'};
 case 'CFountain':return {...base,relation:'left'};
 case 'CGift':return {...base,solid:'cube',objects:['city_cube_gift','city_parcel','city_tissue']};
 case 'CMatch':return {...base,solid:'cuboid',objects:['city_dice','city_tissue','city_cube_gift']};
 case 'CStage':return {...base,relation:'behind'};
 default:return {...base,shapes:[...CITY_SHAPES],targetShape:'triangle'};
 }
}
export const CITY_OBJECT_CLASS:Record<string,string>={city_cube_gift:'cube',city_parcel:'cuboid',city_tissue:'cuboid',city_dice:'cube'};
export function cityRelations(mode:string){return mode==='city_shelf'?['above','below']:mode==='city_fountain'?['left','right']:mode==='city_delivery'?['left','between','right']:['front','behind'];}
const check=(ok:unknown,message:string)=>{if(!ok)throw Error(message);};
const integer=(x:unknown,min:number,max:number)=>typeof x==='number'&&Number.isInteger(x)&&x>=min&&x<=max;
const shapes=(v:any,min:number,max:number)=>Array.isArray(v)&&v.length>=min&&v.length<=max&&v.every(s=>CITY_SHAPES.includes(s));
export function citySlots(d:CityData):CitySlot[]{return d.slots||[];}
export function cityAssemblyAnswer(d:CityData){return citySlots(d).map(s=>s.id+':'+s.shape).join('|');}
export function compileCity(id:string,raw:CityData){
 const d=JSON.parse(JSON.stringify(raw)) as CityData,p=CITY_PROFILES.find(p=>p[0]===d.profile);
 check(p&&d.schemaVersion===1&&d.cityVersion===1&&p[3]===d.mode,'Profile / phiên bản thành phố không khớp');
 check(integer(d.layoutSeed,0,0xffffffff),'Seed bố cục không hợp lệ');
 let expected:string|number='',options:(string|number)[]=[],prompt='';
 if(d.mode==='city_window'){
  check(shapes(d.model,2,4)&&integer(d.faultIndex,0,d.model.length-1)&&CITY_SHAPES.includes(d.wrongShape)&&d.wrongShape!==d.model[d.faultIndex],'Nhà cần đúng một cửa sổ sai so với mẫu');
  check(shapes(d.choices,3,4)&&new Set(d.choices).size===d.choices.length&&d.choices.includes(d.model[d.faultIndex])&&typeof d.introMissing==='boolean','Khay cần 3–4 hình khác nhau và có khung thay đúng');
  expected=d.faultIndex+':'+d.model[d.faultIndex];options=d.model.flatMap((_:string,i:number)=>d.choices.map((s:string)=>i+':'+s));prompt=d.introMissing?'Con chọn khung cửa còn thiếu cho giống nhà mẫu nhé.':'Con tìm cửa sổ khác nhà mẫu, rồi chọn khung thay đúng nhé.';
 }else if(['city_vehicle','city_model'].includes(d.mode)){
  check(Array.isArray(d.slots)&&d.slots.length>=3&&d.slots.length<=6,'Mẫu cần 3–6 mảnh / khối');
  const ids=new Set<string>();for(const s of d.slots){check(s&&typeof s.id==='string'&&/^[a-z][a-z0-9_]{0,25}$/.test(s.id)&&!ids.has(s.id),'ID vị trí cần duy nhất');ids.add(s.id);check((d.mode==='city_model'?['cube','cuboid']:CITY_SHAPES).includes(s.shape)&&integer(s.x,-200,200)&&integer(s.y,-200,200)&&integer(s.height,55,160),'Loại / tọa độ / kích thước mảnh không hợp lệ');check(!s.supports||Array.isArray(s.supports)&&s.supports.every((v:string)=>ids.has(v)&&v!==s.id),'Khối đỡ phải thuộc vị trí trước đó; không có vòng lặp');}
  check(!d.slots.some((s:CitySlot,i:number)=>d.slots.some((t:CitySlot,j:number)=>j<i&&s.x===t.x&&s.y===t.y)),'Các slot không được trùng tâm');
  expected=cityAssemblyAnswer(d);options=[expected,'incomplete'];prompt=d.mode==='city_model'?'Con dựng mô hình giống mẫu. Đặt các khối ở dưới trước nhé.':'Con ghép thân xe, cabin và bánh đúng vị trí như tranh mẫu nhé.';
 }else if(d.mode==='city_crane'){
  check(d.order&&integer(d.order.cube,0,5)&&integer(d.order.cuboid,0,5)&&d.order.cube+d.order.cuboid>=2&&d.order.cube+d.order.cuboid<=5,'Đơn cần tổng 2–5 khối lập phương / hộp chữ nhật');
  expected=d.order.cube+','+d.order.cuboid;for(let a=0;a<=5;a++)for(let b=0;b<=5-a;b++)options.push(a+','+b);prompt='Con lấy đủ bộ khối như đơn hình ảnh, rồi chạm chuông giao hàng nhé.';
 }else if(d.mode==='city_post'){
  check(shapes(d.shapes,2,4)&&new Set(d.shapes).size===d.shapes.length&&shapes(d.parcels,4,6)&&d.parcels.every((s:string)=>d.shapes.includes(s)),'Bưu điện cần 4–6 kiện và 2–4 hòm cùng loại hình');
  expected=d.parcels.map((s:string,i:number)=>i+':'+s).join('|');options=[expected,'incomplete'];prompt='Con đưa từng kiện vào hòm có hình giống nhãn nhé.';
 }else if(['city_shelf','city_train','city_fountain','city_delivery','city_stage'].includes(d.mode)){
  check(cityRelations(d.mode).includes(d.relation),'Quan hệ không thuộc bối cảnh đã chọn');expected=d.relation;options=cityRelations(d.mode);
  const names:Record<string,string>={city_shelf:'chiếc hộp trên kệ',city_train:'toa có ngôi sao, theo hướng đầu tàu sang phải',city_fountain:'đài phun nước theo góc nhìn của con',city_delivery:'hòm thư và ghế',city_stage:'sân khấu'};
  prompt=d.mode==='city_delivery'&&d.relation==='between'?'Con giao gói hàng vào chỗ ở giữa hòm thư và ghế nhé.':`Con đặt ${d.mode==='city_shelf'?'gấu':d.mode==='city_train'?'toa tàu':d.mode==='city_fountain'?'chậu hoa':'gói hàng'} ${CITY_NAMES[d.relation]} ${names[d.mode]} nhé.`;
 }else if(['city_gift','city_match'].includes(d.mode)){
  check(['cube','cuboid'].includes(d.solid)&&Array.isArray(d.objects)&&d.objects.length>=2&&d.objects.length<=4&&new Set(d.objects).size===d.objects.length&&d.objects.every((k:string)=>CITY_OBJECT_CLASS[k])&&d.objects.filter((k:string)=>CITY_OBJECT_CLASS[k]===d.solid).length===1,'Cần 2–4 đồ vật, đúng một đáp án thuộc loại khối mục tiêu');
  expected=d.objects.find((k:string)=>CITY_OBJECT_CLASS[k]===d.solid);options=d.objects;prompt=d.mode==='city_match'?`Con chọn đồ vật có dạng ${CITY_NAMES[d.solid]} giống khối mẫu nhé.`:`Con tìm hộp quà dạng ${CITY_NAMES[d.solid]} nhé.`;
 }else{
  check(shapes(d.shapes,2,4)&&new Set(d.shapes).size===d.shapes.length&&d.shapes.includes(d.targetShape),'Hình cần tìm phải có trong khay');expected=d.targetShape;options=d.shapes;prompt=`Con nghe và chọn ${CITY_NAMES[d.targetShape]} nhé.`;
 }
 return {data:d,questions:[{id:id+':city',expected,options,prompt,data:d}],screenId:'03EPlus'};
}
/** Semantic variants preserve geometry/context and always validate through the authoritative compiler. */
export function cityTask(d:CityData):CityData{const {layoutSeed,authoringSet,stationCode,familyMechanic,...task}=d;return task;}
export function cityVariants(d:CityData):CityData[]{
 const out:CityData[]=[],add=(patch:CityData)=>{try{out.push(compileCity('variant',{...d,...patch}).data);}catch{/* Invalid authoring alternatives never enter the space. */}};
 if(d.mode==='city_window'){for(let i=0;i<d.model.length;i++)for(const wrong of CITY_SHAPES)if(wrong!==d.model[i])add({faultIndex:i,wrongShape:wrong});}
 else if(d.mode==='city_crane'){for(let a=0;a<=5;a++)for(let b=0;b<=5-a;b++)if(a+b>=2)add({order:{cube:a,cuboid:b}});}
 else if(['city_shelf','city_train','city_fountain','city_delivery','city_stage'].includes(d.mode))cityRelations(d.mode).forEach(relation=>add({relation}));
 else if(d.mode==='city_radio')d.shapes.forEach((targetShape:string)=>add({targetShape}));
 else if(d.mode==='city_post'){add({});for(let shift=0;shift<d.shapes.length;shift++)add({parcels:d.parcels.map((_:string,i:number)=>d.shapes[(i+shift)%d.shapes.length])});}
 else if(d.mode==='city_gift'||d.mode==='city_match'){add({});add({solid:d.solid==='cube'?'cuboid':'cube',objects:d.solid==='cube'?['city_tissue','city_dice','city_cube_gift']:['city_dice','city_tissue','city_parcel']});}
 else if(d.mode==='city_vehicle'){add({});add({slots:d.slots.map((s:CitySlot)=>s.id==='cabin'?{...s,x:-s.x}:s)});}
 else if(d.mode==='city_model'){add({});add({slots:d.slots.map((s:CitySlot)=>({...s,x:-s.x}))});}
 return [...new Map((out.length?out:[d]).map(v=>[JSON.stringify(cityTask(v)),v])).values()];
}
