# FULL_SCREEN_FLOW — Bản Đồ Đầy Đủ Các Màn Hình Math for Kids

> **Căn cứ:** `MASTER_PLAN.md` (Phiên bản cập nhật đặc tả ngày 29/09/2026 trước khi code).
> **Phân quyền & Ranh giới trải nghiệm cốt lõi:**
> - **Kiến Trúc Phân Hệ `apps/web` (Backend Route Handlers Phase 1 vs Admin CMS Phase 2):**
>   + **Từ Phase 1 (MVP):** `apps/web` đảm nhận vai trò **Backend API & Authentication** thông qua **Next.js Route Handlers** (`/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`), tích hợp **Better Auth** với Google OAuth và kết nối cơ sở dữ liệu **Neon Postgres**. Game Client (`apps/game`) gọi các Route Handlers này để xác thực và đồng bộ tiến độ an toàn.
>   + **Phase 2 (Content Platform & School Ingestion):** Giao diện web người dùng **Admin CMS** (Next.js + Tailwind) mới được kích hoạt dành riêng cho ban quản trị tải tài liệu đề thi DOCX/PDF, giám sát OCR, tạo game mới, xem review Canvas và chỉnh sửa/xóa/ẩn game.
> - **Game Client Trẻ Em & Gia Đình (`apps/game` — Phase 1 MVP):** Là một **TỰA GAME 2D ĐÍCH THỰC** 100% Canvas Phaser 4.2.1, **TUYỆT ĐỐI KHÔNG PHẢI là một web app giả game**. Vận hành hoàn toàn bằng **10 màn chơi tạo sẵn (Pre-built curated games)** của Rừng Số Học bám sát bộ SGK **"Kết nối tri thức với cuộc sống"** (theo Quyết định 3588/QĐ-BGDĐT), gán sẵn nhãn chuẩn 3 Mức độ nhận thức của Bộ GD&ĐT (*Mức 1: Chiếc lá*, *Mức 2: Cành cây*, *Mức 3: Ngôi sao*); hoàn toàn không có chức năng tải tài liệu đề thi trong Phase 1. Mọi icon (sao, quả sồi, lá, cành cây, nút gỗ...), nút bấm và font chữ hiển thị đều **PHẢI ĐƯỢC THIẾT KẾ RIÊNG** theo phong cách Chibi Storybook viền nâu sô-cô-la ấm `#5C3D2E`; **nghiêm cấm 100% việc lấy icon từ HTML/SVG web hay font icon (Lucide, FontAwesome...)**.
> - **Quyền hạn Người chơi (Bé & Cha mẹ là một thể thống nhất):** Dùng chung tài khoản và hồ sơ nhân vật trên client. Bé trực tiếp tương tác chơi các game đã được tạo sẵn/duyệt sẵn. Cha mẹ cùng bé mở **Hồ sơ nhân vật & Sổ nhật ký thám hiểm (Màn 07)** từ icon Avatar/Huy hiệu trên bản đồ để xem tiến độ, thành tích sao/quả sồi, câu đúng/sai theo 3 mức độ nhận thức (Chiếc lá, Cành cây, Ngôi sao), bấm nút **"LÀM LẠI CÂU SAI"** và nhận gợi ý của Nene. **Bé và phụ huynh TUYỆT ĐỐI KHÔNG được chỉnh sửa nội dung hay tham số của game**. Sau khi AI/Nene nhận xét êm dịu, bé chỉ có thể làm lại đúng các câu đã trả lời chưa đúng. Cha mẹ không nạp tài liệu, không quản lý kho game.
> - **Tính Đồng Nhất Nhân Vật Xuyên Suốt (Character Continuity Guarantee):** Nhân vật mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong 12 mẫu Chibi) **BẮT BUỘC** là nhân vật hiển thị và trực tiếp tương tác xuyên suốt trong **TẤT CẢ các màn hình game client** (Màn 02 Bản đồ thế giới, Màn 03 đến 03G Gameplay 10 màn chơi, Màn 04 Khen thưởng, Màn 04B Tổng kết lượt chơi, Màn 05 Nhiệm vụ bổ trợ Nene, Màn 06 Tủ đồ, Màn 07 Sổ nhật ký). Các ảnh mockup chỉ thể hiện nhân vật mẫu minh họa (như Bé Bo); khi lập trình runtime Phaser 4.2.1, engine phải nạp động Sprite nhân vật dựa trên `chosenAvatarId` từ `ChildProfile` của bé. Tuyệt đối không hardcode nhân vật cố định.
> - **Quy tắc hình ảnh:** Các mã màn hình tham chiếu đến ảnh trong `ui-mockups/` nếu đã có. Các màn chưa có ảnh được mô tả rõ đặc tả wireframe và đánh dấu **Chưa có ảnh**.

---

## 1. Sơ Đồ Điều Hướng Tổng Thể Hệ Thống

