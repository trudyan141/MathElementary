# FULL_SCREEN_FLOW — Bản Đồ Đầy Đủ Các Màn Hình Math for Kids

> **Founder nghiệm thu Làng Phép Cộng — 05/10/2026:** Founder xác nhận đảo Cộng đã OK và đã manual test; gói đảo 12 trạm (11 thường + boss 10 vòng) là **accepted-by-Founder**. Các dòng QA pending của đảo Cộng ở snapshot cũ được thay bằng xác nhận này; không suy toàn Phase 3/sáu đảo, gallery/R2 hoặc kiểm seam native đã hoàn tất. Giữ catalog/revision/placement đã duyệt. Client đã triển khai tối ưu nhận sồi/texture/handoff theo Founder duyệt, runtime `phase3-v24-client-performance`; xem [báo cáo implementation](reports/client-performance-implementation-2026-10-05.md). Các checks đã PASS; iPhone12 FPS/Canvas và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng hiện tại (12baseline +3Admin bổ sung), không đổi payload/revision/placement; chưa mở đảo mới hoặc deploy.
> **Cập nhật gameplay 04/10/2026 (hiệu lực cao hơn các đoạn Phase 1 lịch sử bên dưới):** Forest map hiện có 18 placements: chín trạm seed thường `nf_001–nf_009`, bảy trạm `nf_011–nf_017`, game xe buýt `nf_018` ngay trước boss, và boss `nf_010` ở cuối. 17 game thường nằm trong pool boss: mỗi phiên chọn ngẫu nhiên 10 level khác nhau, có thể gồm xe buýt, rồi sắp theo độ khó. Chu kỳ map thường đầu tiên gồm ba lượt; chỉ lượt thứ ba trả 3 sồi, 0 sao. Mỗi chu kỳ replay cũng gồm ba lượt; chỉ lượt thứ ba trả tổng cộng 1 sồi/chu kỳ. Hai lượt đầu của từng chu kỳ tự chuyển sang câu/đề tiếp theo, không hiện màn rương trung gian. Sai thì làm lại chính câu đó; Hộp thư lưu một lần/câu/lượt; sau năm lỗi mới hiện icon để bấm xem đáp án. Không có thanh/con số tiến độ. Boss điều phối 10 mini-game rừng khác nhau, tăng dần độ khó; lần đầu 30 sồi/3 sao/huy hiệu, replay 10 sồi/1 sao. [Kế hoạch và tình trạng implementation](phases/phase-01-mvp-client/gameplay-refactor-plan-review.md).
> **Trạng thái 01/10/2026:** Founder xác nhận Phase1 **DONE**, map/closet đã fix. Phase2 plan từ baseline `266df0a` là draft review; catalog/Admin/OCR/exam chưa code. ID mới ADM-18/ADM-19/05A là đề xuất review 2.1, tránh client 18/19. [Plan](phases/phase-02-admin-platform/implementation-plan.md), [inventory](phases/phase-02-admin-platform/screen-inventory.md).

## Founder review runtime update — 01/10/2026

Source chi tiết: [Phase 1 review implementation](phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026). Tên Vùng đất toán học; 01 là roster Tiếp tục/Tạo mới/xóa tối đa 3 childId độc lập, giữ 3 model MVP + 9 khóa. Google DB roster ownership, guest localStorage legacy migration. 02 node hop → vào gameplay trực tiếp; bảng yêu cầu ở trong 03–03G, không nút trên path; Chơi lại tạo bài luyện mới chỉ sau hoàn thành; sao không đè nhãn, boss flag chân tại node. Cài đặt thay Gia đình; wardrobe PNG riêng. autoHints OFF mặc định toàn game, requirements ON; bật/tắt độc lập, mute không bật hints. Practice generator shared deterministic version/seed/template, 0 sao/sồi/unlock/quest, retry đúng instance, history riêng; Phase 3 mở rộng constraints và reuse assets theo từng màn. Các yêu cầu chữ Việt hỗ trợ khi tắt tiếng override Zero-Text tuyệt đối. Code/headless ready review; visual acceptance và OAuth/Neon thật chưa được xác nhận.


> **Tên sản phẩm — Founder 01/10/2026:** UI dùng **Vùng đất toán học**, mô tả **Cùng Nene khám phá vùng đất toán tiểu học**; áp dụng cả initial loading 00C, landing, lời chào, tên tab/PWA và web UI. Tên cũ trong hình mockup hoặc lịch sử tài liệu không quyết định chữ runtime.

> **Implementation 01/10/2026:** 23 client screen/state IDs and ten Forest seeds implemented under the approved 3-hero MVP scope; new screens await combined Founder QA. Real Google OAuth/Neon/Cloud TTS remain configuration/integration gates. See [Phase 1 current delivery](phases/phase-01-mvp-client/README.md#current-delivery-and-final-review--01102026). Pause preserves the active scene; Google provider navigation retains local profile/rewards/event queue.



> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

> **Căn cứ:** `MASTER_PLAN.md` (Phiên bản cập nhật đặc tả ngày 29/09/2026 trước khi code).
> **Phân quyền & Ranh giới trải nghiệm cốt lõi:**
> - **Kiến Trúc Phân Hệ `apps/web` (Backend Route Handlers Phase 1 vs Admin CMS Phase 2):**
>   + **Từ Phase 1 (MVP):** `apps/web` đảm nhận vai trò **Backend API & Authentication** thông qua **Next.js Route Handlers** (`/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`), tích hợp **Better Auth** với Google OAuth và kết nối cơ sở dữ liệu **Neon Postgres**. Game Client (`apps/game`) gọi các Route Handlers này để xác thực và đồng bộ tiến độ an toàn.
>   + **Phase 2 (Content Platform & School Ingestion):** Giao diện web người dùng **Admin CMS** (Next.js + Tailwind) mới được kích hoạt dành riêng cho ban quản trị tải tài liệu đề thi DOCX/PDF, giám sát OCR, tạo game mới, xem review Canvas và chỉnh sửa/xóa/ẩn game.
> - **Game Client Trẻ Em & Gia Đình (`apps/game` — Phase 1 MVP):** Là một **TỰA GAME 2D ĐÍCH THỰC** 100% Canvas Phaser 4.2.1, **TUYỆT ĐỐI KHÔNG PHẢI là một web app giả game**. Vận hành hoàn toàn bằng **10 màn chơi tạo sẵn (Pre-built curated games)** của Rừng Số Học bám sát bộ SGK **"Kết nối tri thức với cuộc sống"** (theo Quyết định 3588/QĐ-BGDĐT), gán sẵn nhãn chuẩn 3 Mức độ nhận thức của Bộ GD&ĐT (*Mức 1: Chiếc lá*, *Mức 2: Cành cây*, *Mức 3: Ngôi sao*); hoàn toàn không có chức năng tải tài liệu đề thi trong Phase 1. Mọi icon (sao, quả sồi, lá, cành cây, nút gỗ...), nút bấm và font chữ hiển thị đều **PHẢI ĐƯỢC THIẾT KẾ RIÊNG** theo phong cách Chibi Storybook viền nâu sô-cô-la ấm `#5C3D2E`; **nghiêm cấm 100% việc lấy icon từ HTML/SVG web hay font icon (Lucide, FontAwesome...)**.
> - **Quyền hạn Người chơi (Bé & Cha mẹ là một thể thống nhất):** Dùng chung tài khoản và hồ sơ nhân vật trên client. Bé trực tiếp tương tác chơi các game đã được tạo sẵn/duyệt sẵn. Cha mẹ cùng bé mở **Hồ sơ nhân vật & Sổ nhật ký thám hiểm (Màn 07)** từ icon Avatar/Huy hiệu trên bản đồ để xem tiến độ, thành tích sao/quả sồi, câu đúng/sai theo 3 mức độ nhận thức (Chiếc lá, Cành cây, Ngôi sao), bấm nút **"LÀM LẠI CÂU SAI"** và nhận gợi ý của Nene. **Bé và phụ huynh TUYỆT ĐỐI KHÔNG được chỉnh sửa nội dung hay tham số của game**. Sau khi AI/Nene nhận xét êm dịu, bé chỉ có thể làm lại đúng các câu đã trả lời chưa đúng. Cha mẹ không nạp tài liệu, không quản lý kho game.
> - **Tính Đồng Nhất Nhân Vật Xuyên Suốt (Character Continuity Guarantee):** Nhân vật mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong 12 mẫu Chibi) **BẮT BUỘC** là nhân vật hiển thị và trực tiếp tương tác xuyên suốt trong **TẤT CẢ các màn hình game client** (Màn 02 Bản đồ thế giới, Màn 03 đến 03G Gameplay 10 màn chơi, Màn 04 Khen thưởng, Màn 04B Tổng kết lượt chơi, Màn 05 Nhiệm vụ bổ trợ Nene, Màn 06 Tủ đồ, Màn 07 Sổ nhật ký). Các ảnh mockup chỉ thể hiện nhân vật mẫu minh họa (như Bé Bo); khi lập trình runtime Phaser 4.2.1, engine phải nạp động Sprite nhân vật dựa trên `chosenAvatarId` từ `ChildProfile` của bé. Tuyệt đối không hardcode nhân vật cố định.
> - **Shared assets & screen delivery Phase 1/3:** Theo [shared workflow](phases/shared-asset-screen-workflow.md), kiểm kê consumers toàn phase trước generation; mockups chỉ style/layout, approved canonical models/families quyết định runtime. Reuse khung avatar/UI/actors/actions/token/props/nền cùng context xuyên phase. Lặp gap asset → review → code màn/view → chạy server cho Founder manual QA → sửa/accept; coverage toàn phase ở cuối, không tạo hết asset trước code.
> - **Quy tắc hình ảnh:** Các mã màn hình tham chiếu đến ảnh trong `ui-mockups/` nếu đã có. Các màn chưa có ảnh được mô tả rõ đặc tả wireframe và đánh dấu **Chưa có ảnh**.

> **Phạm vi giao hàng hiện tại:** Hoàn tất Phases 1–3 để có trải nghiệm chơi và quản trị nội dung Lớp 1 đầy đủ; Lớp 2–5 (Phase 4) để sau. Xem [Phase Delivery Map](phases/README.md) để biết gói mockup → assets → implementation cho từng phase. Phase 1 có yêu cầu responsive bắt buộc cho điện thoại, tablet và desktop; mọi màn phải hỗ trợ touch, không phụ thuộc hover.

### Roadmap screen delta — màn mới theo phase

| Phase | Màn/trạng thái mới hoặc thay đổi đã biết | Điểm cần chốt trước mockup |
|---|---|---|
| 1 — MVP Client | 23 mã client hiện có: `00A`, `00B`, `00C`, `01`, `02`, `03`, `03A–03G`, `04`, `04B`, `05–08`, `18`, `20B–20D`. | Baseline 10 game seed đã được mở rộng thành 17 game thường + boss; bus `nf_018` tái dùng layout 03M. Thiết kế responsive từng màn cho phone portrait/landscape, tablet và desktop. |
| 2 — Admin Platform | Existing Admin 13–17B/20A; proposed ADM-18 learners, ADM-19 exams; change 05/exam-inbox and new 05A dedicated Exam Path. | Gameplay reuse 03–03G; 04/04B exam results. Review IDs/contracts/mockups in 2.1; bank/version/assignment tách core placement, no collision with client 18/19. |
| 3 — Grade 1 Expansion | Làm năm đảo mới tuần tự, mỗi đảo gồm mapping riêng, map/path, animation mở đảo, asset và gameplay integration trước khi sang đảo tiếp; bắt đầu Làng Phép Cộng. Giữ 18 placement Rừng, gồm game xe buýt. | 111 curated nodes; draft catalog 35 hồ sơ, thử đủ 33 dạng bài; 03H–03M đã có gameplay source, Founder QA pending. Boss mới đúng 10 câu, một node. Không chờ QA toàn catalog để bắt đầu đảo đầu; thứ tự sản xuất không đặt luật unlock. |
| 4 — Grades 2–5 | Mở rộng bốn đảo/khối lớp và curriculum. | Được hoãn cho tới khi Lớp 1 chơi được và Admin quản trị được; hiện không nằm trong phạm vi làm mockup/assets/code. |

