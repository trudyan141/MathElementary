---
RequestFeedback: true
UserFacing: true
Status: draft-for-Founder-review
Updated: 2026-10-01
---

# Phase 2 — Kế hoạch triển khai từ source hiện tại

> Đây là plan bàn giao cho Antigravity, chưa phải bằng chứng implementation hoặc nghiệm thu. Hai field trên là yêu cầu cho native Interactive Artifact Plan; file Markdown trong Codex không tự tạo thẻ Antigravity. Antigravity phải đưa nội dung này vào artifact với `RequestFeedback: true`, `UserFacing: true` theo AGENTS Rule 11, giữ góp ý Founder và cập nhật file này sau review.

## 1. Mục tiêu và trạng thái đầu vào

Founder xác nhận cuối lượt 01/10/2026: **Phase 1 DONE, map/kho đồ đã fix, không còn bug được báo**. Baseline source `266df0a` (`update source phase 1 done`). Phase 2 kế thừa sản phẩm đã hoàn tất; bỏ điều kiện chờ sửa bug hoặc làm lại Phase 1. Xác nhận này thay mốc ~99% trước đó; không chuyển thành log Google OAuth/Neon/TTS integration do agent chạy trong task docs.

Phạm vi Phase 2: Admin CMS Lớp 1, nội dung versioned trên Postgres, tạo thủ công và OCR PDF/DOCX/ảnh, review bằng runtime Phaser thật, xuất bản/ẩn/xóa mềm, tra cứu người học, tạo/giao bộ bài vào hòm thư, Exam Path riêng trong Canvas. Bé/phụ huynh chỉ chơi và xem kết quả.

Không mở năm vùng còn khóa hoặc xây nội dung 54 level còn lại ở Phase 2; đó là Phase 3. Không mở Lớp 2–5, chín avatar đang khóa, dashboard phụ huynh, OCR trong client hoặc LLM khi bé đang chơi. Bài trường học là bài luyện mô phỏng; không tuyên bố đề/chấm chính thức của trường.

## 2. Những gì source thực sự đã có

| Nền hiện tại | Bằng chứng source | Phase 2 kế thừa / cần đổi |
|---|---|---|
| Phaser 4.2.1 pinned, Vite; Next 14.2.13, React 18, Better Auth, pg, Zod | `apps/game/package.json`, `apps/web/package.json` | Giữ nền; dependency mới chỉ thêm khi package cần, pin/lock và kiểm compatibility; không tự nâng framework đồng thời |
| 23 ID client; 10 seed, 03D luyện xếp dãy riêng | `apps/game/src/main.ts`, `docs/seed-levels-phase1.json` | Reuse scenes; `04/04B` là kết quả, gameplay là `03–03G` |
| Tối đa ba profile theo parent, ba avatar MVP, namespace childId, guest local | `packages/shared-types/src/profiles.ts`, `avatars.ts`, `apps/game/src/services/profileRoster.ts` | Không suy ra profile đầu tiên; giao đề bằng childId, guest không xuất hiện trong danh sách cloud Admin |
| Better Auth Google và Postgres sessions; thiếu config thì auth unavailable | `apps/web/src/lib/auth.ts`, `access.ts` | Chưa có role/2FA Admin; không dùng Dev Mock làm bằng chứng phiên thật |
| Profile/attempt/base reward/quest reward/tombstone | `apps/web/src/lib/schema.sql`, `game-store.ts` | Giữ tên bảng, ID text, số dư, inventory; schema mới additive |
| APIs roster/import/delete, cosmetics, history, sync, complete | `apps/web/src/app/api/` | Mở rộng có tương thích; không thay bằng hệ bảng users/children cũ trong bản thiết kế |
| Seed import trong path, practice, chấm, completion và guest import | `regionPath.ts`, `practice.ts`, `learning-validation.ts`, `profile-import.ts`, `complete-level/route.ts` | Di chuyển TẤT CẢ consumers qua versioned repository; chỉ thêm catalog endpoint chưa đủ |
| Practice deterministic bằng descriptor `{version:1,seed,levelId}` | `packages/shared-types/src/practice.ts`, `practiceSession.ts` | Giữ generator v1 và replay descriptor cũ; practice không sao/sồi/unlock/quest; retry giữ đề |
| Gameplay còn dispatch riêng `nf_009 → 03E`; dữ kiện truyện mẫu ở adapter | `regionPath.ts`, `lessonSession.ts` | Chuẩn hóa template/variant và dữ kiện, không nhân rộng nhánh levelId vào game mới |
| Offline shell/art qua SW, data/history/queues trong localStorage/IndexedDB | `apps/game/offline-cache-plugin.mjs`, `services/api.ts`, `eventStore.ts`, `offline.ts` | SW đang loại `/api/`; phải thêm cache dữ liệu versioned có namespace, không cache auth/Admin bằng SW |
| Hòm thư hiện tại là remediation, chưa có giao đề | `RemediationQuestScene.ts`, shared `remediation.ts` | Thêm loại thư, giữ thư câu sai và chính sách thưởng hiện tại |
| Không có Admin pages, OCR worker, R2 service, catalog/exam tables | source inventory ngày 01/10/2026 | Toàn bộ phần này là deliverables mới, không đánh dấu có sẵn |

