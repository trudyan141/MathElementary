'use client';
import {PHASE3_PROFILES,phase3Default,compilePhase3,SOLID_IDS,SHAPE_NAMES,WEEK_NAMES} from '../../../../../packages/shared-types/src/phase3-games';
import {ISLAND_BOSSES,CLOCK_ACTIVITY_ASSETS} from '../../../../../packages/shared-types/src/island-cast';
import {Button} from '@/src/components/ui/button';
import {Field,FieldGroup,FieldLabel,FieldDescription} from '@/src/components/ui/field';
import {TeacherNumber,TeacherSelect,TeacherEquation,TeacherText} from './teacher-controls';

type Data=Record<string,any>;
type Option=readonly [string,string];
const shapes=['circle','square','triangle','rectangle'];
const named=(keys:string[]):Option[]=>keys.map(key=>[key,SHAPE_NAMES[key]]);
const weekdays:Option[]=WEEK_NAMES.map((name,i)=>[String(i),name]);
const tokenOptions:Option[]=[['tree_apple','Quả táo'],['berry','Quả dâu'],['carrot','Cà rốt'],['life_square_cookie','Bánh quy']];
const activityNames:Record<string,string>={stones:'Qua suối bằng đá số',harvest:'Thu hoạch vào giỏ',missing:'Giỏ trước/sau (điền số thiếu)',recipe:'Chọn phép tính trên bàn bánh',delivery:'Giao hai giỏ quà',compare:'So sánh hai giỏ quả',balance:'Giỏ trước/sau (tìm số thêm)',cart:'Xe chở trái cây',picnic:'Bàn dã ngoại',festival:'Bàn tiệc lễ hội'};
const clockNames:Record<string,string>={phase3_food_cake:'Bánh kem',phase3_food_icecream:'Ly kem',phase3_food_chocolate:'Sô-cô-la',phase3_food_breakfast:'Bánh mì và sữa',backpack_dino:'Cặp sách',life_round_plate:'Đĩa ăn sáng',life_square_cookie:'Bánh quy',tree_apple:'Quả táo'};
export function phase3Payload(profile:string,drafts:Record<string,string>){const data=drafts[profile]===undefined?phase3Default(profile):JSON.parse(drafts[profile]);return compilePhase3('draft',PHASE3_PROFILES.find(p=>p[0]===profile)![2],data).data;}
export function isPhase3Profile(id:string){return PHASE3_PROFILES.some(p=>p[0]===id);}

