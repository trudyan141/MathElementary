# Shared assets and screen-by-screen delivery — Phase 1 & Phase 3

Đây là hợp đồng dùng chung cho art và client Phase 1/3, áp dụng cùng Art Bible, Full Screen Flow và package của phase. Các số package là tài liệu chuyên môn; sau gate thiết kế, lặp các package asset → review → implementation **cho từng màn/view**, không tạo xong asset của cả phase rồi mới code.

## 1. Hiểu toàn phase trước khi tạo asset đầu tiên

- Kiểm kê tất cả screen/state, navigation, actor, background, UI, token/prop, animation và viewport của phase. Phase 1 có **23 ID client**, gồm `00C` loading mới; `02` có hai view tuần tự, không phải hai ID. Phase 3 bổ sung dựa trên inventory/curriculum đã duyệt, không biến 64 level thành 64 màn riêng.
- Lập asset-to-screen/animation matrix toàn phase trước generation. Mỗi nhu cầu ghi `reuse`, `extend-family`, `new` hoặc `not-needed` có lý do, canonical `assetId`, consumers và trạng thái `planned`. **Inventory đầy đủ không có nghĩa file phải được sinh hết trước code.**
- Xem các mockup consumer liên quan để nhận ra phần dùng chung và mâu thuẫn; không cần nạp mọi ảnh vào mỗi job. Phase 3 phải tra registry Phase 1/shared trước khi thêm family.

## 2. Mockup chỉ tham khảo; canonical asset quyết định runtime

Ảnh trong `docs/ui-mockups/` và mockups của phase chỉ tham khảo **style, layout, palette, chất liệu, mood, negative space**. Các ảnh tạo độc lập có thể khác avatar frame, nhân vật, nút, token hoặc nền. Sai khác đó không phải yêu cầu tạo nhiều phiên bản runtime. Flow/spec quyết định hành vi và bố cục đáp ứng; Art Bible + đặc tả identity (Master Plan Phụ lục K/Nene) + model/family đã duyệt quyết định hình chuẩn.

- Generate raster asset mới dựa trên những tham chiếu này; không crop, trace, bóc nền, slice hoặc dùng pixel mockup làm runtime art. Tách environment, actor, prop, UI, FX và dữ liệu động.
- Có thể generate lại cả background với bố cục phù hợp animation/responsive, không cần giống pixel hoặc mọi chi tiết của mockup. Giữ style, địa điểm, hierarchy và khoảng trống đã duyệt. Nếu thay đổi flow/interaction/layout đã chốt, cập nhật spec và review phần thay đổi.
- Một khung avatar chuẩn dùng ở chọn nhân vật, HUD/map, journal hoặc nơi nào inventory xác nhận cùng component. Nút, panel, sao/sồi, token, Nene và mỗi avatar cũng tái dùng canonical family tương ứng. Khác kích thước hiển thị ưu tiên layout/scale/9-slice; không generate bản mới chỉ vì mockup khác.
- Cùng địa điểm, camera và bối cảnh thì dùng chung background/layer đã có. Khác camera/địa điểm hoặc portrait không thể reframe an toàn mới cần variant có lý do, cùng lineage. Overview sáu vùng và path bên trong vùng là hai context riêng. Sáu vùng có environment identity riêng; không tạo một background cho mỗi level.
- Animation lấy model/asset đã duyệt làm identity reference; khóa canvas/frame size, scale, camera, baseline/pivot, palette và timing. Sinh action còn thiếu khi consumer cần, tái dùng action đã có. Mọi selectable `chosenAvatarId` phải có đủ pose của màn đang triển khai; không dùng Bé Bo hoặc một texture đổi tên để thay 12 avatar.

## 3. Registry và file dùng chung

| Scope | File/registry owner | Cách dùng |
|---|---|---|
| Shared giữa màn hoặc Phase 1/3, kể cả region art dùng xuyên phase | `apps/game/public/assets/shared/`; `asset-manifest.json` trong thư mục đó | Một file/family chuẩn, một `assetId`; phase manifest tham chiếu ID/path/version, không copy sang phase khác |
| Chỉ Phase 1, chưa có consumer dùng chung | `apps/game/public/assets/phase1/asset-manifest.json` | Asset riêng + prompt sidecar |
| Chỉ Phase 3 | `apps/game/public/assets/phase-03/`; `docs/phases/phase-03-grade1-expansion/asset-manifest.json` | Asset riêng + prompt sidecar theo package 03.4 |

Registry tối thiểu: `assetId`, `familyId`, scope/owner, canonical path và revision; screen/state/region/phase consumers; reference paths + roles; identity/model ID; prompt/job ID + sidecar + tool/provenance; dimensions/camera/alpha; anchor/baseline; frames/animation keys/timing; state/responsive variants + lý do; review status. Job/prompt ID không mặc nhiên là texture ID mới: tra và map vào canonical ID có sẵn.

