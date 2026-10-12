# Lâu Đài Thời Gian — bản đồ và chinh phục Vương Quốc Lớp 1

## Dữ liệu và phát hành

Admin `/maps/1/time_castle` dùng `RegionMapEditor` chung với Sông, Thành phố và Núi. **Lưu bản nháp** tạo immutable map revision, chưa mở tuyến chơi; **Xuất bản bản đồ** promote pointer qua CAS và mở release sau kiểm compiler, catalog fingerprint, vùng active, ít nhất10 nguồn game thường và đúng một boss cuối tuyến. Không tạo hoặc sửa revision game khi xuất bản bản đồ. Số trạm/thứ tự/ID do Admin quyết định; bộ TG chỉ là đề xuất authoring, không là fallback client.

Client đọc `/api/learning/region-map?regionId=time_castle&gradeLevel=1` bằng snapshot repeatable-read. Cache memory/local30s, dedupe, timeout8s, revalidate nền và scene epoch dùng helper hiện hành. Empty/closed phải được tôn trọng. Blueprint lịch sử giữ riêng để chấm/retry. Điều kiện vào đảo dùng boss Núi hoặc Vượt cấp chung theo childId, đồng thời vẫn kiểm release/publish; không thêm quyền riêng Lâu Đài.

## Nền và đường đi

Canonical `time_castle_path_tile_v1` nằm trong shared registry, PNG2079×756 được AI tạo độc lập, prompt sidecar đi kèm. `repeatApproved:true`, `nativeSeamReady:false` phân biệt nền được Founder chấp thuận lặp với chứng nhận khớp pixel; quyết định và evidence tại [nhật ký](../../CHANGELOG.md#time-castle-plan-2026-10-11). Không xử lý lại pixel khi Founder đã chọn giữ hình.

Preset reference1080: firstX300, spacing320, heightPattern660/710/680/720/690/670, tail320, hop50. Node và bảng tên phải nằm trong dải55–84% chiều cao, gồm disc và bảng tên bên dưới tại(0,80). Dùng node, typography và trail chung; scale nền đều theo chiều cao, pool2–3panels nguyên hướng và viewport culling. Scroll tính từ trạm cuối, không từ chiều rộng tile. Giữ fade/hop/deadline/shutdown chung khi catalog cập nhật.

## Rồng và lời chúc cuối hành trình

First clear boss dùng `boss_time_dragon_clap` hai frame `open`/`closed`, mỗi660×852, identity Rồng xanh mint/cánh tím canonical. Shared celebration giữ animation hữu hạn, âm thanh, reduced motion, pause, resize và cleanup; avatar lấy chosenAvatarId. Không đổi game boss Founder đã nghiệm thu.

Lời chúc hoàn tất Vương Quốc Lớp1 chỉ hiện khi completedLevels của đúng hồ sơ có boss published của **cả sáu vùng** trong snapshot Admin. Mở đảo sớm, login, chơi trạm thường hoặc xong một boss không đủ điều kiện. Snapshot thiếu thì dùng lời chúc đảo thông thường, không tự nhận đã hoàn tất Vương Quốc. Preview/practice/replay không chúc first clear hoặc trao thưởng lại.

## Kiểm chứng và bàn giao

Chạy check:map-management, check:region-map-authoring/publication/snapshot, check-island-celebration, typecheck, build:game và check:template-gallery. Fixture không thay Founder QA map–boss–popup–về overview trên thiết bị thật. Gallery cập nhật bằng batch backend và server confirm, không capture tự động khi mở modal. Release Admin/local và deploy production là hai bước riêng. ID/revision, commands, xác nhận Founder và pending chỉ ghi tại [nhật ký](../../CHANGELOG.md#time-castle-plan-2026-10-11).
