# Phase 1 — Screen Inventory & Responsive Matrix

> **Latest acceptance 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Implementation/QA pending trong nhật ký cũ ở file này đã được xác nhận đó thay thế; contracts/provenance vẫn có hiệu lực. Source/provider test evidence giữ riêng, không claim agent đã chạy cloud/browser. Next work [Phase2](../phase-02-admin-platform/README.md).

> **Gameplay update 03/10/2026 — snapshot tại thời điểm đó:** Kế hoạch mở rộng được Founder duyệt sau baseline. Forest path khi ấy có 17 placements: `nf_001`–`nf_009`, 7 mini-game IDs `nf_011`–`nf_017`, và boss `nf_010` cuối cùng. Ngày 04/10 bổ sung `nf_018` xe buýt trước boss; seed hiện có 18 placements. Thưởng/thử lại chi tiết ở [gameplay-refactor-plan-review.md](gameplay-refactor-plan-review.md); không có thanh/số tiến độ lượt hiển thị.

> **Bổ sung xe buýt 04/10/2026:** Seed hiện hành có 18 placements: chín game gốc, bảy game mở rộng `nf_011–nf_017`, `nf_018` Chuyến Xe Buýt Qua Rừng, và boss `nf_010` cuối. 17 game thường thuộc pool ngẫu nhiên 10 lượt của boss; lựa chọn được chụp lại cho phiên chơi.

**Review implementation 01/10/2026:** 01 có roster tối đa 3 saved progresses và catalog Tạo mới; 02 có icon tủ đồ/cài đặt, cloud split tween, chạm node vào gameplay trực tiếp; 03–03G reuse khung requirements không nút; Chơi lại chỉ ở kết quả hoàn thành; 08/Pause có autoHints OFF/requirements ON; 07 nameplate và practice tally; 04B labels/prompt/answer pagination; 00A thêm distant kingdom. Trạng thái accepted-by-Founder 01/10/2026, [chi tiết](phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026).



> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

Phạm vi sản xuất art mở rộng chín bạn theo yêu cầu mới: [family nhân vật](character-asset-family.md). Scope MVP đã duyệt ở trên giữ quyền chọn ba bạn; bộ file mở rộng không tự mở khóa hoặc thay nghiệm thu Canvas.

> **Căn cứ hệ thống:**
> - [01-screen-mockups.md](01-screen-mockups.md) — Quy chuẩn gói công việc Phase 1.1.
> - `docs/FULL_SCREEN_FLOW.md` (Bảng 1) — Nguồn chuẩn danh mục 23 màn hình/trạng thái client.
> - `docs/MASTER_PLAN.md` — Quyết định kiến trúc Phase 1 MVP, Phụ lục K (12 hình mẫu Chibi).
> - `docs/seed-levels-phase1.json` — 18 placements hiện hành của Rừng Số Học; 10 IDs seed cũ được giữ, 7 trạm mở rộng và một game xe buýt mới.
> - `docs/ui-mockups/` — Thư mục chứa 25 ảnh màn tham chiếu cho 23 ID (02 có thêm hai composition path) và 1 character sheet.

---

## 1. Bảng Tổng Kê 23 Màn Hình Client & Tình Trạng Mockup

| Mã Màn | Tên Màn Hình / Trạng Thái | Mechanic / Vai Trò | File Mockup Hiện Có (`docs/ui-mockups/`) | Tình Trạng Tham Chiếu | Đề Xuất Mockup |
|:---:|---|---|---|---|---|
| **00A** | Cổng vào thế giới game *(Home Landing)* | Cổng chào, phân luồng Bé & Phụ huynh, About tác giả | `00A_home_landing.png` | Đạt chuẩn Chibi Storybook viền nâu `#5C3D2E`, thể hiện cổng rừng, Nene, huy hiệu gỗ. Runtime thêm Tác giả mở modal Canvas với Chibi tác giả có idle/blink/wave/look hướng con trỏ và email liên hệ. | **Giữ nguyên tham chiếu; About là delta runtime riêng** |
| **00B** | Đăng nhập Google 1-chạm | Xác thực gia đình qua Route Handlers | `00B_google_auth.png` | Đạt chuẩn khung giấy da, nút Google to bản, chìa khóa Nene cổ tích. | **Giữ nguyên tham chiếu** |
| **00C** | Loading đầu game | Bootstrap → tải tài nguyên bắt buộc → 00A | `00C_loading.png` | **Đã có ảnh Founder bổ sung**; tham khảo rừng/track/actor, không runtime texture. | Thêm scope/animation/responsive và asset mapping; tiến độ thật, actor đúng profile khi sẵn sàng. |
| **01** | Tạo hồ sơ & Chọn nhân vật | 1 ô input biệt danh +12avatar chọn được, hai trang×6thẻ | `01_character_select.png` | Đạt chuẩn bố cục lưới chọn nhân vật Chibi và thẻ tên. | **Giữ nguyên tham chiếu** |
| **02** | Bản đồ thế giới phiêu lưu *(World Map)* | 2 views tuần tự: `world-overview` → `region-level-path` | `02_world_map.png` + `02_region_level_path.png` (ngang) | **Đã chuẩn hóa 100% Landscape**: Do game ép xoay ngang toàn màn hình nên đã bỏ bản portrait `02_region_level_path_portrait.png`. Overview đủ sáu vùng, không node; path là viewport sample cuộn được theo chiều ngang. | Review layout; dùng canonical HUD/frame/actors/nodes, không sao chép khác biệt asset hay chữ tiếng Anh trong ảnh. |
| **03** | Chạm & Đếm *(Tap & Count)* | Đếm trực quan từng vật thể, voice tiếng Việt | `03_tap_and_count.png` | Đạt chuẩn cành cây táo đỏ, Nene, bộ đếm số. | **Giữ nguyên tham chiếu** |
| **03A** | Kéo thả vật thể *(Drag & Drop)* | Phép cộng gộp vào / phép trừ bớt ra | `03A_drag_and_drop.png` | Đạt chuẩn giỏ táo, cơ chế kéo thả, phản hồi trực quan. | **Giữ nguyên tham chiếu** |
| **03B** | Trục số bước nhảy *(Number Line)* | Nhảy tiến/lùi trên phiến đá sỏi qua suối | `03B_number_line.png` | Đạt chuẩn suối rừng, phiến đá đánh số, nhân vật nhảy. | **Giữ nguyên tham chiếu** |
| **03C** | Cán cân so sánh *(Compare Balance)* | Cân bập bênh gỗ, so sánh số lượng / dấu `>`, `<`, `=` | `03C_compare_balance.jpg` | Đạt chuẩn cân bập bênh đĩa gỗ, giỏ quả, khay dấu so sánh. | **Giữ nguyên tham chiếu** (giữ file JPG gốc) |
| **03D** | Sắp xếp dãy số *(Sorting Eggs)* | Kéo trứng/gỗ số vào tổ theo thứ tự | `03D_sorting_eggs.png` | Đạt chuẩn cầu gỗ, tổ chim, trứng số thứ tự. *(Template dự phòng Phase 1)*. | **Giữ nguyên tham chiếu** |
| **03E** | Khối số còn thiếu *(Missing Number)* | Gắn phiến đá số vào đường đi / phép tính | `03E_missing_number.png` | Đạt chuẩn con đường đá cổ tích, khe khuyết số, phiến đá kéo thả. | **Giữ nguyên tham chiếu** |
| **03F** | Cổng xếp hình *(Puzzle Gate)* | Ghép hình phẳng (tròn, vuông, tam giác, chữ nhật) | `03F_puzzle_gate.png` | Đạt chuẩn cổng gỗ cổ thụ, các ổ khóa hình phẳng bo tròn. | **Giữ nguyên tham chiếu** |
| **03G** | Thử thách boss thân thiện *(Boss Review)* | Boss Thần Rừng / Bác Gấu giải câu đố chuỗi | `03G_friendly_boss.png` | Đạt chuẩn boss Gấu/Thần Rừng ngộ nghĩnh, dọn cây đổ, không bạo lực. | **Giữ nguyên tham chiếu** |
| **04** | Khen thưởng sau màn chơi *(Victory)* | Rương kho báu, sao, sồi, Hoan hô con | `04_victory_screen.png` | Đạt chuẩn rương gỗ mở bung quả sồi, 3 sao nhảy, banner chúc mừng. | **Giữ nguyên tham chiếu** |
| **04B** | Tổng kết lượt chơi & Nêu kỹ năng | Đánh giá 3 mức độ (Lá, Cành, Sao), nút Làm lại câu sai | `04B_summary_retry.png` | Đạt chuẩn bảng kết quả êm dịu, phân nhóm 3 mức độ, nút "LÀM LẠI CÂU SAI". | **Giữ nguyên tham chiếu** |
| **05** | Hòm thư nhiệm vụ bổ trợ Nene *(Remediation)* | Luyện tập 3 phút khắc phục câu sai | `05_remediation_quest.png` | Đạt chuẩn hòm thư phát sáng trên cây cổ thụ, cuộn giấy da nhiệm vụ. | **Giữ nguyên tham chiếu** |
| **06** | Tủ đồ của bé *(Closet & Hành trang)* | Thử phụ kiện Chibi bằng sao và sồi tích lũy | `06_closet.png` | Đạt chuẩn bục gỗ xoay nhân vật, khay đồ nón rơm, balo, cánh thiên thần. | **Giữ nguyên tham chiếu** |
| **07** | Sổ nhật ký thám hiểm *(Adventure Journal)* | Hồ sơ bé & Sổ nhật ký học tập 3 mức độ | `07_adventure_journal.png` | Đạt chuẩn cuốn sổ gỗ giấy da 2 trang: Hồ sơ Chibi và Nhật ký Mức 1/2/3. | **Giữ nguyên tham chiếu** |
| **08** | Cấu hình tài khoản gia đình | Quản lý phụ huynh, gạt gỗ Vượt cấp | `08_family_settings.png` | Đạt chuẩn bảng điều khiển phụ huynh phiến gỗ mộc mạc, bảo mật. | **Giữ nguyên tham chiếu** |
| **18** | Tạm dừng & Điều khiển phụ huynh *(Pause)* | Popup tạm dừng, slider âm lượng, giảm rung | `18_pause_controls.png` | Đạt chuẩn modal gỗ giấy da treo giữa màn, dừng gameplay an toàn. | **Giữ nguyên tham chiếu** |
| **20B** | Trạng thái mất mạng & Ngoại tuyến | Chơi offline IndexedDB, tự sync khi có mạng | `20B_offline_state.png` | Đạt chuẩn chim bồ câu ngủ gật đáng yêu, thông báo êm dịu góc màn hình. | **Giữ nguyên tham chiếu** |
| **20C** | Trạng thái âm thanh lỗi / Mất asset | Chuyển Nene cử chỉ tay & phụ đề trực quan | `20C_audio_or_asset_fallback.png` | Đạt chuẩn Nene làm cử chỉ trực quan thay lời đọc, icon loa êm ái. | **Giữ nguyên tham chiếu** |
| **20D** | Trạng thái phiên đăng nhập hết hạn | Hết hạn OAuth, thông báo nhẹ, giữ offline | `20D_expired_session.png` | Đạt chuẩn khung giấy da thân thiện, không lộ mã lỗi kỹ thuật. | **Giữ nguyên tham chiếu** |

