# MATH FOR KIDS — MASTER PLAN v2.4

> **Founder nghiệm thu Làng Phép Cộng — 05/10/2026:** Founder xác nhận đảo Cộng đã OK và đã manual test; gói đảo 12 trạm (11 thường + boss 10 vòng) là **accepted-by-Founder**. Các dòng QA pending của đảo Cộng ở snapshot cũ được thay bằng xác nhận này; không suy toàn Phase 3/sáu đảo, gallery/R2 hoặc kiểm seam native đã hoàn tất. Giữ catalog/revision/placement đã duyệt. Client đã triển khai tối ưu nhận sồi/texture/handoff theo Founder duyệt, runtime `phase3-v24-client-performance`; xem [báo cáo implementation](reports/client-performance-implementation-2026-10-05.md). Các checks đã PASS; iPhone12 FPS/Canvas và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng hiện tại (12baseline +3Admin bổ sung), không đổi payload/revision/placement; chưa mở đảo mới hoặc deploy.

> **Gameplay scope update 04/10/2026 (current for Forest):** Following the original post-acceptance expansion and the Founder's bus addition, the Forest map now contains 18 placements (9 ordinary original seeds, 7 stations `nf_011–nf_017`, bus `nf_018`, and the original boss at the end). The bus is an ordinary level eligible for the boss’s random ten-level pool. Phase 3 now totals 111 curated nodes (18 Forest placements +93 new). The initial ordinary cycle has three completed plays and pays 3 acorns after play three; each later replay cycle also has three completed plays and pays 1 acorn after play three. The first two plays in each cycle auto-advance to a new variant. Wrong answers repeat the same question and enter the mailbox once per question/play; after five misses the child taps a hint icon to reveal the answer. The boss runs ten distinct randomized Forest levels sorted by difficulty; first clear pays 30 acorns/3 stars/badge, replay 10 acorns/1 star. No visible numeric progress bar/counter. See [implementation plan/status](phases/phase-01-mvp-client/gameplay-refactor-plan-review.md).

> **Trạng thái hiện hành — Founder xác nhận 01/10/2026:** Phase 1 **DONE**, map/kho đồ đã fix, không còn bug được báo; source baseline `266df0a`. Phase 2 dùng [plan từ source](phases/phase-02-admin-platform/implementation-plan.md) và [inventory](phases/phase-02-admin-platform/screen-inventory.md); draft cần native artifact/mockup review, chưa code. Pending/ready-to-start ở mốc cũ là lịch sử và không chặn Phase 2. Xác nhận DONE không được diễn giải thành log service integration do agent chạy trong task docs.

## Founder review runtime update — 01/10/2026

Source chi tiết: [Phase 1 review implementation](phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026). Tên Vùng đất toán học; 01 là roster Tiếp tục/Tạo mới/xóa tối đa 3 childId độc lập, giữ 3 model MVP + 9 khóa. Google DB roster ownership, guest localStorage legacy migration. 02 node hop → vào gameplay trực tiếp; bảng yêu cầu ở trong 03–03G, không nút trên path; Chơi lại tạo bài luyện mới chỉ sau hoàn thành; sao không đè nhãn, boss flag chân tại node. Cài đặt thay Gia đình; wardrobe PNG riêng. autoHints OFF mặc định toàn game, requirements ON; bật/tắt độc lập, mute không bật hints. Practice generator shared deterministic version/seed/template, 0 sao/sồi/unlock/quest, retry đúng instance, history riêng; Phase 3 mở rộng constraints và reuse assets theo từng màn. Các yêu cầu chữ Việt hỗ trợ khi tắt tiếng override Zero-Text tuyệt đối. Phase 1 đã được Founder xác nhận DONE; service test evidence chỉ ghi khi thực sự chạy.

> **Tên sản phẩm — Founder 01/10/2026:** UI dùng **Vùng đất toán học**, mô tả **Cùng Nene khám phá vùng đất toán tiểu học**; áp dụng cả initial loading 00C, landing, lời chào, tên tab/PWA và web UI. Tên cũ trong hình mockup hoặc lịch sử tài liệu không quyết định chữ runtime.

> **Implementation 01/10/2026:** 23 client IDs, 10 Forest seeds + 03D practice, roster ba slot/ba selectable heroes, mailbox/journal/settings/offline và closet ON/OFF/fit/Miu variant đã giao; Founder xác nhận DONE. Xem [Phase 1 handoff](phases/phase-01-mvp-client/README.md). Phase 2 bổ sung catalog/Admin/OCR/exam mà giữ nguyên wallet/practice/character continuity.

> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

> **Master Product, Game Design & Technical Plan**
> Grade 1 First | 2D Cute Animated Chibi Game | Parent-Led Learning | AI-Assisted Content Pipeline | National Curriculum 2026
>
> **Phiên bản:** 2.4 | **Ngày cập nhật:** 1 Tháng 10, 2026
>
> **Nguồn gốc tài liệu:** Chuyển đổi từ `Math for Kids - Master Plan v2.4.docx`. Nội dung nguồn giữ phần lịch sử; cập nhật source/Founder 01/10/2026 có hiệu lực cao hơn các trạng thái cũ. Các phần đánh dấu **[v2.3]** là nội dung gốc; phần **[BỔ SUNG v2.4]** là nội dung cụ thể hóa/bổ sung đã được Founder phê duyệt và chốt chính thức ngày 29/09/2026 (Kiến trúc Next.js Route Handlers trong `apps/web` từ Phase 1, Better Auth + Google OAuth + Neon Postgres, 10 game tạo sẵn Phase 1, Admin CMS Phase 2, Thang 3 mức độ nhận thức, Quyền hạn không sửa game, Bộ SGK Kết nối tri thức theo Quyết định 3588/QĐ-BGDĐT và Tính đồng nhất nhân vật xuyên suốt).
>
> **⚠️ Trạng thái:** Phase 0 đã hoàn tất 100% (nghiệm thu đạt Cổng R.1 trọn vẹn). Tài liệu đã thống nhất toàn diện, sẵn sàng bước vào triển khai Phase 1 theo đúng quy trình.

---

## Mục lục