Trước mỗi generate, tìm family tương đương. Nếu có, dùng lại; nếu thiếu action/state, mở rộng family; chỉ tạo family mới khi không thể dùng chung và ghi lý do. Không overwrite bản approved: lưu revision mới, review bên cạnh siblings và ở các consumer đã triển khai, rồi cập nhật mapping có kiểm soát. Một thay đổi shared asset phải kiểm tra mọi consumer bị ảnh hưởng trước khi coi là pass.

## 4. Lặp từng màn: asset → code → chạy → Founder xem → sửa

1. Sau gate inventory/flow/animation/layout, chọn một screen/view theo dependency. Chuẩn bị family/style/identity tối thiểu cho màn đầu; chốt toàn phase về thiết kế nhưng sinh shared assets khi consumer đầu tiên cần. Không buộc tạo mọi model/pose/background/FX trước code.
2. Liệt kê canonical asset sẽ reuse và gap riêng của màn. Generate **chỉ gap đó**, lưu prompt/provenance và review art/alpha/frame/anchor/responsive. Chỉ gắn asset được duyệt cho màn này; asset màn sau được để `planned`.
3. Code hoàn chỉnh màn/view bằng Phaser components, data thật và animation đã map. Tách các view `02/world-overview` và `02/region-level-path`; mechanics dùng blueprint, không code từng content level thành scene.
4. Chạy build/typecheck/check phù hợp và khởi chạy dev server để màn có thể xem được; cung cấp URL, đường vào/state/data cần xem cho Founder. **Không tự mở Chrome/browser, gọi browser subagent hoặc test trải nghiệm qua browser khi chưa được Founder cho phép rõ ràng** (AGENTS Rule 8). Founder manual test; agent chỉ điều khiển browser nếu được cho phép.
5. Founder xem màn vừa làm trên các viewport/input yêu cầu, gửi góp ý; sửa asset/code và kiểm tra lại các consumer bị ảnh hưởng. Ghi QA evidence và trạng thái trong inventory/handoff hiện có. Chưa xem thì `implemented-awaiting-Founder-QA`, không ghi `accepted`. Chỉ chuyển màn kế tiếp sau khi màn hiện tại được nghiệm thu; việc độc lập không phụ thuộc QA vẫn có thể chuẩn bị.
6. Cuối phase mới audit coverage tổng thể, 12 avatar, animation, responsive, navigation/persistence và flow end-to-end. Đây là gate hoàn tất phase, không phải gate bắt đầu code màn đầu.

Mỗi screen row cần: screen/view, reused/new asset IDs, art review, code status, build/check result, URL/entry, viewport/input đã Founder xem, feedback/blocker, acceptance. Phân biệt `planned`, `generated-draft`, `art-approved`, `implemented-awaiting-Founder-QA`, `accepted`; không dùng một chữ “done” cho cả prompt, asset và màn chạy thật.

## 5. `00C` — loading đầu game, dùng tiếp ở Phase 3

**Implementation dependency:** Khi checkout chưa có landing, dựng và nghiệm thu `00A` trước, rồi mới triển khai `00C` để ready chuyển tới scene thật. Đây là thứ tự code; thứ tự khi người dùng mở game vẫn bootstrap → 00C → 00A. Không tạo placeholder scene rồi coi end-to-end loading đã pass.

- Luồng: mở ứng dụng → bootstrap asset pack nhỏ → `00C/initial-loading` → `00A` khi asset/config bắt buộc của landing sẵn sàng. Landing giữ routing auth/profile hiện có; loading không tự đăng nhập hoặc đổi route gia đình. Nạp scene/vùng sau dùng lại loading component khi cần, không buộc full-screen loading cho mọi chuyển cảnh.
- Bootstrap pack chứa tối thiểu family background/track/fill và Nene cần vẽ loading, tách khỏi bulk scene/region/12-avatar packs; không chờ tải tất cả game để hiển thị loading và không load vòng lặp chính asset của loader. Loading và landing dùng chung nền nếu registry xác nhận cùng context; nếu không, tạo variant cùng art direction.
- Mockup `docs/ui-mockups/00C_loading.png` tham khảo bố cục rừng, bảng gỗ, thanh tải, actor và FX. Generate các phần rời; thanh track/fill, lá/sao/sồi, Nene là shared families. Không bake tiêu đề, `0%`, phần trăm, actor hay thanh fill vào background.
- Track/fill và phần trăm (nếu hiển thị) phản ánh tiến độ tải thật; chỉ ready/100% khi tài nguyên bắt buộc thực sự sẵn sàng. Cached load không bị giữ thêm để diễn animation. Nene idle/blink và FX nhẹ; reduced-motion có bản tĩnh, không bắt buộc audio/autoplay.
- Khi profile và đúng avatar asset đã sẵn sàng, actor bé dùng `chosenAvatarId`; trước đó chỉ Nene hoặc để trống slot bé, không hardcode bé mẫu trong ảnh loading. Không tải cả 12 animation pack chỉ để vẽ loader.
- Required asset lỗi: hiển thị trạng thái dịu và retry theo `20C`, không ready giả hoặc vào scene thiếu texture. Audio lỗi dùng visual hint; offline chỉ tiếp tục với required assets/data đã cache theo `20B`. Giữ tiến độ/attempts; không để loader kẹt vô hạn hoặc xóa dữ liệu.
- Nghiệm thu cold/cached start, progress→ready, asset lỗi/retry, offline cache, chưa/có profile, portrait/landscape, reduced-motion; ghi evidence Founder. Phase 3 reuse `00C` và family đã có, chỉ bổ sung pack vùng theo nhu cầu.