**Đếm gameplay hiện tại:** 10 seed đã map vào 03–03G; 03D supplemental practice không thêm core seed thứ 11. Đây là content count và screen template count khác nhau. nf_009 dùng 03E story adapter; template/variant registry Phase2 phải giữ compatibility, không giả có enum missing_number hoặc mọi bài cột dọc đã hỗ trợ.

---

## 1. Sơ Đồ Điều Hướng Tổng Thể Hệ Thống

```mermaid
flowchart TD
  %% CỔNG VÀO & XÁC THỰC
  BOOT["Mở ứng dụng / bootstrap pack nhỏ"] --> LOADING["00C Loading đầu game: tiến độ thật"]
  LOADING -->|Required assets ready| HOME
  LOADING -->|Required asset lỗi / retry| LOAD_RETRY["20C Hỗ trợ tải lại; giữ local data"]
  LOAD_RETRY --> LOADING
  HOME["00A Cổng vào thế giới game (Landing Page)"] --> AUTH["00B Đăng nhập Google gia đình<br/>(Next.js Route Handlers + Better Auth + Neon Postgres trong apps/web)"]
  AUTH --> HAS{"Đã có hồ sơ bé?"}
  HAS -- "Chưa có" --> CREATE["01 Tạo hồ sơ và chọn nhân vật (1 ô input)"]
  HAS -- "Đã có" --> MAP["02 Bản đồ thế giới (Vương Quốc Lớp 1 & Đảo Khóa)"]
  CREATE --> MAP

  %% HÀNH TRÌNH CHƠI CỦA BÉ (PHASE 1 MVP — 10 MÀN TẠO SẴN)
  MAP --> REGION["02 / world-overview: chọn và đi vào một vùng đã mở"]
  REGION -->|Hiệu ứng enter vùng| PATH["02 / region-level-path: map level riêng của vùng đó"]
  PATH --> GAME["Chọn level đã mở → mechanic game tương ứng (03–03L nếu được duyệt)"]
  PATH -->|Quay lại| REGION
  GAME --> RESULT{"Bé hoàn thành lượt chơi?"}
  RESULT -- "Đúng tất cả" --> WIN["04 Khen thưởng theo dữ liệu level/vùng"] --> PATH
  RESULT -- "Có câu chưa đúng" --> RETRY_SCREEN["04B Tổng kết lượt chơi & Nêu kỹ năng cần luyện (Mức 1/2/3)"]
  RETRY_SCREEN -- "Bấm Làm lại câu sai (chỉ làm lại các câu chưa đúng)" --> GAME
  RETRY_SCREEN -- "Bấm Về bản đồ" --> PATH
  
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
  GAME_LIST --> APPROVE{"16D Finalize job sau mọi câu disposition [Phase 2]"}
  
  %% Nhánh 1: Xuất bản công khai [Phase 2]
  APPROVE -- "Xuất bản ngay" --> PUB_ACT["Published immutable revisions<br/>Finalized job → tracked source purge [Phase 2]"]
  PUB_ACT --> DB_PUB["17B Lưu vào kho game Postgres ('published') [Phase 2]"]
  DB_PUB --> MAP["Attach core placement hoặc giao exam assignment cho bé"]
  
  %% Nhánh 2: Lưu tạm ẩn [Phase 2]
  APPROVE -- "Lưu tạm ẩn" --> HIDE_ACT["Approved-hidden revisions<br/>Finalized job → tracked source purge [Phase 2]"]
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
- **Quy tắc cốt lõi:** Trong Phase 1, bé chơi các game tạo sẵn đã được đóng gói và kiểm định trước (baseline 10; map hiện có 17 game thường cùng boss) (không cần Admin CMS duyệt trong lúc chạy). Từ Phase 2, bé chỉ chơi nội dung đề thi mới sau khi Admin đã duyệt xuất bản. Client hoàn toàn deterministic, không gọi LLM tạo nội dung trực tiếp khi bé đang chơi.

```mermaid
flowchart LR
  BOOT["Bootstrap"] --> LOAD["00C Loading đầu game"] -->|Ready| A
  A["00A Cổng game"] --> B["00B Đăng nhập"] --> C{"Hồ sơ bé?"}
  C -->|Chưa| D["01 Tạo hồ sơ"] --> E["02 Bản đồ Vương Quốc Lớp 1"]
  C -->|Có| E
  E --> F["02 / world-overview: enter vùng đang mở"] --> P["02 / region-level-path: chọn level đã mở"] --> G["03 Màn chơi Mini-Game"]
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
  F --> I{"16D Finalize job sau mọi câu disposition [Phase 2]"}
  I -->|Xuất bản| PUB["Published revisions + explicit placement/assignment<br/>Final job → tracked all-copy purge"]
  I -->|Tạm ẩn| HID["Approved-hidden revisions<br/>Final job → tracked all-copy purge"]
  PUB --> K1["Published bank<br/>→ core placement hoặc assigned exam"]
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

Có 23 mã màn/state client gồm 00C; hàng 19 bên dưới là quy chuẩn feedback dùng chung, không tính là màn riêng. 02 có hai view tuần tự; hai ảnh path bổ sung không tạo ID mới.

