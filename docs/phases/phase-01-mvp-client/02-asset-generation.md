# Phase 1 — Asset Generation Prompt Catalog

> Đây là nguồn duy nhất để lên danh sách, tạo, sửa và lưu prompt cho toàn bộ asset Phase 1. Brief UI/UX mô tả hành vi từng màn; file này chuyển từng hành vi thành job tạo ảnh có thể copy sang công cụ image generation. Khi storyboard, asset dùng chung, nhân vật hoặc style thay đổi, cập nhật file này trước rồi mới generate/regenerate. Không để prompt thất lạc trong chat.

## 1. Cách dùng catalog

1. Khi làm trong repo, đọc `docs/art-bible.md`, `.agents/skills/chibi-art-director/SKILL.md`, `.agents/skills/create-game-assets/SKILL.md`, `docs/MASTER_PLAN.md` (đặc biệt Phụ lục K), `docs/FULL_SCREEN_FLOW.md`, và `docs/phases/phase-01-mvp-client/03-client-ui-animation.md`.
2. Khi Antigravity đang mở project này, yêu cầu nó đọc đúng file Art Bible, mockup và đặc tả được chỉ định trong Mục 1A/8A; không bắt nó tải ảnh thủ công nếu workspace đã truy cập được. Chỉ mở những references cần cho job hiện hành để giữ context gọn. Nếu một image-generation tool chạy tách khỏi IDE và không nhận local files, khi đó mới đính kèm ảnh thật hoặc copy prompt package theo mẫu ở Mục 3.
3. Trước mỗi job, mở đúng mockup trong **Bảng chỉ dẫn ảnh tham chiếu ở Mục 1A** và đọc hướng dẫn của job. Mockup toàn màn chỉ cho biết phong cách, màu, chất liệu, bố cục và đạo cụ nào xuất hiện; không phải file nguồn để cắt/crop/trace/tách nền/animate. Art Bible + mô tả nhân vật Phụ lục K là chuẩn nhận dạng; ảnh mockup không được dùng để ghi đè nội dung đặc tả.
4. Tạo từng job riêng theo mã bên dưới. Không yêu cầu công cụ tạo nguyên màn game rồi crop. Một job chỉ tạo một nhân vật/model, một prop/layer, hoặc một strip/atlas của **cùng một đối tượng/cùng họ hạt**. Chỉ nhiều frame của cùng actor đang làm cùng một action mới được sinh chung thành strip.
5. Tạo Nene và **từng avatar trong 12 avatar thành một model riêng biệt** trước. Mỗi avatar có seed/model reference và prompt riêng; sau khi duyệt, sinh riêng bộ pose/animation của chính avatar đó. Màn sau dùng lại asset ID đã duyệt, không tạo lại actor khác hoặc lấy Bé Bo làm placeholder cho mọi người.
6. Copy prompt theo **Mẫu gói gửi công cụ ngoài repo** bên dưới. Gắn đúng ảnh tham chiếu được nêu ở Mục 1A/8A và ghi vai trò `style/layout only`, `identity only` hoặc `approved model identity only`. Không ghi chung chung “dùng ảnh tham chiếu” mà không nói file nào và dùng để làm gì.
7. Lưu ảnh đã chọn dưới `apps/game/public/assets/phase1/` theo đường dẫn ở bảng; lưu nguyên prompt cạnh ảnh với tên tương ứng và hậu tố `.prompt.md`. Lưu manifest tại `apps/game/public/assets/phase1/asset-manifest.json`.
8. For each approved screen inventory, check whether mobile needs a different crop, scale, orientation, framing, or UI-safe background composition. Generate a separate asset variant only when it materially improves phone readability/composition or animation; preserve the same character identity, palette, baseline/anchors, and transparent-layer rules. Record viewport consumers and responsive variants in the manifest and prompt sidecars.
9. Lưu cả ảnh nguồn/strip, frames đã chuẩn hóa, preview sprite sheet/GIF và metadata. Không xóa prompt hay ảnh nguồn khi cập nhật.
10. Không overwrite asset đã duyệt. Khi sửa, tạo phiên bản mới; cập nhật trạng thái manifest và giữ bản cũ để so sánh.

### 1A. Bản đồ ảnh tham chiếu — phải mở trước khi generate

| Mục đích/job | Ảnh phải mở | Dùng ảnh để tham khảo | Không được làm |
|---|---|---|---|
| Style chung, nét viền/màu/chất liệu | `docs/art-bible.md`; `docs/ui-mockups/00A_home_landing.png`; `docs/ui-mockups/CS_character_reference_sheet.png` | Art Bible là chuẩn palette/nét; 00A và character sheet giúp nhận diện chất tranh hiện tại. | Không chép/cắt hình cụ thể từ ảnh. |
| Nhận dạng Nene | `docs/ui-mockups/CS_character_reference_sheet.png`; nếu có thì dùng thêm model Nene đã generate và duyệt | Màu lông, mõm/ngực kem, mắt, đuôi cuộn, vòng cổ lá; identity only. | Không biến sheet thành sprite/strip bằng cách cắt ô. |
| Nhận dạng và độ đa dạng 12 avatar | `docs/ui-mockups/01_character_select.png` **cùng** mô tả từng ID ở `docs/MASTER_PLAN.md` Phụ lục K; model reference riêng của chính avatar sau khi duyệt | Ảnh 01 chỉ gợi ý nhóm nhân vật, độ phong phú và style. Phụ lục K quyết định identity/đặc điểm. Model được duyệt khóa identity cho animation về sau. | Không tái tạo nguyên lưới 12 ô, không dùng một model đổi màu, không lấy crop nhân vật trong ảnh 01. |
| Landing và hero chung | `docs/ui-mockups/00A_home_landing.png`; Nene identity theo character sheet; bé nào xuất hiện theo 01 + Phụ lục K | Bố cục cổng rừng, tông màu, nhóm nhân vật xuất hiện. | Không bake bảng/chữ/nút/nhân vật vào background; không lấy ảnh toàn màn làm runtime. |
| Xác thực | `docs/ui-mockups/00B_google_auth.png` | Chất liệu khung auth/prop khóa và bố cục tham khảo. Google mark phải theo brand asset chính thức, không theo biến thể vẽ lại trong mockup. | Không copy nguyên modal/text/nút. |
| Bản đồ | `docs/ui-mockups/02_world_map.png` | Cấu trúc sáu vùng đất Lớp 1, đường đi, mây khóa, vị trí đạo cụ. Rừng Số Học là vùng duy nhất active trong Phase 1; năm vùng còn lại phải hiện rõ nhưng gray/locked. Actor vẫn là avatar được chọn + Nene. | Không dùng map screenshot làm background phẳng nếu có thành phần cần tương tác; không làm 5 vùng khóa trông như nút active hoặc cho phép đi vào gameplay. |
| Gameplay theo từng mechanic | Mỗi job dùng ảnh đúng mã: `03_tap_and_count.png`, `03A_drag_and_drop.png`, `03B_number_line.png`, `03C_compare_balance.jpg`, `03D_sorting_eggs.png`, `03E_missing_number.png`, `03F_puzzle_gate.png`, `03G_friendly_boss.png` | Chỉ học hình dáng tổng thể, prop, palette, chất liệu và cách đọc mechanic. Prompt/blueprint quyết định các đối tượng rời cần tạo. | Không crop actor/token/prop từ screenshot; không bake số, câu hỏi hoặc đáp án vào prop. |
| Victory, summary, remediation | `04_victory_screen.png`, `04B_summary_retry.png`, `05_remediation_quest.png` | Xác định rương/sao, bố cục summary, thư/quest và ngôn ngữ biểu cảm. | Không bake điểm/thưởng/câu chữ vào ảnh. |
| Closet, journal, family settings, pause | `06_closet.png`, `07_adventure_journal.png`, `08_family_settings.png`, `18_pause_controls.png` | Tham khảo vật liệu, prop, bố cục và affordance. | Không lấy panel/slider/text từ screenshot để làm asset hoặc UI phẳng. |
| Trạng thái hệ thống | `20B_offline_state.png`, `20C_audio_or_asset_fallback.png`, `20D_expired_session.png` | Mỗi ảnh là layout/mood reference cho đúng trạng thái; dùng Art Bible làm chuẩn style. | Không crop icon/actor/UI từ ảnh tham chiếu. |

