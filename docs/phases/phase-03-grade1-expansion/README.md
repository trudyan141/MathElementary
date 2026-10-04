# Phase 3 — Trò chơi bổ trợ Toán lớp 1, sáu vùng đất

## Cập nhật tiếp tục Làng Phép Cộng — 04/10/2026

Founder cho phép tiếp tục hoàn thiện đảo và yêu cầu xử lý asset chỉ bằng image generator. Tuyến chính vẫn đúng **12 trạm**. Chưa nghiệm thu gameplay làm lại.

- Sửa 3 lỗi TypeScript của compiler. Chuẩn bị `ADDITION_DRAFT_V3_LEVELS`: mỗi chuyến có một đáp án, chuyến 2 bắt đầu bằng số quả sau chuyến 1. **Không kích hoạt v3 trên tuyến hiện hành:** renderer minh họa chưa nối và action art chưa đạt; `ADDITION_LEVELS` tiếp tục trỏ bản illustrated v2 để tránh phát hành câu v3 với renderer cũ.
- Lưu bản v2 độc lập, resolver nhận rõ legacy/v2/v3; sync có nhánh kiểm blueprint legacy không version. Chưa coi toàn bộ resume/remediation của lịch sử là hoàn tất; cần kiểm tiếp client retry cho ID cũ bị gộp.
- Thuật toán boss dự thảo chọn10 trạm khác nhau, đủ7 kiểu tương tác, tránh kiểu lặp liên tiếp. Đã kiểm500 seed. Chưa có evidence boss Canvas.
- Khay tiếp liệu đã có; sinh thêm `orchard_ten_frame` (đếm trực tiếp đủ10 ô), `orchard_picnic_table`, copy nguyên PNG và thêm sidecar/shared registry. Founder QA pending; chưa nối props này vào renderer.
- Thử sheet thỏ rồi sprite đơn nhận giỏ và generator edit. Sprite đơn giữ identity tốt hơn nhưng còn viền đỏ/vàng ở chân/khe chân. Bản `assets/phase-03/drafts/white-rabbit-receive-draft-v1.png` **không được đăng ký runtime**. Không dùng Sharp chỉnh alpha/căn khung; chỉ đọc metadata để kiểm và copy file nguyên vẹn. Đây là asset gap còn chặn mẫu `av_005`.
- `pnpm check:addition-village`: PASS12 placement,6000 trường hợp replay trong miền số,500 boss seed, validator attempt legacy/v2/v3. Game/Web typecheck và `pnpm check:template-gallery` PASS. Đây là kiểm tĩnh, không chứng minh trải nghiệm Canvas.
- Gallery visual fingerprint hiện hash code/shared-types/public assets nên tự invalidate sau thay đổi. Mẫu A02–A06 liên quan cần ảnh gameplay mới khi renderer được nối; chưa chụp và Founder manual QA pending. Không mở browser, đọc ENV hay commit/push.

**Việc còn lại trước khi hoàn tất:** action thỏ sạch alpha; tích hợp và review `av_005`; triển khai các kiểu còn lại đúng bản review; client lịch sử/retry; reveal mây/khóa; bản đồ landmark; chụp gallery; Founder manual QA từng màn. Không đánh dấu Phase3 hoặc toàn Làng Phép Cộng hoàn tất.


## Founder xác nhận12 trạm — tiếp tục asset,04/10/2026

Founder xác nhận12 trạm trong source là đúng, yêu cầu làm theo [mô tả chi tiết12 trạm](addition-village-gameplay-review-2026-10-04.md). Không hỏi lại12/19. Bài hai chuyến theo mô tả: điền tổng sau mỗi chuyến, giữ vật thể giữa bước. Tiếp tục inventory/generate phần thiếu của mẫu đầu `av_005`, chưa code tiếp trong lượt chuẩn bị này. Nền vườn/xe quả đã sinh ở lượt trước; kiểm canonical giỏ/táo/thỏ/UI. Bổ sung khay táo rỗng và sheet action thỏ; kết quả ghi ở prompt book/manifest/review. Các lỗi source được audit phía dưới còn mở. Xác nhận phạm vi không phải nghiệm thu hình ảnh/runtime.

Kết quả asset lượt này: `orchard_supply_tray` v1 đã copy nguyên file vào shared registry, inspect ảnh và alpha; Founder QA pending. Sheet thỏ bốn pose đã sinh và thử sửa hai lần nhưng vẫn có fringe màu ở mép/baseline chưa đạt; giữ bản draft ở `assets/phase-03/drafts/`, không đăng ký làm texture runtime. Sheet action còn gap trước code. Không sửa source gameplay, không chạy lại typecheck vì source giữ nguyên; các lỗi audit vẫn mở. Manifest JSON parse PASS.

Gate kế tiếp: Founder xem khay/pose draft và phạm vi nối gameplay trước code; actor sheet phải sạch/aligned trước dùng runtime. Phân bổ các đảo/tổng111 trong tài liệu cũ chưa được sửa tự động; việc rút đảo Cộng được xác nhận nhưng không tự thêm7 node bù ở nơi khác.

## Rà soát docs và working tree — 04/10/2026, chờ Founder review trước code tiếp

Theo yêu cầu Founder trong lượt rà soát này: chỉ đọc, đối chiếu và kiểm tra; **chưa sửa source, chưa tiếp tục gameplay hoặc đảo mới**. Các handoff bên dưới được giữ nguyên để truy vết. Trạng thái kiểm tra hôm nay thay thế những dòng `typecheck PASS` trước đó đối với working tree hiện tại; không thay quyết định hoặc tự duyệt phương án thiết kế.

### Hiện trạng xác nhận từ source

| Phần | Đã có trong working tree | Trạng thái thực tế |
|---|---|---|
| 3.A kiểm kê | Audit nguồn và baseline legacy đã có | Đã có tài liệu; số đếm ban đầu là lịch sử |
| 3.B kho mini game/Admin | `GAME_TEMPLATES` có 17 lựa chọn legacy +32 profile Phase 3 =49; main đăng ký sáu scene H–M và hai adapter EPlus/GPlus cùng scene cũ | Có source/compiler/form; chưa đủ bằng chứng nghiệm thu từng trải nghiệm |
| Rừng | Seed có18 placement, gồm `nf_018` xe buýt và boss | Source hiện có; lượt này không sửa game hoặc seed Rừng |
| Làng Cộng lần đầu | Map/path, unlock sau Rừng hoặc fast-track, reward/badge, BossRun theo vùng và API đã có các nhánh tích hợp | Có source; Canvas/art/touch/âm thanh/DB thực còn cần review |
| Làng Cộng làm lại | `addition-island.ts` hiện có12 placement, 11 thường +boss; revision `addition-illustrated-v2`; compiler/generator mới và `ArithmeticAdventureBoard` đã được viết | **Đang dang dở**, không còn đúng với mô tả “chưa sửa source” của bản đề xuất cũ |
| Art cho gameplay làm lại | File và canonical registry của `orchard_cart`, `arithmetic_orchard_bg` đã có | Chờ Founder QA; không suy rằng đã nối runtime từ việc file tồn tại |
| Bốn đảo còn lại | Có landmark, kế hoạch và mechanic dùng chung | Chưa xác nhận có slice hoàn chỉnh gồm catalog/path/gameplay/boss riêng; không tính là đã triển khai đảo |
| 3.F nghiệm thu/release | Có checklist | Chưa hoàn tất; lượt rà soát không kiểm cloud, browser hoặc release |

