'use client';
import {TimeCastleFields} from './time-castle-fields';
import {MountainActivityFields} from './mountain-activity-fields';
import {MOUNTAIN_ACTIVITY_PROFILES} from '../../../../../packages/shared-types/src/mountain-activities';
import {ShapeCityFields} from './shape-city-fields';
import {PublishedBossPool} from './published-boss-pool';
import {RIVER_TREE_TOKENS} from '../../../../../packages/shared-types/src/river-games';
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
 if(data.castleVersion===1)return <TimeCastleFields data={data} onChange={onChange}/>;
 if(MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===profile))return <MountainActivityFields data={data} onChange={onChange}/>;
 if(data.cityVersion===1)return <ShapeCityFields data={data} onChange={onChange}/>;
 if(profile==='mountain-plank-compare')return <FieldGroup>
  <FieldDescription>Hai ván cùng đầu trái, cùng bề dày. Bé chạm ván dài hơn; không hiện số đo, thước hoặc cm. Alpaca Bông nhận ván lên xe trong sân xưởng Núi.</FieldDescription>
  <TeacherSelect label="Cách chơi" value={data.mode} options={[['visual_compare','Chọn ván dài hơn bằng mắt']]} onChange={v=>patch({mode:v})}/>
  <TeacherSelect label="Bối cảnh" value="mountain_workshop" options={[['mountain_workshop','Sân xưởng Núi — Alpaca Bông, bàn và xe ván']]} onChange={()=>{}}/>
  {(data.lengths??[]).map((n:number,i:number)=><TeacherNumber key={i} label={`Chiều dài ván ${i===0?'A':'B'} (tỉ lệ hình)`} value={n} min={2} max={10} onChange={v=>patch({lengths:data.lengths.map((old:number,j:number)=>i===j?v:old)})}/>)}
  <TeacherSelect label="Thứ tự hai ván" value={data.rowOrder} options={[['a_first','Ván A trên — B dưới'],['b_first','Ván B trên — A dưới']]} onChange={v=>patch({rowOrder:v})}/>
  <FieldGroup className="rounded-lg border p-4"><p className="font-medium">Miền luyện tập</p>
   {(['min','max','minGap'] as const).map(key=><TeacherNumber key={key} label={key==='min'?'Chiều dài nhỏ nhất':key==='max'?'Chiều dài lớn nhất':'Độ chênh nhỏ nhất'} value={data.practiceRange?.[key]} min={2} max={key==='minGap'?8:10} onChange={v=>patch({practiceRange:{...data.practiceRange,[key]:v}})}/>)}
  </FieldGroup><FieldDescription>Đây là đơn vị dựng hình, không phải xăng-ti-mét. Cặp hiện hành phải nằm trong miền; compiler từ chối ván bằng nhau hoặc chênh quá ít. Game thường dùng policy hai lượt chung.</FieldDescription>
 </FieldGroup>;
 if(profile==='mountain-pole-compare')return <FieldGroup>
  <FieldDescription>Hai cột gỗ cùng mặt sàn, cùng bề dày và chân đế. Bé chạm cột cao hơn; chọn đúng mới gắn cờ. Không hiện số đo, thước hoặc cm.</FieldDescription>
  <TeacherSelect label="Cách chơi" value={data.mode} options={[["visual_compare","Chọn cột cao hơn bằng mắt"]]} onChange={v=>patch({mode:v})}/>
  <TeacherSelect label="Bối cảnh" value="mountain_garden" options={[["mountain_garden","Sân vườn Núi — Alpaca Bông và cột cờ"]]} onChange={()=>{}}/>
  {(data.heights??[]).map((n:number,i:number)=><TeacherNumber key={i} label={`Chiều cao cột ${i===0?'A':'B'} (tỉ lệ hình)`} value={n} min={2} max={8} onChange={v=>patch({heights:data.heights.map((old:number,j:number)=>i===j?v:old)})}/>)}
  <TeacherSelect label="Thứ tự hai cột" value={data.columnOrder} options={[["a_left","Cột A trái — B phải"],["b_left","Cột B trái — A phải"]]} onChange={v=>patch({columnOrder:v})}/>
  <FieldGroup className="rounded-lg border p-4"><p className="font-medium">Miền luyện tập</p>
   {(['min','max','minGap'] as const).map(key=><TeacherNumber key={key} label={key==='min'?'Chiều cao nhỏ nhất':key==='max'?'Chiều cao lớn nhất':'Độ chênh nhỏ nhất'} value={data.practiceRange?.[key]} min={2} max={key==='minGap'?6:8} onChange={v=>patch({practiceRange:{...data.practiceRange,[key]:v}})}/>)}
  </FieldGroup><FieldDescription>Đơn vị dựng hình không phải xăng-ti-mét. Hai chiều cao từ2–8, chênh ít nhất2; game thường dùng policy hai lượt chung. Chân đế không tính vào chiều cao cột.</FieldDescription>
 </FieldGroup>;
 if(profile==='B10')return <FieldGroup>
  <TeacherSelect label="Nhân vật thử thách" value={data.bossActorAssetId??ISLAND_BOSSES[0].assetId} options={ISLAND_BOSSES.map(b=>[b.assetId,b.nameVi])} onChange={v=>patch({bossActorAssetId:v})}/>
  <TeacherSelect label="Nguồn trò chơi của boss" value={data.bossSelection??'manual'} options={[["manual","10 cấu hình riêng (bản lịch sử)"],["published_region","Ngẫu nhiên 10 game đã xuất bản trong vùng đã chọn"]]} onChange={v=>patch({bossSelection:v})}/>
  {data.bossSelection==='published_region'?<>
   <TeacherSelect label="Dạng bài được đưa vào boss" value={Array.isArray(data.bossSourceProfiles)?'selected':'all'} options={[["all","Tất cả game đã xuất bản trong vùng"],["selected","Chọn các dạng bài bên dưới"]]} onChange={value=>{const next={...data};if(value==='all')delete next.bossSourceProfiles;else next.bossSourceProfiles=PHASE3_PROFILES.filter(p=>p[2]!=='review_manifest').map(p=>p[0]);onChange(next);}}/>
   {Array.isArray(data.bossSourceProfiles)&&<FieldGroup><FieldDescription>Giữ ít nhất 10 mẫu khác nhau. Chỉ những game cùng vùng/lớp đã xuất bản và thuộc các dạng được chọn mới vào boss.</FieldDescription>{data.bossSourceProfiles.map((id:string)=><Field key={id} className="flex-row items-center justify-between"><FieldLabel>{PHASE3_PROFILES.find(p=>p[0]===id)?.[1]??id}</FieldLabel><Button type="button" variant="outline" onClick={()=>patch({bossSourceProfiles:data.bossSourceProfiles.filter((key:string)=>key!==id)})}>Bỏ</Button></Field>)}<TeacherSelect label="Thêm dạng bài vào bộ chọn" value="" options={[["","Chọn dạng bài để thêm"],...PHASE3_PROFILES.filter(p=>p[2]!=='review_manifest'&&!data.bossSourceProfiles.includes(p[0])).map(p=>[p[0],p[1]] as Option)]} onChange={id=>{if(id)patch({bossSourceProfiles:[...data.bossSourceProfiles,id]});}}/></FieldGroup>}
   <PublishedBossPool regionId={data.bossRegionId} profiles={data.bossSourceProfiles}/>
  </>:<>
  <FieldDescription>Ra đúng 10 câu. Mỗi câu chọn dạng bài rồi sửa số, hình hoặc thời gian ngay bên dưới.</FieldDescription>
  {(data.questions??[]).map((question:Data,index:number)=>{
   const childProfile=question.profile??PHASE3_PROFILES.find(p=>p[2]==='task_variant'&&p[3]===question.mode)?.[0];
   const replace=(next:Data)=>patch({questions:data.questions.map((q:Data,i:number)=>i===index?next:q)});
   const childData=question.profile?question.gameplayData:question;
   let count=1;try{if(question.profile)count=compilePhase3('boss-child',PHASE3_PROFILES.find(p=>p[0]===question.profile)![2],childData).questions.length;}catch{/* Parent displays the validation error. */}
   return <FieldGroup key={index} className="rounded-lg border p-4"><p className="font-semibold">Câu {index+1}</p><TeacherSelect label="Dạng bài" value={childProfile??''} options={PHASE3_PROFILES.filter(p=>p[0]!=='B10').map(p=>[p[0],p[1]])} onChange={v=>replace({profile:v,gameplayData:phase3Default(v),questionIndex:0})}/>{childProfile&&<Phase3TeacherEditor profile={childProfile} data={childData} onChange={next=>replace(question.profile?{...question,gameplayData:next}:next)}/>} {question.profile&&count>1&&<TeacherSelect label="Câu dùng trong thử thách" value={question.questionIndex??0} options={Array.from({length:count},(_,i)=>[String(i),`Câu ${i+1}`] as Option)} onChange={v=>replace({...question,questionIndex:Number(v)})}/>}</FieldGroup>;
  })}</>}</FieldGroup>;
 if(/^R0[1-9]$/.test(profile))return <FieldGroup>
  <FieldDescription>Mini game Sông: thao tác thật trên vật đếm, cùng runtime preview và client. Cây lá và bè mới: sai trả mọi vật về vị trí ban đầu để làm lại; mẫu lịch sử giữ cách hoàn tác cũ.</FieldDescription>
  {['R04','R05','R06'].includes(profile)&&<TeacherSelect label="Cách minh họa" value={data.observationVersion===2?'2':'1'} options={[["2","Quan sát cây/khay mới"],["1","Minh họa theo hàng (lịch sử)"]]} onChange={v=>patch({observationVersion:Number(v)})}/>}
  {profile==='R04'&&<TeacherSelect label="Vật đếm trong khay" value={data.treeTokenAssetId??'leaf_particle'} options={RIVER_TREE_TOKENS.map(t=>[t.assetId,t.label] as const)} onChange={v=>patch({treeTokenAssetId:v})}/>}
  {profile==='R01'&&<TeacherSelect label="Cách thả vật" value={String(data.leafVersion??1)} options={[["3","Cây trên đảo — chọn/kéo ba thẻ số"],["2","Cây xanh trên đảo — ba thẻ số (cấu hình đã lưu)"],["1","Lá rời trong hai hàng (lịch sử)"]]} onChange={v=>patch({leafVersion:Number(v),...(v==='1'?{treeTokenAssetId:'leaf_particle'}:{})})}/>}
  {profile==='R01'&&[2,3].includes(data.leafVersion)&&<>
   <TeacherSelect label="Vật đếm trên cây" value={data.treeTokenAssetId??'leaf_particle'} options={RIVER_TREE_TOKENS.map(t=>[t.assetId,t.label] as const)} onChange={v=>patch({treeTokenAssetId:v})}/>
   <FieldDescription>Cây luôn có tán xanh trang trí. Đủ số vật riêng (lá vàng/lê/táo/dâu) được gắn trên tán theo lượng ban đầu; bé chạm từng vật để rơi xuống sông. Lời đề đổi theo vật chọn; bàn tay giơ ngón cái chấm số còn. Sai đưa tất cả vật về cây.</FieldDescription>
  </>}
  {profile==='R03'&&<TeacherSelect label="Cách thu hoạch" value={String(data.harvestVersion??1)} options={[["3","Táo trên tán — chọn/kéo ba thẻ số"],["2","Táo trên tán — ba thẻ số (cấu hình đã lưu)"],["1","Chọn táo theo hàng (lịch sử)"]]} onChange={v=>patch({harvestVersion:Number(v)})}/>}
  {profile==='R03'&&data.harvestVersion===3&&<FieldDescription>Chạm táo để Nene hứng; ba thẻ số có một đáp án đúng. Kéo vào ô khuyết hoặc chạm để bay vào. Chấm số điền biểu thức, không dùng nút bàn tay.</FieldDescription>}
  {profile==='R03'&&data.harvestVersion===2&&<FieldDescription>Đủ số táo treo trên tán xanh. Chạm từng quả: Nene đi tới và hứng vào rổ. Có thể hái tất cả; kéo hoặc chạm một trong ba thẻ số để điền ô trống. Sai trả toàn bộ táo lên cây để làm lại.</FieldDescription>}
  {['R08','R09'].includes(profile)&&<TeacherSelect label={profile==='R09'?'Miền số của đèn sen':'Miền số của khay quả'} value={data.maxQuantity??10} options={[["10","Trong 10"],["20","Trong 20"]]} onChange={v=>patch({maxQuantity:Number(v),...(v==='20'?{a:14,b:3}:{a:10,b:6})})}/>}
  {profile==='R09'&&<FieldDescription>Đèn sen hiện đủ trong cùng một view. Tự quan sát đèn trôi về bến, rồi chọn một trong ba số còn ở vịnh; không chạm từng đèn, không chuyển slide. Trong20 chỉ trừ không nhớ; mặc định14−3. Chọn sai giữ hai nhóm sau khi giao.</FieldDescription>}
  {profile==='R02'&&<TeacherSelect label="Cách ghép bè" value={data.raftVersion===2?'2':'1'} options={[["2","Chạm từng khúc trên bờ — ghép một bè"],["1","Chọn cả nhóm bè (lịch sử)"]]} onChange={v=>patch({raftVersion:Number(v),...(v==='1'?{groups:[2,2,2,2],a:8,b:4}:{})})}/>}
  {profile==='R02'&&data.raftVersion!==2?<FieldGroup>{(data.groups??[]).map((n:number,i:number)=><TeacherNumber key={i} label={`Bè ${i+1}: số khúc gỗ`} value={n} min={1} max={3} onChange={v=>{const groups=data.groups.map((old:number,j:number)=>i===j?v:old);patch({groups,a:groups.reduce((x:number,y:number)=>x+y,0)});}}/>)}</FieldGroup>:number('a','Lượng ban đầu',1,['R08','R09'].includes(profile)?(data.maxQuantity??10):10)}
  {profile==='R06'?<TeacherSelect label="Tình huống số không" value={data.zeroCase} options={[["all","Bớt hết — còn 0"],["none","Không bớt — vẫn còn như cũ"]]} onChange={v=>patch({zeroCase:v,b:v==='all'?data.a:0})}/>:number('b',profile==='R03'?'Lượng cần hái (bé tìm)':'Lượng bớt / thay đổi',0,data.a)}
  {profile==='R06'&&<Button type="button" variant="outline" onClick={()=>patch({b:data.zeroCase==='all'?data.a:0})}>Đồng bộ lượng bớt với tình huống</Button>}
  {profile==='R03'&&<FieldDescription>Trên cây phải còn {data.a-data.b} quả. Bé tự chọn số quả cần hái, không được hiện sẵn đáp án lượng hái.</FieldDescription>}
  {profile==='R04'&&<>{number('secondA','Bến phải: lượng ban đầu',1,10)}{number('secondB','Bến phải: lượng bớt',0,data.secondA)}</>}
  {profile==='R05'&&select('operatorTarget','Hành động trong tranh',[['-','Quả rơi khỏi cây — bớt'],['+','Quả được thêm vào — thêm']])}
  {profile==='R02'&&data.raftVersion===2&&<FieldDescription>Từng khúc gỗ trên bờ là một đơn vị. Bé có thể ghép bất kỳ lượng nào từ 0 đến toàn bộ số gỗ, chạm lại khúc trên bờ để hoàn tác. Nút hoàn thành (bàn tay giơ ngón cái) thả bè và chấm số gỗ còn trên bờ, kể cả chọn thiếu hoặc thừa.</FieldDescription>}
  {profile==='R02'&&data.raftVersion!==2&&<FieldDescription>Chạm cả bè để lấy cả nhóm gỗ. Tổng nhóm phải trong 10 và có cách lấy đúng lượng bớt; compiler kiểm tra trước khi lưu.</FieldDescription>}
 </FieldGroup>;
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
 if(profile.startsWith('M'))return <FieldGroup>{number('initial',profile==='M4'?'Số bạn trên thuyền lúc đầu':'Số bạn trên xe lúc đầu',0,data.maxPassengers)}{number('maxPassengers',profile==='M4'?'Thuyền chở tối đa bao nhiêu bạn?':'Xe chở tối đa bao nhiêu bạn?',5,profile==='M4'?10:20)}{(data.stops??[]).map((stop:Data,i:number)=><FieldGroup key={i} className="rounded-lg border p-4"><p className="font-medium">{profile==='M4'?'Bến cảng':'Trạm'} {i+1}</p><FieldGroup className="sm:grid sm:grid-cols-2">{(profile==='M1'?['on']:profile==='M2'?['off']:['off','on']).map(key=><TeacherNumber key={key} label={key==='off'?(profile==='M4'?'Số bạn xuống thuyền':'Số bạn xuống xe'):(profile==='M4'?'Số bạn lên thuyền':'Số bạn lên xe')} value={stop[key]} min={0} max={data.maxPassengers} onChange={v=>patch({stops:data.stops.map((s:Data,n:number)=>i===n?{...s,[key]:v}:s)})}/>)}</FieldGroup><Button type="button" variant="outline" disabled={data.stops.length<=1} onClick={()=>patch({stops:data.stops.filter((_:Data,n:number)=>n!==i)})}>{profile==='M4'?'Xóa bến':'Xóa trạm'}</Button></FieldGroup>)}<Button type="button" variant="outline" disabled={data.stops.length>=5} onClick={()=>patch({stops:[...data.stops,{off:0,on:0}]})}>{profile==='M4'?'Thêm bến':'Thêm trạm'}</Button></FieldGroup>;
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
   {profile==='S04'&&<><TeacherSelect label="Cách kể chuyện phép trừ" value={data.illustrationContext==='river_story'?'river_story':'classic'} options={[["classic","Bàn bánh (mẫu cũ)"],["river_story","Vịt mang bánh đi — ghép phép trừ"]]} onChange={v=>{const next={...data};delete next.illustrationContext;if(v==='river_story')Object.assign(next,{illustrationContext:v,storyVersion:4,activity:'recipe',answerSlot:'result',operandMax:10,tokenAsset:'life_square_cookie',op1:'-',mode:'expression_sub'});onChange(next);}}/>{data.illustrationContext==='river_story'&&data.storyVersion!==4&&<button type="button" onClick={()=>onChange({...data,storyVersion:4})}>Đổi sang NPC nhỏ cầm rổ</button>}<FieldDescription>Vịt cầm rổ có đủ bánh ban đầu, rồi tặng từng chiếc sang rổ của Rái Cá; bé chạm hoặc kéo thẻ phép tính đúng. Chạm rổ xem lại, chỉ một câu trong 10.</FieldDescription></>}
   {profile==='S03'&&!double&&<><TeacherSelect label="Cách minh họa phép trừ" value={data.illustrationContext==='river_take'?'river_take':'classic'} options={[["classic","Giỏ thiếu số (mẫu cũ)"],["river_take","Tặng táo cho Rái Cá — chạm hoặc kéo"]]} onChange={v=>{const next={...data};delete next.illustrationContext;if(v==='river_take')Object.assign(next,{illustrationContext:v,activity:'missing',answerSlot:'b',operandMax:10,tokenAsset:'tree_apple',op1:'-',mode:'missing_sub'});onChange(next);}}/><FieldDescription>Bé chạm từng quả hoặc kéo táo vào rổ Rái Cá đang cầm. Đủ số quả cần chuyển mới hiện thẻ chọn số đã lấy; táo giữ cùng cỡ. Chỉ một câu, trong 10.</FieldDescription></> }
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
