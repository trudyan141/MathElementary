import {CITY_PROFILES} from '../../../../packages/shared-types/src/shape-city-games';
import {numberLineOptions} from '../../../../packages/shared-types/src/content-runtime';
import {PHASE3_PROFILES,phase3Default} from '../../../../packages/shared-types/src/phase3-games';
import {defaultLife,validateLife} from '../../../../packages/shared-types/src/count-life-shapes';
import {defaultCategories,validateCategories,countOptions,CATEGORY_ASSETS} from '../../../../packages/shared-types/src/count-category';
import {defaultComposite,validateComposite} from '../../../../packages/shared-types/src/composite-shapes';
/** Legacy choices retain their IDs; Phase 3 choices explicitly opt in to versioned contracts. */
import {extremeForTemplate,extremePayload} from './extreme-builder';
import type {ExtremeData} from '../../../../packages/shared-types/src/select-extreme';
import {defaultMatchGroups,validateMatchGroups,type MatchGroupsData} from '../../../../packages/shared-types/src/match-groups';
import {defaultPictureSums,validatePictureSums} from '../../../../packages/shared-types/src/picture-sums';
export const GAME_TEMPLATES = [
 {id:'count',name:'Chạm để đếm',group:'Số và thứ tự',mechanic:'tap_count',level:1,description:'Bé chạm từng quả táo hoặc quả sồi để đếm.'},
 {id:'largest',name:'Số lớn nhất / Rổ nhiều nhất',group:'So sánh',mechanic:'select_extreme',level:1,description:'Bé chọn số lớn nhất trong dãy hoặc rổ có nhiều đồ vật nhất.'},
 {id:'smallest',name:'Số bé nhất / Rổ ít nhất',group:'So sánh',mechanic:'select_extreme',level:1,description:'Bé chọn số bé nhất trong dãy hoặc rổ có ít đồ vật nhất, có thể có rổ rỗng.'},
 {id:'number-line',name:'Tìm số còn thiếu',group:'Số và thứ tự',mechanic:'number_line',level:2,description:'Bé tìm số bị khuyết trong một dãy tăng dần.'},
 {id:'compare-side',name:'So sánh hai nhóm đồ vật',group:'So sánh',mechanic:'compare_balance',level:1,description:'Bé chọn nhóm có nhiều đồ vật hơn. Hai nhóm cần khác số lượng.'},
 {id:'compare-sign',name:'Chọn dấu lớn, bé hoặc bằng',group:'So sánh',mechanic:'compare_balance',level:2,description:'Bé chọn dấu >, < hoặc = cho hai số.'},
 {id:'addition',name:'Kéo thả — phép cộng',group:'Phép tính',mechanic:'drag_drop',level:2,description:'Bé gộp thêm đồ vật và chọn kết quả phép cộng.'},
 {id:'subtraction',name:'Kéo thả — phép trừ',group:'Phép tính',mechanic:'drag_drop',level:2,description:'Bé lấy bớt đồ vật và chọn số còn lại.'},
 {id:'story',name:'Toán qua câu chuyện',group:'Phép tính',mechanic:'compare_balance',level:3,description:'Bé nghe chuyện về Gấu và Nhím rồi tìm tổng số quả lê.'},
 {id:'categories',name:'Kiểm kê giỏ quà',group:'Số và thứ tự',mechanic:'count_by_category',level:1,description:'Đếm riêng 2–3 loại vật, tự đánh dấu từng vật và chọn số cho từng ô.'},
 {id:'match-groups',name:'Nối nhóm với số',group:'Số và thứ tự',mechanic:'match_groups',level:1,description:'Bé đếm từng nhóm đồ vật rồi chạm nhóm và thẻ số đúng để nối.'},
 {id:'life-shapes',name:'Tìm hình quanh mình',group:'Hình học',mechanic:'count_life_shapes',level:1,description:'Đếm đồ vật đời sống có hình vuông, tròn hoặc loại hình đã chọn.'},
 {id:'picture-sums',name:'Nối tổng bằng hình',group:'Phép tính',mechanic:'match_picture_sum',level:1,description:'Tính tổng hai nhóm hình rồi chạm kết quả tương ứng.'},
 {id:'composite',name:'Thám tử hình ghép',group:'Hình học',mechanic:'count_composite',level:2,description:'Đếm tam giác, vuông, chữ nhật và ngũ giác trong sơ đồ, kể cả hình ghép lớn.'},
 {id:'shapes',name:'Ghép hình vào ô',group:'Hình học',mechanic:'puzzle_gate',level:1,description:'Bé kéo hình tròn, vuông, tam giác hoặc chữ nhật vào đúng ô.'},
 {id:'city-gate',name:'Biển báo cổng thành',group:'Hình học',mechanic:'puzzle_gate',level:1,description:'Ghép hai biển hình vào cánh cổng thành phố. Ghép đủ thì cổng mở; mẫu HK01 dùng tròn và tam giác.'},
 {id:'city-missing',name:'Cánh cửa cuối phố — thiếu một hình',group:'Hình học',mechanic:'puzzle_gate',level:2,description:'Một khe còn thiếu, chọn đúng trong bốn hình rồi mở cổng.'},
 {id:'boss',name:'Thử thách ba bước',group:'Tổng hợp',mechanic:'boss_review',level:3,description:'Một lượt gồm đếm nấm, phép cộng và so sánh hai số.'},
 {id:'sorting',name:'Sắp xếp số',group:'Số và thứ tự',mechanic:'sort',level:2,description:'Bé kéo các quả trứng vào tổ theo thứ tự tăng dần hoặc giảm dần.'},
...PHASE3_PROFILES.map(([id,name,mechanic])=>({id,name,mechanic,group:id.startsWith('castle-')?'Thời gian':id.startsWith('mountain-')?'Đo lường':CITY_PROFILES.some(p=>p[0]===id)?'Hình học':'Phase 3 — '+id[0],level:id==='B10'?3:2,description:id.startsWith('castle-')?'Trò Lâu Đài có cấu hình giờ/ngày, thao tác thật và preview chung với client.':id==='mountain-pole-compare'?'So hai cột cùng mặt sàn, giúp Alpaca Bông treo cờ; không đọc số đo.':id==='mountain-plank-compare'?'So hai ván bằng mắt, giúp Alpaca Bông chuẩn bị cầu; không đọc số đo.':'Game Phase 3 có cấu hình manual, preview và chơi lại.'})),
] as const;
export type BuilderValues={count:number;objectType:string;left:number;right:number;a:number;b:number;start:number;length:number;missing:number;missingPositions?:number[];shapes:string[];sortOrder:"asc"|"desc";sequenceText:string;answerAfterCounting:boolean;sideTarget:"max"|"min";riverGiftVersion?:number;subtractionContext?:"classic"|"river_gift"};
export const DEFAULT_BUILDER_VALUES:BuilderValues={count:5,objectType:'apple_red',left:6,right:4,a:3,b:2,start:2,length:5,missing:3,shapes:['circle','square'],sortOrder:'asc',sequenceText:'',answerAfterCounting:false,sideTarget:'max',subtractionContext:'classic',riverGiftVersion:2};
export function templateBuilderValues(id:string):BuilderValues{return {...DEFAULT_BUILDER_VALUES,shapes:id==='city-missing'?['rectangle']:id==='city-gate'?['circle','triangle']:[...DEFAULT_BUILDER_VALUES.shapes]};}
const numberOr=(value:unknown,fallback:number)=>value!==undefined&&value!==null&&value!==''&&Number.isFinite(Number(value))?Number(value):fallback;
export function builderPayload(id:string,v:BuilderValues,extreme?:ExtremeData):Record<string,unknown>{
 if(PHASE3_PROFILES.some(p=>p[0]===id))return phase3Default(id);
 const sign=v.left>v.right?'>':v.left<v.right?'<':'=';
 switch(id){
 case 'categories':return validateCategories(defaultCategories()) as unknown as Record<string,unknown>;
 case 'match-groups':return validateMatchGroups(defaultMatchGroups()) as unknown as Record<string,unknown>;
 case 'picture-sums':return validatePictureSums(defaultPictureSums()) as unknown as Record<string,unknown>;
 case 'life-shapes':return validateLife(defaultLife()) as unknown as Record<string,unknown>;
 case 'composite':return validateComposite(defaultComposite()) as unknown as Record<string,unknown>;
 case 'largest':case 'smallest':return extremePayload({... (extreme||extremeForTemplate(id)),target:id==='smallest'?'min':'max'});
 case 'count':{
  let obj = v.objectType || 'apple_red';
  if (obj === 'apple') obj = 'apple_red';
  if (obj === 'acorn') obj = 'acorn_gold';
  return {targetCount:Number(v.count)||1,objectType:obj,...(v.answerAfterCounting?{countVersion:2,countMode:'choose'}:{})};
 }
 case 'compare-side':return {leftItemsCount:Number(v.left),rightItemsCount:Number(v.right),...(v.sideTarget==='min'?{compareVersion:2,sideTarget:'min'}:{})};
 case 'compare-sign':return {leftValue:Number(v.left),rightValue:Number(v.right)};
 case 'addition':return {initialCount:Number(v.a),addCount:Number(v.b)};
 case 'subtraction':return {initialCount:Number(v.a),removeCount:Number(v.b),...(v.subtractionContext==='river_gift'?{deliveryContext:'river_gift',deliveryVersion:v.riverGiftVersion??2}:{})};
 case 'story':return {bearPears:Number(v.a),hedgehogPears:Number(v.b),narrative:`Gấu có ${v.a} quả lê, Nhím có ${v.b} quả lê. Hai bạn có tất cả bao nhiêu quả lê?`};
 case 'number-line':{
  const seqLen=Math.min(20,Math.max(2,Number(v.length)||4));
  const start=Math.max(0,Number(v.start)||0);
  const missingIdx=Math.min(seqLen-1,Math.max(0,(Number(v.missing)||1)-1));
  const positions=v.missingPositions??[missingIdx+1];
  const sequence=Array.from({length:seqLen},(_,i)=>positions.includes(i+1)?null:start+i);
  return {sequence,options:numberLineOptions(start+Math.min(...positions)-1)};
 }
 case 'sorting':{
  const seqLen=Math.min(6,Math.max(2,Number(v.length)||4));
  const start=Math.max(0,numberOr(v.start,1));
  const sequence=v.sequenceText.trim()?v.sequenceText.split(',').map(x=>Number(x.trim())):Array.from({length:seqLen},(_,i)=>start+i);
  return {sequence,order:v.sortOrder,...(v.sortOrder==='desc'?{sortVersion:2}:{})};
 }
 case 'shapes':case 'city-gate':case 'city-missing':{
  const shapes = Array.isArray(v.shapes) && v.shapes.length > 0 ? v.shapes : ['circle', 'square'];
  return {availableShapes:['city-gate','city-missing'].includes(id)?['circle','square','triangle','rectangle']:shapes,targetSlots:shapes.map(s=>'slot_'+s),...(['city-gate','city-missing'].includes(id)?{puzzlePresentation:id==='city-gate'?'city_gate':'city_missing',puzzleVersion:1}:{})};
 }
 case 'boss':return {steps:[{task:'count_mushrooms',count:numberOr(v.count,3)},{task:'addition_puzzle',formula:`${numberOr(v.a,2)} + ${numberOr(v.b,2)}`},{task:'compare_final',statement:`${numberOr(v.left,5)} ${sign} ${numberOr(v.right,3)}`} ]};
 default:throw Error('Dạng này chưa hỗ trợ biên soạn từ Admin.');
 }
}

