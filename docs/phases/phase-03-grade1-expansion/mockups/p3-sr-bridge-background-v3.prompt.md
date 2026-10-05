# Sông Phép Trừ — background-only cầu ngang, v3

05/10/2026. [Ảnh v3](p3-sr-bridge-background-v3.png),2079×756; status **Founder-concept-approved05/10/2026**. Consumer `02/region-level-path/subtraction_river`. Concept riêng môi trường, chưa texture runtime/asset approved/published map/gallery thumbnail. Built-in image_gen; copy nguyên PNG, không crop/resize/extract pixel.

Generated original: `/Users/trunglk/.codex/generated_images/01a109db-96f2-7bb2-b620-e29bc2534053/exec-e5387882-8a52-4607-bfa6-5834d54ae14a.png`.

## Lineage và reference

- Nguồn environment style/camera đã xem: [Rừng](../../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png), [Cộng](../../../../apps/game/public/assets/phase-03/addition-village-path-tile.png).
- V3 được phát triển từ concept V2 tạo độc lập bằng hai background, không ảnh nhân vật/UI. V2 đã được Founder cho dọn sau khi chốt V3; lineage/hash ở log cleanup. Prompt tạo mới độc lập tương đương V3 nằm bên dưới, không cần file ảnh/prompt V2 để làm job tiếp theo.
- V3 là edit riêng độ rộng mặt cầu từ v2; target chính là PNG v2, không v1 bị loại. Không đổi15 trạm/mini game/unlock/ba nền gameplay gần.

## Exact edit prompt

Edit this background-only Subtraction River bridge concept. Keep its hand-painted gouache storybook style, warm chocolate outlines, river landscape, trees, distant mountains, sky, distant dock, panoramic aspect ratio and horizontal bridge orientation. Change ONLY bridge geometry to make the walkable wooden deck substantially broader in image space: keep far railing around y=50 percent image height, clear plank deck from approximately y=53 percent to y=80 percent, near edge around y=82 percent, with shortened but still visible supports and water below in the bottom18 percent. The EMPTY deck must be spacious enough to later place separate game nodes and nameplates underneath them, but DO NOT draw nodes or nameplates. Use gentle elevated side-view showing the broad flat empty deck. No near/front railing crossing the deck. Preserve horizontal continuation through both edges, no bridge endpoints. Absolutely no text/title/header/banner/numbers/UI/HUD/stars/reward-acorns/counters/buttons/locks/nodes/plates/characters/animals. This remains a concept background for review, not runtime texture. Do not change the camera into a bridge receding into depth. Keep river visibly dominant behind the bridge. Do not add props on the deck.

## Agent inspection và gate còn lại

- Output background-only: không title/header, sao/sồi thưởng, HUD, node/bảng/khóa, nút hoặc nhân vật. Sông lớn, cầu ngang tiếp tục qua mép, style gouache nhiều lớp.
- Mặt cầu trống rộng hơn v2: quan sát khoảng49–78% chiều cao, lan can ở mép xa và không có lan can trước cắt vùng chơi. Đây là ước lượng thị giác, chưa content-frame/Canvas evidence.
- Trụ ngắn, nước còn thấy dưới cầu; không đầu cầu trong tile. **Chưa xác nhận hai mép seamless**; cây/đá/nhịp lan can cần kiểm và có thể chỉnh riêng ở job runtime tile.
- Layout node/bảng tên/actor/hop phải kiểm trên mặt cầu qua preview Admin, không dùng tọa độ draft cũ như quyết định đã duyệt. Node giữ bảng(0,80),font/hit area chuẩn; không bake chúng vào ảnh.
- Founder đã duyệt concept V3 và cho làm tiếp; runtime tile/mobile/Canvas/resize/scroll/seam3 chu kỳ chưa nghiệm thu. Không publish map hoặc mở Sông chỉ vì có concept.
- Bước sau review: generate runtime tile độc lập theo concept, kiểm seam và register canonical; triển khai preview dùng chung Admin/client, map revision published và snapshot/API theo contract. Không dùng PNG concept làm texture, không tạo catalog riêng client.

## Prompt tạo mới độc lập theo version V3 hiện hành

Đặc tả dựng lại trực tiếp từ hai reference Rừng/Cộng và hình V3 đang giữ; đây là prompt tái sử dụng, không tuyên bố là exact request đã tạo V3. Exact edit request ở mục trên được giữ nguyên.

Create ONE original background-only environment concept for the Subtraction River horizontally scrolling island path in Math for Kids. Use ONLY the two supplied Forest and Addition Village runtime BACKGROUND images as references for panoramic camera, scenery scale, rich hand-painted gouache storybook texture, layered depth and warm chocolate-brown contours #5C3D2E. Wide landscape panorama matching the retained V3 composition, 2079x756. A large calm mint-blue river is the main scenic identity. A sturdy charming wooden bridge runs HORIZONTALLY left to right across the lower part of the panorama, continuing off BOTH edges. Its broad EMPTY walkable deck replaces the dirt lane; use a gentle slightly elevated side view that shows the deck surface clearly. Reserve a generous uninterrupted deck band from roughly 53 to 80 percent image height for runtime nodes and their nameplates below, without drawing them. Show water behind and beneath the bridge, distant riverbank trees, low reeds and a small far dock for layered depth. Keep the back railing low at the far edge of the deck; no front railing crossing the usable deck band. No objects cluttering the deck. Do not draw a bridge receding into depth or two terminal banks/endpoints. Match left/right edges of river, deck elevation, planks, rails and repeating supports; runtime seam validation is a separate requirement. Environment artwork ONLY: no header, title, text, numerals, banner, paper panel, reward stars, reward acorns, currency counter, HUD, buttons, circles, level nodes, nameplates, locks, halos, badges, child, avatar, Nene, NPC, boss or UI placeholders. No full-screen UI composition, no character references, no screenshot collage or mockup pixel extraction, no watermark, no glossy 3D. This concept is for background review only and is not yet a runtime texture.