| Mã | Tên Màn Hình / Trạng Thái | Đối Tượng & Quyền | Thành Phần Giao Diện & Cơ Chế Cốt Lõi | Quy Chuẩn Mỹ Thuật & Tương Tác (UI/UX) | Ảnh Tham Khảo / Mockup |
|:---:|---|---|---|---|:---:|
| **00A** | **Cổng vào thế giới game** *(Home Landing Page)* | Bé & Cha mẹ truy cập | Cánh cổng cổ tích ngập tràn ánh nắng; Sóc Nene; bảng gỗ, BẮT ĐẦU; cụm huy hiệu Âm Thanh, Gia Đình và **Tác giả**. Huy hiệu Tác giả mở modal kể lý do làm game, hiện nhân vật Chibi tác giả tương tác và email liên hệ. | 100% 2D Storybook Canvas, mây trôi đa tầng Parallax, actor tác giả idle/chớp mắt/vẫy tay/nhìn theo con trỏ gần, `close_button` canonical ở vị trí an toàn trên trái; reduced-motion được hỗ trợ. | [`00A_home_landing.png`](ui-mockups/00A_home_landing.png) |
| **00B** | **Đăng nhập / Đăng ký Google 1-chạm** | Cha mẹ & Bé | Khung gỗ giấy da cổ tích; nút Google OAuth to bản: *"Đăng Nhập Bằng Google Để Lưu Tiến Độ Của Con"*; cam kết bảo vệ dữ liệu trẻ em; tự động chuyển tiếp vào Tạo nhân vật (nếu mới) hoặc Bản đồ thế giới (nếu đã có). Gọi **Next.js Route Handlers trong `apps/web` (`/api/auth/*`)** sử dụng **Better Auth** với Google OAuth; lưu phiên và tài khoản vào **Neon Postgres**. | Nút gỗ nổi khối, hiệu ứng nảy co dãn đàn hồi (Squash & Stretch), không dùng popup web thô cứng. | [`00B_google_auth.png`](ui-mockups/00B_google_auth.png) |
| **00C** | **Loading đầu game** *(Initial Loading)* | Bé & Cha mẹ mở ứng dụng | Bootstrap pack nhỏ → loading track/fill/progress thật → 00A khi required landing assets/config ready; required failure/retry theo 20C, offline chỉ khi đủ cache theo 20B. | Nền/UI/actor/FX rời dùng canonical family; Nene idle/blink, reduced-motion tĩnh. Avatar chỉ đúng chosenAvatarId khi profile/asset ready, trước đó Nene-only; không bake phần trăm/bé mẫu hoặc preload cả phase. | [`00C_loading.png`](ui-mockups/00C_loading.png) |
| **01** | **Tạo hồ sơ & Chọn nhân vật** | Bé (Cha mẹ hỗ trợ) | Bé chọn 1 trong **3 hình mẫu Chibi MVP** (Bo Siêu Nhân, Miu Tai Mèo, Dino); 9 ID catalog còn lại khóa/Sắp ra mắt; **duy nhất 1 ô input chung**: *"Tên hoặc Biệt danh của con"*; khay thẻ chạm gợi ý nhanh (*Bo*, *Bin*, *Bông*, *Nhím*, *Miu*...). Lưu hồ sơ vào Neon Postgres qua Next.js Route Handler `/api/child-profile`. | Tỷ lệ Chibi 1:2, viền sô-cô-la mềm `#5C3D2E` 3–4px; font chữ tiểu học nét mập bo tròn; âm thanh gõ nhẹ vui tai. | [`01_character_select.png`](ui-mockups/01_character_select.png) |
| **02** | **Bản đồ thế giới phiêu lưu** *(World Overview → Region Level Path)* | Bé & Cha mẹ | Hai view tuần tự, không hiển thị đồng thời: `world-overview` chỉ có 6 landmark vùng (Phase 1: Rừng active, 5 vùng xám/khóa), không có level node/path. Enter vùng active mới mở `region-level-path` riêng; renderer tạo node theo level record, lặp trail và cuộn theo data, không giới hạn ở count hiện tại. Boss flag nhỏ chỉ theo `isBoss: true`. | **Overview:** ambient motion nền rất nhẹ; avatar/Nene idle, pointer-near có glance/wave; chỉ vùng active có feedback chọn/enter cục bộ, vùng khóa inert. Chọn vùng chạy transition enter rồi mới mở path, không vào blueprint. **Path:** node đang mở phản hồi nhẹ tại chỗ; chọn node khả dụng làm token bước/nhảy ngắn tới node rồi mở blueprint; node khóa inert. Scroll/pan an toàn, giữ vị trí, hitbox đủ lớn; touch tương đương, hỗ trợ reduced motion. | `02_world_map.png` (overview 6 vùng) + `02_region_level_path.png` (tham chiếu path landscape của Rừng; mỗi đảo được có hình dáng đường đi và bước nhảy riêng, giữ chuẩn node/bảng tên/font/hit area; do game ép xoay ngang 100% nên không còn dùng bản portrait `02_region_level_path_portrait.png`). Path mockup là viewport mẫu có thể cuộn ngang, không chốt count/endpoint; không crop làm runtime assets. |
| **03** | **Chạm & Đếm** *(Tap & Count)* | Bé trực tiếp chơi | Cơ chế gameplay đếm trực quan: chạm vào từng quả táo, quả sồi, ngôi sao; số đếm nhảy nảy kèm giọng đọc tiếng Việt đếm to theo từng nhịp chạm. Nhân vật của bé (theo `chosenAvatarId`) đứng tương tác và vỗ tay cùng bạn Nene khi hoàn thành mỗi nhịp đếm. | Touch hitbox $\ge 64\text{px} \times 88\text{px}$; hạt sáng sparkle bung tỏa; giọng đọc Nene nhắc nhở tự động sau 3 giây bé dừng tay. | [`03_tap_and_count.png`](ui-mockups/03_tap_and_count.png) |
| **03A** | **Kéo thả vật thể** *(Drag & Drop)* | Bé trực tiếp chơi | Kéo quả táo vào giỏ hoặc bớt quả ra ngoài để thực hiện phép cộng (gộp vào) hoặc phép trừ (bớt đi) trong phạm vi 10 chuẩn SGK Kết Nối Tri Thức. Nhân vật của bé cùng Nene đứng bên cạnh giỏ cổ vũ và thể hiện biểu cảm squash & stretch hào hứng. | Nam châm tự hút (magnetic snap $< 50\text{px}$); tween squash & stretch khi thả; âm chord chime thánh thót khi đúng. | [`03A_drag_and_drop.png`](ui-mockups/03A_drag_and_drop.png) |
| **03B** | **Trục số bước nhảy** *(Number Line)* | Bé trực tiếp chơi | Điều khiển nhân vật Chibi của chính bé (nạp động theo `chosenAvatarId`) nhảy tiến / nhảy lùi trên các phiến đá sỏi đánh số tự nhiên để tìm kết quả phép tính hoặc số còn thiếu. Nene bay/nhảy theo trên vai hoặc bên cạnh. | Bước nhảy vật lý đàn hồi; phiến đá lún nhẹ rồi nảy lên; âm thanh bước chân lách cách sỏi đá vui tươi. | [`03B_number_line.png`](ui-mockups/03B_number_line.png) |
| **03C** | **Cán cân so sánh** *(Compare Balance)* | Bé trực tiếp chơi | Cân bập bênh cành cây gỗ tự nhiên; giỏ táo hai bên; kéo thả các phiến gỗ mang dấu `>`, `<`, `=` vào đĩa cân trung tâm để so sánh số lượng hoặc phép tính. Nhân vật của bé và Nene cùng đứng quan sát cân bập bênh nghiêng. | Cán cân nghiêng chuyển động mượt mà theo trọng lượng thực tế; cân bằng khi chọn đúng; Nene và nhân vật vỗ tay nhảy mừng. | [`03C_compare_balance.jpg`](ui-mockups/03C_compare_balance.jpg) |
| **03D** | **Sắp xếp dãy số** *(Sort)* | Bé trực tiếp chơi | Kéo các quả trứng chim hoặc phiến gỗ số sắp xếp theo thứ tự từ bé đến lớn hoặc từ lớn đến bé để qua cầu gỗ. Nhân vật của bé cùng Nene đứng đầu cầu quan sát. | Snap chính xác vào tổ chim; hiệu ứng hào quang vàng sáng bừng khi xếp đúng; bloop nhẹ nhàng khi chưa khớp. | [`03D_sorting_eggs.png`](ui-mockups/03D_sorting_eggs.png) |
| **03E** | **Khối số còn thiếu** *(Missing Number)* | Bé trực tiếp chơi | Đặt phiến đá số thích hợp vào chỗ trống trong phép tính hoặc dãy số quy luật để sửa chữa con đường đá cho nhân vật của bé bước qua. | Khối đá nổi khối 2D viền nâu sô-cô-la; âm thanh gắn đá vào tường thành cổ tích đầm chắc, tactile. | [`03E_missing_number.png`](ui-mockups/03E_missing_number.png) |
| **03F** | **Cổng xếp hình** *(Puzzle Gate)* | Bé trực tiếp chơi | Ghép các hình phẳng (hình vuông, hình tròn, hình tam giác, hình chữ nhật) vào ổ khóa cổng thành để mở đường cho nhân vật của bé và Nene tiến vào khu rừng. | Hình khối phẳng bo góc mềm mại theo SGK; màu sắc tươi sáng; giọng đọc tiếng Việt chuẩn tên từng hình học. | [`03F_puzzle_gate.png`](ui-mockups/03F_puzzle_gate.png) |
| **03G** | **Thử thách boss thân thiện** *(Boss Review)* | Bé trực tiếp chơi | Màn thử thách cuối vùng đất: nhân vật của bé cùng Nene giúp Bác Gấu Khổng Lồ hoặc Thần Rừng giải chuỗi câu đố tổng hợp để dọn dẹp cây đổ mở đường sang làng kế tiếp. | Boss biểu cảm ngộ nghĩnh, không có tính bạo lực; âm nhạc hào hùng cổ tích; hoàn thành được trao tặng Huy hiệu Thần Rừng. | [`03G_friendly_boss.png`](ui-mockups/03G_friendly_boss.png) |
| **04** | **Khen thưởng sau màn chơi** *(Victory)* | Bé trực tiếp chơi | Biển gỗ **"HOAN HÔ CON!"**; 3 sao vàng nảy lấp lánh; rương kho báu mở nắp bung quả sồi (+30); nhân vật của bé cùng Nene nhảy cẫng ăn mừng; nút to bản **"TIẾP TỤC"** và **"CHƠI LẠI"**. | Pháo hoa giấy sắc màu rơi chậm; âm nhạc chiến thắng rộn rã; 100% tiếng Việt thuần túy; kích thích mạnh mẽ niềm vui hoàn thành. | [`04_victory_screen.png`](ui-mockups/04_victory_screen.png) |
| **04B** | **Tổng kết lượt chơi & Nêu kỹ năng cần luyện** | Bé & Cha mẹ | Giao diện tổng kết dịu êm khi có câu chưa đúng: hiển thị câu làm tốt và kỹ năng cần luyện phân loại theo chuẩn 3 Mức độ nhận thức của Bộ GD&ĐT (*Mức 1: Chiếc lá*, *Mức 2: Cành cây*, *Mức 3: Ngôi sao*); nhân vật của bé và Nene cùng nở nụ cười ấm áp động viên; nút to bản **"LÀM LẠI CÂU SAI"** (chỉ gom đúng các câu bé làm chưa đúng trong lượt vừa chơi để làm lại, không ép chơi lại câu đã làm đúng; **khi bé hoàn thành câu làm lại, hệ thống thưởng 5 hạt sồi động viên sự chăm chỉ của bé chứ không phải bằng 0**, không cộng thêm sao) và nút **"VỀ BẢN ĐỒ"**. **Bé và phụ huynh tuyệt đối không chỉnh sửa nội dung game; sau khi Nene/AI nhận xét, bé chỉ thực hiện làm lại các câu đã trả lời sai**. | Tuyệt đối không có dấu X đỏ hay âm thanh trừng phạt; Nene nghiêng đầu động viên bằng giọng đọc; chỉ rõ điểm nhầm qua hình vẽ ngộ nghĩnh. | [`04B_summary_retry.png`](ui-mockups/04B_summary_retry.png) |
| **05** | **Hòm thư nhiệm vụ bổ trợ Nene** *(Remediation)* | Bé trực tiếp chơi | Hòm thư gỗ trên Cây Cổ Thụ rung rinh phát sáng; cuộn giấy da cổ tích mời nhân vật của bé làm nhiệm vụ 3 phút hái cà rốt giúp Thỏ ($5 - 3 = ?$); thưởng x2 quả sồi. | Tự động gom đúng các câu bé làm chưa đúng trong phiên chơi thành màn luyện ngắn có Nene và nhân vật của bé đồng hành. | [`05_remediation_quest.png`](ui-mockups/05_remediation_quest.png) |
| **06** | **Tủ đồ của bé** *(Closet & Hành trang)* | Bé (Cha mẹ cùng xem) | Biển gỗ **"TỦ ĐỒ CỦA BÉ"**; nhân vật Chibi của chính bé (theo `chosenAvatarId`) đứng trên bục gỗ xoay thử nón rơm, balo khủng long, cánh thiên thần, tai mèo; giá tiền bằng quả sồi và sao tích lũy; nút **"QUAY LẠI"**. | Nhân vật Chibi xoay vòng thử đồ biểu cảm thích thú; thúc đẩy động lực tích lũy sao qua giải toán chăm chỉ. | [`06_closet.png`](ui-mockups/06_closet.png) |
| **07** | **Sổ nhật ký thám hiểm của bé** *(Hồ sơ & Đồng hành)* | Bé & Cha mẹ cùng xem | Cuốn sổ cổ tích bằng gỗ & giấy da (mở từ avatar bé trên bản đồ): **Trang 1** là Hồ sơ nhân vật Chibi của bé (hiện avatar đúng `chosenAvatarId` và biệt danh bé đặt), ⭐ sao, quả sồi tích lũy; **Trang 2** là Sổ nhật ký học tập cùng con: thời gian học tuần (vd: 42 phút), báo cáo chuẩn 3 Mức độ nhận thức Bộ GD&ĐT dịu êm (*Mức 1 Chiếc lá, Mức 2 Cành cây, Mức 3 Ngôi sao*) kèm số câu đạt, nhật ký câu hay nhầm, nút to bản **"LÀM LẠI CÂU SAI"** và lời khuyên ấm áp của Nene. Bé và phụ huynh không có quyền sửa nội dung game. | **Trải nghiệm thống nhất 100% trong Canvas 2D; KHÔNG TÁCH dashboard web riêng**; ngôn ngữ dịu êm, không áp lực số liệu % khô cứng; gắn kết cha mẹ và bé. | [`07_adventure_journal.png`](ui-mockups/07_adventure_journal.png) |
| **08** | **Cấu hình tài khoản gia đình** | Cha mẹ quản lý | Quản lý thông tin hồ sơ các bé; công tắc gạt gỗ bật/tắt chế độ Vượt cấp (Fast-track). Tuyệt đối không có tính năng nạp tài liệu hay sửa game. | Điều khiển tối giản, bảo vệ quyền riêng tư; giao diện phiến gỗ giấy da ấm áp đồng nhất phong cách game. | [`08_family_settings.png`](ui-mockups/08_family_settings.png) |
| **18** | **Tạm dừng & Điều khiển phụ huynh** | Cha mẹ & Bé | Menu mở khi bấm bánh răng gỗ: Nút tiếp tục; thanh trượt âm lượng nhạc nền/hiệu ứng/giọng đọc; công tắc giảm chuyển động/nhấp nháy; nút thoát an toàn về bản đồ. | Nút bấm to bản dễ chạm; tự động tạm dừng animation và đồng hồ game; bảo vệ thính giác và thị giác trẻ nhỏ. | [`18_pause_controls.png`](ui-mockups/18_pause_controls.png) |
| **19** | **Phản hồi xúc giác trong gameplay** *(Game Juice)* | Bé trực tiếp tương tác | Quy chuẩn phản hồi xúc giác toàn game: Squash & Stretch nảy co dãn khi chạm; nam châm hút khi thả đúng; rung nhẹ (jiggle 8px) và âm bloop êm ái khi chưa đúng. | Quy chuẩn kỹ thuật Phaser 4.2.1 pinned; đảm bảo cảm giác chạm đầm tay, tactile & joyful; tuyệt đối không dùng buzzer gay gắt. | Chưa có ảnh riêng |
| **20B** | **Trạng thái mất mạng & Ngoại tuyến** | Bé & Cha mẹ | Ghi nhận attempts tức thì vào IndexedDB trình duyệt; bé chơi tiếp 10 màn tạo sẵn bình thường; tự động gửi mẻ sync khi có mạng lại bằng Idempotency Key. | Biểu tượng chim bồ câu đưa thư ngủ gật đáng yêu; thông báo êm dịu, không gián đoạn game; không mất sao/quả sồi của bé. | [`20B_offline_state.png`](ui-mockups/20B_offline_state.png) |
| **20C** | **Trạng thái âm thanh không phát / Mất asset** | Bé trực tiếp chơi | Tự động chuyển sang chế độ không âm thanh hoặc dùng asset dự phòng an toàn; giữ cho phiên chơi không bị crash. | Không hiện crash error; Nene ra hiệu bằng cử chỉ tay thay thế lời đọc nếu âm thanh chưa kịp tải. | [`20C_audio_or_asset_fallback.png`](ui-mockups/20C_audio_or_asset_fallback.png) |
| **20D** | **Trạng thái phiên đăng nhập hết hạn** | Cha mẹ | Hộp thoại thông báo nhẹ nhàng hiển thị khi phiên Google OAuth hết hạn; bảo toàn toàn bộ tiến độ offline và cho phép cha mẹ đăng nhập lại 1 chạm. | Khung giấy da thân thiện, không lộ mã lỗi kỹ thuật; dữ liệu làm bài của bé được giữ nguyên vẹn. | [`20D_expired_session.png`](ui-mockups/20D_expired_session.png) |

