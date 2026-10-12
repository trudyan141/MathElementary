# Phase 1 — Asset Generation Prompt Catalog

Scope hiện hành Founder12/10/2026: cả12bạn chọn được, dùng canonical model/action đã generate và derivative chọn bạn nhỏ; baseline3selectable/9locked dưới đây là scope nghiệm thu MVP lịch sử. Fit phụ kiện9bạn mở rộng vẫn có gate riêng. Owner: [character-asset-family.md](character-asset-family.md).


> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

> Đây là nguồn prompt cho asset Phase 1. Mockup chỉ tham khảo style, palette, chất liệu, bố cục và khoảng trống; **không phải chuẩn để sao chép từng hình ảnh**. Chuẩn runtime là Art Bible + identity/model asset đã duyệt + asset manifest dùng chung. Lập registry toàn phase và duyệt phần nền tảng tối thiểu cho consumer đầu tiên; sau đó, với từng màn hình, chỉ tạo asset còn thiếu, dựng màn đó, chạy và nghiệm thu rồi mới chuyển tiếp. Không cần tạo toàn bộ assets trước khi code.

Phạm vi mở rộng asset chín bạn theo yêu cầu mới: [bộ family nhân vật](character-asset-family.md). Scope MVP phía trên là baseline về quyền chọn; không còn là lệnh cấm tạo asset mở rộng.

## 1. Cách dùng catalog

1. Khi làm trong repo, đọc `docs/art-bible.md`, `.agents/skills/chibi-art-director/SKILL.md`, `.agents/skills/create-game-assets/SKILL.md`, `docs/MASTER_PLAN.md` (đặc biệt Phụ lục K), `docs/FULL_SCREEN_FLOW.md`, và `docs/phases/phase-01-mvp-client/03-client-ui-animation.md`.
2. Trước mỗi job, kiểm tra Art Bible, manifest shared tại `apps/game/public/assets/shared/asset-manifest.json` (nếu đã có), manifest Phase 1 và sidecar của asset family liên quan. Tái sử dụng canonical `assetId` đã duyệt trước khi tính tạo mới.
3. Mở mockup liên quan trong **Bảng chỉ dẫn ảnh tham chiếu ở Mục 1A** chỉ để hiểu style/layout/mood/negative space. Các mockup được tạo độc lập có thể vẽ cùng avatar frame, nút, nhân vật, token hoặc background khác nhau; các khác biệt đó **không** tạo lý do nhân bản asset. Art Bible + approved identity + canonical family manifest là chuẩn; mockup không override nhận dạng, tỉ lệ, anchor, palette hoặc component state.
4. Tạo từng job riêng theo mã bên dưới. Không yêu cầu công cụ tạo nguyên màn game rồi crop. Một job chỉ tạo một nhân vật/model, một prop/layer, hoặc một strip/atlas của **cùng một đối tượng/cùng họ hạt**. Chỉ nhiều frame của cùng actor đang làm cùng một action mới được sinh chung thành strip.
5. **Nền tảng dùng chung theo consumer đầu tiên:** plan Nene và 12 avatar thành 13 model identity riêng; chốt canonical family cho avatar frame, common controls, sao/sồi và prop/token thực sự dùng ở nhiều màn. Generate/duyệt model và family khi màn đầu tiên cần; `00C` chỉ cần boot/Nene tối thiểu, `01` cần đủ 3 model/pose chọn MVP và 9 thẻ khóa. Không sinh trước cả bộ 13 model/animation để bắt đầu loading/landing. Mỗi family có một `assetId`, kích thước/camera/anchor/baseline/palette/state naming và prompt lineage chuẩn. Màn nào cần dùng lại phải gọi đúng asset ID/file đã duyệt. Sinh pose/animation mới theo từng lát màn, dựa trên model identity đã duyệt; không cần sinh trước mọi pose cho mọi màn.
6. Copy prompt theo **Mẫu gói gửi công cụ ngoài repo** bên dưới. Gắn đúng ảnh tham chiếu được nêu ở Mục 1A/8A và ghi vai trò `style/layout only`, `identity only` hoặc `approved model identity only`. Không ghi chung chung “dùng ảnh tham chiếu” mà không nói file nào và dùng để làm gì.
7. Lưu asset dùng chung Phase 1–3 tại `apps/game/public/assets/shared/` và đăng ký một lần trong `apps/game/public/assets/shared/asset-manifest.json`. Asset riêng Phase 1 nằm dưới `apps/game/public/assets/phase1/`. Manifest Phase 1/3 tham chiếu canonical `assetId` + path cho asset dùng chung; không copy/đổi tên thành bản phase riêng. Lưu prompt sidecar cạnh output; manifest Phase 1 tại `apps/game/public/assets/phase1/asset-manifest.json`.
8. For each approved screen inventory, check whether mobile needs a different crop, scale, orientation, framing, or UI-safe background composition. Generate a separate asset variant only when it materially improves phone readability/composition or animation; preserve the same character identity, palette, baseline/anchors, and transparent-layer rules. Record viewport consumers and responsive variants in the manifest and prompt sidecars.
9. Lưu cả ảnh nguồn/strip, frames đã chuẩn hóa, preview sprite sheet/GIF và metadata. Không xóa prompt hay ảnh nguồn khi cập nhật.
10. Không overwrite asset đã duyệt. Khi sửa, tạo phiên bản mới; cập nhật trạng thái manifest và giữ bản cũ để so sánh.

### 1A. Bản đồ ảnh tham chiếu — phải mở trước khi generate

