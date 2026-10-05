# Sông — runtime tile v5, native seamless kỹ thuật đạt

05/10/2026. AssetId `subtraction_river_path_tile_v5`; opaque RGB PNG2079×756. Consumer hiện tại: Admin map Canvas preview. Founder duyệt concept V3 trước đó; Founder cho phép script nối mép sau câu hỏi về bốn candidate image_gen chưa khớp: **“cho phep làm di”**. Không suy quyền này thành nghiệm thu Canvas, publish map/game hoặc mở Sông.

## Provenance và phạm vi xử lý

Nguồn duy nhất `subtraction-river-path-tile-v4.png`, image_gen original `exec-15b7a534-b8bf-4081-9914-ea658052b1c8.png`. Prompt generation đầy đủ tại sidecar v4. Không đọc/crop/extract pixel từ mockup.

Script `scripts/repair-river-tile-seam.py` dùng Pillow/numpy, tạo sibling v5, không ghi đè original. Giữ nguyên1951 cột (93,84% ảnh); chỉ dựng lại dải128px mép phải từ chính margin trái của runtime v4. Core24px clone đối xứng cục bộ, phần còn lại smoothstep blend về ảnh gốc; mép cuối bằng mép đầu ở mọi hàng RGB. Đây là xử lý margin để tạo một PNG native-repeat; runtime vẫn lặp nguyên file, không flip toàn panel hoặc dùng mirror-preview để nghiệm thu.

Source SHA256 `bc1506cd9cdd73d7bab3f8e9d9993f4b7864df8cfbfa922bece458fc0d600077`.
Output SHA256 `f5343f666a012f758c17d8fed13dcb3fd2e088c0c181be665e4805aa46db404a`.
Reproduce bằng bundled Python có Pillow/numpy:
`/Users/trunglk/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 scripts/repair-river-tile-seam.py`.
Script từ chối ghi đè nếu output hiện có khác pixels; assert interior và hash source nguyên vẹn.

## Validation và evidence

`pnpm check:region-map-art` hiện kiểm tile v5 canonical đề nghị: edge mean0/max0, nativeEdgesIdentical=true. Khi cần audit candidate lịch sử, truyền file v1–v4 trực tiếp, chúng vẫn fail như cũ. Không xóa hoặc đổi status của candidate cũ để làm check pass.

Ảnh chẩn đoán `docs/phases/phase-03-grade1-expansion/reports/subtraction-river-native-seam-v5.png` ghép400px bên phải +400px bên trái của hai panel lặp nguyên, không flip. Agent đã xem đường nối cầu/nước/cảnh xa; đây chỉ art diagnostic, không gameplay screenshot/gallery hoặc runtime texture. Full tile đã xem, không UI/node/actor/text bake-in. Chuẩn pool3/culling/proportional scale giữ nguyên.

Status `native-seam-passed-awaiting-Founder-Canvas-QA`, nativeSeamReady=true chỉ nghĩa pixel gate đạt. Founder mobile/resize/3chu kỳ/node/actor QA pending; runtime island capability vẫn false, map/game chưa publish. Default form mới đề nghị v5; saved Admin revision không bị tự thay asset hoặc geometry.

Audit mặc định lấy tile certified từ phase manifest và đối chiếu SHA256 trước khi đo mép; repair script cũng kiểm source SHA256 đúng original AI đã được cho phép. Build/typechecks/regressions PASS, HTTP local v5 PNG200; chưa Founder Canvas QA.