**Tình trạng tham chiếu:** `docs/ui-mockups/` có screen refs đủ 22 mã, gồm `20C_audio_or_asset_fallback.png`, và `CS_character_reference_sheet.png` làm sheet tham chiếu riêng. Một số tên cũ như `01_player_character_select.jpg`/`golden_ref_*.jpg` được nhắc trong Art Bible/Master Plan nhưng có thể không tồn tại trong folder hiện tại; trước khi dùng phải xác minh file thật. Không yêu cầu công cụ ảnh mở được các đường dẫn nội bộ.

## 2. Global Style Anchor

**Thêm đoạn này vào đầu mọi prompt:**

Tạo asset game 2D độc lập cho Math for Kids, phong cách minh họa sách truyện Chibi ấm áp, đáng yêu và vẽ tay. Tỷ lệ chibi đầu to thân nhỏ khoảng 1:2 khi là nhân vật; viền nâu sô-cô-la mềm #5C3D2E dày 3–4 px; bảng màu kem #FFF8EE, cam pastel #FF9F1C, mint #2EC4B6, đỏ dâu #E71D36, xanh trời #A2D2FF, vàng bơ #FFE49E. Ánh sáng matte dịu, tô bóng cel đơn giản tối đa hai sắc độ, hình khối rõ khi thu nhỏ. Giữ nhất quán với art bible và style reference được cung cấp. Đây là asset raster dùng trực tiếp trong game 2D, không phải concept sheet quảng cáo.

## 3. Global Negative Prompt

**Thêm đoạn này vào cuối mọi prompt:**

Không tạo chữ, ký tự, số, logo, watermark, giao diện hoàn chỉnh, screenshot, khung điện thoại/web, nền cảnh trong asset cần alpha, nhân vật/đạo cụ phụ không được yêu cầu, viền đen cứng, neon, bóng 3D bóng nhựa, ánh phản quang glossy, photorealism, phong cách dashboard SaaS, chi tiết thừa, anatomy méo, crop mất tai/đuôi/tay/chân, thay đổi nhận dạng/trang phục/phụ kiện. Không dùng ảnh mockup làm nguồn cắt ghép.

### Mẫu dự phòng khi dùng công cụ tạo ảnh bên ngoài repo

Khi tool không truy cập được workspace, làm đúng 3 việc: **(1)** đính kèm các ảnh thật ghi ở cột tham chiếu cho mã màn/job đó, **(2)** dán nguyên khối Style Anchor + prompt job + Negative Prompt, **(3)** ghi tên output cần lưu. Không gửi đường dẫn local như thể tool tự mở được. Nếu tool không hỗ trợ nhiều ảnh tham chiếu, ưu tiên model identity đã duyệt cho actor animation; screen mockup chỉ dùng cho layout/style; không ghép nhiều ảnh thành contact sheet để thay identity reference.

```text
ĐẦU VÀO ĐÍNH KÈM
- [filename]: [vai trò cụ thể: style/layout only | identity only | approved model identity only]
- [filename]: [vai trò cụ thể, nếu có]

YÊU CẦU
Hãy tạo đúng một asset độc lập theo prompt bên dưới. Bạn không thể truy cập folder/repo của tôi; hãy chỉ dùng các ảnh thực sự được đính kèm và phần mô tả viết ngay trong prompt này. Ảnh mockup chỉ tham khảo style/layout/mood; không sao chép, crop, trace hoặc tách bất kỳ thành phần nào từ ảnh. Nếu là animation actor, ảnh model đã duyệt mới là identity source; giữ nguyên nhận dạng.

[DÁN GLOBAL STYLE ANCHOR]
[DÁN PROMPT RIÊNG CỦA MỘT JOB]
[DÁN GLOBAL NEGATIVE PROMPT]

ĐẦU RA
- Asset ID: [asset-id]
- Tên file mong muốn: [filename]
- Đúng một subject / một action strip như mô tả; PNG alpha thật nếu yêu cầu transparency.
- Không thêm poster, contact sheet, UI, text hay asset không được yêu cầu.
```

## 4. Quy tắc output

- Character/prop sprite: PNG có alpha trong suốt thật, không có viền matte trắng, silhouette trọn vẹn và khoảng an toàn quanh mép.
- Character animation strip: mỗi strip là một actor và một action; frame count/slot layout được nêu rõ; cùng frame size, facing, anchor/baseline, tỷ lệ và khoảng cách; chuyển động liền mạch ở frame đầu/cuối nếu là idle loop.
- Background layer: giữ cùng canvas 1920×1080 và cùng tọa độ phối cảnh; layer trong suốt cho clouds/trees/foreground, không bake actor/UI/text vào background. Nếu công cụ không thể tạo layer alpha chất lượng, tạo từng layer theo prompt riêng và kiểm tra chồng lớp trước khi dùng.
- File prompt sidecar phải ghi nguyên prompt đã gửi, asset ID, tên công cụ/model nếu biết, ảnh reference và vai trò, ngày, kích thước/frames, lựa chọn/rejected variants, người/agent review và các screen consumer.
- Mỗi job chỉ được đánh dấu reviewed sau khi xem ảnh ở 100%, kiểm tra alpha, crop, silhouette, style continuity, kích thước khi thu nhỏ và preview chuyển động.

