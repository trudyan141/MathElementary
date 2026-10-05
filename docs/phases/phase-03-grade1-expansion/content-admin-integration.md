> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3 — Hợp đồng content, Admin và dữ liệu của bé

> **Scope/contract hiện hành — 04/10/2026, sau gate 3.A:** đọc [audit source](catalog-source-audit-2026-10-04.md) và [Founder plan](founder-review-plan-2026-10-03.md). Scope 110 curated nodes (17 seed Rừng +93 mới), 17 preset legacy nâng cấp tương thích ngược +18 hồ sơ H1–M3; thử đủ 33 dạng bài; 03M có layout riêng, tổng dự kiến 20 layout. Gameplay toàn catalog (3.B) → Admin manual create/edit/Canvas playtest (3.C) → mapping từng node (3.D) → từng đảo (3.E). Các bảng 64-row/54 concepts, 03M reuse-only, 03D practice-only hoặc gate toàn bộ mapping đảo trước gameplay bên dưới là baseline lịch sử đã được thay thế ở các điểm này; giữ để truy vết. Không lấy số liệu cũ làm scope mới. Các yêu cầu art/input/animation/version không mâu thuẫn vẫn áp dụng.

**Source thực tế cần xử lý:** form preview hiện static; saved preview chơi được nhưng practice whitelist chưa đủ catalog. Draft create hiện tạo placement, compiler worldId mặc định Forest, history version chưa pin mechanic riêng. BossRun hiện chọn whole level. Không xem các trạng thái đích bên dưới là source đã hoàn thành; xem audit §6–7 để triển khai đúng version và giữ game cũ.


> Thiết kế draft 02/10/2026; dùng architecture/API hiện có. Tên field/version mới dưới đây là proposal cần đối chiếu schema Phase 2 trước migration. Không có migration hay ENV mới trong lượt docs.

Đọc [mô tả nâng cấp bằng tiếng Việt](nang-cap-mini-game-va-cau-hinh-admin.md) để xem ví dụ game/Admin và tương thích ngược. Theo Founder 02/10/2026, đây là game bổ trợ tạo hứng thú, không yêu cầu mapping phủ toàn bộ SGK. Source metadata chỉ ghi điều đã xác minh; điều kiện xuất bản hiện có vẫn giữ đến khi có thay đổi được duyệt.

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

Trong vùng mở tuần tự theo records/prerequisites duyệt. Giữa vùng dùng objective graph; server capability/release policy và progress hợp lệ quyết availability. Client direct URL/fast-track không thay proof. `isBoss` explicit; region completion không phải danh sách mọi bank question hoặc số node hiện visible.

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

## 3.B manual catalog delivery — 04/10/2026

Create/Edit share Phase3Fields and canonical defaults for18 H–M +13 enhancement choices +B10. Actual GAME_TEMPLATES49 choices; legacy17 IDs unchanged. Primitive fields have Vietnamese labels and enum selectors; arrays/manifests have editable JSON with semantic validation. Invalid input stops the old draft Canvas; no silent payload fallback. `/games/new?template=H1` selects a known preset. Inline interactive toggle plays a pinned draft without rewards; saved preview still owns acceptance of exact version/hash/revision, and supports practice v2 for21 mechanics. Existing immutable-mechanic API remains; change to a different mechanic creates a separate blueprint.

New authoring needs no ENV/migration/dependency. Keep local/Vercel keys from existing setup; deploy matching Web/Game revision phase3-v17-catalog-35. Draft placement behavior/source verification/publish exceptions and non-Forest availability remain3.C/3.E work; gameplay delivery has not changed those policies. [Vietnamese handoff/report](reports/phase-3b-manual-handoff-2026-10-04.md).

## Chọn preset bằng ảnh — 04/10/2026

Form Tạo game dùng modal49card, ảnh từ default Phaser scene và mô tả thao tác cụ thể. Virtual rows, một generator Canvas và cache có visual revision/default blueprint; inline preview tạm dừng khi modal mở. Chọn mẫu vẫn đi cùng flow config/validate/preview/save cũ. Không thumbnail job nào được ghi nội dung/attempt/reward. Sửa game hoặc asset/layout/font/default phải invalidate và chụp mới trong cùng lượt sửa; ảnh xuất sẵn phải xuất lại và đổi manifest/cache key. [Owner contract](admin-game-gallery.md). Manual QA pending.

## Admin L1 và gallery cache — 04/10/2026

Runtime `phase3-v20-chibi-manipulatives`, Web/Game đồng bộ. L1 thêm chọn khối mục tiêu trụ/nón và checkbox2–4 khối hiện; compiler chặn thiếu target/trùng/ngoài domain. Dữ liệu cũ không có `solids` vẫn2 loại, replay không làm hỏng domain được chọn. 49preset không tăng, chưa tự publish/map SGK. Gallery giữ ảnh DOM decoded qua virtual scroll, encoded memory/IDB; invalidate theo source/art/default, không theo mount. [Report§11](reports/phase-3b-manual-handoff-2026-10-04.md#11-sửa-mỹ-thuật-hikl-và-nền-bài-học--04102026), Founder QA pending.

## Sông Phép Trừ — Founder duyệt mini game và manual Admin05/10/2026

Founder đã duyệt ba mini game mới (Vớt lá, Chuyển lô gỗ, Chọn nhánh giao hàng) và ba extension (Ghép đơn phần còn, Lấy bớt cân bằng, Thuyền hai bến). Quy tắc Admin-first đã có tại [AGENTS.md§20](../../../AGENTS.md#20-admin-là-nguồn-chuẩn-cho-game-mới--founder-05102026); bổ sung checklist cụ thể để Founder tự kiểm trong Admin:

1. Mỗi loại mới có thẻ/mã mẫu và mô tả thao tác trong thư viện, default hợp lệ, ảnh gameplay thật theo gallery contract. Extension có mode/config riêng nhìn thấy trong form, không chỉ nhánh source ẩn.
2. Tạo/Sửa/OCR review hỗ trợ đầy đủ cấu hình số lượng, range/replay, phần lấy đi/ô thiếu, nhóm/lô, nhánh/đơn hàng, campaign/boss/lớp/vùng/kỹ năng theo mechanic. Không tự OCR đoán dữ kiện không chắc; Admin review cấu hình trước lưu.
3. Draft/config preview và saved preview chạy cùng compiler/runtime/asset với client; Founder thử đúng/sai/undo/chuyển bước/retry/replay/mute/giảm chuyển động, đọc lỗi validator rõ. Preview không sửa tiến độ/thưởng bé.
4. Tạo instance trong Kho Admin, lưu ID/immutable revision, preview/manual accept rồi publish + placement/map revision theo scope được duyệt; API client trả đúng revision. Không chỉ thêm source hoặc nhập draft rồi gọi là xong.
5. Mọi update scene/asset/font/default phải invalidate gallery revision, giữ batch/resume/repair/retention, ảnh saved WebP được server confirm. Ghi evidence ID/revision/parity/regression và Founder QA, không claim chụp/duyệt ảnh nếu chưa làm.

Chưa triển khai sáu loại/mode trong lượt docs; việc Founder duyệt ý tưởng không thay thế manual Admin/Canvas QA. Founder đã chốt tăng dần trong10→đến20; default/replay trong Admin phải giữ đúng range từng trạm. Cha mẹ Google đúng chủ được chọn mở đảo đã hoàn thiện/released/publish ngay khi tạo nhân vật; không cần bé qua màn trước, không thay completed/reward, guest không tự đổi quyền.