/** Explicit teaching controls. Extra runtime keys survive edits but never become form fields. */
export function Phase3TeacherEditor({profile,data,onChange}:{profile:string;data:Data;onChange:(data:Data)=>void}){
 const patch=(next:Data)=>onChange({...data,...next});
 const number=(key:string,label:string,min=0,max=99)=><TeacherNumber label={label} value={data[key]} min={min} max={max} onChange={n=>patch({[key]:n})}/>;
 const select=(key:string,label:string,options:readonly Option[],numeric=false)=><TeacherSelect label={label} value={data[key]} options={options} onChange={v=>patch({[key]:numeric?Number(v):v})}/>;
 const equation=(prefix='',label='Phép tính',double=false)=>{
  const a=prefix?'secondA':'a',b=prefix?'secondB':'b';
  return <TeacherEquation label={label} a={data[a]} b={data[b]} c={double?data.c:undefined} op={prefix?'+':data.op1??(data.mode?.includes('sub')||data.operatorTarget==='-'?'-':'+')} op2={data.op2} answerSlot={prefix?'none':data.answerSlot??(data.missing==='operand'?'b':'result')} onChange={(key,n)=>patch({[key==='a'?a:key==='b'?b:'c']:n})} onOperatorChange={!prefix&&data.adventureVersion===2&&data.journeyVersion!==3?(key,v)=>patch({[key]:v}):undefined}/>;
 };
 const choices=(key:string,label:string,options:readonly Option[],fallback:string[]=[],mandatory?:string)=>{
  const values:Array<string>=data[key]??fallback;
  return <Field><FieldLabel>{label}</FieldLabel><div className="flex flex-wrap gap-3">{options.map(([value,name])=><label key={value} className="flex min-h-11 items-center gap-2 rounded-md border px-3"><input type="checkbox" checked={values.includes(value)} disabled={value===mandatory} onChange={e=>patch({[key]:e.target.checked?[...values,value]:values.filter(x=>x!==value)})}/>{name}</label>)}</div></Field>;
 };
 const orderedList=(key:string,label:string,options:readonly Option[],min:number,max:number)=>{
  const values:string[]=data[key]??[];
  return <FieldGroup className="rounded-lg border p-4"><p className="font-medium">{label}</p>{values.map((value,i)=><div key={i} className="flex flex-wrap items-end gap-3"><div className="min-w-40 flex-1"><TeacherSelect label={`Mảnh ${i+1}`} value={value} options={options} onChange={v=>patch({[key]:values.map((old,n)=>n===i?v:old)})}/></div><Button type="button" variant="outline" disabled={values.length<=min} onClick={()=>patch({[key]:values.filter((_,n)=>n!==i)})}>Xóa mảnh</Button></div>)}<Button type="button" variant="outline" disabled={values.length>=max||!options.length} onClick={()=>patch({[key]:[...values,options[0][0]]})}>Thêm mảnh</Button></FieldGroup>;
 };
 if(profile==='B10')return <FieldGroup>
  <TeacherSelect label="Nhân vật thử thách" value={data.bossActorAssetId??ISLAND_BOSSES[0].assetId} options={ISLAND_BOSSES.map(b=>[b.assetId,b.nameVi])} onChange={v=>patch({bossActorAssetId:v})}/>
  <FieldDescription>Ra đúng 10 câu. Mỗi câu chọn dạng bài rồi sửa số, hình hoặc thời gian ngay bên dưới.</FieldDescription>
  {(data.questions??[]).map((question:Data,index:number)=>{
   const childProfile=question.profile??PHASE3_PROFILES.find(p=>p[2]==='task_variant'&&p[3]===question.mode)?.[0];
   const replace=(next:Data)=>patch({questions:data.questions.map((q:Data,i:number)=>i===index?next:q)});
   const childData=question.profile?question.gameplayData:question;
   let count=1;try{if(question.profile)count=compilePhase3('boss-child',PHASE3_PROFILES.find(p=>p[0]===question.profile)![2],childData).questions.length;}catch{/* Parent displays the validation error. */}
   return <FieldGroup key={index} className="rounded-lg border p-4"><p className="font-semibold">Câu {index+1}</p><TeacherSelect label="Dạng bài" value={childProfile??''} options={PHASE3_PROFILES.filter(p=>p[0]!=='B10').map(p=>[p[0],p[1]])} onChange={v=>replace({profile:v,gameplayData:phase3Default(v),questionIndex:0})}/>{childProfile&&<Phase3TeacherEditor profile={childProfile} data={childData} onChange={next=>replace(question.profile?{...question,gameplayData:next}:next)}/>} {question.profile&&count>1&&<TeacherSelect label="Câu dùng trong thử thách" value={question.questionIndex??0} options={Array.from({length:count},(_,i)=>[String(i),`Câu ${i+1}`] as Option)} onChange={v=>replace({...question,questionIndex:Number(v)})}/>}</FieldGroup>;
  })}</FieldGroup>;
 if(profile==='H1')return <FieldGroup>{number('target','Số bé cần dựng',0,99)}<FieldDescription>{Math.floor(data.target/10)} bó chục và {data.target%10} que đơn vị.</FieldDescription></FieldGroup>;
 if(profile==='H2')return <FieldGroup>{select('direction','Bé thực hiện',[['bundle','Gom 10 que thành một bó chục'],['split','Tách một bó chục thành 10 que']])}{data.direction==='bundle'&&<TeacherNumber label="Số que thừa để bé phân biệt" value={data.distractorCount??2} min={0} max={4} onChange={n=>patch({distractorCount:n})}/>}</FieldGroup>;
 if(profile==='H3'){
  const count=(data.rows??2)*(data.columns??5);
  return <FieldGroup><FieldGroup className="sm:grid sm:grid-cols-3">{number('start','Số đầu bảng',0,90)}{number('rows','Số hàng',1,3)}{number('columns','Số cột',3,5)}</FieldGroup><Field><FieldLabel>Chạm ô muốn để trống</FieldLabel><div className="grid gap-2" style={{gridTemplateColumns:`repeat(${Math.max(3,Math.min(5,data.columns||5))},minmax(0,1fr))`}}>{Array.from({length:Math.max(0,Math.min(15,count))},(_,i)=><Button key={i} type="button" variant={data.missing===i?'default':'outline'} aria-pressed={data.missing===i} aria-label={`Ô ${i+1}, số ${data.start+i}${data.missing===i?', đang để trống':''}`} onClick={()=>patch({missing:i})}>{data.missing===i?'?':data.start+i}</Button>)}</div><FieldDescription>Đáp án ô trống: {data.start+data.missing}.</FieldDescription></Field></FieldGroup>;
 }
 if(profile.startsWith('I'))return <FieldGroup>
  {profile==='I2'&&select('task','Bé cần làm gì?',[['longest','Chọn vật dài nhất'],['shortest','Chọn vật ngắn nhất'],['sort','Xếp từ ngắn đến dài'],['match','Chọn vật có độ dài được hỏi'],['application','Tìm vật đúng độ dài để sử dụng']])}
  {number('rulerMax','Thước dài bao nhiêu cm?',5,20)}
  {(profile!=='I2'||['match','application'].includes(data.task))&&number('length','Độ dài cần đo / tìm (cm)',1,data.rulerMax)}
  {profile==='I2'&&<FieldGroup className="rounded-lg border p-4">{(data.lengths??[]).map((n:number,i:number)=><div key={i} className="flex items-end gap-3"><TeacherNumber label={`Độ dài vật ${i+1} (cm)`} value={n} min={1} max={data.rulerMax} onChange={v=>patch({lengths:data.lengths.map((old:number,j:number)=>i===j?v:old)})}/><Button type="button" variant="outline" disabled={data.lengths.length<=2} onClick={()=>patch({lengths:data.lengths.filter((_:number,j:number)=>i!==j)})}>Xóa vật</Button></div>)}<Button type="button" variant="outline" disabled={data.lengths.length>=4} onClick={()=>{const n=Array.from({length:data.rulerMax},(_,i)=>i+1).find(n=>!data.lengths.includes(n));if(n)patch({lengths:[...data.lengths,n]});}}>Thêm vật</Button></FieldGroup>}
 </FieldGroup>;
 if(profile.startsWith('J'))return <FieldGroup>{number('hour',profile==='J2'?'Giờ bé cần đặt trên đồng hồ':'Giờ trên đồng hồ',1,12)}{profile==='J3'&&<>{select('activityAsset','Hình hoạt động',CLOCK_ACTIVITY_ASSETS.map(key=>[key,clockNames[key]??'Hoạt động đã lưu']))}<TeacherText label="Tên hoạt động đọc cho bé" value={data.activityVi??''} onChange={v=>patch({activityVi:v})}/></>}</FieldGroup>;
 if(profile.startsWith('K'))return <FieldGroup>
  {profile==='K1'?<>{select('task','Bài về các thứ trong tuần',[['missing','Tìm thứ còn thiếu'],['sort','Xếp các thứ từ thứ hai'],['gap','Tìm thứ liền sau']])}{data.task!=='sort'&&select('weekday','Thứ bé cần tìm',weekdays,true)}</>:<>
   {profile==='K2'&&select('task','Bé tìm gì trên lịch?',[['date','Tìm ngày được hỏi'],['weekday','Xem ngày đó là thứ mấy'],['dateAtWeekday','Tìm ngày theo thứ và tuần']])}
   {profile==='K3'&&<>{select('direction','Hỏi về',[['yesterday','Hôm qua'],['tomorrow','Ngày mai']])}{select('relativeKind','Bé trả lời',[['weekday','Thứ trong tuần'],['date','Ngày trong tháng']])}</>}
   {number('daysInMonth','Tháng này có bao nhiêu ngày?',28,31)}{select('firstWeekday','Ngày 1 là thứ mấy?',weekdays,true)}
   {profile==='K2'&&data.task==='dateAtWeekday'?<>{select('weekday','Thứ cần tìm',weekdays,true)}<TeacherNumber label="Tuần thứ mấy trong tháng?" value={data.weekIndex+1} min={1} max={5} onChange={n=>patch({weekIndex:n-1})}/></>:number('day',profile==='K3'?'Hôm nay là ngày bao nhiêu?':'Ngày bé cần tìm',1,data.daysInMonth)}
  </>}
 </FieldGroup>;
 if(profile==='L1')return <FieldGroup>{select('task','Bé nhận biết khối bằng cách nào?',[['recognize','Nghe tên và chọn khối'],['match','Chọn khối giống vật mẫu']])}<TeacherSelect label="Khối cần tìm" value={data.solid} options={named(SOLID_IDS)} onChange={v=>patch({solid:v,solids:Array.from(new Set([...(data.solids??(data.solid==='cylinder'||data.solid==='cone'?SOLID_IDS:['cube','cuboid'])),v])).slice(-4)})}/>{choices('solids','Các khối cho bé lựa chọn',named(SOLID_IDS),data.solid==='cylinder'||data.solid==='cone'?SOLID_IDS:['cube','cuboid'],data.solid)}</FieldGroup>;
 if(profile==='L2')return <FieldGroup>{select('relation','Đặt quả táo ở đâu so với hộp?',[['left','Bên trái'],['right','Bên phải'],['above','Ở trên'],['below','Ở dưới'],['front','Phía trước'],['behind','Phía sau']])}</FieldGroup>;
 if(profile==='L3')return <Field><FieldLabel>Chạm ô để đặt / bỏ khối trong mô hình</FieldLabel><div className="grid grid-cols-3 gap-2">{Array.from({length:9},(_,i)=><Button key={i} type="button" variant={(data.cells??[]).includes(i)?'default':'outline'} aria-pressed={(data.cells??[]).includes(i)} aria-label={`Ô hàng ${Math.floor(i/3)+1}, cột ${i%3+1}`} onClick={()=>patch({cells:(data.cells??[]).includes(i)?data.cells.filter((n:number)=>n!==i):[...(data.cells??[]),i]})}>{(data.cells??[]).includes(i)?'Có khối':'Trống'}</Button>)}</div><FieldDescription>Chọn 1–6 ô. Thứ tự hàng và cột giống mô hình trong game.</FieldDescription></Field>;
 if(profile.startsWith('M'))return <FieldGroup>{number('initial','Số bạn trên xe lúc đầu',0,data.maxPassengers)}{number('maxPassengers','Xe chở tối đa bao nhiêu bạn?',5,20)}{(data.stops??[]).map((stop:Data,i:number)=><FieldGroup key={i} className="rounded-lg border p-4"><p className="font-medium">Trạm {i+1}</p><FieldGroup className="sm:grid sm:grid-cols-2">{(profile==='M1'?['on']:profile==='M2'?['off']:['off','on']).map(key=><TeacherNumber key={key} label={key==='off'?'Số bạn xuống xe':'Số bạn lên xe'} value={stop[key]} min={0} max={data.maxPassengers} onChange={v=>patch({stops:data.stops.map((s:Data,n:number)=>i===n?{...s,[key]:v}:s)})}/>)}</FieldGroup><Button type="button" variant="outline" disabled={data.stops.length<=1} onClick={()=>patch({stops:data.stops.filter((_:Data,n:number)=>n!==i)})}>Xóa trạm</Button></FieldGroup>)}<Button type="button" variant="outline" disabled={data.stops.length>=5} onClick={()=>patch({stops:[...data.stops,{off:0,on:0}]})}>Thêm trạm</Button></FieldGroup>;
 if(profile.startsWith('G'))return <FieldGroup>{choices('shapes','Các hình trong khay',named(shapes))}{profile==='G01'&&select('targetShape','Hình bé cần tìm',named(data.shapes??[]))}{profile==='G07'&&orderedList('assembly','Tranh mẫu: thứ tự các mảnh bé ghép',named(data.shapes??[]),2,6)}</FieldGroup>;
 const missingProfile=['A03','S03'].includes(profile);
 const double=['two_ops','two_add','two_sub'].includes(data.mode),compare=data.activity==='compare'||data.mode==='compare_expression';
 const noBlank=['stones','recipe','compare','delivery'].includes(data.activity)||data.mode==='operator';
 const contextOptions=missingProfile&&double?['missing']:double?['cart','picnic','festival']:['A02','S02'].includes(profile)?['stones']:['A04','S04'].includes(profile)?['recipe']:profile==='A05'?['compare']:['harvest','missing','balance','delivery'];
 return <FieldGroup>
  {missingProfile&&data.adventureVersion===2&&<TeacherSelect label="Số bước của bài thiếu số" value={double?'two':'one'} options={[["one","Một bước"],["two","Hai bước: ++, −−, +−, −+"]]} onChange={v=>patch(v==='two'?{mode:'two_ops',activity:'missing',prop:'basket',journeyVersion:2,c:data.c??1,op2:data.op2??data.op1??'+',answerSlot:data.answerSlot??'b'}:{mode:profile==='S03'?'missing_sub':'missing_add',journeyVersion:2,answerSlot:data.answerSlot==='c'?'b':data.answerSlot})}/>}
  {missingProfile&&double&&<FieldDescription>Một giỏ minh họa lần lượt hai bước thêm/bớt; bé xem xong rồi điền đúng một ô trống. Chọn hai dấu trong biểu thức và vị trí ô thiếu số bên dưới. Chạm giỏ để xem lại.</FieldDescription>}
  {data.activity==='delivery'?<FieldGroup>{(data.orders??[]).map((order:Data,i:number)=><TeacherEquation key={i} label={`Giỏ quà ${i+1}`} a={order.a} b={order.b} onChange={(key,n)=>patch({orders:data.orders.map((o:Data,j:number)=>i===j?{...o,[key]:n}:o)})}/>)}</FieldGroup>:<>{equation('',compare?'Phép tính bên trái':'Phép tính bé nhìn thấy',double)}{compare&&(data.adventureVersion===2?equation('second','Phép tính bên phải'):<TeacherEquation label="Phép tính bên phải" a={data.b} b={data.c} onChange={(key,n)=>patch({[key==='a'?'b':'c']:n})}/>)}</>}
  {!noBlank&&data.journeyVersion!==3&&(data.adventureVersion===2?select('answerSlot','Bé điền vào ô nào?',[['result','Kết quả sau dấu bằng'],['a','Số đầu'],['b','Số thứ hai'],...(double?[['c','Số thứ ba'] as Option]:[])]):data.mode?.startsWith('missing')?select('missing','Bé điền vào ô nào?',[['operand','Số thứ hai'],['result','Kết quả sau dấu bằng']]):null)}
  {double&&!missingProfile&&data.adventureVersion===2&&<TeacherSelect label="Cách chơi hai bước" value={data.journeyVersion===3?'staged':'expression'} options={[["staged","Làm quen: điền sau mỗi chuyến (++)"],["expression","Biểu thức đầy đủ: ++, −−, +−, −+"]]} onChange={v=>patch(v==='staged'?{journeyVersion:3,op1:'+',op2:'+',answerSlot:'result'}:{journeyVersion:2})}/>}
  {double&&data.adventureVersion===2&&data.journeyVersion===3&&<FieldDescription>Bé làm hai lượt cộng: điền tổng chuyến 1, rồi dùng số quả đó cho chuyến 2. Muốn chọn dấu trừ hoặc phép tính tổ hợp, đổi sang Biểu thức đầy đủ.</FieldDescription>}
  {data.mode==='operator'&&select('operatorTarget','Dấu đúng bé cần chọn',[['+','Cộng (+)'],['-','Trừ (−)']])}
  {data.adventureVersion===2&&<>
   {profile==='S02'&&<><TeacherNumber label="Số lớn nhất trên đường đá" value={data.operandMax??20} min={1} max={20} onChange={n=>patch({operandMax:n})}/><FieldDescription>Giới hạn cả số đầu và số bước cho đề chơi lại. Chọn 10 ở chặng nhập môn; các bài cũ giữ miền 20 khi chưa đặt giới hạn.</FieldDescription></>}
   <TeacherSelect label="Bối cảnh / đồ đựng" value={data.activity} options={contextOptions.map(key=>[key,activityNames[key]])} onChange={v=>patch({activity:v,...(v==='delivery'&&!data.orders?{orders:[{a:2,b:1},{a:3,b:2}]}:{}),...(v==='compare'?{secondA:data.secondA??2,secondB:data.secondB??2}:{})})}/>
   {!['stones'].includes(data.activity)&&select('tokenAsset','Hình đồ vật dùng để đếm',tokenOptions)}
   {!double&&['missing','balance'].includes(data.activity)&&data.op1!=='-'&&data.answerSlot!=='result'&&<FieldDescription>Cùng một giỏ hiện số quả lúc đầu, rồi thêm từng quả đến tổng sau cùng. Bé kéo thẻ số phần thêm vào ô trống; chạm giỏ để xem lại. Không cần cấu hình cân hoặc khay phụ.</FieldDescription>}
   {(data.prop==='cart'||data.activity==='cart')&&data.mode!=='two_ops'&&<FieldDescription>Nhóm khay bên trái giữ số quả ban đầu; quả kéo thêm tự vào nhóm khay bên phải dù bé thả lên khay nào trên xe. Nhóm vượt 10 có khay bổ sung phía trên, mỗi ô một quả cùng kích thước.</FieldDescription>}
   {data.mode==='two_ops'&&data.activity==='cart'&&data.journeyVersion!==3&&<FieldDescription>Biểu thức hai bước giữ nguyên trên màn; bé chuyển quả giữa khay trái và xe theo thứ tự hai dấu, rồi điền kết quả cuối. Hỗ trợ ++, −−, +− và −+ khi các lượng trung gian không âm. Bé được cầm bất kỳ quả nào: cộng chuyển từ khay vào xe, trừ chuyển từ xe về khay trái. Mũi tên kèm đúng hình đồ vật chỉ hướng chuyển; mỗi lần chuyển một vật. Táo nằm trên xe và chạy cùng xe, không có giỏ bên phải.</FieldDescription>}
   {['picnic','festival'].includes(data.activity)&&data.journeyVersion===3&&<FieldDescription>Bé kéo cả rổ lớn lên bàn. Rổ rỗng trở về bên trái; hai nhóm trên bàn giữ riêng số ban đầu và số thêm theo biểu thức, không gom thành chục và phần lẻ. Nhóm vượt 10 có khay bổ sung cùng phía.</FieldDescription>}
   {data.activity==='harvest'&&<TeacherSelect label="Đựng quả vào" value={data.prop==='cart'?'cart':'basket'} options={[['basket','Giỏ đan'],['cart','Xe gỗ']]} onChange={v=>patch({prop:v})}/>}
  </>}
 </FieldGroup>;
}
export function Phase3Fields({profile,drafts,onChange}:{profile:string;drafts:Record<string,string>;onChange:(text:string)=>void}){
 const raw=drafts[profile]??JSON.stringify(phase3Default(profile));let data:Data|undefined,error='';
 try{data=JSON.parse(raw);compilePhase3('draft',PHASE3_PROFILES.find(p=>p[0]===profile)![2],data!);}catch(e){error=(e as Error).message;}
 return <FieldGroup className="col-span-full"><FieldDescription>Sửa đề bài và hình ảnh bên dưới. Khung xem trước dùng đúng các lựa chọn đang nhập; đáp án được tính tự động.</FieldDescription>{data&&<Phase3TeacherEditor profile={profile} data={data} onChange={next=>onChange(JSON.stringify(next))}/>} {error&&<p role="alert" className="text-destructive text-sm">{error}</p>}<Button type="button" variant="outline" onClick={()=>onChange(JSON.stringify(phase3Default(profile)))}>Khôi phục đề mẫu</Button></FieldGroup>;
}
