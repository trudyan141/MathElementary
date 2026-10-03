# 03O — Thám tử hình ghép / MG-03

Founder duyệt plan 7 mini-game và mở rộng MG-03 đủ bốn loại. Yêu cầu “tiếp tục đi” cho phép triển khai màn này; MG-01/MG-02 vẫn chưa accepted. Status: `implemented-awaiting-Founder-QA`. Sidecar này là contract layout/state, không phải mockup bitmap đã nghiệm thu. Tham khảo style rừng/shape token ở 03F, không crop hoặc trace mockup.

## Canonical art và bố cục

Reuse loading_forest_clearing, wooden_sign, level_requirements_frame, number_tile/number_glyphs, ba shape_triangle/shape_square/shape_rectangle, chosenAvatarId think/celebrate/encourage, Nene, pause/close, FX sparkle, glyph và sounds hiện có. Generate độc lập bằng built-in image_gen: math_rope_segment, math_rope_joint, shape_pentagon; PNG alpha thật, prompt và frame/provenance trong shared registry, Agent kiểm trực tiếp silhouette/alpha. Raw PNG không sửa; content frame ôm silhouette alpha>32 với padding 3px để bỏ low-alpha noise ngoài sprite. Founder art/visual QA pending.

Logical 1920–2560 ×1080; yêu cầu chung ở y90, icon loại hình đang hỏi y245. Bảng gỗ center y490, cao510 giữ tỉ lệ asset; sơ đồ fits660×340 đồng tỉ lệ, không bóp vuông thành chữ nhật. Mọi điểm/đoạn từ geometry shared; đoạn sprite fit giữa endpoints và giữ dày11px, chốt17px. Các cạnh liền nhau có chốt phủ mối nối. Ba thẻ số y860, x=center±410, height200; hit width=max(340,64/displayScale), height=max(230,88/displayScale). Kiểm 480/640/960/1920: không ra ngoài1080 và đạt hit64×88px thực. Không ghi số hình lên sơ đồ trước khi bé chọn.

Bé/Nene cùng pose family đã chọn, hai bên thấp; Close dùng safeX rule, y110, pause/portrait/requirements/hints/reduced-motion theo base LessonScene. Gap rig phụ kiện think/celebrate/encourage đã ghi ở 03N tiếp tục mở; giữ dữ liệu equippedItems, không gắn rig closet lên silhouette khác.

## Geometry và payload

Mechanic `count_composite`, scene `Gameplay03OScene`.

`{family, parts, rows, columns, targetShapes, includeSquares, rotation, optionOrder}`:

- family: triangle-fan, square-grid, rectangle-grid, pentagon-house; không nhập graph tùy ý.
- parts1–3: quạt cho1/3/6 tam giác; nhà ngũ giác có0/1/2 đường chia cho1/2/4 ngũ giác. Nhà có cạnh đáy thẳng, mái gãy ở đỉnh; hai đường chia song song từ mái xuống đáy tạo cả hình nhỏ và ghép lớn.
- rows1–2, columns1–3: lưới ô vuông đồng cạnh; square-grid và rectangle-grid cùng geometry, khác mục tiêu mặc định của form. Compiler đếm cycles từ graph, không tin đáp án nhập tay. 2×2:5 vuông;9 chữ nhật gồm vuông hoặc4 không vuông.
- targetShapes1–4: triangle/square/rectangle/pentagon, duy nhất; mỗi loại là câu con ổn định `levelId:shape:shape`. Kết quả0 hợp lệ nếu family không có loại đang hỏi.
- includeSquares boolean bắt buộc; prompt hình chữ nhật luôn nói rõ quy ước. rotation0/90/180/270 giữ hình học. optionOrder0–5 chọn permutation của ba số từ đáp án compiler±1 (n=0 dùng0/1/2).

