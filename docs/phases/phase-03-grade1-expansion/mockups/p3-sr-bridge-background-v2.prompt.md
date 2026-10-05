# Sông Phép Trừ — background-only cầu ngang, v2

05/10/2026. Consumer: `02/region-level-path/subtraction_river`. Concept phong cảnh để Founder review; không texture runtime, không gallery thumbnail, không được crop/slice/extract làm asset. Không thay đổi gameplay15 trạm hoặc nội dung Làng Cộng. Tool: built-in image_gen, tạo ảnh độc lập từ hai environment references. File [v2](p3-sr-bridge-background-v2.png),2079×756. Generated original: `/Users/trunglk/.codex/generated_images/01a109db-96f2-7bb2-b620-e29bc2534053/exec-73914f17-83ba-4174-b61b-0cb4bdedaea6.png`; copy nguyên PNG. Agent đã xem output: background-only đúng, cầu ngang/sông lớn/style theo references; mặt cầu khoảng52–67% chiều cao còn hẹp cho node + bảng bên dưới. Status intermediate-needs-deck-widening, chưa được Founder duyệt, đã chỉnh riêng độ rộng mặt cầu thành [v3](p3-sr-bridge-background-v3.png), xem [sidecar v3](p3-sr-bridge-background-v3.prompt.md). Không dùng v2 làm runtime texture.

## Tham chiếu thực tế

- [Rừng Số Học](../../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png): panorama/camera/tỷ lệ và chất liệu vẽ tay nhiều lớp.
- [Làng Phép Cộng](../../../../apps/game/public/assets/phase-03/addition-village-path-tile.png): camera/tỷ lệ, gouache/storybook và phần trống của dải di chuyển.
- Cả hai file đã được agent xem trực tiếp. Không truyền ảnh nhân vật hoặc v1 tổng hợp cho generator. Con sông lớn/cầu ngang là bối cảnh mới theo góp ý Founder; không copy lối đất của Rừng/Cộng.

## Exact generator prompt

Create ONE original background-only environment concept for the Subtraction River horizontally scrolling island path in Math for Kids. Use ONLY the two supplied Forest and Addition Village runtime BACKGROUND images as references for panoramic camera, scenery scale, rich hand-painted gouache storybook texture, layered depth and warm chocolate-brown contours #5C3D2E. Wide landscape panorama approximately 2:1. A large calm mint-blue river is the main scenic identity. A sturdy charming wooden bridge runs HORIZONTALLY left to right across the lower part of the panorama, continuing off BOTH edges. Its broad EMPTY walkable deck replaces the dirt lane; use a gentle slightly elevated side view that shows the deck surface clearly. Reserve a generous uninterrupted deck band from roughly 58 to 83 percent image height for runtime nodes and their nameplates below, without drawing them. Show water behind and beneath the bridge, distant riverbank trees, low reeds and a small far dock for layered depth. Keep the back railing low at the far edge of the deck; no front railing crossing the usable deck band. No objects cluttering the deck. Do not draw a bridge receding into depth or two terminal banks/endpoints. Match left/right edges of river, deck elevation, planks, rails and repeating supports; runtime seam validation is a separate requirement. Environment artwork ONLY: no header, title, text, numerals, banner, paper panel, reward stars, reward acorns, currency counter, HUD, buttons, circles, level nodes, nameplates, locks, halos, badges, child, avatar, Nene, NPC, boss or UI placeholders. No full-screen UI composition, no character references, no screenshot collage or mockup pixel extraction, no watermark, no glossy 3D. This concept is for background review only and is not yet a runtime texture.

## Kiểm trước handoff

- Chỉ sông, cầu và phong cảnh; không header/title, sao/sồi thưởng, HUD/nút, node/bảng tên/khóa, avatar/Nene/NPC/boss.
- Cầu ngang, mặt cầu rộng và tiếp tục ở hai mép; nước là cảnh chính sau và dưới cầu. Dải mặt cầu trống đề nghị khoảng58–83% chiều cao, cần đo lại theo ảnh thực.
- Lan can xa thấp; không có lan can tiền cảnh cắt ngang vùng node/bảng/chân actor. Node/bảng/actor là component runtime riêng; ảnh không chứng minh chúng đã fit.
- Không khóa tọa độ Admin draft cũ trước preview theo mặt cầu thực. Bảng vẫn dưới node(0,80); không dời bảng sang bên vì mặt cầu thiếu chỗ.
- Horizontal seam, scale giữ tỷ lệ,2–3 panels/culling/mobile và Canvas là QA riêng. Concept không tự chứng minh mép seamless hoặc cho phép publish.
- Sau Founder review concept: generate tile runtime độc lập, kiểm seam/asset, rồi preview chung Admin/client và publish revision theo contract. Không dùng PNG concept làm runtime texture.
