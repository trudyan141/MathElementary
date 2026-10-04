# 00A — Home landing

Approved baseline retained. Original mockup generator prompt unavailable; mockup is style/layout reference only. Runtime independent sky/clouds/hills/trees/ground, canonical Nene idle/blink/wave, wooden sign and buttons are already approved. Founder review adds a separate math kingdom landmark; existing approved landing layers/actors/UI remain reused.

- Branding runtime (Founder 01/10/2026): title **Vùng đất toán học**, mô tả **Cùng Nene khám phá vùng đất toán tiểu học**; chữ trong mockup cũ không quyết định tên sản phẩm. Bảng rỗng reuse, chữ render riêng.

## Founder review delta — 01/10/2026

00A thêm math_kingdom alpha riêng ở cuối đường, asset registry/prompt sidecar; mockup style/layout only, approved layers giữ nguyên.

## Founder request — About tác giả, 04/10/2026

Thêm huy hiệu gỗ hình tròn bên phải nút **Gia Đình** trên landing, chỉ có nhân vật tác giả nằm chính giữa, không có chữ bên dưới. Khi chạm/mở sẽ hiện modal Chibi Storybook bằng Canvas, giới thiệu lý do làm game và chỉ hiện email `trudyan141@gmail.com` (không có tiền tố “Liên hệ”). Nút âm thanh, Gia Đình và About được dàn thành một cụm từ trái sang phải. Modal dùng bảng gỗ và `close_button` canonical, đóng ở vị trí chuẩn trên trái.

Nhân vật tác giả là một nhân vật Chibi hư cấu hóa từ ảnh Founder gửi, không dùng ảnh chân dung trực tiếp trong game. Sprite family độc lập gồm `idle`, `blink`, `wave`, `look-left`, `look-right`; modal chớp mắt định kỳ, nhấn nhân vật để vẫy tay và nhìn về phía con trỏ ở gần. Bộ ảnh và prompt nằm trong `apps/game/public/assets/shared/characters/author/`; Founder visual acceptance đang chờ. Không lấy pixel từ mockup.

Lời giới thiệu trong Canvas: “Năm nay, con mình bước vào lớp Một. Nhìn con bắt đầu làm quen với những con số, mình mong việc học Toán sẽ luôn vui và đầy những điều để khám phá. Vì vậy mình làm nên trò chơi nhỏ này — để các bé vừa học vừa chơi, tự tin tiến từng bước và thấy Toán học thật gần gũi. Mình cũng muốn gửi món quà ấy đến nhiều bạn nhỏ hơn, để mỗi giờ học Toán đều có thể trở thành một cuộc phiêu lưu đáng yêu.”

**00A visual feedback — 01/10/2026:** Founder yêu cầu bảng/nút nhỏ lại và lâu đài dễ thấy. Reuse toàn bộ asset hiện có, không có gap generation. Bảng 720×400 → 576×320, y210 →170, chữ/word-wrap chỉnh theo bảng. BẮT ĐẦU 380×255 →304×204, nhích xuống y=0.86h; hitbox 304×160 giữ rộng. Lâu đài 0.23w →0.34w (cap 0.68h), giữ tỉ lệ và chân tại endpoint (0.56w,0.735h). Create/resize dùng chung layout constants; tách lâu đài khỏi nút che phía trước. Typecheck/build kiểm tra; visual acceptance chờ Founder manual xem, không tự mở browser.