```mermaid
flowchart TD
  %% CỔNG VÀO & XÁC THỰC
  HOME["00A Cổng vào thế giới game (Landing Page)"] --> AUTH["00B Đăng nhập Google gia đình<br/>(Next.js Route Handlers + Better Auth + Neon Postgres trong apps/web)"]
  AUTH --> HAS{"Đã có hồ sơ bé?"}
  HAS -- "Chưa có" --> CREATE["01 Tạo hồ sơ và chọn nhân vật (1 ô input)"]
  HAS -- "Đã có" --> MAP["02 Bản đồ thế giới (Vương Quốc Lớp 1 & Đảo Khóa)"]
  CREATE --> MAP

  %% HÀNH TRÌNH CHƠI CỦA BÉ (PHASE 1 MVP — 10 MÀN TẠO SẴN)
  MAP --> SELECT["Chọn vùng đất (Rừng Số Học) & Trạm chơi (10 màn tạo sẵn)"]
  SELECT --> GAME["03 Mini-game tương tác vật lý (Phaser 4.2.1)"]
  GAME --> RESULT{"Bé hoàn thành lượt chơi?"}
  RESULT -- "Đúng tất cả" --> WIN["04 Khen thưởng (HOAN HÔ CON! +30 Quả Sồi)"] --> MAP
  RESULT -- "Có câu chưa đúng" --> RETRY_SCREEN["04B Tổng kết lượt chơi & Nêu kỹ năng cần luyện (Mức 1/2/3)"]
  RETRY_SCREEN -- "Bấm Làm lại câu sai (chỉ làm lại các câu chưa đúng)" --> GAME
  RETRY_SCREEN -- "Bấm Về bản đồ" --> MAP
  
  MAP --> MAIL["05 Thư nhiệm vụ bổ trợ của Nene (Remediation Quest)"] --> GAME
  MAP --> CLOSET["06 Tủ đồ & Hành trang"] --> MAP
  MAP --> JOURNAL["07 Hồ sơ bé & Sổ nhật ký thám hiểm (Đánh giá 3 mức độ nhẹ nhàng)"]
  GAME -. "Tạm dừng / Hỗ trợ" .-> PAUSE["18 Tạm dừng và cài đặt âm thanh"]
  PAUSE -. "Tiếp tục" .-> GAME

  %% PHÂN HỆ QUẢN TRỊ ADMIN [PHASE 2] (NẠP TÀI LIỆU, CRUD GAME & DUYỆT / ẨN)
  ADMIN_LOGIN["13 Đăng nhập quản trị [Phase 2]"] --> ADMIN_DASH["14 Bảng điều khiển & Hàng đợi Job AI [Phase 2]"]
  
  %% Nhánh 1: Nạp tài liệu tự động [Phase 2]
  ADMIN_DASH --> DOC_UPLOAD["15A Nạp tài liệu PDF/DOCX/Ảnh trường học lên R2 tạm [Phase 2]"]
  DOC_UPLOAD --> AI_EXTRACT["15B AI trích xuất N câu hỏi & phân loại dạng game [Phase 2]"]
  AI_EXTRACT --> OCR_REVIEW["15C Rà soát OCR, nguồn câu hỏi & kiểm tra toán 100% [Phase 2]"]
  OCR_REVIEW --> GAME_LIST["16A Danh sách N game được tạo từ tài liệu [Phase 2]"]
  
  %% Nhánh 2: Tạo game thủ công [Phase 2]
  ADMIN_DASH --> MANUAL_BUILD["16E Tạo game thủ công (Manual Game Builder) [Phase 2]"]
  MANUAL_BUILD --> GAME_LIST
  
  %% Màn hình Review độc lập & Chỉnh sửa [Phase 2]
  GAME_LIST --> GAME_PREVIEW["16B Màn hình Review & Chơi thử trực tiếp (Phaser Canvas 2D) [Phase 2]"]
  GAME_PREVIEW --> GAME_EDIT["16C Chỉnh sửa thông số / Xóa game không đạt [Phase 2]"]
  GAME_EDIT --> GAME_LIST
  
  %% Duyệt xuất bản hoặc Lưu tạm ẩn (Tách bạch 2 trạng thái) [Phase 2]
  GAME_LIST --> APPROVE{"Lựa chọn phát hành [Phase 2]"}
  
  %% Nhánh 1: Xuất bản công khai [Phase 2]
  APPROVE -- "Xuất bản ngay" --> PUB_ACT["Đổi status = 'published'<br/>+ XÓA FILE NGUỒN KHỎI R2 [Phase 2]"]
  PUB_ACT --> DB_PUB["17 Lưu vào kho game Postgres ('published') [Phase 2]"]
  DB_PUB --> MAP["Hiện lên Bản đồ thế giới cho bé chơi (Màn 02)"]
  
  %% Nhánh 2: Lưu tạm ẩn [Phase 2]
  APPROVE -- "Lưu tạm ẩn" --> HIDE_ACT["Đổi status = 'hidden'<br/>+ XÓA FILE NGUỒN KHỎI R2 [Phase 2]"]
  HIDE_ACT --> DB_HID["17B Lưu vào kho game Postgres ('hidden') [Phase 2]<br/>(Chỉ Admin quản lý trong CMS — TUYỆT ĐỐI KHÔNG HIỆN LÊN BẢN ĐỒ)"]

  %% CRUD kho game đang có & Bật/Tắt ẩn [Phase 2]
  ADMIN_DASH --> MANAGE_GAMES["17B Quản lý CRUD kho game (Sửa, Review, Bật/Tắt Ẩn, Xóa) [Phase 2]"]
  MANAGE_GAMES --> DB_PUB
  MANAGE_GAMES --> DB_HID
  MANAGE_GAMES -. "Ẩn hoặc xóa màn chơi: Bảo toàn 100% điểm số & sao của bé" .-> MAP
```

---

## 2. Luồng Trải Nghiệm Theo Từng Vai Trò

### A. Phân Hệ Người Chơi (Bé Trực Tiếp Chơi — Canvas 2D Phaser 4.2.1)
- **Quy tắc cốt lõi:** Trong Phase 1, bé chơi 10 game tạo sẵn đã được đóng gói và kiểm định trước (không cần Admin CMS duyệt trong lúc chạy). Từ Phase 2, bé chỉ chơi nội dung đề thi mới sau khi Admin đã duyệt xuất bản. Client hoàn toàn deterministic, không gọi LLM tạo nội dung trực tiếp khi bé đang chơi.

```mermaid
flowchart LR
  A["00A Cổng game"] --> B["00B Đăng nhập"] --> C{"Hồ sơ bé?"}
  C -->|Chưa| D["01 Tạo hồ sơ"] --> E["02 Bản đồ Vương Quốc Lớp 1"]
  C -->|Có| E
  E --> F["Chọn trạm chơi cốt lõi (10 màn tạo sẵn Phase 1; Đấu trường đề thi N ải thuộc Phase 2)"] --> G["03 Màn chơi Mini-Game"]
  G --> H{"Kết quả"}
  H -->|Đúng hết| I["04 Khen thưởng (+Sao/Quả sồi)"] --> E
  H -->|Có câu sai| J["04B Nêu kỹ năng cần luyện"]
  J -->|Nút 'Làm lại câu sai'| G
  J -->|Nút 'Về bản đồ'| E
  E -->|Hòm thư sáng| K["05 Nhiệm vụ bổ trợ Nene"] --> G
  E -->|Hành trang| L["06 Tủ đồ"] --> E
  E --> M["07 Xem Hồ sơ & Sổ nhật ký"]
```

