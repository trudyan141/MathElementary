import {GAME_TEMPLATES,builderPayload,DEFAULT_BUILDER_VALUES,inferTemplateId} from './game-builder';
import forestSeed from '../../../../docs/seed-levels-phase1.json';
import {ADDITION_LEVELS} from '../../../../packages/shared-types/src/addition-island';
export type GameTemplate=(typeof GAME_TEMPLATES)[number];
// Reference the shipped catalog, not proposed placements or a user's published DB.
const catalogReferences = [
 ...forestSeed.levels.map(level=>({id:level.levelId,name:level.nameVi,region:'Rừng Số Học',templateId:inferTemplateId(level.mechanicType,level.gameplayData)})),
 ...ADDITION_LEVELS.filter(level=>!level.isBoss).map(level=>({id:level.levelId,name:level.nameVi,region:'Làng Phép Cộng',templateId:inferTemplateId(level.mechanicType,level.gameplayData as Record<string,unknown>)})),
];
export function templateReferences(t:GameTemplate){return catalogReferences.filter(level=>level.templateId===t.id);}
export function templateSearchText(t:GameTemplate){return [t.id,t.name,templateCategory(t),templateDescription(t),...templateReferences(t).map(level=>`${level.id} ${level.name} ${level.region}`)].join(' ');}
export const PHASE3_DESCRIPTIONS:Record<string,string>={
 H1:'Bé kéo bó chục và que đơn vị vào hai khay để dựng số, rồi xác nhận.',
 H2:'Gom đúng mười que rồi buộc thành bó, hoặc mở một bó để thấy mười que rời.',
 H3:'Nhìn bảng số theo hàng và cột, chọn số điền vào ô còn thiếu.',
 I1:'Kéo đầu que về vạch 0 của thước, đọc vạch cuối rồi chọn độ dài.',
 I2:'Chọn que dài/ngắn nhất; có thể cấu hình xếp thứ tự hoặc tìm que đúng độ dài.',
 I3:'Đoán độ dài trước; sau đó căn que vào thước để kiểm tra ước lượng.',
 J1:'Nhìn kim giờ trên một đồng hồ rồi chọn số giờ đúng.',
 J2:'Xoay kim ngắn tới giờ được yêu cầu; kim phút luôn đứng ở số 12.',
 J3:'Nghe giờ của hoạt động, xem đồ ăn trên bàn rồi chọn một trong ba đồng hồ treo.',
 K1:'Kéo hoặc chọn thẻ thứ còn thiếu; cũng có bài sắp đủ bảy ngày trong tuần.',
 K2:'Tìm một ngày hoặc một thứ trên lịch tháng; có thể hỏi ngày theo thứ và tuần.',
 K3:'Dựa vào hôm nay, tìm thứ hoặc ngày của hôm qua/ngày mai.',
 L1:'Chọn khối lập phương hoặc hộp chữ nhật; Admin có thể thêm khối trụ/nón và ghép theo mẫu.',
 L2:'Kéo quả táo đến bên trái/phải, trên/dưới hoặc trước/sau chiếc hộp.',
 L3:'Nhìn mô hình bên trái, đặt các khối vào lưới để dựng giống mẫu.',
 M1:'Đưa từng bạn chờ ở trạm lên cửa trống, đếm số bạn trên xe rồi chọn đáp án.',
 M2:'Kéo đủ số bạn trên xe xuống trạm, đếm khách còn lại rồi cho xe đi tiếp.',
 M4:'Khách xuống cầu bến rồi khách chờ lên thuyền. Bé đếm khách còn lại; thuyền rời cảng với tiếng nước và sóng bắn.',
 M3:'Qua nhiều trạm: khách xuống trước, khách chờ lên sau; bé tính số còn lại từng trạm.',
 A02:'Kéo đá đáp án vào chỗ còn thiếu; bé và Nene nhảy qua suối sau câu đúng.',
 A03:'Xem giỏ thêm hoặc bớt quả rồi điền một số còn thiếu. Chọn một bước hoặc hai bước ++, −−, +−, −+; chạm giỏ để xem lại.',
 A04:'Quan sát hai khay bánh, kéo thẻ phép cộng; bánh vào hộp picnic sau câu đúng.',
 A05:'Đếm hai nhóm quả trên cân, kéo dấu so sánh; cân nghiêng sau câu đúng.',
 A06:'Xe nhận hai chuyến quả: làm quen bằng hai lượt cộng, hoặc chọn biểu thức đầy đủ với ++, −−, +−, −+. Giữ quả trên xe xuyên suốt.',
 S02:'Cho nhân vật nhảy lùi từng ô trên tia số, rồi chọn kết quả phép trừ.',
 S03:'Xem giỏ thay đổi rồi điền một số còn thiếu. Có cấu hình một bước hoặc hai bước ++, −−, +−, −+; chạm giỏ để xem lại.',
 S04:'Xem số táo trước/sau khi bớt, chọn phép trừ đúng với tranh.',
 S05:'Mẫu biểu thức hai bước bắt đầu bằng hai lần bớt; có thể chọn cả bốn tổ hợp dấu hoặc đổi sang hai lượt cộng để làm quen.',
 S06:'Nhìn hai số và kết quả, chọn dấu cộng hoặc trừ để phép tính đúng.',
 G01:'Nghe tên hình rồi chọn hình tròn, vuông, tam giác hoặc chữ nhật.',
 G02:'Đưa từng hình vào khay cùng loại, lần lượt hoàn thành các nhóm.',
 G07:'Kéo/chọn các mảnh giống tranh mẫu, ghép xong rồi đếm số mảnh hình.',
 R01:'Chạm chọn các lá để bớt, chạm lại hoàn tác; dấu bằng xác nhận số còn lại.',
 R02:'Chạm cả bè gỗ để bớt một nhóm khúc gỗ. Chọn nhiều bè rồi xác nhận số còn lại.',
 R03:'Hái bớt táo để trên cây còn đúng lượng được hỏi; tự tìm số quả cần hái.',
 R04:'Xem lá rời hai bến, so sánh hai lượng còn lại bằng >, < hoặc =.',
 R05:'Xem quả rơi xuống hoặc được thêm vào, chọn dấu trừ hoặc cộng để mở cổng.',
 R06:'Xem tất cả lá trôi đi hoặc không bớt lá nào; làm quen phép trừ với số 0.',
 R07:'Xem gỗ trôi đi rồi chọn một trong ba cầu theo số gỗ còn lại.',
 R09:'Nhìn đủ đèn sen trong một màn, quan sát một phần trôi về bến rồi chọn số còn ở vịnh. Không chuyển khay hoặc xác nhận phụ.',
 R08:'Khay mười ô giữ từng quả trong một ô; lấy bớt rồi chọn số còn lại, các ô trống giúp nhìn lượng đã bớt.',
 B10:'Thử thách đúng mười câu; trộn game phù hợp và chọn một trong năm boss dễ thương.',
};
export function templateDescription(t:GameTemplate){return PHASE3_DESCRIPTIONS[t.id]||t.description;}
export function templateCategory(t:GameTemplate){
 if(/^H/.test(t.id))return 'Số và thứ tự';if(/^I/.test(t.id))return 'Đo lường';
 if(/^[JK]/.test(t.id))return 'Thời gian';if(/^[LG]/.test(t.id))return 'Hình học';
 if(/^[ASMR]/.test(t.id))return t.id==='A05'?'So sánh':'Cộng và trừ';
 if(t.id==='B10')return 'Tổng hợp';return t.group==='Phép tính'?'Cộng và trừ':t.group;
}
export function templateBlueprint(t:GameTemplate){return {levelId:'template-'+t.id,mechanicType:t.mechanic,gameplayData:builderPayload(t.id,{...DEFAULT_BUILDER_VALUES}),questionPromptVi:'',nameVi:t.name};}