| Mục đích/job | Ảnh phải mở | Dùng ảnh để tham khảo | Không được làm |
|---|---|---|---|
| Style chung, nét viền/màu/chất liệu | `docs/art-bible.md`; `docs/ui-mockups/00A_home_landing.png`; `docs/ui-mockups/CS_character_reference_sheet.png` | Art Bible là chuẩn palette/nét; 00A và character sheet giúp nhận diện chất tranh hiện tại. | Không chép/cắt hình cụ thể từ ảnh. |
| Nene design/style reference | `docs/ui-mockups/CS_character_reference_sheet.png`; nếu có thì dùng thêm model Nene đã generate và duyệt | Sheet chỉ gợi design/style; đặc tả Nene và approved model quyết định màu lông, mõm/ngực, mắt, đuôi, vòng cổ. | Không biến sheet thành sprite/strip bằng cách cắt ô. |
| Nhận dạng và độ đa dạng 12 avatar | `docs/ui-mockups/01_character_select.png` **cùng** mô tả từng ID ở `docs/MASTER_PLAN.md` Phụ lục K; model reference riêng của chính avatar sau khi duyệt | Ảnh 01 chỉ gợi ý nhóm nhân vật, độ phong phú và style. Phụ lục K quyết định identity/đặc điểm. Model được duyệt khóa identity cho animation về sau. | Không tái tạo nguyên lưới 12 ô, không dùng một model đổi màu, không lấy crop nhân vật trong ảnh 01. |
| Landing và hero chung | `docs/ui-mockups/00A_home_landing.png`; Nene identity theo character sheet; bé nào xuất hiện theo 01 + Phụ lục K | Bố cục cổng rừng, tông màu, nhóm nhân vật xuất hiện. | Không bake bảng/chữ/nút/nhân vật vào background; không lấy ảnh toàn màn làm runtime. |
| Loading đầu game | `docs/ui-mockups/00C_loading.png` | Layout rừng, track/fill, bảng và vị trí actor/FX; dữ liệu progress và bé mẫu chỉ minh họa. | Không bake UI/actor/progress vào nền; không dùng full screenshot. |
| Xác thực | `docs/ui-mockups/00B_google_auth.png` | Chất liệu khung auth/prop khóa và bố cục tham khảo. Google mark phải theo brand asset chính thức, không theo biến thể vẽ lại trong mockup. | Không copy nguyên modal/text/nút. |
| Bản đồ | `docs/ui-mockups/02_world_map.png` | Cấu trúc sáu vùng đất Lớp 1, vị trí landmark và mây khóa; overview không có level path/nodes. Rừng Số Học là vùng duy nhất active trong Phase 1; năm vùng còn lại phải hiện rõ nhưng gray/locked. Actor vẫn là avatar được chọn + Nene. | Không dùng map screenshot làm background phẳng nếu có thành phần cần tương tác; không làm 5 vùng khóa trông như nút active hoặc cho phép đi vào gameplay. |
| Gameplay theo từng mechanic | Mỗi job dùng ảnh đúng mã: `03_tap_and_count.png`, `03A_drag_and_drop.png`, `03B_number_line.png`, `03C_compare_balance.jpg`, `03D_sorting_eggs.png`, `03E_missing_number.png`, `03F_puzzle_gate.png`, `03G_friendly_boss.png` | Chỉ học hình dáng tổng thể, prop, palette, chất liệu và cách đọc mechanic. Prompt/blueprint quyết định các đối tượng rời cần tạo. | Không crop actor/token/prop từ screenshot; không bake số, câu hỏi hoặc đáp án vào prop. |
| Victory, summary, remediation | `04_victory_screen.png`, `04B_summary_retry.png`, `05_remediation_quest.png` | Xác định rương/sao, bố cục summary, thư/quest và ngôn ngữ biểu cảm. | Không bake điểm/thưởng/câu chữ vào ảnh. |
| Closet, journal, family settings, pause | `06_closet.png`, `07_adventure_journal.png`, `08_family_settings.png`, `18_pause_controls.png` | Tham khảo vật liệu, prop, bố cục và affordance. | Không lấy panel/slider/text từ screenshot để làm asset hoặc UI phẳng. |
| Trạng thái hệ thống | `20B_offline_state.png`, `20C_audio_or_asset_fallback.png`, `20D_expired_session.png` | Mỗi ảnh là layout/mood reference cho đúng trạng thái; dùng Art Bible làm chuẩn style. | Không crop icon/actor/UI từ ảnh tham chiếu. |

**Tình trạng tham chiếu:** `docs/ui-mockups/` có 25 ảnh màn cho 23 mã (02 có thêm hai path compositions), gồm `20C_audio_or_asset_fallback.png`, và `CS_character_reference_sheet.png` làm sheet tham chiếu riêng. Một số tên cũ như `01_player_character_select.jpg`/`golden_ref_*.jpg` được nhắc trong Art Bible/Master Plan nhưng có thể không tồn tại trong folder hiện tại; trước khi dùng phải xác minh file thật. Không yêu cầu công cụ ảnh mở được các đường dẫn nội bộ.

### Quy tắc canonical asset cho mọi mockup, màn hình và phase

Trước mỗi batch, duy trì family registry gồm `assetId`, canonical file path, scope (`shared`, `region`, `screen`), Phase 1/3 consumers, nguồn nhận dạng/style, kích thước/camera/anchor/baseline, palette, state variants, responsive variants, prompt lineage và review status.

- **Một bản chuẩn cho thứ dùng chung:** Nene, từng avatar trong 12 nhân vật, khung avatar, common buttons/controls, sao/sồi và token/props tái sử dụng chỉ có một canonical family. Các state/frame trong family dùng cùng dimensions, camera, anchor/pivot, outline/palette và naming convention. Không tạo một avatar frame/button khác theo mỗi mockup.
- **Identity và animation:** đặc tả Nene/Phụ lục K định nghĩa identity; character sheet chỉ tham khảo design/style; model reference đã duyệt của từng nhân vật là nguồn identity cho các pose. Nếu nhiều avatar cần cùng animation, tạo output riêng cho từng avatar theo cùng frame size/baseline/timing; nếu cùng Nene state được dùng ở nhiều màn, cùng một animation asset được tái sử dụng.
- **Background có thể generate mới:** không buộc giống pixel/chi tiết mockup; giữ style, setting, hierarchy và vùng trống cần cho interaction/animation.
- **Background dùng chung có điều kiện:** share layer/background chỉ khi consumer ở cùng địa điểm, camera và bối cảnh hình ảnh. Cùng phong cách không đồng nghĩa cùng background. Khi cần cùng một địa điểm ở portrait/landscape, dùng responsive composition thuộc cùng family/lineage; nếu không thể dùng chung bố cục thì tạo variant mới, giữ palette, material, perspective và scene identity. World overview sáu vùng và path bên trong vùng là hai context riêng, không lấy nền này thay nền kia.
- **Tôn trọng state runtime:** landmark/prop dùng chung giữ canonical art; trạng thái khóa/active/completed thường do tint, overlay, frame hoặc data runtime điều khiển. Chỉ generate art state riêng khi storyboard/manifest chỉ rõ lý do.
- **Quy trình chọn tham chiếu:** kiểm tra mọi mockup consumer liên quan trước khi prompt, nhưng không để hình vẽ khác nhau trong mockup quyết định phải có nhiều bản asset. Chuẩn asset do Art Bible + identity spec + family registry quyết định; mockup chỉ gợi style/layout.
- Review output cạnh asset siblings và tại kích thước runtime trên những consumer quan trọng. Reject nếu lệch identity, scale, camera, anchor, material, outline hoặc palette dù output khớp riêng một mockup.