### B. Trải Nghiệm Thống Nhất Bé & Cha Mẹ (Hồ Sơ Nhân Vật & Sổ Nhật Ký Thám Hiểm)
- **Quy tắc cốt lõi:** Bé và Cha mẹ là **một thể thống nhất trên client**, cùng mở **Sổ nhật ký thám hiểm (Màn 07)** từ biểu tượng Avatar của bé trên bản đồ. Cha mẹ theo dõi tiến độ, số câu đúng/sai và lời khuyên Nene; bé ngắm tủ đồ và huy hiệu; không tách riêng dashboard quản trị SaaS.

```mermaid
flowchart LR
  A["Bản đồ thế giới (Màn 02)"] -->|Bấm Avatar/Huy hiệu bé| B["07 Hồ sơ nhân vật & Sổ nhật ký"]
  B --> C["Trang 1: Chân dung Chibi, tên, sao, quả sồi & tủ đồ"]
  B --> D["Trang 2: Thời gian học trong tuần (vd: 42 phút)"]
  B --> E["Trang 2: Đánh giá 3 mức độ nhận thức nhẹ nhàng (Chiếc lá - Cành cây - Ngôi sao) & Lời khuyên Nene"]
  B --> F["Trang 2: Nhật ký câu chưa đúng & Lời khuyên ấm áp của Nene"]
  B --> G["Trang 2: Nút 'Làm lại câu sai' để con luyện tập ngay"]
  B --> H["08 Cấu hình gia đình / Bật-tắt Vượt cấp (Fast-track)"]
```

### C. Phân Hệ Quản Trị Viên (Admin CMS — [PHASE 2])

> **[LỘ TRÌNH: TOÀN BỘ PHÂN HỆ NÀY THUỘC PHASE 2]**
> Trong **Phase 1 (MVP)**, hệ thống vận hành hoàn toàn bằng **10 màn chơi tạo sẵn (Pre-built)** bám sát SGK Kết nối tri thức. Phân hệ Admin CMS nạp tài liệu, OCR và duyệt/ẩn game dưới đây được lưu trữ đầy đủ đặc tả để phát triển trong **Phase 2 (Content Platform & School Ingestion)**:

- **Quy tắc cốt lõi (Phase 2):** Admin là bên duy nhất nạp tài liệu trường học, tạo câu hỏi thủ công, duyệt xuất bản/tạm ẩn từng game và quản lý kho game. Khi màn chơi bị ẩn hoặc xóa, điểm số và sao của các bé đã chơi được bảo toàn 100%.

```mermaid
flowchart LR
  A["13 Đăng nhập Admin [Phase 2]"] --> B["14 Bảng điều khiển & Hàng đợi [Phase 2]"]
  
  %% Luồng nạp tài liệu
  B --> C["15A Tải PDF/DOCX/Ảnh đề thi lên R2 tạm [Phase 2]"]
  C --> D["15B AI OCR & Question Engine [Phase 2]"]
  D --> E["15C Rà soát OCR & Kiểm tra toán 100% [Phase 2]"]
  E --> F["16A Danh sách N game tạo từ tài liệu [Phase 2]"]
  
  %% Luồng tạo thủ công
  B --> M["16E Tạo game thủ công (Manual Game Builder) [Phase 2]"]
  M --> F
  
  %% Review & Thao tác
  F --> G["16B Màn hình Review chơi thử (Phaser Canvas) [Phase 2]"]
  F --> H["16C Sửa / Xóa từng game [Phase 2]"]
  F --> I{"Lựa chọn phát hành [Phase 2]"}
  I -->|Xuất bản| PUB["Trạng thái 'published'<br/>+ Xóa file nguồn khỏi R2"]
  I -->|Tạm ẩn| HID["Trạng thái 'hidden'<br/>+ Xóa file nguồn khỏi R2"]
  PUB --> K1["17 Kho Postgres ('published')<br/>→ HIỂN THỊ LÊN BẢN ĐỒ CỦA BÉ"]
  HID --> K2["17B Kho Postgres ('hidden')<br/>→ CHỈ LƯU TRONG CMS, KHÔNG HIỆN CHO BÉ"]
  
  %% Quản lý CRUD kho game
  B --> L["17B Quản lý CRUD kho game: Sửa, Review, Bật/Tắt Ẩn, Xóa [Phase 2]"]
  L --> G
  L --> K1
  L --> K2
```

---

## 3. Danh Mục Màn Hình & Trạng Thái Chi Tiết (Bảng Tổng Kê 2 Phân Hệ)

> **⚠️ QUY TẮC BẢO TRÌ & CẬP NHẬT MÀN HÌNH (SCREEN FLOW MAINTENANCE RULE):**
> 2 Bảng tổng kê dưới đây là **nguồn quy chuẩn duy nhất (Single Source of Truth)** phân loại rạch ròi toàn bộ màn hình theo 2 phân hệ độc lập:
> 1. **Bảng 1 — Phân Hệ Game Client:** Toàn bộ màn hình dành cho Trẻ em & Cha mẹ (100% Canvas 2D Phaser 4.2.1 — Phase 1 MVP).
> 2. **Bảng 2 — Phân Hệ Admin CMS:** Toàn bộ màn hình/trang quản trị dành riêng cho Quản trị viên (Next.js + Tailwind Web App — [Phase 2]).
> Khi có bất kỳ sự thay đổi luồng, bổ sung màn hình mới, điều chỉnh cơ chế hoặc cập nhật mockup/wireframe, **bắt buộc phải cập nhật trực tiếp vào 2 Bảng này** để bảo đảm tính thống nhất cho toàn bộ tài liệu và đội ngũ phát triển.

---

