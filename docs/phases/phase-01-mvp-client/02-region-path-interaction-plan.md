# Màn 02 Region Level Path — plan đã chỉnh và triển khai

> **Latest acceptance 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Implementation/QA pending trong nhật ký cũ ở file này đã được xác nhận đó thay thế; contracts/provenance vẫn có hiệu lực. Source/provider test evidence giữ riêng, không claim agent đã chạy cloud/browser. Next work [Phase2](../phase-02-admin-platform/README.md).

Ngày: 01/10/2026. Founder yêu cầu kiểm tra, sửa plan và thực hiện ngay; không cần một vòng xin phép triển khai mới. Phạm vi: tương tác trạm và grounding/movement của hai actor trong view path; giữ bố cục overview, HUD, nút đóng và art hiện có.

Nguồn: [animation brief §8](03-client-ui-animation.md), [asset catalog](02-asset-generation.md), [screen inventory](screen-inventory.md), [path reference brief](mockups/02_region_level_path.prompt.md), [shared workflow](../shared-asset-screen-workflow.md), [Full Screen Flow](../../FULL_SCREEN_FLOW.md), [AGENTS](../../../AGENTS.md). Landscape theo quyết định hiện hành; bản portrait là reference lịch sử đã bãi bỏ.

## Những điểm sửa từ plan được gửi

| Plan ban đầu | Quyết định triển khai |
|---|---|
| Đổi origin thành `(0.5,1)` và ép `96×130`, `56×56` | Origin dựa vào chân thật trong PNG alpha, scale đồng nhất giữ tỉ lệ. Bé cao khoảng 130px phần hình, Nene 58px; chân quanh tâm đĩa tại `node.y+14`, lệch ngang nhỏ để cả hai cùng đứng. Bóng nâu mềm, không rời nền khi nhảy. |
| Idle `y -= 8`, hào quang xoay 360°, breathing trên cả đĩa/số, viền amber và sparkles liên tục | Giữ chân và node đứng vững. Breathing rất nhỏ tại pivot chân; glow tĩnh alpha thấp, số kem vàng và badge hoàn thành. Chỉ ba sao nhỏ một lần khi đáp. Không shader, neon, vòng xoay liên tục hoặc nhào lộn Nene. |
| Tween về `scale:1` trên sprite đã `setDisplaySize` | Tween container có base scale 1; sprite con giữ nguyên scale art. Hủy tween cũ trước lượt mới và reset tỉ lệ sau khi đáp/hủy. |
| Click `pointerdown`, khóa chuột chung | Một pointer gesture, ngưỡng 10 CSS px; pointerup cùng trạm và chưa kéo mới chọn. Pointer thứ hai và tap khi đang nhảy được bỏ qua. HUD/quay lại vẫn dùng được. Pointer ngoài canvas/blur hủy gesture. |
| Locked vẫn hover/click và rung | Node khóa inert: không hover, click hoặc di chuyển. Trạng thái khả dụng tính từ tiến độ thực; currentLevel không tự mở khóa level. Completed chơi lại được, trạm kế tiếp mở sau các trạm trước; fast-track chỉ theo cờ hồ sơ cha mẹ. |
| Active là trạng thái độc quyền cùng completed/available/locked | Active là trạng thái focus độc lập access; một trạm hoàn thành vẫn có thể là current. Đổi focus cập nhật cả trạm cũ và mới. |
| Đến trạm khác chỉ chọn, click thêm lần nữa mới bắt đầu | Một tap hợp lệ → hop → một handoff blueprint. Tap trạm hiện tại cũng thực hiện một handoff, không cần double-tap. |
| `currentLevelId` cập nhật như tiến độ khi vừa chọn | Focus/scroll lưu registry cho view quay lại, không thưởng sao/mở khóa hay ghi tiến độ giả. Chỉ cập nhật profile currentLevel khi gameplay scene thật được bắt đầu. |
| Danh sách 10 trạm và width 2880 đóng cứng | Catalog từ seed nguyên gốc, layout và scroll bounds theo dữ liệu. Test catalog 15 node và boss ở giữa. Boss lấy metadata explicit, không suy ra node cuối. `nf_009` dùng adapter `03E`. |
| Chỉ typecheck/build | Thêm kiểm tra hành vi tap-vuốt, spam, khóa, reduced motion, hủy giữa nhảy, handoff đúng một lần và catalog mở rộng. Không tự mở browser. |

## Asset và animation contract

- Reuse đúng file/key: `path_step_node`, `wooden_sign`, `wooden_lock_small`, `boss_flag_marker`, `icon_star`, `chibi_soft_glow`, `chibi_star_sparkle`, hero tương ứng `chosenAvatarId`, `nene_idle`, background path hiện có. Không sinh thêm ring, không trích mockup.
- Anchor đo ở phần art: Bo `(102,309)`/204×317; Miu `(96,310)`/192×317; Dino `(92,310)`/184×317; Nene `(486,918)`/1024×1024. Dữ liệu anchor này chỉ áp dụng path consumer, giữ presentation consumer khác.
- Movement hiện tại là **token hop bằng tween trên canonical idle art**, không phải spritesheet bước chân/jump-land. Bộ pose riêng của cả 12 hero vẫn là gap Phase 1 toàn phần; không ghi nhận đã hoàn thành yêu cầu animation frame/12 avatar chỉ nhờ bản sửa này.
- Reduced motion: chuyển vị trí/focus tức thì; không hop, squash, breathing hoặc particle. Voice/tín hiệu chọn vẫn có.

## Luồng triển khai và điểm nối gameplay

1. Node/view lưu access, hit zone, current marker và badge riêng.
2. Tap hợp lệ lấy đà nhẹ 80ms, hop parabola 350–550ms cao tối đa 42px, đáp nhẹ rồi restore base scale; camera pan có clamp.
3. Rời path/resize/shutdown hủy motion bằng epoch và stop tween; giữ focus/scroll, gỡ đúng listener đã đăng ký.
4. Sau đáp chuyển vào scene `Gameplay${screenId}Scene` nếu có thật. Nếu chưa có scene, phát `region-level-selected` một lần cho điểm nối blueprint, screenId, levelId, regionId và returnView; hai nhánh không gọi đồng thời.
5. **Giới hạn hiện tại:** repository chưa có gameplay scene `03–03G`. Khi chưa có consumer, hiển thị thông báo bài đang chuẩn bị; không giả báo game đã bắt đầu và không ghi tiến độ. Đây là blocker của play loop toàn Phase 1, không phải lỗi hop.

## Kiểm chứng và nghiệm thu

- `node scripts/check-region-path.cjs`: hành vi headless; không thay cho kiểm tra nhìn bằng mắt.
- `pnpm --filter @math-for-kids/game typecheck`, `pnpm build:game`, `pnpm validate:seed`.
- Manual entry: `http://localhost:5174/?scene=02_path`. Chọn hồ sơ có tiến độ thật để xem trạm completed/next; hồ sơ mới chỉ mở trạm đầu. Kiểm tra tap, vuốt bắt đầu trên node, bấm liên tiếp, back giữa hop, resize, reduced motion và cả ba hero hiện có.
- Trạng thái: implementation chờ Founder manual QA; không đánh dấu toàn Phase 1 hoàn tất.
