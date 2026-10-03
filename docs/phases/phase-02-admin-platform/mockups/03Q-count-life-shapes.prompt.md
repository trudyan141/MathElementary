# 03Q — MG-05 Tìm hình quanh mình

MG-05 thuộc kế hoạch bảy mini-game đã duyệt; không thêm seed Phase 1 hoặc mở rộng 03H–03M. Status: `implemented-awaiting-Founder-QA`. Runtime revision: `phase2-pinned-v9-life-shapes`.

## Trải nghiệm

Một bảng gỗ ở giữa màn hình trưng bày 4–12 đồ vật đời sống. Câu hỏi và biểu tượng hình lớn chỉ rõ hình cần tìm; vật được xếp rải thoáng, có độ lệch/xoay nhẹ nhưng không bị che đến mức khó nhận ra. Ba thẻ số lớn bên dưới là câu trả lời trực tiếp. Mỗi câu chỉ hỏi một hình; khi có nhiều hình mục tiêu, lần lượt chuyển câu trên cùng bảng và giữ nguyên vị trí đồ vật. Chữ trong đề bài/giọng đọc giúp bé hiểu, không dựa vào ký hiệu lạ.

Tập hình: vuông, tròn, chữ nhật, tam giác. Vuông/tròn dùng vật phẩm đời sống; chữ nhật/tam giác dùng mảnh ghép gỗ quen thuộc. Mỗi hình chỉ có một lớp phân loại rõ ràng theo registry; không suy phân loại bằng AI/pixel. Tối thiểu ba distractor thuộc lớp hình khác trong mỗi bài mặc định.

## Runtime/content

`count_life_shapes` / scene `03Q` nhận `objects[{objectId,assetId,shapeClass,rotation}]`, `targetShapes`, `layoutSeed`, `practiceRange`. Compiler tính đáp án từ `shapeClass` đã kiểm tra và sinh câu ổn định theo từng hình. Admin Tạo/Sửa chỉnh danh sách vật, target, góc xoay, seed và miền replay; preview Canvas chạy scene thật. Chọn template không tự chứng minh ảnh đề gốc: OCR nhận dạng ý đếm hình nhưng nếu asset/count/phân loại không rõ thì giữ raw/manual review.

**Runtime answer placement:** 03Q xáo trộn thứ tự ba lựa chọn ở phía client, giữ lựa chọn đúng ở một vị trí ngẫu nhiên. Qua các câu liên tiếp, thường chọn vị trí khác câu trước; có xác suất nhỏ (15%) lặp lại vị trí để tránh một quy luật dễ đoán. Nội dung, đáp án chuẩn và dữ liệu compiler không đổi; không cần ENV hay seed mới.

Replay tạo biến thể an toàn trong tập asset/hình đã chọn, ít nhất một đáp án mục tiêu thay đổi; retry chỉ làm lại câu sai và giữ câu đúng. Exam/campaign giữ version và proof gốc, practice không tạo thưởng. Invalid data fallback theo content runtime an toàn.

## Assets

Tái dùng canonical `shape_circle`, `shape_square`, `shape_rectangle`, `shape_triangle`, thẻ số, bảng gỗ, avatar/FX/audio. Bốn vật phẩm độc lập mới ở `assets/shared/props/life-shapes/`: bánh quy vuông, khung tranh vuông, cúc áo tròn, đĩa tròn. Prompt/provenance ở sidecars cạnh PNG và asset-manifest; ảnh đề/mockup không bị cắt/trích làm sprite. Alpha/frame đã được kiểm tra tự động/agent; Founder visual art QA còn pending.

## QA thủ công còn cần

Founder kiểm tra trên `/games/new` → “Tìm hình quanh mình” → Lưu nháp → Chơi thử: layout landscape/portrait, có nhìn rõ từng vật, câu hỏi/giọng đọc dễ hiểu với lớp 1, đáp án đúng/sai, thao tác chạm, âm thanh/reduced-motion, Chơi mới, Tạo/Sửa/OCR review, hero đã chọn, publish/assignment thật và phụ kiện. Không tự mở trình duyệt để làm QA.

## Điều chỉnh theo phản hồi Founder

Không vẽ sprite hình tròn/vuông minh họa phía trên bảng. Câu chữ/giọng đọc là dấu hiệu duy nhất của hình mục tiêu. Đáp án đúng phóng từng vật cùng nhóm đến 1.5× scale nền rồi thu về; scale phải nhân với `object.scaleX/scaleY` hiện tại, không gán giá trị tuyệt đối. Revision hiện tại `phase2-pinned-v9-life-shapes`.
