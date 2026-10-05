# Shared assets and screen-by-screen delivery — Phase 1 & Phase 3

Đây là hợp đồng dùng chung cho art và client Phase 1/3, áp dụng cùng Art Bible, Full Screen Flow và package của phase. Các số package là tài liệu chuyên môn; sau gate thiết kế, lặp các package asset → review → implementation **cho từng màn/view**, không tạo xong asset của cả phase rồi mới code.

## Quy tắc Founder 04/10/2026 — Bối cảnh hợp lý và mỹ thuật trước tái sử dụng

Khi dựng hoặc sửa mini game và bối cảnh màn chơi, ưu tiên game **đẹp, dễ thương, rõ thao tác và thu hút bé**. Asset cũ chỉ được reuse khi phù hợp vai trò đồ vật, bối cảnh, góc nhìn, tỷ lệ, cách che lớp, hướng chuyển động và chất lượng thị giác. Có cùng màu/style hoặc đang sẵn trong kho chưa đủ để dùng.

- Không tận dụng asset khiến giảm logic hay thẩm mỹ: xe không được chạy xuyên/tông trạm; hành khách phải ở trong cửa xe; bó que phải có dây buộc đúng nghĩa; thước và lịch phải nhận ra được là thước/lịch.
- Nếu kho không có asset phù hợp, **generate asset độc lập mới bằng AI**, theo Chibi Storybook và shared registry. Không lấy asset tạm rồi coi là hoàn thiện. Có thể giữ UI/nhân vật chuẩn và thêm prop/nền/FX mới cho đúng bối cảnh; không buộc mọi scene dùng một nền chung.
- Tách actor/props khỏi nền để chuyển động đúng. Bố cục phải xét toàn bộ đường di chuyển đến khi kết thúc, không chỉ trạng thái đứng yên; mép màn, lớp che, điểm tiếp đất và hướng mũi tên phải thống nhất.
- Rà cả animation và âm thanh: thêm feedback có ý nghĩa với hành động (xe chạy/bụi bánh, dây buộc, tiếng giấy/kim giờ/khối gỗ) khi thiếu. Hiệu ứng phải nhỏ, hữu hạn, không che bài; mute/reduced motion/pause/thoát hoạt động đúng.
- Khi audit, ghi theo game: asset nào phù hợp để giữ, asset/âm thanh/animation nào thiếu và đã bổ sung, consumer/preload, đường dẫn/prompt, trạng thái Founder QA. Kiểm tra source không thay nghiệm thu bằng mắt.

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

## Đồng bộ ảnh modal chọn mini game

[Gallery contract](phase-03-grade1-expansion/admin-game-gallery.md) là owner duy nhất của capture/cache/batch/retry/retention. Thay scene/art/font/default phải invalidate revision và kiểm ảnh theo contract; mở modal/card không tự capture. Nút retry một card và full batch/resume là các thao tác được contract cho phép. Kiểm ảnh thật/Founder QA không được thay bằng test mock; không tự browser nếu chưa được phép.

## Bàn và cache gallery theo bối cảnh — Founder 04/10/2026

Không thêm bàn vào game số/phép tính/đo/lịch/hình khối chỉ vì có background bàn. Bàn dùng khi hoạt động có đồ ăn/đồ uống hoặc được Founder duyệt rõ; còn lại chọn/generate nền đúng bối cảnh, giữ đẹp và dễ đọc. Đồ dùng phải nhận ra vật thật: lịch là giấy lịch, khay đếm theo mẫu đĩa đã duyệt, que/bó dễ đếm. Thumbnail/cache/invalidation theo gallery contract, không quy định cơ chế capture riêng ở workflow art.

**Founder 05/10/2026 — hình dáng path và bước nhảy riêng theo đảo:** Mỗi đảo được có đường đi, khoảng cách trạm và nhịp cao độ/bước nhảy riêng để đa dạng theo địa hình. Dùng chung component node, bảng tên, font, hit area và quy cách Chibi (AGENTS §22); không áp bước ngang260px của Rừng cho tất cả đảo. Làng Cộng dùng cấu hình290px riêng; giữ seamless background, panel recycling, culling và catalog Admin đã publish.

## Tham chiếu background đường đảo — Founder 05/10/2026

**Tham chiếu bắt buộc — Founder sửa hướng mỹ thuật 05/10/2026:** Trước khi viết prompt hoặc generate đường Sông, phải mở và xem trực tiếp cả hai background đang dùng trong runtime:

- [Rừng Số Học — forest-path-panoramic.png](../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png) — bản PNG nguồn để tham chiếu; client tải [forest-path-panoramic.webp](../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.webp).
- [Làng Phép Cộng — addition-village-path-tile.png](../../apps/game/public/assets/phase-03/addition-village-path-tile.png), kèm [sidecar nền Cộng](../../apps/game/public/assets/phase-03/addition-village-path-tile.prompt.md).