export function inferTemplateId(mechanicType: string, payload: Record<string, unknown>): string {
  if(PHASE3_PROFILES.some(p=>p[0]===payload.profile&&p[2]===mechanicType))return String(payload.profile);
  const m = (mechanicType || '').toLowerCase().trim();
  if(m==='count_by_category')return 'categories';
  if(m==='match_groups')return 'match-groups';
  if(m==='match_picture_sum')return 'picture-sums';
  if(m==='count_life_shapes')return 'life-shapes';
  if(m==='count_composite')return 'composite';
  if(m==='select_extreme')return payload.target==='min'?'smallest':'largest';
  if (m === 'tap_count' || m === 'count') return 'count';
  if (m === 'number_line' || m === 'number-line') return 'number-line';
  if (m === 'sort' || m === 'sorting') return 'sorting';
  if (m === 'drag_drop' || m === 'addition' || m === 'subtraction') {
    return payload?.removeCount !== undefined ? 'subtraction' : 'addition';
  }
  if (m === 'compare_balance' || m === 'compare-side' || m === 'compare-sign' || m === 'story') {
    if (payload?.bearPears !== undefined) return 'story';
    if (payload?.leftItemsCount !== undefined) return 'compare-side';
    return 'compare-sign';
  }
  if (m === 'puzzle_gate' || m === 'shapes') return payload.puzzlePresentation==='city_missing'?'city-missing':payload.puzzlePresentation==='city_gate'?'city-gate':'shapes';
  if (m === 'boss_review' || m === 'boss') return 'boss';
  return 'unsupported';
}

