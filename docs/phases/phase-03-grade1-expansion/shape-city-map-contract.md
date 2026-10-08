# Thành Phố Hình Khối — contract bản đồ Admin và client

## Entry và dữ liệu

Admin → Quản lý bản đồ → Lớp 1 → Thành Phố Hình Khối (`/maps/1/shape_city`). Dùng `RegionMapEditor` chung với Sông: xem Canvas tuyến thật tùy nhu cầu → bấm một nút Xuất bản bản đồ. Hành động explicit tự mở vùng biên tập nếu cần, lưu immutable map revision nếu cấu hình thay đổi, promote published pointer qua CAS và mở phát hành. Không bắt Canvas tải xong để mở nút, không có nút Review để xuất bản trùng ở detail. Khi đã phát hành hiện Đóng bản đồ. Không tạo/publish/sửa lại game khi xuất bản bản đồ.

Trạm thật đọc `/api/admin/region-maps/shape_city`, giữ ID/revision/order/status/boss server cung cấp. Không dùng fixture19 làm tuyến hiện hành, không tạo lại HK12/HK18 hoặc bất kỳ game hidden/deleted nào từ bộ nháp. Bảng HK01–HK19 trong plan giữ làm mapping thiết kế/provenance; số node hiển thị lấy order Admin hiện hành.

GET authoring chỉ đọc; lưu/publish là hành động explicit có role/origin/auth, immutable history, kiểm expected draft/published revision và catalog fingerprint. Nếu đã có draft, review giữ geometry và background đã đạt gate của draft. Với background candidate chưa đạt gate, preview đề xuất background canonical hiện hành và hiện rõ thông báo thay nền; GET không lưu hoặc đổi published pointer. Admin bấm xuất bản mới lưu/promote revision mới, giữ nguyên revision cũ. Preview readiness kiểm nội dung với giả định vùng sẽ được mở bởi hành động này; API publish vẫn kiểm active thật. Mỗi bước dùng endpoint có auth/CAS, dừng khi lỗi, tải lại trạng thái và thử lại phần còn thiếu; không báo thành công trước bước mở phát hành.

## Release và snapshot

Sông và Thành phố dùng `AUTHORED_MAP_REGIONS` chung, độc lập với trạng thái vùng biên tập và quyền của từng bé. Capability source cho phép triển khai; release thật vẫn cần map published, vùng active, tile có chứng nhận native seamless hoặc chấp thuận lặp theo asset, ít nhất10 game thường published, đúng một boss cuối tuyến, compiler và prerequisite hợp lệ. Boss Thành phố cần ít nhất10 nguồn có một nhiệm vụ trọn vẹn; không tính boss lồng hoặc game nhiều câu làm nguồn atomic. Giữ điều kiện nội dung, quyền và CAS; số trạm theo Admin hiện hành.

Client nhận map+placements qua `/api/learning/region-map?regionId=shape_city` từ một snapshot repeatable-read/read-only. Cache memory/local30s, dedupe theo vùng, timeout8s, revalidate nền; source phải là Admin/database và giữ map/catalog revision. API empty/closed/unreleased là dữ liệu hiện hành, không fallback source hoặc giữ lại node đã bỏ. Historical blueprints chỉ phục vụ score/retry, không trở thành catalog hiện hành.

Overview prefetch cả Sông/Thành phố và catalog của đảo trước. Thành phố mở theo boss Sông đã hoàn thành hoặc Vượt cấp/Easter egg chung đúng childId; release/publish luôn phải đạt. Không tạo toggle cha mẹ riêng Thành phố. Backend completion và gesture cũng kiểm released snapshot, predecessor và quyền chung; station prerequisite/thưởng vẫn giữ. Đảo chưa phát hành không được mở bằng fast-track.

## Mỹ thuật và bố cục

Nền canonical `shape_city_path_tile_v2` là AI độc lập, không crop mockup, không thay V1 đang dùng các game đã test. Gate chung `isMapBackgroundReady` chấp nhận `nativeSeamReady:true` hoặc `repeatApproved:true` theo asset. City V2 dùng `repeatApproved:true`, giữ `nativeSeamReady:false`: cho phép phát hành với mép chưa trùng tuyệt đối theo quyết định Founder, không chứng nhận pixel seam. Nếu xử lý mép, xuất sibling mới, giữ source/provenance/hash và audit; không giả chứng nhận seam từ prompt hoặc mirror. Revision asset/approval/evidence chỉ ghi tại [nhật ký](../../CHANGELOG.md#shape-city-plan-2026-10-07).

City preset dùng firstX300, spacing320, cao độ620/710/650/760/680/620/730/650 ở reference1080, tail320, hop50. Node/bảng tên nằm hoàn toàn trên quảng trường; vùng kiểm an toàn49–84% chiều cao, gồm disc và bảng tên. Giữ node/sign/typography/hit area `createPathNode`, đường cong `drawRiverMapTrail` và `PATH_TRAIL_STYLE` (#9A5B3A, alpha0.7, width7), không palette riêng.

Preview và client scale nền đều theo chiều cao, native repeat nguyên hướng bằng pool2–3panels và viewport culling; không kéo dãn hoặc lật panel để giấu seam. Max scroll từ trạm cuối + tail dùng `mapPathExtent`/`mapPathScrollLimit`, không theo số panel/tile; empty không cuộn, refresh/resize tính và clamp lại. Preview chỉ mô phỏng focus/tiến độ, không chơi hay ghi thưởng; hero do Admin chọn, client dùng chosenAvatarId của bé.

## Lifecycle, mở đảo và chinh phục

Catalog/snapshot refresh chờ fade/hop/di chuyển hoàn tất trước rebuild. Callback kiểm scene epoch, request riêng từng vùng và childId; snapshot pending theo vùng để update Sông không đè update Thành phố. Shutdown bỏ pending; fade/input có deadline phục hồi hữu hạn. Lỗi tải/empty cho thử lại hoặc quay về, không truy cập actor/node chưa dựng.

Overview Thành phố dùng landmark canonical màu/xám, reveal tan mây/bể khóa hữu hạn theo pipeline chung, seen theo childId/lớp/vùng và chỉ ghi sau hoàn tất. Không dùng Easter egg tác giả thay cơ chế mở đảo đã publish; các đảo chưa triển khai giữ behavior cũ.

First clear boss Robot dùng shared island-celebration, `boss_geometry_robot_clap` hai frame open/closed cùng size/baseline, nhịp180ms hữu hạn; reduced motion giữ closed. Giữ chosen avatar, âm thanh/pause/resize/thoát và trao thưởng idempotent; không dùng pose celebrate thay vỗ tay.

## Gate bàn giao

Kiểm typecheck, authoring/publication/CAS/snapshot/bounds/permissions và gallery revision phù hợp. Thay renderer/asset invalidate gallery qua fingerprint; ảnh WebP thật/counter/server-confirm theo contract gallery, không tự capture khi mở modal. Source/tests không thay manual Canvas desktop/mobile, native seam/art review, map publication hoặc deploy PROD.

Founder review map/trạm đầu-cuối/resize/reduced motion, quyền vào đảo, gameplay–boss–celebration–quay lại trước khi coi vertical slice Thành phố hoàn tất và chuyển Núi Đo Lường. Tiến độ, ID/revision và pending chỉ tại [nhật ký](../../CHANGELOG.md#shape-city-plan-2026-10-07).