> **Ghi chú về tài liệu đồ họa phụ trợ:**
> - `CS_character_reference_sheet.png`: Bảng chuẩn nhận diện nhân vật (Character Reference Sheet), không phải màn hình độc lập.
> - `summary_board.png`: Từng được nhắc đến trong một số brief cũ; thực tế đã được hợp nhất hoàn toàn vào màn **`04B`** (`04B_summary_retry.png`) và **`07`** (`07_adventure_journal.png`). Không cần tạo file rời gây dư thừa.

---

## 2. Ánh Xạ Chi Tiết 10 Màn Chơi Tạo Sẵn (Seed Data) Vào Mechanic Template

Dữ liệu nguồn: `docs/seed-levels-phase1.json` — 100% nội dung SGK "Kết nối tri thức với cuộc sống" Lớp 1 (Quyết định 3588/QĐ-BGDĐT).

| STT | Level ID | Tên Bài Chơi | Mức Độ Nhận Thức (Bộ GD&ĐT) | Biểu Tượng | Mechanic trong JSON | Template Màn Hình Ánh Xạ | Tương Tác & Nội Dung Câu Hỏi | Điểm Lưu Ý / Điểm Cần Chốt |
|:---:|:---:|---|---|:---:|:---:|:---:|---|---|
| **1** | `nf_001` | Đếm Táo Ngọt Cùng Nene | Mức 1 — Nhận Biết Nhanh Nhạy | Chiếc lá | `tap_count` | **03** *(Tap & Count)* | Chạm vào 4 quả táo đỏ trên cành cây; đếm to 1, 2, 3, 4 kèm giọng Nene. | Template chuẩn, map 1:1. |
| **2** | `nf_002` | Thu Hoạch Quả Sồi Vàng | Mức 1 — Nhận Biết Nhanh Nhạy | Chiếc lá | `tap_count` | **03** *(Tap & Count)* | Chạm đếm 7 quả sồi vàng rơi trên thảm cỏ rừng; đếm 1 đến 7. | Tái dùng template 03, thay đổi asset quả sồi & số đếm mục tiêu 7. |
| **3** | `nf_003` | Khu Vườn Hình Phẳng Kỳ Diệu | Mức 1 — Nhận Biết Nhanh Nhạy | Chiếc lá | `puzzle_gate` | **03F** *(Puzzle Gate)* | Đặt bánh hình tròn và hình vuông vào đúng đĩa gỗ tương ứng. | Template 03F nhận 4 hình phẳng (tròn, vuông, tam giác, chữ nhật), 2 slot mục tiêu. |
| **4** | `nf_004` | Bên Nào Nhiều Quả Hơn? | Mức 1 — Nhận Biết Nhanh Nhạy | Chiếc lá | `compare_balance` | **03C** *(Compare Balance)* | Cân bập bênh: Đĩa trái 5 dâu tây, đĩa phải 3 cà rốt. Bé chạm chọn đĩa nhiều hơn. | Template 03C ở mode so sánh số lượng trực quan (Visual Quantity Comparison). |
| **5** | `nf_005` | Gộp Quả Vào Giỏ Thần Kỳ | Mức 2 — Tính Toán Vững Vàng | Cành cây | `drag_drop` | **03A** *(Drag & Drop)* | Trong giỏ có sẵn 3 táo đỏ; bé kéo thêm 2 quả táo ngoài vào giỏ ($3 + 2 = 5$). | Phép cộng gộp vào. Hiển thị phương trình động $3 + 2 = 5$. |
| **6** | `nf_006` | Chia Sẻ Cà Rốt Cho Thỏ Trắng | Mức 2 — Tính Toán Vững Vàng | Cành cây | `drag_drop` | **03A** *(Drag & Drop)* | Có 6 cà rốt, bé kéo 2 củ tặng bạn Thỏ ($6 - 2 = 4$). | Phép trừ bớt ra. Tái dùng template 03A ở mode gạt bớt vật phẩm ra ngoài. |
| **7** | `nf_007` | Cán Cân Bập Bênh Thăng Bằng | Mức 2 — Tính Toán Vững Vàng | Cành cây | `compare_balance` | **03C** *(Compare Balance)* | Cân có số 6 bên trái và số 8 bên phải; kéo dấu `<`, `>`, `=` vào đĩa trung tâm ($6 < 8$). | Template 03C ở mode điền dấu so sánh (Comparison Signs). |
| **8** | `nf_008` | Bước Nhảy Trên Phiến Đá Sỏi | Mức 2 — Tính Toán Vững Vàng | Cành cây | `number_line` | **03B** *(Number Line)* | Dãy suối số $4, 5, [?], 7$; kéo hoặc chọn phiến đá số 6 để nhân vật nhảy qua. | Trục số nhảy; nhân vật của bé và Nene cùng nhảy parabol qua suối. |
| **9** | `nf_009` | Câu Đố Giúp Bác Gấu Nâu | Mức 3 — Thử Thách Thông Minh | Ngôi sao | `compare_balance` *(Ghi trong JSON gốc)* | **03E** *(Missing Number)* — **[ĐÃ CHỐT QUYẾT ĐỊNH]** | Bác Gấu có 4 quả lê, Nhím có 5 quả lê; tính tổng ($4 + 5 = 9$) và gắn phiến đá số 9 vào ô trống. | **✅ QUYẾT ĐỊNH ĐÃ ĐƯỢC FOUNDER PHÊ DUYỆT:** Giữ nguyên 100% file `docs/seed-levels-phase1.json` gốc. Khi triển khai runtime ở Bước 3, client sử dụng **Data Adapter** rõ ràng để ánh xạ bài chơi này sang template **`03E — Missing Number`** (hiển thị phiến đá số 9 để bé kéo thả vào ô kết quả). Tuyệt đối **không ánh xạ sang `03A`** và **không ép bài này vào cân bập bênh `03C`**. Chưa viết code adapter trong bước mockup. |
| **10** | `nf_010` | Thử Thách Boss Thần Rừng Cổ Thụ | Mức 3 — Thử Thách Thông Minh | Ngôi sao | `boss_review` | **03G** *(Friendly Boss)* | Thần Rừng thử thách 3 bước: (1) Đếm nấm (8); (2) Phép cộng ($5 + 3 = 8$); (3) Điền dấu ($8 = 8$). | Chuỗi 3 vòng liên hoàn; hoàn thành dọn cây đổ mở đường sang Làng Phép Cộng. |

