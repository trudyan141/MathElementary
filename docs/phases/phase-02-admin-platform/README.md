> **Runtime 02/10/2026:** AUTH/MFA, sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai theo yêu cầu Founder. [Source/evidence/hạn chế](runtime-integration-report.md); trạng thái cũ nói “chưa có source/chỉ fixture” được thay bởi cập nhật này. Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

# Phase 2 — Admin Platform, School Ingestion & Exam Inbox

## Handoff hiện tại — 02/10/2026

**Gameplay integration 03/10/2026:** MG-01–07 đã được tích hợp vào Forest campaign theo [gameplay refactor plan](../phase-01-mvp-client/gameplay-refactor-plan-review.md). Admin `/games/new` lưu defaults/chỉnh sửa `campaignConfig` theo blueprint revision; `learning/catalog` đưa config về Phaser; schema thêm run-completion ledger và campaign config JSONB. `seed-phase2-content.mjs` đồng bộ 17 Forest placements. Source typecheck PASS; trước release cần `pnpm db:migrate`, `pnpm db:seed:phase2`, deploy đồng bộ Web/Game và Founder manual QA. Không có ENV mới; migration/seed/production chưa chạy.

**Builder Canvas preview + create error diagnostics (03/10/2026):** `/games/new` và `/games/[id]/edit` nay hiển thị Phaser Canvas cạnh form, cập nhật từ config nháp đã compile phía server và khóa input chơi; preview và save dùng cùng dữ liệu form và cùng compiler. Preview session lấy GAME_ORIGIN từ API có session Admin; không ghi draft, answer, progress hay publish. Create API nay phân biệt mã lỗi schema migration thiếu (`ADMIN_SCHEMA_OUT_OF_DATE`), catalog/seed lệch và xung đột placement thay vì trả mỗi “Failed to create game”. Không đọc ENV, chạy migration, seed, browser hoặc DB thật trong lượt này. Lỗi trong ảnh có khả năng liên quan rollout gameplay mới vì schema/config mới yêu cầu migration và seed; nguyên nhân môi trường chỉ được xác nhận khi retry bằng backend đã cập nhật và đọc mã lỗi trả về. Web typecheck/build và Founder manual Canvas QA cần hoàn tất trước nghiệm thu.