### Phase 2 — 03N / Chọn cực trị, Founder duyệt 02/10/2026

MG-01 thuộc [plan 7 mini-game](phases/phase-02-admin-platform/seven-new-mini-games-plan.md), không thêm seed Phase 1. ID `03N`, scene key `Gameplay03NScene`, mechanic `select_extreme`; MG-01 max và MG-02 min đã code form/preview, pending manual QA. `03H–03L` và proposal `03M` giữ phạm vi riêng.

| Context/state | Entry / interaction / return |
|---|---|
| 16E create / 16C edit | Chọn “Số lớn nhất / Rổ nhiều nhất” hoặc “Số bé nhất / Rổ ít nhất” → form số/rổ/quantity/asset/range/ties → validate → immutable draft revision → 16B |
| 15C OCR review | Max/min nhận đủ số mới map; thiếu quantity hình giữ pending/manual, không đổi thành bài đếm mặc định |
| 03N preview | Ticket đúng version/runtime → cùng Canvas/hero/FX/audio → answers về16B; khởi động lại bài gốc hoặc seed biến thể; proof gốc không lấy từ biến thể |
| 03N exam | 05A → select optionId → finite correct/wrong feedback → 05A; đủ item → exam result; retry giữ bản gốc, practice seed theo persisted runId |
| 03N campaign | Placement đã xuất bản → cùng scene; đúng04/sai04B, replay practiceBlueprint theo template; không tự tạo placement/seed mới trong lượt triển khai |
| Close/pause/error | Close safeX/safeY110 về đúng context; pause18; invalid payload/asset về recovery, không throw ra scene lifecycle |

[Contract/responsive/asset IDs](phases/phase-02-admin-platform/mockups/03N-select-extreme.prompt.md). Status `implemented-awaiting-Founder-QA`; chưa nghiệm thu art/input/audio/publish/assignment thật hoặc rig phụ kiện gameplay. Founder yêu cầu tiếp tục MG-02 trước acceptance; giữ hai mẫu pending. MG-03 đã triển khai03O theo yêu cầu tiếp tục; QA vẫn pending, giữ toàn bộ scope Phase 3 bên dưới.

### Phase 2 — 03O / Thám tử hình ghép, Founder duyệt 02/10/2026

MG-03 trong plan7 mini-game, mechanic count_composite/Gameplay03OScene, không thêm seed Phase1. Admin16E/16C chọn family quạt/lưới/nhà, target tam giác/vuông/chữ nhật/ngũ giác, includeSquares, cấu trúc/xoay/phương án → Validate → immutable draft →16B ticket → cùng Canvas. OCR15C thiếu graph giữ manual/raw, không đoán. Bé chọn số cho từng loại hình; đúng highlight polygon nhỏ đến lớn, sai selected-card wobble; feedback hold rồi câu tiếp theo/result. Preview thử biến thể trả seed, không chứng nhận bài gốc. Exam05A first/retry giữ version/carryForward; practice persisted-run seed. Campaign version/placement/prerequisites/đủ từng questionId + reward ledger một lần; practice không farm thưởng. Close/pause/recovery theo shared contract.

[03O state/layout/geometry/art](phases/phase-02-admin-platform/mockups/03O-count-composite.prompt.md). Ba sprites gap được AI-generate độc lập, shared registry/prompt/alpha/frame; Founder art/audio/input/phụ kiện và publish/assignment thật QA pending. MG-01–03 implemented-awaiting-Founder-QA, MG-04 kế tiếp; revision hiện phase2-pinned-v3-composite. Ghi chú Phase 3 paused/03H–03M proposals phản ánh thời điểm lịch sử; gameplay Phase 3 hiện đã có source, Founder QA pending, và đảo được triển khai tuần tự theo handoff hiện hành.

### Phase 3 — Sáu vùng Lớp 1: màn hình/state delta và hành trình

**Founder xác nhận04/10/2026:** Làng Cộng theo [12 trạm mới](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md):11 thường +Boss10 vòng,7 kiểu tương tác, giữ ID mapping/historical blueprint. Thứ tự nội dung trong source: av_001,002,005,009,010,012,008,014,015,016,018,019. Mẫu av_005 đang chuẩn bị asset; chưa nối board mới vào runtime. Ba trạm hai chuyến điền tổng sau từng chuyến, giữ quả/actor xuyên bước. Catalog12 không là evidence accepted;19 trạm Cộng/111 toàn phase bên dưới là scope snapshot trước xác nhận này. Không tự thêm trạm bù hoặc mở đảo tiếp theo.


**Lịch sử Phase 3 review audit — 02/10/2026 (baseline đã được scope 04/10 và audit 3.A thay thế):** [Kế hoạch thực thi](phases/phase-03-grade1-expansion/implementation-plan.md), [64-row register](phases/phase-03-grade1-expansion/curriculum-level-map.md) và [screen inventory](phases/phase-03-grade1-expansion/screen-inventory.md) đã có; source/coverage/prerequisites/mechanic decisions vẫn pending tại thời điểm đó. Giữ 10 seed thật (có cả shape/arithmetic/story), nf_009→03E và 03D practice-only; 3 selectable MVP avatars, 9 khóa; phone game landscape/portrait rotate-state; hints OFF, requirements ON; browser audio default 02/10. Không force Forest completed; không tạo catalog API thứ hai, không bank-publish→core-placement tự động. 03M/Unlock All/cinematic 3.5s là proposal ở thời điểm bản ghi này. [Thông báo NXB 29/04/2026](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027) cho phép tiếp tục dùng sách in trước 2026 ngoài danh mục chỉnh sửa; không bắt buộc bản in mới 2026, vẫn xác minh nguồn/bài/trang thực tế.


Roadmap hiện hành chốt 111 node: Rừng 18, Cộng 19, Trừ 19, Hình 19, Đo 18, Thời gian 18 (phân bổ dự kiến, mapping chi tiết ở 3.D). Baseline 64 =10/12/12/10/10/10 giữ trong register lịch sử; không phải scope hiện tại hoặc số page mockups. Mỗi level là blueprint/data instance trong một mechanic layout; level cuối mỗi vùng là boss và đã nằm trong số đếm. Topic numbers currently written beside the regions (including Topic 9 for measurement and Topic 12 for time) have not been checked against the adopted 2026–2027 textbook edition. Third-party copies alone do not approve the mapping; eligible older printings can be verified for the applied source under NXB guidance. Theo Founder 02/10/2026, đây là trò chơi bổ trợ tạo hứng thú với toán; 03.1 chọn bài đúng toán, vừa sức và cách chơi vui, không cần đối chiếu toàn bộ mục tiêu SGK. Chỉ xác minh bài/trang khi nêu dẫn nguồn cụ thể hoặc nội dung được chọn còn chưa chắc.

| Màn/state | Dùng lại hay mới | Thay đổi phải thiết kế/triển khai ở Phase 3 |
|---|---|---|
| `02 / world-overview` | Màn Phase 1 được mở rộng | Bản đồ thể hiện sáu landmark/vùng ngay trong Phase 1; chỉ Rừng active, năm vùng grayscale/locked. Phase 3 triển khai đủ content/art cho cả sáu vùng; trạng thái vùng active/locked/current/completed theo progression/prerequisite đã duyệt, không mặc định bỏ khóa tất cả từ lượt đầu. Không làm lại map architecture. |
| `02 / region-level-path` | State Phase 1 mở cho Rừng Số Học, dùng lại cho cả sáu vùng | Scrollable level path sinh một node cho mỗi level record; các state locked/current/available/completed là data, boss flag chỉ hiện nếu `isBoss: true`. Path segments lặp/mở rộng theo chiều dài catalog; không hard-code 10/12-node cap hay endpoint. Counts dự kiến 18/19/19/19/18/18 (111 tổng) là nội dung Phase 3, không phải UI ceiling. Không tạo 111 page. |
| `03`, `03A–03G`, `03N–03S` | 14 layout hiện có | Map theo audit 3.A; nâng cấp đủ 17 preset tương thích ngược. Range/mode/validation phải đồng bộ compiler, scene, practice và Admin; không gọi khoảng trống source là tính năng đã có. |
| `03H — Bó chục & Bảng số` (proposed) | Layout mới nếu adopted curriculum requires | Tách/gộp bó chục và đơn vị; biểu diễn số hai chữ số/bảng số. Reuse `03E` only for a missing-number task that does not require direct place-value manipulation. |
| `03I — Đo độ dài` (proposed) | Layout mới nếu measurement task exceeds existing compare | Ước lượng, so sánh, đặt mốc 0, dùng đơn vị/thước đúng theo bài được trích dẫn; hình học đo phải chính xác. |
| `03J — Đồng hồ` (proposed) | Layout mới nếu clock outcome is in adopted edition | Set/read giờ đúng bằng tương tác kim độc lập, input pivot chính xác và data-driven target. |
| `03K — Lịch` (proposed) | Layout mới nếu calendar outcome is in adopted edition | Thứ/ngày/tra lịch theo đúng lesson. Tách khỏi clock vì cách tương tác khác; không giả định calendar tháng nếu SGK không dạy. |
| `03L — Hình khối & Định hướng` (proposed) | Layout mới if solid/spatial tasks exceed existing fit puzzle | Nhận diện khối đơn giản và quan hệ vị trí/định hướng; giữ silhouette dễ đọc, không tạo giả phối cảnh gây sai khái niệm. |
| `03M — Xe buýt nhiều trạm` | Layout riêng Founder chốt 04/10 | M1 lên/M2 xuống/M3 nhiều trạm; lưu lượng trung gian, xe chỉ chạy sau feedback đúng; tái dùng toán cộng-trừ, không tái dùng layout thay cho bus. |
| BossRun theo câu / `03G` legacy | Điều phối phiên bản mới; giữ mini-boss cũ | Boss mới có manifest đúng 10 câu, snapshot/version/retry/server proof; art/obstacle/reward theo vùng. Forest run/lịch sử cũ không tự chuyển luật. |
| `04`, `04B`, `05`, `07` | Screen Phase 1 được mở rộng | Thêm region/level context, huy hiệu hoàn tất vùng, queue làm lại câu sai thuộc đúng vùng/level, lịch sử và tiến độ sáu vùng. Không thay quy tắc Mức 1/2/3; không cho player sửa game. |
| Admin `15A–17B`, `16E` | Admin screens Phase 2 được mở rộng | Cho Admin gắn game vào Lớp 1 → vùng → topic/lesson đúng adopted edition → level/mechanic, lưu nguồn SGK/tài liệu, review, version, hidden/published và preview đúng blueprint. Không hardcode 13 topics cho đến khi ấn bản 2026–2027 xác nhận topic structure. Phase 3 không mặc định cần thêm trang CMS; chỉ cấp ID mới nếu task Admin mới không thể nằm trong screen hiện hữu. |

**Locked interaction trong Phase 1:** năm landmark xám không phải nút bấm; không có hover/focus/press như vùng chơi và không thể mở level/gameplay. Không cần animation riêng cho node khóa; chỉ có thể giữ chuyển động môi trường nền rất nhẹ. Khi Phase 3 phát hành vùng đó, node mới nhận hover/touch/focus/press như Rừng Số Học và dùng cùng component.

**Region availability trong Phase 3:** level trong từng vùng mở tuần tự; quy tắc mở khóa giữa các vùng phải lấy từ prerequisite curriculum và được ghi ở `curriculum-level-map.md`/Master Plan trước code. Không mặc định bắt buộc hoàn thành vùng trước nếu SGK prerequisite không yêu cầu.

