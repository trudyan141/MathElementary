# Bộ asset 12 bạn Chibi

Owner của model/action người chơi; registry chuẩn là `apps/game/public/assets/shared/asset-manifest.json`, family `hero_characters` (think của ba bạn MVP giữ family lịch sử). Đặc tả identity tại [MASTER_PLAN Phụ lục K](../../MASTER_PLAN.md#phụ-lục-k--đặc-tả-12-nhân-vật-chibi-khởi-đầu), phong cách tại [Art Bible](../../art-bible.md). Tiến độ, kiểm chứng và phần chờ duyệt chỉ ở [nhật ký](../../CHANGELOG.md#missing-hero-assets-2026-10-12).

## Phạm vi

Yêu cầu Founder mở rộng asset của chín bạn còn thiếu tới cùng bộ pose/action của Bo, Miu và Dino. Đây là bộ hình nhân vật, không phải game/blueprint mới. Ba model hiện hành vẫn là chuẩn nét vẽ: Bo trang phục teal/coral, Miu váy charcoal và Dino jumpsuit xanh. Ảnh mockup/reference sheet chỉ tham khảo; không cắt hoặc trích pixel thành runtime art.

Quyền chọn nhân vật lấy từ catalog dùng chung `packages/shared-types/src/avatars.ts`. Theo yêu cầu Founder12/10/2026, cả12bạn chọn được; cùng catalog kiểm hồ sơ guest/cloud, API và runtime. Màn01 hiển thị hai trang×6thẻ, cả12bạn có blink/greet và badge chọn, lưu đúng `chosenAvatarId` khi Bắt đầu; không còn nhãn SẮP RA MẮT cho9bạn mở rộng. Các derivative `_selection_blink`/`_selection_greet` cao256px WebP Alpha chỉ dùng màn tạo hồ sơ; roster chỉ tải blink của hồ sơ hiện có. Không preload model và action không dùng của các bạn khác.

Bản đồ/preview dùng canonical model từ registry, map action và gameplay/result/journal/settings/retry/offline dùng đúng ID đã chọn. Pose/action tồn tại không chứng minh đã duyệt art hoặc fit đồ. Tủ đồ hiện chặn an toàn với thông báo “Phụ kiện của bạn này đang được chuẩn bị” nếu thiếu fit riêng; không fallback nhân vật/phụ kiện của Bo. Fit bốn góc và layer/phụ kiện của9bạn mở rộng vẫn cần tác vụ mỹ thuật/QA riêng. Mọi model mới có identity ID riêng; không dùng Bo đổi tên hoặc đổi màu.

## Identity và đường dẫn canonical

| ID | Bạn | Nhận diện | Thư mục dưới shared/characters/heroes |
|---|---|---|---|
| `chibi_bo_superman` | Bé Bo | Model đã duyệt, tóc nâu, teal/coral và áo choàng đỏ | `bo/` |
| `chibi_miu_cat` | Bé Miu | Model đã duyệt, tai mèo, tóc nâu, váy charcoal | `miu/` |
| `chibi_dino` | Bé Dino | Model đã duyệt, jumpsuit khủng long xanh | `dino/` |
| `chibi_tho` | Bé Thỏ | Tai thỏ trắng, váy hoa hồng, má đào | `tho/` |
| `chibi_gautruc` | Bé Gấu Trúc | Mũ len gấu trúc, áo sọc cream/charcoal, tre nhồi bông | `gautruc/` |
| `chibi_duahau` | Bé Dưa Hấu | Áo xanh/đỏ có hạt dưa, mắt cười híp | `duahau/` |
| `chibi_caodo` | Bé Cáo Đỏ | Tai cáo cam nhạt, áo choàng vàng bơ | `caodo/` |
| `chibi_phihanhgia` | Bé Phi Hành Gia | Đồ cream/bạc viền mint, kính tròn để lộ gương mặt | `phihanhgia/` |
| `chibi_phuthuy` | Bé Phù Thủy | Mũ tím có sao vàng, đồ lavender, đũa phép kẹo | `phuthuy/` |
| `chibi_cuubong` | Bé Cừu Bông | Áo lông cừu cream, tai cừu mềm, quần mint | `cuubong/` |
| `chibi_hovan` | Bé Hổ Vằn | Tai hổ, áo cam có sọc nâu, quần cream | `hovan/` |
| `chibi_rongcon` | Bé Rồng Con | Sừng jade, cánh nhỏ, jumpsuit mint và bụng cream | `rongcon/` |

## Action contract

Chín family mới dùng `<slug>-<action>-v1.png`, derivative lossless Alpha WebP cùng stem, prompt sidecar `.prompt.md`. File model cũng là reference cho mọi action của chính bạn đó; file không chứa chữ, khóa hay UI. PNG/WebP không kéo dãn; giới hạn texture2048px. Registry ghi frame đo từ alpha hoặc ô384px có padding/baseline chung cho strip được đóng gói; không suy frame padding là silhouette. Sáu family Gấu Trúc/Dưa Hấu/Phù Thủy/Cừu Bông/Hổ Vằn/Rồng Con dùng ô384px, baseline376px, tách action từ atlas production riêng của chính nhân vật, không từ mockup; ảnh gốc giữ provenance để kiểm lại.

| Action / hậu tố key | Frame | Ý nghĩa và consumer |
|---|---|---|
| `idle` / ID gốc | `content` | Đứng yên, model identity và chọn bạn |
| `blink` | `open`, `closed` | Chớp mắt ở cùng tư thế, màn chọn bạn |
| `greet` | `raise`, `wave` | Nâng tay và vẫy chào khi chọn |
| `think` | `content` | Tay chạm cằm, nghiêng đầu dịu dàng |
| `encourage` | `content` | Mỉm cười động viên và giơ ngón cái |
| `celebrate` | `content` | Hai tay nâng vui mừng, kết quả/gameplay |
| `jump_land` | `jump`, `land` | Nhảy và tiếp đất, map/trục số |
| `closet_turn` | `front`, `right`, `back`, `left` | Xoay trước/nghiêng phải/sau/nghiêng trái, tủ đồ/map |

Blink giữ nhịp3800ms, mắt đóng110ms; greeting nâng tay250ms và hoàn tất650ms; jump/land theo contract480/100ms của family hiện hành. Các pose còn lại do scene điều khiển, góc xoay do thao tác chọn góc. Animation giữ timing/lifecycle/reduced motion của renderer hiện hành khi được tích hợp. Ảnh pose và strip không tự là animation runtime; tên frame là contract để các scene dùng đúng action. `closet_headgear` riêng Miu là variant giải quyết lớp tai/mũ của model đó, không mặc định áp cùng bitmap hoặc vị trí phụ kiện cho mọi bạn. Đồ tủ đồ cần kiểm fit theo model và góc xoay trước khi mở nhân vật.

## Review

Kiểm đủ 8 asset/14 named frames mỗi bạn, file/alpha/frame bounds, không cắt tai/mũ/cánh/đuôi, hướng trái/phải của turn, nhận diện và tỉ lệ giữa pose. Founder duyệt art và Canvas thực tế theo quyền browser hiện hành; chưa kiểm không ghi approved/accepted. Khi sửa catalog hoặc action, kiểm profile validation, loader/offline, mọi consumer chosenAvatarId, closet fit và gallery invalidation theo [shared workflow](../shared-asset-screen-workflow.md).
