> **Runtime 02/10/2026:** AUTH/MFA, sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai theo yêu cầu Founder. [Source/evidence/hạn chế](runtime-integration-report.md); trạng thái cũ nói “chưa có source/chỉ fixture” được thay bởi cập nhật này. Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

# Phase 2 — Screen/state inventory (draft, 01/10/2026)

IDs/navigation source là FULL_SCREEN_FLOW; file này owns detailed Phase 2 states. New IDs là đề xuất 2.1, chưa có pages/scenes. ADM-18/ADM-19 tránh client 18/19. State suffix không nhất thiết là scene/route riêng.

## Admin

| ID | Route | States / transitions | Resources |
|---|---|---|---|
| 13 | /admin/login | sign-in/MFA/enroll/recovery/denied/expired → dashboard; server API role+MFA | CSS/icons |
| 14 | /dashboard | aggregates/jobs/review/cleanup alert, empty/loading/error → modules | Web controls |
| 15A | /documents/upload | intent/upload/verified bytes, reject/cancel → 15B/20A | Web fixtures |
| 15B | /documents/[jobId]/processing | queued/rendering/extracting/validating/needs_review/retry/failed/cancelled → 15C | Temporary private previews |
| 15C | /documents/[jobId]/review | page/bbox/field source review, quality/unsupported/blocked/conflict → 16A/B/C/D | Private crops, no permanent source art |
| 16A | /documents/[jobId]/games | N items and per-question disposition/review remaining → batch finalize | Web table |
| 16B | /games/[gameId]/preview?revisionId=... | bridge/load/play/error/unsupported, memory-only review matching revision | Same Phaser build + canonical assets |
| 16C | /games/[gameId]/edit | template form/draft revision/conflict/validate/preview | Web form |
| 16D | action dialog | manual publish or whole-document finalize; publish/approved-hidden/discard, purge pending/failed/ACK | Web dialog |
| 16E | /games/new | Grade1/region/source/template/data/validate/preview/draft/publish | Web form + 16B |
| 17 | /curriculum | six regions/topic/source verified states/prerequisites/impact | Web tree/form |
| 17B | /games | bank filters/version/source/lifecycle/placement distinct, blocked prerequisite hide | Web table/dialog |
| ADM-18 | /admin/users; /users/[parentId]/children/[childId] | read-only family/three profiles/history/wallet/equipment/sync, privacy/no data | Web + canonical thumbnail if needed |
| ADM-19 | /admin/exams; /exams/[examId] | draft/items/reward/version publish/all-snapshot/selected dispatch/results/withdraw | Web forms/tables |
| 20A | state in upload/review | bad/password/blur/missing/oversize/instruction/unsupported → fix/reupload, no invention | Web errors |

## Client / preview

| ID/state | Delta | Context / transitions | Resources |
|---|---|---|---|
| 02/overview, 02/region-level-path | change source | versioned catalog/core placements; Forest active, preserve DONE map | Reuse |
| 05/remediation | reuse | exact incorrect-question letter/accepted reward | Existing mailbox |
| 05/exam-inbox | change | owned assignments new/in_progress/completed/withdrawn/empty/error/offline → 05A | Audit tab/scroll/status gaps |
| 05A/exam-level-path | new dedicated view | assignmentId/childId/examVersion N nodes; tap/hop game; close inbox, focus restore | Independent reviewed environment, shared actors/nodes/controls |
| 03–03G/exam | change context | supported template/version/item/run; finish Path/whole result; no campaign award/lock | Real payload capability/asset gate |
| 03–03G/preview | change context | revision-scoped bridge, memory-only sandbox | Same assets/three synthetic heroes |
| 03N/select-extreme | new engine, approved plan | MG-01 max: numbers/groups, select optionId, ties, finite feedback, retry/practice; MG-02 min UI implemented, pending Founder QA | Reuse canonical rổ/fruit/glyph/actors/FX, no generation; [state/layout](mockups/03N-select-extreme.prompt.md) |
| 03O/count-composite | new engine, approved MG-03 | triangle/square/rectangle/pentagon; audited families, multi-target IDs, explicit includeSquares, sequential correct reveal, retry/practice; implemented-awaiting-Founder-QA | Reuse shared art; generate math_rope_segment/joint/shape_pentagon; [contract](mockups/03O-count-composite.prompt.md) |
| 03P/count-category | new engine, approved MG-04 | 2–3 categories, independent marks, paging, armed answer, multi-question retry/practice; implemented-awaiting-Founder-QA | Reuse5 canonical fruit/mushroom/shared UI/actors; [contract](mockups/03P-count-category.prompt.md) |
| 04/exam-result | change | all-item result/reward pending/confirmed/already; completed replay separate | Reuse reward art, badge gap audit |
| 04B/exam-summary | change | first cognitive outcomes/original wrong-only retry/return Path | Shared summary |
| 07/exam-history | change | separate core/exam/practice, pinned versions | Shared journal |
| 06/closet | reuse DONE | same four SKUs/prices/ON-OFF/rig/Miu variant; exam wallet reconcile | No redesign, existing canonical files |
| 18 | reuse/context | pause/resume/confirmed return preserve exam run | Same settings |
| 20B/20C/20D | extend state | cached assignment/data/art readiness, error/retry/expired owner; retain queue | Existing indicators/00C primitives |