### BẢNG 1: TOÀN BỘ MÀN HÌNH PHÂN HỆ GAME CLIENT (Dành Cho Trẻ Em & Cha Mẹ — 100% Canvas 2D Phaser 4.2.1 — Phase 1 MVP)

| Mã | Tên Màn Hình / Trạng Thái | Đối Tượng & Quyền | Thành Phần Giao Diện & Cơ Chế Cốt Lõi | Quy Chuẩn Mỹ Thuật & Tương Tác (UI/UX) | Ảnh Tham Khảo / Mockup |
|:---:|---|---|---|---|:---:|
| **00A** | **Cổng vào thế giới game** *(Home Landing Page)* | Bé & Cha mẹ truy cập | Cánh cổng cổ tích ngập tràn ánh nắng; Sóc Nene và các bạn Chibi vẫy chào vui vẻ; bảng gỗ dây leo mang tên trò chơi; 2 nút gỗ to bản: **"BẮT ĐẦU CHƠI NGAY"** và **"KHÁM PHÁ CÙNG CHA MẸ"**. | 100% 2D Storybook Canvas, mây trôi đa tầng Parallax, âm thanh đón chào vui tai; Zero-Text áp lực; không dùng giao diện web marketing chữ khô khan. | Chưa có ảnh riêng |
| **00B** | **Đăng nhập / Đăng ký Google 1-chạm** | Cha mẹ & Bé | Khung gỗ giấy da cổ tích; nút Google OAuth to bản: *"Đăng Nhập Bằng Google Để Lưu Tiến Độ Của Con"*; cam kết bảo vệ dữ liệu trẻ em; tự động chuyển tiếp vào Tạo nhân vật (nếu mới) hoặc Bản đồ thế giới (nếu đã có). Gọi **Next.js Route Handlers trong `apps/web` (`/api/auth/*`)** sử dụng **Better Auth** với Google OAuth; lưu phiên và tài khoản vào **Neon Postgres**. | Nút gỗ nổi khối, hiệu ứng nảy co dãn đàn hồi (Squash & Stretch), không dùng popup web thô cứng. | Chưa có ảnh riêng |
| **01** | **Tạo hồ sơ & Chọn nhân vật** | Bé (Cha mẹ hỗ trợ) | Bé tự do vuốt chọn 1 trong **12 hình mẫu Chibi 2D** thiết kế sẵn; **duy nhất 1 ô input chung**: *"Tên hoặc Biệt danh của con"*; khay thẻ chạm gợi ý nhanh (*Bo*, *Bin*, *Bông*, *Nhím*, *Miu*...). Lưu hồ sơ vào Neon Postgres qua Next.js Route Handler `/api/child-profile`. | Tỷ lệ Chibi 1:2, viền sô-cô-la mềm `#5C3D2E` 3–4px; font chữ tiểu học nét mập bo tròn; âm thanh gõ nhẹ vui tai. | [`01_player_character_select.jpg`](ui-mockups/01_player_character_select.jpg) |
| **02** | **Bản đồ thế giới phiêu lưu** *(World Map)* | Bé & Cha mẹ | Hải trình 5 Khối Lớp: Đại lục thống nhất **"Vương Quốc Lớp 1"** (gồm 6 vùng đất; mở Rừng Số Học 10 màn tạo sẵn); 4 hòn đảo *Lớp 2, 3, 4, 5* khóa mây mờ; Nhân vật của bé cõng Nene (Sprite động hiển thị theo đúng `chosenAvatarId` trong 12 mẫu Chibi bé đã chọn ở Màn 01; ảnh mockup minh họa mẫu Bé Bo); túi Hành Trang; quỹ ⭐ Sao và Quả sồi. | Bản đồ vẽ tay 2D cuộn mượt mà; các trạm chơi nổi khối gỗ phát sáng; chạm trạm chơi nảy sao lấp lánh; tạo tâm lý háo hức khám phá. | [`02_player_world_map.jpg`](ui-mockups/02_player_world_map.jpg) |
| **03** | **Chạm & Đếm** *(Tap & Count)* | Bé trực tiếp chơi | Cơ chế gameplay đếm trực quan: chạm vào từng quả táo, quả sồi, ngôi sao; số đếm nhảy nảy kèm giọng đọc tiếng Việt đếm to theo từng nhịp chạm. Nhân vật của bé (theo `chosenAvatarId`) đứng tương tác và vỗ tay cùng bạn Nene khi hoàn thành mỗi nhịp đếm. | Touch hitbox $\ge 64\text{px} \times 88\text{px}$; hạt sáng sparkle bung tỏa; giọng đọc Nene nhắc nhở tự động sau 3 giây bé dừng tay. | Chưa có ảnh riêng |
| **03A** | **Kéo thả vật thể** *(Drag & Drop)* | Bé trực tiếp chơi | Kéo quả táo vào giỏ hoặc bớt quả ra ngoài để thực hiện phép cộng (gộp vào) hoặc phép trừ (bớt đi) trong phạm vi 10 chuẩn SGK Kết Nối Tri Thức. Nhân vật của bé cùng Nene đứng bên cạnh giỏ cổ vũ và thể hiện biểu cảm squash & stretch hào hứng. | Nam châm tự hút (magnetic snap $< 50\text{px}$); tween squash & stretch khi thả; âm chord chime thánh thót khi đúng. | Chưa có ảnh riêng |
| **03B** | **Trục số bước nhảy** *(Number Line)* | Bé trực tiếp chơi | Điều khiển nhân vật Chibi của chính bé (nạp động theo `chosenAvatarId`) nhảy tiến / nhảy lùi trên các phiến đá sỏi đánh số tự nhiên để tìm kết quả phép tính hoặc số còn thiếu. Nene bay/nhảy theo trên vai hoặc bên cạnh. | Bước nhảy vật lý đàn hồi; phiến đá lún nhẹ rồi nảy lên; âm thanh bước chân lách cách sỏi đá vui tươi. | Chưa có ảnh riêng |
| **03C** | **Cán cân so sánh** *(Compare Balance)* | Bé trực tiếp chơi | Cân bập bênh cành cây gỗ tự nhiên; giỏ táo hai bên; kéo thả các phiến gỗ mang dấu `>`, `<`, `=` vào đĩa cân trung tâm để so sánh số lượng hoặc phép tính. Nhân vật của bé và Nene cùng đứng quan sát cân bập bênh nghiêng. | Cán cân nghiêng chuyển động mượt mà theo trọng lượng thực tế; cân bằng khi chọn đúng; Nene và nhân vật vỗ tay nhảy mừng. | [`03_player_gameplay_compare.jpg`](ui-mockups/03_player_gameplay_compare.jpg) |
| **03D** | **Sắp xếp dãy số** *(Sort)* | Bé trực tiếp chơi | Kéo các quả trứng chim hoặc phiến gỗ số sắp xếp theo thứ tự từ bé đến lớn hoặc từ lớn đến bé để qua cầu gỗ. Nhân vật của bé cùng Nene đứng đầu cầu quan sát. | Snap chính xác vào tổ chim; hiệu ứng hào quang vàng sáng bừng khi xếp đúng; bloop nhẹ nhàng khi chưa khớp. | Chưa có ảnh riêng |
| **03E** | **Khối số còn thiếu** *(Missing Number)* | Bé trực tiếp chơi | Đặt phiến đá số thích hợp vào chỗ trống trong phép tính hoặc dãy số quy luật để sửa chữa con đường đá cho nhân vật của bé bước qua. | Khối đá nổi khối 2D viền nâu sô-cô-la; âm thanh gắn đá vào tường thành cổ tích đầm chắc, tactile. | Chưa có ảnh riêng |
| **03F** | **Cổng xếp hình** *(Puzzle Gate)* | Bé trực tiếp chơi | Ghép các hình phẳng (hình vuông, hình tròn, hình tam giác, hình chữ nhật) vào ổ khóa cổng thành để mở đường cho nhân vật của bé và Nene tiến vào khu rừng. | Hình khối phẳng bo góc mềm mại theo SGK; màu sắc tươi sáng; giọng đọc tiếng Việt chuẩn tên từng hình học. | Chưa có ảnh riêng |
| **03G** | **Thử thách boss thân thiện** *(Boss Review)* | Bé trực tiếp chơi | Màn thử thách cuối vùng đất: nhân vật của bé cùng Nene giúp Bác Gấu Khổng Lồ hoặc Thần Rừng giải chuỗi câu đố tổng hợp để dọn dẹp cây đổ mở đường sang làng kế tiếp. | Boss biểu cảm ngộ nghĩnh, không có tính bạo lực; âm nhạc hào hùng cổ tích; hoàn thành được trao tặng Huy hiệu Thần Rừng. | Chưa có ảnh riêng |
| **04** | **Khen thưởng sau màn chơi** *(Victory)* | Bé trực tiếp chơi | Biển gỗ **"HOAN HÔ CON!"**; 3 sao vàng nảy lấp lánh; rương kho báu mở nắp bung quả sồi (+30); nhân vật của bé cùng Nene nhảy cẫng ăn mừng; nút to bản **"TIẾP TỤC"** và **"CHƠI LẠI"**. | Pháo hoa giấy sắc màu rơi chậm; âm nhạc chiến thắng rộn rã; 100% tiếng Việt thuần túy; kích thích mạnh mẽ niềm vui hoàn thành. | [`04_player_victory_screen.jpg`](ui-mockups/04_player_victory_screen.jpg) |
| **04B** | **Tổng kết lượt chơi & Nêu kỹ năng cần luyện** | Bé & Cha mẹ | Giao diện tổng kết dịu êm khi có câu chưa đúng: hiển thị câu làm tốt và kỹ năng cần luyện phân loại theo chuẩn 3 Mức độ nhận thức của Bộ GD&ĐT (*Mức 1: Chiếc lá*, *Mức 2: Cành cây*, *Mức 3: Ngôi sao*); nhân vật của bé và Nene cùng nở nụ cười ấm áp động viên; nút to bản **"LÀM LẠI CÂU SAI"** (chỉ gom đúng các câu bé làm chưa đúng trong lượt vừa chơi để làm lại, không ép chơi lại câu đã làm đúng) và nút **"VỀ BẢN ĐỒ"**. **Bé và phụ huynh tuyệt đối không chỉnh sửa nội dung game; sau khi Nene/AI nhận xét, bé chỉ thực hiện làm lại các câu đã trả lời sai**. | Tuyệt đối không có dấu X đỏ hay âm thanh trừng phạt; Nene nghiêng đầu động viên bằng giọng đọc; chỉ rõ điểm nhầm qua hình vẽ ngộ nghĩnh. | Chưa có ảnh riêng |
| **05** | **Hòm thư nhiệm vụ bổ trợ Nene** *(Remediation)* | Bé trực tiếp chơi | Hòm thư gỗ trên Cây Cổ Thụ rung rinh phát sáng; cuộn giấy da cổ tích mời nhân vật của bé làm nhiệm vụ 3 phút hái cà rốt giúp Thỏ ($5 - 3 = ?$); thưởng x2 quả sồi. | Tự động gom đúng các câu bé làm chưa đúng trong phiên chơi thành màn luyện ngắn có Nene và nhân vật của bé đồng hành. | [`05_player_remediation_quest.jpg`](ui-mockups/05_player_remediation_quest.jpg) |
| **06** | **Tủ đồ của bé** *(Closet & Hành trang)* | Bé (Cha mẹ cùng xem) | Biển gỗ **"TỦ ĐỒ CỦA BÉ"**; nhân vật Chibi của chính bé (theo `chosenAvatarId`) đứng trên bục gỗ xoay thử nón rơm, balo khủng long, cánh thiên thần, tai mèo; giá tiền bằng quả sồi và sao tích lũy; nút **"QUAY LẠI"**. | Nhân vật Chibi xoay vòng thử đồ biểu cảm thích thú; thúc đẩy động lực tích lũy sao qua giải toán chăm chỉ. | [`06_player_closet.jpg`](ui-mockups/06_player_closet.jpg) |
| **07** | **Sổ nhật ký thám hiểm của bé** *(Hồ sơ & Đồng hành)* | Bé & Cha mẹ cùng xem | Cuốn sổ cổ tích bằng gỗ & giấy da (mở từ avatar bé trên bản đồ): **Trang 1** là Hồ sơ nhân vật Chibi của bé (hiện avatar đúng `chosenAvatarId` và biệt danh bé đặt), ⭐ sao, quả sồi tích lũy; **Trang 2** là Sổ nhật ký học tập cùng con: thời gian học tuần (vd: 42 phút), báo cáo chuẩn 3 Mức độ nhận thức Bộ GD&ĐT dịu êm (*Mức 1 Chiếc lá, Mức 2 Cành cây, Mức 3 Ngôi sao*) kèm số câu đạt, nhật ký câu hay nhầm, nút to bản **"LÀM LẠI CÂU SAI"** và lời khuyên ấm áp của Nene. Bé và phụ huynh không có quyền sửa nội dung game. | **Trải nghiệm thống nhất 100% trong Canvas 2D; KHÔNG TÁCH dashboard web riêng**; ngôn ngữ dịu êm, không áp lực số liệu % khô cứng; gắn kết cha mẹ và bé. | [`07_parent_dashboard.jpg`](ui-mockups/07_parent_dashboard.jpg) *(cần vẽ lại style sổ cổ tích)* |

