# Phase 3 — Lộ trình và nguồn chuẩn hiện hành

## Phạm vi và trình tự

Game bổ trợ Toán lớp 1 trên sáu đảo, không yêu cầu phủ toàn bộ SGK. Giữ identity, save/reward/attempt và nội dung Admin đã duyệt. Boss là một placement gồm 10 câu, không cộng 10 vào số node. Phân bổ 64/110/111 và các bảng 12/19 cũ là lịch sử; không dùng làm catalog hiện hành hoặc tự tính lại tổng sáu đảo từ các proposal.

| Vùng/phần | Owner và căn cứ |
|---|---|
| Rừng | Phase1 README và placement Admin/API khi task tác động; baseline 10 seed là lịch sử, không giới hạn số trạm |
| Làng Cộng | [Plan gameplay](addition-village-gameplay-review-2026-10-04.md); 15 là snapshot Founder từng xác nhận; 12/19 là phương án lịch sử. Số hiện tại phải kiểm Admin/database |
| Sông Trừ | [Plan đã chốt 15 trạm](subtraction-river-founder-review-2026-10-05.md), [delivery/API](subtraction-river-delivery.md), [art/audio](subtraction-river-art-and-audio.md) |
| Thành Phố Hình Khối | [Plan thiết kế](shape-city-founder-review-2026-10-07.md) giữ đầy đủ HK01–HK19/SC01–SC05 để truy vết; tuyến chơi dùng placements/revisions Admin hiện hành, không lấy bộ đề xuất làm catalog. [Contract game](shape-city-games-contract.md) và [map](shape-city-map-contract.md) tách publication game khỏi release đảo; xác nhận Founder, catalog kiểm gần nhất và gate kế tiếp chỉ ở [nhật ký](../../CHANGELOG.md#shape-city-plan-2026-10-07) |
| Các đảo chưa làm | Giữ ý tưởng/bảng review tại [plan mở rộng](founder-review-plan-2026-10-03.md); chốt từng đảo trước thực hiện |
| Catalog/mechanic | [Audit baseline](catalog-source-audit-2026-10-04.md), [contract mechanic](mechanic-contracts.md), [Admin integration](content-admin-integration.md) |

Số trạm thiết kế không giới hạn catalog Admin động. Khi cần số/thứ tự hiện tại, dùng [quy trình kiểm dữ liệu live](../../documentation-policy.md#dữ-liệu-admin-động-và-số-trạm); xem [ví dụ tiếp Phase 3](../../documentation-policy.md#ví-dụ-lệnh-kiểm-tra-và-làm-tiếp-phase-3).

## Gates

Tìm log theo feature/ID → owner/gate → thiết kế màn và flow → inventory canonical asset → tạo phần thiếu/review → code cùng runtime preview-client → Founder manual QA → trạm tiếp theo. Game/map phải tạo, preview và publish qua Admin; client snapshot chỉ có provenance từ Admin. Không tạo catalog source độc lập hoặc dùng fallback cũ làm sống lại nội dung hidden/deleted.

Thay mini game/UI/art/default phải kiểm Admin form/OCR/preview/compiler/revision/placement và [gallery](admin-game-gallery.md); replay/validator giữ lịch sử. Mở đảo theo [flow Sông](subtraction-river-founder-review-2026-10-05.md#3-flow-mở-sông-sau-làng-cộng), bao gồm quyền cha mẹ Google đúng chủ; không publish/release đảo chưa đủ điều kiện.

## Cách đọc và lịch sử

`pnpm docs:log -- --feature subtraction_river` để tìm task Sông; `--feature documentation` để tìm công việc docs. Tài liệu owner mô tả hành vi, CHANGELOG giữ tiến độ và next action. Các bản kế hoạch 02/10 và nguồn Antigravity đã hợp nhất lịch sử; tra [mapping di chuyển](../../documentation-migration-map.json), không nạp bản cũ khi làm task thường.
