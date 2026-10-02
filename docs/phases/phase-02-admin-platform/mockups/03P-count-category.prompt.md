# 03P — MG-04 Kiểm kê giỏ quà: rổ chung, chọn số trực tiếp

Founder sửa sau ảnh manual review 02/10/2026. Status implemented-awaiting-Founder-QA. Contract này thay layout/paging/markers/arm của bản đầu; lịch sử ở plan§13, ý kiến sửa ở§14. Scope Phase2, không sửa seed hoặc mở Phase3.

## Layout / assets

Review03/10/2026 thay tỷ lệ/scatter của bản trước: dùng kích thước thực của DragDropScene ở ảnh Founder tham khảo — wicker_basket cao190 ở center/y490, thay420. Fruit84 cho tổng≤6, rồi64/48/40/34 theo tổng lớn hơn. Không thu trái cây theo giỏ. Giữ art/content frame canonical, không crop ảnh tham khảo/generate.

Pile vị trí ngẫu nhiên có seed trên các điểm nền tối đa4 cột cho≤12 vật hoặc6 khi nhiều hơn. Bước ngang0.79size, dọc0.66size, jitter±0.04size/góc±10°, shuffle điểm để trộn loại. Cho phép che nhau nhẹ và nhô qua vành sau như ảnh2; không còn ràng buộc toàn silhouette bên trong ellipse/no-overlap khiến fruit bị thu nhỏ. Fruit pile nằm trong bề ngang giỏ, không phủ mất toàn vật; xếp lớp y từ sau ra trước. Tổng0–30 vẫn hiện đủ, không marker/tổng/paging; cùng seed giữ vị trí giữa câu và resize.

Ba thẻ số y860, x=center±410, cao200, hit max(340,64/displayScale)×max(230,88/displayScale). Chỉ những thẻ này tương tác trong vùng bài. Close/pause/requirements/hero theo base LessonScene. Rig phụ kiện gameplay vẫn pending. Kiểm headless phone480/640/960/1920 và tổng0/5/10/20/30; chưa thay thế visual QA thật.

## Luật / feedback

Mỗi câu hỏi một loại: “Trong rổ có mấy quả táo? Con chọn số nhé.” Bé chọn trực tiếp3; sau feedback chuyển “Trong rổ có mấy củ cà rốt?” và chọn2. Mọi vật vẫn hiện, vị trí giữ nguyên. Không bước chạm ô, arm, dấu vật, bộ đếm hoặc Xem tiếp. Keyboard1–3 hoặc arrows/Tab/Enter/Space; Escape theo context. Pointer cùng ID/up move<12px thực; out hủy, debounce/feedback guard.

Đúng: chime/khen/hero celebrate, thẻ số và chỉ nhóm được hỏi pulse, sparkle; sai: thẻ số wobble8px/soft retry/encourage, không lộ đáp án. FeedbackSequence đợi hữu hạn; reduced-motion bỏ scale/shake. Audio/pause/hints/showLevelRequirements theo preferences hiện hành. Resize idle dựng cùng dữ liệu; lúc feedback base guard. Invalid data/assets recovery, shutdown dọn timer/voice/listeners.

## Data / Admin / server

Giữ payload count_by_category `{groups:[{groupId,assetId,count,options,range:{min,max}}],layout,layoutSeed}`. Groups2–3, distinct whitelist assets, count0–10,3options khác nhau chứa count, range có ít nhất2 số, stable questionId `levelId:group:groupId`. Mỗi nhóm một câu; đủ nhóm mới hoàn tất. Retry giữ version/seed, active nhóm sai; carryForward đúng. Replay thay counts/assets/order/layoutSeed deterministic, giữ IDs/ranges/layout.

Tạo/Sửa/OCR review/preview dùng chung scene03P. Form thông số giữ, mô tả luật mới. OCR chưa chắc hoặc asset bánh/thìa không có giữ raw/manual; không suy đếm tổng hoặc SGK. Preview seeded variant không accept version gốc. Exam immutable first score/persisted-run seed, campaign exact published version/placement/prerequisites/đủ câu/ledger once. Guest-import/stale-offline limits vẫn mở.

Runtime `phase2-pinned-v7-category-pile`: redeploy Web+Game và worker riêng khi phát hành, acceptance cũ cần chơi thử lại. Không schema/ENV/key/dependency mới. `check-categories.cjs` kiểm full basket/direct input/stable positions/seed/compiler/retry/3heroes/5sprites/zero/30objects/reduced motion/rewards, `check-extreme-exam.cjs` isolated SQL/bridge. Founder manual touch/art/audio/Admin/publish/assignment QA pending; không autonomous browser/DB mutation/commit/push/deploy.
