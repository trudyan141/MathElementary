# 03F — Puzzle Gate reference sidecar

Reference: `docs/ui-mockups/03F_puzzle_gate.png`, supplied existing mockup; original generation prompt unknown.
Style/layout only: forest, friendly gate, isolated geometric wooden tokens; no mockup pixels become runtime textures. Seed nf_003 has four choices and only two required slots (circle, square). Dynamic slot count follows blueprint, not the four holes pictured in the mockup.
Runtime: shared forest clearing, selected canonical hero, Nene, close/wood UI/sparkles. Missing independent gate leaf (mirror for symmetric other leaf), circle/square/triangle/rectangle tokens and circle/square/triangle/rectangle socket overlays generated and registered. Campaign nf_003 uses circle/square; replay can use any two distinct shapes (six pairs, twelve left/right orders). All four sockets must preload even when absent from the campaign seed. Same geometry family reusable Phase 3.

Founder correction 01/10/2026: khung yêu cầu nằm trong gameplay, reuse `level_requirements_frame`, chữ đề runtime theo câu hiện tại; không nút trong bảng. Path vào trực tiếp sau hop. Chơi lại tạo bài luyện mới chỉ sau hoàn thành; retry câu sai giữ seed.

Replay asset fix 01/10/2026: `socket_triangle`, `socket_rectangle` generated from canonical square socket with built-in image_gen, clean alpha and content bounds. Rectangle socket fits one gate leaf; filled triangle/rectangle token sizes fit cavities, preserved after resize. Cold-cache tests verify actual files and preload for every ordered pair. Founder visual review pending.

Founder tinh chỉnh rectangle fit 01/10/2026: khối chữ nhật khi ghép dùng kích thước 174×49px theo lòng ổ thay vì scale chỉ theo chiều cao; hình ở khay dùng cùng tỉ lệ. Tween snap giữ riêng scaleX/scaleY, filled redraw/resize reuse cùng helper. Không tạo asset mới; visual chờ Founder xem.