Chỉ `packages/shared-types` đang tồn tại; `curriculum-engine`, `question-engine` trong tài liệu cũ là ý tưởng, không phải dependency hiện có. Mở rộng shared-types hoặc tạo package mới khi có nhu cầu chia sẻ validator thật; không dựng nhiều package rỗng.

## 3. Contracts phải giữ xuyên các gói

### 3.1 Sáu vùng và nội dung chính

| regionId | Tên canonical | Core levels (Phase 3) |
|---|---|---:|
| `number_forest` | Rừng Số Học | 10 |
| `addition_village` | Làng Phép Cộng | 12 |
| `subtraction_river` | Dòng Sông Phép Trừ | 12 |
| `shape_city` | Thành Phố Hình Khối | 10 |
| `measurement_mountain` | Đỉnh Núi Đo Lường | 10 |
| `time_castle` | Lâu Đài Thời Gian | 10 |

Catalog có sáu vùng để Admin quản lý; chỉ Rừng có core content runtime hiện tại. Tách `blueprint` (nội dung), `placement` (node đường chính), `exam item` (câu trong bộ đề). Publish vào ngân hàng không tự thêm core node. Một blueprint có thể dùng trong đề và placement riêng; `order` không nằm chung với nội dung bất biến. Bonus content ưu tiên giao qua đề; core placement sửa bằng thao tác riêng có preview tác động, không tự tạo level thứ 65.

Topic/lesson/outcome phải lưu nguồn/ấn bản/reference và trạng thái `unverified|verified`. Giữ metadata seed để tương thích nhưng không nâng thành claim đã đối chiếu SGK 2026–2027. Admin không được tự đổi grade sang 2–5. Không hardcode toàn học kỳ 1 chỉ 0–10; giới hạn theo template/outcome đã kiểm chứng. Các mechanic mới Phase 3 vẫn qua gate curriculum riêng.

### 3.2 Nội dung, trạng thái và lượt chơi bất biến

- Định danh ổn định `blueprintId`; bản đã duyệt/publish có `blueprintVersionId`, `schemaVersion`, `templateId`, `templateVersion`, source, Mức 1/2/3, payload, validation report, audio/art keys. Bản published/approved immutable; sửa tạo draft revision, review lại rồi đổi active pointer. Hidden không được dùng để bỏ qua review.
- `draft|published|hidden|deleted` là lifecycle; validation/source review là trường độc lập. Hidden đã duyệt có thể chuẩn bị cho tuần sau nhưng không được gửi cho bé trước khi publish. Soft-delete không xóa versions đã tham chiếu.
- Lượt campaign/exam pin version và snapshot placement/đề khi bắt đầu. Thêm hoặc đổi thứ tự không làm đổi bài đang chơi; nội dung mới hiển thị ở lần refresh an toàn sau lượt. Không hứa cập nhật realtime giữa câu.
- Hide/delete chặn khởi tạo lượt mới từ catalog; lượt đã bắt đầu và queued offline events vẫn chấm theo phiên bản cũ. Bài đã giao giữ snapshot được phê duyệt; thu hồi assignment là thao tác riêng. History vẫn có dữ liệu cũ, không gọi latest để dựng lại đáp án cũ.
- Core graph: mỗi vùng có order duy nhất, boss flag rõ; prerequisites không vòng, không trỏ vùng/nội dung chưa hỗ trợ. Chặn ẩn/xóa core node đang là prerequisite, trừ khi cùng transaction thay placement hợp lệ. Hoàn thành cũ vẫn tính; chèn node không relock những bài bé đã hoàn thành. Không unlock vùng khác chỉ vì thêm blueprint.
- Attempts mới gắn `mode`, run/instance, version, question/item và childId. Server lấy đáp án từ version/generator, tự tính kết quả, không tin `isCorrect`, điểm hoặc số dư client. Event trùng cùng nội dung ACK idempotent; cùng eventId khác owner/payload phải reject. Thêm bounds/pagination cho lịch sử, không trả toàn bộ mọi người học.