## 5. Character generation — làm trước, dùng chung nhiều màn

### NENE-MODEL — tạo model reference mới

**Output:** assets/phase1/characters/nene/nene-model-reference.png và prompt sidecar.

**Prompt:** Tạo model reference toàn thân mới cho nhân vật Sóc Nene của game thiếu nhi Việt Nam. Nene là sóc nhỏ lông nâu hạt dẻ ấm, mõm và ngực màu kem, mắt tròn biểu cảm, má hồng, đuôi lớn cuộn mềm, vòng cổ lá xanh; tỷ lệ Chibi đầu lớn thân nhỏ, tay chân ngắn, đứng vững trên hai chân. Góc nhìn chính diện 3/4 nhẹ, pose trung tính thân thiện, toàn bộ silhouette thấy rõ, tay không che mặt, đuôi không bị cắt. Nền trong suốt. Tạo đúng một Nene; không thêm text, biểu đồ, pose turnaround, props hoặc nền. Dùng CS_character_reference_sheet.png chỉ làm tham chiếu identity/style, không cắt hay trace hình mẫu.

### NENE-IDLE-STRIP — idle, thở và chớp mắt

**Output:** nene/nene-idle-strip.png, frame 01–06; frames chuẩn hóa và preview cạnh file.

**Prompt:** Dựa trên NENE-MODEL đã duyệt làm image reference identity only. Tạo một strip 6 frame ngang của chính Nene toàn thân ở idle: trọng tâm chắc trên chân, ngực nhô/hạ rất nhẹ theo nhịp thở, tai/đuôi có secondary motion nhỏ, nét mặt ấm. Frame 1 và 6 phải nối được thành seamless loop. Không nhảy/bay, không di chuyển khỏi anchor, không thay silhouette lớn. Nền alpha trong suốt; cùng kích thước ô, camera, scale và baseline.

### NENE-BLINK-STRIP — chớp mắt

**Output:** nene/nene-blink-strip.png; 3 frame (mắt mở, nhắm tự nhiên, mở lại).

**Prompt:** Tạo strip 3 frame cận toàn thân đồng nhất của đúng Nene đã duyệt; chỉ thay đổi mí mắt theo một lần chớp mắt mềm, các điểm còn lại khóa y nguyên, cùng góc, scale, anchor và baseline. Nền trong suốt. Không đổi miệng, lông, trang phục, tai, đuôi hay màu mắt.

### NENE-GREET-STRIP — chào khi pointer đến gần

**Output:** nene/nene-greet-strip.png; 6 frame, gồm chuẩn bị, nâng tay, vẫy 2 nhịp nhỏ, hạ tay về pose idle.

**Prompt:** Dựa trên NENE-MODEL đã duyệt, tạo strip 6 frame một nhịp chào thân thiện. Nene nhìn về phía người chơi, mắt sáng, nâng một tay vẫy nhẹ 2 nhịp; thân/đầu có follow-through nhỏ nhưng bàn chân giữ anchor, đuôi cân bằng nhẹ. Pose kết thúc gần giống frame đầu để chuyển về idle mượt. Cùng model, nét, scale, frame size và baseline; nền trong suốt. Không xoay cả nhân vật như con quay.

### NENE-LOOK — nhìn theo con trỏ

**Output:** nene/nene-look-left.png và nene/nene-look-right.png.

**Prompt:** Tạo hai pose PNG riêng từ NENE-MODEL đã duyệt: Nene nhìn nhẹ sang trái / nhìn nhẹ sang phải. Chỉ mắt và đầu hướng một chút; thân, chân, đuôi, trang phục, tỷ lệ và baseline giữ ổn định. Nền alpha trong suốt. Hai ảnh phải cùng canvas/anchor.

### NENE-REACTIONS — mỗi biểu cảm/action là job riêng

**Output:** nene/nene-think.png, nene/nene-encourage.png, nene/nene-celebrate-strip.png, nene/nene-reassure.png, nene/nene-quiet-help.png.

**Prompt:** Dùng Nene model đã duyệt làm identity reference. Tạo **một output cho đúng một state** được yêu cầu: think / encourage / celebrate / reassure / quiet-help. Giữ identity, palette, tỷ lệ, vòng cổ lá, đuôi, nét viền và anchor; nền alpha. Không tạo nhiều biểu cảm thành contact sheet/poster. Nếu action cần chuyển động nhiều frame, tạo strip riêng chỉ cho state đó.

### HERO-MODEL — 12 avatar, mỗi nhân vật là một model/job độc lập

**Output:** characters/heroes/<hero-id>/<hero-id>-model-reference.png.

**Prompt:** Dựa trên **đúng một** đặc tả avatar trong Phụ lục K của `docs/MASTER_PLAN.md` và ảnh `docs/ui-mockups/01_character_select.png` chỉ làm tham khảo chung về art style/độ đa dạng, tạo một model reference toàn thân riêng cho `<hero-id>`. Nhân vật phải nhận ra ngay là `<tên avatar>` nhờ các đặc điểm riêng ở Phụ lục K: `<dán nguyên đặc điểm nhận diện của ID này>`. Thiết kế khuôn mặt, tóc/mũ/tai/sừng, silhouette đầu-thân, trang phục, phụ kiện và cách phối màu riêng; tránh trùng bất kỳ avatar nào khác. Pose idle thân thiện, chính diện 3/4 nhẹ, tay/chân/phụ kiện nhìn rõ, đứng trên baseline chắc chắn, nền trong suốt. Tạo **một nhân vật duy nhất**, không tạo lưới chọn nhân vật, không thêm nhân vật phụ, không thêm text/props/nền. Không được lấy một model rồi đổi màu/đổi phụ kiện để giả thành avatar khác. Khi đã duyệt, dùng chính model reference này làm `approved model identity reference` cho toàn bộ pose/strip của avatar này; không dùng mockup 01 làm identity reference cho các pose.

**Tạo riêng cho đủ 12 ID:** chibi_bo_superman, chibi_miu_cat, chibi_dino, chibi_tho, chibi_gautruc, chibi_duahau, chibi_caodo, chibi_phihanhgia, chibi_phuthuy, chibi_cuubong, chibi_hovan, chibi_rongcon. Mỗi ID cần một lần generate độc lập và một review identity riêng. Không generate một tấm có 12 nhân vật rồi crop. So sánh đủ 12 model cạnh nhau sau khi tạo; từ chối và generate lại model nào nhìn như cùng một nhân vật thay màu, trùng silhouette/mặt/tóc-trang phục, hoặc bỏ mất đặc điểm Phụ lục K.

### HERO-ANIMATION — prompt lặp riêng cho từng state của từng avatar

