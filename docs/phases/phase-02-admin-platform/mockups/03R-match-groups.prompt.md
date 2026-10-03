# 03R — MG-06 Nối nhóm với số

- **Status:** implemented-awaiting-Founder-QA. Runtime `phase2-pinned-v10-match-groups`; Phaser Canvas 2D, asset chibi canonical, không crop mockup.
- **Mục tiêu:** bé đếm nhóm đang được hỏi (được đánh dấu sẵn) rồi chạm thẻ số phù hợp một lần để nối/trả lời. Chạm trực tiếp vào khay vẫn được hỗ trợ; không bắt buộc bước chọn khay riêng. Không cần kéo dây; dây nối là phản hồi trực quan sau cú chạm.
- **Bố cục:** bảng gỗ trung tâm, nhóm đồ vật thành các hàng bên trái, thẻ số to bên phải. Số xáo vị trí theo seed. Mỗi nhóm chỉ hỏi một lần theo thứ tự; hàng đang hỏi có dấu nhắc, các nhóm khác nhìn được nhưng không tạo thêm bước khó hiểu.
- **Founder visual correction 03/10/2026:** xếp các thẻ số thành một cột dọc được xáo trộn, mỗi thẻ ngang hàng với một khay trái cây. Căn giữa trái cây trong khay, gồm cả trường hợp chỉ có một hàng. Khay giữ toàn bộ trái cây trong khung. Dây nối đen/nâu đậm, dày gần bằng chốt và uốn cong nhẹ giữa hai đầu; không dùng nét trắng mảnh.
- **Founder follow-up 03/10/2026:** dịch cụm khay sang trái 1% chiều rộng màn hình, vẫn giữ lề an toàn; đặt avatar nhỏ hơn ở góc trái để không che trái cây trong khay cuối.
- **Founder layout/input correction 03/10/2026:** theo ảnh mới, chuyển khay trái cây vào phải bên trong bảng gỗ và chuyển cột thẻ số sang trái để mọi khung đều nằm gọn trong bảng. Khi chọn hàng, hiện chốt tròn ở đầu nối của hàng; khi chọn thẻ số, hiện chốt tròn ở thẻ để bé thấy lựa chọn và đường nối.
- **Founder feedback 03/10/2026:** giữ nguyên kích thước khay trong lúc chọn/nối; không redraw toàn scene khi chọn hàng và không scale khay trong hiệu ứng đúng. Chấm tròn báo chọn vẫn có thể pulse riêng.
- **Founder follow-up 03/10/2026:** giữ nguyên các khay qua mọi câu trong cùng lượt; cập nhật prompt, chấm chọn và trạng thái thẻ số tại chỗ. Chỉ resize viewport mới dựng lại bố cục.
- **Founder UX correction 03/10/2026:** hàng đang được hỏi được active sẵn với chấm tròn đứng yên; bé có thể chạm thẻ số một lần để nối/trả lời. Không bắt buộc chạm khay trước, tránh thao tác hai lần.
- **Tương tác:** hit target lớn; tap nhóm rồi tap số, phím mũi tên/Tab đổi focus và Enter chọn. Đáp án đúng vẽ dây, pulse vật/row cỡ nhỏ và phát chime; sai phát retry dịu, không giữ dây. Nene đọc tiếng Việt. Avatar là `chosenAvatarId` của trẻ.
- **Authoring:** Tạo/Sửa/OCR review cùng payload `groups`, `reusePolicy`, `layoutSeed`, `practiceRange`; admin preview dùng runtime thật. Starter 5 táo, 3 cà rốt, 1 lê. Khi số trùng, chọn `unique_slot` hoặc `reuse_value`; server kiểm tra hoàn thành theo policy.
- **Art:** reuse `tree_apple`, `carrot`, `pear`, `math_rope_segment`, `math_rope_joint`, `number_tile`, woodland scene, Nene và chosen hero. Không cần generation mới; animals từ ảnh bài tập chưa được đưa vào danh sách vì chưa có canonical asset.
- **QA:** typecheck Game/Web PASS. Production build, responsive, audio, touch, Admin/OCR/publish và art review cần Founder xác nhận thủ công. Không commit/deploy trong lượt này.