### 3.3 Bộ đề được giao

- Đề draft gồm N item theo thứ tự; mỗi item tham chiếu immutable blueprint version đã publish. Mỗi node là một câu gốc được game hóa; nếu câu có nhiều phần tương tác, báo cáo giữ ánh xạ subquestion, không nhân số câu N ngầm. Boss/compound blueprint chỉ được chọn khi adapter hỗ trợ rubric/item semantics; không tự coi boss ba bước là một câu đơn giản.
- Publish đề tạo exam version bất biến; giao đề tạo assignment riêng từng childId. Broadcast mặc định chụp danh sách cloud Grade 1 children tại thời điểm gửi; bé đăng ký sau không tự nhận. Gửi lại cùng dispatch key không tạo thư trùng; thay đề không sửa assignment cũ.
- Exam Path nhận `assignmentId`, backend kiểm parent owns child, assignment recipient, version. `examId` chỉ là ID thư viện đề, không đủ cho quyền/tiến trình. Guest chơi core đã tải nhưng không nhận đề cloud; import guest không tự nhập assignment của profile khác.
- Node chưa làm → đang làm → đã làm, lưu theo assignment/item/run. Cho chọn node để làm, không áp campaign prerequisites cho đề. Close gameplay về Exam Path; close Path về hòm thư; resume giữ đúng câu. Refresh/đổi thiết bị khôi phục acknowledged progress, không mất queue local.
- First run lưu đáp án đầu, Mức 1/2/3, active duration/hints và kết quả gốc. Khi mọi item có kết quả thì complete được dù còn câu sai; sau đó đề nghị làm lại câu sai. Remediation run chỉ chứa câu sai và dùng cùng version; practice replay toàn đề giữ snapshot, tách khỏi điểm gốc. Không dùng campaign completion/reward cho exam.
- Chính sách đề xuất: thưởng sao/sồi/huy hiệu của đề chỉ một lần mỗi assignment khi đạt điều kiện Admin đã cấu hình (`complete` hoặc `all_correct`), server quyết định; nếu đạt điều kiện sau retry chỉ nhận một lần. Replay không thưởng hoặc mở khóa core. Award transaction đồng bộ exam ledger và profile wallet, không thay luật base/quest đã có. UI tách số câu đúng khỏi số sao thưởng; không gọi 5/5 câu đúng là 5 sao khi reward config khác.
- Mặc định không countdown/phạt hết giờ; ghi active duration. Đồng hồ cát thân thiện chỉ là tùy chọn thời gian tham khảo và tắt được. Deadline thu hồi/expiry nếu bổ sung phải rõ offline grace, không xóa history. Bản đầu không cần scheduling/hard deadline để làm đủ giao/nhận/tiếp tục/làm lại.

### 3.4 Runtime, preview, art và UX

- Template registry lưu `templateId/variant → sceneId`, schema/generator/validator/capability và asset consumers. Interaction enums hiện tại gồm tap_count/drag_drop/number_line/compare_balance/sort/puzzle_gate/boss_review; `03E` đang là story adapter, chưa có enum missing_number riêng. Migrate `nf_009` bằng explicit story variant, giữ IDs/questions/practice proofs. `03D` hiện là supplemental practice, không tự biến thành core/reward mechanic.
- Tổng quát hóa loaders/model/scene để nhận resolved blueprint/run context thay lookup seed trong từng scene; áp cho TapCount/Puzzle/Lesson subclasses/Sorting/result/retry/mailbox/journal. Render payload thực, không tự thêm Bác Gấu/4+5 khi OCR có dữ kiện khác. Câu cần asset hoặc template chưa hỗ trợ phải giữ blocked, không sinh game giả.
- Preview dùng cùng game build/templates/assets trong iframe vào entry riêng. Typed bridge có handshake, previewSessionId, exact origins, schema validation và revision ID; không truyền admin credential/source URL vào canvas, không gửi message wildcard. `mode=preview` dùng profile giả ba hero có sẵn và memory stores; không hydrate family roster/SW data/attempt/complete/cosmetics APIs, không ghi localStorage/IndexedDB người chơi. Playtest acceptance gắn đúng revision; sửa sau preview vô hiệu hóa acceptance cũ.
- Exam inbox/Path giữ Chibi Storybook, `#5C3D2E`, chosenAvatarId Bo/Miu/Dino, Nene, canonical controls/poses/fonts/math sprites. Canvas 100%, không DOM/SVG/icon web trong client. Tên đề/caption Việt ngắn được phép theo Founder contract 01/10, hình/voice là affordance chính; không bake title/lock vào PNG.
- `autoHints` OFF và `showLevelRequirements` ON độc lập như code hiện tại. Idle 3s chỉ khi autoHints bật; mute không tự bật hint. Chạm node → hop → gameplay, không thêm nút Chơi lên path. Giữ feedback completion gate, pause, resize, reduced-motion và không lộ đáp án bằng prop/counter.
- Close dùng `safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)))`, `safeY=110`, sprite 76×76, hit area >=80×80; các controls khác >=64×88. Không dùng quy tắc close canvas cho layout web Admin.
- Inventory consumers toàn phase trước generation; reuse shared assets. Mockup chỉ tham khảo; không crop pixel mockup. Tạo độc lập phần thiếu, review rồi code/run/manual QA từng client view; không generate toàn bộ art trước code màn đầu.