## Flow

Upload → verified source → worker → source review/preview/per-question dispositions → whole-document finalize → immediate tracked all-copy purge. Manual builder → validate/preview → publish không tạo source cleanup. Bank published revisions → exam version → recipient assignments → inbox.

Player 02 → 05/exam-inbox → 05A → item gameplay → same Path; all N answered → 04/04B → original wrong retry hoặc independent full practice. Gameplay close về Path, Path close về inbox; campaign vẫn về region path. 04/04B không phải gameplay scenes. Register new scene key/dev entry only after 2.1 approval.

## Gate

**03N / MG-01 — 02/10/2026:** form 16E/16C/15C và preview16B đã nối runtime; code + headless checks + Game/Web build PASS, `implemented-awaiting-Founder-QA`. Entry Web `http://localhost:3000/games/new` → “Số lớn nhất / Rổ nhiều nhất” → lưu nháp/preview. Reuse art, giữ review status từng asset; rig phụ kiện gameplay, viewport/audio/publish/assignment manual QA pending. MG-03–07 theo [plan đã duyệt](seven-new-mini-games-plan.md), không cấp thêm ID cho các họ còn lại. Founder yêu cầu tiếp tục: MG-02 đã code cùng form/preview/runtime; MG-01/MG-02 chưa accepted. Next: MG-03 và QA hai mẫu cực trị. Các gate toàn phase dưới đây giữ nguyên.

- [ ] Routes/IDs/state owners không trùng; loading/empty/error/MFA/conflict/quality/cleanup/withdraw/resume defined.
- [ ] Mockup/resource/transition coverage cho mọi changed/new layout, justified reuse; no UI page per question.
- [ ] Three heroes, preferences, Việt captions, safe close, feedback, portrait/touch/tablet/desktop.
- [ ] Source privacy/purge và preview isolation; closet reused DONE, wallet impact planned.
- [ ] Founder reviewed plan/contracts/mockups; record next allowed package in README.

**03O / MG-03 — 02/10/2026:** Founder yêu cầu tiếp tục, đã triển khai geometry/runtime/Admin/preview/SQL; checks và build Game/Web PASS, Web /games/new và Game /preview.html HTTP200 sau restart. Mở `/games/new` → “Thám tử hình ghép”. Ba sprite mới Agent art/alpha review, Founder visual/input/audio/publish/assignment/phụ kiện QA pending. MG-01–03 chưa accepted, MG-04–07 còn planned; các gate toàn phase giữ nguyên.

**03P / MG-04 — 02/10/2026:** runtime/Admin/preview/exam/campaign đã code theo yêu cầu tiếp tục, headless/isolated SQL checks; manual art/audio/input/form/publish/assignment/rig QA pending. MG-01–04 pending, MG-05–07 planned; revision v4-categories.


