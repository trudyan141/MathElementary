---
RequestFeedback: true
UserFacing: true
status: implemented-awaiting-Founder-QA
date: 2026-10-02
---

# Plan: Bé đứng đúng trạm & chúc mừng hoàn thành bài thi

Founder đã duyệt mô tả bằng “ok lam di”; runtime đã triển khai, chờ manual QA. Metadata phía trên ghi ý định review; file Markdown này không phải thẻ tương tác Antigravity (công cụ tạo thẻ đó không có trong phiên Codex hiện tại).

## 1. Luồng sau từng thử thách

Ví dụ bé vừa hoàn thành thử thách 1:

1. Quay lại map, Bé và Nene **đứng ngay trạm 1**, trạm 1 hiện trạng thái hoàn thành.
2. Trạm 2 được mở khóa và nhấn sáng nhẹ để gợi ý. Bé/Nene tiếp tục idle tại trạm 1; không tự nhảy sang trạm 2.
3. Khi bé bấm trạm 2, Bé/Nene mới co người → nhảy theo cung đường → đáp xuống trạm 2. Camera đi theo như map thường.
4. Đáp xong thì mở bài của thử thách 2 ngay, không cần bấm lần thứ hai. Trong lúc di chuyển chặn bấm lặp để không mở nhiều bài.
5. Hoàn thành thử thách cuối: vẫn giữ vị trí trạm cuối rồi hiện bảng chúc mừng.

Nếu thoát bài khi chưa làm xong, quay lại đứng tại trạm vừa chọn. Resize không làm bé nhảy sang trạm khác. Khi mở lại đề, khôi phục vị trí cùng bé/assignment/run; nếu không có vị trí đã lưu thì dùng trạm hoàn thành gần nhất của lượt đó, đề mới đứng tại trạm đầu. Retry câu sai và luyện lại dùng tiến độ riêng.

**Cách sửa:** tách `standingIndex` (vị trí Bé/Nene) khỏi chỉ số trạm tiếp theo được mở khóa. Bỏ đoạn tự gọi `moveActors(currentIndex)` trong `refreshProgress`; kết quả API cập nhật khóa/sao, không điều khiển di chuyển. Chỉ thao tác chọn trạm gọi chuỗi hop → land → `openExamItem`. Nếu mở bài lỗi, bé giữ vị trí đã đáp và có thể bấm thử lại.

## 2. Bảng chúc mừng — cảm giác mong muốn

Một màn chúc mừng ngắn, ấm áp và rộn ràng: bảng gỗ bật lên nhẹ, đúng nhân vật bé đã chọn vui mừng cùng Nene, sao lấp lánh tỏa quanh hai bạn. Không rung toàn màn hình hoặc che chữ/nút bằng hiệu ứng dày đặc.

| Thời gian | Hình ảnh | Âm thanh |
| --- | --- | --- |
| 0–300ms | Map tối nhẹ; cả bảng gỗ cùng title/avatar/nút fade in và scale 0.92 → 1, nảy nhẹ rồi ổn định. | Một fanfare vui ngắn khoảng 0.7 giây. |
| 200–900ms | Avatar dùng pose celebrate đúng nhân vật; nhún vui hai lần với squash/stretch nhỏ. Nene nhún theo bên cạnh. 8–12 sprite sao lấp lánh tỏa lên hai bên rồi biến mất. | Không phát pop liên tiếp; tránh âm thanh chồng nhau. |
| 750–2200ms | Hào quang ấm sau avatar fade nhẹ rồi tắt; nhân vật trở về pose vui ổn định. | Giọng Việt: “Hoan hô! Con đã hoàn thành bài thi!” sau fanfare. |
| Từ 300ms | Các nút đã dùng được. Hai nút hoặc ba nút nếu có câu sai, cùng một hàng và căn giữa; title luôn nằm trong bảng. | Bấm nút dùng âm thanh tương tác hiện có. |

Lượt luyện dùng lời “Hoan hô! Con đã hoàn thành lượt luyện!”; khen sự hoàn thành kể cả khi có câu sai. Không tuyên bố làm đúng hết hoặc hiển thị phần thưởng chưa được server xác nhận.

Hiệu ứng chạy **một lần cho mỗi lượt vừa hoàn thành**. Resize, refresh API hay dựng lại bảng không phát fanfare/giọng nói lần nữa. Rời scene hoặc bấm nút sớm sẽ hủy tween/timer/hiệu ứng còn lại để không rơi sang màn bài tiếp theo.

## 3. Asset và tùy chọn trải nghiệm

- Reuse bảng gỗ, avatar `_celebrate`, Nene, `chibi_star_sparkle` và glow canonical nếu kiểm kê xác nhận phù hợp. Dùng `soundService.playFanfare()` và luồng giọng Việt hiện có.
- Chưa cần generate ảnh mới: bộ sprite hiện tại đủ làm hiệu ứng trên. Nếu thiếu sprite sau kiểm kê, chỉ tạo sprite độc lập alpha theo Chibi Storybook viền `#5C3D2E`, đăng ký manifest; không cắt mockup.
- Mute và mức âm lượng/voice settings được tôn trọng. Reduced motion chỉ fade nhanh, bỏ nhảy/nảy/sao bay; giữ bảng và nút rõ ràng.
- Overlay chặn input map phía sau. Không thay đổi điểm lượt đầu, proof, thưởng một lần hoặc logic retry/practice.

## 4. Triển khai và nghiệm thu sau khi duyệt

1. Sửa trạng thái vị trí và quay lại map trong `ExamLevelPathScene.ts`; thêm kiểm tra hoàn thành trạm 1 đứng trạm 1, bấm trạm 2 mới di chuyển/mở bài.
2. Tạo chuỗi chúc mừng hữu hạn trong cùng scene, quản lý tween/timer/voice theo lifecycle và giữ nội dung trong một panel parent.
3. Kiểm tra headless: 3 avatar, normal/reduced motion, mute, bấm hai lần, mở bài lỗi, resize, trở lại đề, retry/practice và fanfare không lặp. Chạy Game typecheck và regression phù hợp.
4. Đồng bộ tài liệu implementation; Founder manual xem trên game thật để nghiệm thu animation/sound/layout. Không tự mở browser.

**Tiêu chí đạt:** Bé/Nene không tự đi sau khi hoàn thành; chọn trạm kế tiếp chỉ một lần là nhảy và vào bài; chúc mừng vui nhưng ngắn, không lệch title/nút, không âm thanh lặp và không cấp thưởng trùng.

## Kết quả triển khai

Đã thực hiện luồng đứng đúng trạm, selectedItemIndex khi thoát bài, cảnh chúc mừng và cleanup/resize guards. Asset có sẵn đủ, không generate mới. Game typecheck + scripts/check-exam-path-art.cjs + scripts/check-quest-loop.cjs PASS. Không tự test browser; Founder manual QA còn pending. Vị trí lưu trong registry của phiên game; khi reload hoàn toàn dùng tiến độ server để fallback trạm hoàn thành gần nhất.
