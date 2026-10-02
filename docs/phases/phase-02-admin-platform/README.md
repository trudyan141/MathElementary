> **Runtime 02/10/2026:** AUTH/MFA, sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai theo yêu cầu Founder. [Source/evidence/hạn chế](runtime-integration-report.md); trạng thái cũ nói “chưa có source/chỉ fixture” được thay bởi cập nhật này. Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

# Phase 2 — Admin Platform, School Ingestion & Exam Inbox

## Handoff hiện tại — 02/10/2026

**7 mini-game bổ sung — Founder đã duyệt 02/10/2026:** [Plan tiếng Việt](seven-new-mini-games-plan.md) giữ đủ 7 mẫu/6 họ và MG-03 tam giác/vuông/chữ nhật/ngũ giác + Admin form/preview cho từng mẫu. MG-01 đã code engine `select_extreme` / `03N`, form Tạo/Sửa/OCR review và preview thật, chấm/replay client-server, campaign sync/chốt màn theo active published version/placement/prerequisite và ledger một lần, reuse canonical assets; `implemented-awaiting-Founder-QA`. [Contract 03N](mockups/03N-select-extreme.prompt.md). Typecheck/build Game+Web, MG-01 behavior/SQL/bridge, practice/lesson/exam-security PASS; fixture sorting được sửa đúng loại blueprint. Regression Phase2 MFA và Admin style còn đỏ như mục 10 plan. Chưa nghiệm thu phụ kiện trên pose gameplay (rig hiện chỉ closet_turn), trải nghiệm audio/viewport hoặc publish/đề thi thật. Web đang chạy [Tạo game](http://localhost:3000/games/new); chọn mẫu “Số lớn nhất / Rổ nhiều nhất”, lưu nháp → Chơi thử. Founder đã yêu cầu tiếp tục: MG-02 “Số bé nhất / Rổ ít nhất” cũng có Tạo/Sửa/OCR review/preview, labels/target min, số 0/rổ rỗng và checks riêng SQL/scene PASS; cả MG-01/MG-02 chờ manual QA. Theo yêu cầu tiếp tục, MG-03 cũng đã code đủ bốn loại, form Tạo/Sửa/OCR manual review và preview03O; geometry/SQL/scene checks PASS, [contract03O](mockups/03O-count-composite.prompt.md). MG-01–04 chờ manual QA, MG-05–07 planned. Runtime hiện phase2-pinned-v4-categories, cần redeploy Web/Game đồng bộ; ba sprite mới có alpha/prompt/provenance, Founder visual QA pending. Không thêm ENV/dependency/migration; redeploy cả Web/Game cùng revision khi phát hành. Giữ Phase 1 DONE, Phase 3 đang tạm dừng và 10 seed.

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

Form tạo game cập nhật 02/10: 9 mẫu, picker tìm kiếm có cuộn, mục tiêu bằng tên tùy chọn ở nháp; bổ sung mục tiêu tại preview bằng revision mới. Chi tiết và kiểm chứng ở [runtime report](runtime-integration-report.md#form-tạo-game-dễ-hiểu--02102026).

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