### 3.5 Kho đồ: impact audit từ source DONE

**Kết luận:** không có blocker hoặc nhu cầu redesign màn 06 cho Phase 2. Audit `packages/shared-types/src/closet.ts`, `models/closetFit.ts`, `ClosetScene.ts`, client `api.ts`, cosmetics route và `game-store.ts`. `node scripts/check-closet-loop.cjs` và `node scripts/check-learning-ledger.cjs` PASS trong lượt rà 01/10/2026; đây là kiểm logic/headless, không log chạy cloud.

| Hành vi source đã hoàn tất | Contract Phase 2 |
|---|---|
| Nón 30 sồi, balo Dino 60 sồi, cánh 6 sao, bờm mèo 3 sao; IDs/giá canonical trong CLOSET_ITEMS | Không sửa giá/currency/SKU để phục vụ đề; Admin đọc đồ, không tạo cửa hàng/skin editor ngoài scope |
| Một head và một back; purchase giữ ownership, equip thay đúng slot, unequip explicit desired state | Giữ inventory/equippedItems và slot khác qua reward, profile read/sync, version migration |
| Cosmetics và base/quest reward đều SELECT profile FOR UPDATE trong transaction | Exam reward ledger và profile update dùng cùng khóa row/transaction; không load JSON cũ rồi overwrite toàn profile, không cộng tiền ở endpoint riêng không lock |
| Client optimistic wallet, ordered cosmetics queue, ACK/reconcile theo childId/profile generation | Exam sync cần mutation revision/ordered reconciliation tương thích: response chậm không rollback purchase/equip, retry không nhận lại thưởng; bổ sung meaningful tests trước cutover |
| Ba heroes × bốn góc × bốn item, per-pair sockets/pivots/layers; canonical cat_headband v2 và Miu headgear texture | Reuse actual manifest variants; Miu headgear cùng identity và OFF/undo trả texture gốc. Không generate lại trang phục hoặc dùng Bo fallback cho hero khác |
| Nine future avatars chưa có accepted rig/action matrix | Không mở avatar mới trong Phase 2; preview synthetic profile chỉ dùng ba hero MVP |
| Sao và sồi là số dư tiêu được trong store | Results/assessment lưu score/earned reward riêng; Admin không suy ra tổng điểm học từ current totalStars sau mua cánh/bờm |

Ở source hiện tại rig phụ kiện được dựng ở ClosetScene, không có bằng chứng mọi gameplay pose đã render đồ đang mặc. Phase 2 giữ chosenAvatarId xuyên scenes; không tự hứa equipped outfit xuyên toàn bộ poses. Nếu Founder muốn mở rộng đó, phải inventory pose/angle attachment mới và approve scope riêng. Exam badge mới không tự trở thành wearable/slot mới.

## 4. Database và migration đề xuất

Tên bảng dưới đây là contract thiết kế, chưa tồn tại trong `schema.sql`; package implementation phải tạo migration có version/checksum và báo DDL thực tế. Better Auth tables theo migration thư viện hiện có, không tự tạo bảng `users` UUID khác hệ auth.

