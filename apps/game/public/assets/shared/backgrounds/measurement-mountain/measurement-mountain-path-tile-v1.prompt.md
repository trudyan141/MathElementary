# Nền đường Núi Đo Lường — production candidate V1

Canonical ID: `measurement_mountain_path_tile_v1`; family `measurement_mountain_environment`.
File: `assets/shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v1.png`.
Consumer hiện hành: Admin map preview; consumer dự kiến sau gate: client region-level-path.
Tool: built-in image_gen, opaque environment. Art độc lập từ hai background runtime, không input/crop/extract pixel của concept/mockup.

## Đặc tả và anchors

- Canvas thực1672×941, giữ native aspect, anchor(0,0.5); scale đều theo chiều cao.
- Panorama ngang núi tuyết kem/đồng cỏ mint, cottages và cờ vải ở xa; đường đất rộng trống, flora ở rìa.
- Ground band bảo thủ cho node/sign: y54–84% theo source; Founder kiểm thực tế trước nghiệm thu. Không có UI/node/actor/text bake.
- Repeat nguyên hướng, pool3panels; không mirror/kéo dãn. Native edge chưa trùng tuyệt đối: chỉ preview, không chứng nhận seamless hoặc nhận ngoại lệ City.
- Không sửa ảnh bằng CPU/crop/collage; nguyên output built-in tool. Evidence/hash/job/kiểm chứng và quyết định tại [nhật ký](../../../../../../../docs/CHANGELOG.md#measurement-mountain-plan-2026-10-09).

## Tham chiếu

1. `apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png`: style/material/depth và camera, không lấy pixel.
2. `apps/game/public/assets/phase-03/addition-village-path-tile.png`: style/material/panorama và tỷ lệ, không lấy pixel.
3. Job edit chỉ input background production độc lập ở bước1, không dùng concept G1.

## Prompt tạo độc lập

```text
Use case: illustration-story. Asset type: production background-only native horizontal tile for Measurement Mountain in a Vietnamese Grade 1 warm storybook 2D game.
Create completely NEW independent hand-painted art. Reference images are only existing Forest and Addition Village game backgrounds for material, side-view panorama camera and scene scale. Do not copy pixels or reference any mockup/concept.
Wide landscape approximately 2048x1152 (16:9). Beautiful mint meadow mountain terrace with distant rounded snowy cream mountains, pastel lavender shadows, honey wood craft cottages very small in middle distance, a few peach and lavender cloth pennants behind the path. Warm bright morning, cream clouds and soft sky blue. Calm detailed gouache picture-book textures, softly drawn chocolate brown #5C3D2E outlines, matte shading, no glossy 3D. Friendly inviting scenery for children age5–7.
CRITICAL COMPOSITION: a very broad empty flat honey-cream dirt terrace runs completely across the canvas from y=49% to y=85% of the full height. Keep this entire rectangle uninterrupted and empty, enough for round dynamic level nodes and wooden labels. Workshop bases, stream, hills, trees, fences and meadow rocks all behind it ABOVE49%. Foreground flowers, grasses and stones entirely BELOW85%. No diagonal or vertical path, staircase or cliff across the band, no thin route line. Dynamic nodes/avatar/labels will be separate game layers.
CRITICAL HORIZONTAL PERIODICITY: the exact leftmost and rightmost pixel columns must depict the SAME environment at all heights, and smoothly join as a native horizontal repeat. Sky/clouds, mountain/hill silhouettes, bushes, cream ground and foreground have identical height and color at both edges. Design the composition as one period of an endless landscape. Keep the 10% strips along BOTH side edges especially simple and continuous: plain sky above, the same rounded distant hills, same low meadow edge, same unbroken flat ground and same low meadow foreground. No house, tree trunk, isolated rock, cloud cutoff, fence post or pennant meeting either edge. No end gate, no framing trees. Native periodic tile, no mirrored reflection or duplicate pasted halves. Put optional small cottages away from side edges.
Keep ground and soft terrain outlines readable at actual game scale. No massive close foreground object. Similar hand-painted richness to existing reference backgrounds but clearly an alpine meadow and snowy mountain identity.
ABSOLUTE EXCLUSIONS: no people, characters, animals, NPCs, goat, alpaca, bear, boss, squirrel, UI/HUD, headers, signs, letters, numbers, ruler ticks, answers, placeholder circles, level discs/nodes, locks, reward stars/acorn counters, buttons, arrows, badges, frames, watermarks. No English or pseudo-text. Opaque environment, single clean background only.
```

## Prompt chỉnh production

```text
Use case: precise-object-edit. This is an independent production mountain game background, not a UI mockup. Preserve its warm hand-painted gouache material, chocolate brown outlines, small cottages and pennants, distant snowy cream peaks and mint foothills.
Make TWO precise production corrections:
1. Widen the EMPTY WALKABLE DIRT band to extend full width from y=49% to y=85% of the entire image. The generated band is currently only y59–78%. Move/compress middle-ground fences, rocks, flowers, grasses and cottage bases UP to be entirely ABOVE49%; move/compress all foreground plants and rocks DOWN to be entirely BELOW85%. The entire y49–85% rectangle must be clean continuous honey-cream earth, no grass/stone/plant/fence/object or clutter. Do not draw any nodes/characters/placeholders.
2. Make LEFT and RIGHT borders a native periodic seamless horizontal pair: exactly same sky and cloud colors/heights, same distant mountain and foothill outlines, same mid-ground meadow boundary, same clear ground height/colors and same foreground meadow shapes at x0 and xW. Keep edge strips simple, no cut fence posts or rocks. The two outermost columns must be visually and numerically identical, with smoothly continuous surrounding terrain. Do not mirror/flip the landscape, duplicate pasted halves, blur the entire scene, or add vertical bars to hide the seam. Keep charming detailed interior scenery.
Opaque16:9 panorama. ABSOLUTELY no UI, HUD, text, letters, digits, signs, node discs, circles, stars/acorn counters, rulers, animals, people or characters; no watermark. Single clean background-only output.
```