| **08** | **Cấu hình tài khoản gia đình** | Cha mẹ quản lý | Quản lý thông tin hồ sơ các bé; công tắc gạt gỗ bật/tắt chế độ Vượt cấp (Fast-track). Tuyệt đối không có tính năng nạp tài liệu hay sửa game. | Điều khiển tối giản, bảo vệ quyền riêng tư; giao diện phiến gỗ giấy da ấm áp đồng nhất phong cách game. | Chưa có ảnh riêng |
| **18** | **Tạm dừng & Điều khiển phụ huynh** | Cha mẹ & Bé | Menu mở khi bấm bánh răng gỗ: Nút tiếp tục; thanh trượt âm lượng nhạc nền/hiệu ứng/giọng đọc; công tắc giảm chuyển động/nhấp nháy; nút thoát an toàn về bản đồ. | Nút bấm to bản dễ chạm; tự động tạm dừng animation và đồng hồ game; bảo vệ thính giác và thị giác trẻ nhỏ. | Chưa có ảnh riêng |
| **19** | **Phản hồi xúc giác trong gameplay** *(Game Juice)* | Bé trực tiếp tương tác | Quy chuẩn phản hồi xúc giác toàn game: Squash & Stretch nảy co dãn khi chạm; nam châm hút khi thả đúng; rung nhẹ (jiggle 8px) và âm bloop êm ái khi chưa đúng. | Quy chuẩn kỹ thuật Phaser 4.2.1 pinned; đảm bảo cảm giác chạm đầm tay, tactile & joyful; tuyệt đối không dùng buzzer gay gắt. | Chưa có ảnh riêng |
| **20B** | **Trạng thái mất mạng & Ngoại tuyến** | Bé & Cha mẹ | Ghi nhận attempts tức thì vào IndexedDB trình duyệt; bé chơi tiếp 10 màn tạo sẵn bình thường; tự động gửi mẻ sync khi có mạng lại bằng Idempotency Key. | Biểu tượng chim bồ câu đưa thư ngủ gật đáng yêu; thông báo êm dịu, không gián đoạn game; không mất sao/quả sồi của bé. | Chưa có ảnh riêng |
| **20C** | **Trạng thái âm thanh không phát / Mất asset** | Bé trực tiếp chơi | Tự động chuyển sang chế độ không âm thanh hoặc dùng asset dự phòng an toàn; giữ cho phiên chơi không bị crash. | Không hiện crash error; Nene ra hiệu bằng cử chỉ tay thay thế lời đọc nếu âm thanh chưa kịp tải. | Chưa có ảnh riêng |
| **20D** | **Trạng thái phiên đăng nhập hết hạn** | Cha mẹ | Hộp thoại thông báo nhẹ nhàng hiển thị khi phiên Google OAuth hết hạn; bảo toàn toàn bộ tiến độ offline và cho phép cha mẹ đăng nhập lại 1 chạm. | Khung giấy da thân thiện, không lộ mã lỗi kỹ thuật; dữ liệu làm bài của bé được giữ nguyên vẹn. | Chưa có ảnh riêng |