Flow: landing/auth/profile → `02/world-overview` (chỉ bản đồ sáu vùng) → chọn/đi vào vùng đã mở → transition → `02/region-level-path` riêng của vùng → chọn level → mechanic template → `04` hoặc `04B` → quay lại path của cùng vùng. Nút quay lại từ path đưa bé về `world-overview`; boss hoàn thành cập nhật huy hiệu/tiến độ rồi cho quay về path hoặc overview theo flow được duyệt. Từ Phase 2, Admin publish bank game Grade 1; game chỉ xuất hiện trên core path khi có approved core placement/version và region/runtime capability đã release. Published bank item không tự tạo node.

#### Phase 3 — Full player/Admin flow và screen-state register

Sơ đồ dưới đây là flow đầy đủ của Phase 3 trên các màn hiện có và layout Phase 3. Source hiện đã có renderer `03H–03M` cho 18 hồ sơ; điều còn lại là thiết kế map/placement theo đảo, tích hợp và QA. Theo chỉ đạo Founder 04/10, làm tuần tự từng đảo: Làng Phép Cộng trước, hoàn thiện mapping của đảo, map/path, storyboard animation mở đảo và animation liên quan, assets/code rồi mới sang đảo kế tiếp. Founder QA catalog chưa xong nhưng không chặn source đảo đầu; các phần chưa xem vẫn pending. 03M xe buýt có layout riêng. Một level/content row không đồng nghĩa một page.

```mermaid
flowchart TD
  LOGIN["00A → 00B → 01 nếu hồ sơ mới"] --> WORLD["02 / world-overview\n6 vùng: locked / available / current / completed"]
  WORLD -->|Chọn và đi vào vùng đã mở| ENTER["Transition vào landmark / cổng của vùng"]
  ENTER --> PATH["02 / region-level-path riêng theo regionId\nNode/path cuộn theo level data; Forest source có 18 placements, 5 đảo còn lại triển khai tuần tự"]
  PATH -->|Quay lại bản đồ thế giới| WORLD
  WORLD -->|Mở nhật ký| JOURNAL["07 / six-region journal & Mức 1/2/3"]
  WORLD -->|Mở nhiệm vụ sai| QUEST["05 / remediation theo sai lầm đã lưu"]
  WORLD -->|Tủ đồ / cài đặt| OTHER["06 / closet; 08 / family settings"]
  PATH -->|Level thường đã mở| GAME["03–03G shared mechanics\n03H Place Value · 03I Measure\n03J Clock · 03K Calendar · 03L Solids/Space\nnew layouts only after 3.1 curriculum mapping"]
  PATH -->|Level cuối vùng — boss, tính trong tổng level| BOSS["03G boss variant hoặc layout mới đã duyệt"]
  GAME --> ANSWER{"Kết quả lượt"}
  BOSS --> ANSWER
  ANSWER -->|Hoàn thành| WIN["04 / victory\nlevel reward hoặc region badge"]
  ANSWER -->|Còn câu sai| SUMMARY["04B / summary + retry queue chỉ chứa câu sai"]
  WIN -->|Level thường| PATH
  WIN -->|Hoàn tất boss| REGION_DONE["Cập nhật vùng + mở khóa theo curriculum"]
  REGION_DONE --> WORLD
  SUMMARY -->|Làm lại câu sai| RETRY["Cùng mechanic, chỉ blueprint câu sai"]
  RETRY --> SUMMARY
  SUMMARY -->|Về đường level| PATH
  GAME -. "Tạm dừng" .-> PAUSE["18 pause/settings"]
  PAUSE -. "Tiếp tục" .-> GAME
  GAME -. "Mất mạng" .-> OFFLINE["20B offline; lưu local, tiếp tục chơi"]
  OFFLINE -. "Có mạng lại" .-> SYNC["Batch sync idempotent"]
  SYNC -.-> GAME
  ADMIN["Phase 2 Admin CMS\n16E / 16A / 16B / 16C / 16D / 17 / 17B"] -->|Tạo, review, edit, publish| CATALOG["Grade 1 published catalog\nregion + level + mechanic + prerequisite + version"]
  CATALOG --> PATH
```

| Screen/state key | Phase 3 screen/state cần mockup | Trạng thái bắt buộc thể hiện | Quy tắc triển khai |
|---|---|---|---|
| `02/world-overview` | Một view riêng với sáu vùng, trạng thái Phase 1 và Phase 3; không hiển thị level nodes | Sáu landmark; `locked`, `available`, `current`, `completed`; chọn/enter vùng đã mở; loading/offline nếu ảnh hưởng tương tác | Bé chọn rồi đi vào một vùng. Giữ chung screen ID/engine nếu phù hợp, nhưng overview là composition riêng và không đồng thời hiện path map. Phase 1 chỉ Rừng mở. |
| `02/region-level-path?regionId=...` | View riêng sau khi enter vùng; component node/interaction dùng chung, hình dáng path/bước nhảy/art riêng theo vùng; mockup chỉ là viewport slice | Một node cho mỗi level record; path segments lặp và nội dung pan/scroll theo catalog; `locked`, `available`, `current`, `completed`; cờ boss chỉ theo `isBoss: true`; nút quay lại overview | Không hard-code total count, node 10/12 hay endpoint. Tạo mockup riêng cho biến thể môi trường cần duyệt nhưng chỉ minh họa một đoạn, không chốt count. Dùng chung node/path components, thay art/data theo `regionId`. Không tạo 111 mockup. |
| `03–03G` shared mechanics | Screen mockups Phase 1 được tái dùng làm layout contract; Phase 3 chỉ tạo biến thể minh họa khi art/composition đổi đáng kể | Start/idle, input, correct, incorrect, retry, complete, pause; touch và mouse | Không generate lại layout chỉ vì đổi số/câu/region. Từng level cấu hình bằng blueprint. |
| `03H Place Value & Number Grid` (proposed) | Mockup only if mapped lesson requires manipulation beyond current screen | Tens/ones, compose/decompose two-digit numbers, number-grid navigation; start/input/correct/incorrect/retry/complete | Bundles of ten and units are separate manipulable assets; number/result changes as a direct result of the action. Can reuse 03E only when lesson is purely fill-the-gap. |
| `03I Length Measurement` (proposed) | Mockup only if mapped lesson requires measurement interaction | Estimate, compare, place object against unit/ruler, align at zero, read length; correct/retry/complete | Start/end anchors and unit spacing must be geometrically true. Only include standard/nonstandard units explicitly taught in cited lesson. |
| `03J Clock` (proposed) | Mockup only if mapped lesson requires clock input | Read/set exact hour; drag hour hand around center; correct/retry/complete | Hand uses exact pivot and snap positions. No minute-learning task unless the adopted lesson explicitly requires it. |
| `03K Calendar` (proposed) | Mockup only if mapped lesson requires calendar input | Order weekdays, find date, or reason about day relation when taught; correct/retry/complete | Calendar grid is independent of clock face; show only the actual taught date range/labels. |
| `03L Solids & Spatial Relations` (proposed) | Mockup only if mapped lesson requires solid/position interaction | Select/fit simple solid, place object in a requested position/direction; correct/retry/complete | Keep plane shapes from 03F reusable. Use independent solid assets and avoid a fake 3D view that distorts shape properties. |
| `03G/region-boss` | Một layout boss dùng dữ liệu/art riêng từng vùng; mockup boss variant khi composition thay đổi | Intro thân thiện, các bước thử thách, sai/đúng, obstacle clear, reward; boss không đáng sợ | Curriculum hiện xếp boss cuối và đã tính trong số level vùng. Lưu cờ `isBoss` rõ ràng; path UI đánh dấu bằng flag, không suy ra từ node index. Đổi nhân vật/prop không tự tạo screen ID mới. |
| `04/level-victory` | State thắng level bình thường | Phần thưởng và level/vùng đang chơi | Data-driven; nút đi tiếp về đúng level path. |
| `04/region-complete` | State riêng trong `04`, hoặc ID mới nếu layout thật sự khác | Boss hoàn thành, huy hiệu vùng nhận một lần, next step theo prerequisite | Không cộng thưởng hai lần khi retry/offline sync. Tạo ID mới chỉ qua inventory review. |
| `04B/summary-retry` | State tổng kết mở rộng theo vùng/level | Điểm mạnh, kỹ năng cần luyện theo Mức 1/2/3; chỉ câu sai trong retry queue; trạng thái không có câu sai | Bé/phụ huynh xem và làm lại câu sai; không được edit game/question. |
| `05/remediation` | Nhiệm vụ theo vùng/skill hoặc retry queue | Loading, nội dung có câu sai, hoàn thành, hết nhiệm vụ | Chỉ dựa vào lỗi đã ghi nhận; không tạo câu mới hay tự sửa blueprint lúc runtime. |
| `07/six-region-journal` | Nhật ký sáu vùng | Tổng tiến độ; từng vùng; lịch sử; empty/loading/offline; Mức 1/2/3 | Version snapshot giữ lịch sử cũ sau Admin edit/hide/delete. |
| `16E/17/17B` Admin metadata delta | Annotated mockup của trang hiện có, không tạo CMS độc lập | Chọn region, topic/skill, level/order, prerequisite, mechanic, nguồn, version, status | Chỉ Admin tạo/sửa/xóa/ẩn/publish. `16A–16D` review/publish flow tiếp tục áp dụng. |
| `18`, `20B–20D` shared states | Dùng lại screen Phase 1, chỉ thêm region/attempt context nếu cần | Pause/resume, offline queue, audio/asset fallback, expired session | Offline không xóa tiến độ; fallback không chặn chơi; auth hết hạn giữ attempt local. |

**Coverage rule trước khi mockup/assets:** `screen-inventory.md` trong Phase 3.1 phải đổi từng hàng trên thành danh sách screen ID/state đã chốt, đánh dấu `reuse`, `change`, hoặc `new`, gắn prompt/mockup ID, mechanic, `animation_key`/state contract, asset consumers, responsive viewports, flow in/out. Nếu phát hiện screen mới, bổ sung ID tại đây và vào Master Plan trước khi tạo prompt. Nếu screen chỉ là state/data variant, ghi rõ parent ID để không phình số page.

**Đơn vị mockup:** tạo mockup cho mỗi layout/state có composition hoặc affordance khác nhau, và biến thể region cần duyệt art; không tạo hình cho từng level content. Mỗi layout mockup phải có prompt/source sidecar. Sau khi duyệt mockup, asset prompt mới được tham chiếu tới mockup ID/đường dẫn cụ thể. Mockup không phải runtime asset và không được crop/slice để giả animation.

**Tài liệu thực hiện Phase 3:** [screen inventory/flow và gate curriculum](phases/phase-03-grade1-expansion/01-screen-delta-mockups.md) → [client UI/interaction/animation contract](phases/phase-03-grade1-expansion/02-client-ui-animation.md) → [prompt tạo mockup cho từng layout/state đã duyệt](phases/phase-03-grade1-expansion/03-mockup-generation-prompts.md) → [prompt tạo assets từ mockup đã duyệt](phases/phase-03-grade1-expansion/04-asset-generation-prompts.md) → [asset review/coverage gate](phases/phase-03-grade1-expansion/05-asset-review.md) → [implementation](phases/phase-03-grade1-expansion/06-grade1-scenes.md). Candidate screen chưa được Phase 3.1 duyệt không được mockup hoặc tạo asset như màn đã chốt.

---

### BẢNG 2: TOÀN BỘ MÀN HÌNH / TRANG PHÂN HỆ ADMIN CMS (Dành Riêng Cho Quản Trị Viên — Next.js Web App — [PHASE 2])

> **[LỘ TRÌNH TRIỂN KHAI: TOÀN BỘ PHÂN HỆ ADMIN CMS THUỘC PHASE 2]**
> Trong **Phase 1 (MVP)**, hệ thống sử dụng **100% game tạo sẵn** (10 màn chơi Rừng Số Học chuẩn SGK), hoàn toàn không có tính năng nạp tài liệu hay CMS quản trị. Toàn bộ bảng danh mục dưới đây được bảo lưu đặc tả để triển khai trong **Phase 2 (Content Platform & School Ingestion)**:

