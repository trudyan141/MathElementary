> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3 — Hợp đồng content, Admin và dữ liệu của bé

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](../../CHANGELOG.md); không append log vào đặc tả này.

> **Scope/contract hiện hành — 04/10/2026, sau gate 3.A:** đọc [audit source](catalog-source-audit-2026-10-04.md) và [Founder plan](founder-review-plan-2026-10-03.md). Scope 110 curated nodes (17 seed Rừng +93 mới), 17 preset legacy nâng cấp tương thích ngược +18 hồ sơ H1–M3; thử đủ 33 dạng bài; 03M có layout riêng, tổng dự kiến 20 layout. Gameplay toàn catalog (3.B) → Admin manual create/edit/Canvas playtest (3.C) → mapping từng node (3.D) → từng đảo (3.E). Các bảng 64-row/54 concepts, 03M reuse-only, 03D practice-only hoặc gate toàn bộ mapping đảo trước gameplay bên dưới là baseline lịch sử đã được thay thế ở các điểm này; giữ để truy vết. Không lấy số liệu cũ làm scope mới. Các yêu cầu art/input/animation/version không mâu thuẫn vẫn áp dụng.

**Source thực tế cần xử lý:** form preview hiện static; saved preview chơi được nhưng practice whitelist chưa đủ catalog. Draft create hiện tạo placement, compiler worldId mặc định Forest, history version chưa pin mechanic riêng. BossRun hiện chọn whole level. Không xem các trạng thái đích bên dưới là source đã hoàn thành; xem audit §6–7 để triển khai đúng version và giữ game cũ.


> Thiết kế draft 02/10/2026; dùng architecture/API hiện có. Tên field/version mới dưới đây là proposal cần đối chiếu schema Phase 2 trước migration. Không có migration hay ENV mới trong lượt docs.

Đọc [mô tả nâng cấp bằng tiếng Việt](nang-cap-mini-game-va-cau-hinh-admin.md) để xem ví dụ game/Admin và tương thích ngược. Theo Founder 02/10/2026, đây là game bổ trợ tạo hứng thú, không yêu cầu mapping phủ toàn bộ SGK. Source metadata chỉ ghi điều đã xác minh; quy tắc hiện hành cho phép SGK là tham chiếu tùy chọn, theo contract bên dưới.

## 1. Source và identity

Source hiện có: `packages/shared-types/src/content-runtime.ts`, `apps/game/src/models/regionPath.ts`, `apps/game/src/services/pinnedRuntime.ts`, `apps/web/src/lib/schema.sql`, `apps/web/src/app/api/learning/catalog/route.ts`, `/api/admin/curriculum`, `/api/learning/sync-attempts`. API catalog đã trả order, isBoss, prerequisiteId, version nhưng dựa active_version_id. Forest seed fallback và compiler literal worldId không thể tự dùng cho năm vùng mới.

| Identity | Ý nghĩa | Invariant |
|---|---|---|
| planning key | nf_001..010 giữ ID; av/sr/sc/mm/tc draft slots | Không gọi các draft key là DB ID đã tồn tại |
| placementId | Một vị trí core/region | Stable khi reorder; prerequisite trỏ identity, không index |
| blueprintId/version | Nội dung immutable của run | Active version thay đổi không rewrite snapshot cũ |
| questionId | Subquestion của version | Wrong queue/results pin đúng question; không chỉ giữ expectedAnswer |
| attemptId/runId | Một lượt + context | Idempotency scoped owned child và context; không client giả proof |
| childId | Profile owner và independent progress | Tối đa 3 roster; không theo avatarId/name làm save key |
| content/validator/generator version | Contract render/chấm/sinh | Unsupported blocked; không legacy fallback |

Placement pinning cần chốt 03.2: reusable bank version và core approved version phải rõ. Đề xuất core placement trỏ immutable reviewed version; nếu vẫn active-version join thì runtime phải pin version tại start và server proof dùng cùng version. Không approve implementation trước khi chọn policy và migration/backfill cụ thể.

## 2. Contract tối thiểu cho blueprint mới

Metadata: grade/regionId, objectives/skills, sourceRecordIds (tên/tập/edition/bài/trang), cognitive level/symbol, mechanic discriminator, payload schema version, validator version, referenced asset IDs, authoring/review/publication state. Placement chứa order/isBoss/prerequisite IDs/version policy. Run snapshot chứa prompt/payload/questions/options/answer policy/source reference cần tái dựng; không dùng metadata hiện tại thay history.