---

### BẢNG 2: TOÀN BỘ MÀN HÌNH / TRANG PHÂN HỆ ADMIN CMS (Dành Riêng Cho Quản Trị Viên — Next.js Web App — [PHASE 2])

> **[LỘ TRÌNH TRIỂN KHAI: TOÀN BỘ PHÂN HỆ ADMIN CMS THUỘC PHASE 2]**
> Trong **Phase 1 (MVP)**, hệ thống sử dụng **100% game tạo sẵn** (10 màn chơi Rừng Số Học chuẩn SGK), hoàn toàn không có tính năng nạp tài liệu hay CMS quản trị. Toàn bộ bảng danh mục dưới đây được bảo lưu đặc tả để triển khai trong **Phase 2 (Content Platform & School Ingestion)**:

| Mã | Tên Màn Hình / Chức Năng Quản Trị | Vai Trò & Quyền Hạn | Thành Phần Giao Diện & Quy Trình Xử Lý | Cơ Chế Kỹ Thuật & Ranh Giới Bảo Mật | Ảnh Tham Khảo / Mockup |
|:---:|---|---|---|---|:---:|
| **13 [Phase 2]** | **Đăng nhập Quản trị viên** | Quản trị viên (Admin) | Cổng đăng nhập bảo mật hai lớp (2FA) dành riêng cho ban quản trị vận hành nội dung trường học. | Next.js Route Handlers trong `apps/web`, Better Auth với Neon Postgres, mã hóa mật khẩu, chặn IP lạ, audit log ghi nhận phiên làm việc. | Chưa có ảnh riêng |
| **14 [Phase 2]** | **Bảng điều khiển & Hàng đợi Job AI** *(Dashboard)* | Quản trị viên (Admin) | Thống kê số lượng tài liệu đã nạp, danh sách các tác vụ OCR đang chạy ngầm, hàng đợi game đang chờ Admin review duyệt xuất bản. | Dashboard Next.js + Tailwind; hiển thị tiến độ job xử lý bất đồng bộ; cảnh báo tài liệu có trang scan mờ. | Chưa có ảnh riêng |
| **15A [Phase 2]** | **Nạp tài liệu trường học** *(Upload)* | Quản trị viên (Admin) duy nhất | Khu vực kéo thả file đề thi, phiếu bài tập (PDF, DOCX, ảnh chụp); kiểm tra MIME type, kích thước, magic bytes; lưu tạm thời vào Cloudflare R2 riêng tư. | Private R2 bucket; URL ký hạn ngắn; chỉ lưu tạm thời phục vụ OCR. Học sinh và phụ huynh tuyệt đối không có quyền tải file. | Chưa có ảnh riêng |
| **15B [Phase 2]** | **Tiến trình AI bóc tách OCR & Phân loại** | Tác vụ ngầm & Admin theo dõi | Gemini Vision OCR giải mã chữ in tiếng Việt, số học và phân loại bài toán vào 1 trong 5 dạng mini-game SGK Kết Nối Tri Thức. | AI batch job chạy offline; trích xuất theo từng trang kèm bounding box và độ tin cậy (confidence) của từng trường dữ liệu. | Chưa có ảnh riêng |
| **15C [Phase 2]** | **Rà soát OCR & Kiểm tra toán học** | Quản trị viên (Admin) | Giao diện đối chiếu song song: bên trái là ảnh crop câu hỏi gốc từ tài liệu; bên phải là text số hóa và kết quả deterministic code validation 100%. | Đánh dấu cờ `NEEDS_ADMIN_REVIEW` nếu scan mờ; code TypeScript kiểm tra logic đáp án; Admin trực tiếp chỉnh sửa; không để AI bịa câu. | Chưa có ảnh riêng |
| **16A [Phase 2]** | **Danh sách từng game tạo từ tài liệu** | Quản trị viên (Admin) | Bảng danh sách $N$ mini-game độc lập được tạo ra từ tài liệu nạp vào; hiển thị dạng game, kỹ năng SGK, đáp án chuẩn và trạng thái kiểm tra. | Cho phép Admin chọn xem từng game, bấm nút sửa thông số hoặc xóa bỏ vĩnh viễn các game không đạt yêu cầu. | [`08_admin_cms_pipeline.jpg`](ui-mockups/08_admin_cms_pipeline.jpg) |
| **16B [Phase 2]** | **Màn hình Review chơi thử trực tiếp** | Quản trị viên (Admin) | Khung Canvas tương tác nhúng trực tiếp Phaser 4.2.1 bên trong Next.js: Admin chơi thử trực tiếp từng game y hệt góc nhìn của bé (hitbox, âm thanh, giọng đọc 3s). | Khung chơi thử 60fps chân thực; dùng EventBridge giao tiếp giữa Phaser Canvas và Web Shell CMS; kiểm định chất lượng trước khi phát hành. | Chưa có ảnh riêng |
| **16C [Phase 2]** | **Chỉnh sửa thông số / Xóa từng game** | Quản trị viên (Admin) | Form điều chỉnh số liệu toán học, đáp án đúng/sai, lời thoại tiếng Việt của Nene hoặc bấm nút xóa bỏ hẳn mini-game lỗi khỏi danh sách. | Cập nhật trực tiếp vào Game Blueprint nháp; code re-validate tính đúng đắn trước khi lưu; bảo đảm độ chính xác sư phạm 100%. | Chưa có ảnh riêng |
| **16D [Phase 2]** | **Duyệt phát hành / Lưu tạm ẩn & Xóa R2** | Quản trị viên (Admin) | Hai nút hành động: **"DUYỆT & XUẤT BẢN"** (`status = 'published'`) hoặc **"LƯU TẠM ẨN"** (`status = 'hidden'`); Game mới được thêm nối tiếp vào Postgres (không ghi đè). | **LẬP TỨC XÓA VĨNH VIỄN FILE TÀI LIỆU NGUỒN KHỎI CLOUDFLARE R2** ngay khi Admin bấm duyệt; tuân thủ bảo mật dữ liệu học đường tuyệt đối. | Chưa có ảnh riêng |
| **16E [Phase 2]** | **Tạo game thủ công** *(Manual Game Builder)* | Quản trị viên (Admin) | Form tạo câu hỏi trực tiếp trên CMS mà không cần nạp file: chọn khối lớp, chọn kỹ năng SGK, chọn dạng mini-game, nhập số liệu, đáp án đúng/sai, lời thoại Nene. | Phục vụ biên tập viên tạo nhanh các màn chơi mới bổ trợ hoặc đề thi thử mà không cần scan giấy tờ; hỗ trợ review chơi thử trước khi lưu. | Chưa có ảnh riêng |
| **17 [Phase 2]** | **Cây kỹ năng 13 chủ đề SGK Kết Nối Tri Thức** | Quản trị viên (Admin) | Cây thư mục quản lý khung chương trình chuẩn: 13 chủ đề SGK Kết Nối Tri Thức (theo Quyết định 3588/QĐ-BGDĐT); quản lý quan hệ tiên quyết (prerequisites). | Data model chuẩn GDPT 2018; liên kết chặt chẽ với kho Game Blueprints; bảo đảm 100% câu hỏi bám sát chuẩn kiến thức quốc gia. | Chưa có ảnh riêng |
| **17B [Phase 2]** | **Quản lý CRUD kho game & Bật/Tắt Ẩn** | Quản trị viên (Admin) | Bảng điều khiển toàn bộ game trong hệ thống: Tìm kiếm, lọc theo chủ đề, xem trước (Review), sửa nội dung, **Bật/Tắt Ẩn (`hidden` / `published`)**, Xóa mềm (`deleted`). | **Soft-delete & Versioning bảo toàn 100% điểm số, số sao và tiến trình lịch sử của học sinh**; màn chơi ẩn sẽ không hiện lên bản đồ bé mới. | Chưa có ảnh riêng |
| **20A [Phase 2]** | **Trạng thái tệp nạp vào sai định dạng / hỏng / scan mờ** | Quản trị viên (Admin) | Hệ thống phát hiện file độc hại, file mật khẩu, file scan quá mờ hoặc lỗi định dạng; dừng xuất bản và thông báo rõ nguyên nhân cho Admin nạp lại trang rõ nét hơn. | Phòng chống prompt-injection; không tự động suy diễn đề bài khi OCR thiếu tin cậy; bảo vệ an toàn cho toàn hệ thống. | Chưa có ảnh riêng |

