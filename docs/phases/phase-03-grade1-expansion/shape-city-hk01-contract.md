# HK01 — Biển báo cổng thành

Theo [plan HK01](shape-city-founder-review-2026-10-07.md#hk01--biển-báo-cổng-thành), reuse mechanic `puzzle_gate`, scene `Gameplay03FScene`. Admin template mới `city-gate` là biến thể bối cảnh của luật ghép hình; không phải mechanic chấm mới hoặc catalog gameplay riêng.

## Mẫu và cấu hình

Kho game → Tạo game → Biển báo cổng thành, hoặc `/games/new?template=city-gate&region=shape_city`; link soạn nằm ngay trong review map Thành Phố. Form chọn một/hai hình cho biển, mặc định tròn–tam giác; name/prompt được điền khi mở link. Lớp/vùng lấy catalog Admin, không sinh metadata vùng giả. Mục tiêu SGK vẫn chọn/xác nhận theo quy trình chung; không tự verified khi nhận dạng OCR.

Payload: `puzzlePresentation:city_gate`, `puzzleVersion:1`, `targetSlots` gồm một/hai slot và `availableShapes` bốn hình lớp1. Compiler suy mapping/đáp án, từ chối context/version lạ hoặc quá hai biển. UI chỉ đưa vào khay các hình của slot hiện tại: hai miếng rõ ràng, không slide. Bốn hình trong pool cho phép replay tạo cặp mới đúng lớp1; không thêm trụ/cầu/nón. Retry giữ đúng revision/slot cũ. Mẫu `shapes` cũ giữ payload/default và bối cảnh Rừng.

Infer/extract/preserve builder giữ đúng template, slot, presentation/version khi Tạo/Sửa/OCR review và chỉnh metadata. OCR chỉ nhận intent cổng/biển ghép khi nêu rõ một/hai hình; thiếu dữ kiện giữ manual review, không đoán mục tiêu SGK. Gallery default lấy cùng `templateBuilderValues` với form, không tạo một blueprint ảnh riêng.

Vùng chưa phát hành vẫn được chọn để soạn draft qua flow chung; API đã kiểm vùng/lớp đăng ký và luôn lưu draft, không bypass auth, preview acceptance, publish/release hoặc quyền của bé. Không tự bật vùng, tạo completed, thưởng hay mở đảo khi chọn mẫu.

## Bé thấy và thao tác

Nền quảng trường canonical, khung cổng kem/mái đất nung, hai cánh mint–kem mới cùng một sprite production, chia frame tại seam giữa. Không dùng cánh puzzle_gate_leaf của Rừng cho bối cảnh thành phố. Hai nửa giữ cùng tỉ lệ, mép nằm sau trụ/vòm; mask lòng cổng che phần cửa trượt ra sau trụ. Hai khe cùng hình gắn trên cánh; miếng rời trong khay phía dưới có bóng nhẹ. Avatar được chọn và Nene ở hai bên, không phủ khe/khay. Caption/giọng nói và nút nghe lại dùng component chung; hints OFF, requirements ON theo preferences.

Kéo miếng tới khe hoặc chạm miếng rồi chạm khe. Sai: quay về khay, âm nhẹ, giữ các miếng đã đúng. Đúng: snap180ms, lấp lánh400ms, Nene vẫy. Ghép đủ: chờ miếng cuối snap, cổng trượt mở650ms; frame đứng yên. Phản hồi hữu hạn qua `FeedbackSequence`, không chờ idle loop. Reduced motion bỏ snap/sparkle/slide, hiện trạng thái mở và chuyển tiếp sau hold. Close/pause/keyboard/resize/shutdown dùng cùng scene; phím1/2 tương ứng thứ tự miếng thực thấy.

Draft/saved preview và boss/exam pinned dùng cùng đoạn mở cổng trước completion; không ghi tiến độ/thưởng preview. Client campaign giữ policy, history revision và callback scene đang hoạt động. Không nối HK01 vào tuyến bé bằng source seed/catalog.

## Phạm vi nghiệm thu

Kiểm compiler/default/form roundtrip và gallery dependency offline; Founder xem Canvas kéo/chạm đúng–sai, hai miếng/thứ tự, retry/replay, mở cổng, avatar, caption, mute/hints/reduced motion và resize trên desktop/mobile. Draft immutable ID/revision/placement phải có evidence Admin trước publish; source/template không thay evidence đó. Ảnh card phải chụp gameplay thật và có server confirm theo [gallery contract](admin-game-gallery.md).

Tiến độ/ID/checks/QA và bước kế tiếp nằm tại [nhật ký](../../CHANGELOG.md#shape-city-plan-2026-10-07).
