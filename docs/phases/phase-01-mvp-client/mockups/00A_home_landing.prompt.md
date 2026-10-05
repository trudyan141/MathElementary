# 00A — Home landing

Approved baseline retained. Original mockup generator prompt unavailable; mockup is style/layout reference only. Runtime independent sky/clouds/hills/trees/ground, canonical Nene idle/blink/wave, wooden sign and buttons are already approved. Founder review adds a separate math kingdom landmark; existing approved landing layers/actors/UI remain reused.

- Branding runtime (Founder 01/10/2026): title **Vùng đất toán học**, mô tả **Cùng Nene khám phá vùng đất toán tiểu học**; chữ trong mockup cũ không quyết định tên sản phẩm. Bảng rỗng reuse, chữ render riêng.

## Founder review delta — 01/10/2026

00A thêm math_kingdom alpha riêng ở cuối đường, asset registry/prompt sidecar; mockup style/layout only, approved layers giữ nguyên.

## Founder request — About tác giả, 04/10/2026

Thêm huy hiệu gỗ hình tròn bên phải nút **Gia Đình** trên landing, chỉ có nhân vật tác giả nằm chính giữa, không có chữ bên dưới. Khi chạm/mở sẽ hiện modal Chibi Storybook bằng Canvas, giới thiệu lý do làm game và chỉ hiện email `trudyan141@gmail.com` (không có tiền tố “Liên hệ”). Nút âm thanh, Gia Đình và About được dàn thành một cụm từ trái sang phải. Modal dùng bảng gỗ và `close_button` canonical, đóng ở vị trí chuẩn trên trái.

Nhân vật tác giả là một nhân vật Chibi hư cấu hóa từ ảnh Founder gửi, không dùng ảnh chân dung trực tiếp trong game. Sprite family độc lập gồm `idle`, `blink`, `wave`, `look-left`, `look-right`; modal chớp mắt định kỳ, nhấn nhân vật để vẫy tay và nhìn về phía con trỏ ở gần. Bộ ảnh và prompt nằm trong `apps/game/public/assets/shared/characters/author/`; Founder visual acceptance đang chờ. Không lấy pixel từ mockup.

Lời giới thiệu trong Canvas: “Năm nay, con mình bước vào lớp Một. Nhìn con bắt đầu làm quen với những con số, mình mong việc học Toán sẽ luôn vui và đầy những điều để khám phá. Vì vậy mình làm nên trò chơi nhỏ này — để các bé vừa học vừa chơi, tự tin tiến từng bước và thấy Toán học thật gần gũi. Mình cũng muốn gửi món quà ấy đến nhiều bạn nhỏ hơn, để mỗi giờ học Toán đều có thể trở thành một cuộc phiêu lưu đáng yêu.”

**Sửa bố cục chữ 04/10/2026:** Theo ảnh phản hồi Founder, tiêu đề/lời giới thiệu/email được xếp theo chiều cao chữ thực tế trong vùng mặt gỗ (từ −22% đến +36% chiều cao bảng), có khoảng đệm và thu đồng đều khi thiếu chỗ. Áp dụng cả lúc mở modal và resize; giữ nội dung và asset hiện có. Founder manual kiểm tra lại pending; không tự mở browser. Không ảnh hưởng mẫu gameplay/ảnh gallery.

**00A visual feedback — 01/10/2026:** Founder yêu cầu bảng/nút nhỏ lại và lâu đài dễ thấy. Reuse toàn bộ asset hiện có, không có gap generation. Bảng 720×400 → 576×320, y210 →170, chữ/word-wrap chỉnh theo bảng. BẮT ĐẦU 380×255 →304×204, nhích xuống y=0.86h; hitbox 304×160 giữ rộng. Lâu đài 0.23w →0.34w (cap 0.68h), giữ tỉ lệ và chân tại endpoint (0.56w,0.735h). Create/resize dùng chung layout constants; tách lâu đài khỏi nút che phía trước. Typecheck/build kiểm tra; visual acceptance chờ Founder manual xem, không tự mở browser.

## Mobile help — Founder duyệt 04/10/2026

Thêm CTA gỗ MỞ RỘNG MÀN HÌNH trên mobile, dưới cụm nút phải; scene helper dùng parchment/close/CTA/rotate sprite canonical. Không đổi background/nhân vật. Chơi yêu cầu fullscreen trực tiếp trong pointerup, không trong cuối tween. Helper mở chủ động, không mời cài ở entry; chưa Founder visual QA.