Legacy parser giữ exact seed/compiler adapter. New union yêu cầu field đúng task: compose-place-value, measure-align/read, clock-read/set, calendar-order/lookup, solid-select/relative-place hoặc arithmetic steps. Server tự derive answers, không tin `isValid`, expectedAnswer client, options thiếu nghiệm, chữ dấu trong formula hoặc số nằm ngoài constraints. Nghiệm nhiều phải có validated equivalence rule; không so string ngẫu nhiên.

## 3. Catalog và progression

Audit response/error semantics: explicit region not-found, unsupported, draft/unreleased, empty published catalog, database unavailable, cached/offline và Forest legacy fallback. Không báo empty là đã hoàn thành vùng; lỗi DB không được vô tình resurrect nội dung đã hide qua seed fallback khi DB là authoritative. Fallback seed chỉ ở mode được duyệt, báo source rõ; cache catalog phải giữ release/version info.

Trong vùng mở tuần tự theo records/prerequisites duyệt. Giữa vùng dùng objective graph; server capability/release policy và progress hợp lệ quyết availability. Client direct URL/fast-track không thay proof. [Easter egg5bấm/60giây](../../FULL_SCREEN_FLOW.md#màn-02-overview--mở-đảo-bằng-5-lần-bấm-trong-một-phút) chỉ cấp quyền vào đảo đã phát hành; không sửa catalog/revision/placement hoặc bỏ prerequisites từng trạm. Công tắc cha mẹ thu hồi/chặn quyền này với revision policy theo childId. `isBoss` explicit; region completion không phải danh sách mọi bank question hoặc số node hiện visible.

Core bank khác placements: publish bank item không tự thêm node. Curated core có 64 approved placements; optional exams/practice không cộng vào 64. Hide/delete core phải có policy thay thế/archive prerequisites để không dead-end. Giữ completed reward/history khi unavailable; node archived/unsupported không tạo completion giả. Không tự nối cạnh prerequisite qua một level bị xóa nếu chưa review sư phạm.

## 4. Offline, history và phần thưởng

Offline chỉ chơi content/version + required assets đã cache và capability sẵn. Thiếu pack/version hiển thị load/retry/no-content state, không tự sinh đề tương đương. Queue snapshot và child ownership phải ổn định qua reload/roster switch; cloud expired giữ queue local, không sync sang child khác. Guest→cloud import giữ slot mapping và conflict review hiện có.

Duplicate attempt sync hoặc response mất mạng không grant twice. Server transaction/unique constraints/row lock theo policy hiện có bảo toàn wallet/cosmetics; region badge key theo child + region + award type. Scope reward cho campaign/retry/remediation giữ policy đã duyệt; practice/preview zero campaign reward; exam reward theo exam proof, không campaign unlock. Concurrent devices và offline stale state không overwrite inventory/equippedItems.

Migration proposal additive: không reset localStorage/IndexedDB, không mark Forest completed, không sửa seed IDs/history. Dry-run fixtures fresh/mid-Forest/completed/retry queue/practice/cosmetics/3 profiles/cloud/exam; verify snapshots/counts/wallet trước/sau. Backfill chỉ derived data có evidence; không lấy “user cũ” làm completion proof.

## 5. Admin authoring/preview/publish

Reuse curriculum/manual bank/library/placement/preview màn Phase 2. UI controls do capability registry quyết: allowed range/operators/step count/props/task mode/schema version. “+ Thêm số hạng” không lộ 2–4 tùy ý khi compiler không hỗ trợ. Không cho user nhập expectedAnswer rồi bypass computed validator. 03D vẫn practice-only đến gate hỗ trợ riêng.

Workflow: draft source/objective/payload → compiler validation → same-runtime read-only preview → review acceptance → publish immutable version → approve core placement/release capability → catalog. Runtime capability mới chỉ được publish sau renderer, server scoring, asset coverage và Founder QA. Authentication/MFA/capability guards/source OCR review/purge của Phase 2 không bị bỏ vì seed curated.

Admin preview hiển thị schema/range validation errors rõ; child UI chỉ thông báo Việt phù hợp. Preview không ghi profile/attempt reward/campaign, không quyền chỉnh chosenAvatarId. Player API chỉ published approved core content/version; Admin drafts không lọt cache/query. Catalog/auth cookie/CORS và request ownership giữ nguyên.

## 6. Dependencies và release

Phase 2 integration blockers không chặn soạn docs/fixtures, nhưng chặn nghiệm thu cloud/publish/release liên quan. Migration/ENV/deployment sẽ là task implementation riêng được Founder yêu cầu; khi có thay đổi phải đồng bộ README + SETUP + .env.example, Founder tự nhập secret. Không đọc `.env*` để kiểm tra. Release từng vùng theo prerequisite/review có thể staged; chỉ gọi Phase 3 DONE khi cả 64 và sáu vùng đủ evidence.

<a id="sông-phép-trừ--founder-duyệt-mini-game-và-manual-admin-05102026"></a>

## Sông Phép Trừ — Founder duyệt mini game và manual Admin05/10/2026

Founder đã duyệt ba mini game mới (Vớt lá, Chuyển lô gỗ, Chọn nhánh giao hàng) và ba extension (Ghép đơn phần còn, Lấy bớt cân bằng, Thuyền hai bến). Quy tắc Admin-first đã có tại [AGENTS.md§20](../../../AGENTS.md#20-admin-là-nguồn-chuẩn-cho-game-mới--founder-05102026); bổ sung checklist cụ thể để Founder tự kiểm trong Admin:

1. Mỗi loại mới có thẻ/mã mẫu và mô tả thao tác trong thư viện, default hợp lệ, ảnh gameplay thật theo gallery contract. Extension có mode/config riêng nhìn thấy trong form, không chỉ nhánh source ẩn.
2. Tạo/Sửa/OCR review hỗ trợ đầy đủ cấu hình số lượng, range/replay, phần lấy đi/ô thiếu, nhóm/lô, nhánh/đơn hàng, campaign/boss/lớp/vùng/kỹ năng theo mechanic. Không tự OCR đoán dữ kiện không chắc; Admin review cấu hình trước lưu.
3. Draft/config preview và saved preview chạy cùng compiler/runtime/asset với client; Founder thử đúng/sai/undo/chuyển bước/retry/replay/mute/giảm chuyển động, đọc lỗi validator rõ. Preview không sửa tiến độ/thưởng bé.
4. Tạo instance trong Kho Admin, lưu ID/immutable revision, preview/manual accept rồi publish + placement/map revision theo scope được duyệt; API client trả đúng revision. Không chỉ thêm source hoặc nhập draft rồi gọi là xong.
5. Mọi update scene/asset/font/default phải invalidate gallery revision, giữ batch/resume/repair/retention, ảnh saved WebP được server confirm. Ghi evidence ID/revision/parity/regression và Founder QA, không claim chụp/duyệt ảnh nếu chưa làm.

Chưa triển khai sáu loại/mode trong lượt docs; việc Founder duyệt ý tưởng không thay thế manual Admin/Canvas QA. Founder đã chốt tăng dần trong10→đến20; default/replay trong Admin phải giữ đúng range từng trạm. Cha mẹ Google đúng chủ được chọn mở đảo đã hoàn thiện/released/publish ngay khi tạo nhân vật; không cần bé qua màn trước, không thay completed/reward, guest không tự đổi quyền.

### Bộ bản nháp đa dạng để review cùng lượt

Theo yêu cầu Founder dựng tất cả draft trước manual feedback, R01–R08 có card/default/form Tạo–Sửa/OCR/compiler và cùng runtime preview/client; M2/M3 reuse bus, B10 tổng hợp đúng10 câu. Template không tự tạo placement hoặc publish nội dung. R08 có miền10/20 non-borrow; kỹ năng trong20 chưa đối chiếu SGK là metadata tham chiếu, không chặn publish. S04 storyVersion4 opt-in NPC nhỏ cầm rổ, metadata-only không nâng historical version. Thứ tự nối tiếp ở form tạo phải lấy cả game nháp từ Admin đúng lớp/vùng, giữ số người biên soạn đã nhập khi request về muộn. [Report review](reports/subtraction-river-drafts-2026-10-06.md) có mapping instance Admin và diễn giải từng thao tác; trạng thái/evidence tập trung ở [nhật ký](../../CHANGELOG.md#subtraction-river-current-handoff).

## Đổi thứ tự placement trong form Sửa

Form Sửa dùng chung cho mọi mechanic nạp `blueprint.pathOrder`/`placementId` từ API chi tiết (cùng ordinal theo lớp/vùng với Kho/Admin/Game). Trường số nguyên≥1 là thao tác explicit; chỉ gửi `orderIndex` khi khác thứ tự đã nạp. Bỏ trống/không sửa giữ nguyên placement. Khi lưu, backend serialize bằng lock placement trước blueprint, giữ transaction với immutable revision; chuyển màn tới ordinal yêu cầu, chèn giữa các peers cùng lớp/vùng và cập nhật những slot liên quan qua số âm tạm để tránh UNIQUE conflict. Giữ ID, is_boss, prerequisite policy và revision lịch sử; các lớp khác giữ thứ tự tương đối. Số vượt cuối clamp về cuối. Không tự thêm placement cho bank chưa gắn, không tự phục hồi deleted/hidden hoặc publish. Nhiều placement cho một blueprint cần editor theo placement; đổi lớp/vùng cùng thao tác reorder bị từ chối rõ để tránh chuyển tuyến ngoài ý muốn. Game chưa có placement hiển thị hướng dẫn thay vì tự gắn lên tuyến.

Gate debug/test/manual theo AGENTS§27/8; evidence ở [nhật ký](../../CHANGELOG.md#admin-edit-station-order-2026-10-06).

## Ghi nhớ bộ lọc và tìm kiếm Admin

`useSavedAdminFilters` lưu view preference localStorage theo namespace v1 + Admin userId + view, không là nguồn nội dung/catalog. Kho game nhớ grade/region/skill/status; thư viện mini game nhớ search/category, dùng chung cho các form có picker. Khôi phục sau mount, tách tài khoản, persist ngay khi người dùng đổi để navigation không mất lựa chọn; dữ liệu lỗi/storage bị chặn fallback an toàn. Sau curriculum load thành công, bỏ vùng/kỹ năng không thuộc metadata hiện hành, không xóa lựa chọn chỉ vì query đang tải/lỗi. Đổi lớp/vùng reset đúng các trường phụ thuộc; Làm mới dữ liệu không reset preference. Không thêm ô search vào Kho khi chưa có cơ chế tìm kiếm; chỉ nhớ search ở view hiện có. Không lưu cursor, blueprint, auth data hoặc thay đổi gallery capture/batch/retention. Founder manual QA và permission debug theo AGENTS§27; evidence ở nhật ký.


## Tham chiếu SGK tùy chọn

Sản phẩm là game hỗ trợ học toán và tạo hứng thú, không yêu cầu bám sát hay phủ đủ SGK. Mọi game mới hoặc sửa qua Tạo/Sửa/OCR được chọn **Không liên kết SGK**; game có mapping nhưng kỹ năng chưa đối chiếu cũng được xuất bản. Không thêm toggle bắt buộc xác minh cho từng đảo/game. Nếu tham chiếu sách thì giữ nguồn Kết nối tri thức với cuộc sống và chỉ khai báo bài/trang/đã đối chiếu khi có căn cứ; không tự tạo xác nhận hoặc gán mapping giả để qua gate.

`requirePublishable` không còn yêu cầu `target_skill_id` khác `unmapped`, topic>0 hoặc curriculum `is_verified=true`. Compiler toán học/đáp án, exact-revision/runtime preview acceptance theo flow hiện hành, quyền author/publish, origin, immutable history và placement/release/progression vẫn giữ. Metadata thiếu dùng `unmapped`, topic0 và tên chủ đề rỗng; schema/lớp/vùng vẫn hợp lệ. Chọn node rõ ràng thì server kiểm node đúng lớp/vùng và lấy metadata canonical; ID sai vẫn báo lỗi, không tự đổi thành liên kết khác.

Form Tạo/Sửa có lựa chọn không liên kết. PUT bỏ field giữ metadata cũ, `curriculumNodeId:''` chủ động bỏ liên kết; PATCH tại preview cũng cho bỏ liên kết qua revision mới, giữ grade/payload/history và cần chơi thử revision mới. OCR có chọn đảo riêng, SGK là phần tùy chọn; không liên kết không ép chọn topic hay suy đảo từ SGK. Công tắc Đã đối chiếu chỉ ghi trạng thái metadata và không là điều kiện publish. API catalog/client vẫn nhận đúng revision Admin; không thêm nguồn game riêng hoặc tự publish/khôi phục game ẩn.

Kiểm hồi quy độc lập bằng `pnpm check:optional-curriculum` (PostgreSQL in-memory, không ENV/browser/live DB). Trạng thái rollout và QA ghi duy nhất ở [nhật ký](../../CHANGELOG.md#four-gameplay-bugs-2026-10-05).

## Đối chiếu SGK cho kỹ năng có sẵn

Trang Chương trình & kỹ năng có công tắc **Đã đối chiếu SGK** trên từng kỹ năng. Người quản trị bật sau khi kiểm với ấn bản SGK đang áp dụng; tắt để đưa về chưa đối chiếu. Lưu ngay, khóa công tắc khi đang gửi, chỉ cập nhật giá trị/badge/bộ đếm sau server confirm và hiện thông báo lỗi nếu thất bại. Editor không có quyền publish thấy công tắc disabled; server kiểm phiên/origin/capability publish cho cả hai trạng thái.

PATCH `/api/admin/curriculum` nhận nodeId,regionId,gradeLevel,isVerified boolean; chỉ cập nhật is_verified của node đúng lớp/vùng đang tồn tại, không upsert hoặc ghi đè mã/tên/chủ đề/liên kết game. ID sai/lớp-vùng lệch trả404; input malformed trả400. Mutation invalidates cache curriculum/dashboard và cập nhật cache chủ tài khoản bằng response đã lưu. Tắt cờ không tự ẩn game hoặc sửa immutable revision; trạng thái đối chiếu chỉ là thông tin tham chiếu, không chặn lần xuất bản tiếp theo. Thao tác công tắc là xác nhận của Admin, không phải hệ thống tự thẩm định SGK. UI API evidence và manual QA xem [nhật ký](../../CHANGELOG.md#curriculum-verification-switch-2026-10-06).

## Boss Sông chọn 10 game đã xuất bản

B10 giữ `review_manifest` và profile/schema lịch sử, thêm `bossSelection: published_region` để chọn10 **game đầy đủ**, thay vì10 câu cấu hình riêng. Form Tạo/Sửa và phần review payload có lựa chọn nguồn rõ ràng; nguồn Sông tải cùng `/api/learning/catalog?regionId=subtraction_river` với client, hiện tên/phiên bản và báo chưa đủ10. Missing/manual mode giữ renderer03GPlus và dữ liệu cũ; mode mới dùng GameplayBossRunScene. `questions` lịch sử vẫn được lưu/validate để bảo toàn revision, nhưng không dùng cho lượt mode mới.

Mỗi lượt mới lấy catalog placement đã published cùng worldId, bỏ boss explicit, boss_review, review_manifest và bản nháp/ẩn/xóa; lấy10 level khác nhau không lặp, xếp difficultyRank tăng dần. Bao gồm game legacy drag_drop và game nhiều câu; mỗi game giữ toàn bộ thao tác/câu hỏi của chính runtime đó. Không ép mỗi game thành một câu hoặc chuyển sang hình minh họa cũ. Bộ chọn, blueprint, contentVersionId và practice của từng vòng được snapshot theo childId/bossRunId; cập nhật Admin giữa lượt không đổi bộ đang chơi. Replay/tiếp tục dùng coordinator và proof boss hiện hành; không award level thường cho vòng practice. Kho có dưới10 game thì trở về trạng thái thông báo hữu hạn, không chèn game cũ/trùng. Catalog rỗng của Sông từ DB trả empty source database, không hồi sinh source fallback.

Admin saved preview mang đúng worldId/grade/revision/campaign metadata từ immutable row. Preview boss dùng cùng pool/coordinator và renderer con; context preview chỉ trong memory, chuyển vòng qua callback pinned, không ghi profile/run/reward thật. Draft preview Sửa giữ worldId của form qua server compile. Actor lấy `bossActorAssetId` đã chọn trong form, dùng gỗ chuẩn và nền vịnh canonical cho Sông. Không đổi ID, placement, reward policy hoặc lịch sử revision khi chuyển mode.

Luồng chuyển vòng preview phải dùng ScenePlugin của **game con đang chạy** để dừng game đó và mở coordinator; không gọi start từ coordinator đã shutdown khiến scene con hoàn tất che màn kế tiếp. Context seed chỉ đưa vào init lần đầu; những lần coordinator chạy lại dùng context truyền hiện hành, giữ introSeen, completed và đáp án tích lũy. finishPinned truyền scene hoàn tất vào callback.

Khi kết thúc10 vòng, Canvas gửi `bossRounds` gồm levelId/contentVersionId/answers từng game cùng tổng answers. Endpoint accept xác thực ticket/version/runtime như cũ, nạp độc lập immutable child revision thuộc placement thường hiện published/active cùng đảo/lớp, rồi compile/chấm **mọi câu của từng game**. Không chấm10 questions lịch sử không dùng của boss v2. Proof thiếu/trùng/game khác đảo/đáp án sai/nguồn draft hoặc đã thay revision đều bị từ chối; nguồn đổi giữa lượt thì chơi thử lại để xác nhận nguồn hiện hành. Các mode boss manual/game thường vẫn dùng scoreContent như trước. Preview sửa đáp án sai ghi đáp án cuối; first/retry/practice của bài kiểm tra giữ chính sách đáp án cũ. Runtime handshake dùng phase3-v25-boss-preview-flow để tránh xác nhận bằng client cũ.

Boss Sông kết thúc chơi thử bằng `VictoryScene` chung: sao lần lượt hiện, rương mở, hạt sồi bay về bộ đếm, avatar đã chọn/Nene và Hải Ly canonical nhún mừng trên nền vịnh. Reduced motion dùng trình bày tĩnh của màn thưởng. Preview chỉ minh họa quà theo campaign policy, không ghi thưởng/tiến độ hoặc lời chúc chinh phục lần đầu; nút đóng trở về trang preview. Lượt chơi thật tiếp tục dùng kết quả đã ghi và gate chinh phục đảo hiện hành. Không cần tạo revision nội dung mới khi chỉ cập nhật runtime trình bày.

Visual fingerprint tự đổi theo source, blueprint mode phân biệt cache; giữ batch/repair gallery hiện hành. Source checks không thay Founder manual Canvas và server-confirm WebP. Lưu revision nháp không có nghĩa đã publish/client catalog dùng revision đó. Evidence ID/revision/pool và các kiểm chứng tại [nhật ký](../../CHANGELOG.md#river-published-boss-pool-2026-10-06).

### Thao tác xuất bản bản đồ Sông trong Admin

Vào **Quản lý bản đồ** → chọn Lớp1 → Sông Phép Trừ → Xem chi tiết (`/maps/1/subtraction_river`). URL cũ `/curriculum/maps/subtraction_river` redirect để giữ bookmark; SGK không còn chứa nút biên soạn map. UI chỉ review Canvas, trạng thái/điều kiện và nút **Xuất bản bản đồ Sông**; không yêu cầu nhập mã nền, cao độ, khoảng cách hoặc lưu nháp. Review dùng preset V5 với nhịp cao thấp và đường nối cong chung client/preview, placements Admin thật. Nút xuất bản xác nhận manual review, tự lưu immutable draft nếu cấu hình thay đổi rồi publish với expected draft/published head và catalog fingerprint đã review. Không xuất bản khi Canvas chưa dựng, pool/gate chưa đạt hoặc tài khoản không phải admin. Snapshot client tự tải; không nhập tay. Trạng thái server không thay thế kiểm tải trên thiết bị bé. Published revision lịch sử giữ nguyên; revision mới chỉ tới client sau khi Admin bấm xuất bản.

### Quản lý bản đồ chung theo lớp

Tên và URL gốc quản lý bản đồ lấy từ `admin-map-navigation.ts` dùng chung cho sidebar, heading, back link và detail URL; hai sidebar desktop/mobile dùng cùng navigation. Thứ tự điều hướng bắt đầu bằng Không gian làm việc → Tổng quan, sau đó Nội dung game → Quản lý bản đồ, rồi các nhóm sư phạm/khảo thí/cấu hình; thêm feature không được đẩy Tổng quan xuống dưới. Sidebar **Quản lý bản đồ** dẫn `/maps`, chọn lớp1–5 rồi hiển thị các vùng từ `game_region_catalogs.grade_level` hiện hành, không tạo catalog source hoặc giả danh sách các lớp chưa có dữ liệu. Mỗi card có tên, lớp, trạng thái **Đã xuất bản / Đang đóng / Chưa triển khai**, số game thường/boss đã publish, Xem chi tiết và Xuất bản/Đóng khi đủ capability. Detail `/maps/<grade>/<region>` có cùng luồng review Canvas; URL Sông cũ redirect về detail mới.

- Runtime hiện có Rừng/Làng/Sông Lớp1. Rừng/Làng review dùng đúng preset layout và canonical background của client; không tái sử dụng cảnh Sông. Sông tiếp tục dùng immutable map revision/CAS. Các lớp khác hiển thị dữ liệu đã đăng ký; chưa có map thì báo chưa đăng ký, có metadata nhưng chưa có runtime thì chưa triển khai, không cho publish.
- Trạng thái phát hành lưu riêng tại `game_map_release_controls`, gắn region/lớp, revision CAS và Admin audit. Chỉ admin có quyền publish/close; API kiểm grade/region từ database, capability và pool/compiler/boss trước mở. Việc đăng nhập hoặc metadata active không tự mở map chưa làm.
- Đóng chỉ thay release control, giữ published map head/revisions, game lifecycle, placements và child progress. Xuất bản lại Rừng/Làng chỉ mở release sau kiểm pool; Sông phải có phiên bản map đã xuất bản và qua gate. Khi chưa có head, card dẫn review trước publish. Không tự sửa/publish các game khi đổi map state.
- GET không chạy migration. Explicit state mutation provision bảng additive trong transaction; schema.sql chứa cùng định nghĩa. Không có ENV mới. Bản đồ lịch sử Rừng/Làng không bị tạo bản revision giả hoặc thay ID khi đưa vào manager.
- API public map-availability dùng cùng status reader; catalog/region-map tôn trọng close. Client tải availability khi vào map, giữ trạng thái đóng đã nhận khi offline và cập nhật theo API, dựng landmark khóa và chặn vào path. Catalog closed là empty authoritative; không dùng seed để phục hồi. Run đang pin revision không bị xóa đáp án/lịch sử do đóng map.
- Thêm lớp/đảo tương lai: đăng ký metadata đúng grade/region, runtime/layout/background/preview, release capability, compiler và published placements; map mới dùng immutable Admin-first revisions. Không chỉ bật capability cho một map chưa triển khai. UI/route/state storage dùng chung, không thêm menu riêng cho từng đảo.

Kiểm source: `pnpm check:map-management`, `check:region-map-publication`, `check:region-map-snapshot`, typecheck Web/Game; QA thật preview/publish/close/client do Founder manual theo quyền browser hiện hành.

## Lâu Đài — bộ bản nháp TG01–TG13

Kho game có action rõ ràng **Lưu 13 bản nháp Lâu Đài** khi chọn Lớp1/vùng time_castle. Các proposal deterministic là dữ liệu authoring, không phải catalog client. Mỗi station TG01–TG13 được bind với blueprint Admin qua authoring set `time-castle-approved-2026-10-11`; POST idempotent, giữ ID/revision đã sửa/ẩn/xóa và từ chối trùng mẫu không có provenance thay vì ghi đè. Không ghi khi mount; từng lần lưu phải có server confirmation, timeout hữu hạn và tiếp tục từ phần còn thiếu. PublishImmediately luôn false; campaign thường2/boss1, SGK tùy chọn.

TG01–TG12 là các mẫu công khai `castle-*` trong nhóm Thời gian, có teacher controls cho Tạo/Sửa/OCR review. TG13 dùng B10 với published_region/time_castle, Rồng canonical và pool12 profile; không tạo mechanic boss riêng. Preview bản nháp nhận pool nguồn Admin cùng lớp/vùng có immutable revision và placement, pin chỉ trong memory của preview; không đưa draft vào cache client/offline. Preview review này không tạo bằng chứng đủ điều kiện xuất bản: action accept vẫn yêu cầu10 nguồn published/revision hiện hành và proof toàn lượt.

Compiler/replay/scoring và renderer chung được mô tả tại [contract Lâu Đài](mechanic-contracts.md#lâu-đài--castleversion1). Gallery dùng fingerprint live từ renderer/model/default/asset/font và runtime revision; card vẫn chỉ tải ảnh WebP đã lưu. Tạo ảnh/resume/Thử lại ảnh cần action được phép và server xác nhận. Cách lưu cả bộ nháp không cấp quyền tự mở browser, chơi test, xuất bản, release hoặc deploy.
