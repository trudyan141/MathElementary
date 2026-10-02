> **Runtime 02/10/2026:** AUTH/MFA, sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai theo yêu cầu Founder. [Source/evidence/hạn chế](runtime-integration-report.md); trạng thái cũ nói “chưa có source/chỉ fixture” được thay bởi cập nhật này. Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

# Phase 2.4 — Exam inbox, dedicated Path & player integration

## Read first

Approved plan §§3.3–3.5/5; inventory/resources; DTO/templates/version/offline từ 2.3; Phase 1 preferences và chosen-avatar. Apply game-ui-ux/chibi-art-director/phaser-game-juice và technical Phaser skills cần thiết.

## Deliver view theo thứ tự

1. **05/exam-inbox**: giữ real remediation letters; exam tab/list bằng owned assignments, short Việt title/visual status/reward. Parent/child cache namespaces; guest chưa nhận đề; switch/delete không lộ inbox bé khác.
2. **05A/exam-level-path**: dedicated reviewed Canvas environment, N nodes, chosen hero/Nene; reuse gesture/layout primitives nhưng không mutate campaign state. Assignment/item/run/pinned version đi vào game; gameplay close về Path, Path close về inbox; focus/scroll/resume giữ. No campaign prerequisite cho exam.
3. **Reusable gameplay**: capable 03…03G dùng resolved payload/context; exam/preview không gọi campaign reward/completion/lock. Preserve captions/preferences/feedback/pause/resize/reduced motion; unsupported template safe blocked, không fake data.
4. **04/04B exam states**: item finish về Path; whole result khi mọi N items có outcome, wrong-only retry same version, full replay practice riêng. First score immutable; configured one-time reward matches server ACK, không fake stars pending. Replay ở result/completed context, không nút Play/New trên Path.
5. **Journal/cache/sync**: separate campaign/exam/practice; local immediate response và exact ACK, pinned assignments/asset cache, refresh/device/expiry/switch/delete. Source hidden/version updated vẫn dùng snapshot đã giao; withdrawal explicit. Game SW không cache Admin/auth/source URLs.
6. **Wallet/closet reconciliation**: exam grant rồi purchase, purchase offline rồi exam sync, equip/unequip không mất slot/inventory; preserve ordered intents và profile generation. Không làm pose wearable mới hay hứa đồ đã mặc render mọi action nếu chưa có rig hỗ trợ.

## Gate per view

Inventory → resource gaps → independent generation/review → code/model checks → dev server → Founder manual QA/fix. Later assets còn planned. Three hero continuity, phone/tablet/desktop/portrait guard, mute/hints/pause/resize/reduced motion, close/return, no duplicate award/core unlock. Không tự mở Chrome/browser subagent. New view implemented-awaiting-Founder-QA tới khi Founder accept; không đổi trạng thái DONE Phase 1 vì view Phase 2 chưa QA.

## Source status — release fixes 01/10/2026

Inbox/complete đã kiểm tra session, origin và parent–child ownership, dùng pinned assignment version. Completion chỉ chấp nhận persisted first-run coverage đủ mọi item; first score giữ nguyên, wrong-only retry có thể đủ điều kiện all_correct, practice không cấp thưởng. Wallet dùng totalStars/totalAcorns, profile lock + assignment ledger chống trùng, inventory/equipment được giữ.

**Gói chưa hoàn tất:** scenes campaign chưa consume examContext và chưa có API ingestion run/response. `ExamLevelPathScene` chỉ chuyển vào scene khi adapter khai báo `acceptsExamContext === true`; không có assignment thì không tạo đề mẫu. Chỉ bật cờ sau khi triển khai pinned payload, validation server, close/return, first/retry/practice và persistence có owner/idempotency guards. Hiện completion thiếu proof trả 409; không được tạo proof giả để vượt gate. Phase 1 vẫn DONE; Phase 2.4 chưa E2E ready.

**Exam Path art/interaction — 02/10/2026:** 05A dùng nền challenge valley `bg_exam_level_path` tạo mới độc lập bằng built-in image_gen (phase-02/backgrounds/exam-path-v1.png + prompt). Reuse canonical trạm tròn/khóa/sao/biển tên, avatar chosenAvatarId và Nene; path cuộn theo N exam items, culling nodes ngoài viewport, locked node bất hoạt, hover/hop trước openExamItem. Nền fit đồng tỷ lệ trong viewport, không kéo dãn theo chiều dài path. Giữ assignment/version/run/proof/reward flow. Icon tab inbox nhóm icon+chữ cách 12px, căn giữa theo chiều rộng thật. Không ENV/schema mới; redeploy Game; Founder manual QA pending.

**05A animation/result correction — 02/10:** Reuse chosen hero jump/land/closet-turn frames; idle thở/nhìn, squash 80ms, hop cung 42px (350–550ms), camera follow, land squash 75ms và sparkle; chờ đáp xong mới mở item. Quay lại từ completedItemIndex đi tới trạm tiếp theo, Nene cùng container/tọa độ; motion epoch chặn callback sau shutdown/resize. Khung hoàn thành title ở vùng trống, avatar giữa, 2/3 nút cùng hàng 230px với tọa độ cân giữa; giữ flow proof/reward/retry. Game typecheck và exam-path-art regression (motion/landing/3 heroes/2–3 buttons) PASS; Founder visual QA pending. Không ENV/schema mới.

**05A vị trí & chúc mừng — 02/10/2026:** Theo plan Founder đã duyệt, Bé/Nene giữ trạm vừa hoàn thành (hoặc vừa chọn khi thoát bài chưa xong); chỉ bấm trạm tiếp theo mới hop/land rồi vào bài. `standingIndex` tách khỏi next unlocked index, vị trí registry scoped parent/child/assignment/mode/run; fallback trạm đã hoàn thành gần nhất. Bảng gỗ fade/scale 300ms, chosen avatar và Nene nhún hai lần, 10 sparkle cùng glow dùng asset canonical; fanfare một lần/lượt và giọng chúc mừng sau 750ms. Overlay chặn map; resize không phát lại, action/shutdown hủy effects/voice; reduced motion chỉ fade. Không đổi proof/điểm/thưởng và không ENV mới. Game typecheck, check-exam-path-art và check-quest-loop PASS; Founder manual QA animation/sound còn pending.