> **Nhận xét về 2 Template còn lại (`03D` và `03E`):**
> - Template **`03D`** *(Sorting Eggs — Sắp xếp dãy số)*: Đã có sẵn mockup hoàn chỉnh `03D_sorting_eggs.png`. Trong 10 seed level ban đầu chưa có bài sắp xếp số, template này phục vụ thực hành bổ trợ `05` bằng `nf_008.fullSequence` đã có, không tạo level thứ 11, không thêm thưởng hoặc báo cáo nhận thức từ câu hỏi chưa có trong seed. Retry câu sai nf_008 vẫn ở 03B.
> - Template **`03E`** *(Missing Number — Khối số còn thiếu)*: Đã có sẵn mockup `03E_missing_number.png`, phục vụ chuẩn xác cho bài toán điền khuyết như `nf_009`.

---

## 3. Đặc Tả Chi Tiết Từng Màn Hình: Luồng, Nội Dung & Tương Tác

### Màn 00A — Cổng Vào Thế Giới Game *(Home Landing)*
- **Đối tượng & Quyền:** Bé & Phụ huynh truy cập lần đầu hoặc mở lại ứng dụng.
- **Luồng vào (Entry):** Sau `00C/initial-loading` khi tài nguyên landing bắt buộc đã ready.
- **Luồng ra (Exit):**
  - Bấm nút **"BẮT ĐẦU CHƠI NGAY"** $\rightarrow$ Kiểm tra trạng thái đăng nhập. Nếu chưa có phiên $\rightarrow$ `00B`; Nếu đã có hồ sơ bé $\rightarrow$ `02`.
  - Bấm nút **"KHÁM PHÁ CÙNG CHA MẸ"** $\rightarrow$ `00B` hoặc dẫn hướng giới thiệu.
- **Nội dung hiển thị:** Cổng rừng cổ tích rợp bóng cây; mây trôi đa tầng Parallax; Sóc Nene vẫy tay chào; biển gỗ với title runtime "Vùng đất toán học" và mô tả "Cùng Nene khám phá vùng đất toán tiểu học"; 2 nút bấm gỗ to bản.
- **Tương tác & Phản hồi xúc giác:**
  - Nene idle thở nhẹ, thỉnh thoảng chớp mắt và vẫy tay chào.
  - Con trỏ rê gần Nene $\rightarrow$ Nene quay đầu nhìn theo và vẫy gọi nhẹ (Proximity).
  - Nút gỗ có hiệu ứng nảy co dãn (Squash & Stretch) khi nhấn, âm gỗ tactile *thump*.
  - Hitbox nút gỗ lớn $\ge 220\text{px} \times 88\text{px}$.

---

### Màn 00B — Đăng Nhập Google Gia Đình *(Google Auth)*
- **Đối tượng & Quyền:** Cha mẹ thao tác (Bé quan sát).
- **Luồng vào (Entry):** Từ nút bấm ở `00A`, hoặc từ popup hết phiên `20D`.
- **Luồng ra (Exit):**
  - Đăng nhập thành công $\rightarrow$ Kiểm tra API `/api/child-profile`: Nếu chưa có hồ sơ $\rightarrow$ `01`; Nếu đã có hồ sơ $\rightarrow$ `02`.
  - Bấm nút đóng / quay lại $\rightarrow$ `00A`.
- **Nội dung hiển thị:** Khung giấy da viền gỗ cổ tích; huy hiệu ổ khóa Nene phát sáng; thông điệp thân thiện: *"Đăng Nhập Bằng Google Để Lưu Tiến Độ Của Con"*; cam kết bảo mật thông tin học đường; nút Google OAuth chuẩn nhận diện.
- **Tương tác & Phản hồi xúc giác:**
  - Nhấn nút Google: Nút lún nhẹ, xoay hiệu ứng chờ thân thiện, gọi Next.js Route Handlers `/api/auth/*`.
  - Khóa Nene phát ánh sáng lấp lánh (sparkle) khi xác thực thành công.
  - Hỗ trợ đóng modal êm dịu, không giật màn hình.

---