**00A phản hồi cỡ chữ 04/10/2026:** Tăng bảng lên tối đa 1200×720 (94% rộng/90% cao viewport), mở rộng cột chữ 64%, tăng cỡ tiêu đề/nội dung/email và giảm khoảng trống giữa đoạn. Vùng chữ từ −29% đến +40% chiều cao bảng; vẫn đo để giữ trong mặt gỗ khi resize. Typecheck và Founder manual QA được báo riêng; ảnh gameplay gallery không bị ảnh hưởng.

**Sửa vùng chứa chữ 04/10/2026:** About tác giả dành cột chữ 54% rộng bảng, tâm +16%, chừa khoảng cách với actor. MobileDisplayHelpScene dành vùng giấy bên trong (80% rộng, padding dọc 18%), tách header/icon/body/note/buttons và đo body sau wrap để không đè footer/viền. Áp dụng hai trang và message state/resize. Quy tắc được thêm AGENTS/router/game-ui-ux; Founder manual QA pending, không ảnh hưởng gameplay gallery.

**Feedback đọc chữ 04/10/2026:** About dịch cột chữ từ +16% về +13% chiều rộng bảng, giữ cỡ chữ. Hướng dẫn bỏ scale giảm chữ theo độ dài, giữ body 38px landscape/44px portrait giữa các state; mở vùng giấy lên 82%, chỉnh header/icon/footer và rút gọn hướng dẫn Safari giữ đủ ý. Founder manual QA pending.

**Sửa hitbox đóng About 04/10/2026:** Hitbox trên image đã scale bị tính theo texture gốc, khiến click trên một số phần icon không đóng. Chuyển sang container không scale với vùng bấm 100×100, bao phủ icon 76×76 và thêm padding 12px mỗi cạnh; giữ safeX/safeY chuẩn và cập nhật vị trí khi resize. Vùng bấm ở depth110, trên backdrop98; giữ đóng bằng pointerup. Reuse `close_button`, không đổi art/layout/gameplay gallery. Game typecheck PASS; Founder manual kiểm tâm/mép icon và resize pending.

## Easter egg Newton — quả táo trên đầu Nene

Chỉ quả `left_inner` kích hoạt chuỗi 8,4 giây: rung cuống → rơi trúng đầu → bật lệch sang bên → Nene choáng với vòng sao giữa đầu → cúi xuống, tay chạm táo rồi nâng lên → cầm giữa hai tay xem → nảy ý tưởng trong khung đám mây có bóng đèn chớp tắt. Chấm nhỏ nhất của khung suy nghĩ nối vào giữa đầu; vòng sao bám đầu ở tư thế nghiêng. Trái trên cây được dịch nhẹ để đường rơi đi qua đầu.

Vùng bấm `left_inner` bao thân quả với padding 24px mỗi cạnh, tối thiểu 88×104px; tạo rectangle sau khi setSize, tính offset theo origin cuống y=0,15. Nene action dùng canvas 370×370px (idle 310×310px với padding riêng), căn cùng baseline chân; vị trí quả trên cây giữ như trước.

Giữ chính đối tượng/texture/frame/origin và **displayWidth/displayHeight của quả táo trên cây**, ghi nhận khi bắt đầu. Táo nằm trong container riêng scale=1, không nhận scale của Nene; chỉ vị trí/góc quay đổi khi rơi hoặc cầm. Các lớp bàn tay foreground che mép quả để thấy động tác nắm. Những quả khác giữ tương tác cũ.

Action sprites, tay foreground và thought-cloud/bulb dùng family `nene_newton` trong shared manifest; quả táo dùng `tree_apple` canonical. Âm thanh đồng bộ gồm rung/rơi, chạm đầu, choáng, nhặt và ý tưởng; tuân mute/volume chung, pause khi scene hoặc tab ẩn. Resize/đổi scene dọn chuỗi và trả quả về cây; kết thúc có thể chạm lại. Reduced-motion hiện tư thế ý tưởng tĩnh ngắn với chime. Không tạo cấu hình ENV.

Evidence và bàn giao: [nhật ký Newton](../../../CHANGELOG.md#log-nene-newton-2026-10-05).
