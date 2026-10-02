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
 case 'count':return {targetCount:v.count,objectType:v.objectType};
 case 'compare-side':return {leftItemsCount:v.left,rightItemsCount:v.right};
 case 'compare-sign':return {leftValue:v.left,rightValue:v.right};
 case 'addition':return {initialCount:v.a,addCount:v.b};
 case 'subtraction':return {initialCount:v.a,removeCount:v.b};
 case 'story':return {bearPears:v.a,hedgehogPears:v.b,narrative:`Gấu có ${v.a} quả lê, Nhím có ${v.b} quả lê. Hai bạn có tất cả bao nhiêu quả lê?`};
 case 'number-line':{const sequence=Array.from({length:Math.min(8,Math.max(2,v.length))},(_,i)=>i===v.missing-1?null:v.start+i);const answer=v.start+v.missing-1;return {sequence,options:[answer-1,answer,answer+1].filter(n=>n>=0&&n<=10)};}
 case 'shapes':return {availableShapes:v.shapes,targetSlots:v.shapes.map(s=>'slot_'+s)};
 case 'boss':return {steps:[{task:'count_mushrooms',count:v.count},{task:'addition_puzzle',formula:`${v.a} + ${v.b}`},{task:'compare_final',statement:`${v.left} ${sign} ${v.right}`} ]};
 default:throw Error('Dạng này chưa hỗ trợ biên soạn từ Admin.');
 }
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