### Màn 00C — Loading đầu game *(Initial Loading)*
- **Entry/Exit:** Mở app → bootstrap pack nhỏ → `00C` → `00A` khi required landing assets/config ready. Landing giữ flow auth/profile hiện có; loading không tự đăng nhập.
- **Reference:** `docs/ui-mockups/00C_loading.png` (2834×1472); style/layout only, không bake ảnh toàn màn vào runtime.
- **Data/UI:** title runtime **Vùng đất toán học** dùng chung branding với 00A (không lấy chữ cũ trong mockup); progress thực từ loader; track/fill và phần trăm nếu có render riêng, không chạy phần trăm giả. Required failure có retry/`20C`; offline chỉ dùng dữ liệu/asset đủ trong cache (`20B`).
- **Actors/animation:** reuse Nene model `idle/blink` và lá/sao/sồi; avatar chỉ xuất hiện sau khi profile và asset đúng `chosenAvatarId` ready, trước đó Nene-only. Không hardcode bé mẫu hoặc load cả 12 pack chỉ cho loader. Reduced-motion tĩnh, không phụ thuộc audio.
- **Assets:** minimal boot pack độc lập bulk scene assets; canonical wooden banner/progress-track/fill, background layer chung với landing nếu cùng context; generate variant khi cần, không buộc giống mockup.
- **Responsive/QA:** portrait stack track/actor trong safe area; landscape track giữa và actors phía dưới, không crop actor. Founder kiểm tra cold/cached start, ready, failure/retry, offline, profile states và reduced-motion trên bốn viewport. Chi tiết [shared workflow §5](../shared-asset-screen-workflow.md#5-00c--loading-đầu-game-dùng-tiếp-ở-phase-3).

---

### Màn 01 — Tạo Hồ Sơ & Chọn Nhân Vật *(Character Select)*
- **Đối tượng & Quyền:** Bé tự chọn hình mẫu (Cha mẹ hỗ trợ gõ tên nếu cần).
- **Luồng vào (Entry):** Sau khi xác thực Google thành công ở tài khoản mới.
- **Luồng ra (Exit):** Chọn xong nhân vật và nhập tên $\rightarrow$ Bấm nút "BẮT ĐẦU KHÁM PHÁ" $\rightarrow$ Lưu qua Route Handler `/api/child-profile` $\rightarrow$ Chuyển vào `02`.
- **Nội dung hiển thị:**
  - Catalog 12 ID theo Phụ lục K: chỉ Bé Bo Siêu Nhân, Bé Miu Tai Mèo và Dino chọn được ở Phase 1; 9 thẻ còn lại khóa/Sắp ra mắt. Bin/Bông/Nhím là gợi ý biệt danh, không phải model identity bổ sung.
  - **Duy nhất 1 ô nhập text**: *"Tên hoặc Biệt danh của con"*.
  - Khay chạm tên gợi ý nhanh (*Bo*, *Bin*, *Bông*, *Nhím*, *Miu*...).
- **Tương tác & Phản hồi xúc giác:**
  - Chạm vào thẻ nhân vật: Thẻ nảy lên (Squash & Stretch), viền sáng màu vàng ấm, nhân vật được chọn vẫy tay nhảy mừng và phát âm thanh chào vui tai.
  - Ô input chạm vào mở bàn phím ảo mượt mà; các nút gợi ý tên chạm vào tự điền ngay lập tức.
  - Nút xác nhận sáng bừng và rung rinh nhẹ khi đã chọn đủ avatar và có tên.

---

### Màn 02 — Bản Đồ Thế Giới Phiêu Lưu *(World Map)*
- **Đối tượng & Quyền:** Bé & Cha mẹ cùng xem hành trình.
- **Luồng vào (Entry):** Từ `01` (vừa tạo hồ sơ), từ `00B` (đăng nhập có sẵn), hoặc từ `04` / `04B` (hoàn thành/thoát game).
- **Luồng ra (Exit):**
  - Tại `world-overview`, chọn landmark Rừng Số Học đang mở và đi vào vùng $\rightarrow$ transition tới `region-level-path` của `number_forest`.
  - Tại `region-level-path`, chọn level node khả dụng $\rightarrow$ chuyển vào mechanic gameplay tương ứng (`03`, `03A` đến `03G`).
  - Nút quay lại trong path map $\rightarrow$ `world-overview`; không đi thẳng từ world overview vào gameplay.
  - Chạm hòm thư $\rightarrow$ `05` (Remediation Quest).
  - Chạm balo hành trang $\rightarrow$ `06` (Closet & Tủ đồ).
  - Chạm avatar bé ở góc trên $\rightarrow$ `07` (Sổ nhật ký thám hiểm).
  - Chạm bánh răng gỗ $\rightarrow$ `18` (Pause & Cài đặt).
- **Nội dung hiển thị (2 view tuần tự dưới screen ID `02`; mỗi lần chỉ hiện một view):**
  - **State 1 (`world-overview`):** Hiển thị toàn cảnh Vương Quốc Lớp 1 với đủ 6 vùng đất:
    1. *Rừng Số Học* (Active, rực rỡ màu sắc, có avatar bé và Nene đứng vẫy).
    2. *Làng Phép Cộng* (Grayscale, mây trắng bao phủ, ổ khóa gỗ).
    3. *Dòng Sông Phép Trừ* (Grayscale, khóa).
    4. *Thành Phố Hình Khối* (Grayscale, khóa).
    5. *Đỉnh Núi Đo Lường* (Grayscale, khóa).
    6. *Lâu Đài Thời Gian* (Grayscale, khóa).
    *(4 hòn đảo Lớp 2–5 nằm ngoài biển xa, có sương mù khóa).*
  - **View 2 (`region-level-path?regionId=number_forest`):** Chỉ sau khi bé chọn và đi vào Rừng Số Học mới chuyển sang path map riêng; không phủ level nodes lên `world-overview`:
    - Path là danh sách node cuộn được, dựng từ toàn bộ level data của region và kéo dài theo số level hiện có; không có giới hạn UI cố định 10/12. MVP ban đầu có 10 seed levels; Forest hiện có 18 placements. Đây là số lượng nội dung hiện tại chứ không phải giới hạn layout.
    - Renderer lấy `levelId`, thứ tự, progress/current/locked và cờ boss từ normalized region-level view model. Model có `isBoss: true` nhận cờ nhỏ trên node chuẩn; không suy ra boss từ node index, không biến node thành tượng/đảo boss riêng. Với seed Phase 1 giữ nguyên, adapter lấy role boss đã duyệt của `nf_010` để tạo metadata runtime; không sửa seed JSON. Curriculum hiện tại có thể xếp boss cuối, nhưng UI vẫn hiển thị cờ theo metadata.
    - Avatar bé (`chosenAvatarId`) cùng bạn Nene đứng ở vị trí level hiện tại.
    - Thanh hiển thị tổng sao vàng và quả sồi tích lũy ở góc trên.
- **Tương tác & Phản hồi xúc giác:**
  - Ở `world-overview`, chỉ landmark vùng active phản hồi chọn/enter; ở path map, node level khả dụng có phản hồi riêng.
  - Năm vùng Lớp 1 đang khóa và các đảo Lớp 2–5 là landmark trang trí bất hoạt: không click/tap, không hover/focus affordance, không rung/bloop như thể là nút. Trạng thái khóa phải đọc được bằng màu xám/mây/ổ khóa; chỉ vùng Rừng đang mở phản hồi chọn.
  - Nhân vật bé bước/nhảy nhót trên con đường mòn khi đổi level.

---

### Màn 03 — Chạm & Đếm *(Tap & Count)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Chọn level 1 (`nf_001`) hoặc level 2 (`nf_002`) từ bản đồ `02`.
- **Luồng ra (Exit):** Đếm đủ số lượng $\rightarrow$ Tự động chuyển tiếp vào `04` (Victory).
- **Nội dung hiển thị:** Cành cây cổ tích hoặc thảm cỏ; các vật phẩm cần đếm (táo đỏ hoặc quả sồi vàng) xuất hiện ngẫu nhiên; avatar bé và Nene đứng góc dưới quan sát; bảng gỗ câu hỏi và số đếm lớn.
- **Tương tác & Phản hồi xúc giác:**
  - Hitbox mỗi vật thể $\ge 64\text{px} \times 88\text{px}$.
  - Chạm vào từng quả: Quả co nhún (Squash), phát ra hạt sáng lấp lánh (sparkle), số đếm nảy lên (1, 2, 3...) kèm giọng đọc tiếng Việt chuẩn to rõ.
  - Quả đã đếm đổi sang trạng thái sáng viền vàng, không đếm lại.
  - Sau 3 giây bé không chạm $\rightarrow$ Nene nghiêng đầu nhắc nhở bằng giọng đọc êm ái.

---

### Màn 03A — Kéo Thả Vật Thể *(Drag & Drop)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Chọn level 5 (`nf_005`) hoặc level 6 (`nf_006`) từ bản đồ `02`.
- **Luồng ra (Exit):** Hoàn thành phép tính $\rightarrow$ `04` (nếu đúng) hoặc `04B` (nếu sai lượt).
- **Nội dung hiển thị:** Giỏ gỗ hoặc khay quả; các vật phẩm nằm trên thảm cỏ; bảng phương trình toán học động ($3 + 2 = ?$ hoặc $6 - 2 = ?$); Nene và nhân vật Chibi đứng bên giỏ cổ vũ.
- **Tương tác & Phản hồi xúc giác:**
  - Chạm và kéo vật thể: Vật nhấc bổng lên có bóng đổ (drop shadow), ngón tay che không bị khuất quả.
  - Nam châm tự hút (Magnetic Snap) khi đưa quả lại gần miệng giỏ trong bán kính $< 50\text{px}$.
  - Thả đúng: Giỏ phồng to nảy lên, âm thanh chuông chime thánh thót vang lên, số trên bảng cập nhật động.
  - Thả nhầm / ra ngoài: Vật thể lượn nhẹ nhàng quay về vị trí ban đầu kèm âm *whoosh* êm ái, Nene động viên *"Thử lại nào bé ơi!"*.

---

### Màn 03B — Trục Số Bước Nhảy *(Number Line)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Chọn level 8 (`nf_008`) từ bản đồ `02`.
- **Luồng ra (Exit):** Hoàn thành dãy số $\rightarrow$ `04` hoặc `04B`.
- **Nội dung hiển thị:** Con suối trong vắt với các phiến đá sỏi đánh số nổi ($4, 5, [?], 7$); khay các phiến đá lựa chọn ($3, 6, 8$) ở phía dưới; nhân vật bé đứng ở phiến đá xuất phát, Nene bay bên cạnh.
- **Tương tác & Phản hồi xúc giác:**
  - Chạm chọn phiến đá số 6 $\rightarrow$ Phiến đá bay vào chỗ trống, khớp vào vị trí với âm thanh tactile đá lún đầm chắc.
  - Nhân vật bé thực hiện bước nhảy hình parabol đàn hồi lần lượt qua từng phiến đá $4 \rightarrow 5 \rightarrow 6 \rightarrow 7$, chân chạm đá tạo vòng nước loang và bụi sao.

---

### Màn 03C — Cán Cân So Sánh *(Compare Balance)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Chọn level 4 (`nf_004`) hoặc level 7 (`nf_007`) từ bản đồ `02`.
- **Luồng ra (Exit):** Cân thăng bằng / chọn đúng $\rightarrow$ `04` hoặc `04B`.
- **Nội dung hiển thị:** Cán cân bập bênh bằng gỗ tự nhiên đặt giữa rừng; hai đĩa cân chứa vật phẩm (5 dâu vs 3 cà rốt) hoặc chứa phiến số ($6$ và $8$); khay gỗ chứa các dấu `>`, `<`, `=`.
- **Tương tác & Phản hồi xúc giác:**
  - Cán cân nghiêng chuyển động vật lý mượt mà dựa theo trọng lượng hai bên.
  - Kéo thả dấu so sánh vào đĩa trung tâm giữa hai vế: Khi đặt đúng dấu `<`, cân bập bênh từ từ chuyển động về vị trí thăng bằng ổn định, Nene vỗ tay nhảy cẫng, phát âm thanh hợp âm vui tươi.

---

### Màn 03D — Sắp Xếp Dãy Số *(Sorting Eggs)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Mở từ nhiệm vụ mở rộng hoặc bài tập bổ trợ.
- **Luồng ra (Exit):** Sắp xếp đúng thứ tự $\rightarrow$ `04` hoặc `04B`.
- **Nội dung hiển thị:** Cây cầu gỗ vắt qua khe núi; các tổ chim có đánh dấu thứ tự từ bé đến lớn (hoặc từ lớn đến bé); các quả trứng chim mang số nằm rải rác.
- **Tương tác & Phản hồi xúc giác:**
  - Kéo từng quả trứng đặt vào tổ chim tương ứng.
  - Khi trứng đặt đúng tổ: Hào quang vàng bừng sáng, tiếng chim non líu lo vang lên.
  - Đặt sai: Trứng nảy nhẹ quay về chỗ cũ, không có âm thanh trừng phạt.

---

### Màn 03E — Khối Số Còn Thiếu *(Missing Number)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Chọn level 9 (`nf_009`) hoặc câu đố bổ trợ.
- **Luồng ra (Exit):** Điền đúng số $\rightarrow$ `04` hoặc `04B`.
- **Nội dung hiển thị:** Con đường đá cổ tích dẫn vào lều Bác Gấu; các phiến đá có phép tính $4 + 5 = [\ ]$; khay phiến đá số ở dưới; Bác Gấu Nâu và Nhím ôm giỏ lê đứng bên đường.
- **Tương tác & Phản hồi xúc giác:**
  - Kéo phiến đá mang số 9 gắn vào ô trống.
  - Phiến đá gắn khít vào khe đá, hiệu ứng ánh sáng gợn sóng lan tỏa dọc con đường, Bác Gấu mỉm cười trao quả lê cho bé.

---

### Màn 03F — Cổng Xếp Hình *(Puzzle Gate)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Chọn level 3 (`nf_003`) từ bản đồ `02`.
- **Luồng ra (Exit):** Ghép đúng các hình $\rightarrow$ Cánh cổng mở ra $\rightarrow$ `04` (Victory).
- **Nội dung hiển thị:** Cổng thành gỗ cổ thụ uy nghiêm; trên cánh cổng có hai ổ khóa khoét rỗng, chọn từ hình tròn, vuông, tam giác, chữ nhật; khay chứa các khối hình bằng gỗ sơn màu pastel tươi sáng.
- **Tương tác & Phản hồi xúc giác:**
  - Kéo hình tròn vào ổ khóa hình tròn: Hình tự động hút xoay nhẹ căn khớp, phát giọng đọc tiếng Việt rõ ràng: *"Hình tròn!"*.
  - Khi ghép đủ các hình yêu cầu: Dây leo rụt lại, then cài bật mở, hai cánh cổng từ từ mở rộng kèm làn bụi tiên lấp lánh dẫn lối cho bé.

---

### Màn 03G — Thử Thách Boss Thân Thiện *(Boss Review)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Chọn level 10 (`nf_010`) từ bản đồ `02`.
- **Luồng ra (Exit):** Hoàn thành cả 3 bước đố $\rightarrow$ Nhận Huy hiệu Thần Rừng $\rightarrow$ `04` (Victory đặc biệt).
- **Nội dung hiển thị:** Thần Rừng Cổ Thụ khổng lồ hiền từ với bộ râu lá cây rậm rạp; thân cây đổ chắn ngang đường; thanh tiến độ 3 vòng thử thách hiển thị bằng 3 chiếc lá phát sáng; bảng đố tương tác ở trung tâm.
- **Tương tác & Phản hồi xúc giác:**
  - Boss thở nhịp nhàng, biểu cảm ngộ nghĩnh, chớp mắt thân thiện (tuyệt đối không có yếu tố bạo lực/đáng sợ).
  - Vòng 1: Đếm nấm $\rightarrow$ Thần Rừng cười gật đầu, 1 cành cây đổ được dọn.
  - Vòng 2: Phép tính gộp $5 + 3 = 8$ $\rightarrow$ Thân cây thứ hai được nhấc bổng.
  - Vòng 3: Điền dấu so sánh $8 = 8$ $\rightarrow$ Toàn bộ chướng ngại vật tan biến, con đường rực sáng hoa cỏ, Thần Rừng cúi mình trao tặng Huy hiệu Rừng Xanh.

---

### Màn 04 — Khen Thưởng Sau Màn Chơi *(Victory)*
- **Đối tượng:** Bé trực tiếp tận hưởng thành quả.
- **Luồng vào (Entry):** Khi hoàn thành tốt toàn bộ câu hỏi của màn chơi.
- **Luồng ra (Exit):**
  - Bấm nút **"TIẾP TỤC"** $\rightarrow$ Quay lại bản đồ `02` ở level tiếp theo.
  - Bấm nút **"CHƠI LẠI"** $\rightarrow$ Khởi động lại màn chơi hiện tại.
- **Nội dung hiển thị:** Biển gỗ rực rỡ khắc dòng chữ: **"HOAN HÔ CON!"**; 3 ngôi sao vàng lần lượt nhảy ra lấp lánh; rương kho báu gỗ mở nắp bung tỏa quả sồi vàng ($+30$ quả sồi); pháo hoa giấy (confetti) rơi chậm nhiều màu; nhân vật bé và Nene nhảy cẫng ăn mừng; 2 nút bấm gỗ to bản: "TIẾP TỤC" và "CHƠI LẠI".
- **Tương tác & Phản hồi xúc giác:**
  - Nhịp điệu chiến thắng rộn rã: Sao 1 $\rightarrow$ Sao 2 $\rightarrow$ Sao 3 lần lượt bung nở với hiệu ứng âm thanh thăng tiến (Arpeggio chime).
  - Quả sồi bay từ rương vào quầy đếm góc trên màn hình, số đếm nhảy tăng dần nhịp nhàng.
  - Chạm vào màn hình tạo thêm các chùm pháo hoa giấy nhỏ li ti.

---

### Màn 04B — Tổng Kết Lượt Chơi & Nêu Kỹ Năng Cần Luyện
- **Đối tượng:** Bé & Cha mẹ cùng xem và hỗ trợ con.
- **Luồng vào (Entry):** Khi kết thúc lượt chơi mà có ít nhất 1 câu bé chưa làm đúng.
- **Luồng ra (Exit):**
  - Bấm nút to bản **"LÀM LẠI CÂU SAI"** $\rightarrow$ Khởi chạy ngay phiên chơi chỉ chứa các câu bé vừa làm sai (cùng mechanic của level đó), không ép bé làm lại các câu đã đúng; **khi bé hoàn thành câu làm lại, hệ thống thưởng 5 hạt sồi động viên sự chăm chỉ của bé chứ không phải bằng 0** (không cộng sao).
  - Bấm nút **"VỀ BẢN ĐỒ"** $\rightarrow$ Quay về `02` (tiến độ được ghi nhận an toàn).
- **Nội dung hiển thị:** Bảng gỗ giấy da dịu êm; dòng chữ ấm áp: *"Con làm tốt lắm! Cùng Nene rèn luyện thêm chút xíu nhé"*; Phân loại kết quả theo đúng chuẩn 3 Mức độ nhận thức của Bộ GD&ĐT:
  - *Mức 1 — Chiếc lá:* Nhận biết nhanh nhạy (Đạt $2/2$).
  - *Mức 2 — Cành cây:* Tính toán vững vàng (Cần chú ý bài phép trừ).
  - *Mức 3 — Ngôi sao:* Thử thách thông minh.
  - Nhân vật bé và Nene nở nụ cười hiền từ, Nene nghiêng đầu chỉ tay vào kỹ năng cần luyện.
- **Tương tác & Phản hồi xúc giác:**
  - Tuyệt đối không có dấu $X$ đỏ, không có âm buzzer hay bảng điểm số phạt.
  - Nút **"LÀM LẠI CÂU SAI"** nổi bật bằng màu cam pastel ấm áp, rung rinh mời gọi bé thử sức lại với tâm thế hào hứng.

---

### Màn 05 — Hòm Thư Nhiệm Vụ Bổ Trợ Nene *(Remediation Quest)*
- **Đối tượng:** Bé trực tiếp chơi.
- **Luồng vào (Entry):** Bấm vào icon hòm thư rung rinh phát sáng trên bản đồ `02`.
- **Luồng ra (Exit):**
  - Bấm nút "NHẬN NHIỆM VỤ" $\rightarrow$ Mở màn mini-game 3 phút khắc phục đúng dạng bài bé hay nhầm.
  - Bấm nút đóng $\rightarrow$ Quay lại bản đồ `02`.
- **Nội dung hiển thị:** Hòm thư gỗ trên thân Cây Cổ Thụ mở nắp; cuộn giấy da cổ tích trải ra với lời nhắn dễ thương của Nene: *"Bé ơi, giúp bạn Thỏ Trắng hái 3 củ cà rốt giòn ngọt nhé!"* ($5 - 2 = ?$); phần thưởng gấp đôi: $2 \times$ Quả sồi vàng.
- **Tương tác & Phản hồi xúc giác:**
  - Hòm thư có animation rung rinh lắc lư phát ánh sáng đom đóm mời gọi.
  - Cuộn giấy da mở ra bằng hiệu ứng dãn nở đàn hồi mượt mà; chạm vào nút nhận nhiệm vụ chuyển cảnh êm dịu vào bài tập ngắn 3 phút.

---

### Màn 06 — Tủ Đồ Của Bé *(Closet & Hành Trang)*
- **Đối tượng:** Bé tự do trải nghiệm (Cha mẹ cùng xem).
- **Luồng vào (Entry):** Bấm vào icon balo hành trang trên bản đồ `02`.
- **Luồng ra (Exit):** Bấm nút mũi tên gỗ quay lại $\rightarrow$ Bản đồ `02`.
- **Nội dung hiển thị:** Căn phòng gác mái bằng gỗ ấm cúng; biển gỗ **"TỦ ĐỒ CỦA BÉ"**; nhân vật Chibi của chính bé (`chosenAvatarId`) đứng trên bục gỗ tròn xoay; giá kệ trưng bày các phụ kiện: Nón rơm thám hiểm, Balo khủng long con, Cánh thiên thần nhỏ, Bờm tai mèo dễ thương; hiển thị giá quy đổi bằng sao và quả sồi tích lũy.
- **Correction 01/10/2026:** Khay gỗ canonical không có sao trên đầu; thẻ đồ đã có có công tắc bật/tắt, nút Mặc vào/Tháo ra. Thử/Hoàn tác tách khỏi trang phục đã lưu. Fit đầu/lưng riêng theo nhân vật × bốn góc, hỗ trợ override art từng cặp; đo frame theo silhouette thật để không clip cánh/bờm. Xem hợp đồng 06 trong `03-client-ui-animation.md`; ba hero MVP có fit draft, chín hero deferred chỉ được mở sau khi bổ sung và nghiệm thu matrix fit của riêng họ.
- **Tương tác & Phản hồi xúc giác:**
  - Chạm vuốt bục gỗ: Nhân vật Chibi xoay vòng các góc $360^\circ$, biểu cảm thích thú, chớp mắt cười tươi.
  - Chạm thử đồ: Phụ kiện lập tức ướm lên người nhân vật, nhân vật làm động tác tạo dáng (pose) hào hứng.
  - Bấm mua/mở khóa: Âm thanh leng keng quả sồi rơi, ngôi sao bung tỏa xác nhận trang bị thành công.

---

### Màn 07 — Sổ Nhật Ký Thám Hiểm Của Bé *(Adventure Journal)*
- **Đối tượng:** Bé & Cha mẹ cùng xem và đồng hành.
- **Luồng vào (Entry):** Bấm vào khung ảnh đại diện Avatar của bé ở góc trên bản đồ `02`.
- **Luồng ra (Exit):** Bấm nút gấp sổ / quay lại $\rightarrow$ Bản đồ `02`.
- **Nội dung hiển thị (Thiết kế Cuốn Sổ Mở 2 Trang Độc Lập):**
  - **Trang 1 (Trang Trái) — Hồ Sơ Thám Hiểm:**
    - Hình đại diện Chibi của bé (đúng `chosenAvatarId`).
    - Biệt danh thân yêu của bé.
    - Tổng số ⭐ Sao vàng và 🌰 Quả sồi đã tích lũy.
    - Huy hiệu danh dự đạt được (Huy hiệu Rừng Số Học).
  - **Trang 2 (Trang Phải) — Nhật Ký Học Tập Cùng Con:**
    - Thời gian đồng hành tuần qua (dữ liệu thật, ví dụ: 45 phút).
    - Báo cáo năng lực chuẩn 3 Mức độ nhận thức của Bộ GD&ĐT (Hiển thị bằng biểu tượng trực quan nhẹ nhàng: Chiếc lá - Mức 1, Cành cây - Mức 2, Ngôi sao - Mức 3).
    - Mục ghi nhận: *"Những bài con đang luyện tập thêm"*.
    - Nút to bản: **"LÀM LẠI CÂU SAI"** (mở queue các câu bé làm chưa đúng gần đây).
    - Lời nhắn nhủ ấm áp từ bạn Nene.
- **Tương tác & Phản hồi xúc giác:**
  - 100% Canvas 2D Phaser, không phải web dashboard khô khan.
  - Hiệu ứng lật trang sổ giấy da lách cách sống động; chuyển tab giữa Hồ sơ và Nhật ký mượt mà.
  - Phụ huynh và bé tuyệt đối không có quyền chỉnh sửa đề bài hay nội dung game.

---

### Màn 08 — Cấu Hình Tài Khoản Gia Đình *(Family Settings)*
- **Đối tượng:** Cha mẹ quản lý an toàn.
- **Delta 05/10/2026:** ĐĂNG XUẤT server-confirmed → 00B, Google hiện bộ chọn account/thêm account. Giữ profiles/queue theo từng gia đình; lỗi/timeout không báo thành công. Cài đặt reuse canonical panel/plate; Founder mobile/cookie QA pending. [Handoff](../../CHANGELOG.md#log-0080).
- **Luồng vào (Entry):** Mở từ khu vực phụ huynh hoặc menu cài đặt bảo mật.
- **Luồng ra (Exit):** Bấm lưu / đóng $\rightarrow$ Quay lại màn trước đó.
- **Nội dung hiển thị:** Bảng gỗ giấy da mộc mạc; quản lý tên và hồ sơ bé; công tắc gạt gỗ: Chế độ Vượt cấp (Fast-track) cho phép mở nhanh các level nếu bé đã thành thạo; chính sách bảo vệ quyền riêng tư tuyệt đối cho trẻ em.
- **Tương tác & Phản hồi xúc giác:**
  - Nút gạt công tắc bằng gỗ tự nhiên có âm gõ *click* đầm chắc; trạng thái Bật (Xanh lá pastel) / Tắt (Gỗ nâu mộc) rõ ràng.
  - Tuyệt đối không có tính năng nạp đề thi, OCR hay sửa kho game (ranh giới Phase 1).

---

### Màn 18 — Tạm Dừng & Điều Khiển Phụ Huynh *(Pause)*
- **Đối tượng:** Bé & Cha mẹ thao tác khi đang trong màn chơi.
- **Luồng vào (Entry):** Bấm nút Bánh Răng Gỗ ở góc trên trong mọi màn gameplay (`03` đến `03G`).
- **Luồng ra (Exit):**
  - Bấm **"TIẾP TỤC"** $\rightarrow$ Đóng popup, tiếp tục chơi.
  - Bấm **"VỀ BẢN ĐỒ"** $\rightarrow$ Xác nhận nhẹ nhàng, lưu tiến độ, về `02`.
- **Nội dung hiển thị:** Modal phiến gỗ treo bằng dây thừng; toàn bộ chuyển động game phía sau được pause an toàn; 3 thanh trượt âm lượng (Nhạc nền, Hiệu ứng, Giọng đọc tiếng Việt); công tắc gạt "Giảm chuyển động / Chống chói mắt"; nút "TIẾP TỤC" và "VỀ BẢN ĐỒ".
- **Tương tác & Phản hồi xúc giác:**
  - Con trượt âm lượng kéo bằng quả sồi gỗ di chuyển mượt mà theo ngón tay; âm thanh mẫu phát thử khi điều chỉnh.
  - Công tắc giảm chuyển động lập tức tắt các hạt particle và hiệu ứng rung trên toàn game.

---

### Màn 20B — Trạng Thái Mất Mạng & Ngoại Tuyến *(Offline)*
- **Đối tượng:** Bé & Cha mẹ (tự động kích hoạt khi mất kết nối Internet).
- **Luồng vào (Entry):** Hệ thống phát hiện sự kiện `navigator.onLine = false` hoặc timeout gọi API.
- **Luồng ra (Exit):** Tự động ẩn đi khi có kết nối trở lại và hoàn tất mẻ sync ngầm qua `/api/learning/sync-attempts`.
- **Nội dung hiển thị:** Biểu tượng chú Chim Bồ Câu đưa thư ngủ gật đáng yêu ở góc trên màn hình; bảng thông báo nhỏ êm ái: *"Bé cứ yên tâm chơi nhé, Nene vẫn đang lưu điểm cho bé đấy!"*.
- **Tương tác & Phản hồi xúc giác:**
  - Không làm gián đoạn màn chơi, không đẩy bé ra ngoài. Mọi kết quả được lưu lập tức vào IndexedDB.
  - Khi có mạng lại, chim bồ câu vỗ cánh bay đi kèm biểu tượng đồng bộ nhỏ màu xanh lá.

---

### Màn 20C — Trạng Thái Âm Thanh Không Phát / Mất Asset *(Audio/Asset Fallback)*
- **Đối tượng:** Bé trực tiếp chơi khi thiết bị không phát được âm thanh hoặc chưa tải kịp voice.
- **Luồng vào (Entry):** Trình duyệt chặn autoplay âm thanh hoặc file audio lỗi tải.
- **Luồng ra (Exit):** Người dùng chạm vào màn hình kích hoạt AudioContext, hoặc tiếp tục chơi bằng chỉ dẫn hình ảnh.
- **Nội dung hiển thị:** Biểu tượng loa có gạch chéo nhỏ thân thiện; bạn Nene thay vì chỉ dựa vào giọng đọc sẽ chủ động xuất hiện với cử chỉ tay sinh động chỉ vào mục tiêu, kèm bóng thoại minh họa hình vẽ (Zero-Text visual hint).
- **Tương tác & Phản hồi xúc giác:**
  - Không hiện hộp thoại báo lỗi crash kỹ thuật làm bé sợ hãi.
  - Toàn bộ gợi ý 3 giây chuyển từ giọng nói sang hiệu ứng nhấp nháy phát sáng quanh vật thể cần chạm.

---

### Màn 20D — Trạng Thái Phiên Đăng Nhập Hết Hạn *(Expired Session)*
- **Đối tượng:** Phụ huynh xử lý.
- **Luồng vào (Entry):** Token Google OAuth hết hạn khi thực hiện đồng bộ đám mây.
- **Luồng ra (Exit):** Phụ huynh bấm đăng nhập lại 1-chạm $\rightarrow$ Xác thực thành công $\rightarrow$ Đóng popup, đồng bộ dữ liệu dở dang.
- **Nội dung hiển thị:** Khung giấy da thân thiện; dòng thông báo: *"Phiên làm việc đã hết hạn. Bố mẹ vui lòng chạm vào đây để tiếp tục lưu hành trình cho con nhé!"*; nút đăng nhập lại nhanh.
- **Tương tác & Phản hồi xúc giác:**
  - Toàn bộ kết quả và sao của bé lưu offline được bảo toàn 100%, không bị xóa mất.
  - Đăng nhập lại êm dịu, không giật chuyển trang.

---

## 4. Ma Trận Tương Thích Đa Kích Thước Màn Hình (Responsive Screen Matrix)

Hệ thống thiết kế theo chuẩn **Mobile-First Diegetic Canvas 2D**: Điện thoại là thiết bị chính của gia đình, không thu nhỏ co rúm giao diện máy tính vào màn hình nhỏ.

| Nhóm Viewport | Tỷ Lệ & Kích Thước Điển Hình | Bố Cục Không Gian (Layout Strategy) | Vùng An Toàn & Scrolling Policy | Cỡ Chữ & Nút Bấm (Touch Targets) | Hành Vi Cụ Thể Từng Màn Hình |
|---|---|---|---|---|---|
| **Phone Portrait** *(Điện thoại dọc)* | **9:16 đến 9:20**<br/>(375×667 đến 430×932 px) | **Vertical Stack:** Xếp lớp theo chiều dọc. Nền cảnh cố định, khu vực tương tác chiếm $75\%$ nửa dưới màn hình; nhân vật Nene và đề bài nằm ở $25\%$ phía trên. | - Safe area trên: Chừa $48\text{px}$ tránh tai thỏ (Notch/Dynamic Island).<br/>- Safe area dưới: Chừa $34\text{px}$ thanh điều hướng Home bar.<br/>- Không cuộn web (No page scroll). Path view của `02` hỗ trợ vuốt/pan dọc trên vùng map riêng, cuộn theo toàn bộ level data; overview điều hướng sáu vùng mà không hiển thị level nodes. | - Font chữ tối thiểu $\ge 20\text{px}$ (stroke viền nâu $\ge 3\text{px}$).<br/>- Hitbox chạm $\ge 64\text{px} \times 88\text{px}$.<br/>- Nút chính nằm trọn trong vùng với tới của 2 ngón tay cái. | - **01:** Lưới avatar chuyển thành 2 cột cuộn mượt.<br/>- **02:** Overview sáu vùng và path riêng là hai view; path cuộn dọc qua toàn bộ node trong region data.<br/>- **03C:** Cân bập bênh thu nhỏ nhẹ tỷ lệ $0.85$, khay dấu đặt ngay dưới chân cân.<br/>- **07:** Sổ nhật ký hiển thị từng trang kèm nút chuyển tab lật trang. |
| **Phone Landscape** *(Điện thoại ngang)* | **16:9 đến 20:9**<br/>(667×375 đến 932×430 px) | **Split Layout (Trái - Phải):** Chia đôi không gian. Bên trái là Nene và câu hỏi/phương trình; bên phải là khu vực kéo thả/tương tác chính. | - Safe area hai bên chừa $44\text{px}$ tránh notch và mép cong.<br/>- Path `02` pan/scroll theo nội dung khi vượt viewport; không ép tất cả level vào một màn hình. | - Cỡ chữ hiển thị $\ge 18\text{px}$.<br/>- Nút điều khiển bố trí sát hai cạnh bên tiện cho hai ngón cái cầm máy. | - **00A:** Nene bên trái, 2 nút gỗ to bên phải.<br/>- **02:** Overview có đủ 6 vùng Lớp 1 và không có nodes; path riêng hiển thị đoạn đang xem và cuộn theo toàn bộ số level từ data.<br/>- **03A:** Quả bên trái, giỏ bên phải.<br/>- **07:** Sổ nhật ký mở rộng trọn vẹn 2 trang song song. |
| **Tablet** *(iPad / Android Tablet)* | **4:3 đến 16:10**<br/>(1024×768, 1194×834, 1280×800 px) | **Golden Canvas Layout:** Tỷ lệ khung hình lý tưởng nhất cho trải nghiệm học tập trẻ em. Bố cục rộng rãi, thoáng đãng, giữ trọn vẹn bố cục theo mockup. | - Viền lề (Margin) an toàn $24\text{px}$ bốn phía.<br/>- Không cuộn, hiển thị trọn vẹn 100% Canvas Phaser. | - Cỡ chữ hiển thị $\ge 24\text{px}$ đến $32\text{px}$.<br/>- Hitbox cực kỳ rộng rãi $\ge 80\text{px} \times 96\text{px}$. | - Toàn bộ 23 màn hình hiển thị hoàn mỹ theo đúng tỷ lệ vàng của nghệ thuật Chibi Storybook. |
| **Desktop / Laptop** *(Máy tính bàn)* | **16:9**<br/>(1920×1080, 1366×768 px) | **Letterbox Auto-Center:** Canvas game giữ tỷ lệ chuẩn $16:9$ hoặc $4:3$ căn giữa màn hình (Scale Mode FIT), hai bên viền sử dụng hình nền gỗ/dây leo cổ tích mở rộng đồng điệu. | - Chuột và bàn phím tương thích 100% song song với cảm ứng chạm.<br/>- Trạng thái hover/focus hiển thị rõ ràng. | - Tương thích con trỏ chuột: đổi con trỏ thành găng tay Chibi hoặc bàn tay gỗ.<br/>- Cỡ chữ sắc nét, responsive theo tỷ lệ màn hình. | - Trải nghiệm mượt mà, bao bọc trong khung viền gỗ cổ tích cao cấp. |

---

## 5. Báo Cáo Kiểm Tra Delta Mockup & Đề Xuất Founder Duyệt

### A. 21 tham chiếu khác giữ nguyên; 00C và 02 được cập nhật:
Các ảnh tham chiếu sau đây trong `docs/ui-mockups/` đạt chất lượng cao về mỹ thuật Chibi Storybook, tông màu viền sô-cô-la `#5C3D2E`, thể hiện đúng mood & layout để đội ngũ tham khảo tạo asset ở Bước 2:
- `00A_home_landing.png`
- `00B_google_auth.png`
- `01_character_select.png`
- `03_tap_and_count.png`
- `03A_drag_and_drop.png`
- `03B_number_line.png`
- `03C_compare_balance.jpg` (ảnh JPG gốc chất lượng)
- `03D_sorting_eggs.png`
- `03E_missing_number.png`
- `03F_puzzle_gate.png`
- `03G_friendly_boss.png`
- `04_victory_screen.png`
- `04B_summary_retry.png`
- `05_remediation_quest.png`
- `06_closet.png`
- `07_adventure_journal.png`
- `08_family_settings.png`
- `18_pause_controls.png`
- `20B_offline_state.png`
- `20C_audio_or_asset_fallback.png`
- `20D_expired_session.png`
- File phụ trợ: `CS_character_reference_sheet.png` (Character design/style reference; identity theo spec/approved model).

### B. Ảnh mới đã có — kiểm kê ngày 30/09/2026

| File | Kích thước thực | Vai trò / review |
|---|---|---|
| `00C_loading.png` | 2834×1472, ngang | Loading đầu game; tiến độ/actor chỉ minh họa; scope/contract đã bổ sung, production art/runtime chờ triển khai |
| `02_world_map.png` | 2752×1536, ngang | Sáu vùng, Rừng active và năm vùng gray/locked; không level nodes |
| `02_region_level_path_portrait.png` | 1536×2752, dọc | *(Đã bỏ / Không sử dụng)*: Toàn bộ game đã chuẩn hóa ép xoay ngang 100%, Màn 02 chỉ dùng bản ngang `02_region_level_path.png`. |

Founder đã cung cấp các file; không còn blocker “chưa tạo ảnh”. Prompt sidecars map là brief đã soạn trước, không khẳng định là prompt/tool thực tế tạo file Founder. Không tái tạo chỉ để đồng nhất avatar/frame/nút giữa mockup: generate canonical asset chung và dùng lại. Runtime ưu tiên spec/canonical identity, chữ tiếng Việt và data; không kế thừa chữ tiếng Anh, skin bé mẫu hoặc phần trăm minh họa trong ảnh.

Lỗi image tool 500/quota từng ghi nhận thuộc lần tạo trước, không chứng minh tool hiện tại lỗi và không chặn review các file đã có.

### C. File không tồn tại / Không cần thiết:
- `summary_board.png`: Không có trong folder và không cần tạo thêm, vì nội dung đã nằm trọn vẹn trong `04B_summary_retry.png` và `07_adventure_journal.png`.

---

---

## 6. Bảng Theo Dõi Triển Khai & Kiểm Thử Từng Màn (Screen Delivery Tracking)

Current 01/10/2026: **23 screen/state IDs implemented**; 02 retains two separate views. Scope is 3 selectable heroes + 9 locked. Founder approved continuous implementation with one combined review; no autonomous browser testing. Detailed checks, dependencies and device matrix: [current Phase 1 delivery](README.md#current-delivery-and-final-review--01102026).

| ID | Screen | Canonical assets | Implementation | Headless validation | Entry at localhost:5174 | Acceptance |
|---|---|---|---|---|---|---|
| 00A | Landing | Home layers, Nene blink/wave, shared plates | HomeLandingScene | Build/typecheck + relevant model/scene checks PASS | `/` | Baseline accepted; status/fonts revision pending |
| 00B | Google auth | Canonical parchment/key/forest/plates; official Google mark | FamilyAuthScene | Build/typecheck + relevant model/scene checks PASS | `/ → Gia đình` | Real OAuth QA pending |
| 00C | Initial loading | Canonical clearing/track/fill/Nene blink | LoadingBootstrap / InitialLoading | Build/typecheck + relevant model/scene checks PASS | `?preview=loading` | Accepted baseline |
| 01 | Character select | 3 hero idle/blink/greet; 9 locked cards; canonical card/nameplate | CharacterSelectScene | Build/typecheck + relevant model/scene checks PASS | `/ → BẮT ĐẦU` | New paging/action QA pending |
| 02 | Overview / path | Separate approved backgrounds; shared node/hero look-jump/mailbox/UI | WorldMapScene | Build/typecheck + relevant model/scene checks PASS | `?scene=02_path` | Latest poses/destinations QA pending |
| 03 | Tap count | Canonical fruit/acorn/hero/Nene; pause/hint | TapCountScene | Build/typecheck + relevant model/scene checks PASS | `?scene=03&level=nf_001` | Accepted baseline; pause/hint revision pending |
| 03A | Drag/remove | Independent props + canonical common/selected hero action IDs | DragDropScene | Build/typecheck + relevant model/scene checks PASS | `?scene=03A&level=nf_005` | Combined Founder QA pending |
| 03B | Stream number line | Independent props + canonical common/selected hero action IDs | NumberLineScene | Build/typecheck + relevant model/scene checks PASS | `?scene=03B&level=nf_008` | Combined Founder QA pending |
| 03C | Comparison | Independent props + canonical common/selected hero action IDs | CompareBalanceScene | Build/typecheck + relevant model/scene checks PASS | `?scene=03C&level=nf_004` | Combined Founder QA pending |
| 03D | Egg sequence practice | Independent props + canonical common/selected hero action IDs | SortingEggsScene | Build/typecheck + relevant model/scene checks PASS | `?scene=03D&level=nf_008` | Combined Founder QA pending |
| 03E | Pear story / missing number | Independent props + canonical common/selected hero action IDs | MissingNumberScene | Build/typecheck + relevant model/scene checks PASS | `?scene=03E&level=nf_009` | Combined Founder QA pending |
| 03F | Puzzle gate | Independent props + canonical common/selected hero action IDs | PuzzleGateScene | Build/typecheck + relevant model/scene checks PASS | `?scene=03F&level=nf_003` | Combined Founder QA pending; 03F baseline accepted |
| 03G | Forest boss | Independent props + canonical common/selected hero action IDs | FriendlyBossScene | Build/typecheck + relevant model/scene checks PASS | `?scene=03G&level=nf_010` | Combined Founder QA pending |
| 04 | Actual reward | Canonical chest/celebrate/star/acorn/FX | VictoryScene | Build/typecheck + relevant model/scene checks PASS | `After clean run` | Accepted baseline; quest reward QA pending |
| 04B | Wrong-only retry | Canonical parchment/three cognitive icons/hero encourage | SummaryRetryScene | Build/typecheck + relevant model/scene checks PASS | `After wrong run` | Accepted baseline; all adapters QA pending |
| 05 | Remediation letters | Mailbox/letter + hero encourage/Nene/shared rewards | RemediationQuestScene | Build/typecheck + relevant model/scene checks PASS | `?scene=05` | Combined Founder QA pending |
| 06 | Closet | Attic/pedestal, 3 hero turn families, 4 wearables | ClosetScene | Build/typecheck + relevant model/scene checks PASS | `?scene=06` | Accessory fit/manual QA pending |
| 07 | Journal | Canonical attic/card; independent book open/cover/turn | AdventureJournalScene | Build/typecheck + relevant model/scene checks PASS | `?scene=07` | Combined Founder QA pending |
| 08 | Family settings | Canonical attic/parchment; toggle/speaker/leaf/shield | FamilySettingsScene | Build/typecheck + relevant model/scene checks PASS | `?scene=08` | Manual + configured parent save pending |
| 18 | Pause controls | Reuse 08 toggle/icons + parchment; gear/leaf/slider | PauseControlsScene | Build/typecheck + relevant model/scene checks PASS | `Gameplay gear / Escape` | Combined Founder QA pending |
| 20B | Offline status | Courier atlas + canonical local/sync/done symbols | ConnectionStatusScene | Build/typecheck + relevant model/scene checks PASS | `Actual network/queue state` | Manual network/cache QA pending |
| 20C | Visual fallback | Speaker-off, hand hint, approved-model Nene quiet-help | Shared visualHelp + ConnectionStatusScene | Build/typecheck + relevant model/scene checks PASS | `Mute voice / unavailable audio; missing asset retry` | Manual audio/asset QA pending |
| 20D | Expired parent session | Key dusty/wipe/clean + canonical modal/Nene/plates | SessionRecoveryScene | Build/typecheck + relevant model/scene checks PASS | `Actual API 401 → corner key` | Real expiry/re-auth QA pending |

Asset/frame/file reference audit: 120 existing PNGs inspected, no duplicate canonical asset IDs, missing registered files, missing new prompt sidecars or out-of-bounds named frames. Redundant envelope variants remain provenance-only; runtime reuses the letter-tray frame. Audio on/off use one shared atlas. All new art still requires Founder visual acceptance.

## 7. Handoff & Điều Kiện Qua Cổng (Review Gate)

- **Mốc lịch sử — 00A & 00C đã được Founder xác nhận ổn (30/09/2026):**
  - Đã lập Canonical Asset Manifest dùng chung (`apps/game/public/assets/shared/asset-manifest.json`) và Phase 1 manifest (`apps/game/public/assets/phase1/asset-manifest.json`).
  - 00A asset pack từ Antigravity được giữ lại; 00C đã generate mới clearing opaque và fill alpha riêng theo phản hồi Founder, đăng ký shared registry/provenance; reuse UI/Nene chuẩn. Không lấy mockup làm texture.
  - Đã cập nhật layer cây hai bên có chùm táo đỏ mọng theo yêu cầu của Founder.
  - Đã sửa triệt để lỗi modal bị bật mở lặp lại và lỗi clipping dấu chữ `BẮT ĐẦU`.
  - 00C rework có `LoadingBootstrapScene` → UI 00C trước bulk load → 00A, retry/error thật và không giữ cache giả. Landing chỉ đổi preload sang canonical queue để tránh nạp trùng; art/layout 00A giữ nguyên. Preview dev `?preview=loading` giữ ở ready để Founder xem, production không hold.
  - Typecheck sạch 100%, Build production thành công. Dev server đang phục vụ tại: **`http://localhost:5174/`**.
  - **Trạng thái:** `00A & 00C accepted` (Founder xác nhận hai trang đầu ổn).
- **Tuân thủ AGENTS Rule 8:** Không tự mở trình duyệt Chrome hoặc gọi browser subagent. Đưa URL thực để Founder trực tiếp manual test.
- **Current handoff 01/10/2026:** All 23 client screen/state IDs implemented under 3 selectable + 9 locked scope. New screens/actions await combined Founder device/visual review; real Google/Neon/Cloud TTS verification needs configuration. No Phase 2/3 expansion before this gate. See [Phase README](README.md).

03F replay coverage 01/10/2026: canonical shape/socket đủ bốn loại; 6 cặp × 2 thứ tự = 12 cases. `socket_triangle`, `socket_rectangle` đã generate/register/preload; headless cold-file/load/render và filled-state resize kiểm đủ cases. Visual pending Founder.

## Delta mobile đã duyệt — 04/10/2026

00A/08/18 thêm state `mobile-display-help` dùng chung, mở chủ động; không tạo screen gameplay mới. Asset reuse: parchment_modal, close_button, cta_play_plate, rotate_device_hint; không crop mockup/generate mới. Portrait help reflow; đóng về rotate-state/gameplay và đúng owner. Fullscreen chỉ từ Chơi/nút fullscreen, không auto-install. [Bàn giao và manual cases](../mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026). Source/typecheck/build có evidence; Founder Canvas/iPhone/Android QA pending, không thay acceptance baseline các màn.

### 01 / PWA landscape — iPhone12 correction05/10/2026

Founder báo PWA còn viền đen và đơ sau chơi lâu→quay roster. Roster resize không restart; preload chỉ avatar blink của hồ sơ hiện có, UI cần dùng; trim unused scene textures trước preload, explicit protect cached assets. PWA ngang full-bleed visualViewport, FIT giữ nguyên; portrait/Safari tab giữ safe-area cũ. Profiles/queue/identity/Admin revision không đổi. Typecheck và regression PASS; physical-device freeze/RAM/notch/full-screen and gallery QA pending. Xem `docs/reports/iphone12-character-return-2026-10-05.md`; bản trước về thanh Safari không áp dụng báo cáo PWA của Founder.