export function extractBuilderValues(templateId: string, payload: Record<string, unknown>): BuilderValues {
  const v = { ...DEFAULT_BUILDER_VALUES };
  if (!payload) return v;
  v.answerAfterCounting=payload.countVersion===2&&payload.countMode==='choose';v.sideTarget=payload.compareVersion===2&&payload.sideTarget==='min'?'min':'max';
  if (payload.targetCount !== undefined) v.count = numberOr(payload.targetCount,5);
  if (payload.objectType) {
    let obj = String(payload.objectType);
    if (obj === 'acorn') obj = 'acorn_gold';
    if (obj === 'apple') obj = 'apple_red';
    v.objectType = obj;
  }
  if (payload.leftItemsCount !== undefined) v.left = numberOr(payload.leftItemsCount,6);
  if (payload.rightItemsCount !== undefined) v.right = numberOr(payload.rightItemsCount,4);
  if (payload.leftValue !== undefined) v.left = numberOr(payload.leftValue,6);
  if (payload.rightValue !== undefined) v.right = numberOr(payload.rightValue,4);
  v.riverGiftVersion=payload.deliveryContext==='river_gift'&&payload.deliveryVersion!==2?1:2;
  v.subtractionContext=payload.deliveryContext==='river_gift'?'river_gift':'classic';
  if (payload.initialCount !== undefined) v.a = numberOr(payload.initialCount,3);
  if (payload.addCount !== undefined) v.b = numberOr(payload.addCount,2);
  if (payload.removeCount !== undefined) v.b = numberOr(payload.removeCount,2);
  if (payload.bearPears !== undefined) v.a = numberOr(payload.bearPears,3);
  if (payload.hedgehogPears !== undefined) v.b = numberOr(payload.hedgehogPears,2);
  if((templateId==='addition'||templateId==='subtraction')&&typeof payload.formula==='string'){
    const match=/^(\d+)\s*([+−-])\s*(\d+)/.exec(payload.formula);
    if(match){v.a=Number(match[1]);v.b=Number(match[3]);}
  }
  if(templateId==='boss'&&Array.isArray(payload.steps)){
    for(const raw of payload.steps){
      const step=raw as Record<string,unknown>;
      if(step.task==='count_mushrooms')v.count=numberOr(step.count??step.answer,v.count);
      if(step.task==='addition_puzzle'){
        const match=/^(\d+)\s*\+\s*(\d+)/.exec(String(step.formula??''));
        if(match){v.a=Number(match[1]);v.b=Number(match[2]);}
      }
      if(step.task==='compare_final'){
        const match=/^(\d+)\s*[><=]\s*(\d+)/.exec(String(step.statement??''));
        if(match){v.left=Number(match[1]);v.right=Number(match[2]);}
      }
    }
  }
  if (Array.isArray(payload.sequence)) {
    v.length = payload.sequence.length;
    const firstNumIdx = payload.sequence.findIndex((x: unknown) => typeof x === 'number');
    if (firstNumIdx !== -1) {
      v.start = (payload.sequence[firstNumIdx] as number) - firstNumIdx;
    }
    const missingIdx = payload.sequence.indexOf(null);
    v.missing = missingIdx !== -1 ? missingIdx + 1 : 1;
    v.missingPositions=payload.sequence.flatMap((n:unknown,i:number)=>n===null?[i+1]:[]);
  }
  if(templateId==='sorting'){if(Array.isArray(payload.sequence))v.start=Math.min(...payload.sequence as number[]);v.sortOrder=payload.sortVersion===2&&payload.order==='desc'?'desc':'asc';if(Array.isArray(payload.sequence))v.sequenceText=payload.sequence.join(',');}
  if (Array.isArray(payload.availableShapes)) {
    v.shapes = ['city-gate','city-missing'].includes(templateId)&&Array.isArray(payload.targetSlots)?(payload.targetSlots as string[]).map(s=>s.replace(/^slot_/,'')):[...(payload.availableShapes as string[])];
  }
  return v;
}