---

## 4. Quy Tắc Triển Khai Cốt Lõi

1. **Ranh giới nội dung tuyệt đối:** Trong Phase 1, bé chơi 10 game tạo sẵn đã được kiểm duyệt và đóng gói sẵn trong hệ thống (seed data), không cần CMS hoạt động lúc chạy. Từ Phase 2, bé chỉ chơi game mới sau khi Admin duyệt xuất bản. AI chỉ hoạt động trong pipeline biên soạn offline của Admin ở Phase 2, không tự sinh hay sửa game trong client của bé.
2. **Khôi phục học tập thân thiện:** Sau mỗi lượt chơi, hệ thống nêu rõ kỹ năng cần luyện và cung cấp nút **"Làm lại câu sai"** để bé khắc sâu kiến thức ngay lập tức mà không có cảm giác trừng phạt.
3. **Phân kỳ Đánh giá Năng lực rõ ràng (Mastery & Thang 3 mức độ):**
   - **MVP:** Vứt bỏ hoàn toàn công thức 0–100 và tỷ lệ 70/20/10. Áp dụng chuẩn 3 mức độ nhận thức của Bộ GD&ĐT đã được chuyển hóa nhẹ nhàng, ấm áp (*Nhận biết nhanh nhạy - Mức 1*, *Tính toán vững vàng - Mức 2*, *Thử thách thông minh - Mức 3*), trực quan hóa câu sai kèm biểu tượng (Chiếc lá, Cành cây, Ngôi sao) và cung cấp nút to bản **"Làm lại câu sai"** cùng Màn luyện bổ trợ 3 phút.
   - **Post-MVP:** Nghiên cứu áp dụng chỉ số Mastery 0–100 khi có đủ tập dữ liệu kiểm chứng thực tế và được Founder chính thức phê duyệt.