| Nhóm / bảng đề xuất | Khóa và dữ liệu chính |
|---|---|
| `game_blueprints` | stable text ID, lifecycle/active revision, provenance/type; seed giữ ID nf_001…nf_010 |
| `game_blueprint_versions` | PK version ID, unique (blueprint_id, version), immutable payload + template/schema versions, review/validation/voice/art metadata |
| `game_curriculum_nodes`, `game_region_catalogs`, `game_level_placements` | sáu region IDs, verified curriculum references, core slots/graph/placement revision, boss; không đếm blueprint bank thành core count |
| `game_learning_runs` | child_id FK existing profile, mode, pinned version/instance/generator/placement, state; archived refs vẫn sync được |
| `admin_memberships`, `admin_audit_logs` | auth user ID text, role/capabilities, audit actor/target/revision/action/result; no raw source/student PII dumps |
| `admin_ingestion_jobs`, `admin_ingestion_questions`, `admin_source_objects` | worker state, extracted fields/page/bbox/quality/review, object inventory R2/Google/temp derivatives, cleanup state |
| `admin_job_outbox` | durable OCR/finalization/cleanup/dispatch/voice work, attempts, next_attempt, lease and idempotency key |
| `game_exams`, `game_exam_versions`, `game_exam_items` | library ID, immutable published version, unique item order + blueprint version + scoring/rubric |
| `game_exam_dispatches`, `game_exam_assignments` | audience snapshot, unique dispatch key, unique (dispatch_id,child_id), recipient/version/state |
| `game_exam_runs`, `game_exam_responses`, `game_exam_rewards` | first/retry/practice run, per-item outcomes, unique event IDs and award key per assignment; wallet mutation transaction |

Mở rộng `game_attempts` có version/run/mode nullable để đọc legacy, nhưng không rewrite event JSON cũ. Không tăng sao/sồi khi backfill. Link legacy seed events về snapshot v1 của seed (kèm payload/hash), không lấy latest. Giữ `game_rewards` khóa (child_id,level_id) và quest ledger; exam ledger tách riêng. Delete profile hiện tại phải được mở rộng để xóa/anonymize assignment/runs/responses/queues đúng childId theo policy hiện có và tombstone; không cascade từ content xuống history.

Seed có checksum/version và idempotent upsert; chạy hai lần không ghi đè chỉnh sửa Admin. Tạo immutable v1 đúng JSON + adapter behavior đã dùng; đặc biệt nf_009 phải có import compatibility với câu/expected/practice v1. Triển khai expand → backfill → dual-read compatibility → cutover → bỏ import seed ở runtime sau kiểm chứng. Seed JSON giữ làm fixture/bootstrap cho script và archive generator v1; không xóa chỉ để gọi là “100% DB”. Nội dung mới live do DB quyết định; cache/offline manifest là bản sao versioned, không tác giả thứ hai.

Legacy queue/guest events chưa có run ID dùng compatibility validator giới hạn đúng seed v1, giữ cùng IDs và proofs. Dynamic events phải có run/version context; không cho nhánh legacy validate content mới. Offline cached core cần manifest/entitlement có version xác thực để server tái dựng lượt chơi bắt đầu khi mất mạng; không bắt mọi offline start phải gọi server. Exam cache chỉ assignment đã nhận bởi owner, phiên bản signed/verified, tách local owner/child; logout/switch/delete không rò sang người khác.

Rollback bằng feature flag đọc catalog cũ khi tương thích và DB snapshot/backup; không drop các bảng hoặc xóa history mới. Old client/queued events vẫn được chấp nhận đúng contract trong khoảng chuyển tiếp được ghi rõ. Không chạy migration trên Neon production chỉ để kiểm tra plan.

## 5. API contract mục tiêu

Các endpoints dưới đây là **planned**, không hiện hữu. Tất cả Admin mutation kiểm server role + MFA step-up/session + origin/CSRF, Zod payload, idempotency/optimistic revision; UI ẩn nút không thay authorization. Parent API luôn kiểm session/owned child. Public core catalog chỉ trả published player projection; drafts/source crops/PII không được lộ.

| Route dự kiến | Trách nhiệm |
|---|---|
| `/api/admin/session`, `/api/admin/dashboard` | Admin eligibility/MFA state; aggregate metrics và paginated jobs |
| `/api/admin/games`, `/api/admin/games/[id]` | bank list/create/detail/save draft/soft-delete; version conflict trả 409 |
| `/api/admin/games/[id]/validate`, `/preview`, `/publish`, `/visibility` | server validation, restricted revision preview session, publish/review checks, atomic visibility/placement rules |
| `/api/admin/curriculum`, `/api/admin/placements` | verified metadata, graph validation and impact preview trước apply |
| `/api/admin/documents/upload-intent`, `/[jobId]/upload-complete` | signed private upload + server actual bytes/MIME/hash/size verification rồi enqueue |
| `/api/admin/documents/[jobId]`, `/questions`, `/finalize`, `/cancel` | status/lease/quality/review, batch disposition tất cả câu, cleanup acknowledgement |
| `/api/admin/users`, `/api/admin/users/[parentId]/children/[childId]` | read-only family/learning/support, pagination; không editor số dư/đổi avatar/xóa profile tùy tiện |
| `/api/admin/exams`, `/api/admin/exams/[id]`, `/publish`, `/dispatch`, `/results` | draft/version/item/reward config, audience snapshot, assignment fanout, first vs remediation/practice results |
| `GET /api/learning/catalog?regionId=...` | region enablement/catalog revision/placements, không tự unlock năm vùng |
| `GET /api/learning/blueprints/[id]?version=...` | authorized public published projection hoặc pinned authorized snapshot; archived content không public tùy tiện |
| `POST /api/learning/runs` | start/resume campaign context và signed offline manifest; server trust/replay checks |
| `GET /api/learning/inbox?childId=...` | exam assignments/status/reward + không phá mailbox remediation local |
| `GET /api/learning/assignments/[assignmentId]?childId=...` | pinned exam/items, actual progress, ownership gate |
| `POST /api/learning/assignments/[assignmentId]/runs`, `/sync`, `/complete` | first/retry/practice context, response ACK, verified complete and idempotent award |

