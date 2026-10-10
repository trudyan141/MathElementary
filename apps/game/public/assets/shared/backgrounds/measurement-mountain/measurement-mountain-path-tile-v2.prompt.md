# Nền đường Núi Đo Lường — V2 nối mép native

Canonical ID: `measurement_mountain_path_tile_v2`; family `measurement_mountain_environment`.
File: `assets/shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v2.png`.
Consumer: Admin map preview; client region-level-path nối sau gate runtime/content.

## Nguồn và phương pháp

Nguồn duy nhất là [production AI V1](measurement-mountain-path-tile-v1.prompt.md), opaque RGB1672×941, SHA256 `ed8795cb233e417d9dfa1dfabefa4695e8e1282ab526d6ef4ff9c21cba38e0a4`. Prompt tạo mới/chỉnh bằng image_gen được giữ đầy đủ tại sidecar V1. V2 không có job generate mới, không dùng pixel concept/mockup.

Derivative: `scripts/repair-measurement-mountain-tile-seam.py`, phương pháp right-margin local reflection + smoothstep. Chỉ chỉnh dải128px mép phải từ cùng artwork;1544cột đầu giữ byte-identical (92.34%chiều rộng). Bản V1 không bị ghi đè. Runtime lặp cả panel nguyên hướng, không mirror panel, không kéo dãn hoặc làm mờ toàn ảnh. Script chỉ nhận đúng hash/mode/dimensions nguồn và từ chối ghi đè output khác.

Canvas1672×941, alpha=false, anchor(0,0.5), ground band54–84% và scale đều theo chiều cao giữ từ V1. Native edge mean0/max0/identical=true; đây là chứng nhận pixel, không thay review mỹ thuật/Canvas. `repeatApproved:false` vì không dùng ngoại lệ chấp thuận mép lệch. Metadata review-required giữ riêng với gate release/runtime/content.

Output SHA256: `6648790eebd89f3dc0f9357be20d1a0ca17c109647bfb247b3413815ce9df652`.

Quyền Founder, ảnh nối trước/sau, kiểm chứng và trạng thái chỉ ghi tại [nhật ký](../../../../../../../docs/CHANGELOG.md#measurement-mountain-plan-2026-10-09). Ảnh nối tĩnh là evidence art, không phải screenshot gameplay/gallery.
