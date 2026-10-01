# Mockup Sidecar: 02 — World Overview (Vương Quốc Lớp 1)

- **Mã màn hình / State:** `02 / world-overview`
- **Tên tệp đích:** `docs/ui-mockups/02_world_map.png`
- **Viewport:** 16:9 Landscape (Desktop / Tablet / Phone Landscape) & 9:16 Portrait (Mobile)
- **Mục đích:** Bản đồ tổng quan thế giới Lớp 1. Bé và cha mẹ nhìn thấy toàn bộ đại lục Vương Quốc Lớp 1 gồm đúng 6 vùng đất.
- **Trạng thái Phase 1 MVP:**
  - Vùng 1: **Rừng Số Học (Number Forest)** là vùng DUY NHẤT có màu sắc rực rỡ (Active), rợp bóng cây xanh, quả sồi vàng phát sáng, có cổng chào bằng gỗ dây leo, có nhân vật Chibi của bé và bạn Sóc Nene vẫy chào ở lối vào.
  - 5 vùng còn lại: **Làng Phép Cộng**, **Dòng Sông Phép Trừ**, **Thành Phố Hình Khối**, **Đỉnh Núi Đo Lường**, **Lâu Đài Thời Gian** ở trạng thái đơn sắc xám (Grayscale / Desaturated), bị mây mờ bao phủ nhẹ, gắn biểu tượng ổ khóa gỗ nhỏ, bất hoạt (không thể click để vào chơi).
- **Quy tắc cốt lõi (Invariants):**
  - **TUYỆT ĐỐI KHÔNG CÓ** đường đi, dấu chấm bước nhảy, số thứ tự hay các node level trên bản đồ tổng quan này.
  - Sau khi bé enter một vùng, game mở view `region-level-path` riêng. Path đó là đường cuộn liên tục được dựng theo dữ liệu level; ảnh overview không thể hiện toàn bộ path hay số lượng level.
  - Không có 4 hòn đảo Lớp 2–5 chắn tầm nhìn của 6 vùng Lớp 1.
  - Đây là mockup tham chiếu bố cục/style, không dùng cắt ghép (crop/slice) làm asset runtime. Không gộp overview và region path thành một ảnh.

---

## Copy-ready Prompt cho công cụ sinh ảnh (Midjourney / Imagen / DALL-E)

```text
A polished 2D Chibi Storybook game UI mockup for Math for Kids screen 02 World Overview (world-overview) in 16:9 landscape format. Warm hand-drawn fairy-tale storybook illustration with soft chocolate-brown outlines #5C3D2E (3-4px), matte pastel colors with creamy ivory, golden oak, forest green, mint, and sky blue. An ocean fantasy world map showing the Grade 1 realm divided into exactly six distinct regional lands with clear whimsical landmarks: 

1. Rừng Số Học (Number Forest) in the foreground is the ONLY vibrant, lush, richly colored land with emerald trees, glowing golden acorns, glowing fireflies, a cute wooden carved signpost, with a 2D chibi kid hero and little flying squirrel Nene waving happily at the open forest entrance;
2. Làng Phép Cộng (Addition Village) with cozy cottages, fully desaturated monochrome gray, sleeping under soft fluffy clouds with a gentle wooden lock;
3. Dòng Sông Phép Trừ (Subtraction River) winding through hills, desaturated gray with wooden lock;
4. Thành Phố Hình Khối (Shape City) with whimsical geometric tower shapes, desaturated gray with wooden lock;
5. Đỉnh Núi Đo Lường (Measurement Mountain) rocky hills, desaturated gray with wooden lock;
6. Lâu Đài Thời Gian (Time Castle) fairy-tale clock towers, desaturated gray with wooden lock.

Strictly a world overview: ABSOLUTELY NO level nodes, NO numbered level circles, NO path step circles, NO mini-game gameplay elements. Diegetic UI: top carved wooden branch banner showing child avatar frame, golden star counter, and acorn counter. Soft cel-shading, warm fairy-tale atmosphere, clean original mockup, no web frames, no watermark, no text clutter.

The world overview is separate from the region-level path. After the child enters an available region, the game opens a different scrollable path view whose length and level nodes come from data. Do not preview, embed, or combine that path in this world-overview image.
```

---

## Phone Portrait Adaptation (9:16)

- Bố cục chuyển sang dạng hải đồ cuộn dọc từ dưới lên trên (Vertical realm voyage):
  - Rừng Số Học nằm ở nửa dưới màn hình (thuận tầm với của ngón cái).
  - 5 vùng xám/khóa xếp tầng dần lên trên theo con đường mòn mây phủ mờ.
  - Thanh Top Bar gỗ mộc neo cố định ở đỉnh màn hình (cách mép $48\text{px}$ tránh notch).

## Supplied-reference update — 30/09/2026

Founder has supplied the image at the target path. This sidecar is the previously prepared layout brief, not a verified original generator prompt. Mockup art is style/layout only; runtime uses canonical models/families, Vietnamese labels and dynamic data. File presence is not runtime acceptance; prior image generation failures no longer block this reference.

## Founder review delta — 01/10/2026

02 thêm wardrobe_navigation PNG và canonical pause_gear Cài đặt; cloud parent transition/child bob tránh tranh tween; review manual pending.