**Output bắt buộc cho từng avatar:** `idle-breathe-blink`, `select-greet`, `look-left/right`, `think`, `jump-land`, `correct-celebrate`, `gentle-try-again`, `closet-turn/try-on` theo các action thực sự xuất hiện trong Brief/Full Screen Flow. Một hero có thể có các strip cho phép tái dùng ở nhiều màn. Bộ 12 model đều phải có đủ action được các màn 00A/01/02/03–03G/04/04B/05/06/07 yêu cầu, vì bất kỳ model nào cũng có thể là `chosenAvatarId`; chỉ bỏ state khi bảng consumer dưới đây xác nhận actor/action không xuất hiện.

**Prompt:** Dùng ảnh `<hero-id>-model-reference.png` đã duyệt làm identity reference duy nhất cho `<hero-id>`; `01_character_select.png` không còn là nguồn nhận dạng. Tạo strip ngang `<frame-count>` frame cho action `<action>`. Giữ y hệt khuôn mặt, tóc/mũ/tai/sừng/cánh/đuôi, quần áo, màu, phụ kiện và silhouette riêng của hero này; không được giản lược các dấu hiệu nhận dạng để giống hero khác. Cùng frame canvas, scale, facing, anchor/baseline; chuyển động đọc rõ ở kích thước gameplay; giữ bàn chân/pivot ổn định khi cần; không crop phụ kiện. Nền alpha trong suốt. Chỉ thay pose/expression cần cho action, không đổi identity giữa frame.

### HERO-SCREEN-CONSUMERS — bộ pose 12 avatar dùng ở màn nào

| Mã hero | Bộ model/pose phải sinh riêng | Consumer screen | Ảnh tham chiếu screen |
|---|---|---|---|
| **Tất cả 12 ID** | model reference, `idle-breathe-blink`, `select-greet`, `look-left/right`, `think`, `jump-land`, `correct-celebrate`, `gentle-try-again`, `closet-turn/try-on` | 01 chọn bất kỳ; 02; 03, 03A–03G; 04; 04B; 05; 06; 07. Game load đúng một hero theo `chosenAvatarId`, còn Nene là actor dùng chung. | Mỗi màn dùng ảnh 01 làm style/độ đa dạng chung; từng consumer bổ sung mockup đúng mã theo Mục 1A. Model reference đã duyệt của cùng hero là identity lock cho tất cả pose. |
| **Bé Bo, Bé Miu, Bé Dino** | Ngoài bộ chung: pose chào/idle riêng nếu cả ba được dựng cùng Nene ở 00A; không cần sinh lại asset nếu cùng pose/ID được tái dùng từ bộ chung. | 00A landing | `00A_home_landing.png` cho bố cục/style; `01_character_select.png` + Phụ lục K cho identity từng bé. |

Nếu một dòng storyboard yêu cầu nhân vật xuất hiện cùng Nene, asset phải tồn tại cho `chosenAvatarId` (một trong cả 12 hero), không chỉ Bé Bo mẫu. Nếu một scene còn chủ động vẽ nhiều bạn khác ngoài hero đã chọn (như nhóm chào ở 00A), sinh thêm asset riêng cho đúng từng bạn xuất hiện. Không nhân bản cùng một texture dưới 12 ID.

## 6. Background 00A — mỗi layer là một job riêng

### HOME-SKY

**Output:** backgrounds/00A/sky.png, canvas 1920×1080.

**Prompt:** Vẽ riêng layer trời ban ngày ấm áp của khu rừng truyện cổ tích thiếu nhi, màu pastel dịu, ánh nắng vàng kem tán mềm, phối cảnh rộng 16:9. Không mây, cây, đồi, cổng, hoa, nhân vật, bảng, nút hay chữ; giữ vùng trung tâm thoáng. Đây là nền trời sạch để ghép các layer khác.

### HOME-CLOUDS

**Output:** backgrounds/00A/clouds.png, canvas 1920×1080 alpha.

**Prompt:** Vẽ các cụm mây trắng kem mềm cho background rừng truyện thiếu nhi, bố trí cao hai bên và một vài mảng xa, chừa giữa thoáng để thấy đường chân trời. Chỉ có mây trên alpha trong suốt; không trời đặc, đồi, cây, nhân vật hay UI. Layer phải ghép được lên HOME-SKY và dịch ngang chậm không lộ mép.

### HOME-FAR-HILLS

**Output:** backgrounds/00A/far-hills.png, canvas 1920×1080 alpha.

**Prompt:** Vẽ riêng đồi xanh pastel xa xăm cho cùng background; đường chân trời thấp vừa, hình khối mềm, tương phản thấp hơn midground. Chỉ đồi/grass silhouette trên nền trong suốt; không trời/mây, cây gần, cổng, đường, nhân vật/props/UI/text.

### HOME-MID-TREES

**Output:** backgrounds/00A/mid-trees.png, canvas 1920×1080 alpha.

**Prompt:** Vẽ riêng hai cụm cây truyện cổ tích lớn ở hai bên khung hình, thân nâu ấm và tán xanh nhiều lớp, giữ trống vùng giữa cho cổng/lối đi và CTA. Chỉ có cây giữa trên alpha trong suốt; không trời, đồi, nền đất, Nene, trẻ em, bảng hay chữ. Cành/tán có thể chuyển động nhẹ mà silhouette vẫn tự nhiên.

### HOME-GROUND-FOREGROUND

**Output:** backgrounds/00A/ground.png và foreground-foliage.png, cùng canvas/anchor.

**Prompt Ground:** Tạo riêng mặt đất/đường mòn uốn lượn dẫn vào làng xa, cỏ pastel và vài bông hoa nhỏ; phối cảnh 16:9 hợp các layer 00A; không cây lớn, người, sóc, bảng/nút/chữ.  
**Prompt Foliage:** Tạo một layer tiền cảnh riêng gồm vài khóm cỏ/hoa ở góc dưới, đặt theo mép để không che nội dung; nền alpha trong suốt, cùng canvas 1920×1080; không thêm nhân vật/UI/chữ.

### HOME-LEAF-ATLAS

**Output:** backgrounds/00A/leaf-atlas.png và prompt sidecar.

**Prompt:** Tạo atlas trong suốt gồm 6 chiếc lá rừng nhỏ, cùng family style nhưng khác silhouette tự nhiên, mỗi chiếc ở một ô có khoảng cách đều; top-down/3-4 view đơn giản, viền nâu mềm, màu xanh và vàng lá mùa nắng. Không cành, nền, cây, chữ, hạt sáng neon. Dùng cho lá rơi chậm và gió nhẹ.

## 7. Diegetic UI và prop dùng chung

### UI-WOODEN-SIGN-AND-CTA

**Output:** `props/ui/wooden-sign.png`, `cta-play-plate.png`, `cta-parent-plate.png`; mỗi file là một job riêng, alpha riêng.

