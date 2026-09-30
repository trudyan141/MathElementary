# Art Bible & Asset Provenance Specification — Math for Kids

> **Căn cứ:** [MASTER_PLAN.md](MASTER_PLAN.md) (§2, §M, §N) và Cổng kiểm tra Phase 0 (Phụ lục R.1).
> **Trạng thái:** Chuẩn mực mỹ thuật bắt buộc cho toàn bộ tài nguyên đồ họa 2D của Math for Kids.

---

## 1. Thông Số Khung Hình & Không Gian Hiển Thị (Canvas & Safe Area)

- **Tỷ lệ chuẩn (Target Aspect Ratio):** `16:9` nằm ngang (Landscape), tối ưu cho Tablet (iPad 10.2", Android tablet) và Desktop.
- **Độ phân giải thiết kế gốc (Native Logical Resolution):** `1920 × 1080 px` (Full HD).
- **Vùng an toàn (Title & Touch Safe Area):** `1600 × 900 px` (trung tâm, bảo đảm không bị tai thỏ, thanh vuốt Home hoặc notch che khuất).
- **Chiến lược co giãn Phaser (Scale Mode):** `Phaser.Scale.FIT`, tự động căn giữa (`Phaser.Scale.CENTER_BOTH`).
- **Mật độ điểm ảnh & Texture Budget:**
  - Asset 2D xuất định dạng PNG-32 trong suốt (Transparent PNG).
  - Đóng gói Texture Atlas (Spritesheet JSON) tối đa `2048 × 2048 px` mỗi spritesheet để tương thích cả thiết bị di động cấu hình thấp.

---

## 2. Ngôn Ngữ Mỹ Thuật Cốt Lõi (Style Bible)

### 2.1 Tỷ Lệ & Nhân Dạng Nhân Vật (Chibi 1:2)
- **Tỷ lệ đầu - thân:** Tỷ lệ Chibi `1:2` (chiều cao đầu bằng 1/2 chiều cao toàn thân).
- **Khuôn mặt:** Đầu to tròn, má bánh bao ửng hồng, đôi mắt to long lanh biểu cảm, miệng cười rạng rỡ.
- **Tứ chi:** Chân tay ngắn, bo tròn mềm mại, không có khớp xương góc cạnh sắc nhọn.
- **Nét vẽ (Outlines):** Dày `3px – 4px`, **màu nâu sô-cô-la ấm `#5C3D2E`**. Tuyệt đối **KHÔNG** dùng viền đen thuần túy (`#000000`).

### 2.2 Bảng Màu Câu Chuyện Cổ Tích Ấm Áp (Warm Storybook Pastel)
| Tên Màu | Mã Hex | Vai Trò Thiết Kế |
|---|---|---|
| **Kem Ấm (Base Warm Cream)** | `#FFF8EE` | Màu nền giao diện, giấy da cổ tích, bảng thông báo |
| **Cam Pastel (Pastel Orange)** | `#FF9F1C` | Màu thương hiệu chính, nút tương tác, quả sồi, viền nổi bật |
| **Xanh Bạc Hà (Mint Teal)** | `#2EC4B6` | Cây cỏ, trang phục, nút xác nhận thành công |
| **Đỏ Dâu (Strawberry Red)** | `#E71D36` | Quả táo, áo choàng siêu nhân, điểm nhấn cảm xúc |
| **Xanh Trời Nhạt (Soft Sky Blue)** | `#A2D2FF` | Nền trời mây đa tầng, làn nước dòng sông phép trừ |
| **Vàng Bơ (Butter Yellow)** | `#FFE49E` | Ngôi sao thành tích, ánh nắng, hoa điểm 10 |
| **Nâu Sô-cô-la (Chocolate Brown)** | `#5C3D2E` | Đường viền nét vẽ (Outline), thân cây gỗ, bóng đổ nhẹ |

### 2.3 Quy Chuẩn Font Chữ & Ký Tự Số Tiểu Học Việt Nam
- **Font Display Game:** *Baloo 2* hoặc *Nunito* bo tròn nét mập ấm áp, render kèm stroke viền nâu `#5C3D2E` 3–4px.
- **Quy chuẩn chữ số Lớp 1:**
  - Số **1**: Có nét xiên rõ nét ở đỉnh.
  - Số **4**: Hở phía trên (open-top 4).
  - Số **7**: Thân thẳng, **không có gạch ngang bụng kiểu Châu Âu**.
  - Dấu phép tính (`+`, `−`, `=`, `>`, `<`): Nét mập, đầu bo tròn, nổi khối như phiến gỗ/đá.

---

## 3. Bộ Tham Chiếu Vàng (Golden References) & 5 Màn Benchmark

### 3.1 Linh Vật Nene & 12 Mẫu Nhân Vật Chibi Khởi Đầu
- **Linh vật Nene:** Chú sóc nhỏ thông thái, bụng kem, đuôi xù uốn lượn, má hồng. Đầy đủ 4 trạng thái hoạt ảnh:
  1. `idle`: Thở phập phồng nhẹ nhàng, mắt chớp nhịp nhàng.
  2. `think`: Nghiêng đầu 15 độ, tay chạm cằm, mắt nhìn lên băn khoăn.
  3. `celebrate`: Nhảy cẫng 2 nhịp, vỗ tay, pháo hoa sao phát sáng.
  4. `gentle_puzzled`: Gãi tai băn khoăn, mỉm cười dịu dàng và giơ tay chỉ gợi ý.
- **12 Nhân vật Chibi người chơi:** Đặc tả chi tiết tại [Mục 3.1 & Phụ lục K của MASTER_PLAN.md](MASTER_PLAN.md).

### 3.2 5 Màn Hình Benchmark Chuẩn Hóa (Nghiệm Thu Mức Native Scale)
Năm nhóm dưới đây là **benchmark về style/layout và chất lượng hình ảnh**, không phải hợp đồng sao chép component/identity/background. Runtime dùng canonical families/model đã duyệt theo [shared workflow](phases/shared-asset-screen-workflow.md); mockup độc lập có thể không nhất quán. Background có thể generate mới, cùng context thì share; animation/UI/props dùng lại IDs/files xuyên Phase 1/3. Review asset và code/Founder QA theo từng màn, không asset-first toàn phase:

1. **Benchmark 1 — Tạo & Chọn Nhân Vật:** [`01_character_select.png`](ui-mockups/01_character_select.png)
   - *Tiêu chuẩn:* Khung cảnh đồng cỏ ngập tràn hoa lá, 12 nhân vật xoay quanh bục gỗ, 1 ô input duy nhất bằng phiến gỗ to bản bo tròn.
2. **Benchmark 2 — Bản Đồ Thế Giới:** [`02_world_map.png`](ui-mockups/02_world_map.png)
   - *Tiêu chuẩn:* Overview Vương Quốc Lớp 1 gồm sáu vùng, không level nodes; enter vùng rồi mở path riêng theo `02_region_level_path.png` (chuẩn hóa 100% Landscape sau khi ép xoay ngang toàn game; bản portrait `02_region_level_path_portrait.png` đã bãi bỏ không còn sử dụng), không fixed count/endpoint; Nhân vật của bé cõng Nene (ảnh benchmark dùng mẫu minh họa Bé Bo; trong game engine Phaser 4.2.1 thực tế, nhân vật là Sprite động tải theo đúng `chosenAvatarId` trong các mẫu Chibi mà bé đã chọn ở Màn 01); quỹ Sao vàng và Quả sồi.
3. **Benchmark 3 — Gameplay Cán Cân So Sánh:** [`03C_compare_balance.jpg`](ui-mockups/03C_compare_balance.jpg)
   - *Tiêu chuẩn:* Cán cân bập bênh bằng cành cây gỗ tự nhiên, giỏ táo hai bên, thẻ dấu `>`, `<`, `=` bằng phiến gỗ chạm khắc sắc nét, Nene đứng quan sát.
4. **Benchmark 4 — Khen Thưởng Sau Màn Chơi:** [`04_victory_screen.png`](ui-mockups/04_victory_screen.png)
   - *Tiêu chuẩn:* Biển gỗ "HOAN HÔ CON!", 3 sao vàng phát sáng sparkle, rương kho báu mở nắp nảy quả sồi, nút to bản "TIẾP TỤC" và "CHƠI LẠI".
5. **Benchmark 5 — Nhiệm Vụ Bổ Trợ Nene:** [`05_remediation_quest.png`](ui-mockups/05_remediation_quest.png)
   - *Tiêu chuẩn:* Cây cổ thụ rung rinh, cuộn giấy da cổ tích thỏ hái cà rốt ($5 - 3 = ?$), nút "BẮT ĐẦU!" thưởng x2 quả sồi.

### 3.3 Kiểm kê tham chiếu hiện tại và canonical asset authority

Kiểm kê ngày 30/09/2026: `docs/ui-mockups/` có 24 ảnh màn chính cho 23 ID client (thêm `00C`, `02` chuẩn hóa duy nhất bản ngang `02_region_level_path.png`; bản portrait đã bãi bỏ), cùng `CS_character_reference_sheet.png`. File loading và map refs đã được Founder bổ sung; path filenames đã đúng chiều. Xem [mockup manifest](phases/phase-01-mvp-client/mockups/README.md) cho kích thước/vai trò/review.

| Reference | Vai trò | Runtime authority |
|---|---|---|
| Screen mockups, kể cả loading/maps | Style/layout/palette/chất liệu/mood; khác biệt frame/actor/nút/background có thể do generator | Flow/spec + canonical shared component/family; không dùng pixel ảnh |
| `CS_character_reference_sheet.png` | Design/style reference cho Nene/nhân vật; không spritesheet | Nene spec/Master Plan Phụ lục K + approved model riêng từng ID |
| Approved generated models/actions/UI/props/backgrounds | Identity/frame/anchor/palette chuẩn, reuse cùng file/ID giữa các consumer và Phase 1/3 | `apps/game/public/assets/shared/asset-manifest.json` và phase consumer manifests |

Tên `golden_ref_nene_turnaround.jpg`, `golden_ref_nene_expressions.jpg`, `golden_ref_props_discrete.jpg`, `golden_ref_dos_and_donts.jpg` thuộc hồ sơ Phase 0 trước đây, không hiện có trong folder đang kiểm kê. Giữ lịch sử nghiệm thu Phase 0; không khẳng định các file đó tồn tại hiện tại hoặc là runtime asset đã duyệt. Dùng reference thật/spec để generate canonical models và thiếu hụt của từng màn, giữ provenance và review.

Không generate lại một family vì mockup khác nhau, không crop/trace/extract ảnh màn hoặc character sheet thành sprite. Layer nền có thể generate lại phù hợp animation/responsive và share cùng context/camera; không cần giống pixel ảnh benchmark.

---

## 4. Mẫu Metadata & Truy Xuất Nguồn Gốc Tài Nguyên (Asset Provenance Template)

Mọi file đồ họa và âm thanh đưa vào kho `assets/` đều phải có file khai báo metadata tương ứng theo mẫu chuẩn sau:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "assetId": "token_apple_red_01",
  "category": "interactive_token",
  "dimensions": {
    "width": 128,
    "height": 128,
    "hitbox": { "width": 80, "height": 80, "offsetX": 24, "offsetY": 24 }
  },
  "pivot": { "x": 0.5, "y": 0.5 },
  "visualAttributes": {
    "outlineColor": "#5C3D2E",
    "outlineWidthPx": 3,
    "palette": ["#E71D36", "#2EC4B6", "#5C3D2E", "#FFF8EE"],
    "hasAlphaChannel": true
  },
  "provenance": {
    "creationMethod": "handcrafted_clean_vector | ai_assisted_isolated",
    "toolOrModel": "Figma / Stable Diffusion / Midjourney + Manual Retouch",
    "promptUsed": "Single juicy red apple with cute green leaf, isolated on transparent background, 2D storybook chibi style, soft chocolate brown outline #5C3D2E, warm pastel matte lighting --no 3D, shiny, plastic, realism, text",
    "negativePrompt": "3D render, photorealistic, realistic child face, CGI, shiny plastic, gloss, neon glow, black stroke, saas ui, text, watermark",
    "license": "Project MIT / CC0 Public Domain",
    "authorOrReviewer": "Art Director (Antigravity)",
    "verificationDate": "2026-09-29",
    "status": "APPROVED_BENCHMARK"
  },
  "targetExport": {
    "spritesheet": "items_atlas.json",
    "frameName": "apple_red_01.png"
  }
}
```

---

## 5. Quy Trình Kiểm Thẩm Mỹ Thuật (Art Direction Gate Checklist)

Trước khi một asset được tích hợp vào runtime (canonical shared family hoặc asset riêng phase trong `apps/game/public/assets/`):
- [ ] Tra canonical registry, reuse/extend family trước tạo mới; consumers/variants/lineage đã ghi.
- [ ] So với approved siblings/models, không lấy mockup không nhất quán làm authority; shared revision đã kiểm tra affected consumers.
- [ ] Không có chữ tiếng Anh hoặc ký tự vô nghĩa (Zero unwanted text).
- [ ] Viền là màu nâu sô-cô-la `#5C3D2E`, độ dày 3–4px; không viền đen cứng.
- [ ] Nền hoàn toàn trong suốt (Alpha thresholding sạch sẽ, không có viền răng cưa trắng).
- [ ] Hitbox tương tác đạt tối thiểu `64px × 88px`.
- [ ] Đối chiếu không gian màu với Bảng màu ấm Pastel.
- [ ] Đã kiểm tra hiển thị rõ nét trên cả màn hình nhỏ (Mobile/Tablet scale).
- [ ] Đạt chuẩn tối ưu kích thước, định dạng và dung lượng theo Mục 6 dưới đây.

