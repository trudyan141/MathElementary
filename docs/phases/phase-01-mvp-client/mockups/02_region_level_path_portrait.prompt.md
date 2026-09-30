# Mockup Sidecar: 02 — Reusable Region Level Path (Phone Portrait) — [BÃI BỎ / OBSOLETE]

> ⚠️ **THÔNG BÁO BÃI BỎ (Quyết định Founder 30/09/2026):**
> Do toàn bộ game *Toán Cho Bé* đã được chuẩn hóa ép xoay ngang (Landscape) 100% trên mọi thiết bị di động/máy tính bảng, bố cục màn hình dọc không còn được sử dụng.
> Màn 02 (Bản đồ thế giới & Đường đi màn chơi) được chuẩn hóa duy nhất theo bản ngang tại [02_region_level_path.prompt.md](02_region_level_path.prompt.md). Tài liệu này được lưu lại chỉ làm lịch sử tham chiếu.

- **Mã màn hình / State:** `02 / region-level-path?regionId=number_forest` (phone portrait composition - obsolete)
- **Tên tệp đích:** `docs/ui-mockups/02_region_level_path_portrait.png` (bãi bỏ)
- **Viewport:** 9:16 portrait, reference range 375×667 to 430×932 CSS px; compose independently from landscape, never crop/scale it.
- **Mục đích:** Minh họa một đoạn path dọc có thể mở rộng theo bất kỳ số level nào trong region catalog. Bé vuốt cuộn để tiếp tục hành trình.
- **Luồng:** Đây là view riêng sau khi enter Rừng từ `02/world-overview`; có nút quay lại overview.
- **Quy tắc dữ liệu:** Runtime sinh node/order/number/progress từ data. `isBoss: true` đặt cờ nhỏ trên node được chỉ định; không suy ra boss từ vị trí hoặc số thứ tự. Boss trong curriculum Lớp 1 hiện nằm ở cuối catalog, nhưng hình và component không được khóa vào điều đó.
- **Quy tắc mockup:** Vẽ một viewport slice với đường chữ S tiếp tục ra mép trên và dưới. Minh họa khoảng 5–7 node làm mẫu, không phải toàn bộ map hay số level cố định; không có node cuối/điểm kết thúc. Chừa safe areas và không để HUD đè node.
- **Style/reference:** Đọc `docs/art-bible.md`; dùng `CS_character_reference_sheet.png` để giữ nhận dạng avatar bé và Nene. Ảnh tham khảo chỉ cho style/bố cục, không crop, trace, paste hoặc lấy pixel.

## Copy-ready prompt (English)

```text
Create a polished original 2D Chibi Storybook game UI mockup for Math for Kids, screen 02 `region-level-path?regionId=number_forest`, as a dedicated 9:16 phone portrait composition. Follow `docs/art-bible.md`: warm hand-painted forest, soft chocolate-brown outlines #5C3D2E, gentle pastel light, clear silhouettes, and generous child-friendly touch spacing. Use the character sheet only to preserve the chosen child avatar and Nene identities. Do not copy, crop, trace, collage, paste, or extract pixels from any existing mockup.

Show one phone viewport slice of the Forest level path after the child has entered Rừng Số Học from the separate six-region overview. This is a reusable, vertically scrollable path layout, not a complete fixed-length map. Compose a winding S-curve trail that enters from the bottom edge and continues out through the top edge (or vice versa), clearly implying that the child can swipe to reveal more. Do not draw a beginning/end boundary, a final node, a summit that implies completion, a fixed number of levels, or the six-region overview. Show about 5–7 example nodes in this viewport as a visual sample only; the content may contain fewer or many more levels.

Level nodes are repeated, consistently sized stepping-stone components along a continuous trail. Keep node faces blank/neutral: do not bake digits, level names, question content, star counts, completion, lock, or current state into the illustration. Runtime creates and positions nodes from the region's ordered data, extends the trail with reusable path segments, and scrolls the camera/content without a hard-coded 10- or 12-node ceiling. Maintain comfortable thumb reach, at least 72×72 px touch targets at runtime scale, clear separation between nodes, and safe areas around the notch/home indicator. The HUD stays compact and does not cover nodes.

Place one small simple flag marker beside/on an ordinary node as an example boss marker. Keep the flagged node the same basic size and construction as other nodes; no huge boss statue, oversized special platform, or baked boss label. Its position is arbitrary in this illustrative sample. Runtime shows the flag only on the data entry marked `isBoss: true`; never infer boss state from the node number or its being last. Existing Grade 1 curriculum may place boss levels last, but this reusable UI must also render a boss at any data-designated position.

Show the chosen child avatar and Nene as independent actors near the currently focused node area; do not bake them into the scrolling background. Place a back-to-world control within the top safe area and a compact top HUD with blank/dynamic avatar, star and acorn slots. Include mailbox/backpack controls only if they do not reduce path space or touch spacing. Keep all labels and values as runtime data slots.

No web dashboard, device frame, watermark, world overview, fixed node count, fixed endpoint, baked digits/progress, fixed boss position, or fake animation. This is a visual reference only. Production parallax background, repeatable path segments, node components/states, flag, characters, controls and animations are generated separately from approved prompts. Output one clean original 9:16 portrait mockup; do not crop or adapt the landscape output.
```

## Acceptance checklist

- [ ] Dedicated portrait layout with safe areas; not a landscape crop.
- [ ] Path clearly continues beyond the viewport and supports vertical scroll.
- [ ] Sample node count is illustrative only; there is no fixed end or total.
- [ ] Boss marker is a small flag on a normal node and its position is not fixed.
- [ ] Dynamic node values/progress/lock/current states are not baked into art.
- [ ] Touch spacing remains clear and all characters/components are independent references, not runtime assets.

## Supplied-reference update — 30/09/2026

Founder has supplied the image at the target path. This sidecar is the previously prepared layout brief, not a verified original generator prompt. Mockup art is style/layout only; runtime uses canonical models/families, Vietnamese labels and dynamic data. File presence is not runtime acceptance; prior image generation failures no longer block this reference.
