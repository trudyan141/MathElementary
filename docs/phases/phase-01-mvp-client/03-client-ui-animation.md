# Antigravity Brief — Phase 1 Game UI, Dynamic Components & Animation

Scope hiện hành Founder12/10/2026: cả12bạn chọn được, dùng canonical model/action đã generate và derivative chọn bạn nhỏ; baseline3selectable/9locked dưới đây là scope nghiệm thu MVP lịch sử. Fit phụ kiện9bạn mở rộng vẫn có gate riêng. Owner: [character-asset-family.md](character-asset-family.md).

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](../../CHANGELOG.md); không append log vào đặc tả này.

> **Latest acceptance 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Implementation/QA pending trong nhật ký cũ ở file này đã được xác nhận đó thay thế; contracts/provenance vẫn có hiệu lực. Source/provider test evidence giữ riêng, không claim agent đã chạy cloud/browser. Next work [Phase2](../phase-02-admin-platform/README.md).

> **Branding Founder 01/10/2026:** Mọi title/tên game trên UI, gồm 00C Initial Loading, phải là **Vùng đất toán học**; mô tả **Cùng Nene khám phá vùng đất toán tiểu học**. Dùng `GAME_TITLE`/`GAME_DESCRIPTION` chung; HTML/PWA metadata phải khớp. Chữ cũ trong mockup chỉ là tham chiếu, không là runtime copy.


> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

> **Mục đích:** Tài liệu giao việc cho Antigravity triển khai giao diện và trải nghiệm game Phase 1 trong `apps/game`, dựa trên đặc tả sản phẩm, `docs/FULL_SCREEN_FLOW.md`, `docs/MASTER_PLAN.md`, art bible/skills hiện có và bộ mockup trong `docs/ui-mockups/`.
>
> **Trạng thái:** Đây là brief triển khai, không phải xác nhận rằng Phase 1 đã code xong. Trước khi sửa code, hãy đọc các tài liệu nguồn và kiểm kê code/assets hiện tại. Giữ nguyên những phần đang đúng; chỉ sửa các phần lệch brief hoặc không đáp ứng được yêu cầu.

> **Asset prompt source of truth:** Danh sách tạo hình và prompt copy-ready theo từng asset nằm tại [02-asset-generation.md](02-asset-generation.md). Mỗi screen spec bên dưới phải map tới asset ID/job trong catalog. Nếu animation/asset đổi, cập nhật cả mô tả màn ở brief, prompt catalog và prompt sidecar cạnh asset trước khi generate lại.

## 1. Việc cần làm

Triển khai trải nghiệm game trẻ em Phase 1 thành game 2D tương tác trong Phaser 4.2.1 Canvas tại `apps/game`. Bám theo bố cục, màu sắc và phong cách của các ảnh mockup hiện có nhưng tổ chức các thành phần tiền cảnh thành component/sprite riêng, có thể thay đổi dữ liệu câu hỏi và đáp án mà không phải tạo lại toàn bộ hình màn chơi.

Game cần có animation hoạt hình có chủ đích cho từng màn: vào màn, idle, tương tác gần con trỏ, hover/focus, nhấn/chạm, kéo-thả, trả lời đúng/sai, chuyển trạng thái và hoàn tất. Animation phải hỗ trợ thao tác chuột lẫn màn hình cảm ứng; không phụ thuộc hover mới sử dụng được.

### Chỉ thị làm lại Phase 1 UI — lịch sử trước bản 00A/00C đã duyệt

**Cập nhật 30/09/2026:** Founder đã duyệt 00A landing và 00C loading, yêu cầu tiếp tục toàn Phase 1. Giữ nguyên art/layout đã duyệt của hai màn này; chỉ nối hành vi điều hướng khi consumer mới sẵn sàng. Chỉ thị thay presentation dưới đây áp dụng cho bản cũ bị từ chối, không áp dụng lại lên 00A/00C đã duyệt.

- Coi phần triển khai **UI/UX và presentation của Phase 1 hiện tại là bản bị từ chối**. Không tiếp tục vá hoặc giữ nguyên layout, cách ghép màn hình, component UI, asset phẳng hay animation cũ chỉ vì chúng đã được làm xong.
- Gỡ bỏ presentation/UI Phase 1 cũ trong apps/game (scene UI, components, procedural placeholder art và ảnh runtime crop từ mockup). Giữ app bootstrap/config tối thiểu, services/API/audio, seed/data, workspace/build setup, mockup gốc và tài liệu không liên quan. Không xóa backend/auth/API hoặc ảnh tham chiếu mới trong docs/ui-mockups.
- Trước tiên, đọc toàn bộ brief này cùng các tài liệu/skills được liệt kê; kiểm tra mockup, art references, cấu trúc code và dữ liệu game. Thực hiện đúng thứ tự: **inventory/registry toàn phase → với từng màn, tạo/review gap assets → code màn đó → chạy cho Founder xem → sửa/accept → màn kế tiếp.** Không có cổng asset pack toàn phase trước code.
- Không xem quyết định, giả định, prompt hoặc cách làm trong lần triển khai UI trước là yêu cầu chuẩn. Chỉ tái sử dụng component, animation hoặc asset cũ khi đã kiểm tra trực tiếp và xác nhận nó phù hợp với brief mới; nếu không phù hợp thì thay thế.
- “Làm lại” áp dụng cho phạm vi **presentation/UI/UX của game client Phase 1**. Bảo toàn backend/auth/API, schema và seed dữ liệu đã chốt, lưu trữ tiến độ, logic nghiệp vụ đúng, cấu hình build, tài liệu không liên quan và mọi phần Phase 2. Không xóa cả app, reset repository, xóa dữ liệu người dùng, xóa lịch sử Git hay xóa file ngoài phạm vi này.
- Trước khi thay thế hoặc xóa file UI/asset cũ, liệt kê file nào sẽ bị thay, file nào sẽ được giữ/tái sử dụng và lý do. Giữ nguyên bản nguồn/mockup tham chiếu. Nếu có thay đổi ngoài phạm vi UI/UX cần thiết để kết nối component mới với dữ liệu, nêu rõ trong audit và giữ thay đổi đó nhỏ nhất có thể.
- Sau audit và gate design, lập family registry toàn phase; generate/review chỉ gap của màn hiện tại, code màn đó và chạy cho Founder manual xem rồi sửa/accept trước màn tiếp theo. Không yêu cầu duyệt asset pack toàn phase trước code. Nếu vướng mâu thuẫn với Master Plan/Full Screen Flow hay thiếu asset không thể tự tạo đúng, ghi rõ blocker nhưng vẫn hoàn thành prompt cho phần độc lập; không tự ý bỏ màn hình hoặc quay lại thiết kế cũ.

## 2. Ranh giới Phase 1 và nguồn chuẩn

- Theo `docs/MASTER_PLAN.md` và `docs/FULL_SCREEN_FLOW.md`: Phase 1 dùng 10 game tạo sẵn; API/auth thuộc `apps/web` với Next.js Route Handlers, Better Auth, Google OAuth và Neon Postgres. Giao diện Admin CMS, nạp DOCX/PDF, OCR và công cụ tạo/sửa/xóa game thuộc Phase 2.
- Bé và phụ huynh không chỉnh nội dung game. Bé có thể xem nhận xét, kết quả theo Mức 1/2/3 trong MVP và làm lại đúng các câu đã trả lời sai.
- Giữ nhãn 3 mức độ đã chốt: Mức 1 — Chiếc lá; Mức 2 — Cành cây; Mức 3 — Ngôi sao. Không dùng “Mastery 0–100” làm chỉ số MVP.
- Màn 19 trong Full Screen Flow là quy chuẩn phản hồi xúc giác dùng xuyên game, không phải một màn hình độc lập.
- Full Screen Flow có **23 mã màn client**: `00A`, `00B`, `00C`, `01`, `02`, `03`, `03A`–`03G`, `04`, `04B`, `05`, `06`, `07`, `08`, `18`, `20B`, `20C`, `20D`. Mã `02` có hai view riêng và đi tuần tự: `world-overview` chỉ hiển thị sáu vùng; bé chọn/đi vào Rừng Số Học active rồi mới thấy `region-level-path?regionId=number_forest`. Path tạo node theo từng level record, lặp path segments và cuộn theo nội dung; 10 level Phase 1 là count catalog hiện tại, không phải giới hạn layout. Boss chỉ hiện cờ theo `isBoss: true`. Năm vùng Lớp 1 còn lại ở overview bị khóa, không thể enter. Phase 3 giữ cấu trúc này nhưng thay `regionId`, art và data. Overview và path map không cùng xuất hiện/chồng lên nhau.
- `CS_character_reference_sheet.png` là sheet tham chiếu nhân vật, không phải màn hình. `summary_board.png` là ảnh tổng hợp, không phải màn hình. Hiện chưa thấy `summary_board.png` trong `docs/ui-mockups/`; hãy xác minh và báo rõ nếu thiếu. Không tính chúng vào 23 màn.

## 3. Kiểm kê ảnh trước khi triển khai

Ảnh trong `docs/ui-mockups/` là **tài liệu tham chiếu thị giác**. Kiểm tra sự tồn tại, kích thước, nội dung và chất lượng từng ảnh trước khi dùng; không giả định tên file đồng nghĩa với asset đã sẵn sàng.

