# Thành Phố Hình Khối — contract review bản đồ

## Entry và dữ liệu

Admin → Quản lý bản đồ → Lớp 1 → Thành Phố Hình Khối (`/maps/1/shape_city`). Review map có thể có trước capability phát hành toàn đảo. Không bật `mapImplemented`, `REGION_MAP_RUNTIME_RELEASED`, trạng thái vùng, quyền cha mẹ hoặc publication bằng việc có màn review.

Hai nguồn review được phân biệt rõ:

- **Bố cục thiết kế:** minh họa 19 vị trí theo HK01–HK19 trong [plan](shape-city-founder-review-2026-10-07.md). Fixture chỉ tồn tại trong component Admin read-only, mang ID `design-hk-*` và version `design-only`. Trường trạng thái nội bộ giúp renderer mô phỏng node, không xác nhận nội dung đã publish. Không lưu DB, không gửi endpoint publish, không dùng làm gameplay/client/offline catalog, không suy đây là số trạm live.
- **Trạm thật từ Admin:** đọc `/api/admin/region-maps/shape_city`, giữ ID/revision/order/status/boss server cung cấp. Lỗi hiện rõ; empty không được thay bằng vị trí thiết kế. Không tạo game/placement chỉ để khớp số 19 trong plan.

Nút phát hành tiếp tục bị chặn khi đảo chưa có runtime/nội dung hợp lệ. Khi triển khai nội dung, cần authoring immutable map revision/placement và public snapshot chung; preset review không tự trở thành map đã publish.

## Mỹ thuật và bố cục

Nền canonical `shape_city_path_tile_v1` tại shared registry, tách hoàn toàn UI/actor/node, có prompt sidecar. Nhà kem/mái đất nung, quảng trường rộng, bối cảnh Chibi Storybook. Không crop mockup hoặc kéo dãn nền theo chiều dài tuyến. City dùng nhịp cao độ riêng:620/710/650/760/680/620/730/650; khoảng ngang320, đầu300, cuối320, hop50 ở reference1080.

Canvas dùng đúng `createPathNode`: bảng tên dưới node, cùng size/font/lock/badge/hit area với Rừng/Làng/Sông. Đường cong dùng helper chung `drawRiverMapTrail` và `PATH_TRAIL_STYLE` (#9A5B3A, alpha0.7, width7), không tạo palette riêng. Avatar là nhân vật mẫu được chọn trong Admin, không hardcode avatar của bé vào gameplay.

Ba panel nền recycle, giữ tỉ lệ ảnh; culling trạm/actor ngoài viewport. Max scroll dùng `mapPathScrollLimit` tính từ trạm cuối + tail320; empty không cuộn. Không lấy tile width/số panel làm chiều dài nội dung. Start/middle/complete chỉ là tiến độ mô phỏng, chạm node không mở game hoặc ghi thưởng.

Nền V1 là candidate `nativeSeamReady:false`; mirrored review không thay gate native seamless. Trước phát hành phải kiểm mép lặp nguyên hướng, vị trí node/sign/actor, cỡ chữ thực tế trên desktop/mobile và Founder duyệt mỹ thuật. Không gắn nhãn đã duyệt vì static typecheck pass.

## Thứ tự bàn giao

Founder review/sửa và nghiệm thu màn map trước HK01, rồi từng màn theo shared workflow. Các game mới/nâng cấp vẫn phải đi đủ Admin template/default/form Tạo–Sửa/OCR/compiler/validator/replay/preview/client/revision/placement/gallery. Không coi duyệt plan hoặc ảnh nền là nghiệm thu game.

Theo dõi tiến độ, kiểm chứng và phần còn thiếu duy nhất tại [nhật ký](../../CHANGELOG.md#shape-city-plan-2026-10-07).