Existing `/api/auth/*`, `/api/child-profile`, `/api/child-profiles`, `/api/child-profile/cosmetics`, `/api/learning/history`, `/sync-attempts`, `/complete-level`, `/api/health` giữ tương thích. History phải có filter/pagination mode và version metadata; client journal không trộn điểm exam/practice vào denominator 10 core seeds. Endpoint names có thể tinh chỉnh trong 2.1 nhưng inventory/API docs phải cập nhật đồng bộ trước code consumer.

## 6. OCR, duyệt và cleanup

1. Admin session/role/MFA gate; upload-intent có private random key, quota/rate limits và giới hạn đề xuất 15MB, số trang/pixel/decompressed DOCX. Actual magic bytes kiểm ở server sau upload trước render/OCR. Reject password/encrypted/corrupt/oversized file; không chỉ tin MIME browser.
2. PDF text và scan đều render page previews với pageId/dimensions/rotation; DOCX convert/render trong worker để giữ bố cục, hình học/bảng/equations; ảnh sửa orientation có provenance. Test nhiều cột/thiếu trang/scan mờ. Không giả định Gemini đọc DOCX bằng Vision như PDF.
3. Route Handler chỉ enqueue/đọc status. Baseline worker Node riêng dùng Postgres durable jobs, `FOR UPDATE SKIP LOCKED`, lease/heartbeat, bounded concurrency, retry/backoff và dedup theo job/page/question. Chạy worker bằng script riêng; không fire-and-forget promises trong Next serverless. Production worker host là quyết định triển khai, không giả định Vercel Hobby giữ process dài.
4. `GEMINI_OCR_MODEL` cấu hình server, verify còn phục vụ trước integration. Gemini 1.5 Flash/Pro đã shutdown 29/09/2025; không dùng. Lưu model/prompt/schema version. Structured JSON schema, input coi là dữ liệu không instruction, no code execution/tool URL từ tài liệu. AI chỉ đề xuất region/topic/mechanic, không tự publish/attach path.
5. Extraction giữ page/bbox và quality/confidence theo field, raw/normalized question, answerSource, missing-data flag. Confidence AI không phải probability được bảo đảm; threshold đề xuất 0.8 là triage, không auto-pass. Mọi câu vẫn cần Admin xác nhận source/answer. Không suy diễn dữ kiện thiếu.
6. Validator tách schema → arithmetic/solvable/options → template/assets bounds → verified curriculum/semantic source review. Pass phép tính không bảo chứng OCR đúng nghĩa. Không chạy eval từ AI, không auto-generate lại câu gốc khi vượt bounds. Unsupported task dừng review hoặc đánh dấu câu mới/variant sau quyết định Admin.
7. Draft saves không xóa nguồn. Review từng câu có disposition `publish|approved_hidden|discard`; finalize tài liệu chỉ khi TẤT CẢ câu đã được xử lý, preview và confirm đúng revisions. One-question file cũng dùng finalization này. Giải quyết mâu thuẫn xóa nguồn ngay câu đầu: không phát hành một phần trước final batch trong bản đầu; Admin có thể discard câu không đạt.
8. Finalize commit immutable revisions/dispositions + durable cleanup outbox, gọi delete nguồn và derivatives ngay trong action; DB/R2 không có transaction chung. `cleanup_pending|cleanup_failed|purged` hiển thị thật, không báo đã xóa trước delete ACK. Retry idempotent sau crash; alert Admin lỗi cleanup. Approved-hidden cũng finalized/purge; toggle hidden trên content đã tồn tại không đụng source job khác.
9. Inventory mọi bản nguồn: R2 gốc/converted PDF/pages/crops, local temp và Google Files API nếu dùng. Xóa mọi copy do ứng dụng quản lý sau finalize/cancel; không chỉ R2. Google Files API có retention riêng, yêu cầu delete API; không tuyên bố xóa log/provider backups ngoài quyền ứng dụng. Metadata/hash/page/bbox/normalized approved game giữ dài hạn, ảnh/text toàn tài liệu và PII không giữ trong audit.
10. Failed/abandoned uploads có TTL cleanup cấu hình (đề xuất 24h không hoạt động, không áp vào reviewed finalization đã yêu cầu xóa ngay); package 2.1 ghi thông báo Admin/reupload flow và policy đã duyệt trước release. Sau purge muốn đối chiếu source phải reupload, không hứa còn crop trong CMS.

