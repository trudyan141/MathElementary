# Golden References Production Briefs — Phase 0 Gate R.1

> **Mục đích:** 4 tệp Golden References rời dưới đây là **điều kiện BẮT BUỘC cuối cùng** để đóng trọn vẹn Cổng R.1 Phase 0 và chuyển giao sang Phase 1.
> **Quy trình:** Dùng pipeline `chibi-art-director` + `create-game-assets` → generate_image → lưu vào `docs/ui-mockups/` → cập nhật Bảng kiểm kê 3.3 trong `docs/art-bible.md` → đánh dấu R.1 hoàn tất.

---

## Sheet 1/4: Nene Turnaround (3 Góc Nhìn)

- **Tệp đích:** `docs/ui-mockups/golden_ref_nene_turnaround.jpg`
- **Nội dung:** 3 góc nhìn (Trước / Nghiêng 3/4 / Sau) của linh vật Sóc Nene trên nền trắng.
- **Đặc tả nhân vật:** Warm hazel-brown chibi squirrel, creamy chest and muzzle, bushy curled tail, leafy green neck collar, rosy pink cheeks. Chibi 1:2.
- **Prompt:**

```text
Character turnaround reference sheet showing THREE views of the same chibi mascot squirrel character "Nene" on a pure white background with labeled arrows. The squirrel has warm hazel-brown fur, creamy chest and muzzle area, big expressive round eyes, bushy curled tail, leafy green neck collar, rosy pink cheeks. Chibi 1:2 head-to-body ratio, large head, short cute limbs.

View 1 (LEFT): FRONT view, facing the viewer directly, arms slightly to sides, friendly smile.
View 2 (CENTER): 3/4 SIDE view angled left, showing depth of tail curl and collar detail.
View 3 (RIGHT): BACK view, showing full bushy tail, back of collar, ear shape from behind.

Style: 2D warm storybook cartoon, soft chocolate brown outlines #5C3D2E at 3-4px thickness, warm pastel matte color palette (#FFF8EE, #FF9F1C, #2EC4B6, #FFE49E), flat cell-shading with max 2 shadow tones, no glossy highlights, no 3D rendering, no black outlines, no text, no watermarks. Each pose separated clearly with dotted guide lines.
```

- **Aspect Ratio:** 3:2
- **Tiêu chí duyệt:**
  - [x] 3 góc nhìn rõ ràng, nhận dạng đúng Nene
  - [x] Viền nâu sô-cô-la `#5C3D2E`, không viền đen
  - [x] Tỷ lệ Chibi 1:2 nhất quán cả 3 góc
  - [x] Không có chữ tiếng Anh, watermark, 3D rendering
- **Trạng thái:** ✅ **ĐÃ TẠO VÀ NGHIỆM THU ĐẠT CHUẨN** (`docs/ui-mockups/golden_ref_nene_turnaround.jpg`)

---

## Sheet 2/4: Nene Expression Sheet (4 Biểu Cảm)

- **Tệp đích:** `docs/ui-mockups/golden_ref_nene_expressions.jpg`
- **Nội dung:** 4 trạng thái biểu cảm khuôn mặt của Nene trên nền trắng.
- **4 Trạng thái:** `idle` (thở phập phồng, mắt chớp), `think` (nghiêng đầu 15°, tay chạm cằm), `celebrate` (nhảy cẫng, vỗ tay), `gentle_puzzled` (gãi tai, mỉm cười dịu dàng)
- **Prompt:**

```text
Character expression reference sheet showing FOUR emotional states of a chibi squirrel mascot "Nene" on pure white background. Warm hazel-brown fur, creamy chest, bushy curled tail, leafy green neck collar, rosy cheeks. Chibi 1:2 ratio.

Expression 1 (top-left): IDLE - calm breathing, bright eyes blinking gently, neutral friendly smile, arms relaxed at sides.
Expression 2 (top-right): THINKING - head tilted 15 degrees right, one paw touching chin, eyes looking upward curiously, slightly pursed lips.
Expression 3 (bottom-left): CELEBRATE - jumping up with both paws clapping, eyes squeezed into happy crescents, wide open joyful mouth, sparkle effects around.
Expression 4 (bottom-right): GENTLE PUZZLED - one paw scratching behind ear, gentle soft smile, slightly raised eyebrow, other paw pointing forward as a hint gesture.

Style: 2D warm storybook cartoon, soft chocolate brown outlines #5C3D2E 3-4px, warm pastel palette, flat cell-shading max 2 shadow tones, no 3D, no black outlines, no text, no watermarks.
```

- **Aspect Ratio:** 1:1
- **Tiêu chí duyệt:**
  - [x] 4 biểu cảm rõ ràng phân biệt được
  - [x] Nhận dạng Nene nhất quán (lông, đuôi, cổ áo xanh)
  - [x] Biểu cảm phù hợp tâm lý trẻ 5–7 tuổi (vui tươi, ấm áp)
  - [x] Viền nâu `#5C3D2E`, không viền đen