## 6. Quy chuẩn Background Bản Đồ Đảo Vô Tận (Seamless Horizontal Loop & Virtual Culling)

**Founder 02/10/2026 — path động theo nội dung Admin:** Background đường đi của mọi đảo phải có khả năng lặp ngang vô tận để khi Admin thêm màn và gắn vào đường đi, client mở rộng theo ordered level/placement data mà không phải vẽ lại nền dài hơn. `forest-path-panoramic.png` (canonical ID `02_forest_path_panoramic_bg`) là tile môi trường của Rừng Số Học, không phải ảnh chứa toàn bộ đường đi hữu hạn. Số màn Phase 1/3 đã quy hoạch là dữ liệu ban đầu, không phải giới hạn asset/UI. Publish vào ngân hàng không tự tạo core placement; chỉ nội dung thực sự được gắn vào path mới làm tăng số node. “Infinity” là khả năng lặp của môi trường; phạm vi cuộn và node chơi vẫn theo dữ liệu hiện có.

1. **Chuẩn Background Panoramic cho mọi Island (`02/region-level-path`):**
   - TẤT CẢ các Island (Rừng Số Học, Làng Phép Cộng, Sông Phép Trừ, Núi Đo Lường, Thành Phố Hình Học, Lâu Đài Thời Gian) khi tạo background đường mòn BẮT BUỘC phải là **Seamless Horizontal Loopable (Panoramic 360° Horizontal Tiling)**.
   - Mép trái ($x=0$) và mép phải ($x=W$) phải khớp nhau 100% về đường chân trời, thảm cỏ, địa hình và màu sắc bầu trời.
   - Từng layer far/mid/foreground dùng để tile phải tự seamless ngang, kể cả alpha ở mép. Trail segment có điểm nối/anchor khớp; không bake điểm kết thúc, boss, node, số, nhân vật hay UI vào nền. Prop rời không tile vẫn giữ PNG alpha độc lập. Quy tắc này áp dụng cho path bên trong đảo, không ép world overview hoặc background gameplay tĩnh phải lặp.
   - **Template Prompt AI:**
     `"seamless horizontal loop, infinitely repeatable panoramic 2D side-scrolling chibi storybook environment tile for an Admin-expandable level path, left edge perfectly matches right edge in terrain, horizon, colors and alpha, 2880x1080, no baked start or end, no boss, nodes, characters, UI or text, chocolate brown outlines #5C3D2E, pastel palette, clean layered composition"`
2. **Kỹ thuật Render Client Không Co Dãn (Anti-Stretch & 60 FPS Performance):**
   - **TUYỆT ĐỐI CẤM** dùng `setDisplaySize(this.pathWidth, height)` ép dãn một bức ảnh đơn lẻ làm méo hình.
   - **Virtual Panel Recycling:** Client chỉ khởi tạo 2-3 panels (bộ nhớ $O(1)$ $< 25\text{MB}$ VRAM), tự động teleport tuần hoàn khi cuộn ngang.
   - **Viewport Frustum Culling:** Chỉ hiển thị và kích hoạt tương tác cho các Level Nodes nằm trong tầm nhìn màn hình, tắt hiển thị (`setVisible(false)`) cho các trạm khuất để đạt 0 Draw Call overhead và duy trì 60 FPS mượt mà.
3. **Gate review trước khi dùng/reuse:**
   - Kiểm tra preview ít nhất 3 tile đặt ngang liền nhau ở đúng tỉ lệ, từng layer và bản ghép; không lộ đường nối, đổi cao độ, màu/alpha hay méo cảnh. Prompt ghi “seamless” hoặc file tồn tại chưa đủ để coi là đạt.
   - Sidecar/manifest ghi trục lặp ngang, kích thước tile, anchor/điểm nối, consumers và evidence review. Kiểm tra path dài hơn 2–3 chu kỳ tile cùng trường hợp thêm placement; nền phải tiếp tục lặp mà không đổi file/kéo dãn. Founder manual QA theo quy tắc browser hiện hành.