### Screen `02`: hai view map cần hai bộ runtime asset riêng

`02_world_map.png` và các composition landscape/portrait của `02_region_level_path` là các mockup riêng, theo luồng `world-overview` → enter region → `region-level-path?regionId=...`. Path mockup chỉ là viewport sample, không phải path tổng thể và không khóa số level. Chúng thuộc design/reference baseline cho continuation hiện tại; production art/runtime vẫn review riêng từng màn. **Không cắt/crop/trace/slice/paste/tách nền hoặc tái dùng pixel từ mockup cũ/mới làm runtime asset.** Tạo runtime art mới theo asset prompts bên dưới.

| View | Runtime asset jobs bắt buộc | Quy tắc dữ liệu/tách layer |
|---|---|---|
| `02/world-overview` | `MAP-OVERVIEW-BG`: background/environment layers riêng; `MAP-REGION-LANDMARKS`: sáu landmark PNG trong suốt, mỗi vùng một file; `MAP-ENTER-PORTAL`: cổng/lối vào Rừng nếu storyboard cần; `MAP-GLOBAL-CONTROLS`: mailbox, bag, journal/profile controls độc lập. | Không tạo một ảnh runtime chứa cả bản đồ hoàn chỉnh. Landmark phải độc lập; Rừng render active, năm vùng khác grayscale/locked bằng tint/lock overlay runtime. Không vẽ level nodes hoặc số level trong overview. Text/tên vùng/tiến độ là data/UI riêng. |
| `02/region-level-path?regionId=number_forest` | `FOREST-PATH-BG`: environment/background riêng; modular/repeatable `PATH-TRAIL-SEGMENTS`; `LEVEL-NODE-FRAMES`: reusable `locked/available/current/completed` node components; independent `BOSS-FLAG`; avatar marker/Nene; `REGION-ENTER-MOTION` nếu cần pose mới. | Renderer tạo node theo số level trong catalog, nối tiếp trail segments và cuộn/pan nội dung; không hard-code 10/12 node hoặc node cuối. Stars/number/order/state lấy từ data. Chỉ node có `isBoss: true` nhận cờ nhỏ; node dùng frame chuẩn. Phase 1 hiện có 10 entries và Phase 3 hiện được phân bổ 10/12/12/10/10/10, nhưng đây là content counts hiện tại, không phải giới hạn UI. |

#### Copy-ready runtime asset prompts cho map `02`

**MAP-OVERVIEW-BG — background layers, không landmark/UI:**

> Tạo các layer background raster mới cho runtime map overview của Math for Kids theo Art Bible đã được cung cấp. Dùng `docs/ui-mockups/02_world_map.png` chỉ để tham khảo bố cục tổng quan đã duyệt, `docs/art-bible.md` và `docs/ui-mockups/00A_home_landing.png` để tham khảo phong cách/màu/chất liệu. Không crop, trace, paste, repaint-over hoặc trích pixel từ bất kỳ mockup nào. Tạo riêng far/mid/foreground environment layers có cùng canvas, phối cảnh và anchor để ghép bằng code. Đây là môi trường nền: không vẽ sáu landmark vùng, level nodes, Nene/avatar, chữ, biển tên, nút, lock, progress, UI hay đáp án. Chừa negative space để runtime đặt sáu landmark PNG độc lập. Không xuất một screenshot game hoàn chỉnh.

**MAP-REGION-LANDMARKS — mỗi job chỉ tạo một vùng:**

> Tạo một landmark độc lập cho vùng `[REGION_ID / TÊN VÙNG]` của bản đồ world overview. Tạo mới từ mô tả Art Bible và prompt bằng chữ; `docs/ui-mockups/02_world_map.png` chỉ là tham khảo scale/vị trí/style, tuyệt đối không lấy/cắt/tracing hình vùng từ mockup. Xuất một PNG alpha trong suốt, silhouette rõ khi thu nhỏ, không chữ, không level node, không khóa, không nhân vật hoặc background. Landmark geometry/anchor phải tương thích với các vùng khác trong cùng bản đồ. Phase 1: giữ landmark Rừng Số Học màu active; năm landmark còn lại dùng cùng asset identity và trạng thái khóa/grayscale do runtime thể hiện. Dùng một asset mỗi vùng, không tạo bản screenshot đủ sáu vùng.

**FOREST-PATH-BG + LEVEL-NODE-FRAMES — tách environment khỏi node UI:**

