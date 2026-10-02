> **Runtime 02/10/2026:** AUTH/MFA, sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai theo yêu cầu Founder. [Source/evidence/hạn chế](runtime-integration-report.md); trạng thái cũ nói “chưa có source/chỉ fixture” được thay bởi cập nhật này. Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

# Phase 2.5 — Verification & release evidence

Plan §8 là checklist chính; results/handoff trong README phase. Phase 1 DONE theo Founder; Phase 2 mới phải qua các checks/QA riêng.

## Checks

- Existing: pnpm typecheck, pnpm validate:seed, pnpm check:phase1, pnpm build:game, pnpm build:web khi runtime thay đổi. Không lặp builds cho prose-only edits.
- Phase2 tests cần real test DB migrations/version/seed twice, legacy proofs/import/practice v1, archived versions/graph/denied roles+MFA+ownership, preview sandbox, event collision, reward concurrency và profile deletion.
- Worker lease/crash/retry/no duplicates và synthetic ingestion text PDF/scan/DOCX/photo + blur/multi-column/missing-data/unsupported/password/corrupt/size/instructions; correct page/bbox/source meaning.
- Finalize whole doc/approved-hidden/discard/cancel, no early crop deletion, all-copy purge ACK và failed-cleanup retry.
- Exam recipients snapshot/selected, idempotent fanout, compound question semantics, original first score, wrong-only retry/full practice, reward condition once, refresh/offline/device/owner switch/withdrawal.
- Closet: four items/prices/slot independence, 48 fits/three heroes/four angles, Miu headgear restore/variant cold-load, ON/OFF ordered retry. Exam reward + purchase row-lock concurrency và stale response reconciliation không rollback equipment/spend.
- Configured OAuth+Admin MFA, Neon persist/restart, private R2/purge, OCR provider/worker/TTS integration ghi bằng chứng thật; missing-config khác failed/PASS. Không fake session hoặc dump secrets.

## Founder manual

Provide actual started Admin login/bank/manual/upload/review/finalize/users/exams và game inbox/05A URLs, synthetic docs và operator-configured test accounts/three slots. Founder kiểm phone landscape/portrait guard/tablet/desktop, voice/mute/preferences, hero/close/scroll/return/feedback, first/retry/replay/wallet/closet. Không tự launch browser.

## Delivery

Record actual DDL/migration/seed checksum/route+screen+asset manifests, worker/env/startup/cleanup alerts, provider versions, tests/Founder acceptance hoặc open Phase2 issue. README/.env.example chỉ mô tả scripts/routes đã code. Public deployment riêng với local implementation; missing host/config chỉ chặn integration tương ứng.