> **Handoff đã cập nhật 03/10/2026:** trạng thái MG-01–07 trong các ghi chú lịch sử bên dưới được thay bằng mục mới nhất [báo cáo hoàn tất plan](seven-new-mini-games-plan.md#18-rà-soát-hoàn-tất-plan-7-mini-game-03102026). Cả bảy mẫu đã có triển khai source và đang `implemented-awaiting-Founder-QA`; typecheck không thay thế nghiệm thu.

**Audio — quyết định hiện hành 02/10/2026:** Founder giữ default browser/Web Speech tùy thiết bị để ưu tiên phản hồi ngay; tiếng Việt natural đồng thời phản hồi tức thì chưa giải được. [AUDIO-001 OPEN](open-issues.md#audio-001), không chặn UI. Trang `/settings/voice` đã dựng tạm, nằm trong scope làm đẹp; không tự đổi/publish policy DB. Quyết định này thay policy ưu tiên VieNeu/Edge trước đây; source default browser ON/Edge OFF, deployment chưa xác minh.

**Admin UI redesign — triển khai 02/10:** [Báo cáo UI và audit](admin-ui-implementation-report.md), [plan đã triển khai](admin-ui-redesign-plan.md). Đã mở Tailwind scan toàn src, scope CSS Admin, làm lại shell/login, sáu phân hệ/audio/dialog và alias URL cũ. Chờ Founder manual QA. Canvas/publish, real upload/OCR/purge worker, MFA/capability và exam adapter đã code; xem runtime-integration-report.md. Lỗi start preview 503 được sửa bằng read-only ticket; lỗi khởi tạo Phaser sửa bằng init lifecycle hook. Notice/badge colors đã sửa Tailwind class scan trên toàn Admin; acceptance/publish vẫn cần MFA. Xem [issue backlog](open-issues.md), không dùng build PASS để đóng các gate này.

**Mobile/voice — lịch sử triển khai 01/10/2026, policy audio được thay bởi quyết định 02/10 ở trên:** [Plan chuyển màn & voice động](mobile-transition-vietnamese-voice-plan.md) đã được phê duyệt triển khai. Đã code Edge TTS tùy chọn → browser Web Speech fallback, dynamic exact-text/cache, Web Admin `/settings/voice` và giảm tải map views/handoff. [Báo cáo, số đo và phần cần Founder manual QA/deploy](mobile-voice-implementation-report.md). Giữ nguyên trạng thái nghiệm thu phase/gói performance trước đó; không tự chuyển Phase1 DONE hoặc claim mobile đã đạt FPS.

**Founder xác nhận Phase 1 DONE. Phase 2 có source Admin/backend và build/typecheck PASS; chưa nghiệm thu toàn bộ chức năng hoặc production integration.**

- **Gói 2.1 — Screen delta, contracts & mockups:** **HOÀN THÀNH**. Interactive Artifact Plan, Screen Inventory (`screen-inventory.md`), và 5 Design Manifest & Prompt Sidecars trong `mockups/`.
- **Gói 2.2 — Resource/asset audit & fixtures:** **HOÀN THÀNH**. `asset-resource-matrix.md` và fixtures kiểm thử (`fixtures/grade1-sample-exam.json`).
- **Gói 2.3A — Backend Foundation & CSDL:** **HOÀN THÀNH**. Schema 18 bảng mở rộng trong `apps/web/src/lib/schema.sql`, script seed idempotent `seed-phase2-content.mjs`, module `admin-auth.ts` và route `/api/admin/session`.
- **Gói 2.3B — Manual Bank, Catalog & Preview:** **PARTIAL**. Giao diện Admin Shell, Game Bank CRUD, Form Tạo Game Thủ Công (`/games/new`), API `/api/learning/catalog`, Cây kỹ năng SGK (`/curriculum`), và trang dữ liệu preview (`/games/[id]/preview`); Canvas sandbox/acceptance và server publish gate đã code; Founder QA pending.
- **Gói 2.3C — AI Ingestion Pipeline & Cloudflare R2 Purge:** **IMPLEMENTED — integration QA pending**. Trang Tải lên (`/documents/upload`), Split-View Rà soát OCR (`/documents/[jobId]/review`), Chốt duyệt fixture (Screen 16D); OCR/source review thật và verified R2 purge worker đã code; credentials/worker/QA môi trường thật pending.
- **Gói 2.3D — Learners & Exam Admin:** **HOÀN THÀNH**. Trang Quản lý học viên Read-only (`/users`), Soạn & Phát đề thi (`/exams`, `/exams/new`) với cơ chế Broadcast All & Targeted.
- **Gói 2.4 — Player inbox & Exam Path:** UI và owned inbox đã có; **đã có adapter pinned payload và API run/response; Founder QA pending**. Scene chưa opt-in `acceptsExamContext` bị chặn; completion thiếu proof trả 409, không cấp thưởng giả hoặc ghi tiến độ campaign.
- **Gói 2.5 — Verification & Production Readiness:** build/typecheck, Phase 1 regression và fixture security PASS; Founder manual QA/OAuth/cookie/OCR/R2 integration vẫn cần nghiệm thu. Các nhãn HOÀN THÀNH mô tả source deliverables, không chứng minh E2E production; MFA/capabilities còn AUTH-001.

**Release fixes:** Inbox và completion enforce session/origin/ownership; reward một lần theo persisted proof, bảo toàn ví và tủ đồ; xóa hồ sơ dọn exam FK. API URL/proxy, exact-origin CORS, production cookie và dynamic/no-store đã bổ sung. [Report](performance-implementation-report.md) ghi evidence và giới hạn; không suy ra toàn Phase 2 production-ready từ build.

## Scope

**Performance 01/10/2026:** Founder đã duyệt triển khai [plan](performance-optimization-plan.md); runtime tối ưu đã có, typecheck/build Game+Web và headless regression PASS. [Báo cáo kết quả/checklist](performance-implementation-report.md) ghi số đo ảnh/cache/SQL, giới hạn đo và gói còn cần profiling. Chờ Founder manual QA, chưa deploy; không suy ra toàn Phase2 đã nghiệm thu từ build. Phase1 accepted vẫn được giữ.

- Admin-only Grade 1 bank/manual builder/curriculum; upload PDF/DOCX/ảnh → async OCR → source review → same-runtime Phaser preview → whole-document finalize/publish/approved-hidden/discard → purge mọi source copy do ứng dụng quản lý.
- Additive Postgres/versioned catalog cho mọi seed consumer; bank không tự sửa core path. Sáu canonical region IDs; chỉ Forest active. Năm vùng/54 core levels còn lại thuộc Phase 3.
- Read-only learner/family/history support cho tối đa ba cloud profiles/parent; guest vẫn local. Không sửa ví/tiến trình/nhân vật tùy tiện.
- Exam version/dispatch từng childId, inbox thư đề, dedicated Exam Path, first/retry/practice và thưởng chống trùng; giữ remediation/campaign/practice đã hoàn tất.
- Kho đồ DONE: giữ 4 item/giá/slot/ON-OFF/rig/variants và cosmetics API; exam rewards cập nhật cùng wallet có row lock, không ghi đè inventory/equippedItems. Chi tiết impact trong plan §3.5.

## Thứ tự gói

1. [2.1 — Screen/contract design & mockups](01-screen-mockups.md).
2. [2.2 — Resource/asset audit & fixtures](02-assets.md).
3. [2.3 — Backend/Admin](03-admin-cms.md): A migration/auth → B manual bank/catalog/preview → C ingestion → D learners/exam Admin.
4. [2.4 — Player inbox & Exam Path](04-exam-client.md).
5. [2.5 — Verification/Founder acceptance](05-verification.md).

Client views lặp asset gap → review → code/check/run → Founder QA; art view sau có thể còn planned. Web Admin dùng CSS/Tailwind/web icons; canvas giữ canonical Chibi. Không tự mở browser/Chrome/browser subagent. Inspect latest diff trước sửa shared runtime, bảo toàn source DONE và mọi thay đổi ngoài scope.

## Quyết định mới cần review 2.1

Tên schema/API và `ADM-18`/`ADM-19`/`05A`; worker Node + Postgres queue; broadcast snapshot, reward eligibility, no hard timer và abandoned-source TTL là các quyết định của plan 2.1 cần đối chiếu evidence triển khai. Giữ SGK unverified tới khi đối chiếu. Credentials/worker host chỉ chặn integration cần chúng, không chặn design/fixtures. Source hiện đã có resource matrix/fixtures, schema/seed, Admin pages/routes và Exam scenes; danh sách “chưa có routes/migrations/pages/exam scenes” ở handoff cũ đã lỗi thời. Audit performance không xác nhận worker integration, purge, reward hay toàn bộ QA chỉ từ sự tồn tại file/build PASS.

**Fix chuyển view 01/10/2026:** Theo phản hồi PROD, bổ sung Canvas frame handoff qua preload và map reveal không fade qua nền clear. Xem [evidence/giới hạn](performance-implementation-report.md#regression-fix-chuyển-sceneview--01102026). Giữ Phase1 acceptance; chỉ regression fix, Founder manual QA production pending.

Form tạo game cập nhật 03/10: picker tìm kiếm có cuộn; hiện 17 mẫu biên soạn trên 13 mechanic runtime, hai số lấy động từ `GAME_TEMPLATES` để luôn theo registry; mục tiêu bằng tên tùy chọn ở nháp và preview. Chi tiết và kiểm chứng ở [runtime report](runtime-integration-report.md#form-tạo-game-dễ-hiểu--02102026).

**Theme 02/10/2026 mới:** Founder thay warm bằng slate/indigo + Inter + light/dark. Đã cài skill upstream/shadcn components và RHF/Zod; [report](runtime-integration-report.md#theme-shadcn-và-form-validation--02102026). Manual visual QA pending, không đảo trạng thái nghiệm thu chức năng.

**Fix Edit → Preview 02/10:** Mutation nay chờ làm mới cache chi tiết game (cả inactive) trước khi điều hướng, tránh giữ activeVersionId cũ trong TTL 60s. Regression cache qua TanStack Query thật; Founder manual QA pending. Không đổi ENV/schema.

Kiểm chứng fix cache: `node scripts/check-admin-edit-cache.cjs` và Web typecheck PASS. `check-performance.cjs` còn lỗi fixture ExamLevelPathScene trước phần Admin cache; chưa xác nhận toàn bộ suite PASS.

**Xóa màn và thứ tự liên tiếp — 02/10/2026:** DELETE Admin gỡ placement, nối prerequisite, dồn `order_index` từ 1 và cập nhật số trạm trong cùng transaction; giữ blueprint/version/history IDs. Khóa thay đổi placement khi tạo/xóa để tránh trùng thứ tự. Kho game hiển thị ordinal liên tiếp theo từng vùng trên toàn danh sách trước filter/pagination, kể cả khoảng trống từ lần xóa cũ. Không cần ENV mới/migration; build/redeploy Web. `node scripts/check-game-placement-delete.cjs` và Web typecheck PASS; Founder manual QA pending.

**Đồng nhất số màn Admin/Game — 02/10/2026:** Hai API dùng chung `ORDERED_PLACEMENTS_CTE` để tính ordinal theo vùng, loại deleted trước khi đánh số và lọc published sau khi đánh số. Game đã xuất bản có cùng số với kho Admin; màn draft/hidden không xuất hiện trên bản đồ nên có thể có khoảng số dành cho chúng. Catalog Game fetch no-store. Không đổi ENV/schema; redeploy Web và Game, tải lại Game để nạp catalog. Kiểm tra `node scripts/check-game-placement-delete.cjs` gồm parity trên khoảng thứ tự cũ/hidden; Founder manual QA pending.

**CMS lớp/kỹ năng 02/10/2026:** Kho game thêm cột Lớp & Kỹ năng và filter lớp → kỹ năng (kết hợp vùng/trạng thái, server lọc trước phân trang). Trang chương trình chia lớp 1–5, form thêm kỹ năng chọn lớp; tạo/sửa game chọn lớp và mục tiêu tương ứng, link từ kỹ năng prefill đúng lớp/vùng. Metadata lớp lưu trên revision, dữ liệu cũ mặc định lớp 1; publish đối chiếu đúng lớp, đổi lớp không có mục tiêu đưa về unmapped. Game hiện chỉ tải lớp 1, không tự mở lớp/đảo mới. Không tự sinh kỹ năng/claim SGK cho lớp 2–5. Cần Founder chạy `pnpm db:migrate` với cấu hình DB hiện có trước deploy Web để thêm `game_blueprint_versions.grade_level` (1–5); migration idempotent, không ENV/key mới, giữ cấu hình local/Vercel hiện có. Chưa chạy DB thật. Web typecheck và tests grade/placement headless; manual QA pending. Bộ check-phase2-integration hiện dừng ở fixture MFA cũ (null.status), không claim toàn suite PASS.

**Luồng tạo/sửa game 02/10:** Lớp → Vùng đất → Kỹ năng. Tạo mới bắt đầu chưa chọn lớp/vùng; đổi lớp xóa vùng/kỹ năng. Lớp 1 giữ sáu vùng canonical; lớp 2–5 chỉ hiện vùng có curriculum node thuộc lớp đó, không tự gán sáu vùng lớp 1. Chưa cấu hình thì không lưu game vào vùng giả. Không ENV/schema mới trong sửa luồng này. Founder manual QA pending.

**Fix chọn lớp ở Kho game — 02/10/2026:** Khởi tạo state vùng trước khi lọc kỹ năng, sửa ReferenceError `region` khi curriculum đã tải và chọn lớp. `node scripts/check-game-bank-render.cjs` kiểm thực thi component với dữ liệu curriculum cho chưa chọn lớp/lớp 1/lớp 2 PASS. Không thay ENV/schema; reload dev hoặc redeploy Web.

**Vùng đất thuộc lớp — 02/10:** `game_region_catalogs.grade_level` xác định lớp của từng island, sáu vùng hiện có mặc định lớp 1. CMS lọc vùng theo lớp ở kho/tạo/sửa/chương trình; đổi lớp reset vùng/kỹ năng. API tạo game/thêm kỹ năng kiểm tra lớp của vùng. Lớp chưa cấu hình island hiện danh sách trống. Chạy `pnpm db:migrate` trước redeploy Web để thêm trường grade cho region; không ENV mới và chưa chạy DB thật.

**Kho game gọn hơn — 02/10:** Bỏ cột mức độ; sửa/chơi thử/ẩn-phát hành/xóa dùng nút icon với tooltip và aria-label. Badge trạng thái không xuống dòng. Giữ xác nhận xóa. Không ENV/schema mới; Web redeploy, Founder visual QA pending.

**Inbox tab art 02/10:** Thay emoji bằng `icon_exam_scroll`/`icon_practice_letter` tạo độc lập bằng built-in image_gen, PNG alpha + prompt trong shared props/quest. Tab 330px, tâm ±210, icon 62px, chữ động 27px. Không ENV/schema mới; redeploy Game. Founder visual QA pending.

**Exam Path art/interaction — 02/10/2026:** 05A dùng nền challenge valley `bg_exam_level_path` tạo mới độc lập bằng built-in image_gen (phase-02/backgrounds/exam-path-v1.png + prompt). Reuse canonical trạm tròn/khóa/sao/biển tên, avatar chosenAvatarId và Nene; path cuộn theo N exam items, culling nodes ngoài viewport, locked node bất hoạt, hover/hop trước openExamItem. Nền fit đồng tỷ lệ trong viewport, không kéo dãn theo chiều dài path. Giữ assignment/version/run/proof/reward flow. Icon tab inbox nhóm icon+chữ cách 12px, căn giữa theo chiều rộng thật. Không ENV/schema mới; redeploy Game; Founder manual QA pending.

Kiểm tra 05A: Game typecheck, `node scripts/check-quest-loop.cjs`, `node scripts/check-exam-path-art.cjs` PASS; regression 12 node/cold assets/3 avatar/culling/khóa. Nền mới đã xem trực tiếp; chưa tự mở browser, Founder visual QA và đề thi thật end-to-end pending.

**05A animation/result correction — 02/10:** Reuse chosen hero jump/land/closet-turn frames; idle thở/nhìn, squash 80ms, hop cung 42px (350–550ms), camera follow, land squash 75ms và sparkle; chờ đáp xong mới mở item. Quay lại từ completedItemIndex đi tới trạm tiếp theo, Nene cùng container/tọa độ; motion epoch chặn callback sau shutdown/resize. Khung hoàn thành title ở vùng trống, avatar giữa, 2/3 nút cùng hàng 230px với tọa độ cân giữa; giữ flow proof/reward/retry. Game typecheck và exam-path-art regression (motion/landing/3 heroes/2–3 buttons) PASS; Founder visual QA pending. Không ENV/schema mới.

**05A vị trí & chúc mừng — 02/10/2026:** Theo plan Founder đã duyệt, Bé/Nene giữ trạm vừa hoàn thành (hoặc vừa chọn khi thoát bài chưa xong); chỉ bấm trạm tiếp theo mới hop/land rồi vào bài. `standingIndex` tách khỏi next unlocked index, vị trí registry scoped parent/child/assignment/mode/run; fallback trạm đã hoàn thành gần nhất. Bảng gỗ fade/scale 300ms, chosen avatar và Nene nhún hai lần, 10 sparkle cùng glow dùng asset canonical; fanfare một lần/lượt và giọng chúc mừng sau 750ms. Overlay chặn map; resize không phát lại, action/shutdown hủy effects/voice; reduced motion chỉ fade. Không đổi proof/điểm/thưởng và không ENV mới. Game typecheck, check-exam-path-art và check-quest-loop PASS; Founder manual QA animation/sound còn pending.


**MG-04 — Kiểm kê giỏ quà /03P (02/10/2026):** đã có Tạo/Sửa/OCR review và preview Canvas cho2–3 loại, count/options/range/layout/seed; tự đánh dấu từng vật, chia trang trên điện thoại, trả lời từng ô, retry chỉ nhóm sai, replay seeded đổi count/asset/bố cục. Reuse5 sprites canonical, không generate mới. [Tạo game local](http://localhost:3000/games/new) → Kiểm kê giỏ quà → nhập thông số → Lưu nháp → Chơi thử; Chơi mới thử variant. Checks `node scripts/check-categories.cjs` và `node scripts/check-extreme-exam.cjs` (+--minimum) kiểm compiler/scene/SQL/bridge. Typecheck/build Game+Web và regressions chạy trong lượt này; Founder art/touch/audio/form/publish/assignment thật vẫn pending. MG-01–04 implemented-awaiting-Founder-QA, MG-05–07 planned.

Không thêm/sửa/xóa ENV/key, dependency hoặc migration: giữ key/cấu hìnhlocal và Vercel hiện hành, không cần lấy key mới. Khi phát hành, redeploy **Web+Game** cùng runtime `phase2-pinned-v4-categories`, worker OCR riêng cũng redeploy; acceptance cũ chơi thử/xác nhận lại. Không sửa score/lịch sử đã nộp. Guest-import/stale-offline và rig phụ kiện gameplay limits vẫn mở; Phase1 seed/Phase3 paused giữ nguyên. Chưa commit/push/deploy.


**MG-04 UI sửa theo Founder 02/10/2026:** bản hiện hành là **một rổ chứa toàn bộ vật, ba số chọn trực tiếp**. Hỏi táo rồi cà rốt/loại tiếp theo, giữ nguyên vật và vị trí. Đã bỏ bảng/ô gỗ cạnh/icon trên cùng/marker/paging/arm được mô tả trong handoff đầu. Tạo/Sửa/preview dùng scene03P và form luật mới; scoring/retry/replay/server giữ. Reuse wicker_basket canonical, không generation. Revision hiện `phase2-pinned-v5-category-basket` thayv4; phát hành cần redeploy Web+Game và worker riêng, acceptance cũ chơi thử lại. Không ENV/key/dependency/migration mới, giữ cấu hìnhlocal/Vercel và không cần lấy key mới. Founder visual/audio QA pending; chưa commit/push/deploy. `/games/new` chọn Kiểm kê giỏ quà → Chơi thử; reload preview cũ để nhận runtime mới.


**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.


**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

**Tiếp tục MG-05 / 03Q (03/10/2026):** đã triển khai “Tìm hình quanh mình” (`count_life_shapes`) theo [plan §15](seven-new-mini-games-plan.md#15-tiếp-tục-mg-05--tìm-hình-quanh-mình--03q-03102026) và [contract 03Q](mockups/03Q-count-life-shapes.prompt.md). Tạo/Sửa/OCR manual review/preview dùng payload đã validate; Canvas hỏi đếm hình vuông/tròn/chữ nhật/tam giác trên một bảng chứa đồ vật và chọn số trực tiếp. 4 sprites độc lập có alpha/provenance, reuse shape/UI assets. Revision `phase2-pinned-v9-life-shapes`, không thêm ENV/key/dependency/migration; giữ local/Vercel, không cần key mới. MG-01–05 `implemented-awaiting-Founder-QA`; MG-06/07 vẫn planned. Chờ Founder xem preview, manual QA visual/audio/input/responsive/Admin/OCR/publish/assignment/phụ kiện; chưa deploy/commit/push. `/games/new` → Tìm hình quanh mình → Lưu nháp → Chơi thử.

**MG-05 chỉnh theo Founder:** bỏ icon hình mục tiêu phía trên; hiệu ứng đúng scale từng vật theo 1.5× scale gốc hiện hành và hoàn nguyên. Revision `phase2-pinned-v9-life-shapes`; cập nhật preview cần Founder manual QA, không thay đổi trạng thái nghiệm thu MG-01–05.

**Tiếp tục MG-06 / 03R (03/10/2026):** đã triển khai “Nối nhóm với số” (`match_groups`) theo plan §16 và [contract 03R](mockups/03R-match-groups.prompt.md). Nhóm đang hỏi được đánh dấu sẵn; bé có thể chạm thẻ số một lần để nối/trả lời. Chạm khay vẫn được hỗ trợ. Dây nối và phản hồi thành công/thử lại. Tạo/Sửa/OCR review/preview dùng cùng payload và luật xử lý số trùng; replay random theo miền. Reuse trái cây, dây/chốt và UI canonical; không tạo asset mới. Revision `phase2-pinned-v10-match-groups`; Game/Web typecheck PASS. Build/endpoint cần kiểm trong lượt; Founder manual QA hình ảnh, thao tác, âm thanh, responsive, CMS/OCR và publish pending. MG-01–07 implemented-awaiting-Founder-QA. Không thêm ENV/key/dependency/migration, không commit/push/deploy.

**03R visual correction 03/10/2026:** Founder yêu cầu số xếp thành một cột dọc xáo trộn ngang hàng với các khay, trái cây căn giữa và nằm gọn trong khay; dây nối cong, đậm màu đen/nâu và dày gần bằng chốt. Đã cập nhật scene và contract; vẫn cần Founder manual QA hình ảnh.

**03R follow-up visual correction 03/10/2026:** Founder chỉ ra avatar đang che trái dâu ở khay cuối và yêu cầu dịch khay sang trái. Đã dịch cụm khay 1% viewport, giữ lề an toàn; giảm/kéo avatar về góc trái để không che nội dung. Typecheck và manual QA cần xác nhận trên preview.

**03R layout/input correction 03/10/2026:** ảnh mới cho thấy khay vẫn nằm quá trái và cột số quá phải trong bảng. Đã chuyển khay phải, thẻ số trái; thêm chốt tròn báo hàng được chọn và thẻ số đang nối. Game typecheck PASS; Founder visual/touch QA pending.

**03R stable tray feedback 03/10/2026:** bỏ redraw toàn scene khi chọn hàng và bỏ scale khay ở phản hồi đúng; chỉ chấm tròn được pulse nên kích thước khay giữ nguyên trong thao tác.

**03R persistent-tray fix 03/10/2026:** nguyên nhân redraw còn lại là callback sau mỗi câu trong `LessonScene` xóa toàn bộ child rồi gọi `draw()`. Đã thêm hook chuyển câu và override 03R để giữ nguyên khay/thẻ, chỉ cập nhật prompt, chấm và trạng thái tương tác tại chỗ; resize viewport vẫn dựng lại theo kích thước mới. Game typecheck PASS; cần Founder xác nhận preview.

**03R one-tap answer 03/10/2026:** hàng trong câu hỏi active sẵn và giữ chấm tròn; chạm thẻ số một lần sẽ nối/trả lời, không còn chặn thao tác nếu chưa chạm khay trước. Game typecheck PASS; Founder manual UX QA pending.

**MG-06 build/preview verification:** final Game and Web typecheck/build PASS; `http://localhost:3000/games/new` and `http://localhost:5174/preview.html` return HTTP 200. Founder must reload and manually inspect the game preview; these HTTP/build checks do not replace visual, audio, touch or publishing QA.


**Tiếp tục MG-07 / 03S (03/10/2026):** đã triển khai “Nối tổng bằng hình” (`match_picture_sum`) theo plan §17 và [contract 03S](mockups/03S-picture-sums.prompt.md). Phaser scene giữ hàng/phương trình ổn định qua câu; hàng active hiện chốt và chạm thẻ tổng một lần để nối/trả lời. Schema/compiler/scoring/replay, Tạo/Sửa/OCR review/Canvas preview và server attempt/completion được tích hợp; OCR để manual review khi số/token không rõ. Reuse canonical fruit/shape/plus/result card/rope/actor assets, registry cập nhật consumer 03S. Runtime `phase2-pinned-v14-picture-sum-layout`; không ENV/key/dependency/migration mới. MG-01–07 `implemented-awaiting-Founder-QA`; Founder manual QA visual/touch/audio/responsive/Admin/OCR/publish pending. Không commit/push/deploy.


**Picker count correction (03/10/2026):** nhãn cũ ghi cứng 9 dù registry đã có thêm mẫu. `/games/new` hiện hiển thị động số template và số mechanic runtime duy nhất từ `GAME_TEMPLATES`; registry hiện chứa 17 template/13 mechanic. Khi thêm/bỏ template, hai số tự cập nhật. Web typecheck PASS; Founder visual QA pending.


**03S correction theo ảnh Founder (03/10/2026):** nguyên nhân là số nhiễu làm thẻ bên phải nhiều hơn hàng phép tính, khiến cột thẻ tràn xuống ngoài viewport. Đã bỏ distractors; sinh chính xác 1 thẻ tổng/hàng, xáo vị trí trong cột. `validatePictureSums` kiểm giới hạn tổng và khả năng ghép trước khi lưu/compile, trả lỗi tiếng Việt yêu cầu sửa phép tính hoặc miền tổng. Runtime revision `phase2-pinned-v14-picture-sum-layout`; Game/Web typecheck PASS; Founder manual visual/touch QA pending.


**03S visual correction theo ảnh Founder (03/10/2026):** dịch toàn bộ cột khay phép tính sang phải để không lấn khỏi mép trong bảng gỗ; cột số cũng dịch phải nhẹ. Điểm đầu/cuối dây nối dùng cùng vị trí mới. Runtime `phase2-pinned-v14-picture-sum-layout`; Game typecheck PASS; Founder cần refresh và kiểm tra thủ công trên preview.


**03S vị trí theo ảnh Founder tiếp (03/10/2026):** hạ hàng đầu xuống thêm và dịch cả khay phép tính lẫn cột kết quả sang phải trong lòng bảng; điểm dây được tính theo vị trí mới. Runtime `phase2-pinned-v14-picture-sum-layout`; Game typecheck PASS, Founder cần refresh preview và xác nhận bằng mắt.

**Gameplay follow-up từ ảnh Founder (03/10/2026):** 03N đặt vật đếm trong lòng rổ; 03R/03S đọc lại prompt khi chuyển nhóm/hàng. 03S seed `nf_016` có hai phép tính cùng tổng 5, trái với `validatePictureSums` yêu cầu tổng riêng biệt và gây thông báo “Hành trình chưa sẵn sàng.” Đã đổi hàng thứ hai thành `1 + 2 = 3`; chạy lại `pnpm db:seed:phase2` để upsert version seed vào database trước khi triển khai dữ liệu này. Game typecheck và Founder manual QA còn cần xác nhận.

**Founder correction — đáp án không trùng (03/10/2026):** ảnh cho thấy lỗi còn lại nằm ở randomizer 03S: mỗi hàng chọn hai số độc lập nên ba phép tính có thể cùng tổng 6. Practice 03S hiện lấy các tổng duy nhất không hoàn lại và validator/compiler từ chối phép tính có tổng trùng hoặc miền practice thiếu đủ tổng. Cùng quy tắc áp dụng cho mọi lựa chọn nhìn thấy dạng số: 03R không cho trùng số lượng giữa nhóm, 03N không cho trùng giá trị giữa thẻ/rổ và đáp án cực trị luôn duy nhất. Dữ liệu tương thích cũ có chính sách `reuse_value`/`any` được chuẩn hóa khi giá trị thực tế đã phân biệt; giá trị trùng bị chặn khi tạo/sửa/OCR/publish/compile. Admin/OCR không đưa policy cho phép trùng nữa. Runtime revision `phase2-pinned-v15-unique-answer-options`; Game/Web typecheck PASS, chưa chạy test/browser, Founder manual QA và đồng bộ catalog publish còn pending.

**Founder correction — nền xám chuyển cảnh (03/10/2026):** tắt clear buffer không chặn được camera tự tô nền. Handoff đã chuyển sang snapshot Canvas DOM tĩnh đặt trên vùng game trong lúc preload; resize/fullscreen cập nhật khung CSS, không copy/vẽ lại snapshot từng frame; gỡ sau frame đầu scene đích và restore input. Đây là cơ chế thay thế ghi chú giữ pixel buffer cũ. Game/Web typecheck PASS; Founder cần manual xác nhận map path → gameplay và các chuyển cảnh khác.

## Đồng bộ 12 trạm Làng Cộng vào Kho game Admin — Founder 05/10/2026

**Chỉ đạo mới thay phương án chỉ nhập nháp:** 12 trạm đang test được chuyển thành revision CMS xuất bản, giữ đúng ID/thứ tự/payload/prompt/đáp án/star thresholds/campaign/boss. Catalog client lấy `GET /api/learning/catalog?regionId=addition_village` từ DB; chuyển đảo/resize/boss dùng catalog này. DB trống/lỗi không trả catalog source Cộng; offline chỉ dùng snapshot Admin đã xuất bản từng tải về. Revision lịch sử legacy/v2/v3 vẫn dùng để chấm/retry các lượt cũ; các revision CMS đã tải được giữ trong cache phiên và local storage.

Bootstrap transaction/advisory lock nhập game thiếu, chỉ promote draft do importer tạo nếu payload/tên/prompt/campaign nguyên vẹn; không ghi đè author edits, hidden/deleted hoặc revision đã xuất bản, không phục hồi placement bị Admin xóa. Tạo placement cho các game mới/promote. Curriculum supplement vẫn unverified, không tuyên bố đối chiếu SGK. Endpoint Kho game sau author guard hoặc lần tải catalog Cộng đầu tiên chạy migration đã được Founder yêu cầu. Sau đó Admin sửa/tạo revision/preview/publish theo flow hiện có, API nạp active published revision; bản draft không lên map.

**Evidence local 05/10:** request HTTP thật đến API trên localhost:3000 trả `source:database`, 12 level `published`, revision `av_<ID>_cms_import_v3`. Đối chiếu cả 12 payload, tên/prompt, thứ tự, đáp án, star thresholds và campaign PASS. Mock migration kiểm promotion draft nguyên vẹn, giữ edited/hidden/deleted/published, không trùng revision/placement và rollback. Không đọc ENV hoặc mở browser. Lệnh regression: `pnpm --filter @math-for-kids/web exec tsx ../../scripts/check-addition-admin-catalog.ts` (đối chiếu response lưu `/tmp/math-addition-catalog.json` từ API thật).

**UI A06 / av_016, av_018 (và lượt boss dùng cảnh này):** bỏ thú bưng giỏ và hai khay trên nguồn bên trái; chỉ rổ lớn chứa đúng lô quả. Kéo nguyên rổ lên bàn, nghiêng/đổ từng quả rồi rổ rỗng trở lại bên trái. Hai nhóm trên bàn giữ đúng toán hạng: 9+3 → khay trái9, khay phải3; quá10 dùng khay phụ cùng phía cho đúng nhóm, không gom tổng thành10+2. Preview Admin và client dùng cùng renderer. Visual fingerprint invalid ảnh cũ; ảnh mới A06 và Canvas/touch/audio thực tế còn pending Founder manual QA.

Local/Vercel reuse DB/auth/storage hiện có, không ENV/key/dependency/schema mới. Deploy/restart Web và Game cùng source, tải lại trang; Kho game lọc Lớp1/Làng Phép Cộng/Đã xuất bản để sửa từng mã `av_...`. Rule mới trong AGENTS§20/router/navigator: mọi lần tạo/sửa game phải kiểm và đồng bộ Admin trước, preview/runtime/gallery cùng lượt. Typecheck và regression không thay nghiệm thu mỹ thuật.

## Luồng tải đảo và chọn vùng Admin — Founder 05/10/2026

Rừng có game đã xuất bản trong Admin; đường khởi tạo seed MVP trong client là cơ chế dựng nhanh kế thừa, không có nghĩa nội dung Rừng không thuộc Admin. Làng Cộng hiện prefetch catalog tại overview và dựng ngay từ snapshot Admin đã tải (memory/local storage), revalidate nền30s, single-flight theo vùng, timeout8s. Lần đầu không có snapshot cần API một lần; hiển thị chờ/thử lại, không truy cập actor chưa tạo. Đảo mới tuân thủ cùng flow Admin-publish → snapshot → render nhanh → đồng bộ nền theo AGENTS§21, không tạo catalog client độc lập. API trả rỗng phải bỏ trạm, hidden/deleted không phục hồi từ source; giữ revision cũ riêng cho retry.

Lỗi form manual ghi Làng Phép Cộng “chưa mở”: vùng seed còn `is_active=false`; importer trước đây DO NOTHING với vùng có sẵn và early-return khi đủ12 game nên không sửa cờ. Helper sửa cờ vùng Cộng khi có placement xuất bản; migration upsert và API curriculum dùng cùng helper. Không đổi payload/revision hoặc mở các đảo còn lại, không bỏ unlock của bé. Admin refresh form để nạp curriculum mới, chọn Lớp1/Làng Phép Cộng.

Không ENV/key/schema mới, dùng DB hiện có; deploy Web và Game cùng source. HTTP catalog thật sau sửa trả200/12 published; regression metadata hoạt động chỉ khi có published placement, preserve games/revisions PASS. Tạo/Sửa/OCR và ảnh Canvas thật còn Founder manual QA; không mở browser hoặc đọc ENV.