/** Editing metadata must not regenerate an authored puzzle or erase unsupported fields. */
export function preserveBuilderPayload(templateId:string,values:BuilderValues,original:Record<string,unknown>,generated:Record<string,unknown>):Record<string,unknown>{
  const old=extractBuilderValues(templateId,original);
  const fields:Record<string,(keyof BuilderValues)[]>={count:['count','objectType','answerAfterCounting'],'compare-side':['left','right','sideTarget'],'compare-sign':['left','right'],addition:['a','b'],subtraction:['a','b','subtractionContext','riverGiftVersion'],story:['a','b'],'number-line':['start','length','missing','missingPositions'],sorting:['start','length','sortOrder','sequenceText'],shapes:['shapes'],'city-gate':['shapes'],'city-missing':['shapes'],boss:['count','a','b','left','right']};
  const owned=fields[templateId];
  if(!owned){
    const next={...original,...generated};
    if(templateId==='composite'&&!Object.hasOwn(generated,'markingMode'))delete next.markingMode;
    return next;
  }
  const changed=(key:keyof BuilderValues)=>JSON.stringify(values[key])!==JSON.stringify(old[key]);
  if(!owned.some(changed))return {...original};
  if(templateId==='boss'&&Array.isArray(original.steps)){
    const steps=original.steps.map(raw=>{
      const step={...(raw as Record<string,unknown>)};
      if(step.task==='count_mushrooms'&&changed('count')){step.count=values.count;delete step.answer;}
      if(step.task==='addition_puzzle'&&(changed('a')||changed('b'))){step.formula=`${values.a} + ${values.b}`;delete step.answer;}
      if(step.task==='compare_final'&&(changed('left')||changed('right'))){step.statement=`${values.left} ${values.left>values.right?'>':values.left<values.right?'<':'='} ${values.right}`;delete step.answer;}
      return step;
    });
    return {...original,steps};
  }
  const next={...original,...generated};
  if(templateId==='count'&&!values.answerAfterCounting){delete next.countMode;delete next.countVersion;}
  if(templateId==='compare-side'&&values.sideTarget==='max'){delete next.sideTarget;delete next.compareVersion;}
  if(templateId==='subtraction'&&values.subtractionContext!=='river_gift'){delete next.deliveryContext;delete next.deliveryVersion;}
  if(templateId==='sorting'&&values.sortOrder==='asc')delete next.sortVersion;
  if(templateId==='count'&&changed('count')){delete next.spawnPositions;next.spawnCount=values.count;}
  if(templateId==='addition'||templateId==='subtraction'){delete next.formula;delete next.correctNumber;}
  if(templateId==='compare-side'||templateId==='compare-sign')delete next.expectedAnswer;
  if(templateId==='compare-side'){delete next.leftValue;delete next.rightValue;}
  return next;
}