---

## 6. Quy Chuẩn Kỹ Thuật Tối Ưu Hóa Hình Ảnh, Kích Thước & Dung Lượng (Asset Performance Budget)

> **Mục tiêu tối thượng:** Đảm bảo game chạy mượt mà **60 FPS** trên cả thiết bị di động/máy tính bảng cấu hình thấp (Android tablet phổ thông, iPad cũ), tải màn chơi cực nhanh và tiết kiệm băng thông tối đa.

### 6.1 Định Dạng Hình Ảnh Tối Ưu (Optimal Image Formats)
- **Game Sprites & Elements rời (Canvas Phaser):**
  - Định dạng chuẩn phân phối: **WebP có kênh Alpha trong suốt** (Lossless hoặc Lossy chất lượng $85\%–90\%$). Giảm $40\%–60\%$ dung lượng so với PNG truyền thống mà không làm suy giảm viền sô-cô-la `#5C3D2E`.
  - Fallback an toàn: PNG-32 nén tối ưu qua công cụ `oxipng` hoặc `pngquant` cho spritesheet atlas.
- **Tranh nền toàn cảnh (Background Layers & Illustrations):**
  - Định dạng **WebP** (Lossy $80\%–85\%$). Tách nền thành các lớp Parallax riêng (bầu trời, núi xa, cây cối, mặt đất) để tái sử dụng và cuộn mượt mà.
