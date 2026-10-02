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

- [ ] Routes/IDs/state owners không trùng; loading/empty/error/MFA/conflict/quality/cleanup/withdraw/resume defined.
- [ ] Mockup/resource/transition coverage cho mọi changed/new layout, justified reuse; no UI page per question.
- [ ] Three heroes, preferences, Việt captions, safe close, feedback, portrait/touch/tablet/desktop.
- [ ] Source privacy/purge và preview isolation; closet reused DONE, wallet impact planned.
- [ ] Founder reviewed plan/contracts/mockups; record next allowed package in README.