### Các điểm phải xử lý trước khi coi bản mới chơi được

1. **Typecheck Game và Web cùng FAIL:** `arithmetic-adventure.ts` có3 lỗi tại dòng26,30,36: dữ liệu `orders`, `secondA` vượt kiểu được suy luận và truy cập `base[answerSlot]` không có kiểu hợp lệ. Đã chạy `pnpm --filter @math-for-kids/game typecheck` và `pnpm --filter @math-for-kids/web exec tsc --noEmit --incremental false`. Chưa sửa lỗi trong lượt này.
2. **Renderer mới chưa được nối:** tìm toàn bộ source chỉ thấy định nghĩa `ArithmeticAdventureBoard` và `ARITHMETIC_ART`, chưa có consumer/import. `Phase3GamesScene.variant()` vẫn dựng nhánh cũ, không dispatch theo `adventureVersion:2`. Vì vậy catalog/compiler mới chưa đồng nghĩa màn giỏ kéo thả mới đang chạy; `two_ops`, giỏ giao hàng và so sánh mới có nguy cơ hiển thị không khớp câu được compiler chấm.
3. **Tương thích revision chưa nối hết:** `additionBlueprintForVersion()` có resolver legacy nhưng chưa thấy consumer ngoài định nghĩa; client resolver và validator static đang lấy `ADDITION_LEVELS` mới. Cần kiểm đường resume/retry/sync/complete của19 blueprint cũ, nhất là7 ID không còn trên tuyến, trước khi phát hành bản12 trạm. Đây là rủi ro từ đọc source, chưa khẳng định đã gây mất dữ liệu thực tế.
4. **Reveal chưa đạt storyboard mới:** nhánh mở đảo vẫn fade/scale landmark và sparkle620–780ms; mây/khóa nằm ở nhánh đảo bị khóa. Chưa có diễn hoạt khóa nứt/vỡ và mây tản. Marker đã xem được ghi trước animation, khác đề nghị chỉ ghi khi hoàn tất/bỏ qua.
5. **Hành vi hai lần cộng cần Founder quyết định:** bản review mô tả điền tổng sau mỗi chuyến; compiler/board mới dùng một biểu thức, chỉ điền sau cả hai chuyến. Không tự chọn một cách hoặc coi đây là cùng trải nghiệm.
6. **Tài liệu scope còn lệch:** Master Plan/index/bàn giao vẫn ghi111 node,19 trạm Cộng; source đang12 trạm. Nếu Founder duyệt giữ12 và giữ nguyên số của năm đảo khác thì tổng sẽ104, nhưng104 chưa được duyệt. Không tự thay mục tiêu111 hoặc suy đã phê duyệt12 chỉ vì source có12.
7. **QA còn thiếu:** chưa chứng minh độ đọc trên mobile, vùng chữ/padding, hitbox theo pixel hiển thị, seamless tile, tương thích lịch sử, boss10 vòng hoặc ảnh gallery mới. Có cơ chế visual revision không phải evidence ảnh đã chụp/duyệt.

### Gói tiếp theo đề nghị Founder duyệt

**Ưu tiên hoàn thiện một mẫu `av_005` — Giỏ quà của thỏ, chưa nhân rộng sang đảo Trừ.** Bé thấy giỏ có3 quả và giỏ mẫu cần5, tự thêm/lấy lại quả, kéo thẻ số phần thêm vào ô trống; có chạm chọn–chạm đích, đáp án xáo theo seed ổn định, đúng có phản ứng thỏ/Nene, sai giữ đồ vật để sửa. Avatar theo hồ sơ; hints/requirements/mute/reduced motion theo setting. Chữ giữ dễ đọc, không đè giỏ/nhân vật hoặc co nhỏ cả khối để nhét nội dung.

Sau khi Founder duyệt phạm vi: sửa3 lỗi compiler, nối renderer và asset đúng màn, kiểm compiler/validator/replay và bảo toàn revision cũ; chỉ hoàn thiện mẫu này cùng ảnh gallery tương ứng. Kiểm canonical giỏ/quả/thỏ/ô nhận trước; nếu thiếu frame/action hay props đúng góc nhìn, trình bày asset gap và generate độc lập theo contract, không crop mockup. Chạy kiểm tra tĩnh phù hợp, bàn giao đường vào mẫu để Founder manual xem; sau feedback/acceptance mới nhân rộng các trạm khác. Mây/khóa và đổi mapping toàn tuyến là gói riêng cần duyệt, không kèm ngầm vào sửa giỏ.

Founder review: (a) giữ phương án12 trạm hay19 vị trí; (b) hai chuyến cộng điền sau từng chuyến hay chỉ cuối biểu thức; (c) cho phép bắt đầu gói sửa compiler/tích hợp và mẫu `av_005` nêu trên. Xem đầy đủ câu chuyện, mapping, thao tác và storyboard trong [bản review Làng Cộng](addition-village-gameplay-review-2026-10-04.md); các dòng “chưa triển khai” ở bản đó là snapshot trước source dang dở đang được rà soát, không là hiện trạng hôm nay.

Codex hiện không cung cấp công cụ Antigravity Interactive Artifact Plan native; mục này là tài liệu review tiếng Việt trong editor, không giả lập artifact hoặc cờ duyệt. **Gate hiện tại: Founder review trước mọi code tiếp.**

## Phản hồi chất lượng Làng Phép Cộng — 04/10/2026, chờ duyệt thiết kế lại

Founder yêu cầu lấy minh họa/kéo thả của Rừng làm chuẩn, giữ toàn bộ mini game Rừng, ưu tiên ít trạm có chất lượng. [Bản review chi tiết gameplay Làng Cộng](addition-village-gameplay-review-2026-10-04.md) đối chiếu đủ 19 trạm hiện có, nguyên nhân đáp án cố định, đề xuất 12 trạm/7 kiểu tương tác, assets/animation/flow từng trạm và reveal mây tản–khóa vỡ. Đây là **đề xuất chờ Founder duyệt**, chưa giảm catalog hoặc đổi source gameplay; phân bổ 111 phía dưới là hiện trạng trước đề xuất. Gate tiếp theo: duyệt mapping/cảnh rồi làm mẫu `av_005`, hoàn thiện Làng Cộng trước đảo tiếp theo. Game Rừng và lịch sử được bảo toàn.

