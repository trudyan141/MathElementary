# Quy tắc tài liệu và nhật ký dự án

## Nguồn đọc trước task

Đọc/tìm mục liên quan trong [CHANGELOG.md](CHANGELOG.md), rồi đọc đặc tả owner qua [phase router](phases/README.md). Nhật ký là lịch sử: đối chiếu mục mới nhất và source hiện hành; không lấy trạng thái pending hoặc quyền duyệt cũ làm trạng thái hiện tại.

## Một nơi ghi log

Chỉ `docs/CHANGELOG.md` ghi tiến độ theo lượt, thay đổi đã thực hiện, kết quả kiểm tra, evidence HTTP/DB/Canvas, bàn giao, quyết định duyệt và việc còn pending. Mỗi task có một mục; cập nhật/gộp mục khi đang làm, tìm trùng trước khi thêm. Không sao chép cùng log sang README, SETUP, phase README, plan, package, skill hoặc report riêng. Các đường dẫn report cũ có thể giữ một liên kết chuyển tới mục log để không làm gãy bookmark.

README mô tả sản phẩm/kiến trúc/lệnh hiện hành và dẫn tới nhật ký. SETUP chỉ hướng dẫn cài đặt, cấu hình, triển khai và xử lý lỗi. Phase README định tuyến package; plan/contract giữ đầy đủ luật chơi, bảng màn, schema, flow, acceptance và lựa chọn đã duyệt. Cập nhật trực tiếp đặc tả khi hành vi thay đổi, đồng thời ghi sự kiện một lần ở nhật ký. Không thay tài liệu kỹ thuật bằng changelog.

## Phân biệt log với dữ liệu kỹ thuật

Không gom mù theo ngày hoặc từ “PASS”. Ngày hiệu lực của rule, ngày/phiên bản tài liệu thiết kế, fixture, script QA, bảng inventory, schema, exact prompt, hash/provenance/consumer/status của asset và checklist nghiệm thu thuộc tài liệu owner. Một bài điều tra chứa đề xuất/chưa thực thi cũng cần giữ phần thiết kế; chỉ sự kiện kiểm chứng/triển khai vào nhật ký. Không xóa bảng hoặc quyết định được duyệt khi dọn log.

## ENV template

`.env.example` chỉ chứa biến mẫu và note trực tiếp của biến: vai trò, required/optional, placeholder an toàn, cách lấy key và nơi gán local/Vercel. Chỉ đổi khi biến/note cấu hình thực sự đổi. Không có ENV delta thì không chạm file, không append “no new ENV”, ngày task, revision, checks hoặc QA. Template có thể kiểm có mục tiêu; không đọc ENV thật/secret và không in giá trị nhạy cảm. Không tự sửa/xóa biến vì đang dọn comment tiến độ.

## Ghi và kiểm trùng

Một mục log ghi ngày + phạm vi, thay đổi, file/ID/revision liên quan, checks/evidence thực tế, giới hạn và bước kế tiếp. Giữ ID/anchor để link ổn định. Gộp bản trùng nội dung và giữ nguồn; không gộp hai lần QA, hai revision hoặc hai phạm vi khác nhau chỉ vì giống câu chữ. Không biến test mock thành evidence production. Chạy `pnpm check:docs-log-policy` khi sửa rules/docs hoặc di chuyển log; kiểm đường dẫn và anchor bị ảnh hưởng. Không tự browser, đọc ENV thật, commit/push/deploy vì dọn docs.

## Đọc log nhanh khi nhật ký lớn

Nhật ký dài được giữ trên ổ đĩa để tra cứu; AI không đọc toàn CHANGELOG theo mặc định. Xác định feature/screen/level/assetId, tìm bằng `rg -n` và đọc đúng heading/đoạn mới liên quan, sau đó đối chiếu owner hiện hành. Ưu tiên 1–3 mục khớp làm điểm bắt đầu; đây không phải trần khiến bỏ dữ kiện. Log nhập từ nhiều nguồn không có thứ tự thời gian đáng tin chỉ từ vị trí dòng: đối chiếu ngày sự kiện/cập nhật và trạng thái duyệt.

Bỏ đọc mặc định task đã đóng không liên quan, draft bị bỏ và nội dung superseded. Bug/blocker/manual QA còn mở, decision còn hiệu lực hoặc revision liên quan vẫn phải được xét dù cũ; task closed không đồng nghĩa decision hết hiệu lực. Mốc 30 ngày có thể là bộ lọc tìm khởi đầu cho task rộng, không là hạn dùng của rules/approval/pending. Chỉ mở lịch sử sâu khi regression, mâu thuẫn, thiếu căn cứ trong owner, provenance/quyền duyệt hoặc Founder yêu cầu; không xóa log cũ theo tuổi.