| Mã | Tên Màn Hình / Chức Năng Quản Trị | Vai Trò & Quyền Hạn | Thành Phần Giao Diện & Quy Trình Xử Lý | Cơ Chế Kỹ Thuật & Ranh Giới Bảo Mật | Ảnh Tham Khảo / Mockup |
|:---:|---|---|---|---|:---:|
| **13 [Phase 2]** | **Đăng nhập Quản trị viên** | Quản trị viên (Admin) | Cổng đăng nhập bảo mật hai lớp (2FA) dành riêng cho ban quản trị vận hành nội dung trường học. | Next.js Route Handlers trong `apps/web`, Better Auth với Neon Postgres, server Admin membership + enforced MFA, audited bootstrap/session/recovery; giữ Better Auth Google parent flow, no automatic Admin grant. | Chưa có ảnh riêng |
| **14 [Phase 2]** | **Bảng điều khiển & Hàng đợi Job AI** *(Dashboard)* | Quản trị viên (Admin) | Thống kê số lượng tài liệu đã nạp, danh sách các tác vụ OCR đang chạy ngầm, hàng đợi game đang chờ Admin review duyệt xuất bản. | Dashboard Next.js + Tailwind; hiển thị tiến độ job xử lý bất đồng bộ; cảnh báo tài liệu có trang scan mờ. | Chưa có ảnh riêng |
| **15A [Phase 2]** | **Nạp tài liệu trường học** *(Upload)* | Quản trị viên (Admin) duy nhất | Khu vực kéo thả file đề thi, phiếu bài tập (PDF, DOCX, ảnh chụp); kiểm tra MIME type, kích thước, magic bytes; lưu tạm thời vào Cloudflare R2 riêng tư. | Private R2 bucket; URL ký hạn ngắn; chỉ lưu tạm thời phục vụ OCR. Học sinh và phụ huynh tuyệt đối không có quyền tải file. | Chưa có ảnh riêng |
| **15B [Phase 2]** | **Tiến trình AI bóc tách OCR & Phân loại** | Tác vụ ngầm & Admin theo dõi | Gemini Vision OCR giải mã chữ in tiếng Việt, số học và map tới template/variant registry có schema/renderer/validator/assets; unsupported block review/publish. | AI batch job chạy offline; trích xuất theo từng trang kèm bounding box và độ tin cậy (confidence) của từng trường dữ liệu. | Chưa có ảnh riêng |
| **15C [Phase 2]** | **Rà soát OCR & Kiểm tra toán học** | Quản trị viên (Admin) | Giao diện đối chiếu song song: bên trái là ảnh crop câu hỏi gốc từ tài liệu; bên phải là text số hóa và kết quả deterministic code validation 100%. | Đánh dấu cờ `NEEDS_ADMIN_REVIEW` nếu scan mờ; code TypeScript kiểm tra logic đáp án; Admin trực tiếp chỉnh sửa; không để AI bịa câu. | Chưa có ảnh riêng |
| **16A [Phase 2]** | **Danh sách từng game tạo từ tài liệu** | Quản trị viên (Admin) | Bảng danh sách $N$ mini-game độc lập được tạo ra từ tài liệu nạp vào; hiển thị dạng game, kỹ năng SGK, đáp án chuẩn và trạng thái kiểm tra. | Cho phép Admin chọn xem từng game, bấm nút sửa thông số hoặc xóa bỏ vĩnh viễn các game không đạt yêu cầu. | *Chưa có mockup Admin trong `docs/ui-mockups/`; tạo trong gói mockup Phase 2.* |
| **16B [Phase 2]** | **Màn hình Review chơi thử trực tiếp** | Quản trị viên (Admin) | Khung Canvas tương tác nhúng trực tiếp Phaser 4.2.1 bên trong Next.js: Admin chơi thử trực tiếp từng game y hệt góc nhìn của bé (hitbox, âm thanh, giọng đọc 3s). | Khung chơi thử 60fps chân thực; dùng EventBridge giao tiếp giữa Phaser Canvas và Web Shell CMS; kiểm định chất lượng trước khi phát hành. | Chưa có ảnh riêng |