4. **Bảo mật tệp nguồn (Phase 2):** Tệp tài liệu trường học (PDF/DOCX/ảnh) chỉ lưu tạm thời trong quá trình xử lý; **xóa vĩnh viễn khỏi Cloudflare R2 ngay khi Admin duyệt xuất bản**. Game mới được thêm nối tiếp vào danh mục bài học trong Postgres, không thay thế game đã có.
5. **Định Vị Game Client Đích Thực — 100% Custom Game Art & Typography (CẤM Icon HTML/Web):**
   - Phân hệ Client của bé và gia đình (`apps/game`) phải mang lại trải nghiệm như một tựa game console/mobile cao cấp, render 100% trên Canvas 2D Phaser 4.2.1; **tuyệt đối không phải web app giả game**.
   - Mọi icon (sao, quả sồi, chiếc lá Mức 1, cành cây Mức 2, ngôi sao Mức 3, trái tim, mũi tên...), nút bấm và khung viền đều phải là **Game Sprites được vẽ riêng** theo Style Chibi Storybook viền nâu sô-cô-la ấm `#5C3D2E`; **nghiêm cấm 100% việc lấy icon từ HTML/SVG web, font icon (Lucide, FontAwesome...) hay Unicode thô**.
   - Font chữ trong game là custom game display fonts bo tròn nét mập (như *Baloo 2*, *Nunito*) có stroke viền nâu nổi bật.
   - Phân hệ Admin CMS (`apps/web`) được phép là Web App hiện đại (Next.js + Tailwind), riêng khu vực Review Canvas nhúng game Phaser để kiểm tra chính xác.
6. **Phân Kỳ Triển Khai & Quy Tắc Cốt Lõi Đã Chốt:**
   - **Vai trò của `apps/web`:** Phase 1 sử dụng **Next.js Route Handlers trong `apps/web`** cho Backend API (`/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`) và xác thực. Chỉ giao diện **Admin CMS Web UI** (tải đề, OCR, duyệt/sửa/xóa game) mới thuộc Phase 2; Backend/API trong `apps/web` được dùng ngay từ Phase 1.
   - **Xác thực & Cơ sở dữ liệu:** Sử dụng duy nhất **Better Auth** với **Google OAuth** và **Neon Postgres** (serverless).
   - **Kho Game:** Phase 1 sử dụng **100% game tạo sẵn (Pre-built)** gồm 10 màn chơi cốt lõi Rừng Số Học. Ban quản trị tải tài liệu DOCX/PDF, tạo game mới, xem review từng loại game trên Canvas nhúng và chỉnh sửa/xóa/ẩn game là các chức năng của **Phase 2**.
   - **Thang 3 Mức Độ Nhận Thức:** Chuẩn 3 mức độ của Bộ GD&ĐT (*Mức 1: Chiếc lá*, *Mức 2: Cành cây*, *Mức 3: Ngôi sao*) nằm trọn trong MVP, được thể hiện rõ nét ở Sổ nhật ký (Màn 07) và Màn hình tổng kết lượt chơi (Màn 04B).
   - **Quyền hạn Nội dung Game:** Bé và phụ huynh **tuyệt đối không được chỉnh sửa nội dung game**. Sau khi Nene/AI nhận xét ấm áp, bé có thể bấm nút **"LÀM LẠI CÂU SAI"** để làm lại đúng các câu đã trả lời sai trong lượt vừa chơi.
   - **Nguồn Học Liệu:** Duy nhất bộ SGK **"Kết nối tri thức với cuộc sống"** theo **Quyết định 3588/QĐ-BGDĐT**, đảm bảo tính chuẩn mực giáo dục quốc gia.
