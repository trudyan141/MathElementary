# subtraction-river-path-tile-v2

05/10/2026. AssetId `subtraction_river_path_tile_v2`; consumer `02/region-level-path/subtraction_river`, hiện chỉ ở preview authoring, chưa publish/client island runtime.2079×756 RGB opaque PNG; copy nguyên generator output. Provenance: built-in image_gen; Edit tile runtime v1 qua image_gen để chỉnh riêng mép nối, không dùng mockup làm texture. Original `/Users/trunglk/.codex/generated_images/01a109db-96f2-7bb2-b620-e29bc2534053/exec-e640f48f-17a7-4bd7-a7a9-16adb1ea04a1.png`.

Status **candidate-native-seam-failed-awaiting-repair**, không art-approved. Background-only, cầu ngang/sông lớn, không UI/node/actor. Founder duyệt concept V3 không đồng nghĩa nghiệm thu tile này.

## Exact prompt

Edit only the horizontal tiling edges of this production background candidate. Preserve panoramic dimensions, broad empty wooden bridge deck band49–78 percent height, river landscape and gouache/chocolate-outline art style, no UI or characters. Current left/right edge RGB values differ. Make the leftmost and rightmost vertical edge columns EXACTLY identical at every y pixel and their nearby margins smoothly continue when repeated side by side without flipping. Every horizon/tree/water/bridge plank/rail/post/support/foreground contour touching the boundary must meet at precisely the same elevation and color on both sides. Use identical periodic margins at both sides; remove any unique large trunk/bridge post at an edge if needed. Produce genuinely seamless left-right wrap texture, not a pair of screenshots and no montage. No text/header/numbers/node/character/star/reward-acorn/button/lock. Keep central scenic composition intact. Do not change into a receding bridge. Return ONE opaque PNG image.

## Validation

`node scripts/check-region-map-art.cjs` decode PNG trực tiếp chỉ để đo, không sửa pixel. Native edge RGB mean difference 11.5225 / max122; yêu cầu identical0 chưa đạt. Không coi lặp phản chiếu là bằng chứng native seamless. Ba chu kỳ Canvas/mobile/resize/actual node và gallery còn Founder manual QA. Mặt cầu dự kiến49–78% chiều cao, layout draft mới650/660/650/640 ở logical1080, cần kiểm actual plate content/actor fit. Không kéo ảnh theo tổng path; preview pool3 panels/culling. Không publish region/map chỉ vì file tồn tại.