**MG-04 UI sửa theo Founder 02/10/2026:** bản hiện hành là **một rổ chứa toàn bộ vật, ba số chọn trực tiếp**. Hỏi táo rồi cà rốt/loại tiếp theo, giữ nguyên vật và vị trí. Đã bỏ bảng/ô gỗ cạnh/icon trên cùng/marker/paging/arm được mô tả trong handoff đầu. Tạo/Sửa/preview dùng scene03P và form luật mới; scoring/retry/replay/server giữ. Reuse wicker_basket canonical, không generation. Revision hiện `phase2-pinned-v5-category-basket` thayv4; phát hành cần redeploy Web+Game và worker riêng, acceptance cũ chơi thử lại. Không ENV/key/dependency/migration mới, giữ cấu hìnhlocal/Vercel và không cần lấy key mới. Founder visual/audio QA pending; chưa commit/push/deploy. `/games/new` chọn Kiểm kê giỏ quà → Chơi thử; reload preview cũ để nhận runtime mới.


**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.


**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

**03Q / MG-05 — 03/10/2026:** “Tìm hình quanh mình” (`count_life_shapes`): Admin Tạo/Sửa và OCR manual review, Canvas preview và Phaser scene thật. Một bảng chứa 4–12 vật đời sống/mảnh ghép; hỏi hình vuông/tròn/chữ nhật/tam giác, chọn số trực tiếp. OCR không đoán loại vật chưa xác minh. Reuse 4 shape sprites cùng shared UI; 4 vật phẩm mới độc lập có PNG alpha/prompt/provenance. Revision `phase2-pinned-v9-life-shapes`; Founder art/input/audio/responsive/Admin/publish QA pending. MG-01–07 implemented-awaiting-Founder-QA.

**MG-05 refinement theo ảnh Founder (03/10/2026):** bỏ hình mẫu tròn/vuông trên đầu bảng; khi đúng, vật cùng nhóm pulse tối đa 1.5× từ scale hiện hành rồi trở lại, sửa lỗi Phaser tween scale tuyệt đối gây sprite khổng lồ. Revision `phase2-pinned-v9-life-shapes`; Founder cần refresh/chơi thử lại, QA chưa accepted.
| 03R/match-groups | MG-06, engine mới | 2–4 nhóm, chạm nhóm rồi số, nối dây, policy số trùng và replay seed; implemented-awaiting-Founder-QA | Reuse canonical fruit, rope/joint, wood number cards, avatar/UI; [contract](mockups/03R-match-groups.prompt.md) |
| 03S/match-picture-sum | MG-07, engine mới | 2–4 hàng cộng bằng cụm hình, chạm thẻ tổng để nối/trả lời, policy tổng trùng và replay seed; implemented-awaiting-Founder-QA | Reuse canonical fruit/shapes, plus sign, rope/joint, number cards, avatar/UI; [contract](mockups/03S-picture-sums.prompt.md) |

**03R / MG-06 — 03/10/2026:** `match_groups` đã có LessonSession, Phaser scene, Admin Tạo/Sửa/OCR review/Canvas preview và validation client/server; revision `phase2-pinned-v10-match-groups`. Game/Web typecheck PASS. Build và live endpoint còn cần kiểm ở cuối lượt; founder manual art/audio/input/responsive/CMS/publish QA pending. Reuse asset trái cây/dây có sẵn, không ENV/key/dependency/migration.
**03R verification update:** production builds and typechecks for Web/Game PASS; local builder and Game preview return HTTP 200. This is not visual/user acceptance; Founder review remains pending.

**03S / MG-07 — 03/10/2026:** `match_picture_sum` now has shared payload/compiler/scoring/replay, Phaser scene, Admin create/edit/OCR review form, Canvas preview, and server attempt/completion validation. Runtime revision `phase2-pinned-v14-picture-sum-layout`; Game/Web typecheck and Founder visual/input/audio/responsive/Admin/OCR/publish QA pending. No new assets, environment variables, dependencies, or database migrations.
