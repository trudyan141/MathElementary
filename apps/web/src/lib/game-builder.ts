import {defaultLife,validateLife} from '../../../../packages/shared-types/src/count-life-shapes';
import {defaultCategories,validateCategories,countOptions,CATEGORY_ASSETS} from '../../../../packages/shared-types/src/count-category';
import {defaultComposite,validateComposite} from '../../../../packages/shared-types/src/composite-shapes';
/** Authoring choices map to existing Canvas variants; no future mechanic is silently enabled. */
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
 {id:'boss',name:'Thử thách ba bước',group:'Tổng hợp',mechanic:'boss_review',level:3,description:'Một lượt gồm đếm nấm, phép cộng và so sánh hai số.'},
 {id:'sorting',name:'Sắp xếp số',group:'Số và thứ tự',mechanic:'sort',level:2,description:'Bé kéo các quả trứng vào tổ theo thứ tự từ bé đến lớn.'},
] as const;
export type BuilderValues={count:number;objectType:string;left:number;right:number;a:number;b:number;start:number;length:number;missing:number;shapes:string[]};
export const DEFAULT_BUILDER_VALUES:BuilderValues={count:5,objectType:'apple_red',left:6,right:4,a:3,b:2,start:2,length:5,missing:3,shapes:['circle','square']};
export function builderPayload(id:string,v:BuilderValues,extreme?:ExtremeData):Record<string,unknown>{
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
  return {targetCount:Number(v.count)||1,objectType:obj};
 }
 case 'compare-side':return {leftItemsCount:Number(v.left),rightItemsCount:Number(v.right)};
 case 'compare-sign':return {leftValue:Number(v.left),rightValue:Number(v.right)};
 case 'addition':return {initialCount:Number(v.a),addCount:Number(v.b)};
 case 'subtraction':return {initialCount:Number(v.a),removeCount:Number(v.b)};
 case 'story':return {bearPears:Number(v.a),hedgehogPears:Number(v.b),narrative:`Gấu có ${v.a} quả lê, Nhím có ${v.b} quả lê. Hai bạn có tất cả bao nhiêu quả lê?`};
 case 'number-line':{
  const seqLen=Math.min(20,Math.max(2,Number(v.length)||4));
  const start=Math.max(0,Number(v.start)||0);
  const missingIdx=Math.min(seqLen-1,Math.max(0,(Number(v.missing)||1)-1));
  const sequence=Array.from({length:seqLen},(_,i)=>i===missingIdx?null:start+i);
  const answer=start+missingIdx;
  return {sequence,options:[answer-1,answer,answer+1].filter(n=>n>=0&&n<=99)};
 }
 case 'sorting':{
  const seqLen=Math.min(6,Math.max(2,Number(v.length)||4));
  const start=Math.max(0,Number(v.start)||1);
  const sequence=Array.from({length:seqLen},(_,i)=>start+i);
  return {sequence,order:'asc'};
 }
 case 'shapes':{
  const shapes = Array.isArray(v.shapes) && v.shapes.length > 0 ? v.shapes : ['circle', 'square'];
  return {availableShapes:shapes,targetSlots:shapes.map(s=>'slot_'+s)};
 }
 case 'boss':return {steps:[{task:'count_mushrooms',count:Number(v.count)||3},{task:'addition_puzzle',formula:`${Number(v.a)||2} + ${Number(v.b)||2}`},{task:'compare_final',statement:`${Number(v.left)||5} ${sign} ${Number(v.right)||3}`} ]};
 default:throw Error('Dạng này chưa hỗ trợ biên soạn từ Admin.');
 }
}

export function inferTemplateId(mechanicType: string, payload: Record<string, unknown>): string {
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
  if (m === 'puzzle_gate' || m === 'shapes') return 'shapes';
  if (m === 'boss_review' || m === 'boss') return 'boss';
  return 'count';
}

export function extractBuilderValues(templateId: string, payload: Record<string, unknown>): BuilderValues {
  const v = { ...DEFAULT_BUILDER_VALUES };
  if (!payload) return v;
  if (payload.targetCount !== undefined) v.count = Number(payload.targetCount) || 5;
  if (payload.objectType) {
    let obj = String(payload.objectType);
    if (obj === 'acorn') obj = 'acorn_gold';
    if (obj === 'apple') obj = 'apple_red';
    v.objectType = obj;
  }
  if (payload.leftItemsCount !== undefined) v.left = Number(payload.leftItemsCount) || 6;
  if (payload.rightItemsCount !== undefined) v.right = Number(payload.rightItemsCount) || 4;
  if (payload.leftValue !== undefined) v.left = Number(payload.leftValue) || 6;
  if (payload.rightValue !== undefined) v.right = Number(payload.rightValue) || 4;
  if (payload.initialCount !== undefined) v.a = Number(payload.initialCount) || 3;
  if (payload.addCount !== undefined) v.b = Number(payload.addCount) || 2;
  if (payload.removeCount !== undefined) v.b = Number(payload.removeCount) || 2;
  if (payload.bearPears !== undefined) v.a = Number(payload.bearPears) || 3;
  if (payload.hedgehogPears !== undefined) v.b = Number(payload.hedgehogPears) || 2;
  if (Array.isArray(payload.sequence)) {
    v.length = payload.sequence.length;
    const firstNumIdx = payload.sequence.findIndex((x: unknown) => typeof x === 'number');
    if (firstNumIdx !== -1) {
      v.start = (payload.sequence[firstNumIdx] as number) - firstNumIdx;
    }
    const missingIdx = payload.sequence.indexOf(null);
    v.missing = missingIdx !== -1 ? missingIdx + 1 : 1;
  }
  if (Array.isArray(payload.availableShapes)) {
    v.shapes = [...(payload.availableShapes as string[])];
  }
  return v;
}

export function builderError(message:string){const errors:Record<string,string>={
 'ADMIN_SCHEMA_OUT_OF_DATE':'Cơ sở dữ liệu Admin chưa chạy migration gameplay mới. Founder cần chạy `pnpm --filter @math-for-kids/web db:migrate` trên môi trường đang dùng, sau đó thử tạo game lại.',
 'ADMIN_CATALOG_OUT_OF_SYNC':'Danh mục vùng/lớp chưa được seed theo gameplay hiện tại. Founder cần chạy migration và `pnpm --filter @math-for-kids/web db:seed:phase2` trên môi trường đang dùng.',
 'GAME_PLACEMENT_CONFLICT':'Thứ tự trạm vừa thay đổi. Tải lại kho game rồi thử tạo lại.',
 'GAME_CREATE_FAILED':'Server không tạo được game. Mã lỗi: GAME_CREATE_FAILED. Gửi mã này kèm thời điểm lỗi để đối chiếu log an toàn.',
 'Result must be 0–10':'Kết quả phải từ 0 đến 10. Kiểm tra số thêm vào hoặc số lấy bớt.',
 'Story sum exceeds 10':'Tổng số quả lê phải từ 0 đến 10.',
 'Sequence must advance by one':'Dãy số phải tăng từng đơn vị và nằm trong phạm vi 0–10.',
 'Invalid number sequence':'Chọn đúng một ô trống trong dãy số.',
 'Invalid shape puzzle':'Chọn ít nhất một hình để bé ghép vào ô.',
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