**Prompt:** Tạo đúng một prop gỗ truyện cổ tích: `<bảng / CTA chơi / CTA gia đình>`, mặt nhìn chính diện, viền nâu mềm, chất liệu gỗ matte, dây leo/lá chỉ trang trí ở mép, chừa vùng trung tâm phẳng để game render text bên ngoài. Một job chỉ xuất một prop, alpha trong suốt. Không chữ, không icon, không nền, không ảnh cảnh. Dùng ảnh `00A_home_landing.png` tham khảo bố cục/chất liệu, không cắt bảng hay nút trong đó.

### UI-PARCHMENT

**Output:** `props/ui/parchment-modal.png`, `parchment-scroll.png`, `speech-bubble.png`; mỗi prop là một job riêng.

**Prompt:** Dùng screen ref tương ứng (00B modal, 05 cuộn nhiệm vụ, hoặc 00A speech bubble) chỉ làm layout/material reference. Tạo đúng một prop giấy da/paper diegetic cho game truyện thiếu nhi, mặt trước, viền/chất liệu matte, vùng nội dung trống; alpha trong suốt, không chữ/biểu tượng/nhân vật/nền. Một job riêng cho từng loại prop; không cắt mockup.

### COMMON-FX

**Output:** fx/star-glint-strip.png, fx/dust-puff-strip.png, fx/confetti-atlas.png, fx/leaf-twinkle-strip.png.

**Prompt:** Tạo strip/atlas alpha trong suốt của đúng một họ hiệu ứng nhỏ, vẽ tay pastel, frame đồng kích thước, hoạt ảnh ngắn, ít hạt và không che câu hỏi. Tạo job riêng cho star glint, bụi đáp đất, confetti, và đốm sáng như ánh nắng/lá vàng. Tránh neon/glow dày/ánh nhấp nháy.

### COMMON-RANK-BADGES

**Output:** props/ranks/leaf.png, branch.png, star.png.

**Prompt:** Tạo một huy hiệu gameplay nhỏ dạng [chiếc lá / cành cây / ngôi sao], nhất quán style, dễ nhận ở kích thước nhỏ, nền trong suốt, không chữ/số, chỉ một biểu tượng mỗi job.

## 8. Prompt job riêng theo màn

Mỗi job bên dưới sinh prop/layer riêng; actor và FX dùng chung phải lấy theo ID ở Mục 5/7, không sinh lại. Trước khi gửi prompt, mở ảnh tham chiếu theo mã màn ở bảng dưới. Mỗi đầu ra raster riêng có job ID và sidecar riêng; hàng liệt kê nhiều file là nhiều job, không yêu cầu AI vẽ nhiều loại asset trong một lần. Chỉ nhiều frame của cùng một actor/cùng action hoặc cùng một họ particle mới được tạo chung thành strip/atlas.

### 8A. Mã màn → ảnh tham chiếu cần mở khi generate

| Mã màn/job | File phải mở trước khi viết/gửi prompt | Ảnh được dùng để tham khảo | Không lấy từ ảnh |
|---|---|---|---|
| 00A | `docs/ui-mockups/00A_home_landing.png`; Nene: `CS_character_reference_sheet.png`; hero identity: `01_character_select.png` + Phụ lục K | Bố cục cổng rừng, palette/chất liệu, nhóm nhân vật; sheet chỉ khóa nhận dạng Nene | Không crop/tách Nene/hero/UI; không bake foreground actor vào background. |
| 00B | `docs/ui-mockups/00B_google_auth.png` | Bố cục/chất liệu cửa sổ xác thực | Không crop modal, text, button hoặc Google mark. |
| 01 | `docs/ui-mockups/01_character_select.png` + Phụ lục K của Master Plan | Layout chọn nhân vật, độ phong phú; Phụ lục K là nguồn đặc điểm từng avatar | Không crop lưới avatar; không dùng ảnh này làm identity source cho action frames. |
| 02 | `docs/ui-mockups/02_world_map.png` | Đủ sáu vùng Grade 1; Rừng Số Học active; năm vùng khác grayscale/locked; islands Grades 2–5 nếu còn trong approved layout; đường đi/hero placement | Không dùng screenshot làm background phẳng tương tác. |
| 03 | `docs/ui-mockups/03_tap_and_count.png` | Cách thể hiện token đếm/tương tác | Không crop táo/token/actor; không bake số/câu hỏi. |
| 03A | `docs/ui-mockups/03A_drag_and_drop.png` | Bố cục giỏ/drag target | Không crop táo/giỏ/avatar. |
| 03B | `docs/ui-mockups/03B_number_line.png` | Phiến đá, trục và hành động nhảy | Không crop đá/avatar; số trên đá runtime. |
| 03C | `docs/ui-mockups/03C_compare_balance.jpg`; chỉ tham khảo `golden_ref_props_discrete.jpg` nếu file tồn tại | Cân/props/perspective | Không crop cân/táo/Nene. |
| 03D | `docs/ui-mockups/03D_sorting_eggs.png` | Trứng/tổ/cách sắp xếp | Không crop trứng/tổ/actor; không bake dãy số. |
| 03E | `docs/ui-mockups/03E_missing_number.png` | Tile, socket, mechanic | Không crop tile/socket; số là runtime. |
| 03F | `docs/ui-mockups/03F_puzzle_gate.png` | Cổng, shape và target | Không crop cổng/hình. |
| 03G | `docs/ui-mockups/03G_friendly_boss.png` | Boss/obstacle/mood | Không crop boss/actor. |
| 04 | `docs/ui-mockups/04_victory_screen.png`; `golden_ref_props_discrete.jpg` chỉ nếu tồn tại | Rương/sao/quà, mood/bố cục | Không crop actor/chest/star; không bake điểm/số sao/chữ. |
| 04B | `docs/ui-mockups/04B_summary_retry.png` | Summary/3 mức/retry | Không bake điểm, câu sai, biểu đồ hoặc chữ. |
| 05 | `docs/ui-mockups/05_remediation_quest.png` | Hòm thư, thư, quest mood | Không crop prop/actor; không bake câu hỏi/nội dung quest. |
| 06 | `docs/ui-mockups/06_closet.png` + Phụ lục K/model hero đã duyệt | Closet props, try-on, bố cục; Appendix K quyết định identity/outfit gốc | Không lấy/crop avatar hoặc vẽ outfit lên screenshot. |
| 07 | `docs/ui-mockups/07_adventure_journal.png` + model hero đã duyệt | Journal props/layout; identity actor lấy từ model đã duyệt | Không crop sổ/actor; không bake profile/chart. |
| 08 | `docs/ui-mockups/08_family_settings.png` | Chất liệu/panel/icon placement | Không crop panel/icon/text. |
| 18 | `docs/ui-mockups/18_pause_controls.png` | Pause panel/control layout | Không crop panel/slider/game scene. |
| 20B | `docs/ui-mockups/20B_offline_state.png` | Offline/sync state, palette | Không crop icon/bird/actor. |
| 20C | **`docs/ui-mockups/20C_audio_or_asset_fallback.png`** | Trạng thái audio/asset fallback vừa được bổ sung; palette/mood/component intent | Không crop Nene/icon/UI. |
| 20D | `docs/ui-mockups/20D_expired_session.png` | Session-expired state/key/notice | Không crop key/modal/text. |

