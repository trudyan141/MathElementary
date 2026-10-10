# Concept nền đường Núi — hướng dẫn review

**Screen:** `02/region-level-path?regionId=measurement_mountain`.
**Deliverable:** background-only concept; không là ảnh gameplay, texture runtime, ảnh gallery hay bằng chứng seamless. Bản PNG cùng tên chỉ tham khảo phong cách/bố cục; cấm crop/extract/copy pixel sang runtime.

Đặc tả đầy đủ: [contract bản đồ Núi](../measurement-mountain-map-contract.md). Quyết định/generation/evidence chỉ ghi tại [nhật ký](../../../CHANGELOG.md#measurement-mountain-plan-2026-10-09).

## Tham chiếu và vai trò

- `apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png`: camera panorama, độ sâu và chất liệu vẽ; không lấy pixel.
- `apps/game/public/assets/phase-03/addition-village-path-tile.png`: màu ấm, tỷ lệ phong cảnh, đường trống, nét nâu; không lấy pixel.
- [Plan Núi §3/§7](../measurement-mountain-founder-review-2026-10-09.md): câu chuyện, palette, inventory và bản sắc. Không đưa avatar/NPC/UI vào job nền.

## Bố cục và trạng thái

Landscape 16:9; vùng đất trống y50–84%, trang trí nằm sau/bên dưới. Mobile ngang 20:9 giữ tỷ lệ gốc bằng panel recycle, không kéo dãn; portrait dùng rotate-state hiện có. Review vùng đường trống, độ dễ thương và độ sâu; concept không chứng minh fit trên thiết bị thật.

Nền giữ nguyên khi node locked/current/completed; node/boss flag/label/hero/Nene/Close/HUD đều là layer runtime. Không tạo riêng background theo trạng thái. Cảnh tĩnh là default; reduced motion cùng ảnh, không dùng mây/hoa đã bake làm animation giả. Reveal/enter/return theo storyboard contract, không cần ảnh nền chứa hiệu ứng hay chữ.

## Prompt chỉnh bố cục

Input là concept độc lập từ prompt gốc bên dưới; chỉ sửa độ rộng mặt đường, giữ phong cách và cảnh. Tool built-in imagegen, background không trong suốt. File workspace là output cuối; provenance/job/hash ở nhật ký.

```text
Use case: precise-object-edit. Edit this background-only Measurement Mountain concept. Preserve the hand-painted gouache storybook style, chocolate brown outlines, warm colors, distant snowy mountains, sky, small honey-wood workshop, pennants, middle-distance stream and overall independent scenery identity.
Change ONLY the height of the CLEAR WALKABLE TERRACE: it is currently too narrow and too low. Make an uninterrupted, very broad flat honey-cream dirt band extending full width from EXACTLY y=50% to y=84% of the image. Move/compress the middle meadow vegetation/building bases UP to stay entirely above y=50%, and compress/move the foreground flowers and rocks DOWN to stay entirely below y=84%. The clear dirt band must occupy at least 34% of the total image height; no objects, weeds, rocks, buildings, cliffs, fences, stream, grass tufts or decorative elements inside that band. It needs room for dynamic station nodes with labels at reference y620–740 on a1080-high canvas. Do not draw those nodes or labels. Keep consistent clear ground height at both left and right borders, native horizontal panorama intent. Preserve16:9 composition. ABSOLUTELY no UI, characters, animals, text, digits, signs, buttons, arrows, level discs, circles, locks, reward stars or acorns, watermarks. Output a single background-only concept.
```

## Prompt generation nguyên văn

```text
Use case: illustration-story.
Asset type: background-only concept for a Vietnamese Grade 1 children's 2D game map, Measurement Mountain. This is a design review image, not a production texture or UI screenshot.
Create one beautiful wide 16:9 landscape at 2048x1152 if possible. Reference images 1 and 2 are EXISTING GAME BACKGROUNDS used only to guide warm hand-painted storybook gouache materials, chocolate brown #5C3D2E outlines, side-scrolling panorama camera, distant/middle/near depth and small landscape scale. Create entirely independent mountain scenery, never collage or copy reference pixels.
Scene: a welcoming mountain meadow in gentle morning sunshine, rounded distant snowy cream peaks with lavender shadows, airy pale blue sky, soft cream clouds, layered mint and sage foothills, small honey-wood mountain craft workshop with peach roof behind the path, a few short strings of peach and lavender fabric pennants. Meadow wildflowers and rounded rocks at the very bottom; one modest stream in the distant middle terrain, never across the walkable band. Cute storybook scenery for children 5–7, detailed but calm, warm and inviting, not a cold grey ice mountain.
Camera: wide horizontal panorama, scenery at map scale, no close-up foreground object, no vertical climbing composition. A broad continuous honey-cream earth terrace extends completely across the image. The terrace's playable clear band occupies y=50% to y=84% of the entire image, broad enough for a gently rising/falling line of dynamically placed round station nodes and wooden labels. Draw NO nodes or label placeholders. Keep this entire band open without fences, buildings, rocks, water, stairs, deep cliffs or foreground vegetation. Keep plants at bottom y>85% and workshop/props behind the band y<48%. Do not add a drawn thin route/connector; the game will draw it.
Composition suitable for future horizontal tiling: left and right edge have the same continuous sky, same layered hill heights, same terrace level/color and bottom meadow level; no edge framing trees, no start/end gate, no unique giant mountain centered like a poster, no seams implied by cliff cutoffs. Native left-to-right repeat, never mirror. A prompt does not prove production seam readiness.
Palette: warm cream #FFF8EE, honey wood, mint green, butter yellow, soft peach, lavender, sky blue. Soft matte painted shading, subtle paper/gouache grain, readable layered silhouettes, chocolate brown outlines; match the supplied reference backgrounds' crafted detail.
ABSOLUTE EXCLUSIONS: no people, avatars, Nene, goats, alpacas, bears, animals or boss; no UI, HUD, buttons, arrows, close button, header, title, banner, parchment, signboards, numbers, letters, text, reward stars, reward acorn counters, level stations, discs, circles, locks, badges, halos or placeholders. No mathematical rulers, marked measuring ticks, answers or measurement values. No English words or pseudo-text. No 3D/plastic/gloss/neon/black outlines/photorealism/watermark/device frame. Single environment image only.
```