> Triển khai 02/10/2026: đặc tả 16B ở trên là acceptance mục tiêu; source hiện chỉ có trang đọc phiên bản `/games/[id]/preview`, chưa có Canvas sandbox/EventBridge. Xem [PREVIEW-001 và audit Phase 2](phases/phase-02-admin-platform/open-issues.md#preview-001). Các route detail/results chưa có giữ ở scope đề nghị, không là trang đã chạy.

| **16C [Phase 2]** | **Chỉnh sửa thông số / Xóa từng game** | Quản trị viên (Admin) | Form điều chỉnh số liệu toán học, đáp án đúng/sai, lời thoại tiếng Việt của Nene hoặc bấm nút xóa bỏ hẳn mini-game lỗi khỏi danh sách. | Cập nhật trực tiếp vào Game Blueprint nháp; code re-validate tính đúng đắn trước khi lưu; bảo đảm độ chính xác sư phạm 100%. | Chưa có ảnh riêng |
| **16D [Phase 2]** | **Duyệt phát hành / Lưu tạm ẩn & Xóa R2** | Quản trị viên (Admin) | Hai nút hành động: **"DUYỆT & XUẤT BẢN"** (`status = 'published'`) hoặc **"LƯU TẠM ẨN"** (`status = 'hidden'`); Approved immutable versions thêm nối tiếp; bank không tự thêm core nodes. Document finalization sau mọi item dispositions, không purge tại câu đầu. | **Purge ngay sau finalize toàn tài liệu**, gồm R2/converted pages/crops/temp/Google uploads do app quản lý; cleanup pending/failed/purged có ACK/retry. Không tự nhận DB/R2 là transaction atomic. | Chưa có ảnh riêng |
| **16E [Phase 2]** | **Tạo game thủ công** *(Manual Game Builder)* | Quản trị viên (Admin) | Form tạo câu hỏi trực tiếp trên CMS mà không cần nạp file: chọn khối lớp → vùng đất Lớp 1 → chủ đề/kỹ năng SGK → level/quest placement → mechanic, nhập số liệu, đáp án đúng/sai, gợi ý/lời thoại Nene và nguồn học liệu. | Form bên trái, preview Phaser Canvas động bên phải; bản nháp cập nhật trực tiếp, không cần lưu và không ghi tiến trình/đáp án. Áp dụng cùng preview cho chỉnh sửa; validation theo mechanic/curriculum và lưu/publish vẫn giữ gate hiện tại. | Chưa có ảnh riêng |
| **17 [Phase 2]** | **Cây chương trình & kỹ năng SGK** | Quản trị viên (Admin) | Cây chương trình theo đúng topic/lesson/learning outcome của ấn bản SGK được chọn; quản lý quan hệ tiên quyết. | Không hardcode số lượng topic trước khi kiểm tra ấn bản áp dụng theo Quyết định 3588; liên kết với kho Game Blueprints. | Chưa có ảnh riêng |
| **17B [Phase 2]** | **Quản lý CRUD kho game & Bật/Tắt Ẩn** | Quản trị viên (Admin) | Bảng điều khiển game: tìm kiếm/lọc theo lớp, sáu vùng, topic/lesson theo sách, mechanic, level, nguồn, version và trạng thái; review, sửa, publish/hide, soft-delete. | Soft-delete/versioning bảo toàn attempts, sao, thưởng và lịch sử; hidden/deleted bị loại khỏi path cho lượt chơi mới. Admin có thể xem mọi blueprint trong từng vùng. | Chưa có ảnh riêng |
| **20A [Phase 2]** | **Trạng thái tệp nạp vào sai định dạng / hỏng / scan mờ** | Quản trị viên (Admin) | Hệ thống phát hiện file độc hại, file mật khẩu, file scan quá mờ hoặc lỗi định dạng; dừng xuất bản và thông báo rõ nguyên nhân cho Admin nạp lại trang rõ nét hơn. | Phòng chống prompt-injection; không tự động suy diễn đề bài khi OCR thiếu tin cậy; bảo vệ an toàn cho toàn hệ thống. | Chưa có ảnh riêng |

---


### Phase 2 — Exam assignment và screen delta (draft 2.1)

| ID/state | Route/context | Contract |
|---|---|---|
| ADM-18 | /users; parent/child detail | Read-only cloud families/three children/history/wallet/equipment; guest local không nằm trên Neon Admin |
| ADM-19 | /exams; exam detail/dispatch/results | Versioned N items/published revisions, reward eligibility, all snapshot at dispatch hoặc selected childIds, immutable first score |
| 05/exam-inbox | existing mailbox Canvas changed | Giữ remediation, thêm owned exam assignments/list/status; child/parent cache namespaces |
| 05A/exam-level-path | new dedicated Canvas view | assignmentId/childId/examVersion, N item nodes, chosen hero/Nene; close về inbox, không reuse campaign progression state |
| 03–03G/exam or preview | capable gameplay scene context | Resolved pinned payload/template; exam no base/quest rewards; preview memory-only/no player writes |
| 04/04B/exam | existing result/summary changed | First result, reward ACK, original wrong-only retry; full replay separate practice; no original score overwrite |
| 07/exam-history; 18; 20B–D | reused/extended states | Mode-aware history, pause/cache/resume/expiry/withdrawal đúng owner/version |
| 06/closet | reuse DONE | Four canonical SKUs/price/slot/rig/Miu variant; wallet reconcile with exam grant, no redesign |

```mermaid
flowchart TD
  EB["ADM-19 Exam bank: reviewed published revisions"] --> EV["Publish immutable exam version"]
  EV --> ED["Dispatch all recipient snapshot / selected childIds"]
  ED --> EA["Assignments per childId; idempotent dispatch"]
  EA --> EI["05/exam-inbox: owned assignment list"]
  EI --> EP["05A dedicated Exam Path: N items"]
  EP --> EG["03–03G capable template; pinned exam item/run"]
  EG --> ER{"All N items have outcomes?"}
  ER -- "No" --> EP
  ER -- "Yes" --> ES["04/04B exam result; original first score"]
  ES --> EWR["Retry wrong only: same version"] --> EG
  ES --> EPR["Full replay: independent practice, no reward"] --> EG
  EP -- "Close" --> EI
  EG -- "Close" --> EP
  ES --> EW["Server verified once-only exam award<br/>same row-locked wallet as closet"]
```

First run complete dù có câu sai; grant theo reviewed complete/all_correct eligibility, không dùng campaign proof/unlock. Broadcast mặc định cloud Grade1 children tại lúc gửi, không tự gửi bé đăng ký sau. Hide source blueprint không rewrite assigned snapshots; assignment withdrawal explicit, history preserved. Document source finalize khi mọi câu disposition publish/approved-hidden/discard, purge ngay và show failure/ACK thật; source không còn crop sau purge.

Detailed states/mockups/resources/API names are reviewed in [Phase2 inventory](phases/phase-02-admin-platform/screen-inventory.md) and [plan](phases/phase-02-admin-platform/implementation-plan.md); proposed IDs không phải runtime pages đã code.

### Phase 3 — Screen inventory và flow delta của Lớp 1

**03O/G04 — triển khai 04/10/2026, chờ Founder QA:** mode opt-in `markingMode: trace`, chạm các đỉnh và khép vòng đúng để tô màu riêng từng hình, thêm hình nhỏ giữ vị trí trong toàn sơ đồ vào khay bên phải; chạm hình nhỏ bật/tắt tập trung, vuốt/wheel cuộn; khoanh lại bỏ màu/viền và hình nhỏ tương ứng; không tự hiện số đếm hoặc đổi scoring. Admin Tạo/Sửa chọn mode, saved Canvas preview chơi được; legacy thiếu field giữ nguyên. Reuse asset dây/chốt; resize giữ marks theo geometry ID, câu mới xóa marks. Xem [contract 03O](phases/phase-02-admin-platform/mockups/03O-count-composite.prompt.md).


**Cập nhật 04/10/2026 — gate 3.A audit và handoff hiện hành:** [audit catalog/compatibility](phases/phase-03-grade1-expansion/catalog-source-audit-2026-10-04.md) ghi source tại thời điểm audit: 17 preset/14 layout/13 mechanic. Sau đó gameplay 03H–03M và catalog đã được triển khai; Founder QA còn pending. Theo chỉ đạo mới, làm từng đảo trọn gói từ Làng Phép Cộng, gồm mapping, map/path, storyboard animation mở đảo, asset/code, rồi mới tới đảo kế. Scope 111 node (18 Forest +93), boss mới đúng 10 câu có manifest/version; Forest legacy giữ run/history. Overview: hàng trên Forest/Cộng/Trừ; hàng dưới Hình/Đo/Thời gian. Thứ tự làm không tự định nghĩa progression/unlock.


`docs/phases/phase-03-grade1-expansion/01-screen-delta-mockups.md` là work package thiết kế chi tiết. Bảng dưới đây là cam kết screen-level hiện đã biết; Phase 3.1 phải tạo `screen-inventory.md` để chốt state nào giữ ID hiện có, state nào thực sự cần ID mới.

| Screen/component | Reuse/change/new | Thiết kế Phase 3 bắt buộc |
|---|---|---|
| `00C / initial-loading` | Reuse Phase 1 | Loader dùng chung canonical assets, boot pack nhỏ và progress thật trước 00A; region pack loading theo nhu cầu, không generate loader mới do mockup khác. |
| `02 / world-overview` | View tổng quan riêng của `02` | Sáu vùng hiển thị ngay trong MVP; chỉ Rừng Số Học active. Chọn vùng mở rồi enter; năm vùng còn lại xám/khóa, bất hoạt. Không hiển thị level nodes trên overview. |
| `02 / region-level-path?regionId=...` | View bản đồ level riêng sau khi enter vùng | Source hiện có 18 placement Rừng (MVP ban đầu 10); scope hiện hành 111 node, phân bổ dự kiến 18/19/19/19/18/18. Đây là count nội dung hiện tại, không phải giới hạn map. Tạo một node per record; đường cuộn bằng path segments lặp. `isBoss` gắn cờ lên node chuẩn; curriculum hiện xếp boss cuối. Một path template dùng chung, data/art/environment thay theo `regionId`; back đưa về world overview. |
| `03–03G`, `03N–03S` | 14 layout source tại audit ban đầu; giữ tương thích ngược và dùng theo profile | Mapping placement của từng đảo tới mechanic, asset và validation được chốt trong vertical slice đảo đó; Founder QA catalog còn pending. Addition/subtraction/shape tái dùng các layout phù hợp khi luật chơi khớp. |
| `03H–03M` | Sáu layout Phase 3 đã có source | Bó chục/bảng số, đo độ dài, đồng hồ, lịch, khối/vị trí, xe buýt. 18 hồ sơ H1–M3; map/placement và QA tích hợp từng đảo vẫn chưa xong; bắt đầu Làng Phép Cộng. |
| BossRun theo câu; `03G` legacy giữ riêng | Nâng cấp điều phối có version | Boss mới đúng 10 câu, một node; server kiểm question manifest và region. Không thay run/reward/history Forest cũ. |
| `04`, `04B`, `05`, `07` | Screen Phase 1 được mở rộng | Region badge/completion, đúng level path, progress 6 vùng, retry sai đúng level/skill, history/version snapshot. |
| `16E`, `17`, `17B` | CMS Phase 2 được mở rộng | Admin gắn game vào Grade 1 region/topic/level, xem progression/source/version; filter và quản trị theo sáu vùng. Không tạo editor cho bé/phụ huynh. |

Progression: mỗi vùng mở level theo thứ tự. Mở vùng kế tiếp phải theo prerequisite SGK được ghi trong `curriculum-level-map.md`; chưa mặc định buộc hoàn thành toàn vùng trước nếu nguồn học liệu không yêu cầu. Chỉ Admin-published content được thêm vào path; hidden/deleted content không xuất hiện cho lượt chơi mới nhưng lịch sử cũ vẫn đọc được.

## 4. Quy Tắc Triển Khai Cốt Lõi

1. **Ranh giới nội dung tuyệt đối:** Trong Phase 1, bé chơi game tạo sẵn đã được kiểm duyệt và đóng gói sẵn trong hệ thống (seed data; Forest hiện có 17 game thường và boss), không cần CMS hoạt động lúc chạy. Từ Phase 2, bé chỉ chơi game mới sau khi Admin duyệt xuất bản. AI chỉ hoạt động trong pipeline biên soạn offline của Admin ở Phase 2, không tự sinh hay sửa game trong client của bé.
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

7. **Asset continuity & từng màn Phase 1/3:** Mockup khác nhau không tạo asset khác nhau. Dùng canonical IDs/files trong shared registry, kế thừa loading `00C`, mở rộng family có lý do; background có thể generate mới và dùng chung cùng context. Asset/review/code/run/Founder manual QA lặp theo màn, coverage toàn phase kiểm ở cuối. Không tự mở browser/Chrome hoặc gọi browser subagent khi chưa có permission rõ ràng (AGENTS Rule 8).


### Runtime Phase 2 — Founder yêu cầu 02/10/2026

AUTH/MFA/capability, same-runtime Canvas sandbox, gate publish exact revision, real document worker/R2 verified purge, exam pinned adapter/owned run/response đã code. [Báo cáo hiện trạng](phases/phase-02-admin-platform/runtime-integration-report.md) thay audit chỉ UI trước đó. Không thay acceptance Phase 1; deployment và Founder manual QA còn pending. AUDIO-001 browser default, natural/instant OPEN.


### Phase2 —03P / MG-04 Kiểm kê giỏ quà (02/10/2026)

Founder tiếp tục sau03O: Admin16E/16C chọn count_by_category,2–3 canonical loại/count/3options/range/layout/seed → Validate → draft →16B Canvas03P preview. OCR15C thiếu số giữ raw/manual. Bé xem đủ trang, tự đánh dấu vật (không auto tổng), chạm ô hiện tại rồi chọn số; feedback/sound/hero/prefs/recovery shared. Mỗi nhóm stablequestionID, đủ nhóm mới kết thúc, retry giữ nhóm đúng và chỉ làm nhóm sai; practice thay counts/assets/positions/options deterministic. Server exam/campaign version/proofs/ledger như03O, không sửa first score hoặc thưởng khi practice. [Contract03P](phases/phase-02-admin-platform/mockups/03P-count-category.prompt.md). Reuse5 fruit/mushroom art, không generation mới. MG-01–04 implemented-awaiting-Founder-QA, MG-05–07 planned; current revision phase2-pinned-v4-categories, redeploy Web/Game/worker khi phát hành. Không thêm ENV/dependency/migration/seed, Phase3 paused. Manual QA/rig gameplay/guest import/stale offline limits vẫn mở.


**MG-04 UI sửa theo Founder 02/10/2026:** bản hiện hành là **một rổ chứa toàn bộ vật, ba số chọn trực tiếp**. Hỏi táo rồi cà rốt/loại tiếp theo, giữ nguyên vật và vị trí. Đã bỏ bảng/ô gỗ cạnh/icon trên cùng/marker/paging/arm được mô tả trong handoff đầu. Tạo/Sửa/preview dùng scene03P và form luật mới; scoring/retry/replay/server giữ. Reuse wicker_basket canonical, không generation. Revision hiện `phase2-pinned-v5-category-basket` thayv4; phát hành cần redeploy Web+Game và worker riêng, acceptance cũ chơi thử lại. Không ENV/key/dependency/migration mới, giữ cấu hìnhlocal/Vercel và không cần lấy key mới. Founder visual/audio QA pending; chưa commit/push/deploy. `/games/new` chọn Kiểm kê giỏ quà → Chơi thử; reload preview cũ để nhận runtime mới.


**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.


**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

### Phase 2 — 03Q / MG-05 Tìm hình quanh mình (03/10/2026)

MG-05 trong plan bảy mini-game, mechanic `count_life_shapes`, không thêm seed Phase 1. Admin 16E/16C chọn 4–12 vật canonical, target hình vuông/tròn/chữ nhật/tam giác, góc nhẹ, seed và practice range → validate → immutable draft → 16B ticket → cùng Canvas scene 03Q. OCR 15C nhận biết intent nhưng nếu đồ vật/shape class chưa chắc giữ raw/manual review; không phân loại hình bằng model/pixel. Bé đếm nhóm được hỏi trên một bảng, chạm một trong ba đáp án số; mỗi hình là câu con riêng, bố cục vật giữ nguyên. Đúng highlight vật cùng nhóm + sparkle/chime; sai thẻ số wobble/bloop. Retry giữ câu đúng; practice seed tạo blueprint mới nhưng không ghi proof/reward; exam/campaign dùng version/proof/ledger hiện hành. Close/pause/recovery và chosenAvatarId theo base lesson.

[Contract 03Q](phases/phase-02-admin-platform/mockups/03Q-count-life-shapes.prompt.md) · [Plan §15](phases/phase-02-admin-platform/seven-new-mini-games-plan.md#15-tiếp-tục-mg-05--tìm-hình-quanh-mình--03q-03102026). Reuse shape/UI/FX/actor assets; bốn vật phẩm mới có canonical registry/prompt/alpha; Founder manual QA chưa xong. Revision `phase2-pinned-v9-life-shapes`; MG-01–07 implemented-awaiting-Founder-QA; Phase 3 vẫn paused.

**03Q visual refinement theo Founder:** không đặt icon hình mục tiêu phía trên bảng; câu hỏi/giọng đọc nói rõ hình cần đếm. Đáp án đúng chỉ pulse các vật cùng nhóm đến1.5× scale gốc rồi hoàn nguyên. Revision `phase2-pinned-v9-life-shapes`; chờ Founder kiểm lại preview.

**03R / MG-06 — Nối nhóm với số:** gameplay `match_groups`, lesson question từng nhóm; nhóm đang hỏi có dấu active, bé chạm thẻ số một lần để nối/trả lời. Chạm khay vẫn được hỗ trợ nhưng không bắt buộc chọn riêng. Admin Tạo/Sửa/OCR review/Canvas preview chia sẻ compiler/schema, số trùng có `unique_slot`/`reuse_value`, server xác thực completion; revision `phase2-pinned-v10-match-groups`. [Screen contract](phases/phase-02-admin-platform/mockups/03R-match-groups.prompt.md).

**03S / MG-07 — Nối tổng bằng hình:** `match_picture_sum`; 2–4 hàng mỗi hàng có hai cụm cùng loại hình và dấu cộng, rồi một cột thẻ số được xáo trộn. Hàng câu hỏi có chốt active; bé chạm thẻ tổng một lần để nối/trả lời. Tạo/Sửa/OCR review/Canvas preview dùng cùng payload; tổng trùng theo `unique_slot`/`reuse_value`, practice sinh biến thể có seed, server kiểm tra attempt và completion. Reuse asset trái cây/hình, dấu cộng, thẻ số, dây/chốt. Revision `phase2-pinned-v14-picture-sum-layout`; Founder manual QA pending. [Screen contract](phases/phase-02-admin-platform/mockups/03S-picture-sums.prompt.md).

## Phase 3.B — runtime catalog delivery 04/10/2026 (manual QA pending)

[Report Founder tiếng Việt](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md) mô tả đủ thao tác/config. H1–M3 đã có renderer03H–03M. `03EPlus` là adapter luyện các dạng tăng cường số/hình và count opt-in; `03GPlus` là adapter manifest boss10 câu, giữ03G/Forest BossRun cũ. Source đăng ký22 scene, catalog49 lựa chọn Admin, core35 hồ sơ giữ phạm vi đã duyệt.

Create/Edit →chọn profile/config →Canvas tĩnh hoặc bật Chơi thử bản nháp →lưu draft →saved preview (bài gốc/Chơi mới) →Founder QA. Thay config/nhân vật hoặc bật/tắt interactive khởi động lại trial; invalid JSON/contract dừng Canvas cũ để không chơi nhầm cấu hình. Pinned trial không progress/reward. Retry/replay/result dùng flow hiện có với question IDs mới và PRNGv2.

Chưa mở năm đảo, đổi world map hoặc tạo110 placements; mapping/ownership/pool boss theo đảo ở3.D–3.E. Founder đã cho phép làm toàn kho trước per-screen acceptance trong lượt này; không coi code là đã được nghiệm thu.

### 03M — Founder sửa thao tác trạm, 04/10/2026

[Contract hiện hành](phases/phase-03-grade1-expansion/03m-bus-stop-interaction.md): xe tám cửa, một portrait mỗi ghế nằm sau vỏ xe; trạm hai sàn đào/xanh với mũi tên xuống/về xe. Kéo đủ số bạn bất kỳ xuống sàn đào, sau đó đưa bạn chờ trên sàn xanh lên cửa trống. Xong mới chọn số, đúng xe chở cả hành khách sang trạm kế. Chuyển dãy ghế/nhóm chờ khi số khách lớn; schema/blueprint và boss Forest giữ nguyên. Awaiting Founder QA.

### 03J/03M/B10 — Founder bối cảnh/cast delta 04/10/2026

J3: nghe hoạt động +giờ → xem đồ ăn thật trên bàn, ba đồng hồ treo phía trên trên thanh gỗ → chọn đồng hồ → phản hồi → câu/kết quả tiếp. Mẫu mới ăn bánh3giờ; ăn sáng cũ hiện bánh mì/sữa; đĩa xanh loại khỏi scene. Kim và đáp án vẫn sinh từ payload.

M3: trạm trái/xe phải → xuống đủ → lên từng bạn chờ → chọn số → đúng xe tăng tốc ra phải với bụi bánh/engine nhẹ → trạm tiếp. Hành khách đi cùng xe và giữ identity qua trạm. Reduced motion dùng fade, không bụi/travel; pause/mute/shutdown dừng engine.

B10 tạo/edit có chọn boss riêng trong5boss mới; trong trial boss đứng chờ/chớp mắt, sai động viên/đúng ăn mừng bằng4pose đã generate, giảm chuyển động tĩnh. Trạng thái câu/điểm không phụ thuộc skin. [Cast](phases/phase-03-grade1-expansion/npc-island-cast.md), [report audit](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý). Chưa tạo arena/map/campaign5đảo; scope110 và Forest BossRun riêng giữ nguyên.

## Admin Tạo game — thư viện ảnh 04/10/2026

Bước Chọn cách chơi → **Xem thư viện** → modal49card có snapshot mẫu/tên/thao tác, tìm và lọc → chọn card → đóng modal/nạp form → chỉnh cấu hình → validate/preview/lưu theo flow hiện có. Preview form dừng khi thư viện đang mở; card chỉ tải WebP đã lưu; thiếu/lỗi báo rõ, không tự capture từng ảnh. Chỉ tạo lại/resume backend batch dùng Canvas ngầm và tự lưu. Đóng modal phục hồi preview; batch tạo lại toàn catalog chạy ở cấp ứng dụng, tiếp tục ngoài modal/resume sau reload. Backend kiểm đủ file rồi khung Admin thông báo hoàn tất. Snapshot default không ghi progress hoặc tạo game. Sửa game/art/layout/frame/font/default phải cập nhật ảnh cùng lượt sửa; cache tự invalidate theo visual revision + blueprint. [Contract](phases/phase-03-grade1-expansion/admin-game-gallery.md). Founder manual QA pending.

## Phase3 art correction hiện hành — 04/10/2026

03H đĩa/que10;03I que đo;03K lịch giấy;03L4toy solids (trụ/nón optional L1 manual); nền bãi cỏ không bàn cho bài không ăn uống; dấu trừ cùng tỷ lệ nét dấu cộng. Gallery dùng lại ảnh đã decode khi virtual scroll; art/layout/default đổi vẫn chụp mới. Runtime `phase3-v20-chibi-manipulatives`,49preset/35core/110node giữ nguyên. [Thao tác và checklist](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#11-sửa-mỹ-thuật-hikl-và-nền-bài-học--04102026), Founder QA pending.

## Mobile display help — 04/10/2026

Theo [plan mobile đã duyệt](phases/mobile-fullscreen-review-2026-10-04.md), 00A thêm control MỞ RỘNG MÀN HÌNH; 08 và18 reuse cùng helper `MobileDisplayHelpScene`. Đây là state trợ giúp phụ huynh, không phải mini game hay đảo mới. Chỉ mở theo yêu cầu; pause đúng owner, close chuẩn góc trái và resume cùng state. Hai trang mở rộng màn hình/lưu game; không popup cài trước chơi. Android yêu cầu fullscreen ngay trong pointerup Chơi; iPhone hướng dẫn menu Safari Ẩn thanh công cụ. Portrait tiếp tục rotate-state, trừ trợ giúp đang mở được layout dọc. Không thay auth/progression/character/replay. Implemented-awaiting-Founder-QA.

## Màn 01 → 02: Chơi tiếp đúng đảo/node — Founder 05/10/2026

Chọn hồ sơ đã lưu → Chơi tiếp → map đường đi của đúng bé theo `currentWorld/currentLevel`. Truyền region cụ thể và resume; ID `av_*`/`nf_*` sửa lệch world của profile cũ. Resume không lấy region chung phiên hay cache node/scroll cũ. Lưu đảo/node khi vào hoặc rời đường đi, chuyển node; overview đặt bé/sao trên đảo vừa dừng. Node đã bị xóa/khóa fallback theo catalog, không làm đơ Canvas. Kiểm bằng adapter PASS; Founder Canvas manual QA pending.

### Màn 02 overview — chuyển đảo, Founder 05/10/2026

Chạm landmark đã mở → chỉ bé/Nene nhảy cùng nhau từ đảo hiện tại sang đảo đích → đáp → region-level-path. Landmark không nhảy/xoay thay actor. Chọn đảo hiện tại nhảy tại chỗ; chặn tap lặp, resize giữ điểm đáp, callback sau shutdown bỏ qua; reduced motion vào thẳng sau khi đặt hai actor đúng đích. Sprite canonical reuse; Founder manual Canvas QA pending.

## 04 — bổ sung popup chinh phục đảo (Founder 05/10/2026)

Boss cuối đảo hoàn thành lần đầu → trao sao/sồi/huy hiệu như trước → popup giữa màn nền reward: đúng boss vỗ tay, lời chúc tên đảo/Vương Quốc Lớp đang chơi, pháo hoa pastel nhẹ và âm vỗ tay/lấp lánh → bé bấm Về bản đồ thế giới → WorldMap world-overview, chạy reveal của đảo vừa mở theo progression hiện có. Đây là overlay của 04, không thêm scene hay một mini-game Admin. Replay boss/màn thường/preview không hiện. Xem [contract](phases/phase-03-grade1-expansion/island-clear-celebration.md). Canvas/audio/manual QA pending.


## Sông Phép Trừ — flow đề xuất cho Founder review05/10/2026

**Founder đã duyệt15 trạm/ba mini game+ba extension/concept/cast/popup và luật mở; miền số tăng dần trong10→đến20 đã chốt, chưa triển khai Sông.** [Plan tiếng Việt](phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md) và [handoff](phases/phase-03-grade1-expansion/subtraction-river-delivery.md) sở hữu chi tiết. Làng Cộng hiện15 published placement API local (boss av_019 order15), không hardcode count12/ID av_* làm prerequisite.

- Admin tạo map draft + game blueprint/revision → preview cùng runtime → publish map revision/placements theo scope duyệt → client mới tải. Editor/API versioned map là delta mới cần xây, chưa có native page ID được cấp.
- Cộng đạt campaign/progression và boss, reward confirmed → popup Cộng firstCompletion nếu hợp lệ → CTA02/world-overview → reveal Sông một lần **khi Sông released/published** → bé chạm →02/region-level-path/subtraction_river.
- Cha mẹ đăng nhập Google đúng chủ chọn mở sớm trong flow tạo nhân vật → backend lưu quyền theo childId → overview cho vào đảo đã hoàn thiện/released/publish dù chưa qua màn. Guest/phiên sai chủ không đổi quyền; không auto-enable, không ghi completed/award/popup do mở bằng quyền cha mẹ. Giữ toggle Cài đặt gia đình; cần nối control tạo hồ sơ, chưa claim đã có.
- Cả ba mechanic mới và ba extension có mẫu/mode trong Kho Admin/Tạo–Sửa/OCR/preview để Founder manual check theo contract Admin trước publish.
- Path hiện snapshot Admin đã publish từ cache, revalidate nền; fresh API thay map/layout/catalog gồm game thêm/reorder/hidden/deleted/empty; chờ fade hoàn tất hoặc recovery deadline, kiểm scene/region epoch. Không fallback Rừng/source Sông.
- Đã chốt15 trạm:1–11 reuse/extend minh họa trừ;12 vớt lá selection/removal;13 chọn lô gỗ/crane;14 route-choice giao phần còn;15 boss Hải Ly10 câu. Scene IDs cho ba layout mới chỉ cấp sau duyệt inventory/mockup, chưa chiếm ID03T trở đi tùy tiện.
- Gameplay →04/04B → retry chỉ câu sai cùng seed/revision hoặc replay theo campaign policy; current catalog thay không đổi attempt pinned. Practice-only không reward/unlock, replay campaign giữ Admin config.
- Boss Sông đạt/award firstCompletion thật → shared Canvas popup/Hải Ly clap→ CTA overview; không lặp theo resize/revision, không preview/gallery/practice/replay hồi tố. Không tự mở vùng kế chưa triển khai/publish.
- Founder manual map/Canvas/mobile/audio/gallery pending; không autonomous browser/ENV.

## 08 → 00B — Đăng xuất / đổi tài khoản Google (Founder 05/10/2026)

Màn 08 có ĐĂNG XUẤT cho tài khoản gia đình đang lưu/đã nhận diện; request đóng phiên hiện tại qua Better Auth, khóa thao tác lặp/Back trong lúc chờ. Chỉ sau `success:true`: bỏ registry session/profile, chuyển active scope về guest và mở 00B. Roster, hồ sơ, history và queue chưa sync giữ theo owner/childId. Lỗi/timeout giữ trạng thái và cho thử lại. 00B mở Google với `prompt=select_account`, hỗ trợ chọn/thêm account của Google; gia đình mới dùng flow tạo nhân vật hiện có, không gộp với gia đình cũ. Đây là UI tài khoản, không sửa game/default/Admin content. [Implementation/manual QA](reports/family-account-switch-2026-10-05.md).

### 01 / PWA landscape — iPhone12 correction05/10/2026

Founder báo PWA còn viền đen và đơ sau chơi lâu→quay roster. Roster resize không restart; preload chỉ avatar blink của hồ sơ hiện có, UI cần dùng; trim unused scene textures trước preload, explicit protect cached assets. PWA ngang full-bleed visualViewport, FIT giữ nguyên; portrait/Safari tab giữ safe-area cũ. Profiles/queue/identity/Admin revision không đổi. Typecheck và regression PASS; physical-device freeze/RAM/notch/full-screen and gallery QA pending. Xem `docs/reports/iphone12-character-return-2026-10-05.md`; bản trước về thanh Safari không áp dụng báo cáo PWA của Founder.