Tham chiếu dùng xuyên suốt: `docs/art-bible.md` và `.agents/skills/chibi-art-director/SKILL.md` là chuẩn style/palette; `.agents/skills/create-game-assets/SKILL.md` là chuẩn asset isolation/output. Các screen mockup chỉ dẫn bố cục/màu/prop, không override art bible hay đặc tả ID trong Phụ lục K.

**Tình trạng ảnh tham chiếu:** hiện có screen refs cho đủ 22 mã trên, gồm 20C; `CS_character_reference_sheet.png` là sheet tham chiếu, không tính là màn. Tên `01_player_character_select.jpg` và `golden_ref_*.jpg` được nhắc trong một số tài liệu cũ nhưng không thấy trong thư mục hiện tại; chỉ dùng `golden_ref_props_discrete.jpg` nếu file đó thực sự có mặt, nếu không thì bỏ qua và dùng Art Bible.

Mỗi job bên dưới sinh prop/layer riêng; actor và FX dùng chung phải lấy theo ID ở Mục 5/7, không sinh lại. Đặt ID job vào manifest và lưu sidecar prompt ngay cạnh file.

| Màn | Job ID và file cần tạo | Prompt riêng (thêm Global Style Anchor/Negative) |
|---|---|---|
| 00A | HOME-* layers; NENE-*; UI-WOODEN-SIGN-AND-CTA; HOME-LEAF-ATLAS | **Tham chiếu:** `00A_home_landing.png` + Nene sheet + hero lineup 01. Dùng các prompt ở Mục 5–7; nhóm nhân vật nền/foreground phải là các model riêng được liệt kê ở HERO-SCREEN-CONSUMERS. Background sạch không chứa Nene, nhân vật, bảng/CTA/title/text. |
| 00B | AUTH-KEY: props/auth/nene-key.png; GOOGLE-MARK | Tạo riêng chìa khóa gỗ 2D nhỏ thân thiện, có vùng bắt sáng riêng cho animation; Google mark giữ nguyên chính xác brand colors/shape, không phong cách hóa sai logo. Nền alpha, không chữ ngoài mark. Modal và loading/error component không bake thành một màn ảnh. |
| 01 | SELECT-CARD-STATES: props/character-select/card-frame-*.png | Tạo card frame gỗ/lá ba state default/selected/disabled với đúng cùng kích thước/anchor; mỗi file độc lập alpha. Không nhân vật hoặc chữ trong frame; 12 avatar lấy model/pose ở Mục 5. |
| 02 | MAP-REGION-LANDMARKS + MAP-NODES: `props/map/region-forest-active.png`, landmarks cho đủ 5 vùng locked, `node-open.png`, `node-locked.png`; MAP-MAILBOX; MAP-BAG | Bảo đảm Phase 1 có đủ sáu landmark vùng Lớp 1. Rừng Số Học dùng màu đầy đủ/active; 5 vùng còn lại là các landmark riêng cùng hình nhưng phủ màu xám/giảm bão hòa/khóa bằng layer hoặc tint runtime, không bake thành screenshot. Không cho node khóa có animation gọi mời/hover/click-to-play; có thể có ambient môi trường rất nhẹ. Nền alpha, cùng tỉ lệ/anchor để Phase 3 có thể bật màu và animation vùng mà không thay kiến trúc map. Không tạo cả bản đồ hoàn chỉnh. |
| 03 | APPLE-FAMILY: props/fruit/apple-red.png + apple-counted-state.png | Tạo một quả táo đỏ storybook, thân đầy đặn, cuống/lá rõ, alpha; thêm một variant counted chỉ đổi dấu đã đếm nhỏ, không thêm số/chữ. Cùng silhouette để tween squash có kiểm soát. |
| 03A | BASKET: props/game/basket.png; DROPZONE: props/game/dropzone-basket.png | Tạo một giỏ đan có miệng rõ, đủ chỗ nhận token; job dropzone riêng cùng hình có trạng thái nhận hợp lệ dịu. Nền alpha, không táo/số/text nếu chúng được render riêng. |
| 03B | NUMBER-LINE-NODES: props/game/stone-node.png, stone-land-frames.png | Tạo phiến đá tròn dễ đáp chân; strip riêng 3 frame compress/settle, cùng anchor và alpha. Không sinh nhân vật hay số trên đá. |
| 03C | BALANCE-PARTS: props/game/balance-base.png, beam.png, pan.png, weight.png; MATH-SIGNS | Tạo từng bộ phận cân gỗ nhỏ và các dấu toán >, <, = riêng, cùng góc nhìn/scale; cân beam phải pivot được tại điểm giữa. Nền alpha, không chữ khác. |
| 03D | EGG-FAMILY: props/game/egg.png; NEST: props/game/nest.png | Tạo trứng/sắp xếp có silhouette rõ, mỗi đối tượng riêng; nest open/receiving là prop riêng. Không số/dãy câu hỏi baked-in. |
| 03E | NUMBER-TILE: props/game/number-tile-blank.png; NUMBER-SOCKET | Tạo tile gỗ trống và socket có tâm đặt rõ; không ký tự/số. Số do game render; alpha thật. |
| 03F | GATE: props/game/puzzle-gate-left.png, gate-right.png, gate-closed-overlay.png; SHAPE-FAMILY | Tạo hai cánh cổng đối xứng mở sang hai bên, các shape circle/square/triangle riêng và socket silhouette tương ứng. Cùng scale/pivot, alpha. Không tạo ảnh cổng/shape dính nền. |
| 03G | BOSS-BEAR: characters/boss/bear-model-reference.png, bear-idle-strip.png, bear-worried.png, bear-smile.png, bear-offer-badge.png; OBSTACLE-STATE | Tạo boss gấu tròn, thân thiện, không đáng sợ; model riêng, strip idle và mỗi biểu cảm/pose riêng, nhất quán mặt/tỷ lệ. Chướng ngại blocked/cleared là hai layer riêng. Không crop boss mockup. |
| 04 | CHEST: props/reward/chest-closed.png + chest-open-strip.png; BANNER; ACORN-REWARD | Rương nhỏ bằng gỗ có nắp mở thấy rõ, banner trống và quả sồi thưởng tách file; strip rương 4 frame cùng bản lề/pivot. Không số sao/điểm/caption bake-in. |
| 04B | SUMMARY-ROWS: props/summary/row.png, progress-track.png, retry-icon.png | Tạo row giấy/gỗ và track trống, icon retry riêng; kích thước dễ xếp dọc; dữ liệu/điểm render runtime. Huy hiệu dùng COMMON-RANK-BADGES. |
| 05 | QUEST-MAILBOX: props/quest/mailbox-closed.png, mailbox-open.png; LETTER: letter-closed.png, letter-unroll-strip.png; QUEST-BASKET | Hòm thư truyện rừng và thư mở cuộn có các layer/frame riêng; pose shape rõ để animate. Không chữ/nội dung nhiệm vụ trong ảnh. |
| 06 | CLOSET-ITEMS: mỗi quần áo/phụ kiện một PNG layer riêng theo từng hero; PEDESTAL | Tạo từng trang phục/phụ kiện theo đúng model reference của avatar tương ứng, alpha, khớp vị trí layer trên đầu/thân/tay; không đổi mặt/tóc cơ thể. Bục riêng. Không tạo outfit sheet ghép lên screenshot. |
| 07 | JOURNAL: props/journal/cover.png, page.png, page-turn-strip.png, corner.png | Tạo bìa sổ và trang riêng; page-turn strip 4 frame đồng nhất để lật trang ngắn. Không tên, số phút, biểu đồ hoặc chữ in sẵn. |
| 08 | SETTINGS-TOGGLE: props/settings/toggle-track.png, toggle-knob.png; SETTINGS-ICONS | Tạo track và núm toggle riêng có cùng kích thước fit; icon âm lượng/chuyển động/tài khoản là từng PNG riêng; trạng thái render bằng component. |
| 18 | PAUSE: props/pause/panel.png, leaf-button.png, slider-track.png, slider-knob.png | Tạo panel giấy, nút lá, track và knob riêng, alpha; không chứa text/menu labels hoặc gameplay nền. |
| 20B | OFFLINE: props/status/offline-mail.png, courier-bird-strip.png, sync-state-icons.png | Tạo icon mất mạng và chim đưa thư hiền, strip idle rất nhẹ; các state lưu cục bộ/đang sync/đã sync phải phân biệt nhưng không nhấp nháy. |
| 20C | AUDIO-FALLBACK: props/status/audio-off.png, caption-hint-mark.png | **Tham chiếu:** `20C_audio_or_asset_fallback.png`. Tạo icon loa tắt và dấu gợi ý trực quan thành hai asset riêng; tĩnh, ấm, không nhấp nháy. Nene `quiet-help` tái dùng actor ở Mục 5. |
| 20D | SESSION-KEY: props/status/dusty-key.png, clean-key.png, key-wipe-strip.png | Tạo chìa khóa bụi và chìa sạch cùng một model/anchor; strip lau bụi ngắn; modal/loading tái dùng component, không sinh credential/secret. |

