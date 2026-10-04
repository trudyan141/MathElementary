# 03M — Trạm xe, vị trí ghế và thao tác của bé

## 03M — Sửa trạm và hành khách theo Founder, 04/10/2026

**Trạng thái:** đã sửa source/asset, chờ Founder thử trực tiếp trong Admin; chưa nghiệm thu Canvas/touch.

- Xe vàng dài có **8 ô hành khách**, một bạn mỗi ô. Cửa xe là lỗ alpha thật: lớp nền trong xe → khuôn mặt NPC → vỏ xe phía trước. Khuôn mặt lớn hơn bản cũ; thân xe/viền cửa che phần dưới, không dán toàn thân lên kính. Các bạn ngồi thuộc container của xe và đi cùng xe lúc rời trạm.
- Trạm gỗ bên trái, xe ở bên phải có mái, ghế và hai sàn: **màu đào bên trái, mũi tên xuống** là khu trả khách; **màu xanh bên phải, mũi tên sang phải về xe** là khu đón khách. Thêm nhãn Việt ngắn “Xuống”/“Lên” và số lượng yêu cầu để hỗ trợ đọc ký hiệu. Các bạn chờ đứng trên sàn xanh dưới mái trạm.
- Ví dụ M3: xe đến với 7 bạn; bé kéo **bất kỳ 2 bạn trên xe** xuống sàn đào. Sau khi đủ 2 bạn, bé kéo bạn chờ trên sàn xanh vào **ô cửa trống** trên xe. Chạm một bạn là cách hỗ trợ chuyển bạn đó, vẫn phải thực hiện đúng thứ tự xuống trước/lên sau. Bỏ nút tự chuyển toàn bước.
- Đưa bạn xuống sai vùng hoặc đưa bạn lên khi chưa xuống đủ không thay số khách; actor quay về trong 180ms. Chuyển hợp lệ có tween 260ms, state được ghi trước animation; resize giữ những bạn đã chuyển. Reduced motion đổi trạng thái trực tiếp. Xong thao tác mới hiện ba số để bé đếm/chọn; chọn sai giữ trạm để thử lại, chọn đúng xe và các bạn cùng chuyển đi rồi sang câu/trạm kế tiếp.
- Giữ giới hạn schema hiện có 1–5 trạm/sức chứa 5–20. Trên 8 vị trí ghế có nút **Ô trước/Ô tiếp**, mỗi dãy tối đa 8 bạn, không xếp nhiều bạn trong một cửa. Ghế gốc giữ vị trí; bạn mới vào đúng ghế trống được bé thả tới (chạm hỗ trợ dùng ghế trống đầu tiên). Trạm hiện tối đa 2 bạn chờ trên sàn xanh; nút **Bạn chờ tiếp** đổi nhóm khi cần. Khu xuống giữ 2 bạn gần nhất, nếu đông hơn có nhãn số bạn đã xuống. Không thu nhỏ 20 bạn để nhét vào 8 cửa.
- Admin M1/M2/M3 và câu bus trong B10 dùng cùng renderer/preload; giữ schema bus/compiler số lượng/generator và 17 blueprint Rừng. Không cần migration/seed/ENV mới.

**Asset chuẩn:** `phase3_bus` trỏ `bus-v3.png` (2172×724, tám cửa alpha); `phase3_bus_stop` trỏ `bus-stop-v2.png` (1426×1103). Tạo độc lập bằng built-in image_gen, prompt/provenance đi kèm; giữ v1/v2. Reuse thêm 10 NPC mới cùng `white_rabbit_npc`/`hedgehog_npc` với frame runtime `bus_portrait`, không trích pixel từ mockup. Avatar của bé vẫn là chosenAvatarId.

**Founder thử thủ công:** mở `/games/new?template=M3`, bật chơi thử bản nháp, refresh Canvas. Thử kéo hai bạn bất kỳ xuống sàn đào; kéo sai sàn xanh; thử đưa bạn chờ lên sớm; đưa lên ô trống sau khi xuống đủ; chọn sai rồi chọn đúng; quan sát hành khách đi cùng xe. Thử M1 lên 3, M2 xuống 2, lượng 0, xuống hết, 9–20 khách/chuyển dãy, nhiều hơn 2 bạn chờ/chuyển nhóm, resize giữa lượt và câu bus trong B10. Không tự mở browser để kiểm thử.

**Kiểm tra kỹ thuật lượt sửa:** typecheck Game và Web PASS; kiểm tra whitespace diff PASS; metadata hai PNG và alpha góc/cửa xe đã đọc. Admin3000/Game5174 đang lắng nghe. Chưa kiểm thử runtime bằng browser; cần Founder refresh rồi thử checklist trên.

## Delta bối cảnh và cast hiện hành

- Trạm đứng bên trái, xe hướng phải đứng bên phải. Kết quả đúng giữ phản hồi rồi xe tăng tốc trong 1150ms, chạy hoàn toàn ra mép phải; trạm đứng yên. Không cắt xuyên mái/sàn trạm.
- Nền `phase3_bus_road` có đường chạy; `phase3_wheel_dust` tạo tối đa tám puff nhỏ phía bánh, trôi sau xe và tan trong 450ms. Đây là bụi đường pastel nhẹ, không khói đen. Âm máy xe đồ chơi được tổng hợp Web Audio, gain thấp; tôn trọng mute/effects, pause/sleep/resume/wake và shutdown. Không có key/service/ENV âm thanh mới.
- Reduced motion bỏ bụi/chạy ngang; xe fade ngắn sau phản hồi. Bật reduced trong animation cũng dừng âm engine; idle animation không tham gia gate chuyển câu.
- Cast chuẩn: [10 NPC + 5 boss](npc-island-cast.md). M3 mặc định có bảy loài khác nhau. NPC đang chờ ưu tiên loại chưa ngồi trên xe. Bạn không xuống ở trạm trước giữ nguyên mặt/phụ kiện ở trạm tiếp theo; bạn mới lên cũng giữ đúng identity. Với số lượng lớn hơn pool12, cho phép lặp có kiểm soát. Retry câu đơn không có route trước dùng cast khởi tạo an toàn, không thay đáp án.
- Runtime Web/Game hiện `phase3-v19-template-gallery`. Chỉ tải sprite boss được chọn trong B10; không tải tất cả năm sheet boss vào mỗi bài. NPC bản production được resize giữ tỉ lệ tối đa512×768; bản generate gốc giữ cạnh asset. Không có walking cycle mới cho NPC: khi chuyển ghế là chuyển vị trí260ms; không gọi đó là hoạt ảnh đi bộ.

Founder xem thêm: xe rời trạm về phải, bụi ở bánh/tan hết, engine không kéo dài sang câu sau; mute/pause/giảm chuyển động; nhận ra bạn còn ở xe qua các trạm. Metadata/frame và typecheck chỉ xác nhận source, không thay manual QA.
