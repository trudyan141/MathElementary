# Núi Đo Lường — contract bản đồ và storyboard G1

Tài liệu thiết kế cho `02/world-overview` và `02/region-level-path?regionId=measurement_mountain`, tiếp nối [plan Founder](measurement-mountain-founder-review-2026-10-09.md). Quyết định, evidence generation/checks, trạng thái triển khai và QA chỉ ghi tại [nhật ký](../../CHANGELOG.md#measurement-mountain-plan-2026-10-09).

## 1. Hình ảnh để Founder review

![Concept nền đường Núi](mockups/p3_02_path_measurement_mountain.png)

Đây là **concept chỉ có phong cảnh**, không phải ảnh Canvas/gameplay hay asset runtime. [Sidecar](mockups/p3_02_path_measurement_mountain.prompt.md) giữ prompt và vai trò tham chiếu. Chốt concept xong mới generate nền production độc lập theo cùng hướng; tuyệt đối không lấy pixel concept làm texture.

Bé đi trên một thềm đất rộng giữa đồng cỏ mint; phía xa có đỉnh tuyết kem, xưởng gỗ ấm và cờ vải peach/lavender. Hoa nhỏ nằm ở rìa, không chặn đường. Núi có chiều sâu nhưng tuyến chơi vẫn cuộn ngang, không leo dốc ra khỏi màn hình. Không vẽ sẵn thước/số/đáp án, node, bảng tên, NPC, boss hoặc UI trong nền.

Bốn cụm Chân núi → Xưởng Dê → Vườn Alpaca → Cầu ngắm mây là nhịp kể chuyện theo trạm. Một tile lặp không được bake một “trạm cuối” hoặc biển tên cụm cố định rồi lặp giả câu chuyện. Nếu cần trang trí từng cụm, dùng prop canonical rời, chỉ generate khi màn đó cần và giữ mặt đường trống.

Review tập trung vào: màu ấm/dễ thương, tỷ lệ phong cảnh giống Rừng/Làng, mặt đường đủ rộng cho bảng tên, và nét riêng của Núi. Concept không chứng minh seamless, hitbox, độ đọc chữ hoặc hiệu năng thực tế.

## 2. Đối chiếu implementation đã có

| Phần | Implementation chuẩn | Cách dùng cho Núi |
|---|---|---|
| Node và actor | `apps/game/src/ui/pathNode.ts` | Dùng `createPathNode`, `footAnchoredMapActor`; hero theo chosenAvatarId, không thay bằng Dê |
| Đường nối | `apps/game/src/ui/pathTrailStyle.ts`, `RegionMapPreviewScene.ts` | Cùng PATH_TRAIL_STYLE và đường cong của Sông/City; không đi vào nhánh đường thẳng/lật panel legacy |
| Bố trí và giới hạn kéo | `packages/shared-types/src/region-map.ts`, `region-map-presets.ts` | Chung authoredMapPoints/mapPathExtent/mapPathScrollLimit; preset chỉ là draft form, không chứa catalog |
| Preview và editor | `apps/game/src/scenes/RegionMapPreviewScene.ts`, `apps/web/src/components/admin/region-map-editor.tsx` | Mở rộng editor chung theo metadata vùng, không sao chép page riêng với ternary Sông/City |
| Client và snapshot | `apps/game/src/scenes/WorldMapScene.ts`, `apps/game/src/models/regionPath.ts` | Mở rộng bộ nhớ/request/pending theo vùng, giữ epoch/child/fade guard; không thêm catalog source |
| Publish và release | `apps/web/src/lib/map-management.ts`, `published-region-map.ts`, `region-map-publication.ts` | Cùng orchestrator, immutable revision/CAS, active vùng, placements và release gate; chưa có game không mở đảo |
| Thiết kế đã nghiệm thu | [contract City](shape-city-map-contract.md) | Kế thừa pipeline; không kế thừa ngoại lệ repeatApproved của đúng City V2 |

Đọc source để xác định điểm mở rộng trước code; đây là đối chiếu thiết kế, không là báo cáo bug/debug. Capability/preset/asset ID và tên vùng cần đi cùng nhau qua Admin/API/client. Không chỉ thêm tên Núi vào enum rồi coi là triển khai xong.

## 3. Geometry đề xuất cho editor chung

Hệ tham chiếu cao1080; `firstX=300`, `spacingX=320`, `heightPattern=[660,720,680,740,700,650,710,670]`, `tailBuffer=320`, `hopArc=50`. Các số này là cấu hình review, chưa phải revision map đã lưu trong Admin; Founder có thể chỉnh nhịp trước publish.

Nhịp concept ban đầu `[640,720,660,740,680,620,700,650]` được giữ làm căn cứ thiết kế. Preset candidate dành ground band bảo thủ54–84% theo art độc lập để cả disc và bảng tên tránh rìa cỏ; thông số này dùng chung `MAP_GROUND_BANDS` cho preview và publication. Không lấy vùng50–84% trong prompt concept làm chứng nhận cho ảnh khác.

Concept dành y50–84% cho mặt đường trống. Với node chuẩn, vùng từ tâm−58 đến tâm+80+nửa chiều cao bảng phải nằm trong ground band thực của **nền production**, không lấy thông số prompt làm bằng chứng. Nhãn dài phải đo sau wrap; khi vượt vùng thì reflow/chỉnh geometry, không thu chữ quá nhỏ.

- Node115×115; glow148; number28px. Bảng gỗ tại(0,80), rộng188, cao max(46,label.height+12), không dạt ngang trên mobile.
- Label17px Baloo2/Fredoka, kem#FFF8EE, stroke#5C3D2E3px, wrap174; giữ khoảng đệm thực với viền gỗ.
- Hit zone(0,14,170,170); Close góc trái theo safeX chuẩn/safeY110, display76, hit ít nhất80×88.
- Connector chỉ dùng PATH_TRAIL_STYLE: nâu#9A5B3A, alpha0.7, rộng7 trong Canvas. Không thêm viền sáng.
- Native aspect, scale đều theo chiều cao; pool2–3panels nguyên hướng, không mirror/kéo dãn. Culling node/actor ngoài viewport.
- Extent lấy trạm cuối+tail; 15trạm minh họa cho lastX4780, extent5100, maxScroll3180 khi viewport1920. Đây là ví dụ tính layout, không là giới hạn catalog.
- Tuyến rỗng maxScroll0; tuyến ngắn không tạo vùng kéo thừa. Resize/reorder/refresh clamp lại theo cùng helper preview/client.
- Landscape phone16:9/20:9, tablet và desktop; portrait dùng rotate hint hiện có. Không thiết kế gameplay dọc mới.

## 4. Storyboard và điều kiện kết thúc

| Trạng thái / trigger | Bé nhìn thấy và thao tác | Motion / asset / dữ liệu | Kết thúc, gián đoạn và reduced motion |
|---|---|---|---|
| Núi chưa released | Landmark xám, không vào tuyến | Reuse landmark màu/xám Phase1, overlay tác giả chung theo quyền hiện hành | Không coi click/fast-track là release; giữ flow đảo chưa triển khai |
| Đủ release + prerequisite/quyền | Mây tản, khóa mất, Núi hiện màu; một lời chào Việt ngắn, nghe lại được | Reveal chung khoảng3giây; landmark/UI/FX canonical rời. Không bake mây/khóa vào nền path | Một lần theo childId/lớp/vùng sau completion; reduced motion chốt màu/khóa và trả input; không tự đổi progression |
| Chạm landmark mở được | Press nhẹ rồi overview fade sang path | Press70–100ms/release110–150ms; dùng transition/fade coordinator hiện hành, không tạo riêng timeout cho Núi | Epoch/child/scene guard, completion idempotent và deadline hữu hạn; input trả cả khi tween bị hủy |
| Cache published có sẵn | Dựng đường/trạm ngay, hero đúng vị trí; revalidate nền | Prefetch từ overview; snapshot provenance/version, TTL30s, dedupe vùng, timeout8s | Callback đúng vùng/scene/child; update chờ fade/hop xong; không hồi sinh game hidden/deleted |
| Lần đầu chưa snapshot | Chờ/thử lại hoặc quay lại hữu hạn | Shared loading/error UI và voice; không vẽ trạm giả | Không truy cập node/actor chưa tạo; API empty/closed là authoritative |
| Path sẵn sàng | Hero/Nene ở trạm hiện hành; bảng tên bên dưới, trạm khóa đứng yên | Hero chọn động, Nene canonical; trạng thái current/completed/available/locked từ data; boss flag chỉ isBoss | Nền tĩnh default; quiet cue có thể bỏ khi reduced motion, thông tin trạng thái vẫn rõ |
| Kéo/wheel/focus | Pan ngang trong tuyến; không chạm xuyên sau kéo | Cùng drag threshold và clamp/hit handling runtime đã có; cull offscreen | Pointer cancel/gameout/rotate bỏ drag; không mở gameplay từ lần kéo |
| Chọn trạm mở | Node nén nhẹ, hero nhảy tới rồi vào game đúng revision | Reuse hop coordinator; arc50 trong draft. Anticipation70–110ms, jump180–280ms, settle80–130ms nếu preset chung dùng các nhịp này | Game chỉ vào khi movement/feedback hoàn tất; reduced motion đặt tại đích rồi chuyển; pause/back/shutdown cleanup |
| Trở về từ game | Đúng đảo/focus; cập nhật trạng thái/thưởng đã xác minh | Reuse save/progress/history, không lấy mockup/catalog fixture | Catalog refresh không hủy tween fade; dữ liệu mới được áp dụng sau transition |
| Đóng path | Close chuẩn đưa về overview | Shared close/transition, stop listeners/timers/tweens khi shutdown | Không save reveal/completed nếu action chưa kết thúc; audio/mute không block navigation |

Đề xuất lời chào: “Cùng đo nhé!” (khoảng3giây), điều chỉnh bằng voice chuẩn theo runtime. Không thêm đoạn hướng dẫn phải đọc. Mây/khóa/lời chào là overlay chung; Dê/Alpaca chỉ dùng sprite/model canonical khi có vị trí đứng phù hợp, không bắt generate pose mới cho nền.

## 5. Inventory của riêng màn bản đồ

Inventory toàn đảo và19nhóm gap giữ nguyên tại [plan §7](measurement-mountain-founder-review-2026-10-09.md); không generate toàn bộ trước code.

| Family | Quyết định và lý do | Consumer / layer |
|---|---|---|
| Landmark Núi màu/xám | Reuse island_measurement_mountain và derivative Phase1; cùng overview/camera | Overview, không dùng làm nền path |
| Node/sign/lock/boss flag/glow/star | Reuse keys trong createPathNode; cùng vai trò/tỷ lệ | Path/preview, layer riêng |
| Hero/Nene và controls/voice/loading | Reuse canonical theo avatar/settings/scene; không hardcode Bo | Overview/path/error/reveal |
| Dê/Alpaca/Yeti | Reuse identity npc_mountain_goat/npc_mountain_alpaca/boss_measurement_yeti; chưa tạo action gameplay tại G1 | NPC rời nếu storyboard cần, không bake vào background |
| Nền đường Núi | **New**: Rừng/Làng/Sông/City khác setting; landmark Núi khác camera. Preferred production ID measurement_mountain_path_tile_v2; V1 giữ làm nguồn AI độc lập | Shared/backgrounds/measurement-mountain; preview/client cùng texture |
| Nền xưởng/vườn/suối, ruy-băng, tời, giỏ, tile, cầu, action mới | Planned cho từng trò sau; không cần để review bản đồ | DL01–DL15/MN01–MN04, không làm ở job này |
| Nền portrait | Not-needed: dùng rotate hint hiện có | Không phát sinh family mới |

Production phải có prompt riêng, dimensions/alpha/provenance/ground band, lineage và seam evidence trong registry; không đăng ký concept vào manifest runtime. Mép native phải kiểm trước isMapBackgroundReady; prompt “seamless” hoặc ảnh nhìn đẹp không đủ để set nativeSeamReady. Nếu không đạt, trình đúng candidate để xử lý/Founder quyết định; không tự lấy repeatApproved của City.

## 6. Admin, kiểm chứng và thứ tự bàn giao

### Entry và thao tác review

Admin → **Quản lý bản đồ → Lớp1 → Đỉnh Núi Đo Lường → Xem chi tiết**, route `/maps/1/measurement_mountain`. Dùng `RegionMapEditor` và Canvas preview chung. API GET chỉ đọc cấu hình/trạm Admin; không tự lưu, activate vùng hoặc publish. `MAP_AUTHORING_REGIONS` cấp capability review/draft độc lập với `AUTHORED_MAP_REGIONS` và capability runtime/release. Núi dùng capability authored map chung với Sông/City; client lấy snapshot publish, prerequisite boss City và Vượt cấp chung. Capability không tự publish draft/open Admin hoặc thưởng; không tạo quyền riêng cho cha mẹ.

- Mặc định xem trạm Admin thực. Tuyến rỗng chỉ có nền, giới hạn kéo0; không tự thêm trạm.
- Khi không có trạm, bấm **Xem 15 trạm minh họa** để review node/đường cong/mép lặp. Nhãn “minh họa bố cục” hiện rõ; **Về tuyến Admin** tắt guide. Guide chỉ được dựng trong Canvas entry, không thay placements gửi server, không thành blueprint, revision, content catalog hoặc tiến độ. Không trộn guide với trạm thật.
- Có thể chọn Bo/Miu/Dino và tiến độ mô phỏng trong preview Admin; chọn này chỉ là mẫu để review. Client thực sau gate vẫn lấy chosenAvatarId của bé.
- **Lưu bản nháp** lưu đúng config với expectedRevisionId/CAS; không mở vùng, không đổi published pointer/game/progress. Admin/editor theo role hiện hành; lỗi xung đột yêu cầu tải lại. Save không bị khóa vì thiếu game hoặc seam chưa đạt.
- **Xuất bản bản đồ** vẫn bị chặn khi runtime, asset hoặc nội dung chưa đủ. Không suy lưu draft hoặc guide hiển thị thành đảo đã có game/released. Sông/City giữ orchestration publish chung.
- Quay lại bằng nút **Quản lý bản đồ**. Canvas có chờ/thử lại hữu hạn; manual review kéo, focus, tên trạm, empty, đổi kích thước và mép lặp. Selector khung preview dùng cùng getResponsiveGameDimensions với client: chiều cao1080, chiều rộng1920–2560 theo usable aspect, FIT theo khung. Đổi iframe ngang rộng sẽ đổi logical Canvas, clamp lại extent/culling và bỏ drag đang dở; shutdown/destroy gỡ resize listener/RAF. Khung dọc vẫn giữ gameplay ngang, không thêm thiết kế portrait. Kích thước Canvas hiện cạnh preview; giả lập khung không thay kiểm touch/font trên thiết bị thật.

### Art runtime candidate và release

Background preferred `measurement_mountain_path_tile_v2` tại `apps/game/public/assets/shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v2.png`, có [sidecar nguồn/phương pháp](../../../apps/game/public/assets/shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v2.prompt.md). Registry shared là owner, phase manifest tham chiếu. Nguồn AI V1 giữ nguyên ở file/version cũ, nativeSeamReady=false; V2 chỉ sửa128px mép phải bằng Python theo quyền Founder, nativeSeamReady=true sau chứng nhận edge mean0/max0. Cả hai giữ repeatApproved=false, không kế thừa ngoại lệ City.

Preset review dùng V2; GET có thể đề xuất thay candidate V1 bằng V2, giữ geometry và không tự lưu/đổi revision. Admin chủ động lưu draft mới theo CAS, revision cũ còn nguyên. V2 có metadata trong registry nền đạt seam chung và MAP_PREVIEW_ASSETS; điều này chỉ chứng nhận art, không cấp runtime/release cho Núi. Publication vẫn chặn vì chưa có luồng client/content đủ gate; Founder manual Canvas/mỹ thuật còn là điều kiện riêng.

Script tái lập có scope đúng hash/mode/dimensions V1: `scripts/repair-measurement-mountain-tile-seam.py`, chạy bằng Python có Pillow/numpy. Script tạo V2/evidence riêng, không ghi đè bản khác, không input mockup. Chỉ chạy trong quyền sửa mép Founder đã cấp; không dùng script này để tự sửa ảnh khác. Kiểm file bằng `node scripts/check-region-map-art.cjs apps/game/public/assets/shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v2.png`. Ảnh nối tĩnh tại reports/measurement-mountain-native-seam-v1.png và v2.png chỉ là evidence art, không screenshot Canvas/gallery. Quyền/phát hiện/kết quả kiểm ghi một lần ở nhật ký.

### Chuỗi gate

1. Review concept/bố cục/storyboard này theo G1; chốt vùng mặt đất, độ rộng cảnh và palette.
2. Generate **nền production độc lập**, review chất lượng/ground band/mép lặp; registry canonical và preload cùng preview/client. Asset chưa đạt không mở publish.
3. Code editor/map preview chung cho Núi, nối route/list/detail/back và metadata; giữ release đóng. Trạm chỉ từ Admin đã publish; nếu chưa có, hiển thị empty, không tạo game giả hoặc placeholder catalog phía client.
4. Founder manual xem map/resize/phone/touch và phản hồi; chưa đủ trạm không gọi đảo playable. G2 bắt đầu sau acceptance màn hiện tại theo shared workflow.
5. DL01 rồi từng trò theo G2/G3; Admin default/form/OCR/compiler/replay/saved preview/gallery là một vertical slice. Đủ game/boss/ảnh và map mới đến G5 publish.
6. Checks source khi có code: typecheck và kiểm domain map/cache/publication/node/gallery phù hợp; không dùng source PASS làm Canvas QA. Browser, Admin write/publish và debug tuân quyền riêng của tác vụ.

Tiêu chí map: đúng avatar/node/style; native repeat không méo; vùng tên không đè cảnh; giới hạn kéo từ dữ liệu; empty/short/long/resize/reorder/fade/epoch/child-switch/reduced motion có kết thúc hữu hạn; snapshot Admin/authoritative empty, quyền chung và release độc lập. Ảnh gallery dùng gameplay thật, tuyệt đối không dùng concept này.