Index/helper nếu được triển khai chỉ giữ metadata tự sinh (ID/tags/ngày/status/anchor/vị trí/hash nguồn), truy vấn rồi trả kết quả khớp, không thành log/spec thứ hai. Kiểm source hash; index thiếu/lỗi thời phải rebuild hoặc tìm trực tiếp, không kết luận không có log từ cache cũ. Kết quả có limit nhưng không được bỏ pending/decision liên quan; mục dài trả heading trước rồi đọc đoạn cần. Dùng `pnpm docs:log -- --feature <feature>` hoặc `--id <ID>`, `--metadata` xem vị trí, `--history` khi cần lịch sử. Index `docs/changelog-index.json` là cache tự sinh, được ignore và không version-control. `pnpm docs:log -- --feature <feature>` (hoặc `--id <ID>`) và `pnpm check:docs` tự rebuild khi cache thiếu/lỗi thời/hỏng, kể cả clean checkout CI hoặc chuyển nhánh; check:docs sau đó kiểm nghiêm index đã sinh và references. `pnpm docs:log -- --check` vẫn là kiểm nghiêm không rebuild; `--build` chỉ cần khi muốn chủ động sinh lại. Khi merge, giữ/gộp nội dung CHANGELOG rồi chạy check:docs; không merge index hoặc dùng union. Mỗi worktree có cache riêng; dùng chung checkout thì hash nguồn phát hiện cache của nhánh trước. Invalid metadata/anchor trong nguồn vẫn làm kiểm thất bại, không tự sửa hoặc bỏ log. Khi chưa có metadata cho log nhập cũ, helper báo legacy unknown, không suy pending cũ thành trạng thái hiện tại.

## Metadata và owner khi ghi task

Mỗi task mới có HTML anchor ổn định và một dòng `<!-- log-meta: {...} -->` ngay sau anchor. JSON cần `taskId` trùng anchor, `features`/`ids` là mảng, `eventDate`/`updatedAt` ISO, `status` một trong `open/in_progress/closed/historical`, `decisionStatus` là `active/superseded/unknown`, `owner` là đường dẫn hiện hành. Chỉ gán active/open khi có căn cứ; không tự suy từ chữ “pending” trong snapshot cũ. Task closed vẫn có thể có decision active. Metadata không chứa secret hoặc payload full.

Feature/bug/update: sửa owner hiện có và log cùng task; không tạo report/handoff/version-doc mới chỉ để ghi tiến độ. Tài liệu mới phải có owner, consumer và tuyến đọc ở docs index. Trước gộp/xóa lập coverage từng heading/body/ID, sửa links, giữ provenance/backup; kiểm bằng `pnpm check:docs`. Tìm [migration map](documentation-migration-map.json) khi đường dẫn cũ đã bỏ. Founder chốt asset replacement theo workflow version; audit cleanup kho cũ vẫn trình danh sách cụ thể. Không thêm cùng rule vào router/skill/README; chúng chỉ định tuyến tới AGENTS/owner.


## Dữ liệu Admin động và số trạm