- **Trạng thái:** ✅ **ĐÃ TẠO VÀ NGHIỆM THU ĐẠT CHUẨN** (`docs/ui-mockups/golden_ref_nene_expressions.jpg`)

---

## Sheet 3/4: World Props Discrete Sheet (Bộ Props Rời)

- **Tệp đích:** `docs/ui-mockups/golden_ref_props_discrete.jpg`
- **Nội dung:** 8–10 props tương tác rời trên nền trong suốt / nền trắng, xếp lưới gọn gàng.
- **Danh sách props:** Quả táo đỏ, quả sồi vàng, giỏ đan (rattan basket), cành cây gỗ cán cân, phiến đá sỏi đánh số, ngôi sao vàng, nút bấm gỗ tròn, cuộn giấy da cổ tích, biển gỗ dây leo.
- **Prompt:**

```text
Game asset reference sheet showing 9 ISOLATED interactive props for a 2D chibi educational game, arranged in a clean 3x3 grid on pure white background. Each prop is a separate discrete item with transparent edges.

Row 1: (1) Single juicy red apple with cute green leaf. (2) Single golden acorn with swirly brown cap. (3) Small woven rattan basket with handles.
Row 2: (4) Wooden branch seesaw / balance beam made of natural tree branch. (5) Round stepping stone with carved number "5" on it. (6) Bright golden star with soft sparkle rays.
Row 3: (7) Round wooden button with wood grain texture. (8) Rolled parchment scroll with leather strap. (9) Rustic wooden signboard with vine leaves decoration.

Style: 2D warm storybook cartoon, soft chocolate brown outlines #5C3D2E 3-4px, warm pastel color palette (#FFF8EE, #FF9F1C, #2EC4B6, #E71D36, #FFE49E), flat matte lighting, cell-shading max 2 shadow tones, no 3D, no black outlines, no text on items, no watermarks, each item clearly separated.
```

- **Aspect Ratio:** 1:1
- **Tiêu chí duyệt:**
  - [x] 9 props rời biệt lập, không dính nền
  - [x] Viền nâu `#5C3D2E`, đồng nhất phong cách Chibi Storybook
  - [x] Kích thước đồng đều, phù hợp đóng gói Texture Atlas
  - [x] Không có chữ tiếng Anh hay watermark
- **Trạng thái:** ✅ **ĐÃ TẠO VÀ NGHIỆM THU ĐẠT CHUẨN** (`docs/ui-mockups/golden_ref_props_discrete.jpg`)

---

## Sheet 4/4: Visual DOs & DONTs (So sánh trực quan Đúng vs Sai)

- **Tệp đích:** `docs/ui-mockups/golden_ref_dos_and_donts.jpg`
- **Nội dung:** 3 cặp so sánh Đúng (DO ✅) vs Sai (DON'T ❌) trên nền trắng.
- **3 Cặp so sánh:**
  1. Viền nâu sô-cô-la `#5C3D2E` mềm mại (DO) vs Viền đen cứng `#000000` (DON'T)
  2. Màu pastel ấm, matte cell-shading (DO) vs Neon glow bóng bẩy 3D (DON'T)
  3. Icon game Chibi vẽ tay (DO) vs Icon SVG web/HTML font icon (DON'T)
- **Prompt:**

```text
Visual style guide comparison sheet showing 3 pairs of DO vs DONT examples for a 2D chibi storybook game art direction, on clean white background. Each pair shows a correct example (left, labeled with green checkmark) and incorrect example (right, labeled with red X).

Pair 1 (TOP ROW): DO - cute chibi apple with soft warm brown outline #5C3D2E, pastel red coloring, matte shading. DONT - same apple shape but with harsh pure black #000000 outline, flat lifeless coloring.

Pair 2 (MIDDLE ROW): DO - chibi star badge with warm butter yellow #FFE49E, soft cell-shading, matte finish. DONT - same star shape but with neon glow effect, shiny glossy 3D plastic look, specular highlights.

Pair 3 (BOTTOM ROW): DO - hand-drawn wooden button with natural grain texture, chocolate brown outline, warm craft feel. DONT - generic thin-line SVG web icon button with flat gray fill, wireframe style, SaaS dashboard aesthetic.

Style: Educational reference sheet format, clean layout, each pair clearly separated with dotted divider line, no watermarks.
```

- **Aspect Ratio:** 3:4
- **Tiêu chí duyệt:**
  - [x] 3 cặp DO/DONT rõ ràng, dễ phân biệt bằng mắt
  - [x] Minh họa chính xác quy tắc từ Art Bible và Negative Prompts
  - [x] Dùng làm tài liệu tham chiếu cho AI Agent và Founder review
- **Trạng thái:** ✅ **ĐÃ TẠO VÀ NGHIỆM THU ĐẠT CHUẨN** (`docs/ui-mockups/golden_ref_dos_and_donts.jpg`)