## 7. Thứ tự triển khai và gates

| Gói | Công việc cụ thể | Gate trước chuyển tiếp |
|---|---|---|
| **2.1** — [screen/contract design](01-screen-mockups.md) | Freeze source baseline; artifact plan; approve screen inventory, roles/MFA, template capabilities, payload/version/offline/exam/reward/cleanup semantics; Admin mockups và 05/exam/path/result states | Founder review plan/inventory/mockups; unresolved runtime claims không ghi PASS |
| **2.2** — [resource audit](02-assets.md) | Phase-wide consumer matrix; reuse shared assets; CSS controls/no-art Admin; synthetic PDF text/scan/DOCX/image và edge cases; identify gaps từng client view | Assets/resources cho view hiện tại được review; chưa cần art view sau hoàn tất |
| **2.3A** — [backend foundation](03-admin-cms.md) | Additive migration + seed idempotence + immutable versions/template schemas + Admin server authorization/MFA/bootstrap + audit | Schema dry-run/test DB, old profiles/proofs giữ nguyên, non-admin/MFA denial checks |
| **2.3B** — catalog + Manual Builder | Bank/curriculum/placements, correct registry dispatch including nf_009, preview sandbox, publish/hidden; cutover server/client consumers theo flag; ưu tiên luồng thủ công trước OCR để kiểm content contracts | Seed parity + version v1/v2/offline/legacy queues/rewards; một bài tạo tay chơi đúng và preview không ghi dữ liệu |
| **2.3C** — ingestion | Worker/R2/convert/extract/review/finalize/purge, Dashboard real jobs | Bốn file classes E2E, quality failures, no hallucination, partial review, crash/retry/no duplicate, cleanup proof |
| **2.3D** — learners + exam Admin | Read-only learner module; exams/version/items/dispatch/rewards/reporting | All/selected đúng childId, pagination, dispatch idempotence, snapshot version và unauthorized rejection |
| **2.4** — [player integration](04-exam-client.md) | 05 exam tab/list → 05A dedicated Exam Path → reusable 03…03G → 04/04B exam context; local/cache/sync/resume/journal | Per-view asset → code/check/server → Founder manual QA; no campaign reward/unlock leakage |
| **2.5** — [acceptance](05-verification.md) | Regression, real configured service integration, end-to-end Founder QA, operational docs/env/scripts/source audit | Evidence thật theo checklist; Phase 1 DONE; chỉ mở issue mới nếu Phase 2 gây regression |

Phase 1 DONE; không còn track bug map/kho đồ để chờ. Plan không yêu cầu chạy agents song song. Trước khi sửa shared `api.ts`, `regionPath.ts`, `WorldMapScene.ts`, `ClosetScene.ts`, manifests hoặc profile/wallet, inspect source/diff mới nhất, bảo toàn baseline đã nghiệm thu và mọi thay đổi khác. Task này chỉ viết docs và chạy hai checks hiện có liên quan closet/ledger, không sửa runtime.

Scripts hiện có: `pnpm typecheck`, `pnpm validate:seed`, `pnpm check:phase1`, `pnpm build:game`, `pnpm build:web`; `pnpm --filter @math-for-kids/web db:migrate` chỉ áp schema hiện tại. Scripts mới đề xuất trong implementation: db:seed:phase2, check:phase2, worker:admin, db migration test/dry-run. Chưa thêm scripts/env/dependencies runtime trong lần viết plan này; khi tạo phải ghi chính xác README/.env.example.

## 8. Nghiệm thu trọng yếu