Quy tắc bắt buộc tại [AGENTS §26](../AGENTS.md#26-số-trạm-đảo-là-dữ-liệu-admin-động--founder-05102026). Plan mô tả phương án đã duyệt; log mô tả việc xảy ra và lần kiểm chứng trước. Cả hai không thay database hiện hành. Làng từng có phương án 19, rút xuống 12, rồi Founder xác nhận 15 sau thêm/bỏ game; sau đó Admin vẫn có thể thay đổi số trạm. Sông 15 là quy mô thiết kế đã duyệt, không chứng minh database đã có 15 placement xuất bản.

Khi công việc cần catalog hiện tại:

1. Chọn đúng lớp, đảo và mục đích đếm: tuyến bé chơi hay nội dung biên tập Admin. Trạm là placement; một blueprint có thể được dùng ở nhiều placement. Boss gồm nhiều câu vẫn tính một trạm. Không đếm số file, mẫu mini game hoặc hậu tố ID.
2. Đọc database bằng kênh read-only sẵn có, hoặc Admin/API lấy trực tiếp dữ liệu database, có kiểm trạng thái/revision hiện hành. Khi câu hỏi liên quan dữ liệu lưu nhưng chưa publish, cần truy vấn Admin/database phù hợp; API client chỉ đủ chứng minh tuyến đã publish. Không coi snapshot localStorage, log hay seed source là live.
3. Đối chiếu ID, thứ tự, published revision, hidden/deleted và metadata boss; ghi thời điểm, lớp/vùng, bộ lọc, nguồn và kết quả một lần trong log task. Nếu cần cả hai số, báo riêng “tuyến publish” và “tổng nội dung Admin”, không nhập chung.
4. Chênh lệch với plan/log là tín hiệu cần đối chiếu, không mặc nhiên là lỗi. Giữ thay đổi Admin, tìm quyết định/ID tương ứng; chỉ trình Founder khi có mâu thuẫn cần chọn cách xử lý. Không tự khôi phục game đã xóa/ẩn hoặc giảm số trạm về plan cũ.
5. Không có kênh live: ghi “chưa xác minh”, tiếp tục phần độc lập; nếu dữ liệu đó chặn công việc thì yêu cầu kết quả/export Admin đã bỏ thông tin nhạy cảm hoặc quyền truy cập phù hợp. Không yêu cầu Founder gửi secret trong chat, không đọc ENV thật. Task docs không cần live count thì chỉ ghi số như snapshot/plan có nguồn, không truy vấn database chỉ để cập nhật một con số trong mọi tài liệu.

## Ví dụ lệnh “kiểm tra và làm tiếp Phase 3”

Founder có thể giao bằng ngôn ngữ bình thường, không phải nhớ tên file, helper hoặc checklist. AI tự suy feature/phase từ prompt rồi áp dụng router. “Kiểm tra Phase 3” chỉ cho phép kiểm tra/báo cáo; “kiểm tra và làm tiếp Phase 3” cho phép tiếp tục công việc đã duyệt, đồng thời thu hồi yêu cầu tạm dừng Phase 3 trước đó trong phạm vi được giao. Chỉ câu ví dụ trong tài liệu hoặc câu hỏi về quy trình không phải lệnh resume.

```mermaid
flowchart TD
    A[Founder: kiểm tra và làm tiếp Phase 3] --> B[Đọc rules và router; xác định phạm vi được giao]
    B --> C[Tìm log liên quan bằng helper; đọc owner và gate Phase 3]
    C --> D[Đối chiếu source; kiểm Admin/API/database nếu cần catalog hiện tại]
    D --> E{Có mâu thuẫn cần quyết định hoặc thiếu dữ liệu bắt buộc?}
    E -- Có --> F[Trình bằng chứng và câu hỏi cụ thể; tiếp tục phần độc lập]
    F --> G[Nhận dữ liệu hoặc quyết định]
    G --> D
    E -- Không --> H[Chọn việc kế tiếp đã duyệt và chưa hoàn thành]
    H --> I[Đọc package và skill đúng việc; kiểm asset canonical]
    I --> J[Làm từng màn: Admin blueprint và runtime chung; art thiếu theo gate]
    J --> K[Chạy checks phù hợp; chuẩn bị màn cho Founder manual QA]
    K --> L{Màn đạt gate nghiệm thu?}
    L -- Chưa --> M[Sửa lỗi hoặc chờ phần Founder cần duyệt; không vượt gate]
    M --> K
    L -- Đạt --> N[Cập nhật spec owner và một mục log; chọn màn kế tiếp trong phạm vi]
    N --> H
```

Ví dụ áp dụng cho Sông Phép Trừ, phải kiểm lại trạng thái khi nhận lệnh thật:

| Bước | AI thực hiện | Founder nhận được gì |
|---|---|---|
| 1. Xác định phạm vi | Đọc index Phase 3 và lộ trình; dùng `pnpm docs:log -- --feature subtraction_river`, đọc thêm Làng/feature khác chỉ khi dependency bị tác động | Update ngắn về phần đang tiếp tục; không yêu cầu duyệt lại mọi quyết định đã chốt |
| 2. Kiểm trạng thái | Đối chiếu handoff với source; kiểm catalog/map revision Admin khi cần, đếm placement publish đúng lớp/vùng; tách phần plan và phần đã có thật | Số trạm có thời điểm/nguồn, trạng thái art/code/publish/QA; không lặp số 15 như dữ liệu live chưa kiểm |
| 3. Chọn việc kế tiếp | Nếu nền đã duyệt, các prerequisite đã đạt và trạm 1 chưa làm thì chọn trạm 1; nếu source/Admin đã làm rồi thì tìm gate còn thiếu, không tạo lại | Việc cụ thể và căn cứ chọn; không tự dựng lại hình đã chốt |
| 4. Thực hiện | Với trạm 1, đọc đúng mục plan, mechanic/Admin contract; kiểm asset reuse; tạo instance Admin trước tuyến client, triển khai preview-client cùng runtime và tuân thủ art gate. Chỉ publish trong phạm vi Founder cho phép | Một màn review được trong Admin và client, ID/revision/evidence thực tế; trường hợp không thể truy cập Admin được báo rõ |
| 5. Kiểm và bàn giao | Chạy domain checks/typecheck/gallery nếu bị tác động; chuẩn bị server/màn để Founder manual QA. Không tự browser test, đọc ENV hoặc commit/push | Kết quả checks, manual QA còn thiếu, link màn/file và việc kế tiếp; chỉ chuyển màn sau khi gate đạt |
| 6. Ghi tài liệu | Sửa spec tại owner nếu hành vi đổi; cập nhật cùng task log, rebuild index; không tạo report mới chỉ để ghi tiến độ | AI lượt sau tìm được trạng thái mới bằng helper mà không đọc toàn docs |

Nếu chỉ giao “sửa bug trạm X”, AI đi thẳng owner/log/blueprint trạm X và regression bị tác động; không chạy lại toàn Phase 3. Nếu giao tính năng mới chưa có thiết kế, AI xác định phần chưa được duyệt, chuẩn bị plan Founder review đúng luật rồi mới thực hiện phần phụ thuộc.