## 9. Prompt cập nhật về sau

Khi thay đổi animation hoặc yêu cầu một màn:

1. Sửa block screen tương ứng trong `03-client-ui-animation.md` và block/job tương ứng tại đây; không chỉ sửa một nơi.
2. Nếu ảnh đã sinh cần đổi, sửa sidecar prompt cạnh file và tăng version prompt; ghi rõ thay đổi gì, lý do và những màn tiêu thụ asset.
3. Nếu asset dùng chung thay đổi (Nene/avatar/apple/star/button), kiểm tra mọi screen consumer trong manifest và cập nhật tất cả mapping.
4. Không tự regenerate trước khi prompt mới được lưu. Không xóa bản đã duyệt; ghi asset v2 và giữ lineage.
5. Sau khi sinh, kiểm tra tất cả screen consumers để tránh khác style, anchor hoặc crop. Cập nhật trạng thái manifest và preview.

## 10. Thứ tự ưu tiên sinh

Catalog này phục vụ hai chặng theo đúng thứ tự; **không làm code UI xen vào chặng tạo asset**.

### Phase 1A — Tạo và duyệt asset trước

1. Đọc project docs/skills và kiểm tra ảnh thật trong workspace; Antigravity đã có project thì mở trực tiếp đúng ảnh trong repo theo Mục 1A/8A, không tải thủ công toàn bộ ảnh và không nạp tất cả mockup cùng lúc.
2. Hoàn tất inventory asset-to-animation cho đủ 22 màn từ Brief/Full Screen Flow. Chốt manifest trước khi generate, gồm asset ID, prompt ID, file đầu ra, mockup tham chiếu, consumer screen, animation state/frame, dimensions/anchor, status.
3. Tạo batch duyệt style gồm Nene model + một avatar model độc lập trước. Founder duyệt mức style/độ khác biệt; sau khi được duyệt, dùng các model đó làm chuẩn và generate tiếp. Không dùng lượt sample để thay thế phần còn lại.
4. Generate theo batch nhỏ và theo dependencies: Nene; 12 model avatar riêng; pose/animation cần có cho **mỗi một trong 12 avatar** theo HERO-SCREEN-CONSUMERS; home parallax layers; shared props/UI/FX; cuối cùng asset riêng theo màn 00B, 01, 02, 03–03G, 04, 04B, 05–08, 18, 20B–20D. Dùng skill art/asset/animation phù hợp.
5. Mỗi file đầu ra có `.prompt.md` nguyên văn và manifest entry. Review riêng silhouette/identity/style/alpha/crop/frame continuity và render-size; reject mẫu trùng avatar. Không cắt mockup, không thay thiếu hụt bằng SVG/procedural placeholder hoặc ảnh tĩnh bị bóp/di chuyển giả làm animation.
6. Trước khi qua Phase 1B, chạy coverage audit: 22/22 màn đã map; mọi animation trong storyboard có asset/frames thật hoặc là component tween rõ ràng; 12 hero IDs nạp được và có các state cần cho consumer; không có references bị khai sai/thiếu. Founder duyệt asset pack hoàn chỉnh. Nếu còn thiếu, tiếp tục 1A, không code UI.

### Phase 1B — Dựng full Phase 1 bằng asset đã duyệt

Chỉ sau khi Phase 1A qua cổng duyệt, dùng manifest và generated assets đã duyệt làm nguồn đầu vào để triển khai đủ 22 màn client. Tạo component/runtime state/data binding theo `03-client-ui-animation.md`; không tái sử dụng screen mockup làm texture nền toàn màn và không quay lại asset crop cũ. Mỗi animation của từng màn phải dùng asset/state/frame được map rõ; interaction (mouse/touch/keyboard focus), đúng/sai, reduced motion, chuyển cảnh, responsive phone/tablet/desktop và nội dung dynamic phải được triển khai, không chỉ ghi trong báo cáo. Code theo lát cắt kỹ thuật nhưng hoàn tất toàn bộ danh sách Phase 1 trước khi báo done.

