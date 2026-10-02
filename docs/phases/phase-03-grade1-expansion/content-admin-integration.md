# Phase 3 — Hợp đồng content, Admin và dữ liệu của bé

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
