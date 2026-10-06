# Router tài liệu và kỹ năng — Math for Kids

Rules bắt buộc nằm tại [AGENTS gốc](../AGENTS.md); không sao chép lại ở router. Chính sách đọc/ghi/xóa docs tại [documentation policy](../docs/documentation-policy.md). Phiên bản/provenance skill tại [skills-lock](../docs/skills-lock.md).

## Chọn tuyến theo task

| Task | Owner đọc | Skill khi cần | Kiểm phù hợp |
|---|---|---|---|
| Docs/rules/log | [Index docs](../docs/README.md), policy, đúng mục log | phase-workflow-navigator | check:docs, check:docs-log-policy, check:docs-log-reader |
| Scope/kiến trúc | MASTER_PLAN đúng heading, index phase | navigator | docs và check domain bị tác động |
| Client scene/flow | FULL_SCREEN_FLOW đúng ID + phase package | phaser-game-juice, game-ui-ux, skill Phaser đúng API | typecheck/domain; Founder Canvas QA |
| Art/background/animation | shared-asset-screen-workflow + art-bible + manifest/prompt đúng consumer | chibi-art-director, create-game-assets, animations nếu cần | asset check; Founder art/Canvas QA |
| UX/UI, bố cục và điều hướng | [Workflow đánh giá UX trước/sau sửa](../docs/phases/shared-asset-screen-workflow.md#ux-ui-review-before-and-after-change), owner màn/feature | ui-ux-pro-max cho UX Admin web; game-ui-ux cho Canvas của bé; shadcn cho component Admin | Đối chiếu toàn luồng và layout suy ra từ dữ liệu; tách source/checks với QA thực tế |
| Admin/game/OCR/publish/cache | content-admin-integration, mechanic-contracts, package Admin | shadcn, tanstack-query nếu cần | compiler/parity/domain, typecheck |
| Gallery | admin-game-gallery đúng heading | profiler khi tối ưu | check:template-gallery; actual images Founder QA |
| Celebration/progression | island-clear-celebration và plan đảo hiện hành | Phaser skill đúng phần | check-island-celebration, typecheck/gallery |
| Performance/auth/mobile | client-performance, SETUP/flow phần auth hoặc mobile review | game-performance-profiler/web-performance theo phạm vi | check domain; không tự browser/ENV |

## Thứ tự đọc

1. Xác định task/feature/ID và quyền Founder đã cho phép.
2. `pnpm docs:log -- --feature <feature>` hoặc `--id <ID>`; đọc mục khớp và owner. Không nạp cả log/skill/prompt.
3. Nếu thuộc phase, đọc [phase index](../docs/phases/README.md) và phase README/package đúng gate.
4. Mâu thuẫn chưa rõ: đối chiếu rồi trình Founder kết luận trước làm phần phụ thuộc. Quyết định đã chốt không hỏi lại.
5. Spec đổi thì sửa owner; evidence/pending/next ghi một mục log. Chạy checks phù hợp, không suy source PASS thành manual QA.

Với feature có mẫu tương đương đã hoàn thành, trước khi code phải đọc implementation chuẩn và đối chiếu cả preview/client theo [quy trình feature tiếp nối](../docs/phases/shared-asset-screen-workflow.md#quy-trinh-doi-chieu-feature-da-co). Đọc docs theo scope không thay bước đối chiếu này.

## Ranh giới cần tra đúng luật

Canvas Phaser 4.2.1/Chibi/character continuity: AGENTS§1/6/9/10/18. Browser/ENV/Git: §8/13/14. Admin-first/map snapshots: §20/21. Node/path: §22. Celebration: §23. Version asset và đọc log: §24/25. Số trạm/catalog động: §26; ví dụ lệnh tiếp Phase 3 tại [policy](../docs/documentation-policy.md#ví-dụ-lệnh-kiểm-tra-và-làm-tiếp-phase-3). Không lấy lịch sử phase hoặc scope trong skill làm catalog Admin hiện hành.