| Mã | Tên file chuẩn trong `docs/ui-mockups/` |
|---|---|
| CS | `CS_character_reference_sheet.png` |
| 00A | `00A_home_landing.png` |
| 00B | `00B_google_auth.png` |
| 00C | `00C_loading.png` — initial loading; style/layout only |
| 01 | `01_character_select.png` |
| 02 | `02_world_map.png` (`world-overview`, six regions, no nodes) + `02_region_level_path.png` (Forest path landscape sample, extendable; bản portrait `02_region_level_path_portrait.png` đã bãi bỏ do game ép xoay ngang 100%) |
| 03 | `03_tap_and_count.png` |
| 03A | `03A_drag_and_drop.png` |
| 03B | `03B_number_line.png` |
| 03C | `03C_compare_balance.jpg` — ảnh gốc tham chiếu; giữ nguyên định dạng JPG |
| 03D | `03D_sorting_eggs.png` |
| 03E | `03E_missing_number.png` |
| 03F | `03F_puzzle_gate.png` |
| 03G | `03G_friendly_boss.png` |
| 04 | `04_victory_screen.png` |
| 04B | `04B_summary_retry.png` |
| 05 | `05_remediation_quest.png` |
| 06 | `06_closet.png` |
| 07 | `07_adventure_journal.png` |
| 08 | `08_family_settings.png` |
| 18 | `18_pause_controls.png` |
| 20B | `20B_offline_state.png` |
| 20C | `20C_audio_or_asset_fallback.png` |
| 20D | `20D_expired_session.png` |
| Tổng hợp | `summary_board.png` — xác minh/tạo nếu cần; đây không phải màn hình |

Nếu file tham chiếu bị thiếu hoặc không đọc được, không tạo ảnh giả cùng tên để che lấp tình trạng. Ghi rõ thiếu gì, tạo asset/mockup cần thiết theo đúng art bible, rồi cập nhật README hoặc manifest để người tiếp theo biết nguồn và trạng thái.

### Quy định bắt buộc về asset nhân vật và animation

- Ảnh trong `docs/ui-mockups/` chỉ là tham chiếu bố cục/màu/cảm xúc. `CS_character_reference_sheet.png` chỉ tham khảo design/style; đặc tả Nene/Phụ lục K và approved models khóa identity. **Không crop, bóc nền, trace hoặc cắt nhân vật từ ảnh UI/mockup hay character reference sheet để làm runtime character/pose.**
- Đọc từng dòng storyboard ở Mục 8 rồi lập **Asset-to-Animation Matrix cho đủ 23 màn** trước khi code: mỗi chuyển động phải trỏ tới asset cụ thể (background layer, sprite/pose/frame, prop, particle) và animation key. Không ghi chung chung “thêm animation”; ghi file nào sẽ sinh, state/frame nào cần, dùng ở màn nào. Mục 8A bên dưới là tối thiểu bắt buộc, không phải giới hạn.
- Tạo riêng asset raster của từng nhân vật cần hiển thị động, trên nền trong suốt. Mỗi pose/biểu cảm phải là một ảnh độc lập hoặc frame của spritesheet được tạo có chủ đích; không lấy crop từ screenshot để thế vào. Giữ nhất quán model, mặt, màu, trang phục, tỷ lệ đầu/thân, độ dày nét và baseline giữa mọi pose.
- Với mỗi nhân vật, trước hết tạo **model reference riêng đã được duyệt**, sau đó tạo pose cần cho các màn thực sự dùng nhân vật. Tối thiểu cho Nene: `idle`, `blink`, `greet/wave`, `look-left`, `look-right`, `think`, `encourage`, `celebrate/jump`. Avatar bé được chọn cần `idle`, `blink`, `think`, `celebrate/jump`; nếu một trạng thái không xuất hiện trong Phase 1 thì không cần sinh thừa.
- Với idle/blink/wave lặp, ưu tiên spritesheet hoặc atlas frame nhất quán (cùng kích thước frame, anchor, baseline và khoảng cách); với state đổi pose có thể dùng các PNG trong suốt riêng rồi blend/cross-fade. Không giả lập vẫy tay bằng cách lắc cả ảnh, không dùng scale/rotation để thay cho pose/biểu cảm nhân vật.
- Mỗi prompt sinh asset phải chỉ rõ nhân vật/model reference nào được khóa nhận dạng, state/pose, hướng nhìn, hành động, nền trong suốt, góc máy, kích thước/khung, vùng an toàn quanh silhouette, phong cách Chibi Storybook của art bible và negative constraints (không chữ, UI, watermark, nền cảnh, đổi trang phục hoặc đổi thiết kế). Sinh **mỗi nhân vật/pose hoặc sheet riêng**; không prompt tạo nguyên màn game rồi crop nhân vật.
- Bàn giao shared families vào `apps/game/public/assets/shared/` và asset riêng Phase 1 vào `apps/game/public/assets/phase1/` theo quy ước trong Prompt Catalog (characters/, backgrounds/, props/, fx/), kèm sidecar/atlas/metadata cạnh đó; cập nhật manifest ghi prompt, model reference, kích thước, frame count, animation key, scene sử dụng và trạng thái review. Kiểm tra alpha thật, biên cắt, silhouette, độ nhất quán giữa frame và preview trước khi tích hợp.
- Các sprite nhân vật crop cũ đã được gỡ khỏi runtime. Asset nhân vật mới phải được tạo độc lập theo Prompt Catalog; không có crop tạm nào được tính là animation hoàn tất hoặc nghiệm thu landing.
- Nếu công cụ tạo ảnh không khả dụng, không thay bằng crop, ảnh SVG/code vẽ giả, hay tuyên bố asset đã sinh. Ghi rõ công cụ/asset nào bị chặn, chuẩn bị prompt cụ thể trong manifest, và đánh dấu màn/animation phụ thuộc asset là chưa nghiệm thu.

#### Bộ skill/công cụ phải gắn với quy trình sinh asset và animate

- Chuẩn mỹ thuật và tạo asset: `.agents/skills/chibi-art-director/SKILL.md` + `.agents/skills/create-game-assets/SKILL.md`.
- Tách layer, nạp atlas/spritesheet và chạy frame: `.agents/skills/sprites-and-images/SKILL.md`, `.agents/skills/loading-assets/SKILL.md`, `.agents/skills/animations/SKILL.md`.
- Tương tác pointer/touch, tween và particle: `.agents/skills/input-keyboard-mouse-touch/SKILL.md`, `.agents/skills/tweens/SKILL.md`, `.agents/skills/particles/SKILL.md`, `.agents/skills/phaser-game-juice/SKILL.md`.
- Dùng công cụ tạo ảnh raster sẵn có trong môi trường Antigravity để tạo từng asset theo prompt; `create-game-assets` hướng dẫn pipeline nhưng **không thay thế công cụ sinh ảnh**. Nếu Antigravity không có image-generation tool hoặc không thể xuất nền trong suốt/spritesheet nhất quán, không lấy ảnh crop để lấp chỗ trống; đánh dấu đúng asset bị chặn và yêu cầu cấp công cụ phù hợp trước khi nghiệm thu màn đó. Không cài skill cộng đồng/dependency runtime mới nếu chưa audit license, scripts và tương thích.

## 4. Skills Antigravity phải nạp và cách dùng

Antigravity nạp workspace skills từ `.agents/skills/<skill-name>/SKILL.md`. Khi bắt đầu task, kiểm tra Antigravity đã nhận diện các skill dưới đây; chỉ đọc skill liên quan sâu ở đúng giai đoạn, không tải tất cả nội dung vào một lượt nếu chưa cần.

### Skills mỹ thuật/UI hiện có trong repo — ưu tiên dùng trước

- `.agents/skills/chibi-art-director/SKILL.md` — chuẩn tạo hình Chibi, màu, nét viền và tránh cảm giác generic AI.
- `.agents/skills/create-game-assets/SKILL.md` — quy trình thiết kế, prompt, tách sprite và kiểm tra asset game 2D.
- `.agents/skills/game-ui-ux/SKILL.md` — UI trẻ em, diegetic layout và tương tác.
- `.agents/skills/phaser-game-juice/SKILL.md` — game feel, hitbox, phản hồi đúng/sai, audio hint và squash/stretch.

Đây là các skill chuyên biệt đã viết cho Math for Kids; **không thay chúng bằng skill art/UI chung trên mạng**. Khi tạo hoặc sửa nhân vật/asset, bắt buộc áp dụng `chibi-art-director` và `create-game-assets`; khi dàn UI, áp dụng `game-ui-ux`; khi lập trình tương tác, áp dụng `phaser-game-juice`.

### Skills kỹ thuật bổ sung được chọn từ Phaser chính thức