Hai nền là chuẩn trực tiếp về camera panorama ngang, tỷ lệ cảnh, chất liệu gouache/storybook có chi tiết và phân lớp xa–giữa–gần. Rừng/Cộng là chuẩn camera panorama ngang, chất liệu và tỷ lệ phong cảnh, không bắt buộc Sông cũng đi trên đất. Theo góp ý mới của Founder05/10/2026, Sông lấy **con sông lớn làm cảnh chính, cầu chạy ngang làm dải di chuyển phía dưới**. Mặt cầu rộng, trống, có phối cảnh phù hợp để runtime đặt node/bảng tên và cho bé/Nene đi trên cầu; nước nhìn rõ phía sau và dưới cầu. Giữ chiều sâu nhiều lớp, không đổi thành camera gameplay nhìn gần hoặc phóng đại node/nhân vật. Vị trí và độ uốn đường riêng Sông vẫn được phép theo layout Admin; không sao chép nguyên đường Rừng/Cộng. Background không chứa node, bảng tên, chữ, avatar/Nene hay UI; các thành phần ấy dùng component/asset runtime riêng. Landmark Sông ở overview và mockup path cũ không thay thế hai tham chiếu này. Tham khảo để tạo art độc lập, không crop/collage/extract pixel.

### Tách job background khỏi mockup UI tổng hợp

**Background-only — Founder 05/10/2026:** Khi yêu cầu là “background/nền map”, kể cả ảnh concept để review, chỉ generate phong cảnh môi trường và dải đường trống. Tuyệt đối không có header/title/banner/khung giấy, chữ/số, sao thưởng, sồi thưởng/counter, HUD, nút đóng/quay lại, node trạm/đĩa tròn/bảng tên/khóa/halo/badge, avatar, Nene, NPC hoặc boss. Không vẽ placeholder cho các phần này. Sao/sồi ở đây là biểu tượng thưởng, không phải lý do bỏ toàn bộ cây cối tự nhiên khỏi cảnh. Chừa khoảng trống bằng bố cục phong cảnh, không vẽ UI vào đó. Runtime ghép các asset/component riêng từ dữ liệu Admin. Prompt background chỉ reference hai nền runtime Rừng/Cộng; không đưa ảnh nhân vật hoặc full-screen UI làm reference cho job này. Mockup tổng hợp màn UI là deliverable riêng, chỉ tạo khi có yêu cầu rõ ràng; không dùng prompt tổng hợp để dựng background và không dùng ảnh tổng hợp làm texture nền.

### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

Cảnh chính là con sông lớn; cây cầu chạy ngang phần dưới thay lối đất men bờ. Runtime đặt node trên mặt cầu và cho avatar/Nene di chuyển trên đó, dùng nguyên component node/bảng tên/hit area chuẩn. Mặt cầu phải đủ khoảng trống cho bảng dưới node và chân actor; lan can/trụ không che chúng. Cầu tiếp tục qua hai mép tile, nhịp ván/trụ/lan can và nước nối seamless, không bake hai đầu cầu, node hay nhân vật. Kiểm layout/hop theo mặt cầu bằng Admin preview trước publish; không ép dùng nhịp cao độ draft cũ nếu làm node nằm ngoài cầu. Thay đổi chỉ ở map path, không đổi ba background gameplay gần,15 trạm, kiến thức, mini game hoặc luật mở đảo. Đây là concept theo góp ý, chưa có ảnh mới/texture runtime/Canvas nghiệm thu.

## Version asset sau khi Founder chốt

Đối với cùng asset/vai trò/bối cảnh, chỉ giữ version mới nhất **đã được Founder chốt** cùng prompt sau khi chuyển các consumer sang bản đó. Không dùng số version lớn nhất thay bằng chứng duyệt; bản mockup/concept được duyệt không tự thành runtime texture được duyệt. Giữ asset/plan chưa triển khai còn trong scope; PNG nguồn, WebP dẫn xuất, atlas/frame cần cho cùng version không phải bản cũ phải bỏ.

Trong task thay asset: ghi bản Founder chốt và assetId/hash; kiểm loader/texture key, registry/manifest, reference docs, Admin preview/blueprint/gallery và offline/revision có consumer; cập nhật mọi consumer có thể chuyển đúng bối cảnh, thông tin prompt riêng còn cần và visual invalidation theo contract gallery; sau kiểm xóa cặp ảnh/prompt bản cũ đã được thay thế trong phạm vi. Chỉ giữ provenance gọn của lần thay tại CHANGELOG, không giữ toàn kho version cũ trong project hoặc chép mọi prompt cũ vào log. Không cần hỏi lại quyền dọn các bản obsolete đã được xác minh trong task Founder chốt bản thay thế.

Nếu immutable revision, retry/chấm điểm hoặc consumer khác thật sự cần chính xác file cũ và chưa chuyển được an toàn, báo Founder consumer/ID/version và phương án hoặc ngoại lệ giữ có phạm vi. Không viết lại lịch sử hoặc xóa làm hỏng consumer; không dùng một reference chưa cập nhật làm lý do giữ cũ vô hạn. Cleanup kho cũ hiện hữu phải lập danh sách đối chiếu để Founder xác nhận. Không tự xóa R2/gallery generations; retention gallery theo contract riêng.