Các batch đầu tiên nên là Nene và một hero để kiểm tra art direction; sau cổng duyệt đó, tiếp tục cho tới khi toàn bộ asset inventory đạt coverage, không dừng ở mẫu thử.

## 11. Prompt điều phối Antigravity — Phase 1 assets rồi full implementation

Prompt dưới đây có thể gửi nguyên khối cho Antigravity khi mở repository:

```text
Hãy thực hiện lại Phase 1 theo đúng thứ tự: trước hết tạo, lưu và duyệt toàn bộ generated assets; chỉ sau khi asset pack hoàn chỉnh được Founder chấp thuận mới triển khai full Phase 1 UI/code bằng chính assets đó. Không dừng ở audit, kế hoạch, prompt hoặc một màn demo.

Đọc trực tiếp trong project, theo thứ tự:
1. AGENTS.md và router/AGENTS.md nếu phạm vi cần đến.
2. docs/phases/phase-01-mvp-client/03-client-ui-animation.md — hợp đồng hành vi, animation, responsive layout và nghiệm thu từng màn.
3. docs/FULL_SCREEN_FLOW.md — lấy đủ mã màn, luồng và state.
4. docs/MASTER_PLAN.md — nguồn yêu cầu sản phẩm và identity của 12 avatar, nhất là Phụ lục K.
5. docs/art-bible.md, .agents/skills/chibi-art-director/SKILL.md, .agents/skills/create-game-assets/SKILL.md; khi làm Phaser animation/input/scenes/assets thì đọc thêm skills phù hợp trong .agents/skills/.
6. docs/ui-mockups/README.md và chỉ các ảnh mockup/reference được chỉ định theo job trong docs/phases/phase-01-mvp-client/02-asset-generation.md. Project đã mở; tự đọc đúng file local, không yêu cầu Founder upload từng ảnh nếu workspace truy cập được.
7. Toàn bộ docs/phases/phase-01-mvp-client/02-asset-generation.md, gồm prompt, reference map, consumer map 12 avatar, sidecar và phase gates.
8. Kiểm tra code/assets hiện tại trong apps/game để bảo toàn phần cần giữ và không tái dùng UI/assets cũ đã bị Founder từ chối.

GIAI ĐOẠN 1A — ASSET FIRST, CHƯA VIẾT UI CODE
- Audit đủ 22 màn: screen, actor/prop/background/component, animation state, asset ID/file, prompt ID, reference image, consumer screen và tình trạng.
- Xác minh các file reference thật trong docs/ui-mockups. Mockup 20C hiện có tại docs/ui-mockups/20C_audio_or_asset_fallback.png. Mockup chỉ tham khảo bố cục/style/màu/chất liệu; tuyệt đối không crop/trace/tách nhân vật, prop, UI hoặc animate ảnh cắt ra.
- Hoàn tất manifest trước khi generate. Generate theo batch nhỏ: đầu tiên Nene model và một hero model để Founder kiểm tra art direction; nhận góp ý rồi khóa prompt/style và tiếp tục toàn bộ inventory. Không coi batch mẫu là xong.
- Tạo riêng 12 avatar theo ID và đặc điểm từng người trong Phụ lục K. Không tái dùng một model đổi màu, không gộp 12 nhân vật thành một sheet để crop. Sau khi mỗi model được duyệt, sinh riêng các pose/animation state được HERO-SCREEN-CONSUMERS yêu cầu cho từng hero, vì bất kỳ chosenAvatarId nào cũng có thể xuất hiện cùng Nene xuyên suốt các màn.
- Tạo riêng các layer background, actors, props, tokens, UI plates và FX. Mỗi file có prompt sidecar nguyên văn `.prompt.md`, asset ID/provenance, dimensions, anchor, frame count/animation key, mockup reference + vai trò và consumer screens; cập nhật asset-manifest.json.
- Dùng công cụ image generation thực sự có trong Antigravity. Nếu công cụ không khả dụng/không thể xuất định dạng cần thiết, ghi blocker và hoàn tất việc độc lập; không thay bằng crop mockup, SVG, procedural placeholder, hoặc tuyên bố asset đã sinh khi chưa có file.
- Review từng batch ở kích thước thực: nhận dạng, độ khác biệt 12 avatar, style consistency, alpha/crop, frame alignment, animation readability. Chỉ đưa asset đạt review vào `approved`; giữ rejected variants và lý do trong provenance.
- Coverage gate trước code: 22/22 screen assets có mapping; mọi storyboard animation map tới asset/state/frame hoặc tween/component được chỉ định; 12 hero đã có state cần dùng; 20C map đúng. Báo cáo inventory, thiếu hụt và trình Founder duyệt asset pack hoàn chỉnh. Chưa được viết/chỉnh UI code trước điểm này.

GIAI ĐOẠN 1B — FULL PHASE 1 UI TỪ ASSETS ĐÃ DUYỆT
- Chỉ bắt đầu khi Founder duyệt asset pack hoàn chỉnh. Dùng manifest làm nguồn asset; triển khai lại toàn bộ 22 màn theo brief và Full Screen Flow trong apps/game.
- Tách scene/components/data: background có thể tĩnh/layered; nhân vật, prop, token, nút, chữ, câu hỏi, điểm và feedback là thành phần độc lập. Thay câu hỏi cùng mechanic bằng data/blueprint, không sửa art/background.
- Thực hiện đúng animation/interaction từng màn: idle, mouse-near/hover/focus, click/touch, drag-drop, success/failure, reward, retry, transition. Dùng sprite frames đã tạo cho actor/pose; tween cho component phù hợp; không mô phỏng animation nhân vật bằng rung/scale ảnh tĩnh.
- Load đúng một avatar theo chosenAvatarId và giữ identity liên tục cùng Nene ở mọi màn cần actor. Không hardcode Bé Bo. Không bỏ màn/animation vì triển khai theo lát cắt.
- Hoàn tất, chạy kiểm tra phù hợp của repo và mở game trên browser để review toàn bộ flow; báo mã màn chạy thật, asset-animation mapping, kết quả kiểm tra và blocker. Không tuyên bố hoàn thành phần chưa chạy/xem.

Phạm vi chỉ là Phase 1 client UI/assets theo quyết định đã chốt. Giữ nguyên backend/auth/API, schema/dữ liệu và Phase 2 CMS/OCR; không tự thay đổi kiến trúc hoặc xóa nội dung không liên quan.
```

Màn nào chưa có đủ generated asset và prompt sidecar thì ghi là chưa hoàn tất, không thay bằng crop tạm rồi đánh dấu done.