- [ ] Ba slot/ba hero, guest/import/delete/account switch, base+quest wallet, cosmetics còn đúng sau migration; giữ toàn bộ map/closet DONE. Exam reward + purchase concurrency không mất số dư/đồ, stale sync không rollback ON/OFF.
- [ ] Catalog bank/path/exam phân biệt; sáu canonical region IDs, Forest active; core count/boss/prerequisites không bị OCR thay.
- [ ] Re-run seed không overwrite; legacy event/proofs/PracticeDescriptor v1 vẫn replay được; runtime mới không lookup seed trực tiếp.
- [ ] V1 run + Admin publish v2 + offline ACK vẫn chấm V1; hidden/deleted/expired/withdrawn assignment có hành vi ghi rõ; history không mất.
- [ ] Non-admin/parent/guest cannot Admin; MFA không thể bypass bằng API; bootstrap không tự nâng Google parent thành Admin.
- [ ] Preview memory-only, no family/attempt/complete/cosmetics writes, revision changed requires re-review; origin/bridge mismatch reject.
- [ ] PDF text/scan/DOCX/ảnh → review N câu đúng nghĩa; thiếu dữ kiện/unsupported/scan mờ block publish; worksheet prompt injection không điều khiển app.
- [ ] Finalize toàn tài liệu, approved-hidden/discard, cancel, delete failure/crash/retry; tất cả app-managed source copies purged có ACK, không xóa crop trước khi review đủ.
- [ ] Đề broadcast/selected đúng recipients; dispatch retry không duplicate; first/retry/practice không trộn điểm; reward server grant duy nhất.
- [ ] Refresh/device/offline/switch/delete đúng assignment+childId; exam không unlock/pay base levels; original wrong retry không đổi đề.
- [ ] Founder manual checks phone landscape/portrait guard/tablet/desktop, audio/mute/hints/reduced-motion/pause/resize, chosen hero/close placement; không tự mở Chrome hoặc browser subagent.
- [ ] README/env/migrations/worker startup/API/schema/screens/art provenance/operational cleanup phản ánh implementation thật. Không đánh dấu completed vì có plan, mockup hay headless tests.

## 9. Các đề xuất cần review trong artifact

Đã cố định theo nguồn/user: scope Lớp 1, canonical regions, phase boundaries, three slots/heroes, current retry/practice rules, private source purge, no browser autonomy. Đề xuất thiết kế mới trong bản này: tên bảng/API/05A/ADM-18/ADM-19, worker Postgres riêng, snapshot broadcast, reward eligibility, no hard timer, cleanup TTL. Review các mục này ở 2.1 trước downstream implementation; không hỏi lại Founder những quyết định đã chốt như có Canvas preview hoặc xóa nguồn sau duyệt.

Không cần credentials để thiết kế/mocks/fixtures/headless checks. Chỉ đánh dấu service integration blocked ở gói cần provider/worker host thực nếu chưa có config; không giả kết quả Google/Neon/R2/OCR/TTS. Riêng source edition chỉ chặn publish claim curriculum chưa được xác minh, không chặn việc xây CMS/contract.

## 10. Prompt bàn giao cho Antigravity

> Dùng phase-workflow-navigator, đọc README Phase 2 rồi implementation-plan.md và screen-inventory.md. Đây là kế hoạch từ source hiện tại, thay bản brainstorm cũ. Phase 1 Founder đã xác nhận DONE, map/kho đồ hết bug; dùng baseline 266df0a và giữ mọi thay đổi mới ngoài scope. Tạo native Interactive Artifact Plan với RequestFeedback=true, UserFacing=true từ plan này để tôi review/comment; chưa tự đánh dấu plan đã duyệt. Bắt đầu 2.1 chốt contracts/screens/mockups, rồi 2.2 resource audit; implementation theo 2.3A→B→C→D→2.4→2.5 sau các gate tương ứng. Reuse Phaser scenes/assets/profile/auth/history/reward/practice đang có, migrate mọi seed consumer; không tự mở browser. Cập nhật owning docs và README ở mỗi milestone, ghi implementation/test/manual QA thật; không mở Phase 3 hoặc Grades 2–5.

## 11. Nguồn kỹ thuật đã kiểm tra

- [Gemini release notes](https://ai.google.dev/gemini-api/docs/changelog): 1.5 shutdown 29/09/2025; chọn model qua config và kiểm lại availability khi tích hợp.
- [Gemini document understanding](https://ai.google.dev/gemini-api/docs/document-processing): PDF visual processing khác non-PDF, Files API có retention riêng; nguồn crop/render và cleanup không được bỏ qua.
- [Better Auth Admin](https://better-auth.com/docs/plugins/admin): dùng làm tham chiếu RBAC, kiểm compatibility với version cài thực tế; không bật toàn bộ impersonation/user-admin tools ngoài scope read-only learners.
- Local authoritative contracts: [Master Plan](../../MASTER_PLAN.md), [Full Screen Flow](../../FULL_SCREEN_FLOW.md), [Phase 1 Founder fixes](../phase-01-mvp-client/phase-01-founder-review-fixes-plan.md), [shared asset workflow](../shared-asset-screen-workflow.md).
