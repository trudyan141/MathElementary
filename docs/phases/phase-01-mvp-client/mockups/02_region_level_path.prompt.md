# Mockup Sidecar: 02 — Reusable Region Level Path (Landscape)

- **Mã màn hình / State:** `02 / region-level-path?regionId=number_forest`
- **Tên tệp đích:** `docs/ui-mockups/02_region_level_path.png`
- **Viewport:** 16:9 landscape reference composition; runtime path scrolls beyond the viewport as needed.
- **Mục đích:** Minh họa một đoạn đại diện của path map Rừng Số Học có thể mở rộng theo số level trong catalog. Đây không phải ảnh mô tả toàn bộ map hoặc chốt số lượng level.
- **Luồng:** Chỉ xuất hiện sau khi bé enter Rừng từ `02/world-overview`; nút quay lại dẫn về overview.
- **Quy tắc dữ liệu:** Level nodes, thứ tự, nhãn/số, trạng thái tiến độ và vị trí current lấy từ data. Node boss được đánh dấu bởi `isBoss: true`; renderer đặt một lá cờ nhỏ cạnh/trên node tương ứng. Không mặc định boss là node 10, không thay frame node thành tượng boss khổng lồ. Trong catalog Lớp 1 hiện tại boss vẫn được xếp cuối theo quy tắc curriculum, nhưng UI không hard-code vị trí đó.
- **Quy tắc mockup:** Thể hiện một viewport slice có path tiếp tục đi ra mép trên/dưới hoặc hai đầu khung, không có điểm kết thúc được vẽ như level cuối. Có thể minh họa 6–8 node nhưng phải ghi rõ đây chỉ là đoạn mẫu, không phải count cố định. Không bake số level, stars, vị trí boss hoặc tiến độ thành dữ liệu runtime.
- **Style/reference:** Đọc `docs/art-bible.md`; dùng `CS_character_reference_sheet.png` để giữ nhận dạng nhân vật. Mockup cũ chỉ tham khảo chất liệu/màu, không crop, trace, paste, tách nền hoặc trích pixel.

## Copy-ready prompt (English)

```text
Create a polished original 2D Chibi Storybook game UI mockup for Math for Kids, screen 02 `region-level-path?regionId=number_forest`, in 16:9 landscape. Follow `docs/art-bible.md`: warm hand-painted forest, soft chocolate-brown outlines #5C3D2E, friendly storybook shapes, clear contrast, and readable child-sized controls. Use the character sheet only to preserve the selected child avatar and Nene identities. Do not copy, crop, trace, collage, paste, or extract pixels from any reference image.

Show one representative viewport slice of a long, data-driven Forest level path after the child has entered Rừng Số Học from the separate six-region world overview. This is a reusable path layout, not a complete map illustration: the winding trail visibly continues beyond the top and bottom edges so more levels can be revealed by scrolling. Do not show a start/end boundary, a final level, a fixed total number of levels, or the world overview. Show about 6–8 example level nodes only as a sample slice; their count and positions in this concept image must not imply a fixed catalog size.

Render each level as a separate-looking, consistently sized diegetic stepping-stone/node component placed along a continuous winding trail. Leave node faces blank or use neutral placeholder marks; do not bake level numbers, titles, question content, stars, progress totals, lock state, or current-player state into the art. The runtime will create, number, position, and style as many nodes as the region data contains, then extend the trail and scroll/camera content without a hard-coded 10-node or 12-node limit. Show a subtle visual cue that the map continues vertically when the player scrolls.

Include one ordinary node with a small simple flag planted beside/on it as an example of the boss marker. The flag must be an independent, subtle marker attached to that node, not a giant boss statue or a different oversized node. Do not imply that this sample boss is node 10, the last node, or at a fixed position: runtime shows the flag only where level data says `isBoss: true`. Current Grade 1 curriculum may place each boss last, but the renderer must use the explicit boss flag rather than infer boss status from index/order.

Show the chosen child avatar and Nene near the current-position area as separate actors, but do not bake their position into the path background. Include a compact top HUD with blank/dynamic avatar, star and acorn slots; a clear back-to-world button; and mailbox/backpack controls only if they fit without crowding. Keep all text/counts as empty runtime slots. The path must remain the main focus and be readable at desktop/tablet scale.

No web dashboard, device frame, watermark, extra map, fixed level count, baked digits, fixed progress, fixed boss location, or fake animation effects. This is a composition reference only. Production background, repeatable path segments, node states, flag, actors, controls, and animation assets must be generated separately from approved asset prompts. Output one clean 16:9 mockup image.
```

## Acceptance checklist

- [ ] A separate region path is clearly shown; the six-region overview is absent.
- [ ] Path continues beyond the viewport and reads as scrollable/extendable.
- [ ] Sample node count is explicitly illustrative; no fixed endpoint or total is implied.
- [ ] Boss is represented by a small flag marker on a normal node; no index-based boss assumption.
- [ ] Dynamic labels/counts/states remain runtime data, not baked into art.
- [ ] Chibi Storybook style follows Art Bible; no image pixels are reused.

## Supplied-reference update — 30/09/2026

Founder has supplied the image at the target path. This sidecar is the previously prepared layout brief, not a verified original generator prompt. Mockup art is style/layout only; runtime uses canonical models/families, Vietnamese labels and dynamic data. File presence is not runtime acceptance; prior image generation failures no longer block this reference.

## Founder review delta — 01/10/2026

02 không đặt bảng yêu cầu hay nút Chơi/Chơi mới/Luyện tiếp. Node hop → vào gameplay trực tiếp. Requirements frame dùng chung trong 03–03G/Phase 3, chữ đề runtime; ON mặc định, OFF chỉ ẩn bảng. Chơi lại tạo seed mới chỉ sau hoàn thành. Sao ở cạnh trên, chân cờ trong node. Descriptor practice version/seed theo childId, retry cùng instance (hoàn thành câu làm lại thưởng 5 hạt sồi động viên sự chăm chỉ của bé, 0 sao/unlock).