Graph hữu hạn ≤12 vertices/20 segments. Duyệt simple cycles, canonical reversal để bỏ trùng, bỏ điểm thẳng hàng dư; loại area0/tự cắt, phân loại tam giác/5 cạnh/4 góc vuông, vuông theo độ dài cạnh bằng nhau. Render và compiler dùng cùng vertices/segments; highlight đúng tập polygon được hỏi, từ nhỏ đến ghép lớn. Không dùng AI pixels hoặc số nét làm đáp án; sơ đồ ảnh không tương đương family phải biên soạn riêng, chưa được suy tự động.

Practice giữ family, targetShapes và includeSquares, đổi tham số cấu trúc sang cấu hình khác, xoay và permutation theo seed. Có finite variant coverage; không generate thêm art theo từng đề. Retry giữ chính xác blueprint/seed, chỉ active các câu sai. Unknown mechanics vẫn fallback an toàn.

## Interaction / feedback / integration

Default giữ diagram tĩnh để quan sát; hero/Nene idle nhẹ. Hover/focus chỉ star marker, không đánh dấu đáp án. Down unlock/pop + squash1.15×.85/120ms; up cùng pointer, di chuyển <12px thực mới chốt. Pointerout/multitouch/click lặp không chốt. Arrows/Tab/Enter/Space và1/2/3 chọn theo vị trí, Escape theo context. Chặn đầu vào lúc feedback.

Đúng: chord/khen/pose base một lần, thẻ pulse và sparkle; lần lượt tô vùng polygon xanh ngọc sáng `#42D4D8` alpha .72, viền dây xanh teal đậm `#087984` dày18px. Mỗi hình giữ rõ khoảng1.3 giây rồi fade180ms; khoảng cách đầu mỗi hình1450ms để không chồng nhau. Không chime cho mỗi hình. Sai: selected card8px wobble/bloop/encourage, không tự highlight đáp án. FeedbackSequence giữ đến khi tất cả hiệu ứng hữu hạn và result hold kết thúc; reduced motion bỏ pulse nhưng vẫn tô lần lượt và giữ mỗi hình1.3 giây, tắt idle/shake/scale. Gợi ý3s chỉ khi autoHints bật, giữ default OFF. Resize idle dựng lại cùng dữ liệu; resize lúc feedback không làm mất gate, shutdown hủy timer/voice, invalid data/asset về recovery.

Admin Tạo/Sửa có mẫu, family/parameters/targets/policy/rotation/order, derived-answer summary; immutable versions, Validate → draft → ticket → Canvas03O. OCR shape-counting thiếu graph giữ raw/pending manual, không đổi thành tap_count/puzzle_gate. Nút dùng mẫu có cảnh báo phải khớp đề gốc; không claim autoOCR đồ thị. Preview thử biến thể trả practiceSeed và không dùng để xác nhận version gốc. Runtime revision phase2-pinned-v3-composite, Web/Game redeploy cùng revision.

Exam first/retry giữ authored version; practice hash persisted runId; carryForward các câu con đúng. Campaign sync kiểm active published Grade1 version/placement/prerequisites, đủ từng questionId mới cho completion; ledger một lần. Practice/repeated clear không thưởng/unlock thêm, seed Phase1 giữ chính sách cũ. Guest import/stale offline limits ở handoff vẫn mở. Không thêm ENV/dependency/migration, không tự publish/placement vào DB thật.

## Evidence / manual QA

`check-composite.cjs`: geometry với oracle độc lập, mọi rotation/rectangle policy,256 seeds/config, solver/compiler/scoring, proof đủ câu, cold real asset paths/3 heroes, pointer debounce/keyboard, finite reveal/retry, reduced-motion/responsive/recovery và campaign reward. `check-extreme-exam.cjs` (+--minimum): actual isolated PostgreSQL/Admin/preview/exam/campaign/bridge; auth/ticket interfaces fixture, Phaser lifecycle stub. Founder cần kiểm art/viewport/audio/form thật, muted requirements, multi-target/retry/chơi mới/close/pause, publish/assignment thật và phụ kiện. Test PASS không phải nghiệm thu trải nghiệm.
