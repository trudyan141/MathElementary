# Mockup Brief & Prompt Sidecar — Client Exam Quest Experience

> **Màn hình liên quan:** Screen `05/exam-inbox` (Hòm Thư — Tab Đề Thi), Screen `05A/exam-level-path` (Trang Exam Level Path Chuyên Biệt).
> **Phân hệ:** Game Client (`apps/game` — 100% Canvas 2D Phaser 4.2.1 pinned, tuân thủ `chibi-art-director` & `phaser-game-juice`).

---

## 1. Màn Hình 05: Hòm Thư Cổ Tích — Tab Đề Thi Trường Học (`05/exam-inbox`)

### 1.1. Bố Cục & Ngữ Cảnh Mỹ Thuật (Storybook Aesthetics)
- **Khung cảnh:** Bảng gỗ cổ tích đặt giữa thảm cỏ xanh hoa dại ngát hương của Rừng Số Học.
- **Thanh chuyển Tab trên cùng của Hòm Thư:**
  - Tab 1: 💌 **Lời Khuyên Nene** (Thư hướng dẫn làm lại câu sai của phiên chơi thường — Kế thừa từ Phase 1).
  - Tab 2: 📜 **Đề Thi & Thử Thách** (Mới ở Phase 2 — Biểu tượng cuộn giấy cổ có dấu triện sáp đỏ và ruy băng vàng).
- **Danh sách thẻ Thư Đề Thi (Exam Quest Cards):**
  - Mỗi bức thư là một tấm bìa da cổ tích bo tròn, viền nâu sô-cô-la `#5C3D2E` đậm chất vẽ tay.
  - **Nội dung thẻ:**
    + Tiêu đề đề thi: Font chữ tròn trĩnh tiếng Việt (ví dụ: *"Đề Khảo Sát Giữa Kỳ 1"*, *"Phiếu Luyện Tập Tuần 6"*).
    + Phần thưởng: Biểu tượng túi quả sồi và ngôi sao vàng lấp lánh (ví dụ: `+50 🌰`, `+3 ⭐`).
    + Bạn bồ câu đưa thư Chibi đậu trên góc thư vẫy cánh vui vẻ.
  - **Trạng thái & Nút hành động của đề thi:**
    + 🟡 **Chưa làm:** Nút gỗ vàng cam to bản $\ge 64 \times 88\text{px}$: *"VƯỢT THỬ THÁCH"*.
    + 🔵 **Đang làm dở:** Hiển thị thanh tiến độ hạt mầm xanh (ví dụ: *Đã hoàn thành 3/5 câu*), nút: *"TIẾP TỤC"*.
    + 🟢 **Đã hoàn thành:** Huy hiệu vinh danh rực rỡ, kèm nút bấm: **"LÀM LẠI ĐỀ THI"** để bé ôn luyện củng cố kiến thức bất cứ lúc nào.
- **Nút Đóng Quay Lại:** Nút gỗ tròn Chibi cố định góc trên bên trái màn hình với tọa độ an toàn: `safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)))`, `safeY = 110`.

---

## 2. Màn Hình 05A: Trang Exam Level Path Chuyên Biệt (`05A/exam-level-path`)

### 2.1. Bản Chất Kiến Trúc
- **Không phải modal hay popup đơn điệu, mà là MỘT TRANG / SCENE LEVEL PATH ĐẶC BIỆT DÀNH RIÊNG CHO ĐỀ THI:**
  - Có cấu trúc cuộn màn hình và trải nghiệm tương tự như trang Level Path của từng Island khi bé bấm vào đảo trên Bản đồ thế giới, nhưng mang chủ đề mỹ thuật riêng: **Trường Thi Cổ Tích / Đấu Trường Trí Tuệ**.
  - Background cảnh quan: Con đường mòn lót đá hoa cương dẫn qua cây cầu gỗ bắc qua suối nước trong veo, hai bên là các cột cờ lễ hội và đèn lồng đom đóm lung linh.

### 2.2. Con Đường Level Path & Các Node Câu Hỏi
- **Con đường uốn lượn $N$ Node:**
  - Tự động nạp động (Dynamic Loading) từ CSDL Backend dựa trên `assignmentId`.
  - Nếu đề thi có $N$ câu hỏi $\rightarrow$ sinh ra đúng $N$ node màn chơi tròn số trên con đường (Node Câu 1 $\rightarrow$ Node Câu 2 $\rightarrow$ ... $\rightarrow$ Node Câu $N$).
- **Trạng thái trực quan của từng Node:**
  - 🟢 *Node đã hoàn thành đúng:* Nút đá phát sáng ngôi sao vàng hoặc chiếc lá xanh rực rỡ.
  - 🔵 *Node đang mở:* Nút đá nhảy nhót nhẹ nhàng (Squash & Stretch), có quầng sáng mời gọi bé chạm vào.
  - ⚪ *Node câu hỏi tiếp theo:* Nút đá có dấu chấm hỏi ngộ nghĩnh.
- **Nhân vật đồng hành:**
  - Nhân vật Chibi bé đã chọn (`chosenAvatarId`: Bé Bo Siêu Nhân, Bé Miu Tai Mèo, Bé Dino) đứng tại node câu hỏi hiện tại, quay sang vẫy tay chào bé.
  - Bạn sóc Nene nhảy nhót trên cành cây bên cạnh, phát giọng đọc tiếng Việt 3s ấm áp: *"Chúng mình cùng vượt qua thử thách này nhé!"*.
- **Tương tác chạm (Hitbox & Hop Animation):**
  - Bé chạm vào node $\rightarrow$ nhân vật Chibi nhún người nhảy (hop) lên node đó $\rightarrow$ âm thanh pop vui tai $\rightarrow$ chuyển cảnh mượt mà vào màn chơi tương ứng (`03`–`03G`).
- **Cổng Đích Trao Thưởng Cuối Đường (Finish Arch):**
  - Điểm cuối của con đường là Cổng Cầu Vồng / Tháp Chuông Vinh Danh.
  - Khi bé hoàn thành đủ $N$ câu hỏi, cổng đích bừng sáng, pháo hoa hạt bụi sao lấp lánh (FX Particles) bùng nổ, trao thưởng sao ⭐ và quả sồi cho bé, đồng thời ghi nhận kết quả về Backend để Admin xem bảng điểm.
- **Nút Thoát Quay Về:**
  - Nút tròn gỗ đóng (`close_button`) ở góc an toàn trên bên trái, bấm vào sẽ đưa bé quay trở về lại Hòm Thư an toàn.

---

## 3. Visual Prompt Cho AI Generator (Tham Khảo Concept)

```
2D Chibi Storybook video game level path map for a primary school math exam quest adventure, landscape 16:9 1920x1080. A winding cobblestone trail goes through a magical fairy-tale forest leading to an ancient wooden graduation arch. Along the trail are numbered circular stepping stone nodes (1, 2, 3, 4, 5) with glowing gold stars on completed nodes. A cute chibi superhero boy with a cape stands on the active node. A tiny friendly squirrel companion waves nearby. Warm hand-drawn aesthetic, chocolate brown outlines #5C3D2E, vibrant storybook pastel colors, playful lighting, no web text, zero clutter, kid-friendly game landscape.
```