- **Hình ảnh Web Admin CMS (`apps/web`):**
  - Tận dụng `next/image` để tự động phục vụ định dạng **AVIF / WebP** theo thiết bị duyệt web.

### 6.2 Độ Phân Giải & Kích Thước Chuẩn (Native Asset Scale & Dimensions)
Tránh tuyệt đối việc tạo ảnh độ phân giải siêu cao (2K/4K) rồi thu nhỏ bằng code, gây lãng phí bộ nhớ VRAM của GPU:
| Loại Asset | Độ Phân Giải Thiết Kế (Native Pixel) | Tỷ Lệ Hiển Thị Trong Game | Ghi Chú Kỹ Thuật |
|---|:---:|:---:|---|
| **Nhân vật Chibi (Bo, Nene, 12 bạn)** | `256 × 384 px` (hoặc max `384 × 384 px`) | `128 × 192 px` | Tỷ lệ Chibi 1:2; đủ sắc nét trên màn hình Retina 2x |
| **Token tương tác (Táo, Sồi, Cà rốt, Sao)** | `128 × 128 px` | `64 × 64 px` đến `80 × 80 px` | Hitbox tương tác logic $\ge 64 \times 88\text{px}$ |
| **Biển hiệu, Nút bấm gỗ, Khung giao diện** | `256 × 128 px` hoặc `384 × 160 px` | `180 × 80 px` đến `240 × 100 px` | 9-slice scale hoặc sprite nguyên khối |
| **Tile bản đồ / Địa hình lặp** | `256 × 256 px` hoặc `512 × 512 px` | Lặp lại theo grid | Kích thước lũy thừa 2 (Power of Two) |
| **Tranh nền toàn cảnh (Full Background Layer)** | `1920 × 1080 px` | `1920 × 1080 px` | Tách tối đa 2–3 layer mỏng; nén dưới 400KB/layer |