- [0. Giao thức Antigravity & Tóm tắt Điều hành](#0-giao-thức-antigravity--tóm-tắt-điều-hành)
  - [0.0 Giao thức Tự động hóa Antigravity](#00-giao-thức-tự-động-hóa-antigravity)
  - [0.1 Tóm tắt Điều hành](#01-tóm-tắt-điều-hành)
  - [0.2 Mục tiêu Sản phẩm](#02-mục-tiêu-sản-phẩm)
  - [0.3 Explicit Non-Goals](#03-explicit-non-goals)
  - [0.4 Quyết định của Nhà sáng lập](#04-quyết-định-của-nhà-sáng-lập)
- [1. Tầm nhìn Sản phẩm & Tâm lý Trẻ Lớp 1](#1-tầm-nhìn-sản-phẩm--tâm-lý-trẻ-lớp-1)
  - [1.1 Định vị Sản phẩm](#11-định-vị-sản-phẩm)
  - [1.2 Tâm lý Trẻ 5–7 tuổi](#12-tâm-lý-trẻ-57-tuổi)
  - [1.3 Khung Chương trình Quốc gia 2026](#13-khung-chương-trình-quốc-gia-2026)
- [2. Thiết kế Mỹ thuật & UI/UX](#2-thiết-kế-mỹ-thuật--uiux)
  - [2.1 Yêu cầu Cốt lõi: 2D Thuần túy](#21-yêu-cầu-cốt-lõi-2d-thuần-túy)
  - [2.2 Phong cách Nghệ thuật](#22-phong-cách-nghệ-thuật)
  - [2.3 Bảng Quy tắc "Not an AI UI"](#23-bảng-quy-tắc-not-an-ai-ui)
  - [2.4 Quy tắc Game Feel & Juice](#24-quy-tắc-game-feel--juice)
  - [2.5 Tiêu Chuẩn Icon & Typography: Client Game Thực Thụ vs Admin Web App](#25-tiêu-chuẩn-icon--typography-client-game-thực-thụ-vs-admin-web-app)
- [3. Gameplay & Màn hình Chọn Nhân vật](#3-gameplay--màn-hình-chọn-nhân-vật)
  - [3.0 Màn hình Tạo & Chọn Nhân vật](#30-màn-hình-tạo--chọn-nhân-vật)
  - [3.1 Bộ sưu tập 12 Nhân vật Chibi](#31-bộ-sưu-tập-12-nhân-vật-chibi)
  - [3.2 Khay Tên Biệt danh 1-Chạm](#32-khay-tên-biệt-danh-1-chạm)
  - [3.3 Vòng lặp Phiên chơi](#33-vòng-lặp-phiên-chơi)
  - [3.4 Cấu trúc Thế giới Game](#34-cấu-trúc-thế-giới-game)
  - [3.5 Các Cơ chế Mini-Game Cốt lõi](#35-các-cơ-chế-mini-game-cốt-lõi)
- [4. Đánh Giá Năng Lực & Cơ Chế Phục Hồi](#4-đánh-giá-năng-lực--cơ-chế-phục-hồi)
  - [4.1 Mô hình Đánh giá Năng lực — Quyết Định Chốt Cho MVP](#41-mô-hình-đánh-giá-năng-lực--quyết-định-chốt-cho-mvp)
  - [4.2 Tuyến Tính Hóa Lộ Trình Học Tập Trong MVP](#42-tuyến-tính-hóa-lộ-trình-học-tập-trong-mvp)
  - [4.3 Quy trình Đánh Giá Sau Lượt Chơi & Nút "Làm Lại Câu Sai"](#43-quy-trình-đánh-giá-sau-lượt-chơi--nút-làm-lại-câu-sai)
- [5. Pipeline Nội dung AI & Kiểm thực Deterministic](#5-pipeline-nội-dung-ai--kiểm-thực-deterministic)
  - [5.1 Ranh giới Cốt lõi của AI](#51-ranh-giới-cốt-lõi-của-ai)
  - [5.2 Pipeline Xử lý Tài liệu PDF/DOCX [Phase 2]](#52-pipeline-xử-lý-tài-liệu-pdfdocx-phase-2)
  - [5.3 Bảng Quy tắc Kiểm thực Nội dung](#53-bảng-quy-tắc-kiểm-thực-nội-dung)
- [6. Module Trường học: Nạp Đề thi & Exam Simulator [Phase 2]](#6-module-trường-học-nạp-đề-thi--exam-simulator-phase-2)
  - [6.1 Quy trình Xử lý Đề thi — Pipeline Quản Trị Viên (Admin) [Phase 2]](#61-quy-trình-xử-lý-đề-thi--pipeline-quản-trị-viên-admin-phase-2)
  - [6.2 Chế độ Chơi Đề thi — Forest Exam Quest [Phase 2]](#62-chế-độ-chơi-đề-thi--forest-exam-quest-tùy-biến-theo-số-câu-của-đề-phase-2)
  - [6.3 Báo cáo Kết quả & Màn Luyện Bổ trợ (MVP — Phase 1)](#63-báo-cáo-kết-quả--màn-luyện-bổ-trợ-vận-dụng-nhẹ-nhàng-chuẩn-3-mức-độ-bộ-gdđt-trong-mvp--phase-1)
- [7. Admin CMS & Trải nghiệm Phụ huynh](#7-admin-cms--trải-nghiệm-phụ-huynh)
  - [7.1 Phân hệ Admin CMS [Phase 2]](#71-phân-hệ-admin-cms-đơn-vị-duy-nhất-nạp-đề--quản-trị-crud-toàn-bộ-game--phase-2)
  - [7.2 Trải Nghiệm Thống Nhất Bé & Cha Mẹ (Client Game Canvas 2D)](#72-trải-nghiệm-thống-nhất-bé--cha-mẹ-hồ-sơ-nhân-vật--sổ-nhật-ký-thám-hiểm--100-trong-client-game-canvas-2d)
- [8. Kiến trúc Kỹ thuật & Hạ tầng Miễn phí](#8-kiến-trúc-kỹ-thuật--hạ-tầng-miễn-phí)
  - [8.1 Ngăn xếp Công nghệ Chi tiết](#81-ngăn-xếp-công-nghệ-chi-tiết)
  - [8.2 Sơ đồ Kiến trúc Hệ thống](#82-sơ-đồ-kiến-trúc-hệ-thống)
- [9. Mô hình Dữ liệu & Content Schemas](#9-mô-hình-dữ-liệu--content-schemas)
  - [9.1 Các Thực thể Cốt lõi](#91-các-thực-thể-cốt-lõi)
  - [9.2 Schema Dữ liệu Tiến độ](#92-schema-dữ-liệu-tiến-độ)
- [10. Analytics — Sự kiện Game & Học tập](#10-analytics--sự-kiện-game--học-tập)
- [11. Phạm vi MVP & Tiêu chí Nghiệm thu](#11-phạm-vi-mvp--tiêu-chí-nghiệm-thu)
  - [11.1 Phạm vi Vertical Slice Đầu tiên](#111-phạm-vi-vertical-slice-đầu-tiên)
  - [11.2 12 Tiêu chí Nghiệm thu Bắt buộc](#112-12-tiêu-chí-nghiệm-thu-bắt-buộc)
- [12. Lộ trình Triển khai (Roadmap)](#12-lộ-trình-triển-khai-roadmap)
- [13. Ma trận Rủi ro & Quyết định Bảo lưu](#13-ma-trận-rủi-ro--quyết-định-bảo-lưu)
- [14. Phụ lục Kỹ thuật & Tài liệu Kỹ năng Nội bộ](#14-phụ-lục-kỹ-thuật--tài-liệu-kỹ-năng-nội-bộ)
- [PHỤ LỤC BỔ SUNG v2.4](#phụ-lục-bổ-sung-v24)
- [Kế hoạch Thực hiện (Sau khi được Duyệt)](#kế-hoạch-thực-hiện-sau-khi-được-duyệt)
- [Bảng Đối chiếu Nguồn → MASTER_PLAN.md](#bảng-đối-chiếu-nguồn--master_planmd)
- [Cần Tôi Quyết định / Xác minh](#cần-tôi-quyết-định--xác-minh)

---

## 0. Giao thức Antigravity & Tóm tắt Điều hành

### 0.0 Giao thức Antigravity & Nguyên Tắc Không Tự Động Thực Thi

> **[v2.4 — QUY TẮC CỐT LÕI: TUYỆT ĐỐI KHÔNG TỰ ĐỘNG THỰC THI]**
> Toàn bộ nội dung trong mục này là **tài liệu đặc tả kiến trúc tham chiếu (Design Specifications)**, KHÔNG PHẢI chỉ thị thực thi tự động.
> Antigravity **tuyệt đối KHÔNG tự động thực thi**, KHÔNG tự khởi tạo monorepo, KHÔNG tự cài đặt package và KHÔNG viết code khi tài liệu này được nạp vào workspace. Mọi bước triển khai chỉ được phép bắt đầu khi Founder đưa ra chỉ thị thực thi rõ ràng bằng prompt riêng biệt sau khi đã chốt toàn bộ tài liệu đặc tả.

**Nội dung đặc tả kiến trúc các giai đoạn tiếp theo (Ghi nhận tham chiếu, chờ lệnh kích hoạt):**

**1. Thiết lập các tệp Kỹ năng nội bộ (Internal Agent Skills):**

- Đọc Phụ lục I để chuẩn bị file `.agents/skills/chibi-art-director/SKILL.md` với đầy đủ Style Bible, bảng màu ấm, tỷ lệ Chibi 1:2, và danh sách Negative Prompts chặn AI look.
- Đọc Phụ lục J để chuẩn bị file `.agents/skills/phaser-game-juice/SKILL.md` với toàn bộ quy chuẩn Touch Hitbox >= 64px–88px, tween nảy squash-and-stretch, hạt sáng sparkle, snap nam châm và voice timer tiếng Việt.

**2. Cấu trúc Monorepo hiện tại và dự kiến:**

- `apps/game` — Phaser 4.2.1 + Vite: Tựa game 2D thuần túy cho trẻ em & cha mẹ (bao gồm toàn bộ gameplay 10 màn tạo sẵn, chọn nhân vật và Sổ Nhật Ký Thám Hiểm ở Phase 1)
- `apps/web` — Next.js: Đảm nhận 2 vai trò: (1) Backend API & Authentication (Next.js Route Handlers + Better Auth + Neon Postgres) phục vụ cho Game Client `apps/game` ngay từ Phase 1; (2) Admin CMS Frontend Web UI (nạp đề DOCX/PDF, OCR, review Canvas, quản trị kho game) được kích hoạt trong Phase 2.
- Hiện có `packages/shared-types`; `curriculum-engine`/`question-engine` là ý tưởng cũ, chưa tồn tại trong source. Phase 2 chỉ tạo package mới khi có consumer/validator chia sẻ cần nó.

**3. Tuân thủ ranh giới công nghệ:**

- **Game Client cho trẻ em & cha mẹ** (`apps/game`): 100% Canvas 2D (Phaser 4.2.1), tuân thủ `chibi-art-director` và `phaser-game-juice`. Trải nghiệm của bé và cha mẹ (Sổ Nhật Ký) nằm trọn trong game client, không tách riêng dashboard web. Bé và phụ huynh không có quyền sửa nội dung game; sau khi AI nhận xét, bé chỉ làm lại câu sai.
- **Backend & Admin CMS** (`apps/web`):
  - **Từ Phase 1 (MVP):** Cung cấp Backend API và Auth qua Next.js Route Handlers (`/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`) tích hợp Better Auth với Google OAuth và cơ sở dữ liệu Neon Postgres.
  - **Phase 2:** Mở rộng giao diện Web Admin CMS (Next.js + Tailwind) dành riêng cho quản trị viên nạp đề thi, duyệt OCR và quản lý kho game; nhúng Canvas Phaser để review game.

---

### 0.1 Tóm tắt Điều hành

**[v2.4]**

Math for Kids là một tựa game phiêu lưu 2D đích thực dành cho học sinh chuẩn bị vào lớp 1 và đang học lớp 1 tại Việt Nam (**5–7 tuổi**). Nền tảng gồm 4 tầng kết nối chặt chẽ theo lộ trình phân kỳ:

1. Game engine 2D tương tác trực quan hướng đến trẻ em (Phaser 4.2.1 pinned).
2. Hệ thống chương trình giảng dạy lấy bộ SGK **"Kết nối tri thức với cuộc sống"** (bộ SGK thống nhất toàn quốc từ năm học 2026–2027 theo **Quyết định 3588/QĐ-BGDĐT**) làm nguồn SGK duy nhất của sản phẩm hiện tại. Chỉ xác nhận mức độ bao phủ Yêu cầu cần đạt GDPT 2018 sau khi curriculum map theo đúng ấn bản áp dụng được hoàn tất và review.
3. **Phân kỳ nội dung học tập:**
   - **Phase 1 (MVP):** Sử dụng **100% nội dung tạo sẵn (Pre-built curated games)** gồm 10 màn chơi cốt lõi của Rừng Số Học, gán sẵn nhãn 3 Mức độ nhận thức (Mức 1, 2, 3), chưa có tính năng tải tài liệu.
   - **Phase 2:** Pipeline nội dung AI hỗ trợ Admin nạp tài liệu đề thi, phiếu bài tập thực tế từ trường học dạng PDF/DOCX/ảnh.
4. Hệ thống lưu trữ đám mây và theo dõi tiến độ học tập thực tế (số câu đúng/sai theo kỹ năng, báo cáo 3 mức độ nhận thức dịu êm và nút làm lại câu sai ngay trong MVP).

**Trải nghiệm kim chỉ nam (North-star):**

- Trẻ em thốt lên: _"Con muốn chơi game này tiếp!"_
- Cha mẹ thốt lên: _"Trò chơi này giúp tôi hiểu rõ con đang học đến đâu và cần rèn luyện thêm kỹ năng nào mà không gây áp lực!"_

---

### 0.2 Mục tiêu Sản phẩm

**[v2.4]**

1. Tạo ra một tựa game 2D Chibi thực thụ, trau chuốt, ấm áp với nhân vật biểu cảm, hoạt ảnh nảy nở, âm thanh vui tươi, phần thưởng hấp dẫn và thế giới khám phá kỳ thú.
2. Dạy toán lớp 1 thông qua tương tác vật lý trực quan, không dùng bảng câu hỏi trắc nghiệm tĩnh.
3. Ghi nhận mọi tương tác học tập có ý nghĩa để đo lường tiến độ theo chuẩn 3 Mức độ nhận thức Bộ GD&ĐT (chuyển hóa dịu êm) và kỹ năng cần luyện lại.
4. **[Phase 1 — MVP]:** Cung cấp trải nghiệm chơi hoàn chỉnh với **10 màn chơi tạo sẵn (Pre-built)** bám sát chương trình, không yêu cầu người dùng hay admin phải tải tài liệu.
5. **[Phase 2]:** Cung cấp pipeline cho **quản trị viên (Admin) là bên duy nhất** nạp tài liệu phiếu bài tập, đề thi PDF/DOCX từ trường học để tự động tạo ra màn chơi kiểm tra thử thách. Phụ huynh và bé không tải nội dung lên và không quản lý nội dung game.
6. Kiến trúc đủ tổng quát để mở rộng từ **Lớp 2 đến Lớp 5** mà không cần viết lại core engine.

---

### 0.3 Explicit Non-Goals

**[v2.4]** — Không thực hiện ở bản đầu (Phase 1 / MVP):

- ❌ Không làm đồ họa 3D.
- ❌ Không làm tính năng nhiều người chơi (Multiplayer).
- ❌ Không làm mạng xã hội công khai, chat công khai hay bảng xếp hạng toàn cầu gây so sánh áp lực giữa các bé.
- ❌ Không gọi API LLM trực tiếp (real-time) trong lúc trẻ đang chơi màn game.
- ❌ **Không làm tính năng tải tài liệu (PDF/DOCX/ảnh), OCR hay Admin CMS quản trị/tạo game trong Phase 1 (MVP)** — toàn bộ phân hệ này được chuyển sang **Phase 2**.

---

### 0.4 Quyết định của Nhà sáng lập

**[v2.3]**

| Hạng mục                   | Quyết định                                                                                                                                                                        |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tên sản phẩm**           | Math for Kids                                                                                                                                                                     |
| **Linh vật**               | Nene _(tên chính thức — đã chốt 29/09/2026)_                                                                                                                                      |
| **Nhân vật người chơi**    | Catalog 12 nhân vật; Phase 1 chỉ 3 nhân vật MVP chọn được và 9 khóa, bé đặt biệt danh                                                                                             |
| **Mô hình học tập**        | Parent-led: bé chơi, cha mẹ cấu hình và theo dõi, admin vận hành. Không có vai trò giáo viên trường học trong bản MVP                                                             |
| **Điểm khởi đầu**          | Bắt đầu từ đầu Lớp 1, hỗ trợ cơ chế vượt cấp có kiểm soát (Fast-track) cho từng trẻ                                                                                               |
| **Mỹ thuật**               | 2D thuần túy, Art-first, Style Bible chuẩn Chibi, bộ ảnh tham chiếu vàng (Golden References). Antigravity hỗ trợ tạo asset rời, con người kiểm duyệt, ghép scene bằng code Phaser |
| **Âm thanh**               | Founder 02/10: default browser/Web Speech tùy thiết bị để ưu tiên phản hồi ngay; natural tiếng Việt + phản hồi tức thì còn AUDIO-001 OPEN; không cam kết 0ms/chất lượng đồng nhất |
| **Hạ tầng**                | Vercel Hobby cho App/API; Neon Postgres cho DB; Cloudflare R2 cho lưu trữ ảnh/audio/PDF (không tốn phí egress)                                                                    |
| **Xác thực**               | Google OAuth từ ngày đầu; không làm đăng nhập Zalo ở MVP                                                                                                                          |
| **Bản quyền & Thương mại** | Mã nguồn giấy phép MIT; hoàn toàn miễn phí, không quảng cáo, không nạp tiền trong game                                                                                            |
| **Nhịp độ phát triển**     | Khoảng 4 giờ/ngày chỉ đạo Antigravity, review code và kiểm thử thực tế cùng con nhỏ                                                                                               |

---

## 1. Tầm nhìn Sản phẩm & Tâm lý Trẻ Lớp 1

### 1.1 Định vị Sản phẩm

**[v2.3]**

Nền tảng phiêu lưu học toán thích ứng dành cho học sinh tiểu học. Sản phẩm **không phải** "một ứng dụng đố vui toán gắn thêm hình hoạt hình"; mà là một trò chơi thực thụ với tiến trình được mở khóa nhờ sự tiến bộ trong toán học.

> **Nguyên lý thiết kế trung tâm:** Trẻ hiểu việc cần làm thông qua bối cảnh thế giới, cử động nhân vật và các gợi ý trực quan (Visual Affordances) thay vì các bảng hướng dẫn toàn chữ.

> **Quyết định cốt lõi sản phẩm (trích nguyên văn trang bìa DOCX):** _"Sản phẩm phải mang lại trải nghiệm như một trò chơi thiếu nhi cao cấp đích thực. Tuyệt đối không được giống một bảng trắc nghiệm dashboard AI khoác áo màu sắc game. Định hướng hình ảnh là đồ họa 2D Chibi Manga / Storybook vẽ tay tràn màn hình, hoạt ảnh biểu cảm phong phú và cơ chế học toán gắn liền tự nhiên vào thế giới. Không dùng 3D cho phiên bản đầu tiên."_

---

### 1.2 Tâm lý Trẻ 5–7 tuổi

**[v2.3]**

| Đặc điểm                                              | Yêu cầu thiết kế cụ thể                                                                                                                                                                    |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Kỹ năng đọc chữ còn sơ khai**                       | Mọi chỉ dẫn trong game phải là **Zero-Text UI**, truyền đạt bằng hình ảnh trực quan và giọng nói tiếng Việt tự động đọc to sau **3 giây** bé phân vân                                      |
| **Vận động tinh (Fine Motor Skills) chưa hoàn thiện** | Vùng chạm (Touch Hitbox) phải đạt tối thiểu **64px × 88px**, khoảng cách giữa các vật thể tương tác phải rộng rãi                                                                          |
| **Khoảng chú ý ngắn (Attention Span)**                | Mỗi màn chơi chỉ kéo dài **2–3 phút**; toàn bộ một phiên chơi khuyến nghị từ **8–15 phút**                                                                                                 |
| **Tâm lý sợ sai và dễ nản**                           | Tuyệt đối không dùng âm thanh "buzz" gay gắt hay dấu X đỏ trừng phạt. Khi làm sai: nene chỉ nghiêng đầu băn khoăn, phát âm thanh **bloop** nhẹ nhàng và đưa ra gợi ý bằng đồ vật trực quan |

---

### 1.3 Khung Chương trình GDPT 2018 & Bộ SGK Thống Nhất Toàn Quốc Năm Học 2026–2027

**[v2.4 — Làm Rõ Quan Hệ Pháp Lý: Khung GDPT 2018 vs Bộ SGK Thống Nhất 2026–2027]**

> **1. Tại sao năm 2026 vẫn áp dụng "Chương trình GDPT 2018"?**
>
> - Trong hệ thống giáo dục Việt Nam, **"Chương trình Giáo dục phổ thông 2018"** (ban hành kèm theo **Thông tư số 32/2018/TT-BGDĐT**) là **Khung pháp lý quốc gia (National Curriculum Framework)** quy định chuẩn mục tiêu, phẩm chất, năng lực và Yêu cầu cần đạt (YCCĐ).
> - Chu trình thay sách và đổi mới chương trình đã hoàn tất cho toàn bộ 12 khối lớp từ năm học 2024–2025. Bước sang năm học **2026–2027**, khung chương trình quốc gia hiện hành **vẫn duy trì ổn định và chính thức là Chương trình GDPT 2018** (không có văn bản nào gọi là "Chương trình 2026"). Mọi tài liệu, sách giáo khoa và bài kiểm tra trên toàn quốc đều phải bám sát Yêu cầu cần đạt của khung này.
>
> **2. Quyết định Thống nhất Bộ SGK Toàn quốc từ Năm học 2026–2027:**
>
> - Trước năm 2026, các địa phương và nhà trường được tự chọn giữa nhiều bộ SGK (Kết nối tri thức, Cánh diều, Chân trời sáng tạo...).
> - **Căn cứ pháp lý mới nhất:** Theo **Quyết định số 3588/QĐ-BGDĐT** (do Bộ trưởng Bộ GD&ĐT ký ngày 26/12/2025, có hiệu lực từ ngày 01/01/2026), từ năm học **2026–2027**, bộ sách giáo khoa **"Kết nối tri thức với cuộc sống"** (Nhà xuất bản Giáo dục Việt Nam) được sử dụng **thống nhất trên toàn quốc**.
> - **Quyết định của sản phẩm Math for Kids:** Chọn **"Kết nối tri thức với cuộc sống" làm nguồn SGK duy nhất** để xây dựng nội dung bài học. Đây là quyết định chọn nguồn; mức độ đáp ứng Yêu cầu cần đạt GDPT 2018 chỉ được tuyên bố sau khi curriculum map theo đúng ấn bản áp dụng được hoàn tất và review.
>
> **3. Các mạch nội dung dùng làm danh sách kiểm tra sơ bộ, không thay cho mapping:**
>
> - **Mạch 1: Số và Phép tính (cần đối chiếu):** Các phạm vi số và phép tính trong bản kế hoạch trước là giả thuyết nội dung, chưa được xác nhận theo ấn bản áp dụng. Chỉ đưa vào level sau khi đối chiếu yêu cầu cần đạt và lesson/page thực tế.
> - **Mạch 2: Hình học và Đo lường (cần đối chiếu):** Các mục tiêu hình phẳng/khối, độ dài/đơn vị, giờ/lịch là checklist cần kiểm tra, không phải khẳng định tất cả đều có trong SGK áp dụng hay cùng thuộc topic đã nêu.
> - Các lựa chọn UX tactile, trực quan, zero-text là định hướng sản phẩm; không phải nội dung hay căn cứ curriculum.

> **Cảnh báo tính chính xác:** Hai bảng chủ đề/học kỳ bên dưới được giữ lại từ bản kế hoạch trước để truy vết, nhưng **chưa được đối chiếu với ấn bản Toán 1 áp dụng năm 2026–2027**. Không dùng tên, số thứ tự topic, học kỳ, phạm vi số hoặc nội dung trong các bảng này làm curriculum source hay dữ liệu build. Phase 3.1 phải thay bằng bảng trích dẫn từ sách thật, có edition/volume/topic/lesson/page; hiện topic count và các mapping cũ đều chưa xác minh.

#### BẢN NHÁP CHỦ ĐỀ HỌC KỲ 1 — CHƯA XÁC MINH, KHÔNG DÙNG LÀM NGUỒN

| #   | Chủ đề SGK                     | Nội dung & Yêu cầu cần đạt                                                | Mạch kiến thức |
| --- | ------------------------------ | ------------------------------------------------------------------------- | :------------: |
| 1   | Các số từ 0 đến 10             | Nhận biết, đếm, so sánh nhiều hơn – ít hơn – bằng nhau, dấu `>`, `<`, `=` | Số & Phép tính |
| 2   | Làm quen với một số hình phẳng | Hình vuông, hình tròn, hình tam giác, hình chữ nhật                       |    Hình học    |
| 3   | Phép cộng trong phạm vi 10     | Khái niệm thêm vào (gộp), bảng cộng, thực hành cộng trong phạm vi 10      | Số & Phép tính |
| 4   | Phép trừ trong phạm vi 10      | Khái niệm bớt đi (tách), bảng trừ, thực hành trừ trong phạm vi 10         | Số & Phép tính |
| 5   | Một số hình khối               | Khối lập phương, khối hộp chữ nhật (quan sát trực quan thực tế)           |    Hình học    |
| 6   | Ôn tập học kỳ 1                | Tổng kết và ôn luyện liên thông các chủ đề 1 đến 5                        |    Tổng hợp    |

#### BẢN NHÁP CHỦ ĐỀ HỌC KỲ 2 — CHƯA XÁC MINH, KHÔNG DÙNG LÀM NGUỒN

| #   | Chủ đề SGK                            | Nội dung & Yêu cầu cần đạt                                                    |    Mạch kiến thức    |
| --- | ------------------------------------- | ----------------------------------------------------------------------------- | :------------------: |
| 7   | Các số đến 20                         | Đọc, viết, so sánh các số có hai chữ số từ 10 đến 20; cấu tạo số              |    Số & Phép tính    |
| 8   | Phép cộng, phép trừ trong phạm vi 20  | Cộng, trừ không nhớ trong phạm vi 20; tính nhẩm                               |    Số & Phép tính    |
| 9   | Đo độ dài                             | Đo bằng gang tay, bước chân; giới thiệu đơn vị xăng-ti-mét (cm); thực hành đo |       Đo lường       |
| 10  | Các số đến 100                        | Số tròn chục, các số từ 21 đến 99; đọc, viết và so sánh số có hai chữ số      |    Số & Phép tính    |
| 11  | Phép cộng, phép trừ trong phạm vi 100 | Cộng trừ không nhớ trong phạm vi 100; kỹ năng đặt tính rồi tính               |    Số & Phép tính    |
| 12  | Thời gian và giờ giấc                 | Xem đồng hồ đúng giờ, nhận biết các ngày trong tuần                           | Đo lường / Thời gian |
| 13  | Ôn tập cuối năm học                   | Tổng kết toàn diện kiến thức Toán lớp 1 cả năm                                |       Tổng hợp       |

---

## 2. Thiết kế Mỹ thuật & UI/UX

### 2.1 Yêu cầu Cốt lõi: 2D Thuần túy

**[v2.3]** Tránh 3D để tập trung toàn lực vào mỹ thuật 2D hoạt hình đỉnh cao, hình vẽ minh họa ấm áp, nhân vật Chibi biểu cảm cao, tạo chiều sâu qua hiệu ứng cuộn đa tầng (Parallax scrolling).

---

### 2.2 Phong cách Nghệ thuật

**[v2.3]**

- Nhân vật phong cách **Chibi Manga / Storybook** với khuôn mặt to biểu cảm, dáng hình dễ nhận diện (readable silhouettes).
- Môi trường thần tiên ấm áp với các lớp nền tách biệt, chi tiết cỏ cây hoa lá sinh động.
- Hình khối mềm mại, tạo cảm giác xúc giác muốn chạm vào (tactile & touchable).

**Bảng màu Art Bible:**

| Màu                               | Mã Hex    |
| --------------------------------- | --------- |
| Kem ấm (Base warm cream)          | `#FFF8EE` |
| Cam pastel (Pastel Orange)        | `#FF9F1C` |
| Xanh bạc hà (Mint Teal)           | `#2EC4B6` |
| Đỏ dâu (Strawberry Red)           | `#E71D36` |
| Xanh da trời nhạt (Soft Sky Blue) | `#A2D2FF` |
| Vàng bơ (Butter Yellow)           | `#FFE49E` |

**Viền:** Nét vẽ màu sô-cô-la ấm **`#5C3D2E`** dày **3–4px**, tuyệt đối không dùng viền đen cứng.

**Quy chuẩn Font chữ số Tiểu học Việt Nam:**

- Số **1** có nét xiên rõ ràng
- Số **4** hở trên
- Số **7** không gạch ngang bụng kiểu Âu

> **[BỔ SUNG v2.4 — Mục N.1]** Quy tắc số 1/4/7 cần kiểm tra theo mẫu tài liệu tham chiếu đã được phép dùng. Không khẳng định một kiểu viết duy nhất nếu chưa có chuẩn nguồn xác nhận. → **[Cần xác minh]**

---

### 2.3 Bảng Quy tắc "Not an AI UI"

**[v2.3]**

| Tránh                                                                                               | Thay bằng                                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Thẻ bài trắc nghiệm hình chữ nhật thô cứng                                                          | Cảnh game tràn màn hình với các điểm tương tác tự nhiên                                                                                                                                 |
| Nút bấm hình viên thuốc (pill buttons) khắp nơi                                                     | Vật thể sống động trong thế giới: biển gỗ chỉ đường, phiến đá, quả táo, cành cây                                                                                                        |
| **Lấy icon từ HTML/SVG web, font icon (Lucide, FontAwesome, Material Icons, Unicode thô `★`, `✖`)** | **100% Custom Game Art Sprites:** Toàn bộ icon (sao, quả sồi, chiếc lá, cành cây, trái tim, mũi tên, nút bấm) đều được vẽ tay theo Style Chibi Storybook viền nâu sô-cô-la ấm `#5C3D2E` |
| **Font chữ hệ thống web mặc định (Arial, Times New Roman, Roboto, system-ui)**                      | **Custom Display Game Fonts (Baloo 2, Nunito bo tròn nét mập):** Được render với stroke viền nâu `#5C3D2E` 3–4px và gradient màu tươi sáng như tựa game hoạt hình cao cấp               |
| **Giao diện web app gán mác game (Fake Web App)**                                                   | **Trải nghiệm GAME THỰC THỤ 100% trên Phaser Canvas 2D:** Hoạt ảnh 60fps, tactile physics, chuyển động squash & stretch, âm thanh vui tươi                                              |
| Hiệu ứng kính bóng (glassmorphism) và màu tím neon phát sáng                                        | Bảng màu minh họa trẻ thơ ấm áp                                                                                                                                                         |
| Giao diện dashboard cho trẻ nhỏ                                                                     | Bản đồ phiêu lưu thám hiểm, ngôi nhà nhân vật, hoạt cảnh chuyển cảnh vui tươi                                                                                                           |
| Hình ảnh nhân vật PNG tĩnh                                                                          | Hoạt cảnh đầy đủ: Thở (Idle), Đi lại (Move), Suy nghĩ (Think), Vui mừng nhảy cẫng (Celebrate), Gãi đầu băn khoăn (Gentle Puzzled)                                                       |
| Chữ hướng dẫn dài dòng                                                                              | Gợi ý bằng hành động trực quan và lồng tiếng tự động                                                                                                                                    |
| Chữ tiếng Anh hoặc song ngữ Anh-Việt lẫn lộn (_Number Forest, Level, Next, Replay, Victory..._)     | **100% Tiếng Việt thuần túy cho học sinh Việt Nam:** _Rừng Số Học, Làng Phép Cộng, TIẾP TỤC, CHƠI LẠI, HOAN HÔ CON!_ Hoặc biểu tượng Zero-Text hoàn toàn                                |

---

### 2.4 Quy tắc Game Feel & Juice

**[v2.3]**

| Sự kiện                   | Phản hồi                                                                                                                   |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Hiệu ứng chạm (Touch)** | Squash & Stretch co dãn đàn hồi với tween `Back.easeOut`                                                                   |
| **Hiệu ứng thả đúng**     | Nam châm tự hút (magnetic snap), hạt sáng sao lấp lánh (sparkle particles), âm thanh chime vui tươi, nhân vật nhảy ăn mừng |
| **Hiệu ứng chưa đúng**    | Rung lắc nhẹ (jiggle 8px), âm thanh bloop êm ái, nhân vật nghiêng đầu băn khoăn và đưa gợi ý                               |

---

### 2.5 Tiêu Chuẩn Icon & Typography: Client Game Thực Thụ vs Admin Web App

> **[BỔ SUNG v2.4 — Ngày 29/09/2026: Quyết định Cốt lõi của Founder]**
> Dự án phân định rạch ròi giữa 2 không gian trải nghiệm:

1. **Phân hệ Client của Trẻ & Gia đình (`apps/game`): LÀ MỘT TỰA GAME ĐÍCH THỰC (Pure Game Client):**
   - **Tuyệt đối KHÔNG PHẢI là một "Web App giả game":** Toàn bộ giao diện từ Cổng vào (Landing), Đăng nhập Google cổ tích, Chọn nhân vật, Bản đồ thế giới, Màn chơi mini-game đến Sổ nhật ký thám hiểm đều được render trên khung Canvas 2D sống động của Phaser 4.2.1.
   - **100% Custom Art Assets (CẤM Icon HTML/SVG):** Nghiêm cấm hoàn toàn việc lấy icon từ HTML, Unicode thô (`★`, `✖`), hoặc các bộ icon web thông thường (Lucide, FontAwesome, Material Design) gắn vào client game. Mọi icon (Sao vàng, Quả sồi, Chiếc lá Mức 1, Cành cây Mức 2, Ngôi sao Mức 3, Trái tim, Mũi tên chỉ đường, Nút cài đặt...) đều **PHẢI ĐƯỢC THIẾT KẾ RIÊNG** theo đúng Style Chibi Storybook (nét vẽ màu sô-cô-la ấm `#5C3D2E`, đổ bóng nổi khối, texture gỗ hoặc đá tự nhiên).
   - **Custom Display Game Typography:** Nghiêm cấm dùng font mặc định của trình duyệt/hệ điều hành. Toàn bộ chữ số và lời thoại trong game phải dùng font chữ game display bo tròn nét mập ấm áp (như _Baloo 2_, _Nunito_ hoặc Bitmap Fonts), được vẽ kèm stroke viền nâu sô-cô-la dày 3–4px và gradient màu tươi sáng, tạo cảm giác phim hoạt hình cao cấp.
   - **Mọi nút bấm & thành phần tương tác:** Đều là Game Sprites với hiệu ứng nảy squash & stretch khi chạm, âm thanh lách cách gỗ/bong bóng nổ vui tai.

2. **Phân hệ Backend & Quản trị viên (`apps/web`):**
   - **Từ Phase 1:** Đóng vai trò Backend API & Auth không đầu (Headless Route Handlers) xử lý xác thực Better Auth (Google OAuth) và kết nối cơ sở dữ liệu Neon Postgres cho Game Client.
   - **Phase 2 (Admin CMS Web App):** Được thiết kế dưới dạng Web Application chuẩn mực sử dụng Next.js, Tailwind CSS và các component thư viện UI web chuyên nghiệp phục vụ việc quản lý dữ liệu, kiểm tra OCR, tải file đề thi và duyệt câu hỏi nhanh chóng.
   - **Ngoại lệ:** Riêng khu vực **Game Review Canvas** bên trong CMS thì nhúng trực tiếp Canvas Phaser 4.2.1 để Admin được chơi thử và kiểm tra chính xác 100% đồ họa và game feel y như góc nhìn của bé.

---

## 3. Gameplay & Màn hình Chọn Nhân vật

### 3.0A Trang Chủ Giới Thiệu (Game-style Home Landing Page)

> **[BỔ SUNG v2.4 — Ngày 29/09/2026: Theo chỉ đạo của Founder]**
> Khi người dùng truy cập web, điểm chạm đầu tiên không phải là một trang web marketing chữ nhiều khô khan, mà là **Cánh Cổng Bước Vào Thế Giới Game Cổ Tích** đồng nhất 100% phong cách mỹ thuật 2D Storybook:
>
> - **Hình ảnh Hero:** Khung cảnh thung lũng thần tiên ngập tràn ánh nắng ấm áp. Sóc Nene và các bạn Chibi (Bé Bo Siêu Nhân, Bé Miu, Bé Khủng Long) đứng đón chào với nụ cười rạng rỡ và hoạt ảnh thở/vẫy tay nhẹ nhàng.
> - **Tiêu đề trò chơi:** Bảng gỗ dây leo uốn lượn mang tên game: **"MATH FOR KIDS — VƯƠNG QUỐC TOÁN HỌC LỚP 1"**.
> - **Thông điệp cốt lõi:** _"Hành trình phiêu lưu học toán không áp lực dành riêng cho học sinh lớp 1 Việt Nam. Bám sát SGK Kết Nối Tri Thức, 100% tương tác vật lý trực quan, hoàn toàn miễn phí & không quảng cáo."_
> - **Nút hành động to bản (CTA):**
>   - Nút quả sồi / phiến gỗ phát sáng: **"BẮT ĐẦU CHƠI NGAY"** (Dẫn tới màn Đăng nhập / Chọn nhân vật).
>   - Nút cành cây dịu êm: **"KHÁM PHÁ CÙNG CHA MẸ"** (Cuộn xuống xem tóm tắt các tính năng: 6 thế giới, nạp đề thi trường học, AI đồng hành).

**Founder bổ sung 04/10/2026:** Landing có huy hiệu **Tác giả** đặt cạnh huy hiệu Gia Đình. Mở modal diegetic giới thiệu cảm hứng từ việc con vào lớp Một, email `trudyan141@gmail.com`, và nhân vật Chibi được hư cấu hóa từ ảnh Founder gửi. Actor có các state độc lập idle/blink/wave/look-left/look-right; không đưa ảnh thật vào runtime.

---

### 3.0C Loading đầu game (`00C`)

Mở ứng dụng → bootstrap asset pack nhỏ → `00C/initial-loading` → `00A` khi tài nguyên/config bắt buộc của landing ready; landing giữ auth/profile routing. Mockup [`00C_loading.png`](ui-mockups/00C_loading.png) chỉ style/layout. Nền có thể generate mới/share cùng context; bảng/track/fill/Nene/FX tách riêng và dùng canonical families. Progress thực, không bake `0%`, không ready giả hoặc delay khi cache đã đủ. Nene-only khi profile/asset chưa ready; nếu hiện bé phải đúng `chosenAvatarId`, không hardcode mẫu trong ảnh. Required failure/retry theo `20C`, offline chỉ tiếp tục với required cache theo `20B`; reduced-motion tĩnh, không buộc audio. Không nạp tất cả avatar/vùng/level để hiện loading. Phase 3 kế thừa loader và tải region pack theo nhu cầu. Nghiệm thu cold/cache/ready/error/retry/offline/profile/responsive theo [shared workflow §5](phases/shared-asset-screen-workflow.md#5-00c--loading-đầu-game-dùng-tiếp-ở-phase-3).

### 3.0B Xác Thực Tài Khoản (Google OAuth 1-Chạm Thân Thiện)

> **[BỔ SUNG v2.4 — Ngày 29/09/2026: Theo chỉ đạo của Founder]**
> Để lưu trữ tiến độ an toàn trên đám mây và kết nối phụ huynh với quá trình chơi của bé:
>
> - **Giao diện Đăng nhập / Đăng ký:** Thiết kế dạng **Khung Gỗ Thần Tiên** nổi bật trên nền giấy da cổ tích. Nene cầm chiếc chìa khóa vàng mỉm cười thân thiện.
> - **Cơ chế 1-Chạm:** Nút đăng nhập Google OAuth to bản, rõ ràng: _"Đăng Nhập Bằng Google Để Lưu Tiến Độ Của Con"_.
> - **Cam kết gia đình:** Ghi rõ thông điệp bảo vệ trẻ em: _"Hoàn toàn miễn phí trọn đời • Không thu thập dữ liệu nhạy cảm • Dành riêng cho cha mẹ và bé"_.
> - **Điều hướng thông minh:**
>   - Nếu tài khoản Google lần đầu đăng nhập $\rightarrow$ Chuyển tiếp ngay tới **Mục 3.0: Màn hình Tạo & Chọn Nhân Vật**.
>   - Nếu tài khoản đã có sẵn hồ sơ bé $\rightarrow$ Vào thẳng **Bản Đồ Thế Giới (Vương Quốc Lớp 1)**.

---

### 3.0 Màn hình Tạo & Chọn Nhân vật

**[v2.3]** Game mở đầu bằng màn hình chọn nhân vật tràn ngập sắc màu: **"Chào Bạn Nhỏ! Con Là Ai?"**

> **[BỔ SUNG v2.4 — Cập nhật ngày 29/09/2026: Đã chốt theo yêu cầu của Founder]**
>
> - **Chọn Nhân vật:** Bé tự do vuốt chọn 1 trong **12 hình mẫu Chibi 2D thiết kế sẵn** (Bé Bo Siêu Nhân, Bé Miu Tai Mèo, Bé Khủng Long Dino, v.v.).
> - **Nhập Tên / Biệt danh (Duy nhất 1 ô Input chung):**
>   - Giao diện có **duy nhất 1 ô nhập văn bản lớn**: _"Tên hoặc Biệt danh của con"_ (ví dụ bé hoặc cha mẹ có thể gõ _Bé Bo_, _Bảo An_, _Sóc Nâu_, _Bắp_, _Tom_...).
>   - Thiết kế dạng phiến gỗ bo tròn, font chữ tiểu học to rõ, hỗ trợ bàn phím cảm ứng to bản hoặc phụ huynh gõ trực tiếp.
> - **Khay Thẻ Gợi ý Nhanh (Quick Tags):** Các nút bấm hình gỗ/chiếc lá bo tròn bên dưới (Bo, Bin, Bông, Nhím, Sóc, Tí, Miu, Gấu...) để bé chạm nhanh điền vào ô nếu chưa thạo gõ phím.
> - **QUY TẮC BẤT BIẾN VỀ TÍNH ĐỒNG NHẤT NHÂN VẬT (Character Continuity Guarantee):**
>   Nhân vật mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong `ChildProfile`) **BẮT BUỘC PHẢI LÀ NHÂN VẬT ĐỒNG HÀNH VÀ HIỂN THỊ XUYÊN SUỐT TRONG TẤT CẢ CÁC MÀN CHƠI**:
>   1. **Bản đồ thế giới (Màn 02):** Nhân vật của bé cõng Nene bước trên các phiến đá sỏi dẫn tới các ải.
>   2. **10 màn chơi mini-game cốt lõi (Màn 03 đến 03E):** Nhân vật của bé trực tiếp đứng trong khung cảnh gameplay tương tác (nhảy trên trục số phiến đá, chạm gộp giỏ quả, đứng quan sát cán cân bập bênh cùng Nene).
>   3. **Màn khen thưởng (Màn 04 HOAN HÔ CON!):** Nhân vật của bé cùng Nene nhảy cẫng ăn mừng, pháo hoa sao rực rỡ.
>   4. **Màn tổng kết & Làm lại câu sai (Màn 04B):** Nhân vật của bé cùng Nene cổ vũ bé vượt qua thử thách.
>   5. **Nhiệm vụ bổ trợ Nene (Màn 05):** Nhân vật của bé trực tiếp tham gia nhiệm vụ giải cứu/thu hoạch.
>   6. **Tủ đồ nhân vật (Màn 06):** Nhân vật của bé là người mẫu mặc thử và trang bị phụ kiện (mũ, áo choàng, ba lô).
>   7. **Sổ nhật ký thám hiểm (Màn 07):** Trang chân dung hồ sơ thể hiện đúng chân dung Chibi của bé.
>      _Tuyệt đối KHÔNG hardcode một nhân vật mẫu (như Bé Bo) vào các màn chơi khi chạy thực tế; mọi màn chơi PHẢI nạp động asset sprite theo `chosenAvatarId` của người chơi._

---

### 3.1 Bộ sưu tập 12 Nhân vật Chibi

**[v2.3]**

| #   | Tên                         | Mô tả tóm tắt                                                    |
| --- | --------------------------- | ---------------------------------------------------------------- |
| 1   | **Bé Bo Siêu Nhân Tí Hon**  | Năng động, áo choàng đỏ, mũ bảo hộ sao vàng                      |
| 2   | **Bé Miu Tai Mèo**          | Tóc hai bím hạt dẻ, cài nơ tai mèo, váy yếm cam pastel           |
| 3   | **Bé Khủng Long Xanh Dino** | Bộ áo liền quần khủng long ngộ nghĩnh, đuôi lắc lư               |
| 4   | **Bé Thỏ Bông Mimi**        | Tai thỏ trắng mềm mại, váy hoa nhí hồng pastel, mắt to long lanh |
| 5   | **Bé Gấu Trúc Trúc Trúc**   | Mũ len gấu trúc, hai má hồng ửng, thích ôm tre bông              |
| 6   | **Bé Dưa Hấu Tít**          | Áo thun sọc xanh dưa hấu, nụ cười híp mí đáng yêu                |
| 7   | **Bé Cáo Đỏ Lém Lỉnh**      | Tai cáo lông xù màu cam nhạt, áo choàng vàng ấm, lanh lợi        |
| 8   | **Bé Phi Hành Gia Nhí**     | Bộ đồ du hành vũ trụ màu bạc viền xanh ngọc, mũ kính tròn xoe    |
| 9   | **Bé Phù Thủy Nhỏ Luna**    | Mũ chóp tím điểm sao vàng, tay cầm que đũa thần kẹo ngọt         |
| 10  | **Bé Cừu Bông Mây Mây**     | Áo len lông cừu trắng muốt, tính cách hiền hòa, dễ mến           |
| 11  | **Bé Hổ Vằn Dũng Cảm**      | Băng đô tai hổ sọc cam đen, luôn hăng hái tiến lên phía trước    |
| 12  | **Bé Rồng Con Tí Nị**       | Cặp sừng rồng nhỏ màu ngọc bích, cánh nhỏ xinh sau lưng          |

_(Đặc tả chi tiết từng nhân vật xem tại [Phụ lục K](#phụ-lục-k--đặc-tả-12-nhân-vật-chibi-khởi-đầu))_

---

### 3.2 Khay Nhập Tên & Biệt danh

**[v2.3 & BỔ SUNG v2.4]**

- **Duy nhất 1 ô nhập:** "Tên hoặc Biệt danh của con".
- **Thẻ gợi ý biệt danh (tùy chọn chạm 1 phát):** Bo, Bin, Bông, Nhím, Sóc, Tí, Miu, Gấu, Su, Bắp, Tom, Jerry, Cà Rốt, Đậu Đậu.
- **Giọng đọc chào mừng TTS:** _"Chào mừng [Tên/Biệt danh bé đã nhập]! Hãy cùng bạn Nene lên đường khám phá thế giới toán học nhé!"_
- **Tủ đồ của bé (Closet):** Bé tích lũy **Sao** và **Quả sồi / Tiền vàng** khi vượt qua các ải toán để mở khóa mũ, áo choàng, balo trang trí cho nhân vật.

---

### 3.3 Vòng lặp Phiên chơi

**[v2.3]** Mỗi phiên chơi kéo dài **8–15 phút** với chu trình **6 bước:**

| Bước | Tên                       | Mô tả                                                                                |
| ---- | ------------------------- | ------------------------------------------------------------------------------------ |
| 1    | **Vào màn (Enter)**       | Nhìn thấy thế giới quen thuộc và linh vật nene; tải vị trí checkpoint an toàn        |
| 2    | **Khám phá (Explore)**    | Di chuyển, chạm, kéo và phát hiện 3–5 thử thách học tập                              |
| 3    | **Thử thách (Challenge)** | Giải toán bằng tương tác vật lý trực quan trong thế giới                             |
| 4    | **Hồi phục (Recover)**    | Khi làm chưa đúng, nhận gợi ý trực quan hoặc mô hình thu nhỏ thay vì thông báo "Sai" |
| 5    | **Khen thưởng (Reward)**  | Nhận Sao, Tiền vàng, phụ kiện trang trí; cập nhật tiến độ                            |
| 6    | **Tiến bước (Advance)**   | Mở khóa cảnh mới, lưu trữ dữ liệu độ tinh thông                                      |

---

### 3.4 Cấu trúc Thế giới Game & Kiến Trúc 5 Khối Lớp

**Cập nhật Founder05/10 — căn cứ Admin và plan Sông:** Làng Phép Cộng hiện15 published placement theo API local database, boss av_019 ở order15 (revision av_019_cms_import_v3); baseline12 và các tổng110/111 trong handoff cũ không phải số lượng live. [Plan Sông](phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md) đã được Founder chốt15 placement (14 thường+boss10 câu), ba mini game mới+ba extension, concept/cast/popup; miền số tăng dần trong10→đến20 đã chốt. Progression bình thường vẫn giữ, cha mẹ Google đúng chủ được mở đảo đã hoàn thiện/released/publish ngay từ lúc tạo nhân vật dù bé chưa qua màn; không auto-enable, không ghi completed/reward. Các loại/mode phải có trong Admin để Founder manual check theoAGENTS§20. Map phải tạo/preview/publish immutable cấu hình trong Admin trước client; snapshot Admin hiện nhanh, fresh API thay dữ liệu tạm kể cả rỗng/hidden/deleted, apply sau fade an toàn. Gói map editor/revision mới chưa triển khai; không mở Sông từ source fallback. Tổng Phase3 chốt lại sau review từng đảo, không tự bù node.


**[Scope cập nhật theo Founder 04/10/2026; baseline 64 (10/12/12/10/10/10) giữ trong register lịch sử]**

Audit [3.A](phases/phase-03-grade1-expansion/catalog-source-audit-2026-10-04.md) ghi nhận ban đầu 17 preset, 14 layout, 13 mechanic và 17 seed Rừng; gameplay sau đó đã được mở rộng trong source. Đích catalog 35 hồ sơ/20 layout, thử đủ 33 công thức. Theo chỉ đạo Founder mới, không chờ QA toàn catalog: làm từng đảo trọn gói từ Làng Phép Cộng, gồm mapping riêng, map/path, storyboard animation mở đảo, asset và implementation, rồi mới chuyển đảo kế. Founder QA còn pending. Overview theo hàng độ khó: Rừng/Cộng/Trừ, rồi Hình/Đo/Thời gian; Rừng góc trên trái, IDs giữ nguyên. Thứ tự làm không tự quyết định luật unlock.

**Delivery3.B 04/10/2026 — chờ Founder QA:** Source hiện có49 lựa chọn Admin (17 cũ +18 H–M +13 tăng cường +B10),21 mechanic compiler và22 scene gameplay (20 core layouts +2 adapter03EPlus/03GPlus). Sáu H–M, config manual/create/edit, interactive draft preview vàboss manifest10 câu đã triển khai. Core catalog35 giữ nguyên; 18 placement Rừng gồm bus `nf_018`; scope map hiện là 111 nodes. [Report tiếng Việt và33 đường thử](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Chưa browser/cloud/manual QA, mở đảo hay chốt mapping111.

Toàn bộ thế giới Math for Kids được quy hoạch thành **5 Đại Lục Tương Ứng 5 Khối Lớp Tiểu Học** trên cùng một hải trình phiêu lưu đại dương:

1. **Đại Lục Lớp 1 (Vương Quốc Lớp 1 — Đang Khám Phá):**
   Gồm 6 vùng đất kết nối liền mạch qua con đường sỏi đá và cầu gỗ tự nhiên. Mỗi vùng đất được quy hoạch gồm các **Màn chơi cốt lõi (Core Progression Levels)** theo độ khó tăng dần của SGK, cộng thêm các **Ải thử thách động (Dynamic Bonus/Exam Quests)** khi Admin nạp thêm tài liệu trường học:

| Vùng đất Lớp 1 | Tên                                          | Nội dung học tập                                                                                                       | Chủ đề SGK                                               |                         Số màn cốt lõi                         |
| -------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | :------------------------------------------------------------: |
| 1              | **Rừng Số Học** (Number Forest)              | Đếm, nhận biết số, so sánh lớn bé (MVP Phase 1)                                                                        | Chủ đề/bài theo đúng ấn bản KNTT áp dụng — cần đối chiếu |                     **18 node gồm boss**                      |
| 2              | **Làng Phép Cộng** (Addition Village)        | Khái niệm thêm vào, phép cộng theo phạm vi được dạy                                                                    | Chủ đề/bài theo đúng ấn bản KNTT áp dụng — cần đối chiếu |                     **15 placement published — API local05/10; baseline12 lịch sử**                      |
| 3              | **Dòng Sông Phép Trừ** (Subtraction River)   | Khái niệm bớt đi, phép trừ theo phạm vi được dạy                                                                       | Chủ đề/bài theo đúng ấn bản KNTT áp dụng — cần đối chiếu |                     **15 node gồm boss — Founder chốt05/10; miền số chờ xác nhận**                      |
| 4              | **Thành Phố Hình Khối** (Shape City)         | Nhận biết hình phẳng, khối không gian đơn giản và định hướng                                                           | Chủ đề/bài theo đúng ấn bản KNTT áp dụng — cần đối chiếu |                     **19 node gồm boss**                      |
| 5              | **Đỉnh Núi Đo Lường** (Measurement Mountain) | So sánh dài ngắn, cao thấp, ước lượng và đo theo đơn vị được dạy                                                       | Chủ đề/bài theo đúng ấn bản KNTT áp dụng — cần đối chiếu |                     **18 node gồm boss**                      |
| 6              | **Lâu Đài Thời Gian** (Time Castle)          | Xem giờ đúng, thứ/ngày và lịch theo phạm vi được dạy                                                                   | Chủ đề/bài theo đúng ấn bản KNTT áp dụng — cần đối chiếu |                     **18 node gồm boss**                      |
| **Tổng cộng**  | **Toàn Bộ Vương Quốc Lớp 1**                 | **Nội dung luyện bổ trợ đã chọn; thử đủ 33 dạng bài, xác minh nguồn KNTT khi dẫn bài/trang** | **Học kỳ 1 & 2**                                         | **111 node curated; 18 placement Rừng +93 mới, không phải 111 layout** |

**Phân kỳ bản đồ và điều hướng vào vùng:** screen `02` có hai view riêng, xuất hiện tuần tự: (1) `world-overview` hiển thị sáu vùng Lớp 1, không có level nodes; (2) sau khi enter một vùng mới mở `region-level-path?regionId=...` riêng. Path là một viewport trên tuyến level cuộn được: runtime tạo một node cho mỗi level record và lặp các path segments theo chiều dài catalog, không khóa vào 10/12 node hay endpoint. MVP ban đầu có 10 seed; source trước 04/10 có 17 placement; nay có 18 placement Rừng sau khi thêm `nf_018`. Founder chốt Phase 3 111 node sau bổ sung bus ngày 04/10/2026, phân bổ dự kiến 18/19/19/19/18/18 — đây là scope nội dung hiện tại, không phải UI ceiling. Chỉ record `isBoss: true` hiển thị cờ nhỏ trên node chuẩn; renderer không suy boss từ vị trí, dù curriculum hiện tại xếp boss cuối. Rừng là vùng duy nhất có thể enter ở Phase 1; năm vùng còn lại grayscale/locked, bất hoạt. Giữ chung interaction/template architecture nhưng đổi art/environment/data theo `regionId`; không chồng path map lên overview và không tạo 111 page riêng.

**Phân biệt số lượng:** 111 là node/content placements theo scope đang áp dụng; tổng phân bổ đã chọn, còn mapping chi tiết được chốt theo từng đảo ngay trước khi dựng đảo đó, bắt đầu Làng Phép Cộng. Boss đã tính một node mỗi đảo, bên trong đúng 10 câu ở phiên bản boss mới. Forest legacy giữ run/lịch sử cũ. Không tạo 110 layout/scene riêng; trước code phải map từng level của đảo hiện tại sang mechanic template, mục tiêu toán, data/blueprint, độ khó và asset consumers. Tạo UI/màn hình mới khi bố cục hoặc cách tương tác khác biệt thật sự.

**Cổng kiểm tra coverage SGK:** bảng vùng từng gán measurement vào Topic 9, time vào Topic 12 và đồng thời tuyên bố có 13 chủ đề, nhưng các topic IDs/edition chưa được đối chiếu với bản KNTT áp dụng từ năm học 2026–2027. Không chốt hay lặp lại mapping đó như sự thật. Phase 3.1 phải đọc đúng ấn bản được chọn theo Quyết định 3588, ghi volume/topic/lesson/page cho từng outcome/level, xác nhận topic count và cập nhật sáu vùng, Admin curriculum tree, Full Screen Flow. Các mục tiêu số đến 100, cộng/trừ, đo độ dài, giờ/lịch, hình khối/định hướng phải được ánh xạ theo nguồn thật. Không nghiệm thu “đủ toàn bộ Toán Lớp 1” khi mapping còn mở.

> **Quy tắc màn chơi trong mỗi vùng đất:**
>
> - **Màn chơi cốt lõi (Core Levels):** Bé mở khóa tuần tự (mở level tiếp theo khi vượt level trước). Mỗi level dài **2–3 phút**, dùng mechanic/template có thể tái sử dụng với blueprint/câu hỏi khác nhau và bảo chứng code tính toán 100%. Số lượng theo bảng là level/content instances, không phải số màn UI phải vẽ riêng. Level cuối trong số lượng đã nêu của mỗi vùng là **Boss Review thân thiện**, tổng hợp kiến thức vùng đó; không cộng thêm boss thành level thứ 65–70.
> - **Phase 1 World Map:** ngay ở MVP hiển thị đủ sáu vùng Lớp 1. Chỉ Rừng Số Học (hiện có 10 level seed) active; năm vùng còn lại grayscale/locked, không vào chơi. Path renderer sinh node theo catalog, lặp path segments và cuộn theo tổng nội dung; không lấy 10 làm giới hạn UI. Boss flag theo metadata `isBoss`. Phase 3 kích hoạt các vùng này và thêm level path/content, không thay kiến trúc world map.
> - **Ải thử thách động từ đề thi (Dynamic Exam Levels):** Khi Admin nạp đề thi/phiếu bài tập của trường (DOCX/PDF), AI bóc tách ra $N$ câu hỏi tương ứng $N$ mini-games. Các game này được gắn vào nhánh **"Đấu Trường Thử Thách"** của vùng đất tương ứng, giúp kho màn chơi của vùng liên tục phong phú mà không phá vỡ cấu trúc cốt lõi.

2. **Kiến Trúc UI/UX Mở Rộng 4 Khối Lớp Tiếp Theo (Lớp 2 đến Lớp 5):**
   - Trên Bản Đồ Thế Giới (World Map), ngoài Vương Quốc Lớp 1, ở các phía chân trời xuất hiện 4 hòn đảo lớn: **Vương Quốc Lớp 2**, **Vương Quốc Lớp 3**, **Vương Quốc Lớp 4**, **Vương Quốc Lớp 5**.
   - Các vùng đất này được bao phủ bởi **Làn mây mờ thần tiên** và gắn biểu tượng **Ổ Khóa Vàng Cổ Tích** với dòng chữ mềm mại _"Sắp Mở Ra Khi Bé Hoàn Thành Lớp 1!"_.
   - **Mục tiêu UX:** Tạo tâm lý háo hức khám phá cho trẻ, đồng thời chuẩn bị sẵn 100% kiến trúc giao diện đa lớp mà không cần tái cấu trúc lại scene bản đồ khi phát triển Phase 4.

---

### 3.5 Các Cơ chế Mini-Game Cốt lõi

**Baseline audit3.A 04/10/2026:** source lúc audit có14 layout (03–03G,03N–03S); BossRun là điều phối riêng. Nâng cấp tương thích ngược đủ 17 preset và làm 18 hồ sơ thuộc 03H–03M; 03M xe buýt có layout riêng. Hợp đồng/range/generator/Admin và mapping đủ 33 công thức nằm trong [audit 3.A](phases/phase-03-grade1-expansion/catalog-source-audit-2026-10-04.md). Các ghi chú Phase 2 dưới đây giữ lịch sử và không thay phạm vi Phase 3 mới.

**Mở rộng thư viện Admin Phase 2 — Founder duyệt 02/10/2026:** [Plan 7 mini-game](phases/phase-02-admin-platform/seven-new-mini-games-plan.md) thêm lớn nhất/bé nhất, đếm hình ghép (tam giác/vuông/chữ nhật/ngũ giác), đếm loại đồ vật, đếm đồ vật theo hình dạng, nối lượng với số, nối tổng bằng hình. Mỗi mẫu có Admin Tạo/Sửa/form/preview thật. MG-01 đã code `select_extreme` / `03N` (engine dùng chung cực trị), reuse sprites, tie policy/optionId và replay seed chung server/client; `implemented-awaiting-Founder-QA`, chưa accepted. MG-02 min đã có lựa chọn/form/preview Tạo/Sửa/OCR review theo yêu cầu tiếp tục của Founder; MG-01/MG-02 pending manual QA. MG-03 count_composite/03O đã triển khai đủ bốn loại/geometry/form/preview, ba gap sprites được generate độc lập; pending Founder QA. MG-04–07 triển khai theo gate từng màn; không sửa 10 seed, không tự mở Phase 3/03H–03L hoặc proposal03M. [03N contract](phases/phase-02-admin-platform/mockups/03N-select-extreme.prompt.md).

**[v2.3]**

| Cơ chế                                                                           | Mô tả tương tác                                                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Chạm & Đếm** (Tap & Count)                                                     | Chạm vào từng quả táo/ngôi sao, số đếm nhảy lên kèm giọng đọc tương ứng                                                                                                                                                                                  |
| **Kéo Thả Vật Thể** (Drag Objects)                                               | Kéo quả vào rổ để thực hiện phép gộp (cộng) hoặc bớt quả ra ngoài (trừ)                                                                                                                                                                                  |
| **Trục Số Bước Nhảy** (Number Line)                                              | Điều khiển nhân vật nhảy tiến/lùi trên các phiến đá đánh số                                                                                                                                                                                              |
| **Cán Cân So Sánh** (Compare Balance)                                            | Đặt đồ vật lên hai bên đĩa cân/bập bênh, kéo dấu >, <, = để cân bằng                                                                                                                                                                                     |
| **Sắp Xếp Dãy Số** (Sort)                                                        | Xếp các quả trứng hoặc khối gỗ từ bé đến lớn hoặc ngược lại                                                                                                                                                                                              |
| **Khối Số Còn Thiếu** (Missing Number)                                           | Đặt khối đá số thích hợp vào chỗ trống trong phép tính                                                                                                                                                                                                   |
| **Cổng Xếp Hình** (Puzzle Gate)                                                  | Xếp các hình phẳng đúng vị trí để mở cửa thành                                                                                                                                                                                                           |
| **Thử Thách Boss Thân Thiện** (Boss Review Challenge)                            | Giúp bác Gấu Khổng Lồ hoặc Thần Rừng giải chuỗi câu đố để dọn dẹp đường đi                                                                                                                                                                               |
| **Bó Chục & Bảng Số** (Tens-and-Ones Workshop — đề xuất Phase 3: `03H`)          | Tách/gộp bó chục và đơn vị, biểu diễn số đến 100 trên bảng số; dùng cùng blueprint để hỗ trợ các bài số có hai chữ số và phép tính không nhớ khi curriculum map yêu cầu. Phản hồi hiển thị số lượng chục/đơn vị thay đổi rõ ràng.                        |
| **Đo Độ Dài** (Length Measure — đề xuất Phase 3: `03I`)                          | So sánh dài/ngắn; ước lượng rồi đặt vật trùng vạch 0 trên thước cm hoặc lặp đơn vị đo không chuẩn theo đúng bài SGK. Mốc đo và kết quả phải có tính hình học chính xác; không kéo đầu thước khỏi điểm 0.                                                 |
| **Đồng Hồ Giờ Đúng** (Clock — đề xuất Phase 3: `03J`)                            | Kéo/xoay kim giờ độc lập quanh tâm để chỉ giờ đúng; lựa chọn/đọc thời điểm bằng câu hỏi động. Kim phút là asset riêng nhưng không được yêu cầu học phút nếu bài được map chỉ dạy giờ đúng.                                                               |
| **Lịch & Thứ Trong Tuần** (Calendar — đề xuất Phase 3: `03K`)                    | Di chuyển theo ngày/thứ trên lịch tháng đơn giản và trả lời quan hệ hôm qua/hôm nay/ngày mai hoặc thứ trong tuần nếu có trong lesson mapping. Calendar selection là tương tác riêng, không giả làm thao tác xoay kim đồng hồ.                            |
| **Hình Khối & Định Hướng** (Solids & Spatial Relations — đề xuất Phase 3: `03L`) | Nhận diện khối lập phương/khối hộp chữ nhật và vị trí/định hướng trong không gian bằng góc nhìn rõ, xếp/đặt vật vào vị trí được hỏi. Bổ sung cho `03F`, vốn chỉ mô tả hình phẳng; không dùng hiệu ứng xoay 3D nếu lỗlàm sai hình học hoặc khó nhận dạng. |

**Mục tiêu Phase 3 theo Founder 02/10/2026:** trò chơi bổ trợ bé học toán và tạo hứng thú, không phải dạy đủ chương trình lớp 1. Tám cơ chế hiện có được ưu tiên tái dùng. Năm cơ chế đề xuất chỉ làm thêm khi bài được chọn vừa sức, đúng toán và thao tác mới giúp bé hiểu/chơi vui hơn; không làm để lấp khoảng trống SGK. Ghi lựa chọn reuse/change/new trong `curriculum-level-map.md` + `screen-inventory.md`; layout mới vẫn có ID, mockup và asset prompts trước khi code. Boss ôn lại những việc bé đã chơi trong vùng, không chứng nhận bé nắm trọn lớp 1.

**Ranh giới scope:** không đồng nghĩa cả 5 ID đề xuất đều phải thành layout cuối cùng. Phase 3.1 xác minh lesson/outcome, đối chiếu template và quyết định `reuse/change/new` cho từng mechanic; sau đó đồng bộ Master Plan, `FULL_SCREEN_FLOW.md`, mockup prompts và asset manifest. Không giữ mô tả “03H Measurement / 03I Clock / 03J Shape” cũ sau khi duyệt ID mới.

---

### 3.6 Sơ Đồ Toàn Diện Game Screen Flow (Luồng Màn Hình Toàn Hệ Thống)

> **[BỔ SUNG v2.4 — Cập nhật ngày 29/09/2026: Quyết định mới của Founder]**
>
> - **Sơ đồ chuẩn hóa đầy đủ:** Xem chi tiết toàn bộ các màn hình và trạng thái tại [`docs/FULL_SCREEN_FLOW.md`](FULL_SCREEN_FLOW.md).
> - **Phân định quyền hạn & nguồn game:** Trong Phase 1 (MVP), hệ thống vận hành 100% bằng 10 game tạo sẵn đã được đóng gói và kiểm duyệt sẵn trong hệ thống (seed data), hoàn toàn không cần CMS hoạt động hay sự can thiệp phê duyệt của Admin lúc chạy. Yêu cầu Admin duyệt và xuất bản chỉ áp dụng đối với các game và đề thi mới được nạp từ Phase 2 trở đi. Phụ huynh và bé tuyệt đối không nạp đề thi, không tạo/sửa/xóa hay xuất bản game. Phụ huynh cùng bé theo dõi tiến độ trong Sổ Nhật Ký Thám Hiểm.
> - **Luồng của bé:** Bé chơi 10 game tạo sẵn đóng gói trước ở Phase 1 hoặc các game mới do Admin duyệt xuất bản ở Phase 2. Sau lượt chơi, hệ thống phân tích câu đúng/sai theo 3 mức độ nhận thức, nêu kỹ năng cần luyện và cung cấp nút **"Làm lại câu sai"**. AI không được tự sửa hay tự tạo game trong client.

#### 1. Luồng Màn Hình Của Bé — Player Client Flow (Canvas 2D Game)

```mermaid
flowchart TD
    A0["Truy Cập Trang Chủ Landing Page<br/>(Cánh Cổng Vào Thế Giới Game)"] --> A01["Đăng Nhập Google OAuth<br/>(Lưu Tiến Độ Đám Mây)"]
    A01 --> B{"Đã có Hồ sơ Bé chưa?"}
    B -- "Chưa có" --> C["Màn hình Tạo & Chọn Nhân Vật<br/>- Chọn 1/3 Chibi MVP; 9 thẻ khóa<br/>- 1 Ô nhập: Tên hoặc Biệt danh<br/>- Khay thẻ chạm gợi ý nhanh"]
    B -- "Đã có" --> D["Màn 02 — World Overview<br/>Sáu vùng Lớp 1; Phase 1 chỉ Rừng Số Học active<br/>5 vùng còn lại xám/locked; 4 đảo Lớp 2–5 khóa"]
    C --> D

    D --> R["Chọn và đi vào vùng đang mở<br/>Phase 1: Rừng Số Học; Phase 3: theo progression sáu vùng"]
    R --> T["Transition vào vùng đã chọn"]
    T --> E["Màn 02 — Region Level Path riêng theo regionId<br/>Node và đường cuộn theo catalog; Forest: 18 placements / Phase 3: 18–19 mỗi vùng dự kiến<br/>Tổng tuyến curated 111; boss flag từ metadata, đã tính trong count"]
    E -->|Chọn level đã mở| F["Mechanic template theo blueprint<br/>14 layout 03–03G, 03N–03S; dựng 03H–03M theo contract từng màn"]
    D --> K["Tủ Đồ Của Bé (Closet)<br/>Thử mũ, áo choàng, balo từ Quả sồi & Sao"]

    F --> G{"Kết Thúc Lượt Chơi"}
    G -- "Đúng hết" --> L["Màn Khen Thưởng theo level/vùng<br/>Badge vùng nếu hoàn thành boss"] --> E
    G -- "Có câu chưa đúng" --> M["Màn Tổng Kết Lượt Chơi<br/>- Nêu rõ kỹ năng cần luyện thêm<br/>- Nút LÀM LẠI CÂU SAI<br/>- Nút VỀ BẢN ĐỒ"]
    M -- "Bấm Làm lại câu sai" --> F
    M -- "Bấm Về bản đồ" --> E
```

---

#### 2. Luồng Trải Nghiệm Thống Nhất Bé & Cha Mẹ — Parent & Child Companion Flow (Cùng Xem Trong Client Game, Không Dùng Dashboard Next.js Riêng)

> **Bản chất trải nghiệm:** Cha mẹ và bé cùng vào xem tiến độ học tập trực tiếp ngay trong giao diện **Client Game 2D (Màn 07 - Sổ Nhật Ký Thám Hiểm & Đồng Hành)** mở ra từ biểu tượng Avatar / Huy Hiệu của bé trên Bản Đồ Thế Giới; **không tạo dashboard phụ huynh Next.js riêng biệt** để giữ trải nghiệm gia đình đồng hành liền mạch, ấm áp và tối giản.

```mermaid
flowchart TD
    P1["Bé & Cha Mẹ Trên Bản Đồ Thế Giới (Màn 02)"] --> P2["Chạm Avatar / Huy Hiệu Của Bé Trên Bản Đồ"]
    P2 --> P3["Màn 07: Sổ Nhật Ký Thám Hiểm & Đồng Hành (Khung Gỗ & Giấy Da)"]

    P3 --> P4["Trang 1: Hồ Sơ Bé & Tủ Đồ<br/>- Chân dung Chibi, tên/biệt danh<br/>- ⭐ Sao, Quả sồi tích lũy & vật phẩm"]
    P3 --> P5["Trang 2: Sổ Nhật Ký Học Tập Cùng Con<br/>- Thời gian khám phá tuần (vd: 42 phút)<br/>- Báo cáo 3 Mức độ Bộ GD&ĐT dịu êm kèm số câu đạt<br/>- Nhật ký các câu bé hay nhầm lẫn<br/>- Lời khuyên ấm áp của bạn Nene"]
    P3 --> P6["Hành Động Khắc Phục:<br/>Nút to bản 'LÀM LẠI CÂU SAI'<br/>để con chơi lại ngay câu chưa đúng"]
    P3 --> P7["Màn 08: Cấu Hình Gia Đình<br/>- Quản lý thông tin hồ sơ bé<br/>- Bật / Tắt chế độ Vượt cấp (Fast-track)"]

    %% Phụ huynh cùng bé trải nghiệm trên client, KHÔNG có dashboard web riêng, KHÔNG nạp hay sửa game
```

---

#### 3. Luồng Xử Lý & Xuất Bản Của Quản Trị Viên — Admin CMS Flow [Phase 2] (Duy Nhất Nạp Đề & Tạo Game)

> **[LỘ TRÌNH TRIỂN KHAI: TOÀN BỘ LUỒNG ADMIN CMS THUỘC PHASE 2]**
> Trong **Phase 1 (MVP)**, hệ thống sử dụng **100% game tạo sẵn** (10 màn Rừng Số Học chuẩn SGK), hoàn toàn chưa có chức năng tải tài liệu (PDF/DOCX/ảnh), OCR, tạo/sửa/xóa game, hay xuất bản/ẩn của Admin. Toàn bộ luồng dưới đây được thiết kế và bảo lưu đầy đủ để phát triển trong **Phase 2 (Content Platform & School Ingestion)**:

```mermaid
flowchart TD
    AD1["Admin Đăng Nhập CMS [Phase 2]"] --> AD2["Upload Tài Liệu Trường Học (PDF / DOCX / Ảnh Đề Thi) [Phase 2]"]
    AD2 --> AD3["Lưu Tạm Thời Vào Cloudflare R2 (Private) [Phase 2]"]
    AD3 --> AD4["AI Background Processing Job<br/>Gemini Vision & OCR trích xuất câu hỏi & phân loại dạng game [Phase 2]"]

    AD4 --> AD5["Question Engine Sinh Game Blueprints Từng Câu [Phase 2]"]
    AD5 --> AD6["Validation Engine (Code TypeScript 100%)<br/>Kiểm tra tính đúng đắn toán học & Zod Schema [Phase 2]"]

    AD6 --> AD7["Màn Hình Danh Sách Từng Game Được Tạo [Phase 2]<br/>- Kèm ảnh nguồn câu hỏi gốc & kết quả kiểm tra<br/>- Xem trước (Preview) từng game đúng góc nhìn của bé<br/>- Admin có quyền Chỉnh sửa hoặc Xóa từng game"]

    AD7 --> AD8{"Admin finalize tài liệu sau mọi câu đã disposition [Phase 2]"}
    AD8 -- "DUYỆT" --> AD9["LẬP TỨC XÓA FILE NGUỒN KHỎI R2<br/>(Bảo mật dữ liệu tuyệt đối)"]
    AD8 -- "DUYỆT" --> AD10["Thêm Game Mới Vào Kho Nội Dung Đang Có Trong Postgres<br/>(Không ghi đè/thay thế các game đã xuất bản trước đó)"]
    AD10 --> AD11["Client Của Trẻ Tải Màn Chơi Mới Đã Xuất Bản"]
```

---

## 4. Đánh Giá Năng Lực & Cơ Chế Phục Hồi

### 4.1 Mô hình Đánh giá Năng lực — Quyết Định Chốt Cho MVP

> **[BỔ SUNG v2.4 — Quyết định Chốt Chính Thức Của Founder Ngày 29/09/2026]**
>
> - **VỨT BỎ HOÀN TOÀN CÔNG THỨC 0–100 VÀ TỶ LỆ 70/20/10 KHỎI MVP:**
>   Loại bỏ hoàn toàn công thức tính điểm độ tinh thông 0–100 phức tạp và thuật toán tự động chia tỷ lệ 70/20/10. Trẻ lớp 1 không cần những con số phần trăm áp lực, gây hoang mang cho phụ huynh.
> - **CƠ CHẾ ĐÁNH GIÁ THỰC TẾ & TỐI GIẢN TRONG MVP (ĐÃ CHỐT):**
>   1. **Đo lường trực tiếp:** Bé chơi 1 màn chơi tạo sẵn (Phase 1 chỉ ghi nhận kết quả từ 10 game tạo sẵn; các đề thi trường học thuộc Phase 2) $\rightarrow$ ghi nhận **Số câu đúng / Số câu sai** theo từng kỹ năng SGK.
>   2. **Báo cáo chuẩn 3 Mức độ Bộ GD&ĐT dịu êm:** Hiển thị rõ số câu đạt theo từng mức (_Nhận biết nhanh nhạy - Mức 1_, _Tính toán vững vàng - Mức 2_, _Thử thách thông minh - Mức 3_) đã được gán sẵn cho 10 game tạo sẵn trong Phase 1.
>   3. **Trực quan hóa câu sai:** Câu nào bé làm chưa đúng sẽ hiển thị kèm hình vẽ minh họa ngộ nghĩnh và lời dẫn ấm áp của bạn Nene (giải thích rõ con nhầm ở bước nào).
>   4. **Cơ chế phục hồi cốt lõi:** Cung cấp ngay nút to bản **"LÀM LẠI CÂU SAI"** để con bấm vào chơi lại trực tiếp các câu vừa nhầm lẫn và nắm vững kiến thức ngay trong buổi chơi.

---

### 4.2 Tuyến Tính Hóa Lộ Trình Học Tập Trong MVP & Quy Định Gán Mức 1/2/3 Cho Game Tạo Sẵn

> **[ĐÃ CHỐT v2.4 — Áp dụng cho Phase 1 (MVP)]**
>
> 1. **Lộ trình 100% Game tạo sẵn (Pre-built Content):**
>    Trong Phase 1 (MVP), toàn bộ lộ trình chơi được tổ chức **tuyến tính, rõ ràng và mạch lạc** theo **10 màn chơi cốt lõi tạo sẵn** của Rừng Số Học (Number Forest). **Không có chức năng tải tài liệu hay nạp đề thi trường học trong Phase 1 (toàn bộ chuyển sang Phase 2).** Toàn bộ câu hỏi được biên soạn chuẩn hóa theo SGK và nạp sẵn trong hệ thống (seed data), không dùng thuật toán phân bổ tỷ lệ 70/20/10 phức tạp.
> 2. **Quy tắc gán nhãn 3 Mức độ nhận thức cho Game tạo sẵn (Pre-built Blueprints):**
>    Mỗi câu hỏi và màn chơi trong kho 10 màn chơi tạo sẵn của Rừng Số Học được gán nhãn cố định vào cấu hình blueprint theo Yêu cầu cần đạt của bài học:
>    - 🌿 **Mức 1 — "Nhận Biết Nhanh Nhạy" (Chiếc lá xanh):** Màn 1 đến Màn 4 (Nhận biết các số 0–10, đếm số lượng quả táo/ngón tay, so sánh trực quan nhiều hơn – ít hơn – bằng nhau, phân biệt hình phẳng vuông/tròn/tam giác/chữ nhật).
>    - 🌲 **Mức 2 — "Tính Toán Vững Vàng" (Cành cây sồi):** Màn 5 đến Màn 8 (Phép cộng thêm vào trong phạm vi 10, phép trừ bớt đi, tách gộp số, tìm số còn thiếu trên trục số bước nhảy).
>    - ⭐ **Mức 3 — "Thử Thách Thông Minh" (Ngôi sao vàng):** Màn 9 & Màn 10 (Toán đố có lời văn sinh động với bác Gấu/bạn Nene, bài toán cân bằng bập bênh nhiều vật thể, thử thách tìm quy luật logic).

---

### 4.3 Quy trình Đánh Giá Sau Lượt Chơi & Nút "Làm Lại Câu Sai"

> **[BỔ SUNG v2.4 — Cập nhật ngày 29/09/2026: Quyết định mới của Founder]**
>
> **1. Ranh giới Client & AI:**
>
> - **Nội dung chơi được kiểm định trước:** Trong Phase 1, bé chơi 10 game tạo sẵn đã được đóng gói và kiểm duyệt sẵn trong hệ thống (seed data), không cần CMS hoạt động lúc chạy. Từ Phase 2, bé chỉ chơi các nội dung mới sau khi Admin đã duyệt xuất bản.
> - **AI tuyệt đối không được tự ý sửa, thay đổi hay tạo mới nội dung game bên trong client của bé.**
> - Cha mẹ và con cùng xem tiến độ và kết quả trong Sổ Nhật Ký Thám Hiểm; không có quyền quản lý hay can thiệp nội dung game.
>
> **2. Quy trình sau khi kết thúc lượt chơi (Game Session Complete):**
>
> ```
> Kết thúc lượt chơi → Hệ thống phân tích câu đúng / câu sai → Màn hình tổng kết dịu êm (Nêu kỹ năng cần luyện) → Nút "LÀM LẠI CÂU SAI" hoặc "VỀ BẢN ĐỒ"
> ```
>
> - **Nếu bé giải đúng tất cả:** Xuất hiện Màn khen thưởng (HOAN HÔ CON!), 3 sao vàng, thưởng quả sồi, Nene nhảy mừng. Nút _TIẾP TỤC_ đưa bé mở khóa màn kế tiếp.
> - **Nếu có câu bé làm chưa đúng:**
>   - Giao diện thân thiện không trừng phạt, Nene động viên bằng giọng đọc tiếng Việt.
>   - Hiển thị rõ: Câu bé làm tốt và **kỹ năng cần luyện thêm** (kèm hình vẽ trực quan củ cà rốt/quả táo).
>   - Cung cấp nút to bản: **"LÀM LẠI CÂU SAI"** để bé thử sức lại ngay với chính những câu đó nhằm khắc sâu kiến thức. **Khi bé hoàn thành câu làm lại, hệ thống thưởng 5 hạt sồi động viên sự chăm chỉ của bé chứ không phải bằng 0** (không cộng thêm sao để bảo toàn chuẩn đánh giá).
> - **Báo cáo cho Cha Mẹ:** Kết quả đúng/sai và kỹ năng tương ứng được ghi nhận vào Sổ Nhật Ký Thám Hiểm của bé để phụ huynh theo dõi.

---

## 5. Pipeline Nội dung AI & Kiểm thực Deterministic

### 5.1 Ranh giới Cốt lõi của AI

**[v2.3]**

> AI **chỉ** đóng vai trò trợ lý biên dịch và trích xuất tài liệu; code hệ thống chịu trách nhiệm **100%** tính toán đáp án toán học, kiểm tra schema, versioning và xuất bản.
> **Trẻ đang chơi tuyệt đối không bị phụ thuộc vào API LLM.**

---

### 5.2 Pipeline Xử lý Tài liệu PDF/DOCX [Phase 2]

> **[LỘ TRÌNH: TÍNH NĂNG THUỘC PHASE 2]**
> Toàn bộ pipeline nạp tài liệu PDF/DOCX, OCR và tự động sinh game là công cụ của Admin CMS trong Phase 2. Phase 1 (MVP) sử dụng **100% game tạo sẵn** được cấu hình trước theo SGK, hoàn toàn không dùng pipeline nạp file hay AI OCR runtime.

**[v2.3 & Bổ sung v2.4]**

```
1. Nạp file PDF/DOCX lên Cloudflare R2 [Phase 2]
            ↓
2. Tạo job xử lý nền [Phase 2]
            ↓
3. Gemini trích xuất bài học, mục tiêu, ma trận câu hỏi [Phase 2]
            ↓
4. Chuẩn hóa mapping vào cây chủ đề/bài học của đúng ấn bản SGK "Kết nối tri thức với cuộc sống" được áp dụng [Phase 2; xác minh cấu trúc trước khi cấu hình]
            ↓
5. Question Engine tạo dữ liệu câu hỏi có cấu trúc [Phase 2]
            ↓
6. Validation Engine chạy kiểm tra độc lập bằng code TypeScript [Phase 2]
            ↓
7. Admin xem trước bản chơi (Game Preview trên Phaser Canvas) [Phase 2]
            ↓
8. Finalize toàn tài liệu, publish/approved-hidden revisions & tracked all-copy purge [Phase 2]
            ↓
9. Client game chỉ tải nội dung đã xuất bản
```

---

### 5.3 Bảng Quy tắc Kiểm thực Nội dung

**[v2.3]**

| Loại kiểm tra                  | Công cụ                 | Hành động khi lỗi                                                                   |
| ------------------------------ | ----------------------- | ----------------------------------------------------------------------------------- |
| **Schema Validation**          | Zod                     | Sai cấu trúc → Reject ngay                                                          |
| **Arithmetic Validation**      | Code logic (TypeScript) | Đáp án AI tính lệch → Reject ngay                                                   |
| **Curriculum Alignment**       | —                       | Lệch chủ đề SGK → Gắn cờ review                                                     |
| **Difficulty/Template Bounds** | Code + verified outcome | Vượt range/capability → block review/publish; không tự thay câu gốc để vừa template |
| **Vietnamese Suitability**     | —                       | Từ ngữ không phù hợp trẻ nhỏ → Duyệt thủ công                                       |

---

## 6. Module Trường học: Nạp Đề thi & Exam Simulator [Phase 2]

> **[LỘ TRÌNH TRIỂN KHAI: TOÀN BỘ PHÂN HỆ NẠP ĐỀ & CHẾ ĐỘ CHƠI ĐỀ THI N CÂU THUỘC PHASE 2]**
> Trong **Phase 1 (MVP)**, hệ thống sử dụng **100% game tạo sẵn** (10 màn chơi cốt lõi của Rừng Số Học), hoàn toàn không có tính năng nạp tài liệu trường học hay chế độ thi đấu đề thi động. Toàn bộ quy trình nạp tài liệu và thi đấu đề thi tại §§6.1–6.2 dưới đây được giữ nguyên đặc tả kỹ thuật để triển khai trong **Phase 2 (Content Platform & School Ingestion)**.

### 6.1 Quy trình Xử lý Đề thi — Pipeline Quản Trị Viên (Admin) [Phase 2]

> **[BỔ SUNG v2.4 — Cập nhật ngày 29/09/2026: Quyết định mới của Founder]**
>
> - **Phân quyền duy nhất:** **Quản trị viên (Admin) là bên duy nhất có quyền nạp tài liệu trường học (PDF/DOCX/ảnh đề thi, phiếu bài tập) và tạo game.** Tuyệt đối không để phụ huynh hoặc bé tải nội dung lên, không cho phụ huynh/bé chỉnh sửa câu hỏi/game, xóa game hay xuất bản game.
> - **Pipeline Quản trị viên chi tiết gồm 5 bước:**
>   1. **Tải tài liệu:** Admin tải file PDF/DOCX/ảnh chụp đề kiểm tra, phiếu bài tập trường học lên hệ thống (lưu tạm thời vào Cloudflare R2 riêng tư).
>   2. **AI trích xuất & phân loại:** Gemini Vision + OCR giải mã câu hỏi, chữ in tiếng Việt, số học và phân loại dạng game tương ứng trong registry template/variant thực tế đã hỗ trợ; unsupported bị chặn review/publish.
>   3. **Hiển thị danh sách từng game được tạo:** Hệ thống hiển thị trực quan từng game sinh ra từ tài liệu, kèm hình ảnh vùng câu hỏi gốc (source crop) và kết quả kiểm tra tính đúng đắn toán học (Deterministic Validation 100%).
>   4. **Xem trước (Preview), chỉnh sửa hoặc xóa:** Admin xem trước từng game hoạt động đúng góc nhìn của trẻ em; admin có toàn quyền chỉnh sửa thông số hoặc bấm xóa từng game không đạt yêu cầu.
>   5. **Duyệt & Xuất bản (Approve & Publish):**
>      - Admin finalize tài liệu khi mọi câu có publish/approved-hidden/discard disposition; standalone manual game publish không có source job.
>      - **Game mới được thêm vào kho nội dung đang có; tuyệt đối không thay thế hay ghi đè các game đã xuất bản trước đó.**
>      - **Lập tức XÓA VĨNH VIỄN file tài liệu nguồn khỏi Cloudflare R2** ngay khi admin duyệt xong (tuân thủ bảo mật và bản quyền).

**Mechanic/template thực tế — source 01/10/2026:**

Gameplay IDs `03–03G` là screen templates; enum interaction hiện có tap_count, drag_drop, number_line, compare_balance, sort, puzzle_gate, boss_review. `03E` là story adapter của nf_009, chưa có enum missing_number riêng; `03D` hiện supplemental practice, không level/reward core thứ 11. Phase 2 chuẩn hóa template/variant/schema/generator/validator/capability, giữ IDs/proofs cũ, không publish dạng bài chưa có renderer/assets. Đặt tính thẳng cột hoặc mechanic mới là gap phải thiết kế/approve, không giả định trong danh mục “5 dạng”.

Review mọi câu giữ nghĩa/đơn vị/dữ kiện/nguồn; code arithmetic không chứng minh OCR đúng nghĩa. Model/provider cấu hình còn hỗ trợ, không Gemini 1.5 đã shutdown. Gói thực thi nằm trong [plan §6](phases/phase-02-admin-platform/implementation-plan.md#6-ocr-duyệt-và-cleanup).

---

### 6.2 Chế độ Chơi Đề thi — Forest Exam Quest (Tùy Biến Theo Số Câu Của Đề) [Phase 2]

**Cập nhật plan từ source — 01/10/2026; thiết kế mới chờ review 2.1.** Admin chọn N published blueprint revisions → publish immutable exam version → dispatch all-cloud-Grade1-at-send-time hoặc selected childIds → owned assignments → `05/exam-inbox` → dedicated `05A/exam-level-path` → reuse gameplay `03–03G` và result `04/04B` theo exam context. `assignmentId` + childId là entitlement/progress, không chỉ examId. Một node tương ứng một câu gốc; compound interaction cần rubric/subquestion mapping rõ.

- Catalog bank không tự thêm core nodes; 111 curated nodes (18 Forest placements +93 new, boss included) after bus `nf_018` was added on 04/10 là scope Phase 3 từ 04/10; 64 là baseline lịch sử. Grade2–5/năm vùng còn khóa không mở ở Phase 2.
- First run pin versions và giữ điểm ban đầu; complete khi mọi câu có outcome, kể cả câu sai. Retry chỉ câu sai giữ cùng đề; full replay là practice run riêng không thay điểm/award gốc.
- Exam rewards ledger + wallet row-lock transaction, một lần mỗi assignment theo `complete|all_correct` eligibility reviewed. Không cấp campaign unlock/base/quest reward. Score/cognitive assessment tách khỏi spendable star/acorn wallet của closet.
- Path close về inbox, gameplay close về Path; selected hero/Nene, tactile/feedback/pause/resize và preferences đã duyệt. Mặc định không hard countdown/phạt hết giờ; optional friendly hourglass duration tắt được.
- Offline dùng cached owned assignment/pinned payload/assets và event ACK idempotent, namespace parent/child. Guest không nhận đề cloud; account switch/profile delete không leak inbox.

Chi tiết contracts/schema/API/UX: [implementation plan](phases/phase-02-admin-platform/implementation-plan.md), [inventory](phases/phase-02-admin-platform/screen-inventory.md).

---

### 6.3 Báo cáo Kết quả & Màn Luyện Bổ trợ (Vận Dụng Nhẹ Nhàng Chuẩn 3 Mức Độ Bộ GD&ĐT Trong MVP — Phase 1)

> **[ÁP DỤNG TRONG PHASE 1 (MVP) CHO 10 GAME TẠO SẴN]**
> Cơ chế báo cáo kết quả và màn luyện bổ trợ này được áp dụng ngay trong **Phase 1 (MVP)** cho **10 màn chơi tạo sẵn**, hiển thị số câu đạt theo từng mức độ nhận thức (Mức 1, 2, 3) và cung cấp nút "LÀM LẠI CÂU SAI" để con ôn luyện tức thì mà không cần nạp đề thi.

**[v2.4 — Quyết Định Chốt Chính Thức Của Founder Ngày 29/09/2026: Đưa Vào Triển Khai Trong MVP]**

Hệ thống **chính thức vận dụng chuẩn 3 mức độ đánh giá nhận thức học sinh tiểu học của Bộ GD&ĐT vào MVP** cho báo cáo của bé và phụ huynh, nhưng được **chuyển hóa bằng ngôn ngữ nhẹ nhàng, ấm áp, tích cực và rõ ràng**, giúp phụ huynh và con hiểu ngay năng lực hiện tại và biết cách cải thiện mà không bị áp lực thành tích:

#### 1. Bảng 3 Mức Độ Nhận Thức Chuyển Hóa Thân Thiện (Áp dụng trong MVP):

| Mức độ chuẩn Bộ GD&ĐT                  | Biểu tượng & Tên thân thiện                     | Nội dung toán học tương ứng                                                      | Cách diễn đạt nhẹ nhàng trong báo cáo                                                                                                         |
| -------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mức 1** (Nhận biết)                  | 🌿 **"Nhận Biết Nhanh Nhạy"** _(Chiếc lá xanh)_ | Nhận diện số lượng đồ vật, so sánh trực quan nhiều/ít, phân biệt hình phẳng      | _"Con nhận biết hình ảnh và đếm số rất nhanh nhạy (đúng 3/3 câu)! Con quan sát rất tinh mắt."_                                                |
| **Mức 2** (Kết nối / Vận dụng cơ bản)  | 🌲 **"Tính Toán Vững Vàng"** _(Cành cây sồi)_   | Thực hiện phép cộng/trừ cơ bản trong phạm vi 10, tìm số còn thiếu trên trục số   | _"Con tính toán các phép cộng trừ quen thuộc rất chắc chắn (đúng 4/5 câu). Nene thấy con chỉ cần chậm lại một chút ở phép trừ là tuyệt vời!"_ |
| **Mức 3** (Vận dụng giải quyết vấn đề) | ⭐ **"Thử Thách Thông Minh"** _(Ngôi sao vàng)_ | Bài toán đố có lời văn sinh động, quy luật tư duy, giải quyết tình huống thực tế | _"Con đang làm quen với các câu đố thử thách thông minh (đúng 1/2 câu)! Nene và cha mẹ hãy cùng con đố vui thêm các tình huống thực tế nhé."_ |

#### 2. Cấu Trúc Báo Cáo Trong Sổ Nhật Ký & Sau Lượt Chơi (MVP):

- **Khen thưởng cảm xúc:** Hoa điểm 10 rực rỡ, Sao vàng lấp lánh, Quả sồi tích lũy vào hòm kho báu.
- **Minh họa trực quan rõ ràng:** Không dùng bảng số liệu khô khan hay tỷ lệ phần trăm áp lực; từng câu hỏi được gắn nhãn mức độ kèm hình minh họa ngộ nghĩnh (ví dụ: _Chiếc lá Mức 1_, _Cành cây Mức 2_, _Ngôi sao Mức 3_).
- **Phân tích nguyên nhân sai sót dịu êm:** Nene chỉ ra nguyên nhân cụ thể bằng giọng nói nhẹ nhàng: do đếm nhầm số lượng, nhầm dấu phép tính hay thao tác tay hơi vội.
- **Nút hành động khắc phục ngay:** Cung cấp ngay nút to bản **"LÀM LẠI CÂU SAI"** để con bấm vào luyện lại ngay các câu thuộc mức độ con đang vướng, giúp con tiến bộ tức thì.
- **Màn luyện bổ trợ 3 phút (Remediation Quest):** Tự động gom các câu bé làm sai thành một mini-game ngắn có nene kèm cặp để bù đắp ngay lỗ hổng kiến thức.

---

## 7. Admin CMS & Trải nghiệm Phụ huynh

### 7.1 Phân hệ Admin CMS (Đơn Vị Duy Nhất Nạp Đề & Quản Trị CRUD Toàn Bộ Game — [PHASE 2])

> **[LỘ TRÌNH TRIỂN KHAI: TOÀN BỘ PHÂN HỆ NÀY THUỘC PHASE 2]**
> Trong **Phase 1 (MVP)**, hệ thống tập trung 100% vào trải nghiệm Game Client của trẻ và gia đình với 10 màn chơi tạo sẵn (Pre-built). **Chưa triển khai phân hệ Admin nạp tài liệu, OCR, CMS tạo/sửa/xóa hay duyệt/ẩn game trong Phase 1.**
> Toàn bộ đặc tả kiến trúc dưới đây được giữ nguyên và chuyển sang thực thi trong **Phase 2 (Content Platform & School Ingestion)**:

Admin là đối tượng duy nhất có quyền đưa nội dung học tập và đề thi vào hệ thống, toàn quyền quản trị vòng đời (CRUD) của mọi màn chơi:

#### 1. Hai Phương Thức Tạo Màn Chơi Mới (Create)

- **Phương thức 1: Tạo tự động qua AI Ingestion Pipeline (Từ file trường học):**
  - Kéo thả file PDF, DOCX hoặc ảnh chụp đề thi/phiếu bài tập lên Cloudflare R2 tạm thời.
  - Gemini Vision OCR trích xuất đề bài tiếng Việt $\rightarrow$ chia thành $N$ câu hỏi độc lập $\rightarrow$ map tới registry template/variant có renderer/schema/validator/assets đã hỗ trợ; unsupported block publish.
  - Code server chạy phép tính deterministic xác minh toán học 100%.
  - Hiển thị danh sách $N$ game tạo ra đặt cạnh ảnh crop câu hỏi gốc để Admin đối chiếu độ chính xác.
- **Phương thức 2: Tạo thủ công trực tiếp (Manual Game Builder):**
  - Form trực quan trên CMS cho phép Admin tự chọn Khối lớp (Lớp 1), Vùng đất / Chủ đề SGK, Dạng mini-game.
  - Nhập payload theo schema từng template; options/distractors chỉ khi template cần, không bắt mọi game có đúng 3 đáp án gây nhiễu. Nhập lời dẫn Việt và provenance/curriculum review.

#### 2. Màn Hình Review & Chơi Thử Trực Tiếp (Read / Interactive Review)

- CMS tích hợp **Màn hình Review độc lập** chạy khung Canvas 2D Phaser 4.2.1 tương tác thời gian thực:
  - Cho phép Admin chơi thử trực tiếp màn chơi y hệt góc nhìn của bé (kiểm tra hitbox kéo thả, chuyển động squash & stretch, âm thanh, giọng đọc 3s, lời dẫn Nene).
  - Áp dụng cả trước khi xuất bản (Pre-publish Review) và trong quá trình vận hành (Live Audit).

#### 3. Chỉnh Sửa & Cập Nhật Màn Chơi (Update)

- Admin có thể bấm **Sửa** bất kỳ màn chơi nào trong kho:
  - Điều chỉnh lại đề bài, số hạng, phép tính toán học.
  - Đổi đáp án đúng/sai hoặc thay đổi câu thoại hướng dẫn của Nene.
  - Chuyển đổi dạng mini-game cơ chế tương tác nếu thấy chưa phù hợp.

#### 4. Vòng Đời Trạng Thái Màn Chơi & Tính Năng Ẩn (Level Lifecycle States & Hide/Unpublish)

Mỗi màn chơi trong hệ thống luôn có một trong 4 trạng thái rõ ràng do Admin kiểm soát:

- `BẢN NHÁP` (`draft`): Màn chơi mới tạo hoặc vừa được AI sinh ra, chưa qua duyệt; chỉ Admin thấy trong CMS, client của bé hoàn toàn không nhìn thấy.
- `ĐÃ XUẤT BẢN` (`published`): Nội dung đã duyệt trong bank; chỉ lên core path khi có placement hoặc tới bé qua assignment đề được giao. Publish không tự thêm node.
- `TẠM ẨN` (`hidden`): Màn chơi bị ẩn khỏi bản đồ và danh sách màn chơi của client. Được dùng khi:
  - Admin đã tạo xong và duyệt nội dung nhưng chưa muốn mở cho học sinh chơi ngay (ví dụ: đề thi tuần sau mới phát động).
  - Hoặc màn chơi đang phát hành nhưng Admin muốn tạm rút lại để bảo trì, sửa đổi thông số mà không cần xóa hẳn.
- `ĐÃ XÓA` (`deleted` / soft-delete): Xóa màn chơi khỏi danh sách quản lý chung của CMS.

#### 5. Nguyên Tắc Bất Biến Bảo Toàn Điểm Số & Tiến Trình Của Bé (Player Progress & Score Immutability)

> **[QUY TẮC CỐT LÕI v2.4]**
> Khi một màn chơi bị **Ẩn đi (`hidden`)**, **Chỉnh sửa (`updated`)** hoặc **Xóa (`deleted`)**, **TUYỆT ĐỐI KHÔNG ẢNH HƯỞNG ĐẾN ĐIỂM SỐ, SỐ SAO, QUẢ SỒI HOẶC TIẾN TRÌNH** mà các bé đã hoàn thành trước đó:
>
> - **Snapshot Lịch Sử Bất Biến:** Dữ liệu hoàn thành màn chơi của bé (`completedLevels`, `totalStars`, `totalAcorns`, bảng lịch sử lượt chơi `attempts`) được lưu trữ độc lập dạng Snapshot. Bé đã hoàn thành màn chơi nào và nhận bao nhiêu sao/quả sồi thì thành tích đó được bảo lưu vĩnh viễn trong **Sổ Nhật Ký Thám Hiểm**.
> - **Cơ Chế Kỹ Thuật CSDL:** Màn chơi sử dụng Soft-delete và Versioning (`status = 'hidden' | 'deleted'`, `version = 2`). Không sử dụng hard-delete hoặc `CASCADE DELETE` ảnh hưởng đến bảng `attempts` hay tiến trình của trẻ.
> - **Hành Vi Client:** Khi màn chơi bị ẩn, trẻ chưa chơi màn đó sẽ không thấy xuất hiện trên bản đồ. Trẻ đã hoàn thành màn đó trong quá khứ vẫn giữ nguyên điểm tích lũy và huy hiệu đạt được.

#### 6. Bảng Tổng Quan Các Module Admin CMS:

| Module                       | Chức năng CRUD & Quản trị chi tiết                                                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Dashboard**                | Quản lý job AI OCR, hàng đợi tài liệu nạp vào và trạng thái xuất bản                                                                  |
| **Documents Pipeline**       | Nạp file PDF/DOCX/Ảnh $\rightarrow$ AI tách $N$ câu $\rightarrow$ Đối chiếu câu gốc $\rightarrow$ Duyệt xuất bản                      |
| **Manual Game Builder**      | Form tạo thủ công câu hỏi/mini-game mới trực tiếp trên CMS mà không cần nạp file                                                      |
| **Curriculum**               | Quản lý cây kỹ năng theo cấu trúc chủ đề/bài học của ấn bản SGK Kết nối tri thức áp dụng; không hardcode số chủ đề trước khi xác minh |
| **Question & Game Bank**     | **CRUD Kho Game:** Tìm kiếm, xem trước (Review), sửa nội dung, **Bật/Tắt Ẩn màn chơi (`hidden`)** hoặc xóa (`deleted`)                |
| **Game Review Canvas**       | Same-runtime memory-only sandbox, revision/origin bridge; không writes profile/attempt/reward/cosmetics                               |
| **Learner Support (ADM-18)** | Read-only cloud parent/child/history/wallet/equipment; không giả có guest local hoặc sửa tiền tùy tiện                                |
| **Exam Dispatch (ADM-19)**   | Versioned N-item exams, recipient snapshots, dispatch idempotent, first/retry/practice results và once-only reward                    |

---

**Contracts Phase 2 mới (draft 2.1):** immutable blueprint revisions/run snapshots, placement graph/order tách bank; read-only learner support `ADM-18`; exam version/recipient assignment/first-retry-practice/reward `ADM-19`. Giữ closet DONE (4 SKU/giá/ON-OFF/rig/variants). Whole-document finalize sau mọi câu có disposition, rồi purge source/derivatives ngay; không xóa crop câu còn chờ bằng publish câu đầu. [Plan triển khai](phases/phase-02-admin-platform/implementation-plan.md) owns schema/API/worker/cleanup details.

### 7.2 Trải Nghiệm Thống Nhất Bé & Cha Mẹ (Hồ Sơ Nhân Vật & Sổ Nhật Ký Thám Hiểm — 100% Trong Client Game Canvas 2D)

**[v2.3 & BỔ SUNG v2.4 — Ngày 29/09/2026: Bé & Cha Mẹ Cùng Dùng Chung 1 Hồ Sơ Nhân Vật]**

> **Bản chất trải nghiệm:** **Bé và Cha mẹ là một thể thống nhất trong giao diện người dùng cuối.** Không tách riêng thành một trang Dashboard quản trị SaaS khô cứng và **hoàn toàn không tạo dashboard phụ huynh Next.js riêng biệt**. Thay vào đó, phụ huynh và bé cùng truy cập vào **"Cuốn Sổ Nhật Ký Thám Hiểm Cổ Tích" (Adventure Journal & Companion — Màn 07)** mở ra trực tiếp từ biểu tượng Avatar / Huy Hiệu của bé trên Bản Đồ Thế Giới trong Client Game Phaser 2D Canvas:

1. **Trang 1 — Hồ Sơ Nhân Vật & Hành Trang Của Bé (Bé và Cha Mẹ Cùng Xem):**
   - Chân dung nhân vật Chibi đã chọn (Bé Bo Siêu Nhân), tên/biệt danh của bé (_Bé Bo - Lớp 1_).
   - Huy hiệu danh dự đạt được, số lượng Quả Sồi & Sao vàng tích lũy, các vật phẩm trang phục đang sở hữu trong tủ đồ.
   - Tiến trình chinh phục thế giới: Mức độ hoàn thành 6 vùng đất thuộc Đại Lục Lớp 1.

2. **Trang 2 — Sổ Nhật Ký Học Tập & Lời Khuyên Nene (Dành Cho Gia Đình Cùng Theo Dõi):**
   - **Thời gian đồng hành:** Số phút con khám phá toán trong tuần (ví dụ: _42 phút_).
   - **Đánh giá 3 mức độ nhận thức chuẩn Bộ GD&ĐT (Chuyển hóa dịu êm, ấm áp trong MVP):**
     - 🌿 _Nhận biết nhanh nhạy (Mức 1 - Chiếc lá):_ Đếm đồ vật, phân biệt hình khối (đúng 3/3 câu — quan sát rất nhanh mắt).
     - 🌲 _Tính toán vững vàng (Mức 2 - Cành cây):_ Phép cộng/trừ trong phạm vi 10 (đúng 4/5 câu — tính toán rất chắc chắn).
     - ⭐ _Thử thách thông minh (Mức 3 - Ngôi sao):_ Bài toán đố có lời văn & tình huống tư duy (đúng 1/2 câu — con đang làm quen rất tốt).
   - **Nhật ký câu con làm chưa đúng:** Trực quan hóa danh sách câu sai kèm hình minh họa ngộ nghĩnh (quả táo, củ cà rốt, cành cây), giúp cha mẹ nắm bắt ngay con đang vướng ở đâu mà không tạo áp lực thành tích.
   - **Nút "Làm lại câu sai":** Bấm để con làm lại ngay các câu vừa nhầm lẫn trong một phiên chơi ngắn có bạn Nene động viên.
   - **Lời khuyên ấm áp từ bạn Nene:** Tóm tắt bằng tiếng Việt dịu êm: _"Bé Bo tính cộng rất cừ, Nene nhận thấy bé hơi vội khi gặp phép trừ 5 - 3, cha mẹ hãy cùng bé chơi màn hái cà rốt nhé!"_.
   - **Cấu hình cha mẹ (Màn 08):** Bật/tắt chế độ Vượt cấp (**Fast-track**) và quản lý thông tin gia đình. Phụ huynh cùng con theo dõi tiến độ, tuyệt đối không có chức năng nạp đề thi hay can thiệp vào kho game của Admin; không dùng dashboard web Next.js riêng biệt.

---

## 8. Kiến trúc Kỹ thuật & Hạ tầng Miễn phí

### 8.1 Ngăn xếp Công nghệ Chi tiết

**[v2.3]**

| Layer                               | Công nghệ                                                                            | Phạm vi                                                                                                                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Game Client (Trẻ em & Gia đình)** | Vite + Phaser 4.2.1 pinned (nguồn: https://phaser.io/download/archive)               | **Tựa game 2D thuần túy 100% Canvas:** Cổng vào, Chọn nhân vật, Bản đồ thế giới, Màn chơi, Sổ nhật ký; 100% icon và font chữ thiết kế riêng, không dùng icon HTML/SVG web |
| **Admin CMS (Quản trị viên)**       | Next.js + React + TypeScript + Tailwind CSS trên Vercel Hobby                        | **Web App hiện đại [Phase 2]:** Quản lý dữ liệu, kiểm tra OCR đề thi, duyệt/ẩn game, bảng điều khiển CMS                                                                  |
| **Game Review Canvas trong CMS**    | Phaser 4.2.1 nhúng trong Next.js                                                     | Chơi thử và kiểm tra chính xác 100% game feel & đồ họa như góc nhìn của bé [Phase 2]                                                                                      |
| **Styling**                         | Tailwind CSS cho Admin CMS; Texture Spritesheet & Canvas nội tại cho Game Client     | —                                                                                                                                                                         |
| **State Management**                | Phaser scene/models + shared services hiện có; Web state chọn theo nhu cầu CMS       | Zustand chưa có dependency, không claim đã dùng                                                                                                                           |
| **Validation**                      | Zod + TypeScript schemas chia sẻ dùng chung frontend/backend                         | —                                                                                                                                                                         |
| **Authentication**                  | Google OAuth qua Better Auth                                                         | Backend Route Handlers trong `apps/web` phục vụ từ Phase 1                                                                                                                |
| **Database**                        | Neon Postgres qua pg Pool                                                            | Phase 1 actual game_child_profiles/game_attempts/game_rewards/game_quest_rewards/game_deleted_profiles + Better Auth tables; content/catalog/exam mới thuộc Phase 2       |
| **Object Storage**                  | Cloudflare R2 (10 GB miễn phí, 0đ egress)                                            | Lưu tệp tạm thời cho OCR ở Phase 2 (xóa ngay sau khi duyệt)                                                                                                               |
| **Backend API**                     | Next.js Route Handlers trong `apps/web` kết nối Neon Postgres (hoạt động từ Phase 1) | Phục vụ Auth (`/api/auth/*`), Child Profile (`/api/child-profile`), Sync Attempts (`/api/learning/sync-attempts`) cho Game Client; Admin CMS UI mở rộng ở Phase 2         |
| **AI Engine**                       | Gemini API qua giao diện chuẩn LLMProvider                                           | **Chỉ** cho phân tích tài liệu và sinh nội dung offline ở Phase 2                                                                                                         |
| **TTS Tiếng Việt**                  | Default browser/Web Speech + visual help; natural/latency OPEN (02/10)               | Dynamic exact-text audio, bounded local/worker cache, Admin voice config revision                                                                                         |

---

### 8.2 Sơ đồ Kiến trúc Hệ thống

**[Cập nhật Kiến Trúc Ba Luồng Phân Kỳ Phase 1, Phase 2 & Phase 3]**

```
===============================================================================================
[LUỒNG 1 — PHASE 1 MVP: GAME CLIENT, OFFLINE CACHE & BACKEND ROUTE HANDLERS]
===============================================================================================

       ┌──────────────────────────────────────────────────────────┐
       │   PHASER 4.2.1 GAME CLIENT (Canvas 2D — apps/game)       │
       │   - Trải nghiệm Bé & Cha mẹ (10 màn tạo sẵn Rừng Số Học) │
       │   - Đăng nhập Google 1-chạm, Chọn nhân vật, Tủ đồ        │
       │   - Sổ Nhật Ký Thám Hiểm (Màn 07) & Nút "LÀM LẠI CÂU SAI"│
       └──────────────┬────────────────────────────▲──────────────┘
                      │ (Attempts Event Queue)     │ (Auth Token / Profile)
                      ▼                            │
       ┌─────────────────────────────┐             │
       │  BỘ NHỚ ĐỆM CLIENT OFFLINE  │             │
       │  - IndexedDB / LocalStorage │             │
       │  - Bé chơi tiếp khi mất net │             │
       └──────────────┬──────────────┘             │
                      │ (Batch sync khi có mạng)   │
                      ▼                            │
       ┌───────────────────────────────────────────┴──────────────┐
       │   BACKEND API & AUTH (Next.js Route Handlers — apps/web) │
       │   - /api/auth/* (Better Auth + Google OAuth)             │
       │   - /api/child-profile (Hồ sơ nhân vật Chibi của bé)     │
       │   - /api/learning/sync-attempts (Đồng bộ mẻ idempotent)  │
       └──────────────────────────────┬───────────────────────────┘
                                      │
                                      ▼
       ┌──────────────────────────────────────────────────────────┐
       │             DATABASE SERVERLESS (Neon Postgres)          │
       │   - Better Auth + game_child_profiles/game_attempts/ledgers  │
       └──────────────────────────────────────────────────────────┘

===============================================================================================
[LUỒNG 2 — PHASE 2: SCHOOL PLATFORM, AI OCR & ADMIN CMS QUẢN TRỊ KHO GAME]
===============================================================================================

       ┌──────────────────────────────────────────────────────────┐
       │             QUẢN TRỊ VIÊN — ADMIN (Phase 2)              │
       │   - Nạp tài liệu đề thi trường học (PDF / DOCX / Ảnh)    │
       └──────────────────────────────┬───────────────────────────┘
                                      │
                                      ▼
       ┌──────────────────────────────────────────────────────────┐
       │    CLOUDFLARE R2 OBJECT STORAGE (Bucket Private Tạm)     │
       └──────────────────────────────┬───────────────────────────┘
                                      │
                                      ▼
       ┌──────────────────────────────────────────────────────────┐
       │    AI VISION OCR & DETERMINISTIC VALIDATION PIPELINE     │
       │    - Gemini Vision OCR bóc tách câu hỏi & phân loại      │
       │    - Code TypeScript xác thực toán học đúng 100%         │
       └──────────────────────────────┬───────────────────────────┘
                                      │
                                      ▼
       ┌──────────────────────────────────────────────────────────┐
       │    ADMIN CMS WEB UI (Next.js 14 + Tailwind — apps/web)   │
       │    - Rà soát đối chiếu ảnh crop câu gốc tài liệu         │
       │    - Khung Review nhúng Phaser Canvas chơi thử 60 FPS    │
       │    - Sửa thông số / Xóa game lỗi / Tạo game thủ công     │
       │    - Nút DUYỆT XUẤT BẢN ('published') / TẠM ẨN ('hidden')│
       │    - LẬP TỨC XÓA VĨNH VIỄN FILE TÀI LIỆU NGUỒN KHỎI R2   │
       └──────────────────────────────┬───────────────────────────┘
                                      │
                                      ▼
       ┌──────────────────────────────────────────────────────────┐
       │    KHO GAME POSTGRES (Thêm nối tiếp / Soft-delete)       │
       │    - Màn chơi mới hiện lên Bản đồ Thế giới cho học sinh  │
       └──────────────────────────────────────────────────────────┘
```

**[LUỒNG 3 — PHASE 3: HOÀN THIỆN LỚP 1 TRÊN CÙNG KIẾN TRÚC]**

Phase 3 không tạo backend hoặc hệ thống đăng nhập mới. Đây là luồng mở rộng dữ liệu, asset, màn chơi và quản trị Grade 1 trên các thành phần đã hình thành ở Phase 1–2. Sáu vùng dùng cùng Game Client, API, kho blueprint và Admin CMS; khác nhau ở blueprint, prerequisite, asset pack và trạng thái tiến độ.

**Lịch sử Phase 3 review audit — 02/10/2026 (baseline đã được scope 04/10 và audit 3.A thay thế):** [Kế hoạch thực thi](phases/phase-03-grade1-expansion/implementation-plan.md), [64-row register](phases/phase-03-grade1-expansion/curriculum-level-map.md) và [screen inventory](phases/phase-03-grade1-expansion/screen-inventory.md) đã có; source/coverage/prerequisites/mechanic decisions vẫn pending. Giữ 10 seed thật (có cả shape/arithmetic/story), nf_009→03E và 03D practice-only; 3 selectable MVP avatars, 9 khóa; phone game landscape/portrait rotate-state; hints OFF, requirements ON; browser audio default 02/10. Không force Forest completed; không tạo catalog API thứ hai, không bank-publish→core-placement tự động. 03M/Unlock All/cinematic 3.5s là proposal. [Thông báo NXB 29/04/2026](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027) cho phép tiếp tục dùng sách in trước 2026 ngoài danh mục chỉnh sửa; không bắt buộc bản in mới 2026, vẫn xác minh nguồn/bài/trang thực tế.


```mermaid
flowchart LR
  ADMIN["Admin CMS — Phase 2 đã có\n16E tạo / 16A review / 16C edit / 16D publish / 17B quản lý"]
  CURRICULUM["Curriculum & Blueprint Catalog\n111 curated nodes — proposed 18/19/19/19/18/18\nBoss content is counted; explicit boss metadata drives map flag"]
  DB[("Neon Postgres\nblueprints + versions + publication + attempts")]
  API["Next.js Route Handlers\napps/web — Auth/profile/attempt sync; catalog contract được chốt trước Phase 3"]
  CLIENT["Phaser 4.2.1 Game Client\napps/game — cùng client, cùng scene/components"]
  MAP["02 World Map\n6 region nodes + progression states"]
  PATH["02 Region Level Path\n111 curated nodes; proposed 18/19/19/19/18/18"]
  MECHANIC["Gameplay catalog source exists; Founder QA pending\nBuild each island as a complete map/gameplay/animation slice"]
  RESULTS["04 / 04B / 05 / 07\nregion reward, retry sai, remediation, history"]
  ASSETS["Phase 3 approved asset packs\n5 region environments + mechanic/boss assets\nshared avatar/Nene/UI assets reused by manifest"]
  OFFLINE["IndexedDB + attempt queue\nplay/cache + idempotent sync"]

  ADMIN -->|author/review/edit/publish| CURRICULUM
  CURRICULUM --> DB
  API <-->|read published / write idempotent sync| DB
  API -->|published catalog| CLIENT
  CLIENT --> MAP --> PATH --> MECHANIC --> RESULTS
  ASSETS --> CLIENT
  RESULTS -->|attempt/progress event| OFFLINE
  OFFLINE -->|online batch sync| API
```

**Ranh giới kiến trúc Phase 3:**

- Admin tiếp tục là vai trò duy nhất tạo/sửa/xóa/ẩn/xuất bản nội dung. Client Bé/Cha mẹ chỉ đọc game đã publish, chơi và xem tiến độ.
- Phase 3 bổ sung 93 node cho 5 vùng ngoài Rừng Số Học và hoàn thiện tuyến curated 111 node (18 placement Rừng gồm bus `nf_018`); không tạo 110 scene/page. Mỗi level trỏ đến blueprint và mechanic template dùng chung.
- `02/world-overview` và `02/region-level-path?regionId=...` là hai view riêng, điều hướng tuần tự dưới screen ID/engine `02`: overview → enter vùng → path riêng của vùng → chọn level; path có nút back về overview. Availability/prerequisite và thứ tự node đến từ curriculum đã duyệt.
- Dữ liệu/asset đã cache cho phép hành trình chơi tiếp tục offline theo chính sách Phase 1. Khi có mạng, attempt/progress đồng bộ qua API hiện có và phải idempotent.
- Các màn Admin Phase 2 được mở rộng metadata/filter cho sáu vùng; không dựng CMS thứ hai. Chỉ thêm API/schema khi đối chiếu contract hiện có chứng minh cần thiết và được ghi trong thiết kế Phase 3.
- Chi tiết user journey và screen/state nằm trong [`FULL_SCREEN_FLOW.md`](FULL_SCREEN_FLOW.md); quy trình mockup → asset prompts → asset review → implementation nằm trong [`phases/phase-03-grade1-expansion/README.md`](phases/phase-03-grade1-expansion/README.md).

---

### 8.3 Giao Thức Sự Kiện & Đồng Bộ Ngoại Tuyến (Internal Event Pipeline & Offline Sync)

Source of actual `ChildProfile`/`LearningAttemptEvent`/practice contracts: `packages/shared-types/src/index.ts`, `practice.ts`, `profiles.ts`. Event IDs hiện có gồm run/question composites, không bắt UUIDv4; correct interaction enum là `compare_balance`, không `balance_scale`. Fields hiện có: childId, levelId/questionId/skillId, cognitiveLevel, runId/answer optional legacy, attemptNumber/isCorrect/timeSpentMs/hintsUsed/interactionType/errorType/timestamp và optional practice descriptor.

Client `services/api.ts` ghi IndexedDB/localStorage history/queues, flush qua session-owned API khi network/session sẵn; ACK giữ history và bỏ pending, profile generation ngăn cross-child stale response. Không có Background Sync Worker gửi attempts trong source; service worker generated bởi `offline-cache-plugin.mjs` cache shell/art, loại API khỏi cache. Forest asset warm readiness phải thật; missing assets giữ safe retry.

Phase 2 thêm version/mode/instance/run/assignment metadata, verified server answers/idempotency và typed preview bridge. Cached published catalog/assignment payload cần cache riêng versioned/owner namespace; không mặc định SW đã cache `/api/learning/catalog`. Preserve legacy v1 proofs/practice generator và explicit childId. Preview memory-only stores không hydrate player data hay production API writes. [Migration/offline contracts](phases/phase-02-admin-platform/implementation-plan.md#4-database-và-migration-đề-xuất).

---

### 8.4 Tiêu Chuẩn Tối Ưu Hiệu Năng Vận Hành & Bộ Nhớ (Performance & Memory Budget)

> **[BỔ SUNG v2.4 — Tiêu Chuẩn Bắt Buộc Cho Game Client & Web CMS]**
> Để đảm bảo sản phẩm hoạt động mượt mà, tải nhanh và vận hành ổn định trên mọi thiết bị:

#### 1. Game Client Phaser 4.2.1 (`apps/game`):

- **Tốc độ khung hình (Target Frame Rate):** Đạt ổn định **60 FPS** trên cả thiết bị di động và máy tính bảng phổ thông cấu hình thấp (Android tablet phổ thông, iPad đời cũ). Tỷ lệ rớt khung hình (dropped frames) $< 1\%$ trong các hoạt cảnh nảy co dãn đàn hồi Squash & Stretch hoặc hiệu ứng pháo hoa sao.
- **Atlas & Canvas:** Atlas tối đa2048×2048 khi profiling chứng minh lợi ích request/texture management. `Phaser.CANVAS` không áp dụng WebGL batching; không dùng25drawcalls làm tiêu chí chưa đo hoặc ép toàn kho vào atlas.
- **Ngân sách texture Canvas:** Mục tiêu decoded working set≤100MiB, ước lượng width×height×4 phải tách khỏi RAM thiết bị thực đo. Pin shared UI/active hero/overlay; chỉ release scene-only textures sau khi hết consumer, không remove mọi texture khi chuyển cảnh.
- **Chống allocation spikes:** Giữ UI tĩnh khi tương tác; pool bounded cho effects có hotspot được đo. Không ép pooling mọi sprite hoặc bỏ hiệu ứng/voice/reduced-motion để đạt FPS. Tránh tạo object không cần thiết trong update().
- **Độ trễ phản hồi chạm (Touch Latency):** Phản hồi xúc giác tức thì với độ trễ $\le 16\text{ms}$ (trong ngay frame tiếp theo).

#### 2. Phân Hệ Admin CMS (`apps/web` — Phase 2):

- **Tiêu chuẩn Core Web Vitals:** Đạt chuẩn Google Core Web Vitals khắt khe: LCP $\le 2.5\text{s}$, INP $\le 200\text{ms}$, CLS $\le 0.1$.
- **Tách gói & Nạp Bất Đồng Bộ (Code-splitting & Dynamic Imports):** Khung Canvas Review nhúng Phaser chỉ được tải khi Admin bấm mở tab chơi thử (`next/dynamic` với `ssr: false`), tuyệt đối không làm nặng bundle trang quản trị CMS chính.
- **Tối ưu hóa hình ảnh tài liệu & CMS:** 100% hình ảnh trên CMS sử dụng `next/image` với định dạng hiện đại tự động (**AVIF / WebP**), phục vụ kích thước responsive chính xác theo màn hình.

---

## 9. Mô hình Dữ liệu & Content Schemas

### 9.1 Các Thực thể Cốt lõi

| Actual table               | Contract                                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Better Auth-managed tables | Schema do `apps/web/scripts/migrate.mjs` gọi library migration, ID user/session theo Better Auth; không tự tạo users UUID song song              |
| `game_child_profiles`      | text child_id PK, parent_id auth user text, JSONB ChildProfile; tối đa 3 bởi transaction/advisory parent lock; guest_source_id import uniqueness |
| `game_attempts`            | event_id text PK, child_id FK, level_id/question_id/happened_at/event JSONB; history và event ACK                                                |
| `game_rewards`             | unique child_id/level_id, run_id; once-only base reward                                                                                          |
| `game_quest_rewards`       | unique child_id/quest_id, run_id; once-only accepted remediation                                                                                 |
| `game_deleted_profiles`    | child tombstones chống response/queue khôi phục slot đã xóa                                                                                      |

### 9.2 Schema Dữ liệu Tiến độ

```json
{
  "childId": "child_example",
  "parentId": "auth_user_example",
  "chosenAvatarId": "chibi_miu_cat",
  "nickname": "Miu",
  "currentWorld": "number_forest",
  "currentLevel": "nf_007",
  "completedLevels": ["nf_001", "nf_002"],
  "totalStars": 6,
  "totalAcorns": 0,
  "inventory": ["hat_straw_01"],
  "equippedItems": ["hat_straw_01"],
  "completedQuestIds": [],
  "isFastTrackEnabled": false,
  "createdAt": "2026-10-01T00:00:00Z",
  "updatedAt": "2026-10-01T00:00:00Z"
}
```

Ví dụ synthetic, không hồ sơ thật. FullName optional trong shared type, không trường Admin mặc định public. Cognitive/session reports derive từ history, không thêm sessionProgress/mastery vào profile. totalStars/totalAcorns là ví tiêu trong closet, không immutable exam score.

### 9.3 Thiết Kế Database Relational Schema Chi Tiết (PostgreSQL DDL)

**DDL authority:** `apps/web/src/lib/schema.sql` + Better Auth migration trong `apps/web/scripts/migrate.mjs`. Conceptual DDL users/children/learning_attempts/child_skill_mastery trước đây đã thay bằng mô tả source đúng; không chạy DDL cũ hoặc hardcode topic count 13.

Phase 2 proposed additive tables: blueprint/immutable versions, region catalogs/curriculum/placements, learning runs, admin membership/audit/ingestion/source inventory/outbox, exam versions/items/dispatches/assignments/runs/responses/rewards. Chi tiết keys/constraints/backfill/cutover/rollback trong [plan §4](phases/phase-02-admin-platform/implementation-plan.md#4-database-và-migration-đề-xuất); chưa tồn tại trong schema hiện tại.

Giữ text IDs nf_001…nf_010, archived seed v1/proofs/PracticeDescriptor v1; seed idempotent không ghi đè Admin revisions, không tăng tiền khi backfill. Content soft-delete/versioning không cascade history/wallet. Child deletion phải mở rộng FKs và owner queues; exam reward transaction row-lock cùng cosmetics để không mất inventory/equipment/spend. Source JSON chỉ fixture/bootstrap/archive generator sau cutover; mọi current runtime seed consumers phải migrate, không chỉ client catalog fetch.

Không đưa mastery 0–100 vào Phase2. SGK topic/edition/outcome/reference trạng thái unverified→verified, không dùng seed label thay verified source. Grade1 canonical six regions, core placements tách bank/exam.

---

## 10. Analytics — Sự kiện Game & Học tập

**[v2.3]**

**Sự kiện Game (Game Analytics — đo độ hấp dẫn):**

```
game_started | level_started | question_shown | answer_submitted
answer_correct | answer_wrong | hint_requested | level_completed | reward_unlocked
```

**Sự kiện Tiến độ Phụ huynh (Learning Analytics — đo mức độ nắm vững):**

```
topic_unlocked | fast_track_toggled | school_exam_started
school_exam_completed | remediation_quest_started
```

> **Nguyên tắc:** **Game Analytics** đo độ hấp dẫn; **Learning Analytics** đo xem bé có thực sự hiểu và nắm vững kiến thức toán.

> **[BỔ SUNG v2.4 — Mục P]** Phân biệt `answer_correctness`, `interaction_error`, `hint_use` và `abandonment` để tránh tính lỗi thao tác kéo thả là lỗi toán.

---

## 11. Phạm vi MVP & Tiêu chí Nghiệm thu

### 11.1 Phạm vi Phase 1 (Vertical Slice / MVP) — 100% Game Tạo Sẵn

**[v2.4 — Phân Định Phạm Vi Phase 1 vs Phase 2]**

- **Thế giới 1:** **Rừng Số Học (Number Forest)** với **10 màn chơi tạo sẵn (Pre-built curated games)** hoàn chỉnh chuẩn SGK Kết nối tri thức.
- **Loading đầu game:** `00C`, pack bootstrap tối thiểu, progress/ready thật và error/retry/cache an toàn trước landing; assets dùng chung xuyên Phase 3.
- **Màn hình chọn nhân vật:** **3 mẫu Chibi MVP chọn được + 9 thẻ khóa** và duy nhất **1 ô input** nhập tên hoặc biệt danh của bé kèm khay thẻ gợi ý 1-chạm (_Bin_, _Bé Bo_, _Bông_...).
- **Cơ chế mini-game cốt lõi:** Chạm & Đếm (Tap & Count), Kéo Thả (Drag & Drop), Cán Cân / Trục Số (Compare / Number Line).
- **Linh vật nene:** Đồng hành, hướng dẫn bằng giọng Việt/gợi ý sau 3 giây khi autoHints bật (mặc định OFF), requirements ON độc lập và biểu cảm ấm áp (không có tiếng phạt buzz).
- **Quy chuẩn 3 Mức độ nhận thức chuẩn Bộ GD&ĐT (Áp dụng trong MVP):** Toàn bộ 10 màn chơi tạo sẵn được gán nhãn cố định vào seed metadata (Mức 1: Chiếc lá, Mức 2: Cành cây, Mức 3: Ngôi sao) và hiển thị dịu êm trong Sổ nhật ký thám hiểm.
- **Cơ chế phục hồi học tập:** Nút to bản **"LÀM LẠI CÂU SAI"** và Màn luyện bổ trợ 3 phút (Remediation Quest) giúp con thử sức lại ngay với các câu vừa nhầm lẫn.
- **Lưu ý phạm vi:** **Không có tính năng tải tài liệu đề thi trường học (PDF/DOCX/ảnh) hay Admin CMS trong Phase 1.** Toàn bộ luồng này được chuyển sang **Phase 2**.

---

### 11.2 12 Tiêu chí Nghiệm thu Bắt buộc cho Phase 1 (MVP)

**[v2.4 — Đã Cập Nhật Theo Phân Kỳ Phase 1 / Phase 2]**

| #      | Tiêu chí Nghiệm thu Phase 1 (MVP)                                                                                                                                            |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**  | Bé mở game và bắt đầu chơi được ngay chỉ sau vài cú chạm đơn giản                                                                                                            |
| **2**  | Bé chơi liên tục ít nhất **5 phút** mà không gặp bất kỳ giao diện web/dashboard trắc nghiệm nào                                                                              |
| **3**  | Bé tự do chọn 1 trong **3 nhân vật Chibi MVP** (9 nhân vật khóa) và nhập tên/biệt danh dễ dàng qua 1 ô input                                                                 |
| **4**  | Mọi tương tác chạm đều có phản hồi nảy co dãn đàn hồi (Squash & Stretch) và hạt sáng sparkle                                                                                 |
| **5**  | Vùng chạm cảm ứng tương tác đạt tối thiểu **64px × 88px**                                                                                                                    |
| **6**  | Làm chưa đúng sẽ kích hoạt đường dẫn gợi ý nhẹ nhàng từ nene, không có âm thanh trừng phạt chát chúa                                                                         |
| **7**  | Khi autoHints bật, idle 3s có gợi ý/giọng Việt; defaults OFF, requirements ON độc lập; mute không tự bật hints                                                               |
| **8**  | Tiến độ và thành tích sao/quả sồi được lưu an toàn tại từng checkpoint, không mất khi tải lại trang                                                                          |
| **9**  | Sổ nhật ký hiển thị rõ ràng báo cáo theo **chuẩn 3 Mức độ nhận thức Bộ GD&ĐT dịu êm** (_Nhận biết nhanh nhạy_, _Tính toán vững vàng_, _Thử thách thông minh_) kèm số câu đạt |
| **10** | Toàn bộ 10 màn chơi tạo sẵn (Pre-built) được gán đúng nhãn 3 Mức độ nhận thức và vận hành trơn tru 60fps                                                                     |
| **11** | **100%** đáp án số học của game tạo sẵn được kiểm thực bởi logic code deterministic, không dựa vào AI real-time                                                              |
| **12** | Nút **"LÀM LẠI CÂU SAI"** gom đúng các câu bé làm chưa đúng trong phiên chơi để bé thử sức lại ngay cùng nene                                                                |

#### Tiêu chí Nghiệm thu Bổ sung Cho Phase 2 (Phân Hệ Nạp Đề & Admin CMS):

- Đề thi PDF/DOCX/ảnh tải lên được Gemini OCR bóc tách $N$ câu hỏi và chuyển hóa thành màn chơi thử thách.
- Màn hình Review độc lập cho phép Admin chơi thử trực tiếp trên Canvas trước khi xuất bản.
- Admin toàn quyền CRUD kho game, bật/tắt tạm ẩn (`hidden`) bảo toàn 100% điểm số lịch sử của học sinh.
- File nguồn PDF/DOCX/ảnh xóa vĩnh viễn khỏi Cloudflare R2 ngay khi Admin duyệt xuất bản.

---

## 12. Lộ trình Triển khai (Roadmap)

**Cập nhật Founder04/10/2026:** xác nhận Làng Cộng12 trạm mới theo [mô tả chi tiết](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md), tiếp tục từ asset mẫu av_005 và review trước code. Mốc111/18–19–19–19–18–18 dưới đây là phân bổ trước khi rút Cộng; nếu giữ các vùng khác như bảng cũ thì tổng kế hoạch là104 (18–12–19–19–18–18). Đây là phép đối chiếu số lượng, chưa chốt mapping chi tiết bốn đảo còn lại; không tự bù7 node. Source12 đang dang dở, không coi cập nhật scope là nghiệm thu gameplay.


**[v2.4 — Phân Định Minh Bạch Từng Phase & Bảng Thống Kê Master]**

> **⚠️ QUY TẮC BẢO TRÌ & CẬP NHẬT KẾ HOẠCH (PHASE MAINTENANCE RULE):**
> Bảng tổng hợp dưới đây là **nguồn chân lý duy nhất (Single Source of Truth)** cho toàn bộ phạm vi công việc, công nghệ, thành phẩm và ranh giới triển khai của từng Phase. Khi có bất kỳ sự thay đổi, điều chỉnh phân kỳ hoặc bổ sung tính năng nào trong quá trình phát triển, **bắt buộc phải cập nhật trực tiếp vào bảng thống kê này** để bảo đảm toàn bộ thành viên và các AI agent luôn tuân thủ đúng ranh giới cam kết.

### BẢNG THỐNG KÊ CHI TIẾT LỘ TRÌNH TỪNG PHASE (MASTER PHASE MATRIX)

**Phạm vi triển khai hiện tại:** ưu tiên hoàn tất Phase 1 (client chơi game Lớp 1), Phase 2 (Admin tạo/duyệt/quản trị nội dung Lớp 1), và Phase 3 (trò chơi bổ trợ Toán lớp 1, tạo hứng thú qua sáu vùng). Phase 4 (Lớp 2–5) vẫn là định hướng dài hạn nhưng được hoãn đến sau khi mục tiêu Lớp 1 hoàn tất. Hướng dẫn chia nhỏ mockup → assets → implementation nằm trong [`docs/phases/README.md`](phases/README.md). Với client Phase 1, hỗ trợ điện thoại là tiêu chí bắt buộc cho toàn bộ 23 màn/state (thêm 00C loading), không chỉ là co giãn canvas. Phase 1/3 plan asset consumers toàn phase, rồi lặp generate gap → review → code/run/Founder manual QA → sửa/accept từng màn theo [shared workflow](phases/shared-asset-screen-workflow.md); không tạo hết asset của phase trước code.

Phase 2 CMS phải lưu metadata đủ để Phase 3 dùng chung catalog: grade, một trong sáu Grade 1 regions, topic/skill, level/quest placement, mechanic template, learning objective, Mức 1/2/3, source provenance, validation, version và `draft/published/hidden/deleted` status. Admin là vai trò duy nhất có thể sửa/xuất bản; player chỉ đọc content đã publish. Chi tiết màn/field/filter nằm trong `docs/FULL_SCREEN_FLOW.md` và Phase 2 work packages.

|    Phase    | Tên Giai Đoạn                                                   | Mục Tiêu Trọng Tâm                                                                                                                                                                                                                                                                                                                | Phạm Vi Công Việc & Thành Phẩm Chi Tiết (Deliverables)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Thành Phần & Công Nghệ                                                                                                                                                                                                                         | Ranh Giới Bất Biến & Lưu Ý Nghiêm Ngặt (Non-Goals)                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                              Trạng Thái Hiện Tại                                              |
| :---------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-----------------------------------------------------------------------------------------------------------: |
| **Phase 0** | **Thiết Kế & Hạ Tầng Skill** _(Foundation & Skill Setup)_       | Thiết lập chuẩn mực mỹ thuật, khóa phiên bản kỹ năng nội bộ/ngoại vi, chuẩn bị monorepo và Golden References trước khi viết code logic.                                                                                                                                                                                           | • Khởi tạo Monorepo (`apps/game`, `apps/web`, `packages/*`).<br/>• Tạo 2 skill nội bộ: `.agents/skills/chibi-art-director/` và `.agents/skills/phaser-game-juice/`.<br/>• Khóa phiên bản kỹ năng: `docs/skills-lock.md` (khóa commit SHA cụ thể).<br/>• Thiết lập Art Bible, 5 màn benchmark và mẫu provenance (`docs/art-bible.md`). Đã hoàn tất 100% cả 4 sheet Golden References rời §N.1 trong `docs/ui-mockups/`.<br/>• Đồng bộ căn cứ pháp lý: Bộ SGK thống nhất toàn quốc "Kết nối tri thức với cuộc sống" theo **Quyết định 3588/QĐ-BGDĐT**.<br/>• Khóa dependency bằng `pnpm-lock.yaml`, xác nhận schema & seed 10 màn chơi Phase 1 (`scripts/validate-seed.cjs` đạt 10/10), thiết lập `tsconfig.json` và typecheck sạch 100%.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | • Cấu trúc Monorepo (pnpm workspace, Vite, Next.js, Phaser 4.2.1 pinned).<br/>• Git, Markdown Skills.<br/>• Định dạng JSON schemas chia sẻ (`packages/shared-types`).                                                                          | ❌ **CHƯA VIẾT CODE GAMEPLAY PHASE 1**.<br/>❌ Không tự ý gọi API LLM real-time.<br/>❌ Không nạp skill từ nguồn lạ ngoài `skills-lock.md`.                                                                                                                                                                                                                                                                                                                                                   | ✅ **HOÀN TẤT 100% — ĐÃ QUA CỔNG R.1** _(Đạt toàn diện cả hạ tầng kỹ thuật và trọn bộ 9/9 Golden References)_ |
| **Phase 1** | **Vertical Slice / Core Game MVP** _(100% Game Tạo Sẵn)_        | Xây dựng tựa game 2D Chibi đích thực 100% Canvas Phaser cho trẻ em & cha mẹ; baseline 10 level tạo sẵn đã được mở rộng thành 17 game thường + boss ở Rừng Số Học; đo lường năng lực 3 mức độ nhẹ nhàng, không áp lực.                                                                                                                                                  | • Màn 00C (loading đầu game: bootstrap nhỏ, progress thật, ready → 00A), 00A (Landing), 00B (Google OAuth), 01 (ba hero MVP/9 khóa, roster tối đa ba child profiles).<br/>• Màn 02 có hai map view riêng: overview sáu vùng rồi enter Rừng để mở path cuộn riêng. Path node count hiện lấy từ 18 placements, không giới hạn layout; boss được đánh dấu bằng `isBoss` flag trên node chuẩn.<br/>• 17 game thường và boss Rừng Số Học chạy bằng mechanic templates dùng chung; một path template và path segments tái sử dụng theo data, không cần page riêng cho mỗi level.<br/>• Các màn 03–08, 18, 20B–20D và phản hồi game feel theo đặc tả Flow; báo cáo 3 Mức độ; làm lại đúng câu sai.<br/>• Điện thoại portrait/landscape, tablet và desktop là mục tiêu nghiệm thu bắt buộc.<br/>• Plan consumers toàn phase, reuse canonical shared families, lặp gap asset/review/code/run/Founder QA từng màn; coverage tổng ở cuối.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | • **Game Client:** `apps/game` (Vite + Phaser 4.2.1 Canvas 2D).<br/>• **API/Auth:** Next.js Route Handlers trong `apps/web`, Better Auth/Google OAuth, Neon Postgres.<br/>• IndexedDB/offline-first và đồng bộ idempotent; Google TTS `vi-VN`. | ❌ Bé/phụ huynh không chỉnh sửa game content.<br/>❌ Không upload tài liệu/OCR/CMS trong Phase 1.<br/>❌ Không biến mỗi level thành một scene/layout riêng nếu chỉ khác data.<br/>❌ Client phải usable trên touch/mobile, không phụ thuộc hover.                                                                                                                                                                                                                                             |                              ✅ **DONE — Founder 01/10/2026; map/closet fixed**                               |
| **Phase 2** | **Admin CMS, School Ingestion & Exam Inbox**                    | Grade1 versioned bank/catalog + Admin publishing + exam assignment tới từng bé.                                                                                                                                                                                                                                                   | • 2.1 screen/contracts/mockups; 2.2 resources/fixtures; 2.3A migration/Admin MFA, B manual bank/catalog/preview, C worker OCR/finalization/purge, D learners/exam dispatch; 2.4 inbox/05A Path/reuse 03–03G + 04/04B; 2.5 regression/Founder QA.<br/>• Immutable versions/runs/first scores, legacy seed/offline compatibility, once-only rewards cùng closet wallet; bank tách core placements.<br/>• [Plan từ source](phases/phase-02-admin-platform/implementation-plan.md) và [inventory](phases/phase-02-admin-platform/screen-inventory.md).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | • apps/web Next/Better Auth/pg/Neon, private R2/configurable Gemini + worker Node/DB queue.<br/>• apps/game Phaser 4.2.1, shared-types/generator/validator/canonical art.                                                                      | Không mở 5 vùng/54 level Phase3, Grade2–5 hoặc 9 locked heroes; no parent content editor; no preview production writes; no browser autonomy.                                                                                                                                                                                                                                                                                                                                                  |                           🟡 **Plan draft để review; implementation chưa bắt đầu**                            |
| **Phase 3** | **Mở Rộng Trò Chơi Bổ Trợ Toán Lớp 1** | Hoàn thiện 111 level cốt lõi Lớp 1 và triển khai đủ sáu vùng theo prerequisite đã duyệt; là mốc hoàn tất phạm vi triển khai hiện tại sau Phase 1 map/client và Phase 2 Admin. Kiến trúc Phase 3 dùng lại Game Client, Route Handlers, Neon và Admin CMS; sơ đồ riêng tại §8.2, screen/state flow đầy đủ tại `FULL_SCREEN_FLOW.md`. | • Bổ sung 93 node cho năm đảo mới; giữ 18 placement Rừng, gồm bus `nf_018` và game Admin đã tạo. Làm từng đảo tuần tự, chốt mapping chi tiết của đảo hiện tại cùng map/path, animation mở đảo, assets và gameplay integration trước khi chuyển đảo kế.<br/>• Mỗi level có mục tiêu luyện vừa sức, nội dung đúng toán; mapping SGK (tập/chủ đề/bài/trang) chỉ ghi khi đã xác minh, không buộc phủ hết sách; có prerequisite, độ khó, Mức 1/2/3, blueprint, mechanic, validation, assets, remediation và Admin version/status.<br/>• Level cuối mỗi vùng hiện được quy hoạch là Boss Review, nằm trong số lượng level vùng, không cộng thêm 6 level; đánh dấu rõ bằng metadata `isBoss`.<br/>• Mở rộng Màn 02 bằng hai view bản đồ tuần tự: `world-overview` hiển thị sáu vùng, không có level nodes; bé enter một vùng đã mở rồi mới thấy `region-level-path` cuộn riêng, tạo node/path segment theo data và không giới hạn ở một số node cố định hoặc endpoint. Cờ boss hiển thị trên node chuẩn theo `isBoss`, không suy từ thứ tự. Mở/khóa theo prerequisite/progress. Nâng cấp đủ 17 preset/14 layout cũ và dựng 18 hồ sơ H–M (03M layout riêng); mỗi game có contract trước code.<br/>• Mở rộng `04`, `04B`, `05`, `07` cho badge/vùng, tiến độ sáu vùng, history và remediation đúng level; mở rộng metadata Admin để quản lý nội dung cả sáu vùng.<br/>• Quy trình: 3.A audit (đã xong) → 3.B gameplay/Admin source (đã triển khai, Founder QA pending) → tiếp tục 3.D/3.E theo vertical slice từng đảo, bắt đầu Làng Phép Cộng → 3.F tích hợp/QA cuối. Không chờ Founder thử toàn catalog để bắt đầu đảo đầu; không đánh dấu phần chưa xem là accepted. Với từng đảo, hoàn thiện mapping và screen inventory/flow → animation storyboard (kể cả lần đầu mở/đi vào đảo) → mockup → lặp asset gap/review và code theo từng màn/view. Founder manual acceptance vẫn là gate cho trạng thái phát hành. Coverage toàn phase audit ở cuối; file hướng dẫn từng work package ở `docs/phases/phase-03-grade1-expansion/`.<br/>• Tạo gap môi trường từng vùng khi màn hiện tại cần; reuse cả sáu landmark Phase 1 (năm vùng khóa chỉ đổi runtime state), cùng canonical frame/UI/actor/actions/token/props/nền cùng context và 00C loader từ shared registry. Mỗi animation phải map tới asset/frame hoặc Phaser component/tween được lập manifest; mockup chỉ tham khảo, không crop làm runtime asset. | • Client `apps/game` với map/level-path, mechanic templates và blueprint data.<br/>• Admin CMS/API `apps/web` + Postgres catalog/version/history.<br/>• Asset packs theo vùng; Google TTS/IndexedDB/offline sync.                              | ❌ Không làm 111 layout/scene tách biệt khi khác nhau ở dữ liệu.<br/>❌ Không cho trẻ/phụ huynh tạo, sửa, xóa hoặc xuất bản game.<br/>❌ Không làm Lớp 2–5 trước khi hoàn tất Lớp 1.<br/>❌ Không mở animation contract/mockup trước screen inventory/flow được duyệt; không mở asset generation trước animation contract và mockup được duyệt; không code màn hiện tại trước review asset của màn đó; không buộc asset/coverage toàn phase trước code màn đầu. Founder manual QA theo Rule 8. | ⏳ **3.A/3.B source hoàn tất; bắt đầu vertical slice Làng Phép Cộng; Founder QA pending** |
| **Phase 4** | **Mở Rộng Lớp 2 Đến Lớp 5** _(Multi-Grade Expansion)_           | Mở rộng nền tảng giáo dục cho toàn bộ cấp Tiểu học (Lớp 2, Lớp 3, Lớp 4, Lớp 5) bằng cách tái sử dụng Core Engine, Game Feel và Pipeline đã hoàn thiện.                                                                                                                                                                           | • Mở khóa 4 Hòn Đảo lớn trên Bản Đồ Thế Giới: Vương Quốc Lớp 2, Vương Quốc Lớp 3, Vương Quốc Lớp 4, Vương Quốc Lớp 5 (xóa bỏ làn mây mờ thần tiên).<br/>• Cập nhật Cây kỹ năng SGK Kết Nối Tri Thức cho các khối lớp tương ứng (phép nhân, chia, phân số, hình học nâng cao).<br/>• Bổ sung các cơ chế mini-game mới phù hợp lứa tuổi 8–11 tuổi (nhưng vẫn giữ phong cách Chibi Storybook ấm áp).<br/>• Hỗ trợ nghiên cứu tính năng Mastery 0–100 hoặc phân tích học lực sâu cho các lớp lớn khi có dữ liệu kiểm chứng.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | • Core Game Engine tái sử dụng (`packages/*`).<br/>• Multi-grade Curriculum Engine & Question Engine.<br/>• Postgres Database đa khối lớp.                                                                                                     | ❌ Giữ vững triết lý "Game đích thực, không áp lực", không biến thành phần mềm luyện thi căng thẳng.<br/>❌ Giữ nguyên kiến trúc client/admin phân định rõ ràng.                                                                                                                                                                                                                                                                                                                              |                                            ⏳ **Kế Hoạch Dài Hạn**                                            |

_(Cổng quyết định chi tiết xem tại [Phụ lục R](#r-roadmap-bổ-sung-cổng-quyết-định--dod))_

---

## 13. Ma trận Rủi ro & Quyết định Bảo lưu

**[v2.3]**

| Rủi ro                                  | Biện pháp giảm thiểu                                                                                                                                                                                                              |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Giao diện trông như app trắc nghiệm** | Triệt để tuân thủ Art-first, canvas tràn màn hình, không dùng skill web UI trong game canvas                                                                                                                                      |
| **AI sinh sai toán**                    | Deterministic code validation 100% trước khi lưu trữ                                                                                                                                                                              |
| **Quá nhiều chữ cho trẻ lớp 1**         | Zero-Text UI, giọng đọc tiếng Việt hỗ trợ toàn diện                                                                                                                                                                               |
| **Lệch chương trình trường**            | Chỉ dùng bộ SGK thống nhất toàn quốc "Kết nối tri thức với cuộc sống" theo Quyết định 3588/QĐ-BGDĐT; xác minh topic/lesson/page theo đúng ấn bản áp dụng và đối chiếu Yêu cầu cần đạt GDPT 2018 trước khi tuyên bố bao phủ đầy đủ |

---

## 14. Phụ lục Kỹ thuật & Tài liệu Kỹ năng Nội bộ

### Phụ lục A — Quy trình End-to-End Flow [Phase 2: Nền Tảng Nạp Đề & Admin CMS]

**[v2.3 & BỔ SUNG v2.4 — Ngày 29/09/2026: Admin Là Bên Duy Nhất Nạp Đề & Tạo Game]**

> **[LỘ TRÌNH TRIỂN KHAI: QUY TRÌNH NÀY THUỘC PHASE 2]**
> Đây là quy trình End-to-End áp dụng cho **Phase 2** (khi triển khai phân hệ Admin nạp tài liệu trường học, AI OCR và quản trị kho game). Trong **Phase 1 (MVP)**, hệ thống sử dụng **100% game tạo sẵn** (10 màn chơi cốt lõi Rừng Số Học nạp sẵn nhãn Mức 1/2/3); bé và cha mẹ cùng trải nghiệm trực tiếp trên Client Game 2D.

```
Trường học cung cấp tài liệu / đề thi / phiếu bài tập (PDF, DOCX, ảnh) [Phase 2]
          ↓
Admin tải lên CMS (lưu tạm thời vào Cloudflare R2 private) [Phase 2]
          ↓
Gemini OCR & Question Engine phân tích → tách N câu hỏi & phân loại dạng mini-game SGK [Phase 2]
          ↓
Code server kiểm tra toán học 100% → Admin đối chiếu ảnh gốc & Preview chơi thử trực tiếp [Phase 2]
          ↓
Admin duyệt xuất bản (hoặc tạm ẩn) → Hệ thống xóa file nguồn R2 ngay lập tức [Phase 2]
          ↓
Bank revisions được attach placement có chủ đích hoặc gom exam version/dispatch → assignments → inbox/Exam Path N items [Phase 2]
          ↓
Bé và Cha mẹ cùng xem kết quả trong Sổ Nhật Ký Thám Hiểm; có nút "Làm lại câu sai"
```

---

### Phụ lục B — North Star Statement

**[v2.3]**

> _"Xây dựng một tựa game phiêu lưu 2D ấm áp, nơi trẻ lớp 1 vừa rời mầm non tự tin học toán vì toán học giúp câu chuyện tiến triển, nhân vật lớn khôn và thế giới mở ra — trong khi nền tảng âm thầm đo lường chính xác năng lực thực tế của trẻ để cha mẹ luôn yên tâm đồng hành."_

---

### Phụ lục C — Cấu trúc Thư mục Monorepo

**[v2.3 & Cập nhật v2.4]**

```
math-for-kids/
├── .agents/
│   └── skills/
│       ├── chibi-art-director/
│       │   └── SKILL.md
│       └── phaser-game-juice/
│           └── SKILL.md
├── apps/
│   ├── web/           # Next.js: Backend API & Auth (Route Handlers) [Phase 1] & Admin CMS Web UI [Phase 2]
│   └── game/          # Vite + Phaser 4.2.1: Child & Parent Companion Game Canvas 2D [Phase 1 MVP]
├── packages/
│   └── shared-types/ # package hiện có; engine/AI/UI packages là ý tưởng chưa dựng
└── docs/
```

---

### Phụ lục D — Antigravity Bootstrap Brief

**[v2.3]**

> _"Bạn đang xây dựng Math for Kids, tựa game 2D Chibi đích thực cho học sinh Lớp 1 Việt Nam. Đây không phải một dashboard SaaS và không phải một bản demo AI trá hình. Hãy đọc các kỹ năng nội bộ tại `.agents/skills/`, tuân thủ nghiêm ngặt Style Bible và làm từng slice nhỏ có thể kiểm thử được ngay cùng trẻ em."_

---

### Phụ lục E — Art Prompt Template

**[v2.3]**

```
Dự án: Math for Kids / Game thiếu nhi Lớp 1 / 2D Storybook Chibi
Tham chiếu vàng: [nene_MASTER] [WORLD_MASTER] [OBJECT_MASTER]
Đối tượng: [asset_id] trên nền trong suốt (transparent PNG)
Bắt buộc: Tỷ lệ Chibi 1:2, viền sô-cô-la mềm #5C3D2E dày 3px, bảng màu ấm Pastel
Chặn triệt để: 3D render, photorealistic, CGI, bóng nhựa, neon glow,
               khung card UI, chữ nhảm nhí, số 7 gạch ngang kiểu Âu
```

---

### Phụ lục F — Cấu hình TTS Tiếng Việt

> **Policy hiện hành — Founder 02/10/2026:** browser/Web Speech mặc định, giọng tùy browser/thiết bị để ưu tiên phản hồi ngay. Natural tiếng Việt + phản hồi tức thì chưa giải được: [AUDIO-001 OPEN](phases/phase-02-admin-platform/open-issues.md#audio-001). Source Edge OFF/browser ON; config DB/deployment chưa kiểm. Các mô tả chain/benchmark bên dưới là lịch sử nghiên cứu; không phải SLA hoặc policy mặc định mới. Trang Admin audio đã dựng tạm và được restyle trong plan Admin, không tự đổi provider/runtime.

**Founder chốt & triển khai 01/10/2026:**

- Tầng1 `pnnbao97/VieNeu-TTS` v3 Turbo ONNX fp32, worker Python chạy lâu dài với model/codec pinned; tầng2 `rany2/edge-tts`; tầng3 browser tiếng Việt đã nghe/duyệt nếu thiết bị có đúng giọng.
- Câu đọc lấy từ question instance thực tế, kể cả Chơi lại sinh câu mới. Chuẩn hóa phép toán không suy diễn đáp án; cache identity theo text/provider/model/voice/settings và policy revision. Không tạo video/ghi âm đề seed cố định. Chuẩn bị audio từ đầu câu, gợi ý vẫn theo timer3s/autoHints đã duyệt.
- WebAudio unlock từ gesture, decode bounded/reuse, cancel stale narration khi đổi câu/màn; offline dùng cache local/browser phù hợp hoặc visual help. Chuyển cảnh không chờ TTS.
- Web Admin `/settings/voice` cung cấp catalog/preview/draft/publish/rollback; roleadmin ghi cấu hình versioned/audit vào DB. Game nhận public config API, không chứa host/token. ENV chỉ host và token server-side; không hardcode người đọc trong scene. Default policy là fallback khi chưa có cấu hình publish.
- Đo local 3 câu mới Trúc Ly 0.48–1.30s; cache worker <1ms, không phải cam kết trên điện thoại/deploy. Hạ tầng hosting không mặc nhiên miễn phí, Edge không có SLA. [Plan & báo cáo](phases/phase-02-admin-platform/mobile-voice-implementation-report.md), [setup](../SETUP_AND_DEPLOYMENT.md#vietnamese-voice-worker).

---

### Phụ lục G — Ma trận Hạ tầng Miễn phí

**[v2.3]**

| Dịch vụ          | Gói/Tier                                  | Ghi chú                                 |
| ---------------- | ----------------------------------------- | --------------------------------------- |
| **Web & API**    | Vercel Hobby                              | Miễn phí cho dự án phi thương mại       |
| **Database**     | Neon Postgres (Free Serverless)           | —                                       |
| **Lưu trữ file** | Cloudflare R2 (10 GB miễn phí, 0đ egress) | —                                       |
| **AI Engine**    | Gemini API                                | Chỉ chạy offline batch jobs, có caching |
| **Xác thực**     | Google OAuth                              | —                                       |

---

### Phụ lục H — Danh mục Tham khảo Kỹ năng GitHub

**[v2.3]**

| Skill                            | Kho GitHub                                    | Phạm vi                               |
| -------------------------------- | --------------------------------------------- | ------------------------------------- |
| Game Image Generation            | `Yuki001/game-dev-skills`                     | Tạo asset game                        |
| Game Asset Pipeline              | `gamedev-skills/awesome-gamedev-agent-skills` | Pipeline asset game đa engine         |
| Game Design (catalog)            | `Moamen-R/Antigravity-Agent-Skills`           | Catalog discovery                     |
| Web UI (Chỉ Admin CMS [Phase 2]) | `admin-cms-ui-ux` local                       | UI/UX web Admin (Tailwind v3 hiện có) |

> **[BỔ SUNG v2.4 — ĐÃ XÁC MINH]** Toàn bộ các repo trên đã được rà soát và xác minh trực tuyến tại [Mục T](#t-nguồn-tham-khảo-kỹ-thuật--căn-cứ-pháp-lý-đã-hoàn-tất-xác-minh) và khóa thông số trong `docs/skills-lock.md`.

---

### Phụ lục I — Skill Nội bộ: chibi-art-director

**[v2.3]** — Toàn văn file `.agents/skills/chibi-art-director/SKILL.md`

```markdown
# Chibi Art Director Skill - Math for Kids

You are the Lead 2D Art Director for "Math for Kids" - a premium 2D Chibi
educational game for Vietnamese Grade 1 children.
Your sole mission is to ensure absolute visual consistency and prevent
the "cheap AI-generated look".

## 1. Style Bible Core Rules

- **Proportions:** Chibi 1:2 head-to-body ratio. Oversized expressive head,
  short cute limbs, large expressive eyes.
- **Outline:** Soft chocolate brown (`#5C3D2E`), 3px to 4px thickness.
  NEVER use harsh pure black outlines.
- **Color Palette:** Warm storybook pastel palette:
  - Base warm cream: `#FFF8EE`
  - Pastel Orange: `#FF9F1C`
  - Mint Teal: `#2EC4B6`
  - Strawberry Red: `#E71D36`
  - Soft Sky Blue: `#A2D2FF`
  - Butter Yellow: `#FFE49E`
- **Lighting:** Soft ambient matte lighting, clean cell-shading with at most
  2 shadow tones. No glossy specular 3D highlights.

## 2. Hard Anti-AI Look Negative Prompts

Every image generation prompt MUST include these negative prompts:

`3D render, photorealistic, realistic child face, CGI, shiny plastic, gloss,
neon glow, dark gritty atmosphere, black stroke outlines, SaaS dashboard,
floating UI cards, thin wireframe icons, distorted hands, text watermark,
gibberish letters, European number glyphs with crossed 7`

## 3. Asset Normalization & Delivery Rules

- Never generate a full game screen in a single prompt.
- Always generate isolated assets on transparent PNG backgrounds.
- Asset categories:
  1. Characters & Avatars (12 presets + nene mascot)
  2. Parallax Background Layers (Sky, Far Hills, Mid Trees, Ground)
  3. Interactive Tokens (Apples, Acorns, Stars, Stepping Stones, Number Blocks)
  4. Diegetic UI Props (Wooden signboards, Rope counters, Leaf pause buttons)
- Export all sprites to FreeTexPacker / TexturePacker JSON format
  for seamless loading into Phaser 4.
```

---

### Phụ lục J — Skill Nội bộ: phaser-game-juice

**[v2.3]** — Toàn văn file `.agents/skills/phaser-game-juice/SKILL.md`

```markdown
# Phaser Game Juice & Feel Skill - Math for Kids

You are the Senior Game Feel & Gameplay Programmer for "Math for Kids" in Phaser 4.
Children aged 5-7 need tactile, responsive, delightful micro-interactions
to stay engaged without frustration.

## 1. Touch Hitbox Standard

- Every interactive element MUST have an input hitbox of AT LEAST 64px x 88px
  (ideal 80px x 80px).
- Use `gameObject.input.hitArea` padding if the visual sprite is small.

## 2. Physics & Tween "Juice" Standards

### On Touch/Tap — Squash & Stretch feedback:
```

```javascript
scene.tweens.add({
  targets: sprite,
  scaleX: 1.15,
  scaleY: 0.85,
  duration: 120,
  yoyo: true,
  ease: "Back.easeOut",
});
```

```markdown
### On Correct Drop (Magnetic Snap):

- Smooth interpolation to target position (`distance < 50px -> snap`).
- Emit sparkle particles (`scene.add.particles('star_sparkle')`).
- Play cheerful chord chime audio (`pop_correct.mp3`).
- Mascot nene triggers `celebrate` animation state.

### On Wrong Action:

- Gentle shake tween (`x: '+-8px'`, duration: 80, repeat: 2).
- Soft "bloop" sound (`soft_retry.mp3`). NEVER use harsh buzzers.
- Mascot nene tilts head with gentle thinking pose.

## 3. Vietnamese Audio Guidance & Idle Voice Timer

If no child interaction occurs for **3.0 seconds**:

1. Highlight interactive objects with a pulsing glow tween.
2. Mascot nene waves hand.
3. Automatically play corresponding pre-rendered Google Cloud TTS audio
   prompt in Vietnamese.
```

---

### Phụ lục K — Đặc tả 12 Nhân vật Chibi Khởi đầu

**[v2.3]**

| #   | Tên                         | Đặc tả chi tiết                                                                                            | Tính cách                                |
| --- | --------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 1   | **Bé Bo Siêu Nhân Tí Hon**  | Tóc đen vuốt nhẹ, áo choàng đỏ năng động, huy hiệu ngôi sao vàng                                           | Tự tin, thích phiêu lưu khám phá         |
| 2   | **Bé Miu Tai Mèo**          | Tóc hai bím màu hạt dẻ, băng đô tai mèo hồng, váy yếm cam pastel                                           | Nhanh nhẹn, tinh nghịch                  |
| 3   | **Bé Khủng Long Xanh Dino** | Bộ jumpsuit hình chú khủng long con màu xanh lá mạ, đuôi lắc lư theo nhịp bước chân                        | Ngộ nghĩnh, yêu thiên nhiên              |
| 4   | **Bé Thỏ Bông Mimi**        | Tai thỏ trắng mềm mại, váy hoa nhí hồng pastel, hai má hồng đào tròn xoe                                   | Dịu dàng, cẩn thận                       |
| 5   | **Bé Gấu Trúc Trúc Trúc**   | Mũ len hình đầu gấu trúc, áo len sọc đen trắng, ôm một nhánh tre nhồi bông nhỏ                             | Kiên trì, điềm tĩnh                      |
| 6   | **Bé Dưa Hấu Tít**          | Áo thun sọc dưa hấu xanh đỏ, nụ cười híp mí đáng yêu                                                       | Luôn tràn đầy năng lượng                 |
| 7   | **Bé Cáo Đỏ Lém Lỉnh**      | Tai cáo lông xù màu cam nhạt, áo choàng vàng ấm, mắt sáng lanh lợi                                         | Thông minh, thích giải đố                |
| 8   | **Bé Phi Hành Gia Nhí**     | Bộ đồ du hành vũ trụ màu bạc viền xanh ngọc, mũ kính tròn trong suốt để lộ khuôn mặt tươi cười             | Ước mơ khám phá các vì sao số học        |
| 9   | **Bé Phù Thủy Nhỏ Luna**    | Mũ chóp phù thủy màu tím thẫm điểm sao vàng, tay cầm que đũa thần kẹo ngọt biến hóa ra các con số lấp lánh | —                                        |
| 10  | **Bé Cừu Bông Mây Mây**     | Áo khoác lông cừu bồng bềnh như đám mây trắng                                                              | Hiền hòa, dễ mến                         |
| 11  | **Bé Hổ Vằn Dũng Cảm**      | Băng đô tai hổ sọc vàng cam, bước đi hiên ngang                                                            | Không bao giờ sợ hãi trước phép tính khó |
| 12  | **Bé Rồng Con Tí Nị**       | Cặp sừng rồng nhỏ màu ngọc bích, đôi cánh nhỏ xinh sau lưng vỗ nhè nhẹ khi giải đúng bài toán              | —                                        |

---

## PHỤ LỤC BỔ SUNG v2.4

> **Bản rà soát và bổ sung ngày 29/09/2026.** Toàn bộ nội dung v2.3 được giữ lại. Phụ lục này cụ thể hóa các quyết định còn thiếu và làm rõ những điểm cần xác minh trước khi triển khai.
>
> **Nếu có khác biệt**, phần bổ sung này được ưu tiên về quy trình, nguồn tham khảo và tiêu chí nghiệm thu; các mô tả sản phẩm gốc vẫn được giữ để không mất chi tiết.
>
> ⚠️ **Các nội dung trong phụ lục này đã được Founder chính thức phê duyệt và chốt toàn bộ vào quy chuẩn sản xuất trước khi bắt đầu Phase 1.**

---

### L. Kết luận rà soát & Quyết định cần khóa

**[BỔ SUNG v2.4]**

Plan đã có nền tảng tốt: game 2D kể chuyện, art bible Chibi, quy tắc tránh giao diện dashboard, hai skill nội bộ, game feel, hitbox lớn, đọc tiếng Việt, cùng module nạp PDF/DOCX/ảnh để tạo chế độ kiểm tra. Tuy vậy, tài liệu hiện **mô tả ý tưởng tốt hơn là hợp đồng sản xuất có thể kiểm chứng**.

**4 nguyên tắc chốt của v2.4:**

1. **Giữ game trẻ em & phụ huynh trong Phaser Canvas 2D.** Trải nghiệm của bé và phụ huynh (Sổ Nhật Ký Thám Hiểm) nằm 100% trong Canvas 2D của Game Client (`apps/game`). Phân hệ `apps/web` đảm nhận vai trò Backend API & Auth (Next.js Route Handlers: `/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts` + Better Auth + Neon Postgres) từ Phase 1; giao diện web (Next.js + Tailwind) chỉ áp dụng riêng cho phân hệ Admin CMS trong Phase 2 (`apps/web`); không tạo dashboard phụ huynh riêng và không dùng thư viện dashboard để dựng giao diện trong canvas. Bé và phụ huynh tuyệt đối không sửa nội dung game; sau khi AI nhận xét, bé chỉ làm lại câu sai.
2. **Không coi prompt đẹp hoặc ảnh mẫu đẹp là bằng chứng sản phẩm đã đẹp.** Art phải được duyệt ở kích thước thật, trong cảnh chơi, trên thiết bị mục tiêu và qua nhiều trạng thái animation.
3. **Chế độ đề trường học là bài luyện mô phỏng [Phase 2].** Không gọi đó là đề chính thức, không tuyên bố tương đương chuẩn chấm của trường nếu không có rubric/đáp án được Admin xác nhận.
4. **Bảo mật dữ liệu tài liệu nạp vào (Phase 2):** Chỉ Admin mới có quyền nạp tài liệu trường học; file gốc trên Cloudflare R2 tự động xóa vĩnh viễn ngay lập tức sau khi duyệt xuất bản; phụ huynh và học sinh hoàn toàn không tải tài liệu lên hệ thống.

---

### M. Skill GitHub & Quy trình Thiết kế có thể Thực thi

#### M.1 Hiện trạng trong v2.3

**[BỔ SUNG v2.4]**

V2.3 đã có Phụ lục H liệt kê 4 kho GitHub, Phụ lục I chứa skill `chibi-art-director` và Phụ lục J chứa skill `phaser-game-juice`. Tuy nhiên, danh mục GitHub chưa chỉ định skill cụ thể, phiên bản/commit, giấy phép, đường dẫn cài đặt hoặc tương thích Phaser 4 và Antigravity. **Đưa link vào danh mục không tự động có nghĩa Antigravity đã cài hoặc sẽ nạp skill đó.**

#### M.2 Bộ Skill Khuyến nghị theo Phạm vi

**[BỔ SUNG v2.4]**

| Phạm vi                        | Kho khuyến nghị                                                                                                        | Lưu ý                                                                                                                                          |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Art pipeline**               | `Yuki001/game-dev-skills` — đặc biệt `game-image-generation-rules`                                                     | Chọn lọc quy trình tạo/kiểm tra/sửa/đóng gói asset; không kéo nguyên toàn bộ skill 3D                                                          |
| **Game art & UX đa engine**    | `gamedev-skills/awesome-gamedev-agent-skills` — skills: `create-game-assets`, `game-ui-ux`, `game-feel`, `phaser-core` | Kho ghi nhận Phaser 4.2 cho `phaser-core`; **phải** đối chiếu phiên bản lockfile và docs Phaser trước khi làm theo ví dụ                       |
| **Web UI Admin CMS [Phase 2]** | `admin-cms-ui-ux` local                                                                                                | Chỉ dùng cho Admin CMS (`apps/web`), typography, responsive layout web; **tuyệt đối không dùng** cho game HUD, Sổ Nhật Ký hay cảnh chơi Phaser |
| **Catalog discovery**          | `sickn33/antigravity-awesome-skills` hoặc `Moamen-R/Antigravity-Agent-Skills`                                          | Chỉ tìm skill nhiệm vụ cụ thể; không cài cả thư viện lớn vào MVP                                                                               |
| **Skill tự viết dự án**        | `.agents/skills/chibi-art-director` và `.agents/skills/phaser-game-juice`                                              | **Nguồn quyết định** cho Nene, phong cách Việt Nam, trải nghiệm. Skill bên ngoài chỉ bổ sung quy trình                                         |

#### M.3 Cài đặt, Khóa Phiên bản và Kiểm tra Skill

**[BỔ SUNG v2.4]**

1. **Tạo `skills-lock.md`** trong Phase 0: tên skill, URL kho, thư mục/file được dùng, phiên bản hoặc commit SHA, license, ngày rà soát, mục đích, phạm vi không áp dụng, skill nội bộ nào có quyền quyết định khi có xung đột.
2. **Chỉ sao chép các `SKILL.md`** cùng reference/script cần thiết vào thư mục dự án. Không để agent tải và thực thi script từ URL tùy ý.
3. **Đặt router/workspace rule:** yêu cầu art gọi `chibi-art-director` + `create-game-assets`; yêu cầu scene/HUD gọi `game-ui-ux` + Phaser 4 skill; yêu cầu Admin CMS web gọi `admin-cms-ui-ux` local; `ui-ux-pro-max` tham khảo tùy chọn, chưa cài local.
4. **Khi nâng Phaser:** phân biệt skill nhắm Phaser 3 vs Phaser 4. Không dùng ví dụ API Phaser 3 trong code Phaser 4.
5. **Smoke test skill:** agent phải tìm thấy file, nêu đúng phạm vi, tạo mẫu nhỏ, không tự cài thư viện ngoài danh sách cho phép, và qua review thủ công.

**Điều kiện đầu ra Phase 0:**

- `skills-lock.md` đầy đủ
- `router/AGENTS.md` hoặc quy tắc Antigravity tương đương
- 2 skill nội bộ đầy đủ trong workspace
- Bộ skill ngoài đã chọn có nguồn và phiên bản
- Kết quả smoke test lưu trong `docs/agent-skill-validation.md`

---

### N. Art Direction & UI/UX: Tiêu chuẩn Nghiệm thu

#### N.1 Art Bible cần bổ sung

**[BỔ SUNG v2.4]**

- Chốt khung hình thiết kế gốc (ví dụ 16:9 cho tablet/desktop), vùng an toàn, độ phân giải logic, cách crop/letterbox, pixel density và ngân sách texture. Không để AI tự quyết định tỷ lệ asset.
- Ghi rõ ngôn ngữ hình khối (tròn, hữu cơ, ít góc nhọn), phối cảnh, hướng sáng, độ dày viền theo kích thước hiển thị, chất liệu (giấy/vải/gỗ/sáp màu), độ tương phản tiền cảnh-hậu cảnh, mật độ chi tiết, biểu cảm và quy tắc bóng. **Các quy tắc này phải có ví dụ đúng/sai bằng ảnh.**
- Tạo Golden References do người duyệt chốt: Nene turnaround (trước/nghiêng/sau), bảng biểu cảm, nhân vật người chơi, một bộ props, một mảng nền và một màn hình gameplay mẫu. Tất cả asset mới phải so trực tiếp với bộ này.
- Bảng nhân vật theo silhouette, bảng màu riêng, gương mặt, trang phục và phụ kiện; phân biệt 12 nhân vật cả ở thumbnail nhỏ và khi chuyển động. Không để sinh lại nhân vật từ prompt làm thay đổi khuôn mặt/tỷ lệ/màu áo/phụ kiện.
- Mỗi asset phải có metadata: `asset_id`, prompt/version, nguồn (vẽ tay/AI/stock), model/công cụ, người duyệt, license, kích thước, alpha, pivot/anchor, frame rate và file gốc có thể sửa.
- Tách asset "nguyên liệu" khỏi asset đã compositing. Số, dấu toán, chữ tiếng Việt phải được render bằng font/asset đã kiểm duyệt, **không sinh chữ trực tiếp trong hình AI**.

#### N.2 Hệ thống UI trong Game

**[BỔ SUNG v2.4]**

- Chia lớp rõ ràng: world art (cảnh) → diegetic controls (biển chỉ đường/đồ vật) → overlay tối thiểu (tạm dừng, âm lượng, thoát). Mỗi overlay phải có lý do, thời điểm hiện, cách đóng và trạng thái focus/touch rõ ràng.
- Mỗi màn chơi chỉ có một mục tiêu nhìn thấy được. Không dựa riêng vào màu sắc để mã hóa đáp án.
- Đặt thang UI tokens riêng cho game: màu vai trò (nền, tương tác, thành công, chú ý nhẹ), cỡ số, viền, bóng, khoảng cách, thời lượng chuyển động và âm lượng.
- Hitbox 64×88 px là ngưỡng thiết kế ban đầu, không phải bảo đảm đủ trên mọi DPI. Làm thử trên tablet/điện thoại mục tiêu với tay trẻ.
- Tạo đủ trạng thái cho mọi phần tử: bình thường, được gợi ý, đang chạm/kéo, được thả đúng, chưa đúng, khóa/chưa mở, loading và lỗi.
- Điều khiển cho người lớn: giọng đọc, nhạc, hiệu ứng, giảm chuyển động/nhấp nháy, độ tương phản và chế độ không hẹn giờ.

#### N.3 Chống "UI generate" bằng Quy trình Review

**[BỔ SUNG v2.4]**

1. Agent lập brief cho một màn hình cụ thể trước; **chưa sinh ảnh full-screen trước khi các khối chính được duyệt**.
2. Kiểm kê tất cả màn/state/animation/viewport trước generation, lập canonical family registry và consumers. Với từng màn/view, chỉ tạo/review gap asset, rồi dựng màn đó bằng code Phaser/scene graph, chạy server cho Founder manual xem, sửa/accept trước màn kế tiếp; không tạo hết asset toàn phase trước code. Typography, con số, đáp án, nội dung đề và vùng touch là phần UI có cấu trúc, không phải chữ vẽ dính trong raster.
3. Review từng family/batch bên cạnh canonical siblings và màn runtime ở đúng kích thước hiển thị; Founder manual test theo Rule 8. Cuối phase mới audit toàn bộ asset/animation/screen/flow coverage, không dùng coverage toàn phase làm điều kiện bắt đầu code màn đầu.
4. Duyệt không chỉ bằng "đẹp": mỗi màn cần qua **art-direction gate** và **kid usability gate**.
5. **Benchmark "không giống UI sinh tự động":** tối thiểu **5 màn hoàn chỉnh** (chọn nhân vật, bản đồ, gameplay đếm, kéo-thả, kết quả) phải dùng art đã duyệt.

**Tiêu chí duyệt art/UI:**

| Tiêu chí                      | Yêu cầu                                                                       |
| ----------------------------- | ----------------------------------------------------------------------------- |
| Nội dung chữ/số               | 100% đã xác minh                                                              |
| Chữ giả/watermark trong asset | 0                                                                             |
| Màu/nhân dạng nhân vật        | Không sai giữa các cảnh                                                       |
| Hit target                    | Đo được trên thiết bị mục tiêu                                                |
| Usability test                | 5/5 trẻ thử nghiệm có thể bắt đầu nhiệm vụ mẫu với tối đa 1 lời nhắc âm thanh |
| Điều khiển phụ huynh          | Tắt tiếng và tạm dừng được                                                    |
| Baseline                      | Ảnh chụp scene đã duyệt lưu trong repo để so sánh                             |
| Ngân sách hiệu năng asset     | Đạt chuẩn dung lượng, kích thước và định dạng theo Mục N.4                    |

**Canonical art xuyên Phase 1/3:** Ảnh trong ui-mockups và mockups phase chỉ tham khảo style/layout/mood, không khóa phiên bản khung avatar/nút/nhân vật/token/background. Art Bible + đặc tả identity + approved model/family/manifest quyết định runtime. Reuse đúng assetId/file/action cho phần dùng chung, lưu một lần tại apps/game/public/assets/shared/; phase manifests tham chiếu ID/path/revision. Background có thể generate mới không cần giống chi tiết ảnh; cùng context/camera dùng chung, khác context/responsive cần variant có lý do. Animation mới sinh từ model đã duyệt và cùng canvas/anchor/baseline/timing. Chi tiết tại [shared workflow](phases/shared-asset-screen-workflow.md).

#### N.4 Tiêu Chuẩn Kỹ Thuật Tối Ưu Hóa Hình Ảnh, Kích Thước & Dung Lượng (Asset Performance Budget)

**[BỔ SUNG v2.4]**

**Đối chiếu source 01/10/2026:** runtime `Phaser.CANVAS`; 147 PNG canonical132,35 MiB giữ nguyên. Derivative lossless85,19 MiB; boot+landing13,48→8,00 MiB. Founder đã duyệt [plan tối ưu](phases/phase-02-admin-platform/performance-optimization-plan.md); [báo cáo triển khai](phases/phase-02-admin-platform/performance-implementation-report.md) ghi Query/SW/SQL/history/closet, tests PASS và manual gates. Chưa chứng minh đạt toàn bộ budget/FPS bên dưới. Phase1 vẫn DONE theo Founder; chưa deploy gói tối ưu.

Mục tiêu vận hành **60 FPS** và giảm bytes/decode trên thiết bị học sinh; cần đo cùng thiết bị/mạng trước và sau:

- **Định dạng tối ưu (Formats):**
  - _Sprites & Tokens:_ Ưu tiên pilot **lossless WebP alpha/lossless PNG optimization** từ production originals. Bytes savings/decode phải đo, không cam kết 40–60%. Lossy chỉ sau visual review giữ viền sô-cô-la `#5C3D2E`, alpha và màu đã duyệt.
  - _Background Layers:_ Chọn WebP/PNG theo kết quả pilot; không đổi composition/parallax đã nghiệm thu để đạt tỷ lệ nén giả định.
  - _Web CMS:_ Cân nhắc `next/image` cho media phù hợp; document source review/private signed assets phải giữ quyền truy cập và policy xóa nguồn, không cache công khai tùy tiện.
- **Kích thước Native và frame/anchor:**
  - Native size dựa trên kích thước hiển thị **lớn nhất của mọi consumer**, không chỉ một màn gameplay. Closet actor hiện hiển thị lớn hơn ví dụ 128×192; không ép toàn bộ heroes xuống 256×384.
  - Sheet/rig resize hoặc trim phải migrate frame rect, origin, anchor, animation và fit cùng revision; bảo toàn 48 closet fits/variants đã nghiệm thu. `contentFrame` không giảm decoded memory của ảnh nguồn.
  - Token/UI nhỏ cần tránh native quá lớn, giữ hitbox $\ge64×88\text{px}$ và artwork đủ nét theo màn dùng. Tranh nền thường 1920×1080; panoramic path 2880×1080 phục vụ scroll, không resize về 1920 vô điều kiện.
- **Đóng gói Texture Atlas (Spritesheet Packing):**
  - Giữ giới hạn dự án **tối đa 2048×2048**, không dùng atlas4096. Quyết định nhóm atlas trong plan mới cần Founder review; pilot giảm request/management, tránh ép tải cả nhóm không cần hoặc tăng transparent padding.
  - Game Canvas không có WebGL batching; target 15–25 WebGL draw calls không phải chỉ số nghiệm thu renderer hiện tại. Đo frame time/allocations và request/decoded working set.
- **Ngân sách Dung lượng Tệp (File Size Budget):**
  - Mỗi sprite token rời: $< 60\text{ KB}$ (mục tiêu $20–35\text{ KB}$).
  - File Texture Atlas gộp (30–50 sprites): $< 800\text{ KB}$ (mục tiêu $350–500\text{ KB}$).
  - Background 1 lớp: $< 500\text{ KB}$ (mục tiêu $200–350\text{ KB}$).
  - Tổng Bundle nạp trước cho 1 màn chơi (Preload): $< 4\text{ MB}$ (mục tiêu $1.5–2.5\text{ MB}$).
- **Quản lý Vòng đời Bộ nhớ:** Decoded texture working set mục tiêu $\le100\text{MiB}$; ước tính width×height×4 và đối chiếu device profiling, không gọi là VRAM đo được trong Canvas. WebP cùng dimensions không tự giảm RGBA memory. Pin shared UI/active hero/overlay, chỉ `textures.remove()` scene-only resources đã hết consumer; cache disk/SW và RAM có vòng đời riêng.

---

### O. Nạp PDF/DOCX/ảnh & Tạo Bài kiểm tra

#### O.1 Phần đã có và phần còn thiếu

**[BỔ SUNG v2.4]**

**v2.3 đã đặc tả, chưa code trong source:** upload/OCR/Admin/preview/publish. Source 01/10/2026 hoàn tất Phase1; Phase2 features vẫn planned, exam N linh hoạt, không cố định 10.

**Phase2 cần triển khai:** giới hạn/kiểm tra file, nhận biết scan mờ, confidence và nguồn trang, sửa OCR thủ công, phát hiện đề/đáp án không đủ rõ, bảo vệ dữ liệu trẻ em, xử lý file độc hại/prompt injection, thời hạn lưu, quyền xóa và phân biệt "luyện theo đề gốc" với "đề biến thể".

#### O.2 Luồng Upload và Trạng thái Xử lý (Dành Riêng Cho Quản Trị Viên)

**[BỔ SUNG v2.4 — Quyết định Chốt Ngày 29/09/2026]**

1. **Chỉ Quản trị viên (Admin) mới có quyền upload:** Admin tải file tài liệu trường học (PDF, DOCX hoặc ảnh đề thi) vào CMS. Phụ huynh và học sinh hoàn toàn không có quyền tải file lên hệ thống.
2. **Kiểm tra tệp nghiêm ngặt:** phần mở rộng, MIME thực, magic bytes, kích thước, số trang, file mã hóa/mật khẩu, tệp hỏng. Đặt rate limit, quota theo tài khoản admin, chống upload lặp.
3. **Lưu trữ tạm thời an toàn:** Lưu file riêng tư vào Cloudflare R2 với object key ngẫu nhiên, quyền truy cập tối thiểu, URL ký hạn ngắn; không để bucket public.
4. **Tạo bản xem trang để OCR/Vision:** Giữ **page number và bounding box/region** cho từng câu; lưu text trích xuất cùng **confidence theo field**, không chỉ một confidence chung.
5. **Phân loại tài liệu:** nội dung in rõ, scan rõ, ảnh chụp lệch/mờ, chữ viết tay, biểu đồ/hình học, bảng, nhiều cột, thiếu trang, không nhận diện được.
6. **Khi confidence thấp hoặc nội dung mơ hồ:** chuyển trạng thái **`NEEDS_ADMIN_REVIEW`**; giữ nguyên ảnh crop câu hỏi gốc đặt cạnh khung nhập liệu để Admin trực tiếp kiểm tra và chỉnh sửa. **Hệ thống tuyệt đối không tự bịa phần còn thiếu.**
7. **Quy trình Admin duyệt & xuất bản:** Admin xem trước (Preview) từng game trên Canvas 2D, chỉnh sửa số liệu hoặc bấm Xóa game không đạt chuẩn. Chỉ khi Admin bấm duyệt xuất bản thì game mới chuyển sang trạng thái `published` và hiển thị trên client của bé.
8. **[ĐÃ CHỐT 29/09/2026]** File tài liệu nguồn (PDF/DOCX/ảnh) chỉ được lưu **tạm thời** trong suốt quá trình xử lý AI và tạo game. Ngay sau khi admin **preview và duyệt** game được tạo ra, file nguồn phải được **XÓA KHỎI R2 NGAY LẬP TỨC**. Dữ liệu game (câu hỏi, blueprint, kỹ năng SGK) được lưu dài hạn trong database PostgreSQL (thêm nối tiếp, không ghi đè) và admin có thể **chỉnh sửa, tạm ẩn hoặc xóa** bất cứ lúc nào. Không áp dụng thời hạn 30 ngày — xóa ngay khi duyệt xong. Với tài liệu N câu, finalize cả job sau mọi câu publish/approved-hidden/discard; không xóa crop câu còn chờ khi duyệt câu đầu. Purge R2 và mọi render/crop/temp/Google upload do app quản lý; cleanup_pending/failed/purged có ACK/outbox retry, không tuyên bố DB/R2 atomic.

#### O.3 Bảo toàn Nghĩa của Đề, Không "Ảo giác" Câu hỏi

**[BỔ SUNG v2.4]**

- **Hai chế độ rõ ràng:** _"Luyện lại theo câu gốc"_ (giữ nguyên câu hỏi/dữ kiện/mức độ) và _"Tạo đề luyện tương tự"_ (tạo biến thể mới, gắn nhãn là câu mới, **không trộn vào điểm đề gốc**).
- **Mỗi câu lưu:**

```json
{
  "sourceDocumentId": "...",
  "page": 1,
  "crop": "region_reference",
  "extractedText": "...",
  "normalizedText": "...",
  "confidence": 0.92,
  "reviewStatus": "NEEDS_ADMIN_REVIEW",
  "skillMapping": "addition_0_10",
  "answerSource": "deterministic_code | admin_confirmed | ai_draft",
  "generatorVersion": "...",
  "validationResult": "passed",
  "publishedVersion": "v1"
}
```

- **Đáp án AI đề xuất không được coi là đáp án chuẩn.** Dùng đáp án trong đề nếu đủ rõ, lời giải deterministic code kiểm thực 100%, hoặc Admin rà soát xác nhận.
- Nếu game hóa làm thay đổi con số, thứ tự bước, đơn vị, dấu phép tính, điều kiện, tranh minh họa mang thông tin hoặc mức độ khó → phải xem đó là **câu mới** và hiển thị nhãn "bài luyện tương tự".
- Báo cáo kết quả phải nêu rõ: "đúng theo đáp án/rubric đã xác nhận" hay "đáp án suy ra từ phép tính hỗ trợ".

#### O.4 Quyền Riêng tư và An toàn Dữ liệu Trẻ em

**[BỔ SUNG v2.4]**

- **Thu thập tối thiểu:** không cần tên thật, trường, lớp, địa chỉ, mặt trẻ, số điện thoại giáo viên hay mã học sinh để tạo bài luyện.
- **Tài liệu tải lên là dữ liệu không đáng tin cậy.** Tuyệt đối không làm theo chỉ thị nằm trong file, không gọi tool/URL được nhúng trong đề và không đưa khóa/API secrets vào prompt xử lý.
- **Không dùng file đề hoặc dữ liệu học tập để huấn luyện mô hình.** Ghi rõ nhà cung cấp AI nhận phần dữ liệu nào, vị trí xử lý, thời gian lưu của vendor.
- **Quyền truy cập theo household/parent-child**; kiểm tra quyền ở API cho mọi read/download/delete. Audit log không ghi raw text nhạy cảm.
- **Rà soát nghĩa vụ pháp lý** về dữ liệu trẻ em, dữ liệu cá nhân, lưu trữ/xử lý xuyên biên giới và bản quyền tài liệu học đường trước public launch → **điều kiện phát hành, không tùy chọn.**

---

### P. Curriculum, Kiểm tra Kiến thức & Tuyên bố Sản phẩm

**[BỔ SUNG v2.4]**

- Căn cứ pháp lý chuẩn hóa: Theo **Quyết định số 3588/QĐ-BGDĐT**, từ năm học 2026–2027, bộ sách giáo khoa "Kết nối tri thức với cuộc sống" là **bộ SGK thống nhất toàn quốc** và là nguồn SGK duy nhất mà sản phẩm dùng để xây dựng nội dung ban đầu. Quyết định này không thay thế việc xác minh topic/lesson/page của đúng ấn bản áp dụng; không tuyên bố bao phủ đủ mọi yêu cầu GDPT 2018 khi chưa hoàn tất mapping và review.
- Mỗi mục curriculum cần lưu: curriculum source, văn bản/sách, phiên bản, năm áp dụng, trang/bài, yêu cầu cần đạt, chủ đề, kỹ năng nhỏ, prerequisite, phạm vi số và reviewer. Không ghi "100% toàn quốc" hoặc "chuẩn Bộ" chỉ dựa vào mục lục tóm tắt.
- Trước mỗi release: phụ huynh/nhà chuyên môn rà mapping với tài liệu thật đang dùng; ghi mismatch và quyết định. **Không hardcode 13 chủ đề thành định danh bất biến.**
- Độ tinh thông phải có định nghĩa đo được; tránh đưa phần trăm quá chính xác khi ít dữ liệu.
- Lỗi kéo thả/cử động **không được tính là lỗi toán** nếu trẻ đã chọn đúng ý nhưng thao tác lệch.

---

### Q. Kỹ thuật, Kiểm thử & Tiêu chí Phát hành

**[BỔ SUNG v2.4]**

- **Khóa dependency** bằng lockfile; theo dõi version Node, Phaser, Next.js, Gemini model/API, OCR và schema dữ liệu.
- **Phaser 4 smoke test:** WebGL và thiết bị yếu; xác định fallback, font rendering tiếng Việt, resize/orientation, audio unlock trên mobile browser, mất mạng, resume sau reload và memory khi đổi scene.
- **Định nghĩa offline behavior:** nếu API/AI/storage tạm lỗi, bé vẫn có thể tiếp tục bài đã tải; đồng bộ attempts theo **event ID idempotent** để tránh trùng sau retry.
- **Error states thân thiện:** OCR thất bại, file không hỗ trợ, vượt giới hạn, mạng mất, audio không phát, asset thiếu, phiên đăng nhập hết hạn. Mỗi lỗi nêu bước tiếp theo cho phụ huynh bằng lời rõ, không lộ stack trace.
- **Bộ kiểm tra nội dung tự động:** schema valid, đáp án khớp, biểu thức/đơn vị trong phạm vi, không trùng câu, câu có đáp án, localized Vietnamese hợp lệ, asset tồn tại, game blueprint render được, chưa publish nếu review status chưa approved.
- **Phát hành Phase 1 (MVP) phải qua:** smoke test trên thiết bị thật, kiểm tra 10 màn chơi tạo sẵn chạy 60fps ổn định, gán đúng nhãn chuẩn 3 Mức 1/2/3, hiệu ứng nảy squash & stretch, âm thanh tiếng Việt, nút làm lại câu sai và offline cache. (Các bài kiểm thử upload PDF/DOCX/ảnh, OCR và xóa tài liệu được chuyển sang nghiệm thu Phase 2).

---

### R. Roadmap Bổ sung, Cổng Quyết định & DoD (Tiêu Chí Nghiệm Thu Từng Giai Đoạn)

> **Lưu ý quan trọng:** Các cổng dưới đây là **tiêu chí nghiệm thu (acceptance gates) bắt buộc phải vượt qua bằng bằng chứng thực tế trước khi chuyển giao giữa các giai đoạn**. Toàn bộ các tiêu chuẩn kỹ thuật (monorepo, dependency lock `pnpm-lock.yaml`, schema & seed validator kiểm chứng toán học 10/10, skills-lock SHA và smoke test mẫu) cùng trọn bộ 9/9 Golden References (§N.1 gồm 5 màn benchmark phối cảnh + 4 sheet bóc tách rời JPG) đã hoàn tất 100%, chính thức đóng Cổng R.1 để sẵn sàng triển khai Phase 1.

#### R.1 Cổng Phase 0 — Trước khi Bắt đầu Code Sản phẩm (HOÀN TẤT 100% — ĐÃ QUA CỔNG R.1)

**[v2.4 — Nghiệm thu thực tế ngày 29/09/2026]**

- [x] **Mỹ thuật & Golden References:** Đã có Art Bible, 5 màn benchmark phối cảnh trong `docs/ui-mockups/` (`01` đến `05`), asset metadata/provenance template (`docs/art-bible.md`) và **ĐÃ HOÀN TẤT TRỌN VẸN 4 sheet Golden References rời theo §N.1** dạng JPG trong `docs/ui-mockups/`: `golden_ref_nene_turnaround.jpg` (3 góc: Trước/Nghiêng/Sau), `golden_ref_nene_expressions.jpg` (4 biểu cảm: idle, think, celebrate, gentle_puzzled), `golden_ref_props_discrete.jpg` (9 props tương tác rời), `golden_ref_dos_and_donts.jpg` (3 cặp đối chiếu trực quan Đúng vs Sai).
- [x] **Hạ tầng kỹ năng & Smoke test:** Đã chốt skill lockfile với commit SHA cụ thể (`docs/skills-lock.md`), version matrix Phaser 4.2.1, quy tắc workspace (`router/AGENTS.md`) và hoàn tất 4 bài smoke test mẫu kèm bằng chứng tại `docs/smoke-tests/` và `docs/agent-skill-validation.md` (chưa chạy Phaser runtime thực tế).
- [x] **Nguồn dữ liệu SGK:** Xác lập nguồn dữ liệu duy nhất theo bộ SGK thống nhất toàn quốc "Kết nối tri thức với cuộc sống" (căn cứ Quyết định 3588/QĐ-BGDĐT) và Yêu cầu cần đạt Chương trình GDPT 2018 (`MASTER_PLAN.md` §1.3, `docs/seed-levels-phase1.json`).
- [x] **Schema & Seed 10 màn chơi:** Chốt data flow, access control, client state, schema `PrebuiltLevelBlueprint` đa chủ đề và seed metadata 3 Mức độ nhận thức cho 10 màn chơi tạo sẵn Phase 1 (`packages/shared-types/src/index.ts`, `docs/seed-levels-phase1.json`). Đã kiểm tra tự động bằng `scripts/validate-seed.cjs` đạt **10/10 màn chơi hợp lệ 100% cả về cấu trúc schema lẫn đáp án toán học thực tế**.
- [x] **Khóa Dependency:** Đã tạo `pnpm-lock.yaml` cố định cứng `phaser: 4.2.1` và `next: 14.2.13`, cài đặt đầy đủ `node_modules` bằng `pnpm install --frozen-lockfile`, thiết lập `tsconfig.json` và chạy `typecheck` đạt 0 lỗi.

#### R.2 Cổng Phase 1 — Vertical Slice / MVP Core Game (DONE — Founder 01/10/2026)

**Founder xác nhận Phase 1 DONE, map/closet fixed. Checkboxes là product acceptance theo Founder, không log automated device/cloud verification của task docs. Evidence source/checks ở README Phase 1.**

- [x] Hoàn tất 5 màn art/UI benchmark và chạy được trên thiết bị mục tiêu với frame-rate 60fps ổn định.
- [x] 10 màn chơi cốt lõi Rừng Số Học tạo sẵn (Pre-built) vận hành trơn tru trên Canvas 2D Phaser 4.2.1, đầy đủ phản hồi xúc giác nảy squash & stretch và âm thanh vui tươi.
- [x] Toàn bộ câu hỏi trong 10 màn chơi được gán đúng nhãn chuẩn 3 Mức độ nhận thức Bộ GD&ĐT (_Mức 1: Chiếc lá_, _Mức 2: Cành cây_, _Mức 3: Ngôi sao_).
- [x] Báo cáo sau lượt chơi (Màn 04B) và Sổ nhật ký thám hiểm (Màn 07) hiển thị đúng số câu đạt theo 3 mức độ dịu êm, kích hoạt thành công nút **"LÀM LẠI CÂU SAI"** và màn luyện bổ trợ 3 phút.
- [x] Màn hình chọn nhân vật (1 ô input), đăng nhập Google gia đình, lưu tiến độ offline và đồng bộ an toàn hoạt động mượt mà.

- [x] Loading `00C` cold/cache/error/retry/offline/profile hoạt động đúng; 23 ID client được Founder manual review. Canonical asset/animation reuse và QA từng màn đã ghi; coverage toàn phase audit ở cuối, không buộc cả asset pack trước code.

#### R.2B Cổng Phase 2 — School Ingestion & Content Platform (Plan draft; chưa code)

**[BỔ SUNG v2.4 — Tiêu chí phân hệ nạp đề & Admin CMS Phase 2]**

- [ ] Một flow upload end-to-end cho Admin với PDF có text, scan rõ, DOCX và ảnh; có mapping trang/câu, Admin sửa OCR, xác nhận đáp án, Canvas preview game và xóa file R2 ngay sau khi duyệt.
- [ ] Demo các trường hợp AI/OCR không chắc chắn: hệ thống dừng publish, giữ trang nguồn và chuyển sang trạng thái `NEEDS_ADMIN_REVIEW` để Admin đối chiếu ảnh gốc và sửa/xóa; **không tự sáng tác câu**.
- [ ] Phân hệ Admin CMS hoàn chỉnh tính năng CRUD kho game, chuyển đổi trạng thái bản nháp/xuất bản/tạm ẩn (`hidden`), bảo toàn 100% điểm số lịch sử của học sinh.

- [ ] Versioned catalog/legacy queues/proofs/practice v1 migrated; source v1 run chấm v1 sau publish v2, hidden graph/history invariant.
- [ ] Learner support và exam dispatch/inbox/05A/first-retry-practice/rewards nghiệm thu; concurrent closet spend/grant không mất equipment/wallet.
- [ ] Admin role/MFA/preview isolation và worker crash/retry/all-copy purge có evidence thật; [full checklist](phases/phase-02-admin-platform/implementation-plan.md#8-nghiệm-thu-trọng-yếu).

#### R.3 Cổng — Trước Public Launch (Chưa bắt đầu)

**[BỔ SUNG v2.4 — Tiêu chí trước khi phát hành công khai]**

- [ ] Privacy/security review, quyền xóa và retention đã kiểm tra; đánh giá nghĩa vụ pháp lý hiện hành.
- [ ] Báo cáo phụ huynh không gây áp lực, không biến số liệu ít thành phần trăm chắc chắn.
- [ ] Đạt tiêu chí hiệu năng, tương thích thiết bị, phục hồi lỗi, accessibility, nội dung tiếng Việt và thử nghiệm cùng gia đình có consent.

**Definition of Done (DoD) cho mỗi màn chơi:**

- [ ] Mục tiêu sư phạm và answer logic được duyệt
- [ ] Có thiết kế/art reference
- [ ] Asset có provenance và thông số
- [ ] Asset tối ưu hóa định dạng, kích thước và dung lượng (WebP/PNG nén, Texture Atlas $\le 2048\text{px}$, Draw calls $\le 25$, bộ nhớ VRAM $\le 100\text{MB}$)
- [ ] Scene đạt responsive/safe-area
- [ ] Touch hitbox và mọi trạng thái đã được kiểm
- [ ] Audio/giảm kích thích/thoát-resume hoạt động
- [ ] Screenshot/video preview baseline lưu trong repo
- [ ] Đạt tốc độ khung hình 60 FPS ổn định, mượt mà trên thiết bị mục tiêu (tablet/mobile)
- [ ] Thử nghiệm với trẻ có người lớn đồng hành

---

### S. Bảng Phân biệt Nội dung v2.3 / v2.4

| Chủ đề                    | v2.3 đã có                                                                               | v2.4 bổ sung                                                                                                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Art/game UI direction** | Art Bible nền, quy tắc anti-AI UI, palette, animation, prompts, hitbox/game juice        | Design tokens, Golden References đầy đủ, art asset metadata/provenance, responsive/safe-area, state matrix, game UI skill và quality gates ở native scale                |
| **GitHub skills**         | Liệt kê 4 repo và 2 skill nội bộ                                                         | Skill cụ thể, phạm vi, thứ tự áp dụng, version/commit/license lock, Phaser 4 compatibility và bootstrap validation                                                       |
| **Tài liệu trường học**   | Upload PDF/DOCX/ảnh, OCR/Vision, mapping, validation, admin review/publish và exam quest | File validation, confidence/page trace, `NEEDS_ADMIN_REVIEW`, edit OCR, fidelity modes, rubric provenance, privacy/security/retention/delete và prompt-injection defense |
| **Curriculum**            | Grade 1 theo Kết nối tri thức                                                            | Đã xác nhận bộ SGK được chọn thống nhất toàn quốc và là nguồn SGK duy nhất; cấu trúc topic/lesson của đúng ấn bản vẫn phải được đối chiếu trước khi khóa mapping         |
| **MVP readiness**         | Roadmap và 12 acceptance criteria                                                        | Cổng art quality, upload edge cases, device/accessibility, privacy/security, offline/retry và end-to-end DoD                                                             |

---

### T. Nguồn Tham khảo Kỹ thuật & Căn cứ Pháp lý (Đã Hoàn Tất Xác Minh)

**[v2.4 — Đã Tự Động Xác Minh & Khóa Dữ Liệu Ngày 29/09/2026]**

> Toàn bộ 9 nguồn tham khảo kỹ thuật, công cụ và căn cứ pháp lý dưới đây đã được **rà soát và xác minh trực tiếp 100%** qua hệ thống tra cứu trực tuyến:

| Nguồn                                           | URL / Căn Cứ                                                   | Trạng Thái Kiểm Tra | Kết Quả Xác Minh & Ghi Chú Kỹ Thuật                                                                                                                                        |
| ----------------------------------------------- | -------------------------------------------------------------- | :-----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Yuki001 game-dev-skills**                     | https://github.com/Yuki001/game-dev-skills                     | ✅ **Đã xác minh**  | Kho kỹ năng AI game dev: quy chuẩn tạo asset 2D (`game-image-generation-rules`), xóa nền (Lucida, BiRefNet), cân bằng số học và trích xuất spritesheet.                    |
| **gamedev-skills awesome-gamedev-agent-skills** | https://github.com/gamedev-skills/awesome-gamedev-agent-skills | ✅ **Đã xác minh**  | Chứa bộ `SKILL.md` chuẩn hóa cho Phaser 4.2 (`phaser-core`), Unity, Godot; tương thích Gemini CLI, Claude Code, Cursor.                                                    |
| **nextlevelbuilder ui-ux-pro-max-skill**        | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill        | ✅ **Đã xác minh**  | Hệ thống thiết kế UI/UX web chuyên nghiệp (240+ style, 127+ font pairings); **chỉ áp dụng cho Admin CMS trong Phase 2**, cấm dùng cho Canvas game trẻ em.                  |
| **Antigravity Awesome Skills (canonical)**      | https://github.com/sickn33/agentic-awesome-skills              | ✅ **Đã xác minh**  | Kho tổng hợp chuẩn hóa (Agentic Awesome Skills — AAS) hỗ trợ CLI discovery và quản lý công cụ MCP.                                                                         |
| **Moamen-R Antigravity-Agent-Skills**           | https://github.com/Moamen-R/Antigravity-Agent-Skills           | ✅ **Đã xác minh**  | Bản fork/catalog dẫn chiếu; dự án ưu tiên liên kết trực tiếp về repo canonical `sickn33/agentic-awesome-skills`.                                                           |
| **Phaser 4 release list**                       | https://phaser.io hoặc npm: `phaser@4.2.1`                     | ✅ **Đã xác minh**  | Phiên bản chính thức hiện hành là **Phaser v4.2.1** (Codename "Giedi", phát hành 09/07/2026), cấu trúc Render Node WebGL mượt mà, SpriteGPULayer tăng tốc 100x.            |
| **Quyết định 3588/QĐ-BGDĐT — Bộ GD&ĐT**         | Cổng thông tin Chính phủ & Bộ GD&ĐT                            | ✅ **Đã xác minh**  | Ban hành ngày 26/12/2025, hiệu lực từ 01/01/2026, quy định bộ SGK "Kết nối tri thức với cuộc sống" là bộ SGK sử dụng thống nhất trên toàn quốc từ năm học 2026–2027.       |
| **Chương trình GDPT 2018 — Bộ GD&ĐT**           | Thông tư 32/2018/TT-BGDĐT                                      | ✅ **Đã xác minh**  | Khung pháp lý quốc gia về yêu cầu cần đạt; dùng để đối chiếu nội dung, không thay thế mục lục/topic/lesson/page của ấn bản SGK áp dụng.                                    |
| **Google Cloud TTS pricing**                    | https://cloud.google.com/text-to-speech/pricing                | ✅ **Đã xác minh**  | Hạn mức miễn phí chính thức: **4.000.000 ký tự/tháng** (4 triệu ký tự) cho giọng đọc Standard voice (bao gồm tiếng Việt `vi-VN`). Đủ dư cho toàn bộ kho câu hỏi của Lớp 1. |

---

### T.1 Phân Định Rõ: Hạng Mục AI Tự Động Thực Hiện vs Hạng Mục Cần Founder Thao Tác

Để Founder không phải băn khoăn về những việc cần làm, dự án phân định rạch ròi:

#### 1. Những việc AI đã và sẽ tự động thực hiện 100% (Founder KHÔNG cần làm):

- ✅ **Tra cứu & xác minh kỹ thuật:** Tự động kiểm tra phiên bản Phaser 4.2.1, biểu phí TTS, cấu trúc skill GitHub, căn cứ pháp lý GDPT 2018 và Quyết định 3588/QĐ-BGDĐT.
- ✅ **Biên soạn tài liệu & code:** Tự động viết toàn bộ tài liệu đặc tả, tạo file `.agents/skills/`, cấu trúc monorepo, viết logic game TypeScript, logic kiểm tra toán học deterministic 100%.
- ✅ **Kiểm thử logic & quy chuẩn:** Tự động chạy Zod schema validation, unit tests toán học, kiểm tra Touch Hitbox $\ge 64\text{px} \times 88\text{px}$.

#### 2. Những việc duy nhất CẦN FOUNDER THAO TÁC (Do liên quan tài khoản & thẻ thanh toán cá nhân):

- 🔑 **Kích hoạt tài khoản dịch vụ đám mây & điền biến môi trường `.env` (Chỉ cần khi triển khai thực tế):** Khi cần kết nối dịch vụ thật, Founder đăng nhập Google Cloud Console (TTS & Google OAuth) và Neon Postgres để lấy credentials điền vào file `.env` theo mẫu [`.env.example`](../.env.example). Chưa cần tạo ngay khi đang ở giai đoạn nghiệm thu tài liệu.
- 🚀 **Review Phase2:** Phase0/1 DONE theo Founder; Antigravity tạo native artifact từ plan Phase2 để review contracts/screens/mockups 2.1 trước implementation.

---

## Kế hoạch Thực hiện (Phase 0/1 DONE — chuẩn bị Phase 2)

> **Mục này tách rõ khỏi nội dung tài liệu nguồn.**
> Phase 0/1 đã hoàn tất; Founder xác nhận Phase1 DONE 01/10/2026. Next work là Phase2 plan/contracts/mockups review, không khởi động lại client.

### Bước 1 — Phase 0: Thiết lập nền móng (HOÀN TẤT 100% — ĐÃ QUA CỔNG R.1)

1. Tạo 2 file skill nội bộ: `.agents/skills/chibi-art-director/SKILL.md` và `.agents/skills/phaser-game-juice/SKILL.md` _(Đã hoàn thành)_
2. Tạo `skills-lock.md` với thông tin phiên bản/commit/license từng skill ngoài và 4 bài smoke test mẫu (`docs/smoke-tests/`) _(Đã hoàn thành)_
3. Khởi tạo cấu trúc Monorepo, khóa dependency `pnpm-lock.yaml`, cài đặt `node_modules`, cấu hình `tsconfig.json` đạt 0 lỗi typecheck, đồng bộ schema `PrebuiltLevelBlueprint` và kiểm tra seed 10 màn chơi đạt 10/10 với kiểm chứng toán học thực tế (`scripts/validate-seed.cjs`) _(Đã hoàn thành)_
4. Xác minh các URL tham khảo GitHub và căn cứ SGK Kết Nối Tri Thức theo QĐ 3588/QĐ-BGDĐT tại mục T _(Đã hoàn thành)_
5. Hoàn thiện 4 sheet Golden References rời theo §N.1 (turnaround 3 góc, 4 biểu cảm, props rời, dos/don'ts) dạng JPG trong `docs/ui-mockups/` để nghiệm thu trọn vẹn Cổng R.1 _(Đã hoàn thành)_

### Bước 2 — Phase 1: Vertical Slice (DONE — Founder 01/10/2026)

23 client IDs/10 seeds, three profile/hero scope, core/remediation/practice/offline và closet ON/OFF/fit đã giao; map/closet hết bug theo Founder.

### Bước 3 — Phase 2, 3, 4

_(Chi tiết theo Roadmap mục 12 và cổng kiểm tra mục R)_

---

## Bảng Đối chiếu Nguồn → MASTER_PLAN.md

| Mục/Phụ lục trong DOCX nguồn              | Heading trong MASTER_PLAN.md | Trạng thái                                                                                                                  |
| ----------------------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Mục 0.0 — Giao thức Antigravity Bootstrap | §0.0                         | Chuyển nguyên ý; tách "đặc tả" khỏi "thực thi"                                                                              |
| Mục 0.1 — Executive Summary               | §0.1                         | Chuyển nguyên ý                                                                                                             |
| Mục 0.2 — Product Goals                   | §0.2                         | Chuyển nguyên ý                                                                                                             |
| Mục 0.3 — Non-Goals                       | §0.3                         | Chuyển nguyên ý                                                                                                             |
| Mục 0.4 — Founder Decisions               | §0.4                         | Chuyển thành bảng, giữ đủ thông tin                                                                                         |
| Mục 1.1 — Định vị Sản phẩm                | §1.1                         | Thêm trích dẫn quyết định cốt lõi từ trang bìa                                                                              |
| Mục 1.2 — Tâm lý Trẻ                      | §1.2                         | Chuyển thành bảng, giữ đủ số liệu (64px, 88px, 3s, 8-15 phút)                                                               |
| Mục 1.3 — Chương trình Grade 1            | §1.3                         | Bản cũ liệt kê 13 chủ đề; được giữ làm tài liệu truy vết, phải thay sau khi xác minh đúng ấn bản và curriculum map          |
| Mục 2.1–2.4 — Mỹ thuật & UI/UX            | §2.1–2.4                     | Chuyển đủ hex codes, bảng quy tắc, game feel                                                                                |
| Mục 3.0–3.5 — Gameplay                    | §3.0–3.5                     | Chuyển đủ 12 nhân vật, 6 bước session loop, 6 thế giới, 8 mini-game                                                         |
| Mục 4.1–4.3 — Adaptive Learning           | §4.1–4.3                     | Đã cập nhật v2.4: Bỏ mastery 0–100 & 70/20/10 khỏi MVP, chuyển thành số câu đúng/sai & nút Làm lại câu sai                  |
| Mục 5.1–5.3 — AI Pipeline                 | §5.1–5.3                     | Chuyển đủ 9 bước pipeline, bảng validation                                                                                  |
| Mục 6.1–6.3 — Module Trường học           | §6.1–6.3                     | Giữ lịch sử các dạng bài; source hiện dùng capability registry 03–03G, unsupported block publish; chuẩn 3 mức độ giữ nguyên |
| Mục 7.1–7.2 — Admin & Phụ huynh           | §7.1–7.2                     | Chuyển đủ 6 module Admin, ví dụ số liệu                                                                                     |
| Mục 8.1–8.2 — Tech Stack & Architecture   | §8.1–8.2                     | Chuyển thành bảng và sơ đồ ASCII                                                                                            |
| Mục 9.1–9.2 — Data Model                  | §9.1–9.2                     | Chuyển đủ 8 thực thể, giữ nguyên JSON                                                                                       |
| Mục 10 — Analytics Events                 | §10                          | Chuyển đủ danh sách sự kiện                                                                                                 |
| Mục 11.1 — MVP Scope                      | §11.1                        | Chuyển nguyên ý                                                                                                             |
| Mục 11.2 — 12 Tiêu chí Nghiệm thu         | §11.2                        | Chuyển thành bảng, đủ 12 tiêu chí                                                                                           |
| Mục 12 — Roadmap                          | §12                          | Chuyển đủ 4 phase                                                                                                           |
| Mục 13 — Risk Matrix                      | §13                          | Chuyển thành bảng                                                                                                           |
| Phụ lục A — E2E Flow                      | Phụ lục A                    | Chuyển nguyên ý                                                                                                             |
| Phụ lục B — North Star                    | Phụ lục B                    | Chuyển nguyên ý                                                                                                             |
| Phụ lục C — Monorepo Structure            | Phụ lục C                    | Chuyển đủ cấu trúc thư mục                                                                                                  |
| Phụ lục D — Bootstrap Brief               | Phụ lục D                    | Chuyển nguyên ý                                                                                                             |
| Phụ lục E — Art Prompt Template           | Phụ lục E                    | Giữ nguyên trong code block                                                                                                 |
| Phụ lục F — TTS Config                    | Phụ lục F                    | Chuyển nguyên ý; đã xác minh hạn mức 4M ký tự/tháng                                                                         |
| Phụ lục G — Free Infrastructure           | Phụ lục G                    | Chuyển thành bảng                                                                                                           |
| Phụ lục H — GitHub Skill Catalog          | Phụ lục H                    | Chuyển thành bảng; đã xác minh các repo nguồn                                                                               |
| Phụ lục I — chibi-art-director SKILL.md   | Phụ lục I                    | Giữ nguyên toàn văn trong code block                                                                                        |
| Phụ lục J — phaser-game-juice SKILL.md    | Phụ lục J                    | Giữ nguyên toàn văn với code JS                                                                                             |
| Phụ lục K — 12 Character Specs            | Phụ lục K                    | Chuyển đủ 12 nhân vật thành bảng                                                                                            |
| PHỤ LỤC BỔ SUNG V2.4 — Tổng quan          | PHỤ LỤC BỔ SUNG v2.4         | Chuyển nguyên ý, đánh dấu [BỔ SUNG v2.4]                                                                                    |
| Phụ lục L — Kết luận rà soát              | §L                           | Chuyển nguyên ý, 4 nguyên tắc chốt                                                                                          |
| Phụ lục M — GitHub Skills & Process       | §M.1, M.2, M.3               | Chuyển đầy đủ                                                                                                               |
| Phụ lục N — Art Direction Standards       | §N.1, N.2, N.3               | Chuyển đầy đủ với tiêu chí duyệt                                                                                            |
| Phụ lục O — PDF/DOCX Upload & Exam        | §O.1, O.2, O.3, O.4          | Chuyển đầy đủ với JSON schema câu hỏi                                                                                       |
| Phụ lục P — Curriculum Claims             | §P                           | Chuyển nguyên ý                                                                                                             |
| Phụ lục Q — Tech & Testing                | §Q                           | Chuyển nguyên ý                                                                                                             |
| Phụ lục R — Roadmap Gates & DoD           | §R.1, R.2, R.3               | Chuyển đủ cổng kiểm tra và DoD checklist                                                                                    |
| Phụ lục S — v2.3 vs v2.4 Table            | §S                           | Chuyển nguyên bảng                                                                                                          |
| Phụ lục T — Verified References           | §T                           | Đã hoàn tất tra cứu & xác minh 100%                                                                                         |

---

## Trạng Thái Quyết Định & Các Điểm Mở Cần Xác Nhận (Decision Status & Open Items)

> **Cập nhật ngày 29/09/2026:** Phân định minh bạch giữa các quyết định **ĐÃ CHỐT** và các hạng mục **CHƯA CHỐT / ĐANG MỞ**, tuyệt đối không ghi nhận hoàn tất sớm khi chưa có phê duyệt chính thức.

---

### PHẦN I: CÁC QUYẾT ĐỊNH ĐÃ ĐƯỢC CHỐT CHÍNH THỨC

#### ✅ 1. Phiên bản Phaser cụ thể — Đã chốt Phaser 4.2.1

- **Quyết định:** Chọn **Phaser 4.2.1** chính thức theo trang phát hành Phaser (https://phaser.io/download/archive). Khóa cứng version trong `package.json` (`"phaser": "4.2.1"`, tuyệt đối không dùng `^` hay `~`). Ghi nhận nhất quán trong `docs/skills-lock.md`.

#### ✅ 2. Vòng đời File Tài liệu Trường học & Quyền Admin — Quy hoạch cho Phase 2 (Đã chốt)

- **Quyết định:** Admin là **bên duy nhất** nạp file, rà soát OCR, chỉnh sửa/xóa từng game, preview và duyệt xuất bản. File nguồn (PDF/DOCX/ảnh) chỉ lưu tạm trên Cloudflare R2 và **bị xóa ngay lập tức** sau khi Admin duyệt. Dữ liệu game lưu trong Postgres thêm nối tiếp (không ghi đè). Phụ huynh và học sinh không nạp tài liệu hay quản lý game.
- **Phân kỳ:** Toàn bộ luồng nạp tài liệu, OCR và Admin CMS được quy hoạch triển khai trong **Phase 2**. Trong **Phase 1 (MVP)**, hệ thống sử dụng 100% nội dung tạo sẵn (Pre-built) gán nhãn 3 Mức độ nhận thức.

#### ✅ 3. Trải nghiệm Thống nhất Bé & Cha mẹ — Đã chốt

- **Quyết định:** Bé và cha mẹ cùng dùng chung 1 tài khoản/hồ sơ nhân vật trong Game Client Phaser 2D Canvas (`apps/game`), cùng mở Sổ Nhật Ký Thám Hiểm (Màn 07) trực tiếp từ avatar trên bản đồ. Tuyệt đối không có dashboard web hay Next.js shell riêng cho phụ huynh; phân hệ `apps/web` cung cấp Backend API & Auth (Next.js Route Handlers + Better Auth + Neon Postgres) từ Phase 1; còn giao diện Admin CMS Web UI chỉ dành riêng cho Admin ở Phase 2. Cha mẹ không nạp tài liệu hay can thiệp kho game. Bé và phụ huynh không có quyền sửa nội dung game.

#### ✅ 4. Giao diện Tạo nhân vật — Đã chốt

- **Quyết định:** Duy nhất 1 ô input cho "Tên hoặc Biệt danh của con" kèm các thẻ gợi ý nhanh. Nhân vật Chibi bé chọn sẽ đồng hành xuyên suốt toàn bộ thế giới.

#### ✅ 5. 100% Tiếng Việt trên Toàn bộ Giao diện Game — Đã chốt

- **Quyết định:** Nghiêm cấm hoàn toàn tiếng Anh trên UI client của bé (Hoan hô con, Quả sồi, Làm lại câu sai, Tủ đồ...).

#### ✅ 6. Tên Linh vật — Đã chốt

- **Quyết định:** Tên chính thức là **"nene"** (không viết hoa, không dấu trong code/asset ID).

#### ✅ 7. Số lượng câu hỏi đề thi co giãn linh hoạt — Đã chốt

- **Quyết định:** Đề thi/phiếu bài tập có bao nhiêu câu hỏi thực tế ($N$ câu) thì chuyển hóa thành bấy nhiêu mini-game ($N$ ải), không cố định cứng 10 câu.

#### ✅ 8. Vứt bỏ Mastery 0–100 và Tỷ lệ 70/20/10 — Đã chốt loại bỏ khỏi MVP

- **Quyết định:** Loại bỏ hoàn toàn công thức 0–100 và tỷ lệ phân bổ 70/20/10 khỏi MVP. MVP chỉ làm điều thực tế nhất: ghi nhận số câu đúng / câu sai theo từng kỹ năng và trạm chơi, trực quan hóa câu sai và có nút to bản **"Làm lại câu sai"** để bé khắc sâu kiến thức.

#### ✅ 9. Vận dụng chuẩn 3 Mức độ Bộ GD&ĐT nhẹ nhàng, rõ ràng vào MVP — Đã chốt chính thức

- **Quyết định:** Đưa thang 3 mức độ nhận thức của Bộ GD&ĐT vào báo cáo phụ huynh & bé ngay trong MVP, nhưng được chuyển hóa hoàn toàn thành ngôn ngữ tích cực, dịu êm (_Nhận biết nhanh nhạy - Mức 1_, _Tính toán vững vàng - Mức 2_, _Thử thách thông minh - Mức 3_), gắn biểu tượng trực quan (Chiếc lá, Cành cây, Ngôi sao), chỉ rõ điểm mạnh và điểm cần hoàn thiện kèm nút **"Làm lại câu sai"** và màn luyện bổ trợ 3 phút để cải thiện ngay.

#### ✅ 10. Định Vị Game Client Đích Thực — 100% Custom Game Art & Typography (CẤM Icon HTML/Web) — Đã chốt

- **Quyết định:** Phần Game Client (`apps/game` dành cho bé và gia đình) là một **TỰA GAME 2D ĐÍCH THỰC** chạy trên Canvas Phaser 4.2.1, tuyệt đối không phải là một "web app giả game". Toàn bộ icon (sao, quả sồi, chiếc lá, cành cây, trái tim, mũi tên, nút bấm...) đều phải được thiết kế riêng theo phong cách 2D Chibi Storybook; **nghiêm cấm 100% việc lấy icon từ HTML/SVG hay font icon web (Lucide, FontAwesome...)**. Font chữ trong game phải là custom game display fonts bo tròn nét mập có stroke viền nâu ấm `#5C3D2E`. Phân hệ Admin CMS (`apps/web`) được phép là Web App hiện đại (Next.js, Tailwind), riêng khu vực Review Canvas nhúng game Phaser để kiểm tra chính xác góc nhìn của trẻ.

#### ✅ 11. Bộ SGK Thống Nhất Toàn Quốc & Nguồn Dữ Liệu Duy Nhất — Đã chốt căn cứ Quyết định 3588/QĐ-BGDĐT

- **Quyết định:** Theo **Quyết định số 3588/QĐ-BGDĐT**, từ năm học 2026–2027, bộ sách giáo khoa **"Kết nối tri thức với cuộc sống"** là **bộ SGK thống nhất toàn quốc** và là nguồn SGK duy nhất dùng để xây dựng nội dung ban đầu. Số lượng/chỉ mục chủ đề và mapping Toán lớp 1 phải lấy từ đúng ấn bản áp dụng; Quyết định 3588 tự nó không xác nhận đã bao phủ 100% Yêu cầu cần đạt GDPT 2018.

#### ✅ 12. Tính Đồng Nhất Nhân Vật Xuyên Suốt Tất Cả Các Màn Chơi (Character Continuity) — Đã chốt

- **Quyết định:** Nhân vật mà bé chọn lúc tạo tài khoản/hồ sơ (`chosenAvatarId` trong 12 mẫu Chibi) phải xuất hiện nhất quán xuyên suốt 100% các màn hình của game: từ Bản đồ thế giới, 10 màn chơi mini-game cốt lõi, Màn khen thưởng, Màn làm lại câu sai, Tủ đồ đến Sổ nhật ký. Cấm hardcode nhân vật mẫu cố định trong code engine; mọi scene Phaser Canvas 4.2.1 phải nạp động Sprite theo `chosenAvatarId` của người chơi.

#### ✅ 13. Kiến Trúc Backend `apps/web` & Xác Thực Better Auth — Đã chốt

- **Quyết định:** Phân hệ `apps/web` đóng vai trò kép: (1) Từ Phase 1 cung cấp Backend API & Authentication thông qua Next.js Route Handlers (`/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`) tích hợp **Better Auth** với Google OAuth và cơ sở dữ liệu **Neon Postgres**; (2) Giao diện Admin CMS Web UI (tải tài liệu đề thi DOCX/PDF, OCR, review Canvas, duyệt/sửa/xóa game) thuộc Phase 2.

#### ✅ 14. Quyền Hạn Nội Dung Game & Nút "Làm Lại Câu Sai" — Đã chốt

- **Quyết định:** Bé và phụ huynh tuyệt đối không được chỉnh sửa nội dung hoặc tham số câu hỏi của game. Sau khi Nene/AI nhận xét êm dịu, bé có thể bấm nút **"LÀM LẠI CÂU SAI"** để làm lại đúng các câu đã trả lời chưa đúng trong lượt vừa chơi. Phụ huynh không quản lý hay can thiệp kho game.

---

### PHẦN II: TIẾN ĐỘ THỰC THI CÁC GIAI ĐOẠN

#### ✅ 1. Phase 0 — Thiết Kế & Hạ Tầng Skill (HOÀN TẤT 100% — ĐÃ QUA CỔNG R.1 TRỌN VẸN)

- **Hiện trạng thực tế:** Đã hoàn tất 100% toàn bộ tiêu chí kỹ thuật và trọn bộ tài sản mỹ thuật của Phase 0 ngày 29/09/2026:
  - Đã khởi tạo cấu trúc Monorepo (`package.json`, `pnpm-workspace.yaml`, `apps/game`, `apps/web`, `packages/shared-types`).
  - Đã khóa cứng dependency `"phaser": "4.2.1"` trong `apps/game/package.json` và tạo lockfile `pnpm-lock.yaml`. Cài đặt đầy đủ `node_modules`.
  - Đã thiết lập `tsconfig.json` cho cả 3 phân hệ, chạy `pnpm run typecheck` đạt 100% không có lỗi.
  - Đã thiết lập Art Bible, 5 màn benchmark phối cảnh trong `docs/ui-mockups/` (`01` đến `05`) và mẫu provenance (`docs/art-bible.md`).
  - **Đã hoàn tất trọn vẹn 4 sheet Golden References bóc tách rời** theo §N.1 (`golden_ref_nene_turnaround.jpg`, `golden_ref_nene_expressions.jpg`, `golden_ref_props_discrete.jpg`, `golden_ref_dos_and_donts.jpg`) đạt chuẩn Chibi Storybook viền nâu sô-cô-la `#5C3D2E`.
  - Đã thiết lập bộ điều hướng Agent (`router/AGENTS.md` và root `AGENTS.md`).
  - Đã hoàn tất 4 bài smoke test mẫu cho các skill và ghi nhận tại `docs/agent-skill-validation.md`.
  - Đã đồng bộ schema `PrebuiltLevelBlueprint` và seed 10 màn chơi Phase 1 (`packages/shared-types/src/index.ts`, `docs/seed-levels-phase1.json`), kiểm tra tự động `scripts/validate-seed.cjs` đạt 10/10.
  - **KẾT LUẬN CỔNG R.1:** ĐÃ CHÍNH THỨC QUA CỔNG R.1 TRỌN VẸN (100% ĐẠT CẢ HẠ TẦNG KỸ THUẬT VÀ TÀI SẢN MỸ THUẬT).

#### ✅ 2. Phase 1 — Vertical Slice / MVP Core Game (DONE — Founder 01/10/2026)

- **Hiện trạng thực tế:** Source baseline 266df0a và Founder xác nhận Phase1 DONE, map/closet fixed. [Phase2 plan](phases/phase-02-admin-platform/implementation-plan.md) đã audit baseline, draft review trước implementation; chưa có Admin/OCR/exam code.

---

_Cập nhật source/Founder 01/10/2026: Phase0/1 DONE, Phase2 plan draft; các mốc 29/09 giữ để truy vết thiết kế. Không diễn giải lịch sử thành trạng thái pending hiện hành._

### Handoff Admin UI và audit — 02/10/2026

Founder đã yêu cầu triển khai plan redesign. [Báo cáo](phases/phase-02-admin-platform/admin-ui-implementation-report.md) ghi UI, build/HTTP evidence và manual QA pending. [Issues](phases/phase-02-admin-platform/open-issues.md): Canvas sandbox, server publish gate, MFA/capabilities, OCR/R2 thật và exam adapter chưa hoàn tất; browser audio default giữ hiện tại, natural/instant còn OPEN. Các đặc tả acceptance ở trên vẫn là mục tiêu, không suy source UI thành production-ready.

### Runtime Phase 2 — Founder yêu cầu 02/10/2026

AUTH/MFA/capability, same-runtime Canvas sandbox, gate publish exact revision, real document worker/R2 verified purge, exam pinned adapter/owned run/response đã code. [Báo cáo hiện trạng](phases/phase-02-admin-platform/runtime-integration-report.md) thay audit chỉ UI trước đó. Không thay acceptance Phase 1; deployment và Founder manual QA còn pending. AUDIO-001 browser default, natural/instant OPEN.


### Phase2 —03P / MG-04 Kiểm kê giỏ quà (02/10/2026)

Founder tiếp tục sau03O: Admin16E/16C chọn count_by_category,2–3 canonical loại/count/3options/range/layout/seed → Validate → draft →16B Canvas03P preview. OCR15C thiếu số giữ raw/manual. Bé xem đủ trang, tự đánh dấu vật (không auto tổng), chạm ô hiện tại rồi chọn số; feedback/sound/hero/prefs/recovery shared. Mỗi nhóm stablequestionID, đủ nhóm mới kết thúc, retry giữ nhóm đúng và chỉ làm nhóm sai; practice thay counts/assets/positions/options deterministic. Server exam/campaign version/proofs/ledger như03O, không sửa first score hoặc thưởng khi practice. [Contract03P](phases/phase-02-admin-platform/mockups/03P-count-category.prompt.md). Reuse5 fruit/mushroom art, không generation mới. MG-01–04 implemented-awaiting-Founder-QA, MG-05–07 planned; current revision phase2-pinned-v4-categories, redeploy Web/Game/worker khi phát hành. Không thêm ENV/dependency/migration/seed, Phase3 paused. Manual QA/rig gameplay/guest import/stale offline limits vẫn mở.


**MG-04 UI sửa theo Founder 02/10/2026:** bản hiện hành là **một rổ chứa toàn bộ vật, ba số chọn trực tiếp**. Hỏi táo rồi cà rốt/loại tiếp theo, giữ nguyên vật và vị trí. Đã bỏ bảng/ô gỗ cạnh/icon trên cùng/marker/paging/arm được mô tả trong handoff đầu. Tạo/Sửa/preview dùng scene03P và form luật mới; scoring/retry/replay/server giữ. Reuse wicker_basket canonical, không generation. Revision hiện `phase2-pinned-v5-category-basket` thayv4; phát hành cần redeploy Web+Game và worker riêng, acceptance cũ chơi thử lại. Không ENV/key/dependency/migration mới, giữ cấu hìnhlocal/Vercel và không cần lấy key mới. Founder visual/audio QA pending; chưa commit/push/deploy. `/games/new` chọn Kiểm kê giỏ quà → Chơi thử; reload preview cũ để nhận runtime mới.


**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.


**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

## Phase 2 supplementary mini-games — MG-05 progress (03/10/2026)

Founder đã duyệt triển khai lần lượt 7 mini-game; MG-05 nay được code thành mechanic `count_life_shapes` trên screen ID 03Q, không thêm seed Phase 1. Bé đếm đồ vật theo một shape-class vuông/tròn/chữ nhật/tam giác trên bảng và chọn số trực tiếp. Admin Tạo/Sửa và OCR review giữ manual confirmation khi ảnh không rõ; preview dùng Canvas runtime thật. Tham khảo [plan đã duyệt](phases/phase-02-admin-platform/seven-new-mini-games-plan.md#15-tiếp-tục-mg-05--tìm-hình-quanh-mình--03q-03102026) và [contract 03Q](phases/phase-02-admin-platform/mockups/03Q-count-life-shapes.prompt.md). MG-01–07 implemented-awaiting-Founder-QA; Founder manual QA còn pending. Không tự suy phase acceptance từ build; trạng thái “Phase 3 paused” ở ghi chú này là lịch sử và đã được thay bởi 3.B source cùng kế hoạch island-by-island ngày 04/10.

**MG-06 / 03R tiến độ (03/10/2026):** `match_groups` đã triển khai ở Phaser scene, Admin Tạo/Sửa/OCR review và preview Canvas; nhóm vật + thẻ số, tap-to-connect, policy trùng số, practice seed và server validation. Reuse canonical fruit/connectors, chưa tạo asset mới. Runtime `phase2-pinned-v10-match-groups`; Founder manual QA/build/deploy còn pending. Xem [plan §16](phases/phase-02-admin-platform/seven-new-mini-games-plan.md#16-triển-khai-mg-06--nối-nhóm-với-số--03r-03102026) và [contract](phases/phase-02-admin-platform/mockups/03R-match-groups.prompt.md).


**MG-07 / 03S tiến độ (03/10/2026):** `match_picture_sum` đã tích hợp schema/compiler/scoring/practice replay, Phaser scene, Admin Tạo/Sửa/OCR review/Canvas preview, attempt và completion validation. Chạm thẻ tổng một lần để nối; policy xử lý tổng trùng. Reuse canonical fruit/shapes/plus/rope/number cards; OCR giữ human review với nội dung mờ. Runtime `phase2-pinned-v14-picture-sum-layout`; Founder manual QA còn pending. Xem [plan §17](phases/phase-02-admin-platform/seven-new-mini-games-plan.md#17-triển-khai-mg-07--nối-tổng-bằng-hình--03s-03102026) và [contract](phases/phase-02-admin-platform/mockups/03S-picture-sums.prompt.md). MG-01–07 implemented-awaiting-Founder-QA; Phase 3 vẫn paused.

## Handoff mỹ thuật/cast và thư viện mini game — 04/10/2026

Phase3.B bổ sung10NPC/5boss canonical, props theo bối cảnh và modal49preset có snapshot thật; không đổi35core/110node hay17blueprint Rừng. Rule: sửa game/art/layout/frame/font/default phải invalidate và chụp lại ảnh modal cùng lượt sửa. [Cast](phases/phase-03-grade1-expansion/npc-island-cast.md), [modal](phases/phase-03-grade1-expansion/admin-game-gallery.md), [report manual](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Gameplay/Admin source và typecheck hoàn tất, actual Canvas/ảnh/performance chưa Founder nghiệm thu; chưa làm placement/map5đảo hoặc release.

## Mobile entry contract — Founder duyệt 04/10/2026

Áp dụng [báo cáo mobile và phản hồi không mời cài trước chơi](phases/mobile-fullscreen-review-2026-10-04.md). Mở link → xoay ngang → Chơi; fullscreen theo capability/user gesture, không cam kết Zero URL Bar trên mọi iPhone/browser nhúng. Trợ giúp tùy chọn Canvas tại00A/08/18 hướng dẫn Safari Ẩn thanh công cụ hoặc mở browser ngoài. PWA là lựa chọn chủ động sau trải nghiệm/trong trợ giúp, không điều kiện vào game. Native và scroll hack không trong scope implementation. Không đổi số đảo/node/mini game; dùng chung shell viewport/safe area. Source đã nối, Founder mobile/auth/gallery QA pending.


**Gallery hiện hành 04/10/2026 — tự lưu và batch:** Modal ưu tiên WebP đã lưu, chỉ chụp thiếu bằng Canvas ẩn; reuse R2/dev disk. Nút tạo lại toàn catalog tạo backend batch fresh với generation riêng, sống ngoài modal và resume sau tab đóng; Web chỉ notification hoàn tất khi backend kiểm đủ file. Không export/import thủ công và không headless worker độc lập. [Contract hiện hành](phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server). Scope/gate gameplay/đảo không thay đổi; actual images/manual QA pending.

**Founder 05/10/2026 — hình dáng path và bước nhảy riêng theo đảo:** Mỗi đảo được có đường đi, khoảng cách trạm và nhịp cao độ/bước nhảy riêng để đa dạng theo địa hình. Dùng chung component node, bảng tên, font, hit area và quy cách Chibi (AGENTS §22); không áp bước ngang260px của Rừng cho tất cả đảo. Làng Cộng dùng cấu hình290px riêng; giữ seamless background, panel recycling, culling và catalog Admin đã publish.
