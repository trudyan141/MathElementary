---
name: game-ui-ux
description: Best practices for kid-friendly, diegetic, and non-dashboard game UI/UX design.
---

# Game UI/UX Design System for Math for Kids

## 1. Zero-Text UI Principle for Early Childhood (5-7 Years Old)

Children in Grade 1 are still learning to read. Any interface requiring reading text to understand what to do is an instant failure.

- **Primary affordance:** Visual cues (glowing objects, wobbling items, pointing arrows).
- **Secondary affordance:** Audio voiceovers in natural Vietnamese triggered on hover or after 3.0s idle.
- **Iconography over labels:** Use pictures of stars, coins, acorns, apples, and smiling mascots instead of text descriptions like "Score", "Inventory", "Points".

## 2. Diegetic UI vs Screen-Space Overlay

- **Diegetic UI:** Interface elements that exist naturally in the game world:
  - Level selection = stepping stones across a river or signposts on a forest trail.
  - Options/Settings = a wooden wind chime or birdhouse hanging from a tree branch.
  - Quest notifications / Remediation alerts = a message scroll delivered by a carrier pigeon or mascot Nene opening a magic hollow tree mailbox.
- **HUD (Heads-Up Display) minimalism:** Keep only vital tokens (Stars, Acorns) tucked discreetly into natural leafy corners.

## 3. Feedback States

Every interactive component MUST have distinct, unmistakable visual states:
- `DEFAULT`: Resting idle state with subtle breathing animation.
- `HOVER / FOCUS`: 10% scale up, soft golden outline glow.
- `PRESSED / DRAGGING`: Squash effect (scaleX 1.1, scaleY 0.9), drops a subtle shadow beneath.
- `SNAP SUCCESS`: Golden starburst particles, happy chiming sound.
- `MISMATCH`: Gentle wobble, friendly inquiry from mascot.

## Founder preferences and readable instructions — Phase 1/3

Founder review 01/10/2026 overrides absolute Zero-Text: brief Vietnamese requirement/answer captions help muted play. `autoHints` defaults OFF globally (hand, flash, 3s idle voice); mute does not turn hints on. Live OFF cleans owned cues/timers/tweens. `showLevelRequirements` defaults ON, independently toggled; render the shared title/question panel inside gameplay, with no buttons in that panel. Unlocked path taps enter gameplay after the hop; no Play/New/Resume controls on the path. Replay generates fresh practice only after completion; incorrect-question retry preserves the seed. Maintain 3 independent childId save slots, reuse canonical actor/UI/art; new practice preserves campaign and original instance on retry. Follow the Phase 1 founder review plan §12 and shared screen-by-screen asset workflow.

## Answer reveal and completion feedback — Phase 1/3

Start comparison scales level; tilt only for a correct response, wrong responses leave them level, equality stays level. Do not show running totals under counting baskets that give away the answer. Drag targets cover the meaningful prop area (e.g. whole basket), not only tiny contents. Navigation/next question waits for finite feedback completion and a result hold; idle loops are excluded. Preserve pause/reduced-motion/resize behavior without an early transition or stuck gate.

## Quy tắc vùng chứa chữ — Founder 04/10/2026

Mọi text mới hoặc được sửa phải nằm hoàn toàn trong vùng nội dung thực tế của background/image khung chứa, có padding rõ ràng; không lấy toàn bộ bounding box ảnh (gồm viền, dây, lá, alpha) làm vùng chữ. Chữ không được chạm/đè nhân vật, icon, vật trang trí, nút hay chữ khác; phải dự phòng khoảng cách và vùng riêng cho từng thành phần. Đo chiều cao sau word-wrap, tính cả stroke/padding và kiểm tra lại khi resize, portrait/landscape, desktop/mobile, nội dung dài hoặc trạng thái thông báo thay đổi. Ưu tiên mở rộng vùng hợp lệ và reflow để giữ cỡ chữ dễ đọc; không che/cắt nội dung hoặc thu chữ quá nhỏ chỉ để vừa khung. Founder manual QA theo quy tắc browser hiện hành; chưa kiểm thực tế thì ghi pending.

**Quy tắc cỡ chữ dễ đọc — Founder 04/10/2026:** Chữ phải đủ lớn để đọc thoải mái ở kích thước hiển thị thực tế, đặc biệt trên mobile sau Phaser FIT; cỡ px trong canvas không phải bằng chứng dễ đọc. Cùng màn/vai trò phải giữ cỡ chữ nhất quán giữa trạng thái ngắn và dài. Không tự scale nhỏ toàn khối khi nội dung dài: ưu tiên reflow, giảm khoảng trống, mở vùng hợp lệ, diễn đạt gọn vẫn đủ ý hoặc chia trang/cuộn có điều khiển. Kiểm tra đồng thời khả năng đọc, nằm trong khung và khoảng cách với các vật; Founder manual QA pending nếu chưa kiểm thiết bị thật.