## Tiếp tục lập kế hoạch sau Phase 2 — 04/10/2026

**Trình tự Founder điều chỉnh 04/10/2026:** 3.B gameplay đã được triển khai và nối vào Admin nhưng còn chờ Founder test/art QA. Vì Founder chưa có thời gian thử từng game, không đợi nghiệm thu toàn catalog mới dựng đảo. Làm theo từng đảo trọn gói: Làng Phép Cộng trước; hoàn tất mapping 19 node, map/path, mô tả animation mở đảo và animation liên quan, assets, code và bàn giao source; rồi mới sang đảo kế tiếp. Trình tự làm không tự quyết định progression/unlock của trẻ. Plan review tiếng Việt ở [founder-review-plan-2026-10-03.md](founder-review-plan-2026-10-03.md).

**Cập nhật sau yêu cầu Founder cùng ngày:** Phép Cộng là đảo mở kế sau khi hoàn tất đủ 18 placement hiện hành của Rừng (gồm `nf_018` và boss `nf_010`). Overview xếp trái-sang-phải, trên-xuống-dưới: Rừng ở góc trên trái, Làng Phép Cộng kế bên. Source slice Phép Cộng hiện có đủ 19 placement, path riêng, reveal một lần, 5 profile cộng hiện có, BossRun Sư Tử Vàng 10 lượt, background orchard, badge thưởng riêng và âm thanh chime. Source/API/validator đã nối; Founder vẫn cần xem Canvas, đường nối tile và art một lượt. Xem chi tiết [bản bàn giao đảo Phép Cộng](addition-village-delivery.md).

Bản review chính: [Phase 3 — kế hoạch tiếng Việt và brainstorm placement 04/10/2026](founder-review-plan-2026-10-03.md). Founder đã chốt khung 110 node ban đầu; sau bổ sung bus Rừng ngày 04/10, scope hiện hành là 111 node trên sáu đảo, 35 hồ sơ catalog draft, thử 33 công thức và layout riêng 03M. Theo chỉ đạo mới, mapping và implementation đi theo từng đảo, bắt đầu Làng Phép Cộng; mỗi đảo gồm map/path và storyboard animation mở đảo trước khi qua đảo kế. Founder QA catalog còn pending nhưng không chặn source đảo đầu. Các bảng 60/66/71 và 64-row là tư liệu lịch sử, không còn là mục tiêu.

## Gate 3.B — bàn giao toàn kho gameplay, 04/10/2026

Founder đã yêu cầu triển khai toàn bộ gameplay catalog trong 3.B trước; code hiện có nhưng chất lượng vẫn **implemented-awaiting-Founder-QA**. Chỉ đạo mới cho phép tiếp tục 3.D/3.E khi Founder chưa thử từng game/art: bắt đầu từng đảo một, không đánh dấu phần pending là accepted và không publish trial.

**Hiện có 49 lựa chọn Admin:** 17 preset cũ +18 profile H1–M3 +13 bài tăng cường +boss B10. Catalog lõi35 vẫn giữ; 14 lựa chọn bổ sung là form thử nâng cấp/boss, không phải14 hồ sơ lõi mới. Source đăng ký22 scene gameplay, gồm6 H–M và2 adapter `03EPlus`/`03GPlus`; compiler21 mechanic. Đã có gameplay, validator/chấm điểm, practice v2/fallback, form create/edit và mẫu cho các profile này. Count chọn số sau đánh dấu, compare ít hơn và sort giảm dần bật bằng version2 riêng; marking trace03O giữ contract đã duyệt. **Bổ sung 04/10:** seed Rừng thêm `nf_018` dùng 03M; lần seeding DB kế tiếp sẽ nâng catalog Rừng từ17 lên18 placement. Không đổi 17 preset Admin hay schema.

