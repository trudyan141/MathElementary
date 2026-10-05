> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3 — Hợp đồng content, Admin và dữ liệu của bé

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](../../CHANGELOG.md); không append log vào đặc tả này.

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

Theo yêu cầu Founder dựng tất cả draft trước manual feedback, R01–R08 có card/default/form Tạo–Sửa/OCR/compiler và cùng runtime preview/client; M2/M3 reuse bus, B10 tổng hợp đúng10 câu. Template không tự tạo placement hoặc publish nội dung. R08 có miền10/20 non-borrow; kỹ năng trong20 chưa đối chiếu SGK phải còn gate publish. S04 storyVersion4 opt-in NPC nhỏ cầm rổ, metadata-only không nâng historical version. Thứ tự nối tiếp ở form tạo phải lấy cả game nháp từ Admin đúng lớp/vùng, giữ số người biên soạn đã nhập khi request về muộn. [Report review](reports/subtraction-river-drafts-2026-10-06.md) có mapping instance Admin và diễn giải từng thao tác; trạng thái/evidence tập trung ở [nhật ký](../../CHANGELOG.md#subtraction-river-current-handoff).

## Đổi thứ tự placement trong form Sửa

Form Sửa dùng chung cho mọi mechanic nạp `blueprint.pathOrder`/`placementId` từ API chi tiết (cùng ordinal theo lớp/vùng với Kho/Admin/Game). Trường số nguyên≥1 là thao tác explicit; chỉ gửi `orderIndex` khi khác thứ tự đã nạp. Bỏ trống/không sửa giữ nguyên placement. Khi lưu, backend serialize bằng lock placement trước blueprint, giữ transaction với immutable revision; chuyển màn tới ordinal yêu cầu, chèn giữa các peers cùng lớp/vùng và cập nhật những slot liên quan qua số âm tạm để tránh UNIQUE conflict. Giữ ID, is_boss, prerequisite policy và revision lịch sử; các lớp khác giữ thứ tự tương đối. Số vượt cuối clamp về cuối. Không tự thêm placement cho bank chưa gắn, không tự phục hồi deleted/hidden hoặc publish. Nhiều placement cho một blueprint cần editor theo placement; đổi lớp/vùng cùng thao tác reorder bị từ chối rõ để tránh chuyển tuyến ngoài ý muốn. Game chưa có placement hiển thị hướng dẫn thay vì tự gắn lên tuyến.

Gate debug/test/manual theo AGENTS§27/8; evidence ở [nhật ký](../../CHANGELOG.md#admin-edit-station-order-2026-10-06).

## Ghi nhớ bộ lọc và tìm kiếm Admin

`useSavedAdminFilters` lưu view preference localStorage theo namespace v1 + Admin userId + view, không là nguồn nội dung/catalog. Kho game nhớ grade/region/skill/status; thư viện mini game nhớ search/category, dùng chung cho các form có picker. Khôi phục sau mount, tách tài khoản, persist ngay khi người dùng đổi để navigation không mất lựa chọn; dữ liệu lỗi/storage bị chặn fallback an toàn. Sau curriculum load thành công, bỏ vùng/kỹ năng không thuộc metadata hiện hành, không xóa lựa chọn chỉ vì query đang tải/lỗi. Đổi lớp/vùng reset đúng các trường phụ thuộc; Làm mới dữ liệu không reset preference. Không thêm ô search vào Kho khi chưa có cơ chế tìm kiếm; chỉ nhớ search ở view hiện có. Không lưu cursor, blueprint, auth data hoặc thay đổi gallery capture/batch/retention. Founder manual QA và permission debug theo AGENTS§27; evidence ở nhật ký.
