# Phase 3 — Kiểm chứng, nghiệm thu và release

> Hợp đồng nghiệm thu3.F. Evidence thực tế và phần còn chờ nằm tại [nhật ký](../../CHANGELOG.md#time-castle-plan-2026-10-11); không suy PASS source thành Founder QA hoặc deploy production.

## 1. Baseline commands có thật

Sau implementation chạy `pnpm validate:seed`, `pnpm typecheck`, `pnpm build:game`, `pnpm build:web`, `pnpm check:phase1`, `pnpm check:phase2`, `pnpm check:exam-security`, `pnpm check:performance` khi touched scope tương ứng. Lint theo package scripts hiện có. Chỉ mở rộng regression khi có thay đổi/failure/risk thật; không chạy browser/Chrome/Playwright tự động. Chưa có `check:phase3`; chỉ thêm script khi có implementation và test behavior cần kiểm, đồng bộ README/SETUP/template cấu hình khi áp dụng.

## 2. Coverage và validator fixtures

| Nhóm | Cases tối thiểu | Pass evidence |
|---|---|---|
| Scope | Catalog Admin động của sáu vùng; ID/revision/order và đúng boss cuối mỗi tuyến; giữ seed lịch sử | Snapshot Admin/API và count report có thời điểm; không ép số trạm proposal hoặc khôi phục hidden/deleted |
| Nội dung bổ trợ | Bài được chọn đúng toán, vừa sức, yêu cầu rõ; dẫn bài/trang SGK chỉ khi đã xác minh; không kiểm phủ toàn chương trình | Review nội dung + Founder chơi thử: bé hiểu thao tác, phản hồi nhẹ nhàng, muốn chơi tiếp |
| Arithmetic | 0/boundary/range, intermediate không âm, no carry/borrow nếu task yêu cầu, multiple solution policy | Positive/negative/property fixtures theo approved constraints |
| 03H | 10 units→1 ten, representation value, compose/unbundle, grid boundaries | Đúng n=10t+u, UI column không nhầm 10 chục |
| 03I | Zero anchor, ruler transform/resize, repeat unit gaps/overlap, wrong unit | Model scale truth, không dùng cm vật lý màn hình; không đáp án qua highlight trước submit |
| 03J/K/L | Hour wrap/snap/minute fixed; weekday/date boundaries nếu taught; relation viewpoint/solid classification | Same expected result trong server/Admin/client, fixtures phù hợp source |
| Generator | Determinism seed/version; prompt/options/props/answer consistency; solvable mỗi sample | Không LLM runtime; mechanic chưa có generator giữ nguyên blueprint an toàn, không throw/crash |
| Legacy | nf_001..nf_010 routing/data; nf_009→03E; 03D practice | Forest outcomes/rewards/retry/rig behavior giữ baseline đã duyệt |

## 3. Progress/integration/security

Test profiles mới, dở Forest, xong Forest, 3 child slots, guest/cloud; URL bypass, unreleased region, incorrect-only retry, multiple wrong subquestions, abandoned run, practice replay và exam mode. Parent fast-track accessibility không completed/reward. Catalog reorder không đổi history; draft/hide/delete/update version không lọt published hoặc mutate in-flight snapshot; removed prerequisite không dead-end ngầm.

Duplicate sync, two-device concurrent completion, request timeout trước/sau commit, offline resume đúng snapshot, guest→cloud roster mapping, expired auth, missing pack và cached version cũ. Kiểm DB transaction/idempotency với môi trường do Founder cấu hình; fixtures không chứng minh Neon thật. Preview không write child/currency; player không có Admin capability; server không tin expectedAnswer/isValid/context client; unsupported version phải blocked.

## 4. Founder manual QA từng view

| Thiết bị/state | Việc Founder xem | Evidence lưu trong screen inventory |
|---|---|---|
| Phone landscape 16:9/20:9 | Hitbox thực, safe area, không clipped, thao tác một tay/tap alternative, digits/props rõ | Device/viewport/input + screenshot/comment + accepted/pending |
| Phone portrait→landscape | Rotate hint hiện; đang drag/feedback/pause xoay lại không mất câu/progress | Entry/rotation state và feedback |
| Tablet/desktop ngang | Map overview→path, scroll/hop, close consistency, boss/result/history | Layout/actor/rig/reward và input evidence |
| Hints ON/OFF, requirements ON/OFF, mute | OFF không flash/voice, mute không bật hints; prompt thực khớp số | Audio latency/pronunciation ghi giới hạn, AUDIO-001 không đóng từ code pass |
| Pause/resize/reduced motion | Feedback finite + result hold đủ thấy; không kẹt; avatar/cosmetics đúng | State before/after, no early transition |
| Six-region loop | Real availability, đúng region background/catalog, wrong-only retry, boss badge once | Journey từng vùng; không dùng preview URL vượt progression làm evidence duy nhất |

Ngưỡng hitbox thiết kế phải kết hợp QA screen pixels, không chỉ assert world-coordinate rectangle. Admin responsive/preview review thêm riêng; game không sinh portrait gameplay mới. Không tự mở browser để thay Founder QA.

## 5. Hiệu năng và release rehearsal

Kế thừa memory/network budgets Master Plan §8.4/§N.4 và performance report Phase 2; ghi byte size từng region pack, loader required set, texture load/dispose/cache, transition cleanup và frame behavior trên thiết bị thật. Không preload toàn bộ game/sáu region packs/avatar khóa; kiểm pack demand/cancel/retry/cache. Build time hay asset file size không chứng minh FPS/audio latency.

Release checklist: approved selected content/gameplay, schema compatibility, preview/publish capability gates, migration dry-run + rollback compatibility, pinned attempt cache, idempotency integration, server release policy, Founder QA và evidence catalog hiện hành của sáu vùng. Founder tự cấu hình local/Vercel credentials khi cần; không đọc ENV. Deploy/commit/push theo yêu cầu riêng, không tự làm trong task plan.

Rollback rehearsal giữ ví/history/attempts mới; hide release placements theo approved policy mà không phá prerequisites, không reset DB/client. Nếu older runtime không đọc new version thì giữ versioned renderer hoặc safe blocked/resume policy; không chạy fallback thành câu cũ khác đề.

## 6. Evidence record cho mỗi deliverable

Ghi screen/view/region, planning/placement/version IDs, asset IDs/revisions/provenance, command + result, URL/entry data, viewport/input và Founder comment, source/integration blockers, status. Trạng thái tách `planned`, `generated-draft`, `art-approved`, `implemented-awaiting-Founder-QA`, `accepted`. Chỉ Founder acceptance + nội dung được chọn đúng/integration đủ đóng gate; không yêu cầu phủ toàn bộ SGK; docs viết đủ và check PASS không là runtime DONE.
