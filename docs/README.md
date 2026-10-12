# Tài liệu dự án — đọc theo công việc

Lâu Đài: [plan/gameplay](phases/phase-03-grade1-expansion/time-castle-founder-review-2026-10-11.md), [contract map/chinh phục](phases/phase-03-grade1-expansion/time-castle-map-contract.md), rồi [nghiệm thu sáu đảo3.F](phases/phase-03-grade1-expansion/verification-and-release.md). [Plan nối Núi → Lâu Đài → 3.F](phases/phase-03-grade1-expansion/phase3-after-mountain-review-2026-10-11.md) giữ checklist tuyến client. Trạng thái/evidence chỉ ở nhật ký; không đồng nhất publish game với release đảo.


Núi DL03–DL15: [contract phần còn lại](phases/phase-03-grade1-expansion/measurement-mountain-remaining-contract.md) chốt các mẫu mới, state/geometry/replay, production art, bộ bản nháp Admin và boss pool; tiến độ chỉ ở nhật ký Núi.

Bắt đầu bằng [AGENTS](../AGENTS.md) và [router](../router/AGENTS.md). [Documentation policy](documentation-policy.md) sở hữu quy trình đọc/ghi/gộp/xóa. Mỗi nội dung có owner bên dưới; tiến độ/evidence/approval/pending chỉ ghi tại [CHANGELOG](CHANGELOG.md).

Bộ model/action 12 bạn Chibi: [owner family nhân vật](phases/phase-01-mvp-client/character-asset-family.md), registry shared và prompt từng asset.

## Tìm nhanh

Plan review 4 lỗi lượt chơi/bấm trạm/nghe lại/kéo thả: [bản Founder 05/10/2026](phases/phase-03-grade1-expansion/four-gameplay-bugs-founder-review-2026-10-05.md). Phạm vi Rừng/Làng và các runtime dùng chung; trạng thái duyệt/kiểm chứng ở nhật ký task được liên kết trong plan.

```sh
pnpm docs:log -- --feature documentation
pnpm docs:log -- --feature subtraction_river --limit 3
pnpm docs:log -- --id sr_001 --metadata
pnpm docs:log -- --feature gallery --since 2026-10-01
pnpm docs:log -- --feature performance --history
pnpm check:docs
```

Helper chỉ xuất mục khớp; open task/active decision có thể vượt limit/ngày. Legacy dates/status chưa xác minh: đối chiếu owner. Excerpt bị cắt phải đọc tiếp đúng range khi cần evidence. Index metadata tự sinh, kiểm hash; không đọc toàn JSON/CHANGELOG mặc định. Log cũ không liên quan hoặc superseded không nằm tuyến đọc thường.