**Đọc report trước khi review gameplay:** [Report 3.B tiếng Việt](reports/phase-3b-manual-handoff-2026-10-04.md). Admin [Tạo game](http://localhost:3000/games/new), bật **Chơi thử bản nháp ngay trong form** hoặc lưu rồi mở saved preview/Chơi mới. Runtime mới nhất được ghi nhận `phase3-v20-chibi-manipulatives`; Web/Game cần đồng bộ. Các asset Phase 3 đã được đăng ký canonical; Founder art/Canvas QA vẫn pending. Không ENV/key/service/dependency/migration mới.

Typecheck Web/Game PASS; đối chiếu tĩnh17 blueprint seed với snapshot không đổi và20 asset key có file thật. Process3000/5174 lắng nghe. Chưa browser/runtime/cloud/mobile QA. L1 match hiện dùng đồ chơi khối mẫu; I2 application hiện chọn độ dài theo yêu cầu; front/behind và màn nhiều token cần Founder xem kỹ. Mapping110, source SGK citations, art riêng từng đảo, pool/ownership/reward boss theo đảo vẫn ở3.D–3.E. C07/C08/C09/C10/C11 phần catalog/DB/publish/region không được xem là đã khép bằng bản gameplay này.

**Trạng thái hiện tại:** source gói 3.D/3.E của **Làng Phép Cộng** đã được nối trong client/API/validator và có tài liệu bàn giao chi tiết. Founder review một lượt toàn đảo vẫn pending; không đánh dấu island accepted trước khi Founder xem Canvas/map/gameplay. Sau lượt review đó, xử lý feedback đảo Cộng rồi mới bắt đầu đảo Trừ. Phần chặng nền bên dưới là lịch sử.

### Handoff chặng nền trước khi Founder cho phép làm toàn bộ kho — lịch sử

## Gate 3.B đang triển khai — chặng nền tương thích 04/10/2026

Đã code chặng đầu, chưa hoàn tất 3.B và chưa nghiệm thu gameplay:

- C01: form sửa giữ số 0, đọc steps boss, giữ payload khi chỉ sửa metadata; bảo toàn trường mở rộng khi sửa field. Mechanic chưa có form bị chặn save thay vì lưu thành count. Chưa thay thế các form legacy bằng form mode mới.
- C02: story `compare_balance` route 03E theo dữ liệu; replay mới dùng descriptor version 2 để tránh nhánh so sánh. Descriptor version 1 và generator legacy vẫn được giữ để tái dựng lượt đã lưu.
- C03: PuzzleGate có contentVersionId, question IDs theo blueprint cloud; retry nhận ID bare/prefixed, giữ ID của thư cũ. Server nhận alias slot đúng mapping, completion đối chiếu câu của đúng practice seed; không sửa history đã lưu.
- C04: generator v2 giữ tập hình allowed/số slot, miền dãy số, dữ liệu và validation boss Admin đồng bộ; normalize kết quả qua compiler, fallback an toàn nếu không sinh được biến thể. Không đổi các recipe seed-specific Forest hoặc boss campaign sang luật 10 câu trong chặng này.
- C10: seed fallback nhận IDs/đáp án nhiều câu của các MG; chưa thay policy catalog DB unavailable/empty.
- Saved Canvas preview: nút Chơi mới dùng generator v2 cho 13 mechanic/17 preset hiện có. Form inline vẫn static; 3.C còn phải hoàn thiện manual catalog/mode mới và form playtest.

Runtime revision: `phase3-v16-legacy-compatible-practice-v2`. Web và Game cần chạy cùng revision, refresh trang preview; production phải phát hành đồng bộ, chưa deploy trong lượt này. Không ENV/service/dependency/migration/asset mới; chỉ reuse scene và asset hiện có. Typecheck Web/Game PASS; chưa chạy runtime test/browser hoặc xác nhận cloud/Founder QA.

Founder manual xem ở `/games/[id]/edit` (sửa tên game có số 0/dữ liệu riêng, kiểm dữ liệu vẫn giữ) và `/games/[id]/preview` (bài gốc rồi Chơi mới, đặc biệt story/dãy số/ghép hình/boss ba bước). Giữ draft khi thử, không publish trial lên tuyến Rừng. Kiểm lại replay/resume descriptor v1 đang lưu và retry thư ghép hình trên Game.

### Game nâng cấp đầu tiên — 03O / G04, chờ Founder QA

`count_composite` có mode opt-in `markingMode: 'trace'`: bé chạm các đỉnh theo vòng rồi chạm lại đỉnh đầu để khoanh hình đã đếm. Mỗi hình khoanh đúng có màu pastel riêng và hình nhỏ tương ứng trong khay bên phải. Hình mới nổi rõ khoảng 1 giây, rồi giữ màu tô nhẹ; chạm hình trong khay để tập trung xem, chạm lại để thấy tất cả. Khay giữ vị trí hình trong toàn sơ đồ để phân biệt ô nhỏ với hình lớn bao quanh; vuốt/wheel cuộn, không hiện số đếm hoặc hình chưa tìm. Khoanh lại cùng hình để bỏ cả màu tô và viền; chạm đỉnh vừa chọn để lùi nét. Không có bộ đếm tự động, không bắt khoanh đủ trước chọn số và không ghi marking thành attempt sai. Viền dùng math_rope_segment/math_rope_joint hiện có; không tạo asset mới. Dữ liệu không có markingMode giữ toàn bộ cách chơi cũ, kể cả nf017.

Admin `/games/new` và `/games/[id]/edit` → **Thám tử hình ghép** → **Cách tự đánh dấu khi đếm** → **Khoanh hình đã đếm bằng các đỉnh**. Form static preview giữ nguyên; lưu nháp rồi dùng `/games/[id]/preview` để thao tác Canvas và thử Chơi mới. Có thể tắt mode về “Quan sát và chọn số” trong form sửa. Validator/compiler/generator/preview giữ mode qua biến thể; đáp án geometry và question IDs không đổi.

Canonical consumers đã kiểm kê: math_rope_segment, math_rope_joint, icon_star, number_tile/glyphs, shape tokens, wooden_sign, loading_forest_clearing, selected avatar/Nene, pause/close và sparkle. Contract cập nhật ở [03O sidecar](../phase-02-admin-platform/mockups/03O-count-composite.prompt.md#phase-3b--g04-đánh-dấu-tự-đếm-04102026). Dùng layout/asset đã có; không thay PNG, không crop mockup.

Manual review: quạt tam giác parts=3 (hình nhỏ và lớn), lưới 2×2 (vuông/hình ghép), pentagon-house; thử khoanh cùng hình hai lần, nét sai, đáp án sai rồi sửa, resize giữa lúc khoanh, bật/tắt reduced motion, chuyển target shape và Chơi mới. Keyboard M chuyển khoanh/chọn đáp án, arrows/Tab chọn đỉnh, Enter/Space chạm, Backspace lùi nét; T vào/ra khay, arrows/Tab chọn hình nhỏ, Enter/Space bật/tắt tập trung. Confirm số 0 khi chọn loại hình không xuất hiện. So lại nf017 chế độ legacy không có thao tác khoanh.

Typecheck Web/Game PASS; chưa runtime/browser/cloud QA. Local đã xác nhận có process lắng nghe ở [Admin](http://localhost:3000/games/new) và [Game](http://localhost:5174/), không mở browser hoặc xác nhận trang đã render. **Gate màn 03O: implemented-awaiting-Founder-QA**. Theo shared workflow/phase-workflow-navigator, nhận feedback và nghiệm thu màn hiện tại trước khi triển khai màn gameplay tiếp theo. Chưa nâng cấp xong toàn bộ 17 preset, chưa dựng H–M hoặc boss mới.

Tiếp theo trong 3.B: tiếp tục pin mechanic/schema/version lịch sử (C07), dựng contract boss theo câu (C05), rồi nâng cấp từng preset và sáu layout H–M theo art/animation/manual QA của từng màn. Chưa tạo placement/đảo ở 3.D–3.E. 35 hồ sơ và 33 dạng bài vẫn là phạm vi chưa hoàn tất; chặng nền không được tính là đã enhance xong 17 game.

## Các tài liệu review và triển khai

Mở [kế hoạch review mới 04/10/2026](founder-review-plan-2026-10-03.md) trước. Bản này giải thích kiểm kê game, thứ tự làm, cách xếp 5 đảo và thao tác/animation dự kiến bằng tiếng Việt. [Kịch bản chi tiết 54 màn trước đây](founder-review-plan.md) và [bản đồ level](curriculum-level-map.md) được giữ làm tài liệu lịch sử; mapping sẽ được cập nhật theo audit mechanic và scope 111 node.

[Mô tả nâng cấp trò chơi nhỏ bằng tiếng Việt](nang-cap-mini-game-va-cau-hinh-admin.md): từng trò sẽ đổi thế nào, bé thấy gì, người quản trị nhập gì và cách giữ các bài cũ chạy nguyên như trước. Hợp đồng Phase 3 bổ sung yêu cầu giữ nguyên preset ID, blueprint cũ, level/progress Forest, attempts/history/rewards; nâng cấp mới phải tương thích ngược.

Các phần bên dưới và các tệp chuyên môn dành cho người triển khai. [Bản chi tiết kỹ thuật trước khi sửa cách viết](implementation-technical-notes.md) được giữ đầy đủ, cùng bảng 64 màn và bản Antigravity gốc. **Chốt mục tiêu theo Founder 04/10/2026:** Phase 3 hiện có scope 111 node (sau chỉ đạo bổ sung một game vào Rừng), dùng nhiều game khác nhau phù hợp từng đảo; không bắt buộc phủ toàn bộ kiến thức lớp 1. Ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và nguồn được dẫn. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Bản tiếng Việt là nơi đọc/góp ý chính; các bản trước dùng làm lịch sử.


> **Baseline update 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Phase2 [source-grounded plan](../phase-02-admin-platform/implementation-plan.md) có versioned bank/core placement/exam assignment, giữ three profiles/heroes/practice và closet rigs/wallet. Phase3 vẫn chờ riêng curriculum 64-row/edition và Phase2 integration; không mở năm vùng trong Phase2.
## Founder review contract — 01/10/2026 (Phase 1/3)

Áp dụng [plan implementation](../phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026): tối đa 3 slot tiến trình độc lập theo childId; 3 model MVP không đổi; guest localStorage/Google owned DB roster. Hints hand/flash/idle voice mặc định OFF, requirements mặc định ON và hai toggle độc lập. Chạm node → hop → vào gameplay trực tiếp; khung yêu cầu nằm trong gameplay, không nút Chơi/Chơi mới trên path. Chơi lại chỉ xuất hiện sau hoàn thành, tạo biến thể client deterministic theo template constraints, descriptor version/seed lưu theo slot, retry tái dựng cùng đề. Practice không cấp currency/star/unlock/quest, history riêng. Các template Phase 3 phải có generator/validator phiên bản rõ và kiểm chứng range/solvable/answer/prompt/prop trước khi mở Chơi mới; không dùng LLM runtime. Reuse canonical `math_kingdom`, `wardrobe_navigation`, `pause_gear`, `level_requirements_frame` nếu cùng context. Từng screen gap → generate/review → code/run → Founder QA. Build/headless không thay visual/Neon integration.


**Mục tiêu hiện hành:** Sau bổ sung xe buýt Rừng ngày 04/10, cập nhật scope thành **111 node curated** trên sáu đảo: 18 placement Rừng (17 game thường + boss) +93 node ở năm đảo mới; boss đã tính trong số node. Gameplay/Admin source đã có, Founder QA pending. Theo chỉ đạo mới, triển khai từng đảo trọn gói từ Làng Phép Cộng; không chờ QA toàn catalog, nhưng không ghi phần chưa xem là accepted. Lớp 2–5 vẫn thuộc Phase 4.

**Gate 3.A — lịch sử audit 04/10/2026:** [catalog-source-audit-2026-10-04.md](catalog-source-audit-2026-10-04.md) xác minh tại thời điểm audit 17 preset Admin, 14 layout, 13 mechanic, 17 seed Rừng; đích lúc đó là 35 hồ sơ/20 layout và 110 node. Bổ sung `nf_018` sau audit nâng scope map lên111; không đổi catalog Admin. 3.B đã được triển khai trong source; QA runtime/Founder vẫn pending. Theo handoff hiện hành, bắt đầu 3.D/3.E theo từng đảo, trước tiên Làng Phép Cộng.


**Handoff lịch sử — 02/10/2026 và quyết định trình tự cũ 04/10:** baseline 64 level/54 màn và các bảng 64-row/54-card được giữ làm lịch sử truy vết. Phạm vi 110 node/các bảng chi tiết là snapshot lịch sử; scope hiện hành là 111 node sau bổ sung xe buýt Rừng. Catalog draft 35 hồ sơ, 33 công thức, 03M riêng và boss 10 lượt vẫn còn hiệu lực. Riêng trình tự “Founder thử hết catalog rồi mới dựng đảo” đã được Founder thay đổi: nay làm đảo trọn gói từng cái, Cộng trước, sau đó Trừ, Hình, Đo, Thời gian. Overview dự kiến trái sang phải, trên xuống dưới, Rừng ở góc trên trái. Source 3.B đã có; QA còn pending.

**Baseline correction cho Phase 3:** 3 selectable MVP heroes và 9 khóa; phone game landscape với rotate-state continuity; hints OFF/requirements ON; audio browser default 02/10 và AUDIO-001 OPEN. Những references 12 avatars/portrait gameplay trong draft cũ chỉ là mở rộng tương lai, không là core generation obligation. Sách in trước 2026 có thể áp dụng theo [thông báo NXB](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027); vẫn phải chứng minh đúng source/lesson/page. Founder xác nhận Phase 2 đã hoàn tất ngày 03/10; một số handoff cũ vẫn ghi `implemented-awaiting-Founder-QA`, cần đối chiếu trạng thái/evidence trong audit 3.A.

## Đọc để triển khai theo deliverable

| Việc | Nguồn chi tiết |
|---|---|
| Review scope/decisions/gates | implementation-plan.md §§1–12 |
| Audit source/compatibility và 33 dạng bài | catalog-source-audit-2026-10-04.md + legacy-source-baseline-2026-10-04.json |
| Khung phân bổ 111 node và mapping theo từng đảo (3.D/3.E) | founder-review-plan-2026-10-03.md §3–4; curriculum-level-map.md là register 64-row lịch sử, cập nhật cho đảo đang làm trước khi code đảo đó |
| Input/math/task/feedback | mechanic-contracts.md + 02-client-ui-animation.md |
| Catalog/version/placement/progress/Admin | content-admin-integration.md |
| Mockup/production art | screen-inventory.md → 03 prompts → asset-reuse-matrix.md → 04 prompts → 05 review |
| Code/QA/release | 06-grade1-scenes.md + verification-and-release.md; evidence điền trong screen-inventory.md |

Review comment trỏ file/heading/dòng/quote; chỉ sửa phần được góp ý và contract phụ thuộc, giữ nguyên các mục khác. Native Antigravity artifact không được giả lập bằng frontmatter RequestFeedback/UserFacing; Codex review hiển thị nội dung có comment theo mục/dòng, approval được gửi lại chat để xử lý.

**Founder review cũ 02/10/2026 — DRAFT lịch sử:** [Phase 3 review plan R1](founder-review-plan.md) evaluates the Founder-supplied Antigravity roadmap, preserves its full original as a historical appendix, and proposes curriculum/design gates, per-screen QA, legacy/runtime validation, reuse of `isFastTrackEnabled`, and explicit review of `03M`. This is a review artifact, not approval of new mechanics, progression rules, SGK mapping or implementation. Phase 3.1 remains incomplete; existing accepted decisions retain authority.

Phase 3 mở rộng kho gameplay, Admin và năm đảo. Scope hiện hành là **111 node, 35 hồ sơ draft, thử đủ 33 dạng bài**; không tạo 111 layout. Mỗi boss là một node. Baseline 64 (10/12/12/10/10/10) là lịch sử; khung 110 ban đầu ngày 04/10 đã được điều chỉnh sau khi thêm game xe buýt vào Rừng.

## Regions and level counts

| Order | Region | Core learning scope | Grade 1 textbook themes | Levels | Phase 1/3 treatment |
|---:|---|---|---|---:|---|
| 1 | Rừng Số Học | Count, recognize numbers, compare quantities | Verify in adopted edition | 18 | 17 seed games + boss; thêm xe buýt `nf_018` |
| 2 | Làng Phép Cộng | Luyện tập bổ trợ phép cộng trong phạm vi 20 | Exact textbook alignment not claimed | 19 | 18 placement A02–A06 + BossRun `av_019`; source implemented, Founder QA pending |
| 3 | Dòng Sông Phép Trừ | Subtraction within the range taught by the adopted edition | Verify in adopted edition | 19 | Thêm 19 node gồm boss; mapping chốt ở 3.D |
| 4 | Thành Phố Hình Khối | Recognize plane shapes, simple solids and spatial relations | Verify in adopted edition | 19 | Thêm 19 node gồm boss; mapping chốt ở 3.D |
| 5 | Đỉnh Núi Đo Lường | Compare/estimate/measure using units taught in adopted edition | Verify in adopted edition | 18 | Thêm 18 node gồm boss; mapping chốt ở 3.D |
| 6 | Lâu Đài Thời Gian | Read exact-hour times; weekdays/calendar only as taught | Verify in adopted edition | 18 | Thêm 18 node gồm boss; mapping chốt ở 3.D |
| **Total** | **Grade 1** | Nội dung bổ trợ đã chọn | Xác minh nguồn khi dẫn | **111 node** | **18 placement Rừng +93 node ở năm đảo mới** |

The curriculum source remains the Grade 1 *Kết nối tri thức với cuộc sống* textbooks and the learning-outcome decisions already recorded in the Master Plan. Do not invent lesson/page alignment from the short region summary; ghi mục tiêu luyện của từng màn; chỉ ghi dẫn bài/trang khi đã xác minh. Không bắt mỗi kiến thức trong sách có một màn tương ứng.

**Adopted-edition gate for Phase 3.1:** Master Plan §1.3 retains old semester/topic tables for traceability only; they are explicitly marked unverified, including the former “13 topics” and Topic 9/12 assignments. Third-party older copies alone are not source approval; eligible older printings may be used when verified against the applied source and NXB guidance. Verify any exact edition/volume/topic/page claims and uncertain selected tasks. The 64-row game list can be approved without an exhaustive textbook-coverage audit. Do not invent page references, carry forward old topic numbers, or claim full Grade 1 coverage while this remains unresolved.

## Screen and system scope

- **World Map `02` has two separate sequential views:** `world-overview` shows six Grade 1 region landmarks but no level nodes. The player enters an available region, then sees a distinct `region-level-path?regionId=...` map for that region, with a clear return-to-overview action. Source currently has 18 Forest placements and 19 Addition placements. Addition opens when the child has completed the full Forest catalog, including `nf_018` and `nf_010`; it appears second on the top row. The other four landmarks remain gray/locked/inert. The next islands keep their future progression rules pending Founder review.
- **Reusable, extendable path map; region-specific art/data:** Phase 3 reuses one path interaction/layout template, with region-specific environment art. Runtime generates one node per level record and extends the scrollable route with reusable path segments; the viewport/mockup never fixes the total count or endpoint. Phân bổ dự kiến hiện hành 18/19/19/19/18/18 content records, not UI caps. Boss status comes from explicit `isBoss` metadata and appears as a small flag on a normal node; existing curricula can keep boss as the final record without making the renderer infer it from order. Overview and path are separate views; never show level nodes over the six-region overview or create 111 unique pages.
- **Six region environments:** every region needs a distinct, art-directed environment/landmark and map assets. The five locked map landmarks are generated as individual reusable assets in Phase 1, then activated/recolored and expanded with region backgrounds/props in Phase 3. No region is a crop from a flattened map screenshot.
- **Gameplay:** map every level to 14 layout hiện có `03`, `03A–03G`, `03N–03S` and test for missing interaction. Proposed new mechanics are `03H` place value/number grid, `03I` length measurement, `03J` clock, `03K` calendar, `03L` solids/spatial relations, và `03M` xe buýt layout riêng. Audit 3.A đã phân loại khoảng trống; triển khai 18 hồ sơ ở 3.B, review contract/prompt theo từng màn trước mockup/assets.
- **Boss reviews:** one last level per region, counted inside that region's level total. Giữ preset `03G` legacy; dùng BossRun phiên bản theo câu cho boss mới (đúng 10 câu), tái dùng component khi phù hợp but create region-specific boss identity, props, question sequence, and cleared-path animation. A shared template does not imply a shared flattened scene.
- **Result and learning history:** update existing `04`, `04B`, `05`, and `07` to show region/level identity, region completion/badge, correct skill remediation, and six-region progress. Preserve the three reporting levels and the rule that a child/parent cannot edit game content.
- **Admin CMS:** Phase 2 Admin workflows must represent Grade 1 region, topic/skill, mechanic, level sequence, difficulty, publication status, source provenance, and version. Phase 3 adds the complete curated curriculum to that workflow; do not build a player-side content editor.
- **Responsive and input:** all changed/new player screens work on phones/tablets in landscape and desktop, with portrait rotate-state continuity, with touch equivalents and no hover-only actions. Admin pages remain responsive for the actual Admin workflow and embedded playtest.

## Design gates, then repeat asset/review/implementation per screen

Read [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Thứ tự hiện hành: 3.A audit → 3.B tất cả gameplay → 3.C Admin/manual QA → 3.D mapping → 3.E từng đảo → 3.F tích hợp. Package 03.1–03.6 dưới đây là trách nhiệm thiết kế/asset/code được áp dụng cho màn đang làm, không yêu cầu hoàn thiện thiết kế năm đảo trước gameplay catalog. Then repeat 03.4 → 03.5 → 03.6 for each screen/view or region variation in dependency order: generate only its missing assets, review, code the screen, run checks/dev server for Founder manual QA, fix/accept before the next screen. Package numbers are responsibilities, not a whole-phase asset-first waterfall. Chốt bài được chọn và cách chơi ở 03.1; không dùng việc phủ toàn bộ sách làm blocker. Các quyết định thiết kế chưa duyệt vẫn cần review.

1. **03.1 — Curriculum, screen inventory, flow, and IDs:** [01-screen-delta-mockups.md](01-screen-delta-mockups.md). Chốt screen-state và flow dùng chung; với từng đảo, chốt mapping node của đảo đó ngay trước khi dựng, không chờ Founder QA toàn catalog. Đồng bộ prerequisite đã duyệt, Master Plan và Full Screen Flow. Output `curriculum-level-map.md` được cập nhật theo đảo và `screen-inventory.md`.
2. **03.2 — Client UI, interaction, and animation contract:** [02-client-ui-animation.md](02-client-ui-animation.md). Turn each approved screen/mechanic storyboard into explicit states, triggers, runtime motion, asset needs, touch equivalents, responsive behavior, and reduced-motion behavior before creating mockups.
3. **03.3 — Generate screen mockups:** [03-mockup-generation-prompts.md](03-mockup-generation-prompts.md). Use copy-ready prompts for each approved Phase 3 layout/state and six region art variants; annotate storyboard motion and review desktop/phone compositions before asset work.
4. **03.4 — Generate production assets from approved mockups:** [04-asset-generation-prompts.md](04-asset-generation-prompts.md). Plan a complete reusable asset manifest/consumers, then generate only gaps for the current screen with prompts/sidecars. Reuse Phase 1/shared IDs/files; backgrounds can be generated anew for actual composition needs. Mockups are visual references only, never crops/runtime assets.
5. **03.5 — Asset review and coverage gate:** [05-asset-review.md](05-asset-review.md). Validate the current screen assets, family consistency, alpha/anchors/frames and mobile variants before its code. Global coverage of all screens/111 nodes is the phase completion gate.
6. **03.6 — Grade 1 implementation:** [06-grade1-scenes.md](06-grade1-scenes.md). Implement and run the current screen/state using its reviewed assets; Founder manually reviews it, fixes/acceptance precede the next screen. Later screens may still have planned assets.

`01-screen-delta-mockups.md` records current assumptions and selected-content/design decisions. `02-client-ui-animation.md` is the motion/interaction contract. `03-mockup-generation-prompts.md` and `04-asset-generation-prompts.md` are the operational, copy-ready generation instructions; update the contract, prompt files, sidecars, and manifest together whenever screen IDs, interactions, animation, mockups, art direction, or asset inventory change.

Each gate is mandatory. No Phase 3 animation contract or mockup generation until 03.1 is complete; no production asset generation until the animation contract is accepted and mockups are reviewed; the current screen enters 03.6 only after its own 03.5 review passes. No requirement to generate/review every region/asset before the first screen code. No autonomous browser/Chrome testing without explicit Founder permission (AGENTS Rule 8).

## Shared continuity and inherited initial loading

- **Asset clarification — Founder 02/10/2026:** Nền đường đi của tất cả đảo phải seamless horizontal infinity để hỗ trợ màn/ordered placements do Admin thêm động; `forest-path-panoramic.png` cũng cần review nối tile khi reuse. Đã đồng bộ [hợp đồng §6](../shared-asset-screen-workflow.md#6-quy-chuẩn-background-bản-đồ-đảo-vô-tận-seamless-horizontal-loop--virtual-culling), [prompt 03.4](04-asset-generation-prompts.md), [review 03.5](05-asset-review.md) và [reuse matrix](asset-reuse-matrix.md). Đây là cập nhật yêu cầu tài liệu; Phase 3 vẫn tạm dừng và PNG/runtime chưa được xác minh trong lượt này.
- Reuse Phase 1 `00C/initial-loading`, canonical avatar frame/UI, Nene/current selectable MVP avatar models/actions, token/reward/prop and same-context backgrounds from the shared registry. New mockup drawings do not authorize duplicate designs. Add family states/region variants only with real consumer needs and lineage.
- All six overview landmarks already planned/delivered in Phase 1 are reuse candidates, including the five initially locked ones. Activation is runtime tint/state; do not regenerate landmark identities just because they become playable.
- `00C` keeps a small bootstrap pack and real progress before landing; region packs load on demand using inherited loading components where needed, not all 111 nodes or all regional art at startup.

## Overall Phase 3 acceptance

- Six regions are visible and playable; all 110 curated nodes are mapped and accessible by the approved progression rules; all six region-end bosses are included in those counts.
- Each level has a clear supplementary learning objective, verified textbook citations when claimed, mechanic/template, question/answer data, Mức 1/2/3 mapping, asset consumers, progression dependency, and Admin publication/version state.
- All new screen IDs/states are in `docs/FULL_SCREEN_FLOW.md`, and every Phase 1 screen impacted by the six-region expansion is updated in both Flow and the build brief.
- Admin can create/import, review, edit, delete/hide, publish, and manage Grade 1 games for all regions; children/parents can only play and review progress.
- Screen layouts, generated assets, animation, audio, touch controls, persistence, and history work across required device sizes; no new screen or region is a static screenshot.
- Grades 2–5 have not been brought into scope.

Founder feedback contract 01/10/2026: reuse Phase 1 completion gate; navigation/next question must await finite feedback callbacks plus visible result hold, never an arbitrary short timeout. Reduced motion skips motion but retains result hold; pause/resize must not strand the gate. Comparison scales start neutral and reveal tilt only after a correct choice. Basket drop areas cover the prop; no subtotal that reveals the answer. Canonical asset geometry and selected character remain shared.

## Founder feedback 03M — 04/10/2026

Đã sửa [xe tám cửa, trạm hai khu và tương tác kéo khách](03m-bus-stop-interaction.md). M3 mẫu: kéo 2 bạn bất kỳ xuống sàn đào rồi kéo bạn chờ trên sàn xanh lên ô trống. Portrait nằm sau vỏ xe và đi cùng xe; cấu hình trên 8 khách dùng chuyển dãy. [Report thủ công](reports/phase-3b-manual-handoff-2026-10-04.md#03m--xe-buýt-riêng) đã cập nhật, chờ Founder QA.

## Bổ sung mỹ thuật/cast hiện hành — 04/10/2026

M3: trạm trái, xe phải chạy ra phải; nền đường/bụi bánh/engine nhẹ;10NPC mới tạo7hành khách khác loài, giữ mặt qua trạm. J3: bỏ đĩa xanh, bánh kem/kem/sô-cô-la trên bàn và3đồng hồ treo; ăn sáng cũ dùng bánh mì-sữa. B10: chọn1trong5boss ở Admin, mỗi boss4pose thật, blink/phản hồi; chưa gắn campaign island. H2/I/K thêm dây buộc/thước/lịch đúng bối cảnh; A02/S02 nhảy bằng avatar của bé.

Owner: [cast10NPC/5boss](npc-island-cast.md), [trạm03M](03m-bus-stop-interaction.md), [audit từng game +manual§9](reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý). Runtime v19 là mốc lịch sử của handoff art/cast; v20 là revision mới nhất ở dưới. 49 preset/35 core giữ nguyên; scope node hiện là111 sau bổ sung bus Rừng. Founder Canvas/touch/art QA pending; theo chỉ đạo mới, pending QA không chặn source/map đảo Cộng.

## Bộ chọn game có ảnh — 04/10/2026

[Contract modal và quy tắc cập nhật ảnh](admin-game-gallery.md), [hướng dẫn manual§10](reports/phase-3b-manual-handoff-2026-10-04.md#10-modal-chọn-game-có-ảnh--quy-tắc-cập-nhật-ảnh). 49 card từ default gameplay thật, virtual rows + một generator/cache. Khi game/art/layout/font/default đổi phải invalidate và chụp lại ảnh. Mốc v19 trong contract là lịch sử; revision mới nhất được ghi tại handoff §11 dưới đây. Founder manual ảnh/Canvas/performance pending; QA được tiếp tục ở checkpoint, không chặn source đảo Cộng theo chỉ đạo mới.

Founder feedback loading/card clipping đã sửa source: thumbnail timer loop, lỗi rõ, modal flex/scroll body, skeleton phân biệt active/queued và footer card. Xem [gallery fix/checklist](admin-game-gallery.md#sửa-theo-ảnh-founder--loading--clipping-04102026); typecheck PASS, manual QA pending.

Canvas ngoài modal nay unmount/remount + handshake, version riêng và chờ engine destroy; có skeleton/timeout/Mở lại Canvas. [Checklist manual](admin-game-gallery.md#phục-hồi-canvas-ngoài-modal--founder-04102026) pending, giữ gate3.B/3.C.

## Handoff hiện hành — chỉnh art và cache ảnh 04/10/2026

Runtime `phase3-v20-chibi-manipulatives`:11 asset được generate/gắn canonical cho đĩa/que đếm, que đo, lịch giấy,4 hình khối và nền bãi cỏ. Bàn chỉ giữ hoạt động ăn uống; dấu trừ nhỏ theo nét cộng. L1 cho Admin thử2–4 khối, cấu hình cũ vẫn2; trụ/nón chưa gán nguồn SGK/map. Modal giữ ảnh đã decode qua virtual scroll, không capture lại vì cuộn. [Chi tiết và checklist§11](reports/phase-3b-manual-handoff-2026-10-04.md#11-sửa-mỹ-thuật-hikl-và-nền-bài-học--04102026). Game/Web typecheck PASS, Founder manual art/Canvas/scroll pending. Gate3.B/3.C giữ nguyên; chưa mở3.D/3.E.

## Mobile shell dùng chung — 04/10/2026

[Luồng link mobile](../mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026) đã triển khai sau Founder duyệt: chơi ngay, fullscreen theo capability, Safari toolbar help tùy chọn, không cài trước chơi. Không thay scope đảo/gameplay. Game typecheck/build và check capability/lifecycle PASS; manual iPhone/Android/auth và ảnh gallery mới pending.


## Gallery — kho ảnh dùng chung, full batch và server notification 04/10/2026

Modal load WebP đã lưu trước, không handshake/dựng Canvas nếu đủ ảnh. Phần thiếu tự chụp ngầm và upload vào R2 hiện có (dev fallback disk). **Tạo lại toàn bộ ảnh** tạo backend batch toàn catalog, fresh capture + generation URL mới; worker cấp ứng dụng sống ngoài modal, resume thiếu sau reload. Backend status kiểm file thực tế và phát completion tới Web bằng polling; notification Admin chỉ báo thành công khi server xác nhận đủ. Không yêu cầu Founder mở trang export/import hoặc browser riêng. [Contract/checklist AI](admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server), `pnpm check:template-gallery`. Mock checks PASS; actual ảnh/R2/performance/manual QA pending. Giữ nguyên gate/scope đảo đang thực hiện, không deploy/commit/push.

**Gallery compact cards 04/10/2026:** Card tự cao theo nội dung, bỏ khoảng trống trước footer; virtual rows đo height thật khi resize/filter, giữ đủ mô tả/mã màn và cỡ chữ. Web typecheck PASS; Founder layout/scroll/mobile QA pending. Không đổi ảnh gameplay hoặc cấu hình môi trường.

**Gallery WebP-only — Founder 04/10/2026:** Card chỉ tải WebP đã lưu; bỏ fallback vẽ/chụp từng ảnh khi mở/scroll/mount hoặc kho lỗi/thiếu. Chỉ nút tạo lại toàn bộ/resume backend batch chưa xong chạy Canvas. Sau server confirm, đọc lại index; modal hiển thị **Kho WebP** cùng location/prefix và số file đúng phiên bản. R2 dùng prefix `template-gallery/v1/<revision>/<generation>/`; dev chưa có R2 lưu `.cache/template-gallery/` dưới cwd Web. Không thay ENV/key/local/Vercel configuration. Source revision đổi có thể khiến bộ ảnh trước không còn hiện hành; không dùng ảnh cũ hoặc tự capture thay thế. Kiểm logic gallery PASS; actual R2/ảnh/manual QA pending.

**Gallery revision/R2 — sửa 04/10/2026:** R2 có ảnh khác revision không có nghĩa upload thất bại. Local gallery APIs dùng fingerprint live source thay compile snapshot của từng route; browser nhận backend revision, Canvas evidence vẫn validate trước lưu. Production server giữ build fingerprint. Counter kho cập nhật từ server progress; lỗi revision tách lỗi storage. Sau đổi Next config, restart Web/Game local và reload Admin; các file R2 cũ được giữ. Không đổi ENV/key hoặc cần nhập lại cấu hình R2. `pnpm check:template-gallery` PASS; full49current batch/manual QA pending.

## Form ra đề trực quan cho 49 mẫu — 04/10/2026

`/games/new` và `/games/[id]/edit` dùng cùng form dành cho giáo viên: phép tính xếp theo biểu thức (đáp án tự tính), dropdown tiếng Việt cho hình/bối cảnh hợp lệ, ô chọn trực tiếp cho bảng số/mô hình, hàng nhập cho vật/độ dài/trạm xe và từng câu trong thử thách 10 câu. Không hiện JSON, schema/version, seed, mã asset hay tham số không dùng ở màn hiện tại; các giá trị nội bộ và metadata của bản đã lưu được giữ khi sửa. Trang Edit có đủ ba câu của thử thách cũ; hai trang dùng chung trường dữ liệu.

Sửa lỗi preview của dãy số/cộng/trừ/so sánh/story/boss: `LessonSession` nhận blueprint phải giữ screen mapping từ compiler, không gán screenId rỗng. Preview báo lỗi khởi tạo thay vì xác nhận đang chạy trên màn fallback.

A06/S05 hai phép tính dùng ba vùng ngang riêng: khay lấy thêm bên trái, xe/bàn giữa chứa số hiện tại, giỏ bên phải chỉ nhận vật đã bớt/tặng. Props thu nhỏ giữ tỉ lệ, không đè nhau; dấu tính/bước và lời đọc liên kết thao tác với biểu thức. Giữ blueprint và phiên bản v2/v3 đã lưu; không tự kích hoạt tuyến v3. Reuse canonical assets, không tạo/cắt mockup.

Kiểm tra: `pnpm check:teacher-forms` render cả 49 form trong Node, compile default, kiểm lesson sessions/đáp án, chỉnh biểu thức/token/tuần/trạm/boss và metadata; kiểm 6.094 cấu hình hai phép tính cùng các bước chuyển vật. `pnpm check:template-gallery` và Web/Game typecheck PASS. Không browser/ENV/DB/R2 thật trong kiểm tra. Fingerprint source Game/shared-types tự làm hết hiệu lực bộ ảnh gallery cũ; batch hiện có cần chụp lại đủ canonical catalog. **Ảnh WebP thực tế, Canvas/mobile/touch/voice và Founder manual QA pending.**

Không thêm ENV/key/service/dependency/migration. Local và Vercel dùng cấu hình hiện có; phát hành đồng bộ Web/Game khi được Founder cho phép.