export function builderError(message:string){const errors:Record<string,string>={
 'ADMIN_SCHEMA_OUT_OF_DATE':'Cơ sở dữ liệu Admin chưa chạy migration gameplay mới. Founder cần chạy `pnpm --filter @math-for-kids/web db:migrate` trên môi trường đang dùng, sau đó thử tạo game lại.',
 'ADMIN_CATALOG_OUT_OF_SYNC':'Danh mục vùng/lớp chưa được seed theo gameplay hiện tại. Founder cần chạy migration và `pnpm --filter @math-for-kids/web db:seed:phase2` trên môi trường đang dùng.',
 'GAME_PLACEMENT_CONFLICT':'Thứ tự trạm vừa thay đổi. Tải lại kho game rồi thử tạo lại.',
 'GAME_CREATE_FAILED':'Server không tạo được game. Mã lỗi: GAME_CREATE_FAILED. Gửi mã này kèm thời điểm lỗi để đối chiếu log an toàn.',
 'Result must be 0–10':'Kết quả phải từ 0 đến 10. Kiểm tra số thêm vào hoặc số lấy bớt.',
 'Story sum exceeds 10':'Tổng số quả lê phải từ 0 đến 10.',
 'Sequence must advance by one':'Dãy số phải tăng từng đơn vị và nằm trong phạm vi 0–99.',
 'Invalid number sequence':'Chọn ít nhất một ô trống và giữ ít nhất một đá có số; dãy gồm 2–20 số liên tiếp trong khoảng 0–99.',
 'Invalid shape puzzle':'Chọn ít nhất một hình để bé ghép vào ô.',
 'Sort sequence must be consecutive':'Các số trên trứng phải liên tiếp từng đơn vị, ví dụ 2, 3, 4 hoặc 4, 3, 2. Hãy chọn lại số nhỏ nhất và số lượng trứng.',
 'Invalid sort sequence':'Dãy số cần sắp xếp phải từ 2 đến 6 số nguyên và không trùng lặp.',
 'Count/object unsupported':'Số đồ vật cần đếm phải từ 1 đến 10.',
 'Visual side comparison cannot have equal counts':'Hai nhóm đồ vật cần khác số lượng để bé chọn nhóm nhiều hơn.',
 'Boss result exceeds range':'Kết quả phép cộng trong thử thách phải từ 0 đến 10.',
};return errors[message]||message;}

