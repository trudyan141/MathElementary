/** Authoring choices map to existing Canvas variants; no future mechanic is silently enabled. */
export const GAME_TEMPLATES = [
 {id:'count',name:'Chạm để đếm',group:'Số và thứ tự',mechanic:'tap_count',level:1,description:'Bé chạm từng quả táo hoặc quả sồi để đếm.'},
 {id:'number-line',name:'Tìm số còn thiếu',group:'Số và thứ tự',mechanic:'number_line',level:2,description:'Bé tìm số bị khuyết trong một dãy tăng dần.'},
 {id:'compare-side',name:'So sánh hai nhóm đồ vật',group:'So sánh',mechanic:'compare_balance',level:1,description:'Bé chọn nhóm có nhiều đồ vật hơn. Hai nhóm cần khác số lượng.'},
 {id:'compare-sign',name:'Chọn dấu lớn, bé hoặc bằng',group:'So sánh',mechanic:'compare_balance',level:2,description:'Bé chọn dấu >, < hoặc = cho hai số.'},
 {id:'addition',name:'Kéo thả — phép cộng',group:'Phép tính',mechanic:'drag_drop',level:2,description:'Bé gộp thêm đồ vật và chọn kết quả phép cộng.'},
 {id:'subtraction',name:'Kéo thả — phép trừ',group:'Phép tính',mechanic:'drag_drop',level:2,description:'Bé lấy bớt đồ vật và chọn số còn lại.'},
 {id:'story',name:'Toán qua câu chuyện',group:'Phép tính',mechanic:'compare_balance',level:3,description:'Bé nghe chuyện về Gấu và Nhím rồi tìm tổng số quả lê.'},
 {id:'shapes',name:'Ghép hình vào ô',group:'Hình học',mechanic:'puzzle_gate',level:1,description:'Bé kéo hình tròn, vuông, tam giác hoặc chữ nhật vào đúng ô.'},
 {id:'boss',name:'Thử thách ba bước',group:'Tổng hợp',mechanic:'boss_review',level:3,description:'Một lượt gồm đếm nấm, phép cộng và so sánh hai số.'},
 {id:'sorting',name:'Sắp xếp số',group:'Số và thứ tự',mechanic:'sort',level:2,description:'Đã có trong game luyện tập. Chưa hỗ trợ biên soạn và xuất bản từ Admin.',disabled:true},
] as const;
export type BuilderValues={count:number;objectType:string;left:number;right:number;a:number;b:number;start:number;length:number;missing:number;shapes:string[]};
export const DEFAULT_BUILDER_VALUES:BuilderValues={count:5,objectType:'apple_red',left:6,right:4,a:3,b:2,start:2,length:5,missing:3,shapes:['circle','square']};
export function builderPayload(id:string,v:BuilderValues):Record<string,unknown>{
 const sign=v.left>v.right?'>':v.left<v.right?'<':'=';
 switch(id){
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
  if (m === 'tap_count' || m === 'count') return 'count';
  if (m === 'number_line' || m === 'number-line') return 'number-line';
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
 'Result must be 0–10':'Kết quả phải từ 0 đến 10. Kiểm tra số thêm vào hoặc số lấy bớt.',
 'Story sum exceeds 10':'Tổng số quả lê phải từ 0 đến 10.',
 'Sequence must advance by one':'Dãy số phải tăng từng đơn vị và nằm trong phạm vi 0–10.',
 'Invalid number sequence':'Chọn đúng một ô trống trong dãy số.',
 'Invalid shape puzzle':'Chọn ít nhất một hình để bé ghép vào ô.',
 'Count/object unsupported':'Số đồ vật cần đếm phải từ 1 đến 10.',
 'Visual side comparison cannot have equal counts':'Hai nhóm đồ vật cần khác số lượng để bé chọn nhóm nhiều hơn.',
 'Boss result exceeds range':'Kết quả phép cộng trong thử thách phải từ 0 đến 10.',
};return errors[message]||message;}