### 6.3 Đóng Gói Texture Atlas (Spritesheet Packing)
- Mọi sprite nhỏ, nút bấm, token và hạt hiệu ứng trong cùng một vùng đất **BẮT BUỘC phải được đóng gói vào Texture Atlas** (file ảnh + JSON Hash/Array).
- **Giới hạn kích thước Atlas:** Kích thước tối đa của mỗi tấm Texture Atlas là **`2048 × 2048 px`** (Power of Two). Tuyệt đối **KHÔNG** tạo atlas `4096 × 4096 px` vì sẽ gây sập WebGL trên các dòng điện thoại/tablet giá rẻ.
- **Tối ưu hóa Draw Calls:** Nhờ Texture Atlas, Phaser có thể gom batch render toàn bộ vật thể trong 1 lần vẽ, giữ draw calls của toàn bộ màn chơi ở mức $\le 15–25$ draw calls.

### 6.4 Ngân Sách Dung Lượng Tệp (File Size Budget)
| Hạng Mục | Ngân Sách Tối Đa (Max Budget) | Mục Tiêu Khuyến Nghị (Target) |
|---|:---:|:---:|
| **Sprite token rời** | $< 60\text{ KB}$ | $20\text{ KB} – 35\text{ KB}$ |
| **File Texture Atlas (chứa 30–50 sprites)** | $< 800\text{ KB}$ | $350\text{ KB} – 500\text{ KB}$ |
| **Một lớp ảnh nền (Single Background Layer)** | $< 500\text{ KB}$ | $200\text{ KB} – 350\text{ KB}$ |
| **Toàn bộ Bundle nạp trước cho 1 màn chơi (Preload)** | $< 4\text{ MB}$ | $1.5\text{ MB} – 2.5\text{ MB}$ |

### 6.5 Quản Lý Vòng Đời Bộ Nhớ Texture (Texture Eviction & VRAM)
- Tổng dung lượng bộ nhớ texture nạp vào GPU RAM không được vượt quá **`100 MB`**.
- Khi chuyển đổi giữa các Vùng đất hoặc thoát ra Bản đồ thế giới: Scene Phaser phải giải phóng texture không sử dụng bằng `this.textures.remove(key)` và dọn sạch audio cache, ngăn ngừa rò rỉ bộ nhớ (Memory Leaks) khi trẻ chơi lâu qua nhiều màn.