export interface HeuristicParseResult {
  templateId: string;
  values: Partial<BuilderValues>;
  targetSkillId: string;
  topicNumber: number;
  gameplayData?:Record<string,unknown>;
}

export function isCategoryQuestion(raw:string){
 const text=raw.toLowerCase();if(/(?:tất cả|tổng|cộng|gộp|thêm|bớt|phép tính|(?:lớn|nhiều|bé|nhỏ|ít) nhất|[+−])/.test(text))return false;
 const names=['táo','cà rốt','dâu','lê','nấm','bánh','thìa'];
 return /(?:từng loại|mỗi loại|kiểm kê|đếm riêng)/.test(text)||names.filter(n=>text.includes(n)).length>=2&&/(?:có|đếm|bao nhiêu|số lượng)/.test(text);
}
export function isLifeShapeQuestion(raw:string){
 const text=raw.toLowerCase();return /(?:đếm|bao nhiêu|số lượng)/.test(text)&&/(?:đồ vật|các vật|vật dụng|đồ dùng)/.test(text)&&/(?:hình vuông|hình tròn|hình chữ nhật|hình tam giác)/.test(text)&&!/(?:hình ghép|trong sơ đồ|đếm các hình)/.test(text);
}
export function parseMathQuestionHeuristic(rawText: string): HeuristicParseResult | null {
  if (!rawText || typeof rawText !== 'string') return null;
  const text = rawText.toLowerCase();

  if(isCategoryQuestion(text)){
   if(/(?:bánh|thìa)/.test(text))return null;
   const labels=['táo','cà rốt','dâu','lê','nấm'];
   const groups=CATEGORY_ASSETS.flatMap((a,i)=>{
    if(!text.includes(labels[i]))return [];
    const matches=Array.from(text.matchAll(new RegExp('(?:^|[^0-9])([0-9]{1,2})\\s*(?:quả|củ|cây)?\\s*'+labels[i]+'(?![\\p{L}])','gu')));
    const match=matches.length===1?matches[0]:null;
    if(!match)return [{groupId:'group_'+i,assetId:a.assetId,count:NaN,options:[],range:{min:0,max:10}}];
    const count=Number(match[1]);return [{groupId:'group_'+i,assetId:a.assetId,count,options:countOptions(count),range:{min:0,max:10}}];
   });
   try{return {templateId:'categories',values:{},targetSkillId:'',topicNumber:0,gameplayData:validateCategories({groups,layout:'mixed',layoutSeed:1}) as unknown as Record<string,unknown>};}catch{return null;}
  }

  // Recognize extrema before generic sequences/counting; missing visual counts need review.
  const maximum=/(?:lớn|nhiều) nhất/.test(text),minimum=/(?:bé|nhỏ|ít) nhất/.test(text);
  if(maximum&&minimum)return null;
  if(maximum||minimum){
    const list=/(?:các số|dãy số|số sau)\s*[:：]?\s*((?:\d{1,2}\s*[,;]\s*){2,5}\d{1,2})(?!\d)/.exec(text);
    if(!list||/^\s*[,;]\s*\d/.test(text.slice(list.index+list[0].length)))return null;
    const values=list[1].split(/[,;]/).map(x=>Number(x.trim()));
    const data:ExtremeData={target:minimum?'min':'max',presentation:'numbers',options:values.map((value,i)=>({optionId:'option_'+(i+1),value})),tiePolicy:'unique',range:{min:0,max:99}};
    return {templateId:minimum?'smallest':'largest',values:{},targetSkillId:'',topicNumber:0,gameplayData:extremePayload(data)};
  }

  if(/(?:tam giác|ngũ giác|hình vuông|hình chữ nhật)/.test(text)&&/(?:đếm|bao nhiêu|trong (?:hình|sơ đồ)|hình ghép)/.test(text))return null;
  if(isLifeShapeQuestion(text))return null;
  if(/(?:hình vuông|hình tròn|hình chữ nhật|hình tam giác)/.test(text)&&/(?:đếm|bao nhiêu|đồ vật|vật hình)/.test(text))return null;

  // 1. Phép cộng: "4 + 5" hoặc "phép tính 4 + 5"
  const addMatch = text.match(/(?:phép tính\s*)?(\d+)\s*\+\s*(\d+)/);
  if (addMatch) {
    const a = parseInt(addMatch[1], 10);
    const b = parseInt(addMatch[2], 10);
    if (!isNaN(a) && !isNaN(b) && a >= 0 && b >= 0 && a + b <= 20) {
      return {
        templateId: 'addition',
        values: { a, b },
        targetSkillId: a + b <= 10 ? 'add_within_10' : 'add_within_20',
        topicNumber: 3,
      };
    }
  }

  // 2. Phép trừ: "9 - 4" hoặc "phép tính 9 - 4"
  const subMatch = text.match(/(?:phép tính\s*)?(\d+)\s*-\s*(\d+)/);
  if (subMatch) {
    const a = parseInt(subMatch[1], 10);
    const b = parseInt(subMatch[2], 10);
    if (!isNaN(a) && !isNaN(b) && a >= b && a <= 20) {
      return {
        templateId: 'subtraction',
        values: { a, b },
        targetSkillId: a <= 10 ? 'sub_within_10' : 'sub_within_20',
        topicNumber: 4,
      };
    }
  }

  // 3. So sánh: "so sánh", "lớn hơn", "bé hơn" hoặc "4 > 3", "4 ... 5"
  const compMatch = text.match(/(\d+)\s*(?:[><=]|điền dấu|\.{2,})\s*(\d+)/);
  if (compMatch) {
    const left = parseInt(compMatch[1], 10);
    const right = parseInt(compMatch[2], 10);
    if (!isNaN(left) && !isNaN(right) && left <= 20 && right <= 20) {
      return {
        templateId: 'compare-sign',
        values: { left, right },
        targetSkillId: 'compare_0_10',
        topicNumber: 1,
      };
    }
  }

  // 4. Đếm số: "đếm", "có bao nhiêu"
  const countMatch = text.match(/(?:có\s+bao\s+nhiêu|đếm\s+số|đếm\s+được)\s*.*?(\d+)?/);
  if (countMatch || text.includes('đếm')) {
    const numMatch = text.match(/(\d+)/);
    const count = numMatch ? Math.min(10, Math.max(1, parseInt(numMatch[1], 10))) : 5;
    return {
      templateId: 'count',
      values: { count, objectType: 'apple_red' },
      targetSkillId: 'count_0_10',
      topicNumber: 1,
    };
  }

  // 5. Trục số / Dãy số khuyết
  if (text.includes('dãy số') || text.includes('số còn thiếu') || text.includes('trục số')) {
    return {
      templateId: 'number-line',
      values: { start: 1, length: 5, missing: 3 },
      targetSkillId: 'count_0_10',
      topicNumber: 1,
    };
  }

  if(/(?:cổng thành|biển báo)/.test(text)&&/(?:ghép|kéo|đặt)/.test(text)){
    const names=[['circle','hình tròn'],['square','hình vuông'],['triangle','hình tam giác'],['rectangle','hình chữ nhật']];
    const shapes=names.filter(([,name])=>text.includes(name)).map(([id])=>id);
    if(!shapes.length||shapes.length>2)return null;
    return {templateId:'city-gate',values:{shapes},targetSkillId:'',topicNumber:0};
  }

  // 6. Hình học: "hình tròn", "hình vuông", "hình tam giác", "hình chữ nhật"
  if (text.includes('hình tròn') || text.includes('hình vuông') || text.includes('hình tam giác') || text.includes('hình chữ nhật')) {
    return {
      templateId: 'shapes',
      values: { shapes: ['circle', 'square'] },
      targetSkillId: 'shapes_identify',
      topicNumber: 2,
    };
  }

  // 7. Sắp xếp dãy số theo thứ tự
  if (text.includes('sắp xếp') || text.includes('thứ tự') || text.includes('bé đến lớn') || text.includes('tăng dần') || text.includes('thứ tự từ')) {
    const nums = (text.match(/\d+/g) || []).map(n => parseInt(n, 10)).filter(n => !isNaN(n) && n <= 20);
    const start = nums.length > 0 ? Math.min(...nums) : 1;
    const length = nums.length >= 2 ? Math.min(6, nums.length) : 4;
    return {
      templateId: 'sorting',
      values: { start, length },
      targetSkillId: 'count_0_10',
      topicNumber: 1,
    };
  }

  return null;
}