**Bắt buộc khi tạo/review nền path — Founder 02/10/2026:** Theo [shared workflow §6](../shared-asset-screen-workflow.md#6-quy-chuẩn-background-bản-đồ-đảo-vô-tận-seamless-horizontal-loop--virtual-culling), `forest-path-panoramic.png` (`02_forest_path_panoramic_bg`, file `apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png`) và mọi layer nền path phải là tile **seamless horizontal infinity**. Admin có thể thêm màn/gắn placement làm path dài hơn; không giới hạn nền theo 10 màn seed. Reuse file hiện có chỉ sau khi kiểm tra nối ngang ít nhất 3 tile; lưu evidence và thông số lặp trong sidecar/manifest. Không kéo dãn ảnh theo tổng chiều dài path; render dùng 2–3 panel recycle và viewport culling. Đây là yêu cầu asset, chưa phải xác nhận PNG hiện tại đã qua review seamless.

> Yêu cầu bổ sung cho prompt path bên dưới: Generate an infinitely repeatable seamless horizontal environment tile, 2880×1080 for the Forest panoramic asset. Every tiled far/mid/foreground layer must have matching left/right terrain, horizon, colors and alpha. No baked start/end, boss, level nodes, characters or UI. The Admin-managed ordered placements can grow beyond the initial level count without regenerating or stretching the background. Keep trail segment horizontal endpoints and anchors compatible with repetition.

> Tạo runtime art riêng cho path map xuất hiện sau khi bé enter một region. Dùng mockup path landscape đã duyệt (phone portrait giữ rotate-state theo quyết định mới) chỉ để tham khảo bố cục sample, style và touch spacing; không crop, trace, paste hoặc trích pixel. Tạo nền region và các path-trail segment modular có điểm nối/anchor nhất quán để code có thể lặp/mở rộng theo số level bất kỳ, không có hard-coded đầu/cuối. Tạo node component thống nhất cho `locked`, `available`, `current`, `completed`; tạo cờ boss nhỏ độc lập, đặt lên node thường chỉ khi record có `isBoss: true`. Không tạo node boss cỡ lớn/skin riêng, không bake số/tên/stars/progress. Runtime sinh toàn bộ node và trạng thái từ data rồi scroll/pan camera theo nội dung. Mỗi layer/segment/node/flag là asset riêng có alpha/dimensions/anchor rõ; không ghép thành full-screen image.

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

Các output path tương đối ở Mục 5–8 phải resolve qua canonical registry: family dùng chung lưu dưới `apps/game/public/assets/shared/`, asset riêng phase dưới `phase1/`. Job ID không bắt buộc tạo texture ID mới. Nếu output family đã có thì reuse file/ID, không sinh lại hoặc copy vào thư mục của màn.

- Character/prop sprite: PNG có alpha trong suốt thật, không có viền matte trắng, silhouette trọn vẹn và khoảng an toàn quanh mép.
- Character animation strip: mỗi strip là một actor và một action; frame count/slot layout được nêu rõ; cùng frame size, facing, anchor/baseline, tỷ lệ và khoảng cách; chuyển động liền mạch ở frame đầu/cuối nếu là idle loop.
- Background layer: giữ cùng canvas 1920×1080 và cùng tọa độ phối cảnh; layer trong suốt cho clouds/trees/foreground, không bake actor/UI/text vào background. Nếu công cụ không thể tạo layer alpha chất lượng, tạo từng layer theo prompt riêng và kiểm tra chồng lớp trước khi dùng.
- File prompt sidecar phải ghi nguyên prompt đã gửi, asset ID, tên công cụ/model nếu biết, ảnh reference và vai trò, ngày, kích thước/frames, lựa chọn/rejected variants, người/agent review và các screen consumer.
- Mỗi job chỉ được đánh dấu reviewed sau khi xem ảnh ở 100%, kiểm tra alpha, crop, silhouette, style continuity, kích thước khi thu nhỏ và preview chuyển động.

## 5. Character generation — làm trước, dùng chung nhiều màn

### NENE-MODEL — tạo model reference mới

**Output:** apps/game/public/assets/shared/characters/nene/nene-model-reference.png và prompt sidecar.

**Prompt:** Tạo model reference toàn thân mới cho nhân vật Sóc Nene của game thiếu nhi Việt Nam. Nene là sóc nhỏ lông nâu hạt dẻ ấm, mõm và ngực màu kem, mắt tròn biểu cảm, má hồng, đuôi lớn cuộn mềm, vòng cổ lá xanh; tỷ lệ Chibi đầu lớn thân nhỏ, tay chân ngắn, đứng vững trên hai chân. Góc nhìn chính diện 3/4 nhẹ, pose trung tính thân thiện, toàn bộ silhouette thấy rõ, tay không che mặt, đuôi không bị cắt. Nền trong suốt. Tạo đúng một Nene; không thêm text, biểu đồ, pose turnaround, props hoặc nền. Dùng CS_character_reference_sheet.png chỉ làm tham khảo design/style, tuân theo đặc tả Nene bằng chữ, không cắt hay trace hình mẫu.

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

**Output:** apps/game/public/assets/shared/characters/heroes/<hero-id>/<hero-id>-model-reference.png.

**Prompt:** Dựa trên **đúng một** đặc tả avatar trong Phụ lục K của `docs/MASTER_PLAN.md` và ảnh `docs/ui-mockups/01_character_select.png` chỉ làm tham khảo chung về art style/độ đa dạng, tạo một model reference toàn thân riêng cho `<hero-id>`. Nhân vật phải nhận ra ngay là `<tên avatar>` nhờ các đặc điểm riêng ở Phụ lục K: `<dán nguyên đặc điểm nhận diện của ID này>`. Thiết kế khuôn mặt, tóc/mũ/tai/sừng, silhouette đầu-thân, trang phục, phụ kiện và cách phối màu riêng; tránh trùng bất kỳ avatar nào khác. Pose idle thân thiện, chính diện 3/4 nhẹ, tay/chân/phụ kiện nhìn rõ, đứng trên baseline chắc chắn, nền trong suốt. Tạo **một nhân vật duy nhất**, không tạo lưới chọn nhân vật, không thêm nhân vật phụ, không thêm text/props/nền. Không được lấy một model rồi đổi màu/đổi phụ kiện để giả thành avatar khác. Khi đã duyệt, dùng chính model reference này làm `approved model identity reference` cho toàn bộ pose/strip của avatar này; không dùng mockup 01 làm identity reference cho các pose.

> 💡 **Quyết định tối ưu hóa Phase 1 MVP (Phê duyệt bởi Founder):** Nhằm tối ưu hóa công sức và thời gian sinh asset mà vẫn đảm bảo trọn vẹn trải nghiệm gameplay, Phase 1 sẽ tập trung hoàn thiện trước **3 nhân vật Chibi cốt lõi**:
> 1. `chibi_bo_superman` — Bé Bo Siêu Nhân Tí Hon
> 2. `chibi_miu_cat` — Bé Miu Tai Mèo
> 3. `chibi_dino` — Bé Khủng Long Xanh Dino
> 
> **9 nhân vật còn lại** (`chibi_tho`, `chibi_gautruc`, `chibi_duahau`, `chibi_caodo`, `chibi_phihanhgia`, `chibi_phuthuy`, `chibi_cuubong`, `chibi_hovan`, `chibi_rongcon`) sẽ được hiển thị ở trạng thái **[Sắp ra mắt / Coming Soon]** tại Màn 01 với biểu tượng ổ khóa phép thuật Chibi viền nâu, và sẽ được mở khóa/bổ sung ở giai đoạn tiếp theo.

**Tạo riêng cho 3 ID cốt lõi Phase 1:** chibi_bo_superman, chibi_miu_cat, chibi_dino. Mỗi ID cần một lần generate độc lập và một review identity riêng. Không generate một tấm có nhiều nhân vật rồi crop. So sánh đủ 3 model cạnh nhau sau khi tạo; từ chối và generate lại model nào nhìn như cùng một nhân vật thay màu, trùng silhouette/mặt/tóc-trang phục, hoặc bỏ mất đặc điểm Phụ lục K. (9 ID còn lại được lên lịch sinh bổ sung ở giai đoạn kế tiếp).

### HERO-ANIMATION — prompt lặp riêng cho từng state của từng avatar

**Output bắt buộc cho từng avatar:** `idle-breathe-blink`, `select-greet`, `look-left/right`, `think`, `jump-land`, `correct-celebrate`, `gentle-try-again`, `closet-turn/try-on` theo các action thực sự xuất hiện trong Brief/Full Screen Flow. Một hero có thể có các strip cho phép tái dùng ở nhiều màn. Ba model selectable MVP đều phải có đủ action được các màn 00A/01/02/03–03G/04/04B/05/06/07 yêu cầu, vì bất kỳ model nào cũng có thể là `chosenAvatarId`; chỉ bỏ state khi bảng consumer dưới đây xác nhận actor/action không xuất hiện.

**Prompt:** Dùng ảnh `<hero-id>-model-reference.png` đã duyệt làm identity reference duy nhất cho `<hero-id>`; `01_character_select.png` không còn là nguồn nhận dạng. Tạo strip ngang `<frame-count>` frame cho action `<action>`. Giữ y hệt khuôn mặt, tóc/mũ/tai/sừng/cánh/đuôi, quần áo, màu, phụ kiện và silhouette riêng của hero này; không được giản lược các dấu hiệu nhận dạng để giống hero khác. Cùng frame canvas, scale, facing, anchor/baseline; chuyển động đọc rõ ở kích thước gameplay; giữ bàn chân/pivot ổn định khi cần; không crop phụ kiện. Nền alpha trong suốt. Chỉ thay pose/expression cần cho action, không đổi identity giữa frame.

### HERO-SCREEN-CONSUMERS — bộ pose 12 avatar dùng ở màn nào

| Mã hero | Bộ model/pose phải sinh riêng | Consumer screen | Ảnh tham chiếu screen |
|---|---|---|---|
| **3 ID selectable MVP (9 ID còn lại deferred)** | model reference, `idle-breathe-blink`, `select-greet`, `look-left/right`, `think`, `jump-land`, `correct-celebrate`, `gentle-try-again`, `closet-turn/try-on` | 01 chọn bất kỳ; 02; 03, 03A–03G; 04; 04B; 05; 06; 07. Game load đúng một hero theo `chosenAvatarId`, còn Nene là actor dùng chung. | Mỗi consumer dùng mockup đúng mã cho layout/style; chỉ khi cần đối chiếu lựa chọn mới mở ảnh 01 làm style/độ đa dạng chung; từng consumer bổ sung mockup đúng mã theo Mục 1A. Model reference đã duyệt của cùng hero là identity lock cho tất cả pose. |
| **Bé Bo, Bé Miu, Bé Dino** | Ngoài bộ chung: pose chào/idle riêng nếu cả ba được dựng cùng Nene ở 00A; không cần sinh lại asset nếu cùng pose/ID được tái dùng từ bộ chung. | 00A landing | `00A_home_landing.png` cho bố cục/style; `01_character_select.png` + Phụ lục K cho identity từng bé. |

Nếu một dòng storyboard yêu cầu nhân vật xuất hiện cùng Nene, asset phải tồn tại cho `chosenAvatarId` (một trong 3 hero MVP; mở rộng catalog sau), không chỉ Bé Bo mẫu. Nếu một scene còn chủ động vẽ nhiều bạn khác ngoài hero đã chọn (như nhóm chào ở 00A), sinh thêm asset riêng cho đúng từng bạn xuất hiện. Không nhân bản cùng một texture dưới 12 ID.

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
| 00A | `docs/ui-mockups/00A_home_landing.png`; Nene: `CS_character_reference_sheet.png`; hero identity: `01_character_select.png` + Phụ lục K | Bố cục cổng rừng, palette/chất liệu, nhóm nhân vật; sheet chỉ gợi design/style; đặc tả và approved model khóa identity Nene | Không crop/tách Nene/hero/UI; không bake foreground actor vào background. |
| 00B | `docs/ui-mockups/00B_google_auth.png` | Bố cục/chất liệu cửa sổ xác thực | Không crop modal, text, button hoặc Google mark. |
| 00C | `docs/ui-mockups/00C_loading.png` + Nene model đã duyệt | Layout loading/forest mood; progress và avatar mẫu không là data/identity runtime | Không crop track/actor/background; không bake 0%/title/fill. |
| 01 | `docs/ui-mockups/01_character_select.png` + Phụ lục K của Master Plan | Layout chọn nhân vật, độ phong phú; Phụ lục K là nguồn đặc điểm từng avatar | Không crop lưới avatar; không dùng ảnh này làm identity source cho action frames. |
| 02 — `world-overview` | `docs/ui-mockups/02_world_map.png` — mockup tổng quan 6 vùng, không có level nodes | Đủ sáu vùng Grade 1; Rừng Số Học active; năm vùng khác grayscale/locked; đảo Lớp 2–5 chỉ là trang trí khóa nếu còn trong approved layout | Chỉ tham khảo bố cục/style; không crop, trace hay dùng screenshot làm runtime background. |
| 02 — `region-level-path?regionId=number_forest` | `docs/ui-mockups/02_region_level_path.png` (bản ngang chuẩn hóa duy nhất; đã bỏ `02_region_level_path_portrait.png` do game ép xoay ngang 100%) | Style/environment Rừng, nhịp điệu node, boss-flag example; không dùng để chốt số node hay thứ tự content | View tuần tự thứ hai; không chồng lên overview. Runtime nối trail segments, tạo mọi node theo data và cuộn theo chiều dài nội dung. |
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

**06 correction 01/10/2026:** Reuse attic/pedestal/hero-turn/currency/controls. Generate only two current gaps: `closet_item_tray` (empty wooden normal/mint-selected compartments, no top star) and revised `cat_headband` v2 (shallow crown arch/short ends, no eye-covering hoop). Exact prompts/provenance live beside PNGs in `assets/shared/props/closet/`; v1 remains preserved. Existing wing/hat/bag PNGs remain unchanged; named frames corrected to include each complete alpha silhouette, not nominal equal columns. `closetFit` on hero entries and `attachment` on item entries own fit metadata; future incompatible hairstyles/hoods require independent fitted variants/layers under the 06 animation contract, no mockup extraction. Agent alpha/art/static composition reviewed; Founder runtime fit approval pending.

Additional gap discovered in static fit review: Miu's native ears/headband are baked into default turn poses. Independent edit `chibi_miu_cat_closet_headgear` removes that native headwear while retaining Miu identity and all four poses; only 06 uses it when a head item is tried/worn, default model remains canonical for other consumers and for no headgear. PNG, exact edit prompt and source provenance are in `characters/heroes/miu/miu-closet-headgear-v1.*`; registry contains full frame/socket metadata. No mockup source or pixels.

**Tình trạng ảnh tham chiếu:** hiện có 25 ảnh màn cho đủ 23 mã trên, gồm 20C; `CS_character_reference_sheet.png` là sheet tham chiếu, không tính là màn. Tên `01_player_character_select.jpg` và `golden_ref_*.jpg` được nhắc trong một số tài liệu cũ nhưng không thấy trong thư mục hiện tại; chỉ dùng `golden_ref_props_discrete.jpg` nếu file đó thực sự có mặt, nếu không thì bỏ qua và dùng Art Bible.

Mỗi job bên dưới sinh prop/layer riêng; actor và FX dùng chung phải lấy theo ID ở Mục 5/7, không sinh lại. Đặt ID job vào manifest và lưu sidecar prompt ngay cạnh file.

| Màn | Job ID và file cần tạo | Prompt riêng (thêm Global Style Anchor/Negative) |
|---|---|---|
| 00A | HOME-* layers; NENE-*; UI-WOODEN-SIGN-AND-CTA; HOME-LEAF-ATLAS | **Tham chiếu:** `00A_home_landing.png` + Nene sheet + hero lineup 01. Dùng các prompt ở Mục 5–7; nhóm nhân vật nền/foreground phải là các model riêng được liệt kê ở HERO-SCREEN-CONSUMERS. Background sạch không chứa Nene, nhân vật, bảng/CTA/title/text. |
| 00B | AUTH-KEY: props/auth/nene-key.png; GOOGLE-MARK | Tạo riêng chìa khóa gỗ 2D nhỏ thân thiện, có vùng bắt sáng riêng cho animation; Google mark giữ nguyên chính xác brand colors/shape, không phong cách hóa sai logo. Nền alpha, không chữ ngoài mark. Modal và loading/error component không bake thành một màn ảnh. |
| 00C | LOADING-BG (reuse family cùng context hoặc variant); LOADING-TRACK/FILL (shared progress family); NENE-IDLE/BLINK; COMMON-FX | Dựa trên `00C_loading.png` làm style/layout only. Hiện đã có shared `loading_forest_clearing`/`loading_mint_fill` với sidecar và `loading_wood_track` trong registry (rework 30/09/2026); tra/reuse trước khi generate thêm. Track/fill rời, cùng anchor; bảng gỗ dùng family chuẩn; lá/sao/sồi và Nene reuse, chỉ sinh state thiếu. Background sạch không actor/UI/text/progress; có thể generate lại, share với landing khi cùng setting/camera. Boot pack tối thiểu được nạp trước bulk packs, phần trăm từ loader runtime. |
| 01 | CANONICAL-AVATAR-FRAME: shared family `ui_avatar_frame`, state default/selected/disabled | Kiểm tra family đã có trước; dùng chung ở các consumer HUD/map/journal cùng component. Chỉ generate frame hoặc state còn thiếu, cùng kích thước/anchor; mỗi file độc lập alpha. Không nhân vật hoặc chữ trong frame; 12 avatar lấy model/pose ở Mục 5. |
| 02 — `world-overview` | `MAP-OVERVIEW-LAYERS`: layered world backdrop + six separate Grade 1 landmarks `props/map/region-*-landmark.png`; forest active and five gray/locked at runtime; `MAP-ENTER-REGION` doorway/portal if approved; `MAP-MAILBOX`; `MAP-BAG` | Build the overview from separately generated runtime layers/components; never use either UI mockup as a full-screen texture. Keep all six Grade 1 landmark sprites independent so the five locked landmarks are inert and runtime can tint/activate them in Phase 3. Do not put level nodes on this view. Four Grades 2–5 islands may remain distant locked decoration only if in approved inventory. |
| 02 — `region-level-path?regionId=number_forest` | `FOREST-PATH-LAYERS`: `backgrounds/map/forest-path-bg-*`; repeatable `props/map/path-segment-*`; reusable node `props/map/level-node-{locked,available,current,completed}.png`; separate `props/map/boss-flag.png`; dynamic node number/labels; independent avatar/Nene poses; `MAP-BACK-TO-WORLD` | Background/layers must pass the seamless horizontal infinity contract above, including `forest-path-panoramic.png`; Admin-added ordered placements extend the path without regenerating or stretching art. Runtime emits one node per region-level record, repeats path segments as required, and scrolls/pans to the selected/current node. No hard-coded 10/12-node limit. Boss flag is rendered only for `isBoss: true`; use normal node component and do not infer boss by array index. Existing curriculum counts remain data scope, not UI caps. No map screenshot, crop, trace, or cut-and-paste as runtime art. |
| 03 | APPLE-FAMILY: props/fruit/apple-red.png + apple-counted-state.png | Tạo một quả táo đỏ storybook, thân đầy đặn, cuống/lá rõ, alpha; thêm một variant counted chỉ đổi dấu đã đếm nhỏ, không thêm số/chữ. Cùng silhouette để tween squash có kiểm soát. |
| 03A | BASKET: props/game/basket.png; DROPZONE: props/game/dropzone-basket.png | Tạo một giỏ đan có miệng rõ, đủ chỗ nhận token; job dropzone riêng cùng hình có trạng thái nhận hợp lệ dịu. Nền alpha, không táo/số/text nếu chúng được render riêng. |
| 03B | NUMBER-LINE-NODES: props/game/stone-node.png, stone-land-frames.png | Tạo phiến đá tròn dễ đáp chân; strip riêng 3 frame compress/settle, cùng anchor và alpha. Không sinh nhân vật hay số trên đá. |
| 03C | BALANCE-PARTS: props/game/balance-base.png, beam.png, pan.png, weight.png; MATH-SIGNS | Tạo từng bộ phận cân gỗ nhỏ và các dấu toán >, <, = riêng, cùng góc nhìn/scale; cân beam phải pivot được tại điểm giữa. Nền alpha, không chữ khác. |
| 03D | EGG-FAMILY: props/game/egg.png; NEST: props/game/nest.png | Tạo trứng/sắp xếp có silhouette rõ, mỗi đối tượng riêng; nest open/receiving là prop riêng. Không số/dãy câu hỏi baked-in. |
| 03E | NUMBER-TILE: props/game/number-tile-blank.png; NUMBER-SOCKET | Tạo tile gỗ trống và socket có tâm đặt rõ; không ký tự/số. Số do game render; alpha thật. |
| 03F | GATE: props/game/puzzle-gate-left.png, gate-right.png, gate-closed-overlay.png; SHAPE-FAMILY | Tạo hai cánh cổng đối xứng mở sang hai bên, các shape circle/square/triangle/rectangle riêng và đủ bốn socket silhouette tương ứng (kể cả biến thể replay). Cùng scale/pivot, alpha. Không tạo ảnh cổng/shape dính nền. |
| 03G | FOREST-SPIRIT: characters/boss/forest-spirit-model-reference.png, forest-spirit-idle-strip.png, forest-spirit-worried.png, forest-spirit-smile.png, forest-spirit-offer-badge.png; OBSTACLE-STATE | Phase 1 nf_010 dùng Thần Rừng Cổ Thụ có râu lá theo screen-inventory; Bác Gấu là NPC của 03E. Tạo boss cây hiền từ, không đáng sợ; model riêng, strip idle và mỗi biểu cảm/pose riêng, nhất quán mặt/tỷ lệ. Chướng ngại blocked/cleared là hai layer riêng. Không crop boss mockup. |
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

## 10. Quy trình asset → code → chạy thử theo từng màn

Áp dụng [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md), gồm registry, review và loading `00C`. Kiểm kê/plan toàn 23 ID và mọi animation/viewport trước generation; **không tạo hết mọi asset trước khi code**.

1. Chốt family/identity/style toàn phase; tạo mẫu Nene/model/UI khi consumer đầu cần để review. Chỉ generate gap/shared assets tối thiểu cho `00A`; sau accept landing, làm boot/loader `00C` với scene đích 00A thật (runtime vẫn 00C → 00A); đủ 3 avatar MVP model/selection pose và 9 thẻ khóa khi đến `01`, đủ action cho cả 3 selectable ID khi màn có `chosenAvatarId` cần. Pose màn sau vẫn planned.
2. Với mỗi màn/view, đọc spec/mockup style-layout và tra registry; map `reuse`/`extend-family`/`new`. `02/world-overview` và `02/region-level-path` là hai lát riêng. Generate chỉ gap của màn; lưu sidecar/provenance; review cùng family siblings và consumer đã làm trước khi integrate.
3. Code màn hoàn chỉnh từ approved assets/data/components; build/typecheck/check phù hợp, chạy dev server và cung cấp URL/entry/state cho Founder manual xem. Không tự mở Chrome/browser, test browser hoặc gọi browser subagent khi chưa có permission rõ ràng (AGENTS Rule 8).
4. Sửa theo feedback Founder, kiểm tra mọi consumer bị shared change ảnh hưởng và ghi QA evidence. Chưa xem = `implemented-awaiting-Founder-QA`; chỉ tiếp màn sau khi màn hiện tại accepted. Thiếu asset của màn sau không chặn code màn hiện tại.
5. Cuối phase audit tổng 23 ID, 3 avatar MVP + 9 thẻ khóa, animation/state/manifest và responsive/full flow; đây là gate hoàn tất, không là coverage gate trước code.

## 11. Prompt điều phối Antigravity — từng màn dùng asset chuẩn chung

```text
Tiếp tục triển khai Phase 1 ngay theo gate READY TO CONTINUE trong Phase 1 README. Đây là giao việc production, không chỉ audit/viết kế hoạch; inventory 23 IDs và mockups hiện có là design/reference baseline, không yêu cầu duyệt lại toàn inventory. Production art/runtime vẫn nghiệm thu từng màn. Tuân thủ docs/phases/shared-asset-screen-workflow.md: trước hết hiểu inventory/flow/animation và asset consumers toàn phase, sau đó tạo asset còn thiếu → review → code xong từng màn/view → chạy server cho Founder xem → sửa/accept → màn kế tiếp. Không generate toàn bộ asset pack rồi mới code.

Đọc .agents/skills/phase-workflow-navigator/SKILL.md, router/AGENTS.md, docs/phases/README.md, Phase 1 README, screen-inventory.md và shared-asset-screen-workflow.md. Tra đúng screen IDs/headings trong Full Screen Flow/Master Plan; đọc 03-client-ui-animation.md, 02-asset-generation.md, Art Bible và skill art/Phaser liên quan. Chỉ mở các mockup consumer cần cho family/màn đang làm. 23 client IDs gồm 00C initial loading; 02 là overview → path riêng. Các ảnh 00C và ba map đã có trong docs/ui-mockups.

PLAN TOÀN PHASE, GENERATE THEO MÀN
- Lập matrix 23 IDs: assetId/familyId, scope/path/version, consumers/state/animation/viewport, reuse/extend/new, sidecar/provenance và status. Tra apps/game/public/assets/shared/asset-manifest.json trước; chưa có thì tạo registry từ inventory, không coi file planned là đã sinh.
- Mockups chỉ style/layout/material/mood reference, có thể không nhất quán. Identity specs và approved canonical models/families quyết định runtime. Avatar frame/controls/Nene/12 avatar/actions/token/rewards/props/same-context backgrounds dùng đúng cùng IDs/files xuyên Phase 1–3; không duplicate theo mockup. Background có thể generate mới với setting/layout intent đúng; tách layer cho animation.
- Sau 00A accepted, làm boot/shared assets tối thiểu cho 00C: Nene, background family, track/fill và FX cần; real loader progress, không bake title/0%/actor vào nền. Nene-only khi profile/avatar chưa ready; sau đó chỉ chosenAvatarId, không hardcode bé mẫu. Ready thực → 00A. Không preload cả phase/12-avatar packs chỉ cho loader.
- 12 avatar là 12 identity riêng theo Phụ lục K; generate model/pose khi consumer đầu cần (3 lựa chọn MVP ở 01, 9 khóa), không một model đổi màu, không sheet crop. Màn dùng selected hero phải có đủ action cho mọi selectable ID. Reuse approved models/actions và tạo frame mới từ approved identity, cùng canvas/baseline/camera/anchor.

MỐC ĐẦU: 00A LANDING
- Audit checkout hiện có; snapshot hiện tại chỉ có bootstrap scene: []. Generate/review chỉ gap asset của 00A: background layers sạch, bảng/nút rời, Nene model/idle/blink/wave/look, FX nhẹ và đúng từng bạn Chibi mà storyboard yêu cầu. Reuse approved family. Không sinh cả 12 animation packs để bắt đầu landing.
- Thực hiện art review theo skill; nếu cần Founder duyệt model/family, đưa mẫu asset thật cùng danh sách cần duyệt của 00A, không xin duyệt lại toàn phase. Sau art approval, code landing đầy đủ bằng Canvas Phaser 4.2.1 pinned: parallax dịu, actor/controls/text tách nền, mouse/touch/focus, squash & stretch, audio fallback và reduced-motion. Hitbox tối thiểu 64×88px. Routing theo auth/profile thật; scene đích chưa làm phải ghi là chưa triển khai, không dựng placeholder rồi báo full-flow pass.
- Sau 00A accepted mới triển khai 00C với scene đích landing thật. Thứ tự code 00A trước 00C; thứ tự runtime vẫn bootstrap → 00C → 00A. Tiếp 00B → 01 → 02/world-overview → 02/region-level-path, mechanics/results và các màn còn lại theo dependency. Path ref chuẩn hóa duy nhất bản ngang `02_region_level_path.png` (đã bỏ bản portrait do ép xoay ngang toàn game).

LẶP MỖI MÀN/VIEW
- Review gap assets của màn ở runtime size: identity, style, alpha/crop, anchors/frame alignment, responsive. Ghi prompt nguyên văn, references+roles, tool/model, review/version. Chỉ integrate approved assets; chưa cần sinh assets của màn sau.
- Code components/data thật, mouse/touch/focus/reduced-motion/audio fallback và animation đúng contract. Giữ seed JSON; Data Adapter nf_009 → 03E, không 03A/03C. Foreground/actor/UI/data không dính vào background. Map nodes/path/boss flag từ data, overview không có nodes.
- Chạy checks phù hợp và dev server; cung cấp URL/entry/state để Founder manual test màn hiện tại. Không tự mở Chrome/browser, browser test/subagent khi Founder chưa cho phép rõ ràng theo AGENTS Rule 8. Không báo đã xem khi chỉ build/typecheck.
- Sửa feedback, cập nhật screen inventory/handoff: IDs reused/new, art review, implementation/checks, URL/entry, viewport/input thực sự đã xem, feedback/blocker/acceptance. Chưa manual xem = implemented-awaiting-Founder-QA. Chỉ chuyển màn sau khi màn hiện tại accepted; toàn phase vẫn phải hoàn tất đủ màn, không dừng ở một demo.
- Cuối phase làm coverage/full-flow acceptance cho 23 IDs, 3 avatar MVP + 9 thẻ khóa và mọi animation/viewport. Không dùng global asset pack approval để chặn việc code màn đầu.

Giữ nguyên backend/auth/API/schema/seed và Phase 2 CMS/OCR. Nếu thiếu công cụ generate, ghi gap/blocker và làm phần độc lập; không crop mockup, vẽ SVG/procedural placeholder hoặc khai file đã tồn tại khi chưa có. Kiểm tra capability hiện tại, không dùng lỗi tool lịch sử làm bằng chứng blocker. Khi áp dụng prompt này, hãy thực hiện đến mốc review/QA bắt buộc của 00A và báo đúng tiến độ, không coi prompt/mockup/build pass là Phase 1 đã hoàn tất.
```

## Founder review gaps — 01/10/2026

Generated/reviewed individually before consumer implementation: `math_kingdom` (00A), `wardrobe_navigation` (02), `level_requirements_frame` (03–03G gameplay/Phase3; Founder đã chuyển khỏi 02 path). PNGs alpha independent, blank UI center, no mockup pixels; prompt sidecars/provenance/content frames in shared manifest. Settings reuse `pause_gear`; slot cards/journal/settings/summary keep existing canonical art and fix layout. Manual visual acceptance pending; no duplicate per-node requirement frames.

**03F replay asset completion 01/10/2026:** bổ sung `socket_triangle` và `socket_rectangle` vào shared family `flat_shape_puzzle`, phase1 references và loader. Hai PNG độc lập do built-in image_gen tạo từ socket square canonical; original giữ nguyên, alpha/content bounds và exact prompt sidecar đầy đủ. Cả 6 cặp/12 thứ tự slot của generator cần đủ shape + socket; không chỉ kiểm seed circle/square. Gắn và chạy checks trước Founder manual QA; Phase 3 reuse cùng family.

### Technical map derivative — mobile implementation 01/10/2026

Năm texture `island_*_gray` của screen02 dùng PNG derivative từ đúng canonical island sprites (không dùng pixel mockup), cùng assetId runtime trước đây. `pnpm prepare:map-assets` giữ kích thước/alpha, áp công thức grayscale/brightness/contrast thay bộ lọc canvas lúc create; registry Phase1 có sourceAssetId/hash, provenance ở `assets/phase1/derivatives/map-gray-provenance.json`. Không tạo family art mới, không thay bản source đã duyệt. Diện mạo derivative vẫn cần Founder xem trên máy. [Báo cáo mobile/voice](../../CHANGELOG.md#log-0076).