Nguồn upstream: [phaserjs/phaser — thư mục skills](https://github.com/phaserjs/phaser/tree/02d8931b626d9764c133cbb3fbf99966c03c757c/skills). Bộ skill đã được tải vào workspace tại revision `02d8931b626d9764c133cbb3fbf99966c03c757c` để Antigravity tự phát hiện từ `.agents/skills/`. Giữ nguyên attribution/license upstream nếu có. Không cài MCP, bridge, plugin hay dependency runtime Phaser Agent; chỉ dùng `SKILL.md` làm tài liệu hướng dẫn API.

- `animations` — sprite animation, atlas/spritesheet, animation state/event và chaining.
- `sprites-and-images` — cấu trúc texture, sprite/frame và hiển thị asset.
- `input-keyboard-mouse-touch` — pointer, hover, pointer-near, touch và drag.
- `tweens` — chuyển động UI/game object, easing, sequence và cleanup.
- `particles` — sparkle, bụi nhảy và confetti có kiểm soát.
- `loading-assets` — preload, texture key, atlas/spritesheet và asset fallback.
- `scale-and-responsive` — canvas scale, viewport, safe area và responsive layout.
- `scenes` — lifecycle, chuyển cảnh, pause/resume và dọn tài nguyên.

Các folder đã được cài với tên chuẩn `animations`, `sprites-and-images`, `input-keyboard-mouse-touch`, `tweens`, `particles`, `loading-assets`, `scale-and-responsive`, `scenes` để các liên kết tương đối giữa các skill tiếp tục hoạt động. Nếu một skill bị thiếu trong checkout của Antigravity, khôi phục đúng folder đó từ revision đã pin ở trên; không đổi tên, không clone toàn bộ Phaser repo vào app. Xác nhận Antigravity đã nhận diện skill trước khi triển khai. Nếu checkout không thể truy cập `.agents/skills/`, báo rõ và tiếp tục bằng các skill dự án đang có cùng tài liệu Phaser 4.2.1.

### Skill bổ sung đã tìm được: Sprite Pipeline (OpenAI Game Studio)

- Nguồn: [openai/plugins — game-studio/skills/sprite-pipeline](https://github.com/openai/plugins/tree/main/plugins/game-studio/skills/sprite-pipeline). Skill này chuyên tạo/chuẩn hóa sprite animation 2D: dùng một seed frame đã duyệt, sinh cả strip trong một lượt để giảm lệch giữa frame, căn kích thước/anchor chung và xem preview trước khi tích hợp.
- Dùng cùng `create-game-assets` cho quy trình, cùng `animations`/`sprites-and-images` cho Phaser runtime. Seed frame phải là **asset nhân vật độc lập được sinh và duyệt**, không phải crop UI hoặc crop character sheet. Không chạy scripts/dependencies từ xa cho đến khi đã đưa skill vào workspace, đọc workflow và audit scripts/license.
- Nếu skill/tool sinh ảnh hoặc scripts cần thiết không sẵn có ở môi trường Antigravity, ghi blocker trong manifest; không lấy crop/tween ảnh tĩnh để coi như xong.

### Trình tự kích hoạt trong task này

1. **Audit art direction:** đọc `chibi-art-director`, `create-game-assets`, `game-ui-ux`; so với golden references và các mockup hiện có. Dùng chúng để đánh giá style/chất lượng, không chỉ để tạo thêm hình.
2. **Asset production:** trước khi tạo sprite mới, đọc phần workflow trong `create-game-assets`; tạo character/prop/action states theo danh sách asset thiếu trong brief; giữ nền, nhân vật, foreground và text tách biệt.
3. **Phaser implementation:** đọc `phaser-game-juice` cộng với các skill Phaser chính thức đúng phần đang làm (sprite/animation, input, tween, particles, loading, scaling, scenes). So mọi ví dụ/API với dependency khóa tại Phaser `4.2.1`; nếu upstream skill mô tả API mới hơn hoặc không tương thích, theo API thực có ở 4.2.1 và ghi rõ khác biệt.
4. **Visual check:** dùng mockup/reference cùng kích thước viewport; kiểm tra trực tiếp bố cục và trạng thái animation. Không tuyên bố skill đã được áp dụng hoặc màn đã hoàn tất nếu chưa kiểm tra kết quả.

### Chọn skill Chibi bên ngoài

Không dùng skill biến ảnh tham chiếu thành sprite bằng cách tách/crop, vì quy trình đó trái yêu cầu của Founder. Skill Sprite Pipeline của OpenAI Game Studio được chọn riêng để tạo strip nhất quán từ **seed asset mới đã được duyệt**; không dùng để trích nhân vật từ mockup. Quy trình tạo hình vẫn theo `chibi-art-director` + `create-game-assets` và Prompt Catalog.

## 5. Quy tắc hình ảnh và tách component

Theo [shared workflow](../shared-asset-screen-workflow.md), mockup khác avatar frame/nút/nhân vật/nền không tạo bản runtime khác. Tra manifest và reuse canonical family/ID/file, kể cả Phase 3. Background có thể generate lại, share cùng context/camera; variant chỉ khi có lý do animation/responsive. Layout và asset quality được review theo spec, không bắt giống pixel mockup.

1. Dùng mockup để tham khảo bố cục, màu, tỷ lệ, cách vẽ Chibi và cảm xúc. Không dùng pixel/crop nào từ mockup làm production/runtime asset; hãy sinh lại background, nhân vật, props và UI dưới dạng asset độc lập theo Prompt Catalog.
2. Không dùng ảnh chụp toàn màn làm một sprite phẳng cho gameplay. Tất cả foreground cần đổi trạng thái hoặc tương tác phải tách riêng: nhân vật, Nene, bảng, nút, token/câu trả lời, giỏ/tổ/cân/cổng, huy hiệu, bộ đếm, feedback và hiệu ứng.
3. Chữ phải được render động bằng text object/font đã có trong dự án; không để chữ, đáp án, số lượng câu hỏi hay trạng thái điểm bị dính vào ảnh. Không dùng HTML/SVG icon hoặc font icon. Tạo hình bằng asset raster riêng hoặc hình vẽ Phaser phù hợp với art bible.
4. Tạo component dùng lại cho mẫu giao diện chung và component riêng cho cơ chế game. Tránh cả hai cực: copy-paste nguyên màn ở mỗi scene hoặc tạo một component khổng lồ chứa mọi trường hợp.
5. Nội dung game lấy từ dữ liệu/blueprint có kiểu rõ ràng (prompt, mechanic, choices/tokens, answer, độ khó/mức, hint, feedback, asset keys). Scene chỉ trình bày và xử lý mechanic. Không hardcode nội dung của một câu hỏi vào texture hoặc layout.
6. Thay đổi số, chữ, thứ tự lựa chọn, câu trả lời và avatar phải cập nhật từ dữ liệu; dùng layout co giãn/safe area để nội dung không tràn khung. Tách hình token khỏi nhãn số/chữ gắn trên token.
7. Tiếp tục dùng đúng `chosenAvatarId` đã chọn cho nhân vật bé ở các màn cần có nhân vật. Không hardcode Bé Bo. Nene giữ đúng thiết kế chuẩn. Kiểm tra cấu trúc atlas/spritesheet thực tế trước khi viết loader; không sao chép mù pseudo-code từ tài liệu nguồn nếu API Phaser hoặc định dạng asset không khớp.
8. Nếu animation cần pose/biểu cảm/frame chưa có, liệt kê và **tạo asset nhân vật riêng** theo quy định tại Mục 3. Không crop nhân vật từ bất kỳ mockup/screenshot/reference sheet nào. Không giả lập pose mới bằng cách bóp méo một ảnh tĩnh.
9. Trước khi sinh asset mới, kiểm tra mockup và art-bible/reference để khóa bố cục và nhận dạng; chỉ dùng chúng làm input tham chiếu, không tái sử dụng hình nhân vật như runtime sprite. Thư mục asset Phase 1 cũ dưới `apps/game/public/assets/` đã được Founder cho phép dọn vì không còn dùng trong bản UI mới. Cập nhật manifest: tên/key, định dạng/kích thước, prompt, nguồn tham chiếu, trạng thái (prototype/cần sinh/đã review), scene sử dụng.

## 6. Component nền tảng cần có

Đối chiếu với kiến trúc hiện có trước khi tạo component trùng chức năng. Ít nhất cần có trách nhiệm tương ứng với các nhóm sau (tên code có thể theo convention dự án):

- **Scene/layout:** quản lý scale, safe area, resize, lớp render/depth và chuyển màn.
- **World/background:** background tĩnh/parallax và props môi trường; không trộn dữ liệu câu hỏi vào background.
- **Actors:** avatar bé theo `chosenAvatarId`, Nene, NPC/boss; controller cho animation state như `idle`, `greet`, `think`, `encourage`, `jump`, `celebrate`.
- **Diegetic UI:** bảng gỗ/giấy da, label động, nút, lựa chọn, thanh tiến độ, bộ đếm, modal và tooltip/hint.
- **Gameplay primitives:** draggable token, drop zone, tap target, selectable tile, number line node, balance scale, nest/slot, shape socket, answer queue.
- **Feedback:** đúng, sai nhẹ nhàng, gợi ý sau thời gian chờ, phần thưởng, âm thanh/phụ đề fallback.
- **State/data:** session, câu hiện tại, câu sai, kết quả Mức 1/2/3, avatar đã chọn, cài đặt; tương thích với seed/blueprint hiện tại.
- **Input/accessibility:** pointer, touch, keyboard/focus nếu cấu trúc hiện tại hỗ trợ; vùng bấm đủ rộng và có trạng thái focus hiển thị.

Ưu tiên component thuần hiển thị/nhận props và scene điều phối dữ liệu; tránh để một component giữ dữ liệu toàn cục hoặc tự gọi API không rõ quyền hạn. Dùng các hệ thống store/schema sẵn có nếu đã được chốt.

## 7. Quy chuẩn tương tác và chuyển động

- Hỗ trợ **idle**, **pointer-near**, **hover**, **pressed**, **dragging**, **correct**, **try-again**, **disabled/loading** khi trạng thái đó áp dụng. Touch tương đương hover bằng phản hồi khi chạm/focus; gameplay không được yêu cầu rê chuột.
- Proximity chỉ dành cho nhân vật/đạo cụ tương tác được chọn: Nene có thể nhìn/quay nhẹ về phía con trỏ hoặc vẫy gọi khi con trỏ lại gần; phản hồi nhỏ, có giới hạn, không để mọi bông hoa/đồ trang trí đuổi theo chuột hoặc gây rối mắt.
- Hover/focus: phản hồi thân thiện, tinh tế bằng ánh nắng/đốm sáng/lá nhỏ; scale tối đa 1.03–1.05 chỉ khi art component tách khỏi background và toàn bộ mặt nút + chữ giữ cùng anchor. Không dùng neon/viền sáng dày; không scale/rung một lớp còn dính vào screenshot hoặc để lộ bản nút tĩnh bên dưới. Press: squash & stretch ngắn đồng bộ mặt nút/label. Trạng thái đúng: phản hồi bằng chuyển động, màu/ánh sáng, âm thanh và biểu cảm nhân vật. Sai: wobble nhỏ, màu ấm trung tính, lời mời thử lại; không dùng X đỏ lớn, buzzer hay hình phạt.
- Drag: vật được kéo nổi lên có bóng, vùng thả hợp lệ phản hồi trước khi nhả, snap mượt khi đúng; nếu sai thì trở về vị trí hoặc gợi ý cụ thể. Chỉ snap vào mục tiêu theo luật câu hỏi hiện tại.
- Giảm chuyển động/nhấp nháy từ Màn 18 phải ảnh hưởng đến animation, particle và parallax toàn game. Tôn trọng tùy chọn và thiết bị yếu.
- Chuyển cảnh mềm, không khóa input quá lâu. Hạn chế particle/loop để không che câu hỏi, đáp án hoặc nội dung cần nhìn.
- Hitbox gameplay ít nhất theo chuẩn trong skills/dự án (mốc đặc tả hiện hành: `64×88` logical px; nút chính cần rộng hơn khi bố cục cho phép). Không nhầm kích thước pixel vật lý với tọa độ logical của canvas.
- Founder update 01/10/2026: autoHints mặc định OFF toàn game. Chỉ khi bật trong Cài đặt/Pause mới lên timer khoảng 3s và hand/flash/idle hint voice. Tắt live phải cleanup cue/timer/flash; mute không tự bật hint. Lời đọc đề và feedback đúng/sai độc lập. Requirements panel mặc định ON giúp đọc khi tắt tiếng.
- Mọi tween/timer/listener phải được dọn khi đổi scene hoặc hủy component để tránh animation nhân đôi và rò rỉ.

## 8. Animation storyboard bắt buộc theo từng màn

Đây là yêu cầu thiết kế hành vi. Chọn thời lượng/easing phù hợp với Phaser và kiểm tra bằng mắt; các mốc chỉ là định hướng, không cần làm hiệu ứng dài hoặc phô trương. Mỗi scene cần có trạng thái vào màn, idle, phản hồi hành động và thoát màn theo đúng chức năng.

| Màn | Animation và phản hồi cần triển khai |
|---|---|
| **00C — Initial Loading** | Bootstrap pack nhỏ hiển thị Nene idle/blink, background và track/fill riêng trước bulk loading. Fill/progress thật, ready → 00A; cached start không delay giả. Chưa có profile/avatar ready chỉ Nene; sau đó đúng chosenAvatarId. Required failure có retry/20C; offline đủ cache theo 20B; reduced-motion tĩnh, không phụ thuộc autoplay. Không bake bé mẫu/0% vào nền. |
| **00A — Home Landing** | Fade/ánh nắng dịu; mây parallax chậm trên nền nhiều layer; hoa/lá sway rất nhẹ và lá rơi thưa. Nene là sprite riêng hít thở/chớp mắt, thỉnh thoảng vẫy tay; pointer-near thì mắt/đầu nhìn theo rồi Nene chào một nhịp. Nút chính idle bob rất nhẹ; hover phản hồi tinh tế, press lún/nảy rồi chuyển cảnh. Nền phải sạch dưới Nene/bảng/nút. Không dùng viền neon/viền sáng dày hoặc di chuyển riêng một lớp còn dính với background. Touch có phản hồi tương đương. Asset/prompt bắt buộc: `02-asset-generation.md`, mục 5–6.
| **00B — Google Auth** | Modal giấy da xuất hiện bằng scale/fade ngắn, dừng ổn định; chìa khóa Nene phát glint thưa. Google CTA có hover/focus/pressed/disabled/loading; lúc đăng nhập chờ, hiện tiến trình thân thiện, khóa xoay khi thành công và chuyển cảnh. Lỗi/mất mạng hiển thị câu giải thích ngắn và hành động thử lại; giữ nguyên flow OAuth an toàn qua API, không đưa secret lên client.
| **01 — Character Select** | Thẻ nhân vật vào theo nhóm nhỏ, không stagger dài; avatar idle thở/chớp mắt. Khi hover/focus, thẻ nổi nhẹ; click/tap chọn thì nảy một nhịp và avatar vẫy/chào hoặc đổi biểu cảm. Chỉ một thẻ được chọn, trạng thái chọn luôn thấy được. Nickname/tag cập nhật tức thì; xác nhận có loading và phản hồi hoàn thành. Cần đủ animation/avatar cho 3 lựa chọn MVP; 9 ID còn lại khóa, không dùng pose placeholder làm nhân vật chọn được.
| **02 — World Overview (6 vùng)** | Chỉ hiển thị sáu landmark vùng, không có node level hay đường tiến độ. Mây/lớp cảnh chuyển động rất nhẹ; avatar bé và Nene idle (thở/chớp mắt), khi pointer đến gần thì nhìn theo và Nene vẫy một nhịp. Chỉ landmark Rừng Số Học đang mở có phản hồi hover/focus/touch cục bộ, nhẹ và không làm xô bố cục; năm vùng khóa hoàn toàn bất động, không glow/pulse/hover/click giả như có thể chơi. Chọn Rừng → avatar/Nene đi qua cổng hoặc có chuyển cảnh ngắn → mở view path riêng; tuyệt đối không mở blueprint level từ overview.
| **02 — Region Level Path (path của một vùng)** | Đây mới là view có trail và node level cuộn theo data; không khóa số node hay endpoint. Node hiện tại/đang mở có nhịp nhấn rất nhẹ, không dùng viền sáng dày. Hover/focus/touch node khả dụng làm node nhô/lún nhẹ tại chỗ, không dịch chuyển các node khác. Avatar bé + Nene idle gần node hiện tại; khi pointer đến gần có thể nhìn/vẫy. Chọn node đã mở làm token bước/nhảy một đoạn ngắn tới đúng node rồi mở blueprint đã map; node khóa bất hoạt. Cờ boss nhỏ chỉ xuất hiện từ `isBoss: true` trên node chuẩn. Scroll/pan không kích nhầm node, camera theo node được chọn mượt và giữ vị trí khi quay lại. Mailbox/balo/avatar (nếu hiện trên view) có hover/pressed feedback riêng, độc lập với trail.
| **03 — Tap & Count** | Token idle đung đưa thưa; chạm táo thì táo squash nhẹ, số đếm xuất hiện/pop lên rồi settle; đọc đúng số một lần. Token đã đếm có viền/glow khác để tránh đếm lặp. Đúng nhịp, avatar/Nene gật đầu/vỗ tay; hoàn tất đủ mục tiêu thì có kết thúc ngắn và đi Màn 04. Không dùng bàn tay chỉ liên tục nếu người chơi đã bắt đầu.
| **03A — Drag & Drop** | Token nâng lên khi kéo, có bóng; giỏ/dropzone sáng khi đúng loại token ở gần. Snap đúng, giỏ đàn hồi và số lượng/phép tính cập nhật bằng text động; Nene/nhân vật phản ứng vui. Drop sai trả token về vị trí với wobble rất nhẹ và gợi ý; cho phép thử lại, không mất điểm tùy tiện.
| **03B — Number Line** | Điểm đến hợp lệ sáng nhẹ; avatar nhảy theo cung parabol tới node, đáp xuống làm phiến đá nén rồi nảy. Sai thì avatar dừng/quay lại node an toàn với biểu cảm suy nghĩ và gợi ý; đúng thì bụi/sao nhỏ và Nene theo sau. Không tự di chuyển qua node không được chọn bởi câu hỏi.
| **03C — Compare Balance** | Cán cân phản ứng theo số lượng/trọng số dữ liệu, chuyển góc bằng tween có easing và settle. Khi kéo dấu `>`, `<`, `=` tới vùng nhận, vùng đó sáng; đúng thì cân thể hiện quan hệ đúng, cân nhẹ về trạng thái được yêu cầu, avatar/Nene vỗ tay; sai thì dấu quay về khay và cân trở lại trạng thái từ dữ liệu. Không đóng đinh ví dụ 5 và 3 vào scene.
| **03D — Sorting Eggs** | Trứng có idle bob rất nhẹ, nhấc lên khi kéo; tổ mục tiêu sáng theo điều kiện. Đặt đúng thì trứng settle vào tổ, viền sáng một nhịp và tiếng chim ngắn; sai thì trứng hồi vị trí với wobble nhỏ. Dãy số liên tiếp từng đơn vị, hướng tăng/giảm và nhãn trên trứng lấy từ dữ liệu. Founder05/10/2026: hoàn thành mỗi lượt đổi đúng avatar sang celebrate/Nene wave và nhảy hai nhịp; gate đợi animation và hold rồi mới chuyển lượt. Reduced motion giữ pose vui; resize không hủy gate.
| **03E — Missing Number** | Ô trống phát sáng nhẹ khi lựa chọn phù hợp được đưa gần; tile nhấc lên, snap vào chỗ trống. Đúng thì các khối nối liền bằng một ripple/ánh sáng chạy qua và avatar bước tiếp; sai thì tile trở về, hint nêu vị trí/quan hệ cần xem lại. Giá trị, quy luật, số lựa chọn đều theo câu hỏi.
| **03F — Puzzle Gate** | Silhouette/ổ khóa sáng khi shape hợp lệ; shape xoay/scale nhẹ để căn khớp rồi snap; khi hoàn thành, cổng mở theo hai cánh hoặc chuyển động phù hợp với asset, bụi sáng nhỏ và đường mới xuất hiện. Sai thì hình rời ổ, trả về khay. Không để đáp án được mã hóa cứng trong ảnh nền.
| **03G — Friendly Boss** | Boss có idle thở/chớp mắt và biểu cảm lo lắng thân thiện, không hung dữ. Mỗi câu hoàn thành làm một phần chướng ngại thay đổi rõ ràng (cây dịch, đường thông); Nene chỉ dẫn bằng cử chỉ. Kết thúc boss cười/trao huy hiệu, avatar celebrate; tránh rung màn hình mạnh hoặc motif chiến đấu/bạo lực. Với chuỗi BossRun 10 mini-game, mở đầu phải cho thấy boss đúng theo asset cấu hình và số thử thách bằng prop theo chủ đề (Rừng Số: 10 khúc gỗ); trong từng mini-game giữ boss và các prop chưa hoàn thành ở góc trống phía trên bên phải, giữ Nene ở góc dưới quen thuộc và bảo đảm hai hình không che nhau. Không dùng thanh tiến độ kiểu dashboard. Huy hiệu rừng lần đầu bay từ rương vào avatar đã chọn rồi tan trong hiệu ứng lấp lánh.
| **04 — Victory** | **Bắt buộc có sequence rõ ràng:** nền dịu sáng; banner trượt/rơi nhẹ và settle; từng sao xuất hiện tuần tự bằng scale `0 → lớn hơn 1 một chút → 1`, mỗi sao có một sparkle/glint ngắn và nhịp rung rinh nhỏ sau khi ổn định (không rung liên tục); rương mở, phần thưởng bật lên rồi rơi vào vị trí/quầy đếm; confetti ít, rơi chậm. Avatar bé và Nene có animation nhảy/giơ tay/cười phù hợp spritesheet, kết thúc bằng idle vui vẻ. Nút hiện sau phần thưởng và hoạt động độc lập (tiếp tục/chơi lại). Số sao/quả sồi phải lấy từ kết quả, không luôn hiện 3 sao hoặc +30 nếu dữ liệu không nói vậy.
| **04B — Summary & Retry** | Kết quả/ba hàng Mức 1/2/3 xuất hiện lần lượt, thanh/điểm điền theo dữ liệu; không biến nó thành gauge mastery. Nene nghiêng đầu hoặc chỉ vào kỹ năng cần luyện, biểu cảm động viên. Câu đúng và sai phân biệt nhẹ, không làm nhục. Nút “Làm lại câu sai” chỉ mở queue các câu sai; ẩn/disable nếu không có câu sai. Màn chuyển về bản đồ giữ kết quả.
| **05 — Remediation Quest** | Hòm thư rung nhẹ, sáng lên một nhịp; cuộn thư mở ra, nội dung nhiệm vụ render động. Nene/avatar đưa giỏ/ra hiệu bắt đầu; nút nhận nhiệm vụ có pressed feedback. Khi bắt đầu, chuyển vào đúng các câu sai/blueprint luyện tập đã được chọn; không tự sinh câu hỏi bằng AI trong Phase 1.
| **06 — Closet** | Avatar đứng vững trên bục; bục có thể xoay/chuyển pose vừa phải. Hover item làm vật phẩm nâng/ánh nhẹ và hiện thông tin giá; chọn thử đồ thì avatar chuyển pose/biểu cảm, trang phục gắn đúng layer và có nút hoàn tác/xác nhận theo flow hiện hữu. Mua trừ đúng currency theo dữ liệu; món chưa đủ tiền không giả làm nút hoạt động.
| **07 — Adventure Journal** | Sổ mở trang bằng lật trang ngắn; dữ liệu hồ sơ, thời gian, Mức 1/2/3 và câu cần luyện hiện lần lượt theo nội dung. Nene có biểu cảm/chỉ tay theo phần đang xem. Biểu đồ/tiến độ vẽ từ dữ liệu thật, không hardcode ví dụ 42 phút. “Làm lại câu sai” đi đúng queue; không có thao tác sửa câu hỏi.
| **08 — Family Settings** | Panel hiện ổn định, không tự lắc; toggle trượt có trạng thái bật/tắt rõ và click/touch animation ngắn. Thay đổi cài đặt phản hồi ngay và được lưu theo data/API đã chốt. Các điều khiển gia đình không được mở editor nội dung game.
| **18 — Pause & Controls** | Game pause thật: dừng gameplay timer/physics/animation theo policy nhưng modal vẫn có animation UI. Bảng hiện bằng dim/fade và scale ngắn; slider knob theo pointer/touch; bật giảm chuyển động thì hiệu lực ngay. Tiếp tục đóng modal rồi resume; về map có xác nhận nếu cần theo flow hiện tại. Không để gameplay chạy phía sau menu.
| **20B — Offline** | Biểu tượng thư/chim có idle rất nhẹ; trạng thái offline xuất hiện không che màn chơi, biểu đạt đang lưu cục bộ và cho chơi tiếp. Khi mạng về, một tín hiệu nhỏ báo đồng bộ; không lặp thông báo và không làm mất/nhân đôi attempt.
| **20C — Audio/Asset Fallback** | Nene ra hiệu thay lời đọc; icon âm thanh lỗi có trạng thái tĩnh dễ hiểu, không nhấp nháy cảnh báo. Chuyển sang phụ đề/hint hình ảnh; khi asset tải lại, chỉ khôi phục âm thanh theo cài đặt và không phát lại voice không đúng lúc. Dùng `docs/ui-mockups/20C_audio_or_asset_fallback.png` làm tham chiếu layout/style; icon và pose Nene vẫn là asset rời.
| **20D — Expired Session** | Modal/notice nhẹ, game state vẫn được bảo toàn; chìa khóa bụi được lau/sáng lên ngắn khi cha mẹ đăng nhập lại. OAuth đang chạy có loading, thành công đóng modal và sync tiếp; hủy/lỗi không xóa dữ liệu local hoặc attempt.

**06 — Hợp đồng gắn phụ kiện và bật/tắt, Founder feedback 01/10/2026:**

- Thẻ phụ kiện dùng canonical `closet_item_tray` (normal/selected) riêng, không kéo giãn khung chọn avatar và không có sao trang trí trên đầu. Khóa chỉ là sprite runtime của món chưa sở hữu. Món đã sở hữu có công tắc ON/OFF và trạng thái Đang mặc/Đã có; nút chính là Mặc vào/Tháo ra. Chạm thẻ để thử; Hoàn tác bỏ bản thử, trả đúng trang phục đã lưu. Thử không mua hay lưu vào hồ sơ.
- Mỗi `chosenAvatarId + closet_turn` sở hữu `closetFit.angles` trong shared registry: socket đầu/lưng riêng cho front/right/back/left, tọa độ theo content frame, chân làm gốc. Item sở hữu `attachment.angles`: pivot trên vật phẩm, tỉ lệ theo socket, frame đúng hướng, lớp trước/sau. Balo nhìn từ sau phải hiện mặt trang trí, nhìn nghiêng phải để dây đeo hướng về vai. Scale avatar và item cùng hệ tọa độ; không dùng x/y hoặc chiều cao chung cho cả ba nhân vật.
- `closetFit.items[itemId][angle]` cho phép hiệu chỉnh riêng socket/pivot/scale/layer hoặc dùng `assetId`/frame biến thể của đúng cặp nhân vật–phụ kiện; biến thể phải có metadata/provenance và được cold-load. Không lấy body/đồ của Bo làm fallback. Thiếu một pose/fit thì chặn màn thử an toàn, không gắn lệch hoặc bỏ đồ im lặng.
- `closetFit.headgearTexture` là pose cùng identity với phần đỉnh đầu trống khi base đã có đồ gắn sẵn. Miu có `chibi_miu_cat_closet_headgear` sinh từ model production, giữ khuôn mặt/tóc dài/váy/cổ áo/giày, bỏ bờm gốc chỉ khi đang thử/mặc món head; tháo/hoàn tác trở lại model gốc. Biến thể có bốn frame/socket riêng và được preload trước dùng, tránh hai lớp tai hoặc tai thò qua nón. Đây là đồ nền theo trạng thái trang phục của đúng Miu, không đổi `chosenAvatarId` hay mở thêm avatar.
- ON/OFF lưu bằng intent rõ `equip` / `unequip`, không dùng server-side toggle; retry sau mất phản hồi không đảo trạng thái. Tháo không mất ownership/currency, không ảnh hưởng slot còn lại. Tối đa một món/slot. Giữ childId trong intent offline và phép kiểm sở hữu ở transaction server.
- **Điều kiện bảo đảm khi mở thêm đến 12 nhân vật:** tạo đúng bốn pose từ model đã duyệt, căn socket, kiểm mọi cặp item/góc bằng PNG thật và Founder manual review. Với bốn item hiện tại, đủ 12 nhân vật là 192 tổ hợp đơn (12 × 4 × 4), cộng kiểm kết hợp head+back và bật/tắt/resize. Tai/tóc/mũ trùm/áo choàng cản hình phải có layer che khuất hoặc art biến thể độc lập khớp đúng model; công thức socket đơn thuần không bảo đảm art khác silhouette. Không mở avatar mới chỉ vì đã khai báo ID. Chín avatar tương lai vẫn deferred; hiện chỉ có fit draft của Bo/Miu/Dino và chưa được Founder nghiệm thu.
- Frame texture đo theo toàn silhouette độc lập, không chia đều strip theo số cột khi AI đặt hình vượt ô; texture clip và che khuất tự nhiên bởi actor là hai vấn đề khác nhau. `python3 scripts/check-closet-assets.py` kiểm complete silhouette/no neighbor bleed; `node scripts/check-closet-loop.cjs` kiểm state/queue/fit. Ảnh ghép tĩnh chẩn đoán không thay thế manual game QA và không được dùng làm runtime sprite.

**Màn 02 — hai map view tuần tự xuyên Phase 1/3 (animation tách theo đúng view):**
- `world-overview`: sáu landmark vùng, không level node/path. Chỉ cảnh nền có ambient motion rất nhẹ; avatar/Nene idle và phản hồi nhìn/vẫy khi pointer đến gần. Rừng Số Học là landmark duy nhất có phản hồi chọn/enter ở Phase 1. Năm vùng khóa không chuyển động để thu hút chú ý và không nhận hover/click. Chọn vùng chỉ chạy hiệu ứng enter rồi mở path; không chọn level/blueprint tại đây.
- `region-level-path?regionId=...`: trail/node được dựng theo từng level record, lặp path segment và cuộn theo nội dung không giới hạn 10/12 node hoặc endpoint. Node khả dụng phản hồi tại chỗ; node khóa inert. Chọn node khả dụng chạy bước/nhảy ngắn của token đến node rồi mở đúng blueprint. Boss chỉ có cờ nhỏ theo `isBoss: true` trên node chuẩn. Scroll/pan mobile không kích nhầm node; camera follow êm, giữ vị trí khi quay lại. Mailbox/balo/avatar (nếu có) phản hồi độc lập với map.
- Không overlay hai view, không làm các phần tử rung khiến chúng lệch khỏi nền/anchor, không dùng viền sáng dày; hỗ trợ reduced motion và touch tương đương.

### 8A. Danh mục asset phải tạo để thực hiện storyboard

Danh sách dưới đây buộc mỗi chuyển động có hình/layer tương ứng. Có thể dùng chung asset giữa nhiều màn nếu cùng actor/prop; phải khai báo các key và điểm neo dùng chung trong manifest. Không dùng một ảnh toàn màn làm spritesheet, không cắt các đối tượng này ra từ mockup.

| Màn | Asset/layer raster riêng cần có trước khi nghiệm thu animation |
|---|---|
| **00C** | Minimal boot pack: same-context background family hoặc justified variant, shared wooden banner/progress-track và fill riêng; Nene idle/blink; leaf/star/acorn FX reused. Actor bé chỉ load đúng chosenAvatarId khi ready; không full screenshot/percent/title trong raster. Prompt `LOADING-*` ở catalog; Phase 3 reuse. |
| **00A** | Nền 16:9 tách layer khớp nhau; Nene model/animation riêng; bảng/nút và chữ tách khỏi background; hoa/lá rời. Prompt copy-ready nằm trong `02-asset-generation.md`, mục 5–7. |
| **00B** | Nền/modal giấy da, chìa khóa Nene riêng có frame glint/turn, Google mark, nút/loading/error state; không gắn các trạng thái vào ảnh modal. |
| **01** | 3 avatar MVP riêng (model chuẩn + `idle/blink/select-greet` tối thiểu); card frame `default/selected/disabled`; icon/tên render ngoài ảnh. |
| **02** | Layer nền trời/đảo/đường đi nếu parallax; sáu landmark Lớp 1 tách riêng; node mở/khóa riêng; token avatar bé và Nene với `idle/look/greet/walk-or-hop`; mailbox/balo/icon tách riêng cho hover/click. Rừng Số Học active; năm landmark còn lại ở Phase 1 dùng grayscale/locked, không vào gameplay. Phase 3 bật các node đó lên cùng asset identity. |
| **03** | Táo/token đếm riêng (ít nhất normal/counted/squash nếu không tween theo shape); counter/star marker; avatar/Nene `idle/encourage/clap`; sparkle nhỏ. |
| **03A** | Token kéo riêng, bóng mềm, giỏ/drop-zone `idle/valid/receive`, dấu số tách riêng; avatar/Nene `encourage/correct/try-again`. |
| **03B** | Từng loại phiến đá/node riêng (`idle/land/compress`), nhân vật bé có jump/land/think frame; bụi/sao nhỏ riêng; Nene follow/encourage. |
| **03C** | Cán cân tách thành trụ, đòn cân, hai đĩa và vật đếm riêng; bộ dấu `>/< /=` riêng; Nene/avatar có `think/correct/try-again`. |
| **03D** | Trứng riêng (idle/drag/crack nếu mechanic cần), tổ/khay riêng không có số thứ tự bên dưới (Founder 05/10/2026), số trên trứng render từ dữ liệu; avatar/Nene correct/try-again; bụi/sparkle nhỏ. |
| **03E** | Number tile, ô thiếu/socket, các mảnh nối/ripple tách riêng; avatar `think/step/correct`; Nene hint/encourage. |
| **03F** | Cổng ở state `closed/open` hoặc các cánh tách layer, shape/token riêng với điểm neo xoay, ổ khóa/silhouette, bụi phép thuật; actor correct/try-again. |
| **03G** | Thần Rừng Cổ Thụ riêng có `idle-breathe/blink/worried/smile/offer-badge`; chướng ngại/đường thoáng tách layer; Nene chỉ dẫn; avatar `think/celebrate`. |
| **04** | Rương `closed/open`, sao thưởng, quả sồi/phần thưởng, banner riêng; bé và Nene có `jump/raise-hands/celebrate/idle`; confetti sprite atlas ít màu, không chữ. |
| **04B** | Icon lá/cành/ngôi sao cho Mức 1/2/3, thanh/biểu tượng tiến độ riêng; Nene `point/think/encourage`; avatar `idle/encourage`; nội dung điểm render động. |
| **05** | Hòm thư `closed/open`, thư/cuộn giấy `closed/unroll`, giỏ/đạo cụ riêng; Nene/avatar `deliver/point/encourage`; icon nhiệm vụ riêng. |
| **06** | Avatar đã chọn với layer cơ thể/tóc/trang phục tương thích và pose `idle/try-on/turn/confirm`; từng món đồ riêng; bục/vật phẩm hover riêng. Không vẽ quần áo lên một screenshot avatar. |
| **07** | Sổ `closed/open/page-turn` có bìa/trang tách layer; icon dữ liệu Mức 1/2/3; Nene `point/turn-page/encourage`; biểu đồ bằng dữ liệu runtime, không bake dữ liệu mẫu vào ảnh. |
| **08** | Nút gạt/toggle có track + knob riêng; icon âm thanh/chuyển động/cha mẹ riêng; panel nền tĩnh; state bật/tắt thể hiện bằng component, không sinh một ảnh cho từng cấu hình. |
| **18** | Bảng tạm dừng, nút lá, slider track/knob, icon giảm chuyển động/âm thanh riêng; avatar chỉ cần pose idle nếu còn hiện phía sau. |
| **20B** | Icon mất mạng/thư/chim đưa tin riêng có idle frame nhẹ; dấu local-save/sync-pending/synced tách state; không che lớp game. |
| **20C** | Dùng mockup `20C_audio_or_asset_fallback.png` làm tham chiếu; icon âm thanh lỗi và hint hình ảnh riêng; Nene có `quiet-help/gesture-to-caption`; không làm animation nhấp nháy cảnh báo. |
| **20D** | Chìa khóa/bụi khóa riêng, modal đăng nhập và loading state; Nene `reassure`; không thay đổi asset lưu attempt. |

**Riêng Nene và 12 avatar:** tạo model reference riêng cho từng nhân vật, sau đó sinh đúng state cần dùng ở bảng trên. Với Nene phải sinh một bộ sprite animation riêng cho landing: tối thiểu 4–6 frame idle/breathe (vòng lặp kín), 2 frame blink, 4–6 frame wave/greet, và 2 pose nhìn trái/phải; cùng canvas size, baseline và điểm neo. Không lấy character reference sheet làm spritesheet bằng cắt ô. Catalog 12 avatar giữ identity riêng; Phase 1 chỉ generate 3 model selectable, mỗi model có riêng các pose/strip mà scene tiêu thụ: idle/blink, select-greet, think, jump-land, celebrate/correct, gentle-try-again và closet try-on nếu mô tả màn cần. Mọi màn có thể dùng `chosenAvatarId`, vì vậy không chỉ làm bộ animation cho Bé Bo rồi dùng placeholder cho các avatar khác. Mục 5 và HERO-SCREEN-CONSUMERS trong `02-asset-generation.md` là danh sách model/pose/consumer cụ thể.

**Prompt template bắt buộc cho từng job sinh ảnh:** ghi rõ `Use case: illustration-story`, `Asset type`, `Character/model lock`, `State/action`, `Input image role: style/identity reference only`, `Transparent background`, `Composition/anchor/frame size`, `Style: Math for Kids Chibi Storybook`, `Palette/outline`, `No text/UI/background/watermark`, và negative constraints. Nếu sinh spritesheet, yêu cầu lưới/frame count, cùng kích thước ô, cùng baseline, không khoảng cách tùy tiện; preview sheet trước khi nạp Phaser.

## 9. Hiệu ứng dùng chung: đúng, sai, con trỏ và chạm

Xây một bộ state/feedback dùng chung nhưng cho phép mỗi mechanic cung cấp animation riêng:

- **Idle:** chuyển động thở/blink/bob rất nhỏ và không đồng bộ máy móc giữa các nhân vật.
- **Pointer-near:** nhân vật/đạo cụ được đánh dấu tương tác có thể nhìn về con trỏ hoặc phát một cử chỉ mời gọi một lần; có ngưỡng vào/ra và thời gian nghỉ để không rung liên tục.
- **Hover/focus:** phản hồi có thể nhận biết được mà không đổi layout hoặc che chữ; trạng thái focus cũng phải hiện khi điều khiển không dùng chuột.
- **Pressed/tap:** phản hồi xúc giác thị giác tức thì; nút không đợi hiệu ứng dài mới thực thi.
- **Correct:** animation phù hợp ngữ cảnh bài (đếm, cân, nhảy, lắp ghép...) kèm giọng/âm thanh nếu bật; không thay dữ liệu chỉ vì animation.
- **Incorrect/try again:** animation nhỏ, vui và không mang sắc thái phạt; cho phép hint và thử lại.
- **Transition/reduced motion:** fallback ngắn, ít chuyển động; không phụ thuộc particle để truyền đạt kết quả.

Mỗi actor/component cần khai báo animation key/frame thật sự có trong asset. Nếu còn thiếu, thêm vào danh sách cần tạo và tạo asset. Báo cáo rõ animation nào dùng sprite sheet, tween trên component, particle hay chỉ dùng alternate frame; không ghi “có animation” nếu code chỉ scale toàn bộ màn.

## 10. Quy trình thực hiện

Áp dụng [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md); giữ đủ scope nhưng lặp production theo màn.

1. Audit 23 IDs, code/assets hiện tại, seed mapping, screen dependencies và toàn bộ asset-to-animation consumers. Chốt design/layout/flow gate và registry `reuse/extend/new`; không generate cả inventory.
2. Chuẩn bị shared style/model/family tối thiểu cho màn đầu `00A`; dựng/review/run landing trước. Sau accept 00A mới dựng `00C` với đích chuyển scene thật; runtime dùng boot pack trước bulk assets và vẫn đi 00C → 00A. Review art cần cho màn rồi code màn đó. Đến `01` phải có đủ 3 identity/selection poses MVP và 9 thẻ khóa; đến gameplay phải có đủ required actions cho mọi selectable hero, không pose placeholder.
3. Thứ tự triển khai theo dependency (khác thứ tự runtime): `00A` → `00C` → `00B` → `01` → `02/world-overview` → `02/region-level-path` → từng mechanic `03–03G` cùng result/retry consumers cần cho play loop → `04/04B/05/06/07/08/18/20B–20D`. Ghi thứ tự thực trong handoff nếu đổi theo dependency; không coi list là quyền bỏ một màn. Shared status/loading components được tích hợp ngay khi consumer đầu cần.
4. Với mỗi màn/view: tra canonical assets → generate gap từ approved model/family → review alpha/style/frame/responsive → implement data/input/animation → build/typecheck/check phù hợp và chạy dev server. Cung cấp URL/entry/state cho Founder manual xem. Không tự mở browser/Chrome/test browser/subagent khi chưa có permission rõ ràng (AGENTS Rule 8).
5. Sửa feedback rồi ghi art approval, code/checks, viewport/input đã Founder xem, blocker và acceptance trong inventory/handoff. Chưa xem = `implemented-awaiting-Founder-QA`; chỉ tiếp màn sau khi accepted. Thay shared asset phải check các consumer đã làm bị ảnh hưởng. Asset màn sau có thể planned và không chặn code màn hiện tại.
6. Cuối Phase 1 audit coverage 23 IDs, 3 selectable avatars/actions và 9 locked IDs, responsive, navigation/auth/offline/persistence và full flow. Không đánh dấu hoàn tất phần chưa có asset/animation/QA evidence.

## 11. Tiêu chí nghiệm thu UI Phase 1

### Mobile and responsive acceptance (required for all 23 screen/state IDs)

- Treat phone as a first-class target, not a desktop canvas scaled down. Support phone portrait and landscape, tablet portrait/landscape, and desktop. Record actual CSS viewport dimensions in the screen inventory/review notes.
- Review at minimum: narrow phone portrait (320–375 CSS px), common phone portrait (390–430 CSS px), short phone landscape, tablet portrait/landscape, and desktop 16:9. Handle safe areas/notches and browser chrome; keep the game canvas and primary controls inside the usable viewport.
- Reflow panels and controls for narrow screens. Never shrink text until it is hard to read to preserve desktop composition. Dynamic text wraps/reflows; it is never baked into image assets or clipped outside a panel/button.
- Keep child-facing touch targets at least 44×44 CSS px and prefer 48×48 CSS px or larger for primary actions, with adequate spacing. In gameplay, visible target bounds and touch hitboxes must align and remain easy to select/drag.
- Every hover/near-pointer affordance has an equivalent touch/focus feedback. No required action depends on hover, pointer proximity, right-click, or keyboard-only input. Drag interactions provide clear touch affordance, drop zones, and cancel/recovery behavior.
- No clipped/overlapping text or controls, unintended horizontal scrolling, inaccessible primary/back/pause actions, cropped characters/game pieces, or hidden answer feedback in any required viewport. Intentional vertical scrolling/staged panels must be documented per screen.
- Respect reduced-motion and audio preferences; on small devices reduce decorative motion/particle density before reducing legibility or interaction feedback.
- Add separate mobile-oriented mockup or generated asset variants only when responsive composition genuinely requires different framing/crop/layering. Keep identity, palette, anchors, and prompt provenance consistent; do not create a flattened mobile screenshot as runtime art.
- Handoff includes viewport captures or a review checklist showing all screen IDs across required viewport classes, touch interaction evidence, and known remaining issues. Do not mark Phase 1 complete when any mandatory viewport has layout or interaction failures.

- Loading `00C` có progress/ready thật, cold/cached/failure/retry/offline/profile states; bootstrap không phụ thuộc bulk packs. Phase 3 reuse loader và shared families.
- Đối chiếu đủ 23 mã màn client trong Full Screen Flow; trạng thái chung Màn 19 được triển khai như feedback system chứ không phải scene riêng. Không bỏ 20C.
- Mockup toàn màn không được dùng làm một texture phẳng cho nội dung gameplay. Background có thể là tranh tĩnh; foreground, text, tokens, nhân vật, nút, counters, feedback và kết quả là thành phần riêng có state.
- Cùng một scene/mechanic có thể render câu hỏi khác nhau bằng data/blueprint mà không sửa ảnh nền hoặc hardcode đáp án.
- Avatar đã chọn thay đúng trên các scene; asset/animation missing được ghi và bổ sung có kiểm soát.
- Mỗi asset generated có prompt sidecar nguyên văn cạnh file và entry trong manifest; mọi animation trong storyboard map tới asset ID/state/frame đã review.
- Mỗi màn có các animation trong storyboard phù hợp, gồm idle và phản hồi action; victory có chuỗi sao/rương/nhân vật; sai trả phản hồi êm; pointer proximity và hover hoạt động trên desktop, touch có phản hồi tương đương. Nhân vật dùng asset pose/frame riêng đã review, không dùng crop từ screen/reference sheet hoặc transform ảnh tĩnh thay animation.
- Mức 1/2/3, phần thưởng, retry queue, settings, offline và session-expired phản ánh state thật; không hiển thị nội dung ví dụ cố định khi dữ liệu khác.
- Reduce motion, thời gian gợi ý 3 giây, hitbox và dispose tween/listener tuân theo tài liệu/skills hiện hữu.
- Trình bày trực quan được Founder so với style/layout intent của mockup và canonical asset family ở cùng tỷ lệ (không yêu cầu pixel giống ảnh); chữ không tràn bảng, nút không chồng nhau, nhân vật không bị bóp méo/cắt cụt.
- Kết thúc bằng báo cáo file thay đổi, asset tạo mới, danh sách màn/animation hoàn tất và mục còn thiếu. Nếu có đề xuất thay đổi phạm vi/kiến trúc, ghi thành câu hỏi riêng; không tự ý bỏ các màn hoặc đổi quyết định sản phẩm.

## 12. Báo cáo bắt buộc của Antigravity

Khi hoàn tất, trả lời ngắn theo mẫu:

1. **Màn hình:** `x/23` hoàn tất; mã còn thiếu và lý do.
2. **Component/data:** component dùng chung, mechanic nào đã tách data; xác nhận đổi câu hỏi không cần thay background.
3. **Animation:** per-screen state đã làm; asset/sprite mới đã tạo; animation nào còn thiếu.
4. **Mockup/asset:** refs style/layout, canonical IDs reused/new, file/pose gap thật; `summary_board.png` không cần tạo riêng vì 04B/07 đã bao phủ. 00C và ba map refs hiện đã có.
5. **Kiểm tra trực quan:** viewport/resolution đã xem và vấn đề còn lại. Không tuyên bố đã xác minh phần nào chưa thực sự chạy/xem.

5. **Per-screen QA:** URL/entry, checks, art review, viewport/input Founder đã xem, feedback và acceptance; chưa manual xem không tính done. Global coverage là gate cuối phase.

## Implemented canonical action contract — 01/10/2026

MVP actions exist for all three selectable heroes: idle + blink, greet, think, jump/land, celebrate, encourage/gentle try-again, four-angle turn. The map reuses the same turn left/right frames for look and jump/land family for hops; 04B reuses encourage rather than generating another visually equivalent pose. New art/fit/device feel await combined Founder QA. 08 controls are reused by 18; 20C uses a static hand cue under reduced motion and canonical Nene quiet-help when voice is muted/unavailable. 18 pauses scene/input, preserves models and re-applies motion preferences before resuming.

Google OAuth recovery: a refreshed matching session closes the modal and resumes the paused scene; initiating provider login requires navigation. Recorded local events, rewards and owned profile are retained across callback hydration. No claim of in-canvas provider authentication. Production offline travel requires successfully warmed art; required missing files retain retry.

**Founder correction 01/10/2026:** 01 Back từ Tạo mới về roster với explicit `newProfile:false`; header/name/progress không chạm card. 02 node mở → hop → vào gameplay, không bảng/nút Chơi/Chơi mới/Luyện tiếp. 03–03G có khung yêu cầu title/prompt hiện tại, không nút; ON mặc định, live OFF ẩn bảng. 04 Chơi lại chỉ sau hoàn thành, tạo bài luyện seed mới; retry câu sai giữ seed. 03D chỉ hiện replay khi xếp xong. Reuse canonical frame/actors, không art gap mới.

**Founder correction 01/10/2026 — 03A/03C và completion feedback:** cân 03C (nf004/nf007, campaign/practice) bắt đầu ngang; sai không nghiêng, đúng mới nghiêng về bên lớn hơn, dấu bằng giữ ngang. 03A giảm rổ chính 260→190px, tăng quả trong rổ 62→84px; nhận drag release trong toàn thân rổ 360×210 thay vì radius50 quanh quả, operand phép tính vẫn giữ nhưng bỏ mọi running subtotal dưới rổ. Phép trừ dùng rổ nhỏ cạnh tay thỏ để nhận cà rốt, không đặt dưới chân; redraw/resize giữ lượng đã di chuyển. Reuse canonical props/actors, không asset gap mới.

03–03G dùng completion gate: chờ các tween hữu hạn của phản hồi kết thúc, tối thiểu 900ms hiển thị phản hồi và thêm 500ms giữ kết quả; reduced motion giữ kết quả 600+200ms không cần đợi tween. Các vòng idle không chặn gate. 03B đợi cả chuỗi nhảy/đáp/dust, 03E đợi FX, 03G đợi log/badge; 03F đợi token settle rồi mở cổng, 03D chỉ mở nút replay sau feedback. Pause giữ nguyên timer/tween; resize trong feedback không hủy tween gây chuyển sớm; bật reduced motion gỡ việc chờ motion an toàn. Không thay đổi score/reward/retry/seed hay chosenAvatarId. Visual acceptance chờ Founder manual QA.

### Regression chuyển scene/view — 01/10/2026

Giữ art/layout Phase1 đã nghiệm thu. Khi `start/restart` cần preload, giữ khung hình Canvas cuối của màn cũ đến khi `create` màn mới dựng xong (hoặc dựng UI retry), chặn thao tác xuyên khung hình giữ và khôi phục input khi sẵn sàng; cached-ready không thêm delay giả. Trước khi trả input, reset các Pointer để bỏ gesture của màn cũ: Phaser bỏ qua touchend/cancel trong lúc InputManager bị khóa, không được giữ slot touch active gây mất toàn bộ thao tác ở màn mới. Áp dụng cả first-render, recovery timeout và destroy; giữ nguyên cờ input/keyboard trước handoff. Hai map views `02` reveal incoming trên outgoing còn opaque, chỉ ẩn outgoing sau reveal; reduced-motion đổi ngay. Không fade outgoing về 0 trước khi incoming xuất hiện, không dùng màu clear làm màn chờ và không lấy pixel mockup. Runtime snapshot chỉ tồn tại trong bộ nhớ trong lúc handoff. Evidence tại [performance report](../../CHANGELOG.md#log-0079) và [mobile Back](../../CHANGELOG.md#log-0041); Founder visual QA pending.

**Fix Nene đi cùng Bé ở 03B (02/10/2026):** Đổi biểu cảm khi trả lời/gợi ý giữ tọa độ và parent container của Nene; phản hồi của avatar cũng giữ parent. Dòng suối cuộn không làm Nene lệch ra khỏi màn hình khi nhảy. Không đổi asset/ENV/schema; bản production cần build/redeploy Game. Kiểm tra headless `node scripts/check-lesson-loop.cjs`; Founder visual QA pending.

**Thẻ hồ sơ chơi tiếp — 02/10/2026:** Chỉ hiển thị số màn đã chơi từ `completedLevels.length`, tổng sao và hạt sồi của từng hồ sơ; bỏ mẫu số `/10` hardcode. Không hiển thị tổng số màn/island hoặc giới hạn theo lớp. Không đổi ENV/schema; production cần build/redeploy Game.
# Gameplay refactor contract — 03/10/2026

Gameplay uses a single policy attached to each level blueprint. Ordinary Forest levels require three successful plays; the chest stays closed until the third success, then grants 3 acorns and 0 stars. Every later replay cycle also requires three successful plays and grants 1 acorn after play three. Plays one and two auto-advance to the next variant. The screen gives diegetic feedback without a numeric progress bar/counter.

Within a play, a wrong answer stays on the same question by default; each attempt receives a unique event ID and incremented attempt number. Hộp thư keeps the first miss for that question/run and allows one additional retry. At the configured fifth miss, the game shows the canonical tappable hint mark; only tapping reveals the answer, and the question still needs a correct response. After completing the ordinary three-play cycle, “Chơi lại” generates a practice blueprint while preserving the 1-acorn replay reward.

The boss route is a separate orchestrator: choose ten distinct ordinary Forest levels at random, sort by increasing difficulty, persist the selected set and current practice blueprint, and advance only after each child run is complete. It has no displayed numeric progress widget. First clear grants 30 acorns, 3 stars and the badge; replay grants 10 acorns/1 star and no additional badge. Client and server use the same versioned `campaignConfig`; server validates successful run proofs and stores unique run IDs before granting rewards. NPC animal names in the story copy are examples; only generate art for a real asset gap after checking canonical registries.

## Delta mobile display — 04/10/2026

00A Chơi yêu cầu fullscreen ngay trong pointerup trước tween300ms; lỗi/không hỗ trợ vẫn vào game. Help của00A/08/18 mở chủ động và pause/resume owner, không reset lesson. Reuse bảng/close/CTA/rotate sprite; button pressed squash theo reduced-motion hiện có, close76px/hit88px ở safeX chuẩn, y110. Giọng/hint giữ preference hiện có; không đọc tự động hướng dẫn cài cho bé. Help có layout dọc, gameplay giữ rotate-state. Chi tiết [plan/bàn giao](../mobile-fullscreen-review-2026-10-04.md); manual art/touch QA pending.


## 03B — Đá sỏi nhiều ô trống (05/10/2026)

Admin chọn nhiều vị trí “?” trong mẫu `number-line`: ít nhất 1, tối đa tổng số đá trừ 1 (dãy 2–20 số liên tiếp, 0–99). Bé ghép từ trái sang phải; mỗi ô có bộ 3 đáp án, đúng thì giữ số đã ghép và nhân vật nhảy tới trước ô tiếp theo, đủ ô mới kết thúc. Dãy ngắn căn giữa màn; dãy dài giữ kéo/cuộn và tự đưa ô đang làm vào vùng nhìn. Chơi lại version2 giữ số ô trống và thay số/vị trí theo seed; retry giữ ID của từng ô. Mẫu một ô cũ giữ ID `:answer` và đáp án đã cấu hình. Reuse `number_stone`, `forest_stream`, glyph và action của `chosenAvatarId`; không thêm asset hoặc ENV.

Runtime `phase3-v22-multi-stone`; source fingerprint làm mất hiệu lực ảnh gallery cũ, mẫu trực tiếp bị ảnh hưởng `number-line`. Giữ batch/resume/repair/retention. Chưa mở browser/capture/upload ảnh thật: Founder manual QA và WebP mới pending; dùng **Thử lại ảnh** trên card hoặc **Tạo lại toàn bộ ảnh** trong Admin.