Số trạm trong plan/log chỉ là snapshot hoặc mục tiêu thiết kế; cần catalog hiện tại thì kiểm nguồn Admin/database theo [quy trình](documentation-policy.md#dữ-liệu-admin-động-và-số-trạm). Founder giao bằng lời bình thường; xem [ví dụ tiếp Phase 3 có sơ đồ](documentation-policy.md#ví-dụ-lệnh-kiểm-tra-và-làm-tiếp-phase-3).

Feature có mẫu đã hoàn thành: theo [quy trình đối chiếu và kiểm hồi quy](phases/shared-asset-screen-workflow.md#quy-trinh-doi-chieu-feature-da-co) trước khi sửa source; giữ style/component chung, kiểm hành vi biên và phân biệt source PASS với Founder QA.

Dựng hoặc sửa UX/UI: đọc [workflow quyết định UX và review toàn luồng](phases/shared-asset-screen-workflow.md#ux-ui-review-before-and-after-change) trước khi chọn bố cục; áp dụng cho cả feature mới và sửa nhỏ trong Admin/game. Phân biệt hướng dẫn UX với hướng dẫn component, kiểm layout suy ra từ dữ liệu và báo rõ phần UX chưa được kiểm thực tế.

## Owner theo nội dung

| Công việc | Owner chính | Đọc bổ sung khi bị tác động |
|---|---|---|
| Scope/kiến trúc | [MASTER_PLAN](MASTER_PLAN.md), đúng heading | [Phase router](phases/README.md), owner domain |
| Screen/flow | [FULL_SCREEN_FLOW](FULL_SCREEN_FLOW.md), đúng ID | screen-inventory/package phase |
| Art và version | [Shared workflow](phases/shared-asset-screen-workflow.md), [art bible](art-bible.md) | canonical registry/manifest và prompt đúng asset |
| Admin/game/revision/OCR/cache | [Admin integration](phases/phase-03-grade1-expansion/content-admin-integration.md) | [mechanic contracts](phases/phase-03-grade1-expansion/mechanic-contracts.md), Phase2 package |
| Gallery | [Gallery contract](phases/phase-03-grade1-expansion/admin-game-gallery.md) | preview/client shared runtime và storage evidence |
| Chinh phục đảo | [Celebration](phases/phase-03-grade1-expansion/island-clear-celebration.md) | [cast](phases/phase-03-grade1-expansion/npc-island-cast.md), plan đảo |
| Replay | [Practice engine](architecture/universal-practice-engine.md) | mechanic/validator, immutable history |
| Làng Cộng | [Gameplay plan](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md) | Admin actual placement/revision, không dùng snapshot 12/19 |
| Sông Trừ | [Plan 15 trạm](phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md) | [delivery](phases/phase-03-grade1-expansion/subtraction-river-delivery.md), [art/audio](phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md) |
| Thành Phố Hình Khối | [Plan Founder review](phases/phase-03-grade1-expansion/shape-city-founder-review-2026-10-07.md) | mechanic/Admin/shared workflow; tiến độ và quyết định tại CHANGELOG feature `shape_city` |
| Đỉnh Núi Đo Lường | [Plan Founder review](phases/phase-03-grade1-expansion/measurement-mountain-founder-review-2026-10-09.md) | Đề xuất từng trạm, bốn game mới MN01–MN04, art riêng, audit I1–I3 và Admin/map/boss; tiến độ và quyết định tại CHANGELOG feature `measurement_mountain` |
| Lâu Đài Thời Gian | [Plan Founder review đảo cuối](phases/phase-03-grade1-expansion/time-castle-founder-review-2026-10-11.md) | TG01–TG13 đề xuất, hai họ trò mới TC-N1/TC-N2, cast/art/map/Admin/client, đối chiếu18ýtưởng và gate3.F; tiến độ/duyệt tại CHANGELOG feature `time_castle` |
| Bản đồ Núi — G1 | [Concept và storyboard](phases/phase-03-grade1-expansion/measurement-mountain-map-contract.md) | Review phong cảnh/ground band trước art runtime; geometry và pipeline dùng chung Sông/City |
| Núi — DL01 | [Ván nào dài hơn?](phases/phase-03-grade1-expansion/measurement-mountain-dl01-contract.md) | Plan chi tiết hai ván không số, storyboard nhận đồ, asset/context, Admin/replay; trạng thái tại nhật ký Núi |
| Núi — DL02 | [Cột cờ nào cao hơn?](phases/phase-03-grade1-expansion/measurement-mountain-dl02-contract.md) | Hai cột chung mặt sàn, cờ sau đáp án, family sân/cột/cờ và input/replay/Admin; trạng thái tại nhật ký Núi |
| Hiệu năng/mobile | [Client performance](architecture/client-performance.md) | [fullscreen review](phases/mobile-fullscreen-review-2026-10-04.md), JSON evidence và log |
| Auth/config/deploy | [SETUP](../SETUP_AND_DEPLOYMENT.md), đúng phần | FULL_SCREEN_FLOW auth/profile, code/API và log auth |
| Skill/version/license | [skills-lock](skills-lock.md) | provenance JSON và skill đúng task |

## Tài liệu phase và phần chưa làm

[Phase index](phases/README.md) → README phase đích → package đúng gate. Future ideas/level mapping/prompt chưa triển khai vẫn giữ, đọc khi thực hiện đúng màn; không xóa chỉ vì chưa import code. Phase3 [implementation-plan](phases/phase-03-grade1-expansion/implementation-plan.md) định tuyến scope hiện hành; plan mở rộng/catalog audit giữ ideas/mechanic và nguồn.

## Nguồn đã gộp và bằng chứng kiểm kê

[Migration map](documentation-migration-map.json) ánh xạ từng nguồn/heading cũ sang owner hoặc log, hash và bản backup ngoài tuyến đọc. [Inventory baseline](documentation-reorganization-inventory-2026-10-05.csv) và [plan đã duyệt](documentation-reorganization-founder-review-2026-10-05.md) chỉ đọc khi audit docs. Các đường dẫn nguồn lịch sử trong log là provenance, không yêu cầu file cũ vẫn tồn tại. Không đọc toàn bản lịch sử để làm feature mới.
