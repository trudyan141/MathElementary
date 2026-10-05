## Sông tile v5: nối mép theo Founder cho phép —05/10/2026

Không ENV/key/service/schema/migration mới; không cần lấy/gán key local/Vercel. Script offline `scripts/repair-river-tile-seam.py` dùng bundled Python/Pillow/numpy được tìm qua load_workspace_dependencies, không cài dependency production hoặc gọi API. Script source-scoped runtime v4 →v5, giữ source, không mockup pixel. `pnpm check:region-map-art` mặc định kiểm v5 canonical đề nghị; candidate cũ kiểm qua file argument và vẫn fail.

Reload Web/Game cùng source hiện có → Admin `/curriculum/maps/subtraction_river` → Tile v5 — mép khớp → Lặp nguyên tile/Tới mép nối. Default form mới chọn v5; draft đã lưu chỉ đổi khi Admin chọn và lưu revision chủ động. Pixel gate PASS, Founder Canvas/mobile/gallery còn pending. Runtime island capability vẫn false nên không publish map/content hoặc mở Sông tự động. Không authenticated DB POST/git/deploy trong lượt này. Khi Founder chỉ đạo deploy, Web/Game cần cùng source; reuse ENV đang có, không thêm key.

## Preview map Sông: kiểm tiến độ và mép nối —05/10/2026

Web/Game reload cùng source; mở Admin `/curriculum/maps/subtraction_river`, chọn candidate tile, tiến độ mô phỏng và tỉ lệ khung. Nút Tới mép nối căn biên tile để Founder kiểm cảnh; Canvas chỉ dùng placements thật, không child/reward writes. Khung preview FIT không chứng minh mobile QA đạt. Candidate v4 cũng native seam failed, publish vẫn disabled; hỏi Founder script nối mép riêng runtime AI, chưa thực hiện pixel processing khi chưa được cho phép.

Không ENV/key/service/schema/migration mới, không cần lấy/gán key mới local/Vercel. Khi Founder chỉ đạo deploy, Web/Game cùng source, giữ cấu hình hiện có. Source typecheck/authoring/publication/gallery checks và Game build kiểm như pipeline hiện có; actual Canvas/mobile/gallery pending, không browser/POST authenticated/deploy tự động.

## Xuất bản map Sông —05/10/2026

Không ENV/key/service/migration mới ở gói publish; dùng cấu hình Google/Better Auth/Neon/Game origin hiện có. Không cần lấy hoặc gán key mới cho local hay Vercel. Reload Web và Game cùng source; Admin mở `/curriculum/maps/subtraction_river`. Save draft giữ revision bất biến; publish endpoint thêm `/publish`, chỉ Admin có quyền publish. Preview ba tile candidate, danh sách điều kiện còn thiếu và xác nhận manual QA hiển thị ngay trên editor. Hiện gate runtime/native seam còn fail nên chưa thể publish; không bypass bằng mirror hoặc mở vùng tự động.

`pnpm check:region-map-publication` dùng mocked DB kiểm SERIALIZABLE/map pointer only/CAS/rollback, không ghi DB thật. Typecheck Game/Web và authoring/snapshot/gallery checks PASS; `pnpm check:region-map-art` còn FAIL. Không POST authenticated/production deploy trong lượt này. Khi triển khai/deploy được Founder chỉ đạo, Web và Game cần cùng source và entry map-preview hiện có; giữ ENV đang dùng. Không15game/client rollout, Canvas/mobile/gallery và DB publish thật còn pending. Các gói phía dưới là lịch sử.

## Region map snapshot API —05/10/2026

Không biến ENV/key/schema/migration mới; dùng auth/database/Game origin hiện có, không cần lấy/gán key mới tại local hoặc Vercel. Deploy Web/Game cùng source khi Founder triển khai; không tự deploy. GET `/api/learning/region-map?regionId=subtraction_river` chỉ đọc published Admin map và placements nhất quán, không chạy seed/DDL/activate. Khi capability/asset chưa đạt hoặc chưa published, trả `released:false,map:null,levels:[]` có fingerprint; DB unavailable trả503, vùng sai400/không có404. Không dùng empty success để che lỗi DB.

Client service đã có source nhưng chưa nối WorldMapScene; chỉ snapshot Admin valid30s, request dedupe và timeout8s, fresh empty/closed thay dữ liệu cũ. `pnpm check:region-map-snapshot` test mock DB/network và deadline8s thật; Game/Web typecheck, gallery contract theo pipeline hiện hành. Sông vẫn đóng, không đổi15trạm Cộng; native seam/Founder Canvas QA/publish/client rollout và15 game còn gate tiếp theo. Actual gallery capture/batch do flow backend hiện có, manual QA pending. Không yêu cầu nhập/đọc ENV ở lượt này.

## Admin preview cầu Sông —05/10/2026

Không biến môi trường/key/service mới; dùng Google/Better Auth/Neon và Game origin đang cấu hình. Không cần lấy/gán key mới ở local/Vercel. Không đổi các giá trị ENV hiện hành. Web và Game cần chạy/deploy cùng source để Admin iframe dùng `/map-preview.html`; Vite build đã thêm entry này. Local Web3000,Game5174: đăng nhập Admin → Chương trình & kỹ năng → Sông → Biên soạn bản đồ → Canvas preview. Chọn nhân vật mẫu, kéo ngang và so sánh lặp nguyên/phản chiếu. Placements trống giữ nền rỗng, không nạp game đảo khác. Preview không ghi thưởng hoặc tự mở Sông.

`pnpm check:region-map-art` chỉ decode hai PNG candidate, không chỉnh ảnh/ENV/DB; hiện báo native seam chưa đạt, **không publish map** cho đến repair/asset/Canvas gate. `pnpm check:region-map-authoring`,Game/Web typecheck,`pnpm check:template-gallery`,`pnpm check:addition-village` kiểm regression source; gallery thật/mobile/Canvas Founder manual. Không migration mới ở lượt preview, không POST authoring live, không deploy tự động. Bản nháp đã lưu trước giữ nguyên; chỉnh geometry chỉ khi Admin chủ động lưu revision mới. Frame asset và node reuse; snapshot/public map API/client island rollout vẫn chưa triển khai.

## Gói Admin map Sông Phép Trừ —05/10/2026

Gói đầu bổ sung draft editor `/curriculum/maps/subtraction_river` và Admin-authenticated GET/POST `/api/admin/region-maps/subtraction_river`; chưa có publish/Canvas preview hoặc mở Sông cho bé. Shared validator chặn layout/range/region sai; save immutable draft + optimistic revision conflict, không sửa blueprint/placement đã publish.

**Local:** dùng Web dev script hiện có; reload Admin đang chạy, đăng nhập tài khoản có quyền author, vào Chương trình & kỹ năng → Sông → Biên soạn bản đồ Sông. Lưu bản nháp mới tạo hai bảng riêng qua transaction nếu chưa có; GET không chạy DDL. Có thể dùng migration hiện có khi Founder chủ động bảo trì DB: schema.sql đã thêm `game_region_map_versions` và `game_region_map_heads`. Không seed lại Cộng/Sông, không cấp published pointer;15 game Cộng/revision/history giữ nguyên. Nếu chưa có session API trả401, nếu phiên khác sửa map save trả409 và giữ form cho reload chủ động. Chưa chạy migration/save DB thật trong lượt triển khai source này.

**Vercel:** build/deploy Web từ source mới bằng quy trình hiện hành; Game chưa consume map draft nên không coi deploy Web là mở đảo. DB role hiện hành cần CREATE TABLE cho provisioning đầu, hoặc Founder chạy migration trong quy trình DB có sẵn trước khi lưu. Không thêm ENV/API key/provider/service: giữ Better Auth/Google/Neon/R2/Game Origin hiện có, **không cần lấy key hoặc gán biến mới** ở local/Vercel. Không in/đọc ENV để debug; lỗi storage/DB/auth hiển thị đúng cấp.

**Kiểm:** `pnpm check:region-map-authoring` (mock DB, immutable drafts/layout/concurrency), Web typecheck, `pnpm check:template-gallery`. Canvas/default thumbnails/DB save thật và Founder QA pending; không gọi mocked checks là production evidence. Mockup path v1 đang chờ Founder review, không runtime texture và không gallery image.

## Tối ưu client mobile — Founder duyệt, 05/10/2026

Runtime hiện hành **`phase3-v24-client-performance`**, giữ gameplay đã nghiệm thu. Màn thưởng pool sồi/tia sáng, counter tại chỗ, sửa scale24–36px, resize chốt tổng thay vì replay, watchdog active-time6giây; handoff phục hồi input40giây. Budget96MiB xử lý cả image Phase3/shared không còn consumer, pin preload cache-hit/live/paused/loading/global animation. Không hạ backing render hoặc đổi art trước số đo. [Báo cáo triển khai](docs/reports/client-performance-implementation-2026-10-05.md).

Script mới `pnpm check:client-performance`; Game/Web typecheck, performance, addition, sorting, celebration/gallery đã kiểm. iPhone12 Canvas/FPS và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng tại API hiện hành, không đổi payload/revision/placement;12trạm là baseline đã bàn giao. Không ENV/key/service/dependency/migration mới; không cần lấy hoặc gán key mới ở local/Vercel. Local reload Web/Game/preview; Vercel Founder phát hành đồng bộ hai project cùng source theo quy trình hiện có. Chưa commit/push/deploy hay browser tự test.

## 03D — ăn mừng và dãy liên tiếp, Founder 05/10/2026

Mỗi lượt xếp hết trứng: đúng avatar `chosenAvatarId` đổi sang pose celebrate, Nene sang wave; cả hai nhảy hai nhịp trước khi gate cho chuyển lượt/kết quả hoặc hoàn thành preview. Animation được quản lý bởi `FeedbackSequence`; resize không hủy gate, reduced motion giữ pose vui và không nhảy, đổi reduced motion giữa feedback không treo completion. Reuse canonical actor assets hiện có.

Admin Tạo/Sửa/OCR dùng số nhỏ nhất (0–99), số lượng2–6 và hướng tăng/giảm; dãy tự sinh liên tiếp từng đơn vị. Ví dụ số nhỏ nhất2,5trứng: `2,3,4,5,6` hoặc `6,5,4,3,2`. Server compiler cũng chặn gap/trùng/sai miền; chỉnh metadata không lách validator. Dãy cũ bị nhảy số phải sửa số nhỏ nhất/số lượng rồi lưu, form báo rõ. Lượt chơi mới v2 chọn ngẫu nhiên điểm bắt đầu trong miền bài, giữ số lượng/hướng và tạo dãy liên tiếp; descriptor v1 lịch sử không đổi generator. Không sửa bài đã lưu/DB tự động.

Runtime `phase3-v23-consecutive-sorting` kế thừa sửa multi-stone v22. Local: Web/Game cùng source, reload Admin và mở lại preview; Vercel: Founder phát hành đồng bộ hai project theo quy trình có sẵn. Không ENV/key/service/dependency/migration mới, không cần lấy hoặc gán thêm key; giữ cấu hình local/Vercel. Đã cập nhật `.env.example` bằng comment, không đọc ENV. Kiểm `node scripts/check-sorting.cjs` bao phủ9.216 replay, validator/server boundary, actual Admin range controls, ba avatar, Nene, gate/resize/reduced motion; Game/Web typecheck và `pnpm check:template-gallery`. Canvas/audio/touch và WebP thực tế pending Founder QA; chưa browser, commit/push/deploy.

Ảnh `sorting` cần tạo lại sau đổi visual/runtime; fingerprint toàn Game invalidate gallery revision chung. Giữ batch/resume/repair/retention hiện hành. Founder dùng Thử lại ảnh cho mẫu này hoặc Tạo lại toàn bộ ảnh; chưa capture/upload ảnh mới do chưa có quyền browser, không claim đã duyệt ảnh/R2.

## Sửa game Sắp xếp số — 05/10/2026

03D lấy `levelId` từ blueprint đã resolve (bao gồm Admin preview), gửi đủ `sequence:<index>` theo đúng ID của game; bỏ bản ghi hoàn thành giả cho ô đầu và chặn đặt lại tổ đã đầy. Lỗi `Incomplete or invalid response` trước đây do preview không truyền levelId, model giữ `nf_008` và gửi ID sai. Giữ đáp án lần đầu khi chấm; xếp sai rồi sửa vẫn được hoàn thành tương tác và được đánh giá theo lần đầu.

Đã bỏ số thứ tự dưới tổ chim, giữ số trên trứng. Tạo/Sửa và OCR review dùng chung cấu hình **Thứ tự bé cần xếp**: Từ bé đến lớn / Từ lớn đến bé; descending dùng `sortVersion:2`, bài legacy giữ ascending. Replay giữ hướng đã chọn. Reuse toàn bộ asset canonical hiện có.

Runtime hiện hành `phase3-v21-sorting-response`; local chạy Web và Game cùng source, reload Admin/khởi động lại chơi thử sau cập nhật. Khi Founder phát hành Vercel, build/deploy cả Web và Game từ cùng source bằng quy trình hiện có. Không thêm ENV/key/service/dependency/migration; không cần lấy hoặc gán key mới ở local/Vercel. PASS: `node scripts/check-sorting.cjs`, Game/Web typecheck, `pnpm check:template-gallery`. `pnpm check:teacher-forms` đã render49 form rồi FAIL assertion A06 ở dòng28 (actual7/expected9), ngoài phạm vi sorting; không sửa test A06 ở lượt này. Canvas/touch/audio và ảnh WebP thực tế chưa kiểm; Founder manual QA pending.

Scene/runtime đổi làm fingerprint gallery hiện hành đổi; giữ batch/resume/retention và ảnh cũ trong storage theo contract. Chưa capture/upload ảnh thật vì chưa có quyền browser; mẫu ảnh `sorting` cần tạo lại bằng **Thử lại ảnh**, hoặc **Tạo lại toàn bộ ảnh** cho toàn revision. Mở modal không tự capture.

# 🛠️ Hướng Dẫn Cấu Hình: Chạy Cục Bộ (Local) & Triển Khai Vercel

## Gallery — thử lại từng card, 05/10/2026

Kiểm lại lần ba: khôi phục handler/spinner picker đã quay về source cũ; HTTP kiểm bundle Admin cổng3000 xác nhận đang phục vụ `retry(t.id)` và worker sửa riêng. Test JSX/gallery và Web typecheck PASS; chưa browser/Canvas/R2 thật, không đổi ENV.

Sửa theo test lần hai: handler card đã truyền ID cụ thể; spinner/aria-busy giữ đến server confirm, footer hiển thị mã mẫu. Bấm card tạm dừng full batch đang resume và giữ tiến độ; muốn resume phần còn lại dùng nút Tiếp tục ảnh thiếu. Kiểm handler JSX thật trong Node và trạng thái worker; Canvas/R2/browser thực tế còn Founder QA pending. Không đổi cấu hình môi trường.

**Thử lại ảnh** chỉ chụp và lưu mẫu mặc định của card đó, cập nhật pointer/URL WebP mới trong kho hiện tại; không tạo full batch hoặc chụp các mẫu khác. Nút có cả trên card đã có ảnh. **Tiếp tục ảnh thiếu** resume UUID batch cũ theo pending từ server, giữ ảnh đã lưu; **Tạo lại toàn bộ ảnh** chủ động tạo generation mới cho toàn catalog. Mở/scroll/card lỗi vẫn không tự capture. Server kiểm file ảnh sửa trước khi cập nhật index; retention bảo vệ ảnh sửa/current/backup. [Contract](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md). Không thêm ENV/key/service/dependency/migration; local và Vercel reuse R2 sẵn có, dev fallback disk như trước. Fingerprint toàn Game vẫn có thể invalidate các mẫu khác khi source đổi. Kiểm gallery mock/temp storage và typecheck; Canvas/R2 thực tế và Founder manual QA pending.


## Admin — đối chiếu mã mini game, 04/10/2026

Tại Tạo/Sửa game → Xem thư viện, mỗi thẻ ghi Mã mẫu và các màn gốc liên quan; tìm bằng `A02`, `nf_008`, `av_001` hoặc tên màn. Tham chiếu tự lấy từ catalog trong source, không truy vấn dữ liệu riêng của hồ sơ. Cập nhật Web rồi tải lại trang để nhận phần hiển thị/tìm kiếm mới; không cần seed, migration, cấu hình/key mới ở local hoặc Vercel. Ảnh gameplay giữ cache vì thay đổi này chỉ thêm thông tin bên ngoài ảnh, không sửa game.

## Rừng Số Học — thêm game xe buýt, 04/10/2026

Seed nguồn nay có 18 placements: 17 game thường (trong đó `nf_018` dùng renderer 03M) và boss `nf_010`. Boss chọn 10 game thường ngẫu nhiên, không lặp level; xe buýt có thể lọt vào danh sách. Để DB đang có catalog 17 level nhìn thấy trò mới, chạy lại lệnh seed hiện có `pnpm --filter @math-for-kids/web db:seed:phase2` trên môi trường đã cấu hình và được phép cập nhật. Lệnh này đồng bộ các seed canonical Forest lên vị trí 1–18 và cập nhật tổng số level; không có ENV hay key mới. Bản seed fallback đã nhận level mới ngay từ source.

## Phase 3.D/E — Làng Phép Cộng, 04/10/2026

Game Client có source cho 19 placement `addition_village`, path map riêng và catalog fallback offline/API. Với profile thường, đảo Cộng mở sau khi hoàn tất đủ 18 placement Rừng; boss Sư Tử Vàng ở node cuối dùng 10 game Addition distinct. World map hiển thị Rừng ở góc trên trái, Cộng đứng thứ hai trên hàng đầu. Khi hoàn tất path render cần build/deploy đồng bộ Web + Game theo quy trình hiện tại. Không có ENV/key/dependency/migration hoặc lệnh seed production mới; catalog Addition fallback đến từ source. Chi tiết mapping, asset và Founder checklist: [bàn giao Làng Phép Cộng](docs/phases/phase-03-grade1-expansion/addition-village-delivery.md). Founder manual Canvas/art/audio review vẫn pending; không có browser test tự động.

## Phase 3.B — toàn kho game để Founder manual QA, 04/10/2026

Admin có49 lựa chọn:17 preset cũ,18 profile H1–M3,13 bài tăng cường vàboss10 câu B10. Có cấu hình mẫu/manual tại `/games/new` và `/games/[id]/edit`; bật **Chơi thử bản nháp ngay trong form** để thao tác trước khi lưu, hoặc saved preview để thử bài gốc/Chơi mới. Các mode mới opt-in;17 preset Admin giữ nguyên. Seed nguồn Rừng có thêm `nf_018` xe buýt. Tạo nhanh profile bằng `/games/new?template=M3` (thay mã bằng H1/I2/J2/K2/L3/B10…).

Runtime **`phase3-v19-template-gallery`**: Web và Game cần cùng code revision, refresh Canvas preview sau cập nhật; triển khai production đồng bộ hai project theo hướng dẫn hiện có. Không ENV/key/service/dependency/migration mới; không chạy lại seed Phase2 để upgrade. Asset bus/clock/cube/cuboid nằm trong shared registry, prompt sidecar bên cạnh, generate bằng built-in image_gen. Chưa deploy/commit/push. Typecheck Web/Game PASS; chưa browser/runtime/cloud QA hoặc mở năm đảo.

[Report để thử từng game, cấu hình và33 công thức](docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Hiện process Admin3000/Game5174 lắng nghe, chưa xác nhận page render. Nếu server đã tắt, dùng lệnh dev hiện có; không thay giá trị cấu hình môi trường. Sau manual QA mới sửa/chốt catalog rồi mapping111 và dựng từng đảo.

### Chặng nền tương thích trước bản bàn giao toàn kho — lịch sử

## Phase 3 — nền tương thích, 04/10/2026

Scope Phase 3 hiện hành: 111 node curated (18 placement Rừng +93 mới), catalog draft 35 hồ sơ, thử đủ 33 dạng bài. Gameplay/Admin source đã có, Founder QA pending; chưa mở năm đảo. Chặng nền tương thích giữ số 0/payload cũ, routing story, ID/version ghép hình và fallback validation nhiều câu. Replay mới dùng descriptor v2; các descriptor v1 giữ generator cũ.

Game nâng cấp đầu tiên 03O có mode opt-in khoanh hình đã đếm (`markingMode: trace`), reuse asset dây/chốt hiện có. Trong Admin Tạo/Sửa → Thám tử hình ghép → Cách tự đánh dấu khi đếm, chọn khoanh bằng các đỉnh; lưu nháp rồi mở Chơi thử. Mỗi hình khoanh đúng có màu pastel riêng và hình nhỏ trong khay bên phải. Hình mới nổi rõ một giây rồi giữ màu nhẹ. Chạm hình trong khay để làm nổi hình đó trên bảng, chạm lại xem tất cả; vuốt/wheel cuộn khay. Khoanh lại cùng hình bỏ màu/viền và hình nhỏ tương ứng, giữ màu các hình khác. Không hiện số đếm hoặc hình chưa tìm. Bài cũ không có field này giữ cách chơi cũ. Mode đi qua validator/compiler/replay và có thể tắt trong form sửa. Chưa Founder manual QA; quy trình từng màn yêu cầu review màn này trước màn kế tiếp.

Runtime `phase3-v16-legacy-compatible-practice-v2`: Web và Game phải chạy/phát hành cùng code revision rồi refresh Canvas preview. Không chạy lại seed Phase 2 để upgrade vì có thể overwrite v1/placement. Chặng này không cần ENV, key, service, dependency hoặc migration mới; giữ cấu hình local/Vercel hiện tại. Chưa deploy, chưa browser/runtime/cloud QA. Typecheck Web/Game PASS.

Founder manual: mở `/games/[id]/edit` để kiểm sửa tên không đổi dữ kiện 0/steps/options; `/games/[id]/preview` để chơi bài gốc rồi thử Chơi mới cho story/dãy số/ghép hình/boss ba bước. Game giữ draft khi thử. Các run/history/reward Forest cũ được giữ; chưa chuyển boss Forest sang manifest 10 câu. Xem [handoff 3.B](docs/phases/phase-03-grade1-expansion/README.md#gate-3b-đang-triển-khai--chặng-nền-tương-thích-04102026).


> Tài liệu này được chia thành **2 PHẦN ĐỘC LẬP**:
>
> - **[PHẦN A]**: Hướng dẫn cấu hình & chạy dưới máy tính của bạn (**LOCAL**).
> - **[PHẦN B]**: Hướng dẫn cấu hình biến môi trường & deploy lên đám mây (**VERCEL**).

---

# 💻 PHẦN A: CẤU HÌNH & CHẠY DƯỚI MÁY CỤC BỘ (LOCAL)

Phần này hướng dẫn bạn cài đặt, tạo database và chạy cả 2 phân hệ Game và Web trên máy tính của bạn.

**Chuyển lượt Boss Rừng:** Scene điều phối dùng catalog đã lưu trong boss context khi chuyển giữa các vòng; lượt vào boss mới hiện nền rừng kèm thông báo chuẩn bị trong lúc catalog được tải. Bộ chỉnh vị trí số lượt và bảng gỗ nằm trong Game Client. Không cần thêm ENV hay cấu hình triển khai. Founder kiểm tra giao diện thủ công sau khi chạy game local.

**Đọc hướng dẫn trong game:** Mỗi câu hỏi đọc lời hướng dẫn tiếng Việt ngay khi xuất hiện để bé Lớp 1 chưa biết chữ vẫn chơi được. Âm thanh dùng cấu hình giọng đọc hiện có trên thiết bị; không cần thêm biến môi trường, API key hay thiết lập Vercel.

Ở bài đếm hình 03Q, vị trí ba lựa chọn số được xáo lại theo từng câu. Game thường chuyển đáp án đúng sang vị trí khác câu trước; đôi lúc đáp án có thể ở lại cùng vị trí hai câu liên tiếp. Cơ chế này không cần cấu hình thêm.

---

### Bước A1: Cài Đặt Dependencies (Monorepo)

Mở terminal tại thư mục gốc `MathElementary/`:

```bash
pnpm install
```

---

### Bước A2: Thiết Lập Database Neon Postgres Cho Local

Hệ thống sử dụng cơ sở dữ liệu **Neon Postgres** (Gói miễn phí vĩnh viễn Free Tier).

1. Truy cập [https://neon.tech](https://neon.tech) $\rightarrow$ Đăng nhập $\rightarrow$ Bấm **"Create project"**.
2. Đặt tên: `math-for-kids` $\rightarrow$ Region chọn: `ap-southeast-1 (Singapore)` $\rightarrow$ Bấm **Create Project**.
3. Sao chép chuỗi kết nối **Connection String** tại khung _Connection Details_:
   ```text
   postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```

---

### Bước A3: Tạo File Biến Môi Trường (ENV) Cho Local & Hướng Dẫn Lấy Từng Key

Tạo file `apps/web/.env.local` (chỉ dùng cho phân hệ Web khi chạy ở máy bạn):

```env
# ==============================================================================
# 1. KẾT NỐI DATABASE NEON (BẮT BUỘC)
# 👉 Cách lấy: Copy Connection String tại trang dashboard https://neon.tech (đã tạo ở Bước A2)
# ==============================================================================
DATABASE_URL="postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"

# ==============================================================================
# 2. KHÓA PHIÊN BẢO MẬT BETTER AUTH (BẮT BUỘC)
# 👉 Cách lấy: Chạy lệnh `openssl rand -base64 32` trong terminal để sinh ngẫu nhiên,
#    hoặc điền chuỗi bất kỳ dài từ 32 ký tự trở lên.
# ==============================================================================
BETTER_AUTH_SECRET="math_kids_secret_key_local_development_12345"

# ==============================================================================
# 3. URL MÁY CHỦ WEB LOCAL (BẮT BUỘC)
# 👉 Giữ nguyên: http://localhost:3000
# ==============================================================================
BETTER_AUTH_URL="http://localhost:3000"

# ==============================================================================
# 4. DOMAIN GAME CLIENT CHO PHÉP GỌI API CORS (BẮT BUỘC)
# 👉 Giữ nguyên: http://localhost:5174 (Cho phép Game gọi API sang Web không bị chặn)
# ==============================================================================
GAME_ORIGIN="http://localhost:5174"

# ==============================================================================
# 5. GOOGLE OAUTH CLIENT ID & SECRET (TÙY CHỌN - ĐĂNG NHẬP PHỤ HUYNH)
# 👉 Cách lấy ngay trên màn hình Google Cloud Console (APIs & Services > Credentials):
#    - CÁCH 1 (Tạo mới): Bấm nút "+ Create credentials" ở trên cùng > Chọn "OAuth client ID"
#      > Application type: "Web application" > Name: "Math for Kids"
#      > Authorized JavaScript origins: Thêm:
#        http://localhost:3000
#        http://localhost:5174
#        https://math-lands.vercel.app
#        https://admin-math-lands.vercel.app
#      > Authorized redirect URIs: Thêm:
#        http://localhost:3000/api/auth/callback/google
#        http://localhost:5174/api/auth/callback/google
#        https://math-lands.vercel.app/api/auth/callback/google
#        https://admin-math-lands.vercel.app/api/auth/callback/google
#      > Bấm "Create" > Copy "Client ID" dán vào GOOGLE_CLIENT_ID và "Client Secret" dán vào GOOGLE_CLIENT_SECRET.
#    - CÁCH 2 (Dùng Client có sẵn):
#      > Bấm biểu tượng bút chì (Edit) ở dòng Client OAuth
#      > Thêm các origins & redirect URIs như trên > Bấm Save > Copy Client ID & Secret dán vào dưới đây.
# ==============================================================================
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# ==============================================================================
# 6. GOOGLE CLOUD TEXT-TO-SPEECH (LEGACY - RUNTIME KHÔNG DÙNG)
# 👉 Cách lấy: Tại Google Cloud Console > APIs & Services > Library > Tìm "Cloud Text-to-Speech API"
#    > Bấm "ENABLE" > Vào Credentials > "+ Create credentials" > "API key" > Copy dán vào đây.
#    Default hiện tại dùng browser/Web Speech tùy thiết bị; chưa giải natural tiếng Việt + phản hồi tức thì.
# ==============================================================================
GOOGLE_CLOUD_API_KEY=""

# ==============================================================================
# 7. CLOUDFLARE R2 OBJECT STORAGE (NẠP TÀI LIỆU & ĐỀ THI OCR PHASE 2)
# 👉 Cách lấy: Tại https://dash.cloudflare.com/ > R2 Object Storage > Tạo bucket "math-kids-temp-docs"
#    > Manage R2 API Tokens > Tạo Token Object Read & Write > Copy Access Key & Secret dán vào đây.
# ==============================================================================
R2_ACCOUNT_ID=""
R2_ACCESS_KEY_ID=""
R2_SECRET_ACCESS_KEY=""
R2_BUCKET_NAME="math-kids-temp-docs"

# ==============================================================================
# 8. GOOGLE GEMINI AI OCR (BÓC TÁCH CÂU HỎI TỪ ĐỀ THI PDF/DOCX/ẢNH)
# 👉 Cách lấy: Tại https://aistudio.google.com/ > Get API key > Tạo API Key miễn phí.
#    💡 MỚI: Admin có thể nhập và lưu trực tiếp API Key vào Database ngay trên giao diện Web (/documents),
#    không bắt buộc phải khai báo biến ENV hay khởi động lại máy chủ!
#    Biến ENV dưới đây đóng vai trò giá trị fallback dự phòng khi chưa cấu hình trong DB.
#    Model khuyến nghị: "gemini-3.5-flash-lite" (mặc định), "gemini-2.5-flash", hoặc "gemini-3.8-flash".
# ==============================================================================
GEMINI_API_KEY=""
GEMINI_OCR_MODEL="gemini-3.5-flash-lite"
```

> ⚠️ **BẮT BUỘC CẤU HÌNH CORS CHO CLOUDFLARE R2 BUCKET (TRÁNH LỖI "Failed to fetch"):**
> Khi trình duyệt Web (`http://localhost:3000` hoặc domain Vercel) tải trực tiếp file PDF/Ảnh lên R2, trình duyệt sẽ gửi preflight request (`OPTIONS`). Nếu Bucket chưa bật CORS, trình duyệt sẽ chặn kết nối và báo lỗi `TypeError: Failed to fetch`.
>
> **👉 Cách cấu hình CORS trong 30 giây:**
> 1. Truy cập [Cloudflare Dashboard](https://dash.cloudflare.com/) > chọn **R2 Object Storage** > bấm vào bucket `math-kids-temp-docs`.
> 2. Chọn tab **Settings** > cuộn xuống mục **CORS Policy** > bấm **Add CORS Policy**.
> 3. Dán đoạn JSON sau vào:
>    ```json
>    [
>      {
>        "AllowedOrigins": [
>          "http://localhost:3000",
>          "http://localhost:5174",
>          "https://admin-math-lands.vercel.app",
>          "https://math-lands.vercel.app"
>        ],
>        "AllowedMethods": [
>          "GET",
>          "PUT",
>          "HEAD"
>        ],
>        "AllowedHeaders": [
>          "*"
>        ],
>        "ExposeHeaders": [
>          "ETag"
>        ],
>        "MaxAgeSeconds": 3600
>      }
>    ]
>    ```
> 4. Bấm **Save**. Cấu hình sẽ có hiệu lực ngay lập tức!

> 💡 **Phân hệ Game (`apps/game`):** Mặc định khi chạy local, Game Client tự động kết nối API qua proxy nội bộ `http://localhost:3000`, **bạn không cần tạo bất kỳ file ENV nào cho game khi chạy local!**

---

### Bước A4: Chạy Migration & Nạp Dữ Liệu Mẫu

Đứng tại thư mục gốc `MathElementary/`, chạy 2 lệnh sau:

```bash
# 1. Tạo toàn bộ bảng Auth, Game, Hồ sơ học viên và Đề thi trên Neon DB:
pnpm db:migrate

# 2. Nạp sẵn 10 câu hỏi mẫu kho game, 6 chủ đề SGK Lớp 1 và đề thi thử:
pnpm db:seed:phase2
```

---

### Bước A4.1: Cấp Quyền Quản Trị Viên (Admin) Thủ Công Trên Neon Postgres

Sau khi hệ thống Web khởi chạy, bạn cần cấp quyền Quản trị viên (Admin) cho tài khoản Google của mình để truy cập được Cổng Quản Trị Sư Phạm (`/dashboard`):

1. **Đăng nhập Google lần đầu:** Mở trình duyệt vào trang `http://localhost:3000/dashboard` (hoặc domain web trên Vercel) $\rightarrow$ Bấm nút **"Đăng nhập bằng Google"** để đăng nhập bằng tài khoản Google của bạn.
2. **Mở SQL Editor trên Neon:** Truy cập [https://console.neon.tech](https://console.neon.tech) $\rightarrow$ Chọn project database của bạn $\rightarrow$ Bấm vào mục **SQL Editor** ở thanh menu bên trái.
3. **Xem tài khoản vừa đăng nhập:**
   ```sql
   SELECT id, email, name FROM "user";
   ```
4. **Gán quyền Admin vĩnh viễn:** Chạy câu lệnh sau (thay `'email-google-cua-ban@gmail.com'` bằng email tài khoản Google của bạn):
   ```sql
   INSERT INTO admin_memberships (user_id, role, mfa_enabled)
   SELECT id, 'admin', false 
   FROM "user" 
   WHERE email = 'email-google-cua-ban@gmail.com'
   ON CONFLICT (user_id) DO UPDATE SET role = 'admin';
   ```
5. **Kiểm tra và truy cập:** F5 lại trang `/dashboard`, toàn bộ giao diện Quản Trị Sư Phạm sẽ mở ra!

---

### Bước A5: Lệnh Khởi Chạy Local Cho Cả 2 Phần

Bạn có thể mở 2 tab terminal riêng biệt:

#### 🎮 Tab 1: Chạy Game Client (Bé & Gia Đình)

```bash
pnpm dev:game
```

- 👉 Mở trình duyệt truy cập: **[http://localhost:5174](http://localhost:5174)**

#### 🖥️ Tab 2: Chạy Web Server Backend & Admin CMS

```bash
pnpm dev:web
```

- 👉 Mở trình duyệt truy cập:
  - Cổng Admin Dashboard: **[http://localhost:3000/dashboard](http://localhost:3000/dashboard)**
  - Kho Game: **[http://localhost:3000/games](http://localhost:3000/games)**
  - Nạp đề thi AI OCR: **[http://localhost:3000/documents/upload](http://localhost:3000/documents/upload)**
  - Soạn & Phát đề thi: **[http://localhost:3000/exams](http://localhost:3000/exams)**
  - Cây kỹ năng SGK: **[http://localhost:3000/curriculum](http://localhost:3000/curriculum)**

#### 🤖 Tab 3: Chạy Worker OCR Xử Lý Đề Thi (Tùy chọn - Khi nạp file thật)

```bash
pnpm --filter @math-for-kids/web worker:documents
```

- 👉 Tiến trình worker này sẽ lắng nghe hàng đợi `admin_job_outbox`, tự động đọc tệp từ Cloudflare R2, gửi qua Gemini AI OCR bóc tách câu hỏi, **tự động ánh xạ ngữ nghĩa (AI Auto-Mapping) vào mini-game tối ưu từ Game Catalog, kiểm định tính hợp lệ toán học (Deterministic Validation), và tự động duyệt thẳng (Auto-Pass) các câu hợp lệ thành blueprint vào Kho Game (`approved`)**. Các câu chưa ánh xạ được hoặc có cảnh báo sẽ ở trạng thái `pending` (hiển thị màu Đỏ cảnh báo nổi bật trên giao diện review) để Admin rà soát hoặc dùng nút **"Duyệt tất cả câu hợp lệ" (Batch Approve)** 1-chạm.

---

---

# ☁️ PHẦN B: CẤU HÌNH & DEPLOY LÊN VERCEL

Phần này hướng dẫn bạn cấu hình Vercel Dashboard, gán biến môi trường (ENV) cho từng Project và deploy lên môi trường Production.

---

### Bước B1: Hiểu Kiến Trúc 2 Projects Trên Vercel

Trên cùng 1 GitHub repository `trudyan141/MathElementary`, trên Vercel được tạo thành **2 Projects độc lập**:

| Tên Project Trên Vercel    | Phân Hệ Nguồn       | Thư Mục Root | Nhiệm Vụ                                  | URL Thực Tế                                                                        |
| :------------------------- | :------------------ | :----------- | :---------------------------------------- | :--------------------------------------------------------------------------------- |
| **`math-lands`** (hoặc `math-elementary-game`) | Game Client         | `apps/game`  | Chạy file tĩnh Phaser 4.2.1 trên Edge CDN | [https://math-lands.vercel.app](https://math-lands.vercel.app) |
| **`admin-math-lands`** (hoặc `math-elementary-web`)  | Backend & Admin CMS | `apps/web`   | Chạy Next.js 14 Serverless API & DB       | [https://admin-math-lands.vercel.app](https://admin-math-lands.vercel.app)   |

---

### Bước B2: Gán Biến Môi Trường (ENV) Vào Vercel

Đăng nhập vào [https://vercel.com/dashboard](https://vercel.com/dashboard):

#### 1️⃣ Cấu hình cho Project Game (`math-lands`):

1. Bấm chọn project **`math-lands`** (hoặc `math-elementary-game`).
2. Vào **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm duy nhất 1 biến môi trường:
   - **Key:** `VITE_API_BASE_URL`
   - **Value:** `https://admin-math-lands.vercel.app`
   - Tích chọn cả 3 ô: _Production_, _Preview_, _Development_.
   - Bấm **Save**.

---

#### 2️⃣ Cấu hình cho Project Web (`admin-math-lands`):

1. Bấm chọn project **`admin-math-lands`** (hoặc `math-elementary-web`).
2. Vào **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm lần lượt các biến sau:

| Key (Tên biến)         | Value (Giá trị điền)                                                     | Hướng Dẫn & Ý Nghĩa                                                                                                              |
| :--------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`         | `postgres://neondb_owner:npg_...@ep-...neon.tech/neondb?sslmode=require` | Chuỗi kết nối Neon Postgres (từ Bước A2)                                                                                         |
| `BETTER_AUTH_SECRET`   | `rQz68q...chuoi_32_ky_tu_ngau_nhien`                                     | Khóa bảo mật Better Auth (tạo bằng `openssl rand -base64 32`)                                                                    |
| `BETTER_AUTH_URL`      | `https://admin-math-lands.vercel.app`                                 | **BẮT BUỘC:** URL domain chính thức của Web Backend trên Vercel                                                                                        |
| `GAME_ORIGIN`          | `https://math-lands.vercel.app`                                | **BẮT BUỘC:** Cho phép Game Client gọi API sang Web mà không bị chặn CORS                                                        |
| `GOOGLE_CLIENT_ID`     | `xxx.apps.googleusercontent.com`                                         | (Nếu có) Khóa Google OAuth (Lấy theo hướng dẫn ở Bước A3, nhớ thêm cả `https://math-lands.vercel.app` và `https://admin-math-lands.vercel.app` vào Authorized URIs) |
| `GOOGLE_CLIENT_SECRET` | `GOCSPX-xxx`                                                             | (Nếu có) Khóa Google OAuth Secret                                                                                                |
| `GOOGLE_CLOUD_API_KEY` | `AIzaSy...`                                                              | Legacy; runtime mới không dùng Google TTS                                                                                        |
| `R2_ACCOUNT_ID`        | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_ACCESS_KEY_ID`     | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_SECRET_ACCESS_KEY` | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_BUCKET_NAME`       | `math-kids-temp-docs`                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |

_(Tích chọn cả 3 môi trường: Production, Preview, Development rồi bấm Save)._

---

### Bước B3: Cách Xử Lý Các Lỗi Deploy Thường Gặp Trên Vercel

#### 1️⃣ Lỗi `● Blocked` (Commit Author Authorization):

Nếu thấy bản build trên Vercel hiển thị màu đỏ `● Blocked`:

> _"The deployment was blocked because the commit author doesn’t have permission to create deployments for this project."_

👉 **Cách khắc phục vĩnh viễn (Chỉ mất 10 giây):**

1. Trên Vercel, vào project **`math-elementary-web`** (và **`math-elementary-game`**) $\rightarrow$ chọn tab **Settings** $\rightarrow$ chọn mục **Git** ở cột bên trái.
2. Cuộn xuống phần **Commit Author Authorization**, gạt công tắc chuyển sang **OFF** (Tắt).
3. Hoặc đảm bảo `git config user.email` ở máy local trùng với email tài khoản Vercel của bạn.

#### 2️⃣ Lỗi `● Error` với exit code 127: `bash: ../../scripts/ignore-build-web.sh: No such file or directory`:

Lỗi này xảy ra do trong cài đặt Vercel, ô **Ignored Build Step** đang bị gõ nhầm 2 cấp thư mục (`../../`). Vì Root Directory của Web đã là `apps/web` nên thư mục gốc của repo chỉ cách đúng 1 cấp `../`.

👉 **Cách khắc phục:**

1. Vào Vercel $\rightarrow$ Project **`math-elementary-web`** $\rightarrow$ chọn tab **Settings** $\rightarrow$ chọn mục **Git**.
2. Cuộn xuống phần **Ignored Build Step**:
   - **Cách 1 (Khuyên dùng):** Chọn chuyển về **"Default"** (hoặc xóa trống ô lệnh) $\rightarrow$ Bấm **Save**. Vercel sẽ tự động build mỗi khi push code.
   - **Cách 2:** Đổi đường dẫn thành:
     ```bash
     bash ../scripts/ignore-build-web.sh
     ```
     (Chỉ dùng 1 dấu `../`, không dùng `../../`).
3. Làm tương tự cho project **`math-elementary-game`** (nếu có dùng thì điền `bash ../scripts/ignore-build-game.sh` hoặc để `Default`).

---

### Bước B4: Cách Deploy Lên Vercel

#### Cách 1: Tự động qua Git Push (Cách chuẩn nhất)

Bất cứ khi nào bạn sửa code và push lên nhánh `main`:

```bash
git add .
git commit -m "feat: cap nhat tinh nang"
git push origin main
```

Vercel sẽ tự động bắt sự kiện và cập nhật cả 2 trang web trong vòng 30 giây.

#### Cách 2: Deploy thủ công bằng lệnh Vercel CLI (Nếu muốn đẩy trực tiếp từ máy)

- **Deploy Game Client:**

  ```bash
  cd apps/game
  pnpm build
  npx -y vercel deploy dist --prod --yes
  ```

- **Deploy Web Server:**
  ```bash
  cd apps/web
  npx -y vercel deploy --prod --yes
  ```

---

### 🌐 Bảng Tra Cứu Link Production:

- 🎮 **Game Client (Dành cho bé & cha mẹ):** [https://math-elementary-game.vercel.app](https://math-elementary-game.vercel.app)
- 🖥️ **Admin CMS & Backend API (Dành cho ban quản trị):** [https://math-elementary-web.vercel.app/dashboard](https://math-elementary-web.vercel.app/dashboard)

---

## 📜 Quy Tắc Duy Trì Cấu Hình (Mandatory Maintenance Rule)

> ⚠️ **BẮT BUỘC ĐỐI VỚI MỌI DEVELOPER VÀ AI AGENT:**
> Bất kỳ khi nào phát triển tính năng mới có thêm cấu hình ENV mới, hoặc khi có thay đổi/xóa/sửa bất kỳ biến môi trường nào, **BẮT BUỘC PHẢI ĐỒNG BỘ VÀ CẬP NHẬT TRỰC TIẾP VÀO FILE NÀY (`SETUP_AND_DEPLOYMENT.md`), FILE `.env.example` VÀ `README.md`** ngay trong lượt thao tác đó.
> Mỗi biến mới phải ghi chú rõ: Ý nghĩa, cách lấy key (bấm nút nào trên giao diện dịch vụ), mẫu giá trị cho Local và mẫu giá trị cho Vercel.

## Cập nhật build/performance — 01/10/2026

- `pnpm install` lấy TanStack Query v5 (Admin runtime), Sharp0.33.5 (build game), PGlite0.3.14 (tests in-memory). Native Sharp cần Node≥18.17 hoặc Node20+. Không cần DB thật để chạy `pnpm check:performance`.
- `pnpm build:game` xuất lossless derivatives hash URL, pixel/alpha/dimension verification, `performance-assets.json`, ICO16/32/48, PNG180/192/512 và manifest. Không sửa PNG canonical. Encode cache ở `apps/game/node_modules/.cache/lossless-assets-v1`; xóa cache chỉ khiến build encode lại.
- Originals vẫn được copy vào dist để giữ backward compatibility; disk artifact lớn hơn, runtime chỉ yêu cầu derivative được chọn. Không dùng tổng dist size làm bytes cold load.
- `apps/game/vercel.json` immutable chỉ hashed media/JS; shell/SW/manifest/favicon revalidate. SW giữ engine/art giữa app updates, migrate art đã dùng khi hash đổi, không cache API/private responses. Không thêm skipWaiting; tab cũ giữ worker cũ đến lifecycle activation chuẩn.
- Kiểm tra bằng `pnpm typecheck`, `pnpm build:game`, `pnpm build:web`, `pnpm check:phase1`, `pnpm check:performance`. Offline tests cần build game trước. Game preview production: `pnpm --filter @math-for-kids/game preview`; Founder tự mở browser theo quy tắc dự án.
- Thêm `?perf=1` để bật local diagnostics; console `window.mathKidsPerformance.snapshot()` trả median/p95 interval600frames, texture byte estimate và root objects/active scene. Không đo GPU RAM, không gửi telemetry, không chứa dữ liệu hồ sơ; reload bỏ perf param sẽ tắt.
- Icons tái sử dụng canonical Nene; social title/description/theme đồng bộ. Canonical/absolute OG URL và thumbnail social hoàn chỉnh cần domain/art được Founder xác nhận, chưa khai domain giả. Backend/Admin metadata noindex/nofollow.
- [Báo cáo kết quả và manual QA](docs/phases/phase-02-admin-platform/performance-implementation-report.md). Chưa push/deploy/migrate DB trong task này.

## API/auth release fixes — 01/10/2026

- Mọi request game dùng `VITE_API_BASE_URL` khi có; bỏ trống dùng `/api/*` proxy cùng origin (Vite local hoặc Vercel game rewrite). Không có backend URL mặc định trong client helper. Không thêm ENV mới và không đọc/sửa file ENV trong lượt này.
- `GAME_ORIGIN` trên backend chứa các origin game chính xác, phân cách dấu phẩy; cấu hình preview origin cụ thể nếu cần. API chỉ reflect origin đã chấp nhận, credentials=true; không whitelist mọi domain có tên math trên Vercel. Auth dùng cùng whitelist.
- Production cookie HttpOnly/Secure/SameSite=None cho HTTPS; direct cross-site API vẫn phụ thuộc chính sách cookie trình duyệt. Founder kiểm tra Google login/session thật trên domain deploy; proxy cùng origin hiện có giúp tránh direct cross-site transport khi client không đặt API base.
- Health kiểm tra DB theo request và trả 503 nếu thiếu auth/DB hoặc DB lỗi; private API dynamic/no-store. Không in credentials hoặc raw DB errors.
- `pnpm check:exam-security` chạy toàn schema trên PostgreSQL in-memory, kiểm tra quyền/reward/FK cleanup/CORS, không cần ENV và không sửa DB thật. Cùng chạy typecheck, build Game/Web, check:phase1 và check:performance. Dừng Next dev trước build cùng `.next`, restart sau build để tránh chunk lỗi.
- Trước cập nhật runtime 02/10, Phase 2.4 chưa có gameplay adapter/run ingestion: đề bị chặn và completion thiếu proof trả 409. Production test Phase 1/Admin không đồng nghĩa nghiệm thu full exam flow; xem report và package 2.4.

### Kiểm tra bản sửa chuyển view — 01/10/2026

Chạy `pnpm --filter @math-for-kids/game typecheck`, `pnpm check:performance`, `pnpm check:phase1` và `pnpm build:game`. Bản sửa giữ khung hình Canvas khi scene kế tiếp preload, và giữ nền map cũ tới khi view mới hiện đầy đủ; không cần key hoặc cấu hình ENV mới ở local/Vercel. Sau khi Founder duyệt và phát hành bằng quy trình hiện có, manual test production/preview: landing → đăng nhập/guest → chọn bé → map overview ↔ forest path → tủ đồ/sổ nhật ký/gameplay → quay lại; thử cold/warm cache, mạng chậm, lỗi ảnh/retry, resize và reduced-motion. Khung hình cũ có thể đứng yên trong lúc tải thật nhưng không hiện màu clear của Canvas; màn retry vẫn phải thao tác được. Service worker cập nhật theo lifecycle hiện có, không force activate.

### Sửa nền xám khi chuyển scene — 03/10/2026

Canvas renderer có thể tô nền camera riêng trong mỗi render, nên tắt `clearBeforeRender` không giữ được khung hình cũ ở mọi scene. Handoff nay chụp frame hiện tại một lần vào Canvas DOM tĩnh, phủ đúng vùng game trong lúc destination preload và frame đầu được vẽ; sau đó gỡ snapshot và trả input. Resize/fullscreen chỉ cập nhật vị trí/kích thước CSS snapshot, không vẽ lại ảnh. Không thêm ENV hay migration. `pnpm typecheck` PASS; Founder cần kiểm tra cold/warm transition, map path → mini-game và resize trên game preview.

### Đáp án số duy nhất trong mini-game — 03/10/2026

Compiler/runtime từ revision `phase2-pinned-v15-unique-answer-options` từ chối tổng trùng 03S, số nhóm trùng 03R và giá trị thẻ/rổ trùng 03N; các lượt practice sinh bộ giá trị không lặp. Dữ liệu policy cũ `reuse_value`/`any` được chuẩn hóa thành policy duy nhất khi các giá trị thực tế đã khác nhau; payload có đáp án lặp bị từ chối trước publish/play. Admin/OCR không cho chọn policy cho phép trùng. Không có ENV/schema/migration mới. Game/Web typecheck PASS; manual QA preview/Admin còn pending.

### Cập nhật Mobile Fullscreen Ẩn URL Bar — 01/10/2026

- **Đã được thay thế ngày 04/10/2026:** `mobileFullscreen.ts` chỉ gọi Fullscreen API từ nút Chơi/nút toàn màn hình. Đã bỏ cuộn giấu URL và bắt mọi lần chạm. iPhone Safari dùng hướng dẫn tùy chọn Ẩn thanh công cụ; không bảo đảm fullscreen Canvas bằng JavaScript.
- **Desktop Client:** Hoàn toàn bỏ qua, giữ nguyên hiển thị cửa sổ chuẩn của trình duyệt máy tính, không ép toàn màn hình.
- **Không yêu cầu biến ENV:** Tính năng hoạt động hoàn toàn ở tầng Client runtime của Game, không yêu cầu thêm biến môi trường mới nào.

<a id="vietnamese-voice-worker"></a>

## Audio mặc định browser — quyết định Founder 02/10/2026

Dùng Web Speech/giọng có sẵn của browser/thiết bị để ưu tiên phản hồi ngay, không chờ cloud synth trên đường phát. Giọng/khả năng đọc phụ thuộc browser/OS và quyền phát; không bảo đảm natural, offline, 0ms hoặc cùng giọng mọi máy. Nếu không phát được, giữ visual help/feedback hiện có.

**Vấn đề chưa giải:** [AUDIO-001 — natural tiếng Việt + phản hồi tức thì](docs/phases/phase-02-admin-platform/open-issues.md#audio-001), trạng thái OPEN. Các thử nghiệm VieNeu/Edge/cache trước đây không chứng minh đáp ứng cả hai yêu cầu trên thiết bị mục tiêu.

### Trang Admin `/settings/voice`

Trang đã được restyle theo [plan Admin UI cuối](docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md). Bỏ claim 0ms/miễn phí vĩnh viễn, hiển thị active revision/provider thật từ API, giữ preview/draft/history và ghi limitation của thao tác chưa hỗ trợ. Nghe browser ở máy Admin không bảo đảm giọng trên máy bé; không tự publish hoặc bật Edge khi redesign.

### Local và Vercel

- Source default đã có Edge OFF (`secondary.enabled=false`), browser ON. Config đã publish trong DB hoặc last-known-good ở game có thể override; chỉ Founder kiểm active policy khi manual QA, không đọc ENV/DB để giả định cấu hình trong lượt docs này.
- Chưa thay runtime, ENV, credentials hoặc deployment trong lượt cập nhật plan. Không có biến mới và không mở/sửa `.env.example` theo Rule13.
- Không cần thêm TTS key cho browser default. OAuth/Neon và cấu hình vận hành Admin hiện có vẫn theo hướng dẫn tương ứng; không xóa biến/worker hay tuyên bố production tự sẵn sàng.
- Founder manual kiểm trên browser/thiết bị mục tiêu, mute/gesture unlock, câu mới/rapid count/pause/scene change; agent không tự mở browser.


### Admin UI và kiểm tra Phase 2 — 02/10/2026

- Vào `/dashboard`; routes không có prefix `/admin`. Alias URL cũ đã redirect, gồm `/admin/games/nf_002/preview` → `/games/nf_002/preview`. Restart Web nếu cấu hình redirect chưa reload.
- Không thêm/sửa ENV, dependency hoặc schema trong lượt UI này. Không cần migrate chỉ để xem UI; OAuth/Neon cho chức năng thật vẫn do Founder cấu hình theo hướng dẫn trên.
- Tại thời điểm lượt UI trước, preview chỉ đọc nội dung/revision và upload chỉ dùng fixture; cập nhật runtime bên dưới đã triển khai hai luồng. Không dùng tài liệu thật hoặc coi flag DB `purged` là xác nhận xóa R2.
- [Báo cáo/checklist manual QA](docs/phases/phase-02-admin-platform/admin-ui-implementation-report.md), [backlog có evidence và điều kiện đóng](docs/phases/phase-02-admin-platform/open-issues.md). MFA/capability, server publish gate, OCR/R2 và exam adapter phải hoàn tất trước nghiệm thu các chức năng tương ứng.


### Phase 2 runtime — MFA, Canvas, tài liệu thật và bài thi (02/10/2026)

Source đã triển khai cả bốn nhóm. Xem [báo cáo](docs/phases/phase-02-admin-platform/runtime-integration-report.md). Node **20+** cho AWS SDK; dùng Node 22 trên worker/Web. Không cần thêm provider TTS cho các luồng này; browser audio giữ default.

1. Founder cấu hình local `.env.local` hoặc root ENV theo env-loader hiện có: DATABASE_URL từ Neon console; BETTER_AUTH_SECRET ổn định; ADMIN_EMAILS email Google verified; GAME_ORIGIN là game origin thật, local `http://localhost:5174` (nếu nhiều origin, sandbox dùng giá trị đầu). Vercel Web đặt các giá trị tương ứng trong Settings → Environment Variables và redeploy; game giữ VITE_API_BASE_URL trỏ Web HTTPS như hướng dẫn trước.
2. Backup và kiểm schema dữ liệu cũ trước `pnpm db:migrate`: migration thêm MFA/preview/source inventory/outbox leases/run proof và unique indexes. Nếu dữ liệu cũ có duplicate first run hoặc duplicate response run/item, index phải báo lỗi; operator audit và xử lý bản trùng, không tự xóa lịch sử. Không chạy seed để giả SGK verified hoặc preview acceptance.
3. Tạo private bucket R2 tại Cloudflare dashboard; token chỉ read/write/delete bucket cần thiết. Nhập R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME trên Web Vercel **và host worker**. Bucket CORS cho exact Admin origins (`http://localhost:3000` và domain Web triển khai), method PUT, allowed headers Content-Type; GET source đi qua Web auth nên không public bucket. Thêm lifecycle object expiry phù hợp prefix `phase2/` làm bảo vệ nguồn abandoned, không coi lifecycle là evidence đã xóa. Không đặt keys trong game/VITE_*.
4. Tạo API key Gemini trong Google AI Studio, chọn model hỗ trợ document/image theo quyền/quota hiện hành của dự án. Founder nhập **GEMINI_API_KEY** và **GEMINI_OCR_MODEL** (tên model không gồm `models/`) trên host worker. `.env.example` đã append placeholders, không đọc ENV có sẵn. Nếu Web/worker cùng môi trường cấu hình, gán cả hai trong Vercel cũng được, nhưng OCR chạy ở worker riêng. Không hardcode model hoặc lấy key từ file của Founder.
5. Host worker riêng có Node22, dependencies và LibreOffice (`soffice` trên PATH), quyền ghi thư mục temp. Dùng container/process account hạn chế quyền, giới hạn CPU/RAM và restart policy; thư mục temp riêng để không chia sẻ dữ liệu tài liệu với service khác. Khởi chạy `pnpm worker:documents`; giữ process liên tục. Vercel Web không tự tạo worker. Theo dõi DB outbox failed/retries/cleanup_status; sửa nguyên nhân rồi retry trên UI. Worker dọn nguồn bỏ dở sau 24h và temp; Gemini inline không tạo Files API resource, purge chỉ bao phủ copies ứng dụng quản lý.
6. **Quyền Quản trị Admin (Bãi bỏ hoàn toàn MFA/OTP nội bộ theo chỉ đạo Founder 02/10/2026):** Admin đăng nhập qua Google OAuth (`ADMIN_EMAILS`). Toàn bộ cơ chế đòi hỏi mã OTP/MFA nội bộ và dialog Authenticator đã được dỡ bỏ 100% để loại bỏ ma sát thao tác và lỗi chặn lưu nháp. Quyền truy cập được bảo vệ an toàn trực tiếp qua Google OAuth và danh sách whitelist email. Editor biên soạn nhưng không publish/delete/dispatch/settings.
7. Game draft → chọn đúng revision/hero → chơi thử Canvas → chấp nhận → publish. `/admin/games/.../preview` redirect canonical `/games/.../preview`; game deploy phải phục vụ `preview.html` từ build mới, không rewrite URL này thành index thường. Source chưa đối chiếu SGK giữ unverified và publish bị chặn.
8. Upload thật → chờ worker → review source/bbox/page → sửa JSON và skill/topic → lưu draft → preview → approve → finalize. UI báo cleanup pending đến khi DELETE+HEAD404 toàn inventory; chờ URL PUT 5 phút hết hạn. Legacy `purged` không có evidence vẫn chưa xác minh. DOCX lỗi conversion/provider có thể retry hoặc cancel/purge, không đổi sang fixture.
9. Tạo đề chỉ dùng revisions đã đủ gate; dispatch giữ key khi retry. Game nhận assignment pinned, first/retry/practice có run/response server, completion thiếu proof 409. Retry giữ điểm first; policy all_correct thưởng một lần sau sửa hết câu sai theo contract đã có. Không hard timeout.

Kiểm source không cần credentials: `pnpm check:phase2`, `pnpm check:exam-security`, `pnpm check:phase1`, Web/Game typecheck. Build đã kiểm ở source mirrors không ENV, không đụng `.next` đang chạy; game tạo `preview.html`. Provider/R2/LibreOffice thật, MFA OAuth và Canvas tương tác vẫn cần Founder manual QA theo Rule 8; không suy tests mock thành production acceptance. Chưa tự chạy migration/deploy/worker trên cấu hình thật.


### Sửa lỗi Chơi thử trả 503 — 02/10/2026

Founder báo POST `/api/admin/games/nf_001/preview` trả 503 trước khi iframe được tạo. Handler trước gọi gate MFA cho cả start; lỗi truy vấn MFA (ví dụ bảng chưa migration) khiến bước chỉ xem game bị chặn. Start nay chỉ kiểm membership/read và đọc pinned version; không ghi DB và không truy vấn bảng MFA/preview. Ticket HMAC 30 phút dùng BETTER_AUTH_SECRET hiện có, gắn đúng user/OAuth session/version/hash/runtime. Accept mới yêu cầu author + MFA và ghi proof; publish gate giữ nguyên. Không có bypass xuất bản hay cấu hình ENV mới.

Lỗi/loading hiện ngay trong vùng Canvas; lỗi MFA có nút mở Authenticator dialog. Bridge có PING/READY khi iframe load để không mất handshake. Test tái hiện bảng MFA unavailable: start 200 và không tạo row proof, accept vẫn 503/403; ticket giả bị chặn. Headless entry kiểm exact source/origin, Dino, boot/create, completion và stop; không phải kiểm render/browser thật. Game server local `http://localhost:5174/preview.html` trả HTTP 200. Refresh Admin sau cập nhật; nếu đang chạy production `next start` phải build/restart bản mới. Chưa tự chạy migration hoặc mở browser của Founder.


### Preview lifecycle và Admin colors — 02/10/2026

Sửa lỗi khởi tạo game sau khi API start đã thành công: Phaser chưa inject scene events/load khi scene mới được constructor tạo; preview nay gắn listener trong init hook sau Systems.init. Test headless giữ events undefined trước init để tái hiện đúng lỗi, không tạo EventEmitter sớm như mock cũ. Chưa xác nhận browser render thực tế.

Notice/StatusBadge dùng đầy đủ class literal và safelist: Tailwind không còn loại mất màu severity ghép tên động. Toàn bộ Admin dùng chung lỗi rose đỏ, cảnh báo amber, thành công emerald, thông tin sky; viền trái rõ, icon đúng severity và spacing. Dashboard KPI có 4 accent, table headers nền kem, card/button/field hover đồng bộ. Preview chỉ có một vùng feedback, lỗi dừng trạng thái đang kết nối và timeout, không còn hai thông báo mâu thuẫn.

`pnpm check:admin-style` compile CSS thật và kiểm đủ 8 notice/badge variants + 4 KPI accents. Đã kiểm CSS HTTP của server local có đủ màu; không mở browser. Không thêm ENV; `.env.example` ghi chú script QA, các giá trị giữ nguyên. Game API/safeUUID có thay đổi đồng thời ngoài scope; được giữ nguyên, test loader dùng package shared-types thực.


### Form tạo game dễ hiểu — 02/10/2026

- Picker tìm theo tên/nhóm, cuộn tối đa 320px: hiện 17 mẫu biên soạn thuộc 13 mechanic runtime. Con số trên giao diện được tính trực tiếp từ `GAME_TEMPLATES` (tổng mẫu) và số mechanic duy nhất trong registry; không hardcode. Phase 3 không tự mở.
- Form hiển thị tham số đúng mẫu; compiler server tính đáp án. “Kiểm tra luật và đáp án” kiểm phạm vi, phép tính, lựa chọn và đáp án; không kiểm SGK, không thay chơi thử. Có tooltip và giải thích ba mức tư duy bằng ví dụ; mức này không phải điểm/xếp hạng bé.
- Không bắt nhập mã skill/số chủ đề. Chọn mục tiêu bằng tên từ curriculum lớp 1 của vùng; server lấy mã/chủ đề canonical. Không chọn vẫn lưu nháp/chơi thử được (`unmapped`, topic 0), không gán mặc định giả “đã đối chiếu SGK”. Publish giữ gate mục tiêu verified và preview đúng revision.
- Sau lưu chuyển thẳng sang chơi thử. Tại preview có thể bổ sung/đổi mục tiêu bằng tên: PATCH tạo revision mới, đưa về draft, giữ nguyên revision/proof/exam snapshot cũ; phải chơi thử và xác nhận revision mới. Xung đột active version trả 409, node sai vùng trả 400; ghi API vẫn author + MFA.
- Không thêm ENV hay migration. Giọng đọc browser mặc định, AUDIO-001 natural tiếng Việt + phản hồi tức thì vẫn OPEN. Không tự mở browser; Founder manual kiểm bố cục/chạm/Canvas.


### Theme shadcn và form validation — 02/10/2026

Founder yêu cầu thay toàn bộ theme Admin và cho phép components/dependencies/skill GitHub. Đã rà nguồn đang duy trì: [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) (15.5k sao tại thời điểm rà), [Kiranism dashboard](https://github.com/Kiranism/next-shadcn-dashboard-starter) (7.1k), [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (125k). Đây là mẫu tham khảo và thư viện upstream; không phải nghiên cứu thống kê toàn thị trường CMS 2026. Các pattern chọn: semantic tokens, light/dark, sidebar compact, data table, Radix keyboard tabs/tooltip, field validation. Giữ Next14/React18/Tailwind3 thay vì bê nguyên starter Next16/Tailwind4 vào source.

- Cài [skill chính thức shadcn](https://github.com/shadcn-ui/ui/tree/d75a96ab781f3d659be1ad287347d5887ce9f2fc/skills/shadcn) bằng skill-installer; có ở `~/.codex/skills/shadcn` và `.agents/skills/shadcn` cho Antigravity. Entry matches commit `d75a96ab`; [manifest hashes](docs/phases/phase-02-admin-platform/shadcn-skill-provenance.json). Upstream MIT license lưu cùng bundle và UI sources. Skill local admin-cms-ui-ux được viết lại thành project adapter, công khai đây là skill tự viết, không giả skill từ repo.
- CLI chính thức nhận diện Tailwind v3/Radix và thêm Button/Card/Tabs/Tooltip/Input/Alert/Badge/Skeleton/Field/Label/Separator vào `apps/web/src/components/ui`. `components.json` lưu aliases. Card/Alert có điều chỉnh theme/adapter; Field responsive classes chuyển từ container-v4 sang breakpoint v3. Dùng component source, không chỉ cài package rồi bỏ đó.
- Thay CSS nền tảng, bật Preflight để loại viền browser outset; bỏ style body warm và selector specificity cao. Theme slate/indigo, Inter Variable bundle local (có Vietnamese), card trắng/viền mảnh, sidebar248px/topbar68px, các trang dùng semantic surface/text/border. Chế độ tối lưu riêng `math-admin-theme` trong localStorage; không đụng game progress/audio. Native modal explicit margin:auto sau reset.
- Thay action buttons toàn Admin, KPI dùng Card, feedback dùng Alert/Badge/Skeleton. Curriculum dựng lại bằng Tabs/Card, cuộn ngang khi hẹp, tìm kỹ năng/chủ đề, technical IDs thu gọn, tỷ lệ xuất bản dùng dữ liệu thật. Tạo game từ kỹ năng truyền nodeId và prefill vùng Rừng Số Học được hỗ trợ.
- React Hook Form + Zod cho metadata tạo game, thêm kỹ năng và tạo đề; inline FieldError/aria-invalid, kiểm whitespace/độ dài/ID/số nguyên/phạm vi. Giữ constraint phần thưởng UI hiện có. Server math compiler/MFA/publish/revision gates giữ nguyên, client schema không thay server validation.
- Không thêm ENV hoặc migration. Dependencies web: Radix primitives, cva/clsx/tailwind-merge, react-hook-form/@hookform/resolvers, @fontsource-variable/inter; Zod hiện có được tái sử dụng. Local và Vercel chỉ install lockfile + build Web/redeploy source khi Founder yêu cầu; không lấy key mới cho theme. `.env.example` chỉ append comment write-only.

Files: globals.css/tailwind.config/components.json/root layout; mọi page dưới `apps/web/src/app/(admin)`, admin ui/mfa/theme-toggle, admin-query; lib utils/admin-form-schemas; UI registry sources và licenses; web package.json/pnpm-lock; check-admin-style/check-phase2; router/skills-lock/project adapter/upstream skill bundle; đồng bộ README/SETUP/phase docs. Source giữ working tree, không commit/push/deploy. Browser manual QA chưa được thực hiện theo Rule 8; không dùng build PASS để khẳng định Founder đã hài lòng thị giác.


### Phase 3 plan review và bộ tài liệu — 02/10/2026

Đã audit [plan Phase 3](docs/phases/phase-03-grade1-expansion/implementation-plan.md), thêm [64-row curriculum map + 54 kịch bản](docs/phases/phase-03-grade1-expansion/curriculum-level-map.md), [screen inventory](docs/phases/phase-03-grade1-expansion/screen-inventory.md) và các contracts/asset inventory/verification tại [README phase](docs/phases/phase-03-grade1-expansion/README.md). Đây là thay đổi tài liệu draft: chưa mở năm vùng, chưa code/generate/deploy. Theo góp ý Founder 02/10/2026, mục tiêu là trò chơi bổ trợ tạo hứng thú với toán; không yêu cầu phủ toàn bộ SGK. Nội dung được chọn, thứ tự chơi và mechanic candidates còn chờ review 03.1. Không đổi cấu hình môi trường hoặc cách triển khai. Đã bổ sung [mô tả nâng cấp bằng tiếng Việt](docs/phases/phase-03-grade1-expansion/nang-cap-mini-game-va-cau-hinh-admin.md), có cấu hình Admin, hiển thị game và cách giữ bài cũ; các nâng cấp này chưa được code.

Local/Vercel: không có script, dependency, service, migration hay biến ENV mới cho lượt lập plan; không cần key/config mới và `.env.example` không đổi. Giữ cấu hình runtime Phase 1/2 hiện có; không đọc ENV để xác minh. Khi implementation thật bổ sung config, cập nhật README/SETUP/template cùng lượt và Founder tự nhập key. Phone game landscape/rotate-state; 3 hero MVP; hints OFF/requirements ON và audio browser default 02/10 là baseline Phase 3.

**Fix Edit → Chơi thử (02/10/2026):** Sau lưu nội dung/mục tiêu hoặc đổi trạng thái game, Admin làm mới cache chi tiết đúng game và tài khoản, kể cả cache không còn được hiển thị, trước khi chuyển trang. Tránh Chơi thử dùng revision cũ trong TTL 60 giây. Không thêm biến môi trường hoặc migration; production cần build/redeploy Web. Regression headless kiểm tra cache revision và cô lập tài khoản; Founder manual QA còn pending.

Kiểm chứng fix cache: `node scripts/check-admin-edit-cache.cjs` và Web typecheck PASS. `check-performance.cjs` còn lỗi fixture ExamLevelPathScene trước phần Admin cache; chưa xác nhận toàn bộ suite PASS.

**Fix Nene đi cùng Bé ở 03B (02/10/2026):** Đổi biểu cảm khi trả lời/gợi ý giữ tọa độ và parent container của Nene; phản hồi của avatar cũng giữ parent. Dòng suối cuộn không làm Nene lệch ra khỏi màn hình khi nhảy. Không đổi asset/ENV/schema; bản production cần build/redeploy Game. Kiểm tra headless `node scripts/check-lesson-loop.cjs`; Founder visual QA pending.

**Thẻ hồ sơ chơi tiếp — 02/10/2026:** Chỉ hiển thị số màn đã chơi từ `completedLevels.length`, tổng sao và hạt sồi của từng hồ sơ; bỏ mẫu số `/10` hardcode. Không hiển thị tổng số màn/island hoặc giới hạn theo lớp. Không đổi ENV/schema; production cần build/redeploy Game.

**Xóa màn và thứ tự liên tiếp — 02/10/2026:** DELETE Admin gỡ placement, nối prerequisite, dồn `order_index` từ 1 và cập nhật số trạm trong cùng transaction; giữ blueprint/version/history IDs. Khóa thay đổi placement khi tạo/xóa để tránh trùng thứ tự. Kho game hiển thị ordinal liên tiếp theo từng vùng trên toàn danh sách trước filter/pagination, kể cả khoảng trống từ lần xóa cũ. Không cần ENV mới/migration; build/redeploy Web. `node scripts/check-game-placement-delete.cjs` và Web typecheck PASS; Founder manual QA pending.

**Đồng nhất số màn Admin/Game — 02/10/2026:** Hai API dùng chung `ORDERED_PLACEMENTS_CTE` để tính ordinal theo vùng, loại deleted trước khi đánh số và lọc published sau khi đánh số. Game đã xuất bản có cùng số với kho Admin; màn draft/hidden không xuất hiện trên bản đồ nên có thể có khoảng số dành cho chúng. Catalog Game fetch no-store. Không đổi ENV/schema; redeploy Web và Game, tải lại Game để nạp catalog. Kiểm tra `node scripts/check-game-placement-delete.cjs` gồm parity trên khoảng thứ tự cũ/hidden; Founder manual QA pending.

**CMS lớp/kỹ năng 02/10/2026:** Kho game thêm cột Lớp & Kỹ năng và filter lớp → kỹ năng (kết hợp vùng/trạng thái, server lọc trước phân trang). Trang chương trình chia lớp 1–5, form thêm kỹ năng chọn lớp; tạo/sửa game chọn lớp và mục tiêu tương ứng, link từ kỹ năng prefill đúng lớp/vùng. Metadata lớp lưu trên revision, dữ liệu cũ mặc định lớp 1; publish đối chiếu đúng lớp, đổi lớp không có mục tiêu đưa về unmapped. Game hiện chỉ tải lớp 1, không tự mở lớp/đảo mới. Không tự sinh kỹ năng/claim SGK cho lớp 2–5. Cần Founder chạy `pnpm db:migrate` với cấu hình DB hiện có trước deploy Web để thêm `game_blueprint_versions.grade_level` (1–5); migration idempotent, không ENV/key mới, giữ cấu hình local/Vercel hiện có. Chưa chạy DB thật. Web typecheck và tests grade/placement headless; manual QA pending. Bộ check-phase2-integration hiện dừng ở fixture MFA cũ (null.status), không claim toàn suite PASS.

**Luồng tạo/sửa game 02/10:** Lớp → Vùng đất → Kỹ năng. Tạo mới bắt đầu chưa chọn lớp/vùng; đổi lớp xóa vùng/kỹ năng. Lớp 1 giữ sáu vùng canonical; lớp 2–5 chỉ hiện vùng có curriculum node thuộc lớp đó, không tự gán sáu vùng lớp 1. Chưa cấu hình thì không lưu game vào vùng giả. Không ENV/schema mới trong sửa luồng này. Founder manual QA pending.

**Fix chọn lớp ở Kho game — 02/10/2026:** Khởi tạo state vùng trước khi lọc kỹ năng, sửa ReferenceError `region` khi curriculum đã tải và chọn lớp. `node scripts/check-game-bank-render.cjs` kiểm thực thi component với dữ liệu curriculum cho chưa chọn lớp/lớp 1/lớp 2 PASS. Không thay ENV/schema; reload dev hoặc redeploy Web.

**Vùng đất thuộc lớp — 02/10:** `game_region_catalogs.grade_level` xác định lớp của từng island, sáu vùng hiện có mặc định lớp 1. CMS lọc vùng theo lớp ở kho/tạo/sửa/chương trình; đổi lớp reset vùng/kỹ năng. API tạo game/thêm kỹ năng kiểm tra lớp của vùng. Lớp chưa cấu hình island hiện danh sách trống. Chạy `pnpm db:migrate` trước redeploy Web để thêm trường grade cho region; không ENV mới và chưa chạy DB thật.

**Kho game gọn hơn — 02/10:** Bỏ cột mức độ; sửa/chơi thử/ẩn-phát hành/xóa dùng nút icon với tooltip và aria-label. Badge trạng thái không xuống dòng. Giữ xác nhận xóa. Không ENV/schema mới; Web redeploy, Founder visual QA pending.

**Inbox tab art 02/10:** Thay emoji bằng `icon_exam_scroll`/`icon_practice_letter` tạo độc lập bằng built-in image_gen, PNG alpha + prompt trong shared props/quest. Tab 330px, tâm ±210, icon 62px, chữ động 27px. Không ENV/schema mới; redeploy Game. Founder visual QA pending.

**Exam Path art/interaction — 02/10/2026:** 05A dùng nền challenge valley `bg_exam_level_path` tạo mới độc lập bằng built-in image_gen (phase-02/backgrounds/exam-path-v1.png + prompt). Reuse canonical trạm tròn/khóa/sao/biển tên, avatar chosenAvatarId và Nene; path cuộn theo N exam items, culling nodes ngoài viewport, locked node bất hoạt, hover/hop trước openExamItem. Nền fit đồng tỷ lệ trong viewport, không kéo dãn theo chiều dài path. Giữ assignment/version/run/proof/reward flow. Icon tab inbox nhóm icon+chữ cách 12px, căn giữa theo chiều rộng thật. Không ENV/schema mới; redeploy Game; Founder manual QA pending.

Kiểm tra 05A: Game typecheck, `node scripts/check-quest-loop.cjs`, `node scripts/check-exam-path-art.cjs` PASS; regression 12 node/cold assets/3 avatar/culling/khóa. Nền mới đã xem trực tiếp; chưa tự mở browser, Founder visual QA và đề thi thật end-to-end pending.

**05A animation/result correction — 02/10:** Reuse chosen hero jump/land/closet-turn frames; idle thở/nhìn, squash 80ms, hop cung 42px (350–550ms), camera follow, land squash 75ms và sparkle; chờ đáp xong mới mở item. Quay lại từ completedItemIndex đi tới trạm tiếp theo, Nene cùng container/tọa độ; motion epoch chặn callback sau shutdown/resize. Khung hoàn thành title ở vùng trống, avatar giữa, 2/3 nút cùng hàng 230px với tọa độ cân giữa; giữ flow proof/reward/retry. Game typecheck và exam-path-art regression (motion/landing/3 heroes/2–3 buttons) PASS; Founder visual QA pending. Không ENV/schema mới.

**05A vị trí & chúc mừng — 02/10/2026:** Theo plan Founder đã duyệt, Bé/Nene giữ trạm vừa hoàn thành (hoặc vừa chọn khi thoát bài chưa xong); chỉ bấm trạm tiếp theo mới hop/land rồi vào bài. `standingIndex` tách khỏi next unlocked index, vị trí registry scoped parent/child/assignment/mode/run; fallback trạm đã hoàn thành gần nhất. Bảng gỗ fade/scale 300ms, chosen avatar và Nene nhún hai lần, 10 sparkle cùng glow dùng asset canonical; fanfare một lần/lượt và giọng chúc mừng sau 750ms. Overlay chặn map; resize không phát lại, action/shutdown hủy effects/voice; reduced motion chỉ fade. Không đổi proof/điểm/thưởng và không ENV mới. Game typecheck, check-exam-path-art và check-quest-loop PASS; Founder manual QA animation/sound còn pending.


### MG-01 — Số lớn nhất / Rổ nhiều nhất (02/10/2026)

Founder đã duyệt [plan 7 mini-game](docs/phases/phase-02-admin-platform/seven-new-mini-games-plan.md). Mẫu đầu tiên chạy `select_extreme` / `03N`, reuse canonical art. Admin Tạo/Sửa có form dãy số 3–6 thẻ (0–99) hoặc 3–4 rổ (0–10), loại vật, giá trị, miền chơi mới và đồng hạng. Lưu nháp → Chơi thử dùng đúng version trong Canvas; nút thử biến thể không dùng làm proof xuất bản bài gốc.

- Local: giữ cấu hình hiện tại, `pnpm dev:game` (5174) và `pnpm dev:web` (3000); vào `/games/new` bằng Admin đã có quyền. Chọn lớp/vùng → mẫu “Số lớn nhất / Rổ nhiều nhất” → nhập/validate → Lưu nháp và Chơi thử. Bài rổ mẫu 2/5/3; thử cả đúng/sai, đổi sang thẻ số, khởi động lại/chơi mới. Profile và wallet trong sandbox tách khỏi hồ sơ bé. Không cần key hoặc ENV mới; không đọc ENV để chạy các headless checks.
- Checks: `node scripts/check-extreme.cjs`, `node scripts/check-extreme-exam.cjs`, `node scripts/check-practice.cjs`, `node scripts/check-lesson-loop.cjs`, `pnpm check:exam-security`; typecheck/build Game+Web. SQL tests dùng PGlite isolated; auth/ticket interfaces fixture và Phaser lifecycle stub, không chứng minh manual QA. Fixture MFA của `check:phase2` và hex colors của `check:admin-style` vẫn chưa tương thích, xem handoff plan.
- Vercel: giữ các biến đã cấu hình và cấu hình origin hiện hành, không thêm/sửa/xóa ENV cho MG-01, không cần migration riêng. Redeploy **Web và Game** để runtime revision `phase2-pinned-v4-categories` khớp, refresh preview/cached client; draft chưa có acceptance đúng revision phải chơi thử và xác nhận lại trước publish theo gate hiện có. Không sửa response/điểm của lượt đã nộp. Nếu dùng OCR worker riêng, redeploy worker để nhận schema/max heuristic mới.
- Campaign MG-01: catalog mang contentVersionId; sync/completion kiểm active published version, placement/prerequisite và ledger thưởng một lần. Practice không thưởng/unlock lặp. Stale/hidden/deleted revision bị reject; queued offline event không được chấm theo đề mới. Guest import vẫn chỉ pipeline seed, màn Admin động chưa thuộc phạm vi import; xử lý trước release full guest/offline.
- Manual gate: MG-01 `implemented-awaiting-Founder-QA`; Founder kiểm form, art/input/audio/replay và publish/đề thi thật trước MG-02. Phụ kiện trên pose think/celebrate/encourage còn thiếu rig được duyệt; giữ equippedItems, không gắn anchors closet_turn lên pose khác để giả pass. Không tự mở browser và chưa deploy production.

### MG-02 — Số bé nhất / Rổ ít nhất (02/10/2026)

Theo yêu cầu tiếp tục của Founder, mẫu min dùng cùng 03N đã có lựa chọn Tạo/Sửa/OCR review/preview. Local `/games/new` chọn “Số bé nhất / Rổ ít nhất”: rổ 2/5/3 chọn 2; để luyện rổ rỗng, đặt miền min=0, nhập 3/0/0 và đồng hạng any. Lưu nháp → Chơi thử → Chơi mới. `node scripts/check-extreme-exam.cjs --minimum` kiểm riêng SQL/preview/exam/campaign min; `check-extreme.cjs` kiểm số 0, rổ rỗng và feedback. Không thêm/sửa/xóa ENV hoặc key, không migration/dependency mới. Giữ local/Vercel hiện hành, redeploy Web/Game cùng revision `phase2-pinned-v4-categories`; worker OCR riêng cần redeploy để nhận target min. MG-01/MG-02 chưa nghiệm thu giao diện/âm thanh/phụ kiện hoặc production, các giới hạn mục MG-01 giữ nguyên.

### MG-03 — Thám tử hình ghép / 03O (02/10/2026)

Admin `/games/new` → “Thám tử hình ghép”. Form chọn quạt/lưới/nhà ngũ giác, số phần/hàng/cột,1–4 loại hình, quy ước tính vuông vào chữ nhật, góc xoay và permutation đáp án. Mẫu quạt3 phần có6 tam giác; lưới2×2 có5 vuông và9/4 chữ nhật; nhà biến thể3 có4 ngũ giác. Lưu nháp → chơi thử → thử biến thể; multi-target phải trả lời đủ mọi câu con. Edit giữ authored version cũ. OCR sơ đồ thiếu graph cần Admin biên soạn khớp family, không tự lấy ảnh đề hoặc đoán đáp án.

Ba asset mới được built-in image_gen tạo độc lập trong `apps/game/public/assets/shared/props/geometry/`, không cần API key generation mới. Không thêm/sửa/xóa ENV, dependency hoặc migration. Giữ cấu hìnhlocal/Vercel hiện hành; redeploy **Web+Game** cùng `phase2-pinned-v4-categories` (thayv2 cho MG-01/MG-02), worker OCR riêng cũng redeploy guard manual mới. Preview acceptance cũ phải chơi thử/xác nhận lại theo revision mới, không sửa điểm/lịch sử đã nộp. Checks: `node scripts/check-composite.cjs`, `node scripts/check-extreme-exam.cjs` (+`--minimum`), typecheck/build Game/Web và regressions practice/lesson/exam-security. Không mở browser tự động hoặc chạy DB migration thật; MG-01–03 vẫn pending Founder manual QA, guest-import/offline stale và rig gameplay limits vẫn mở.


**MG-04 — Kiểm kê giỏ quà /03P (02/10/2026):** đã có Tạo/Sửa/OCR review và preview Canvas cho2–3 loại, count/options/range/layout/seed; tự đánh dấu từng vật, chia trang trên điện thoại, trả lời từng ô, retry chỉ nhóm sai, replay seeded đổi count/asset/bố cục. Reuse5 sprites canonical, không generate mới. [Tạo game local](http://localhost:3000/games/new) → Kiểm kê giỏ quà → nhập thông số → Lưu nháp → Chơi thử; Chơi mới thử variant. Checks `node scripts/check-categories.cjs` và `node scripts/check-extreme-exam.cjs` (+--minimum) kiểm compiler/scene/SQL/bridge. Typecheck/build Game+Web và regressions chạy trong lượt này; Founder art/touch/audio/form/publish/assignment thật vẫn pending. MG-01–04 implemented-awaiting-Founder-QA, MG-05–07 planned.

Không thêm/sửa/xóa ENV/key, dependency hoặc migration: giữ key/cấu hìnhlocal và Vercel hiện hành, không cần lấy key mới. Khi phát hành, redeploy **Web+Game** cùng runtime `phase2-pinned-v4-categories`, worker OCR riêng cũng redeploy; acceptance cũ chơi thử/xác nhận lại. Không sửa score/lịch sử đã nộp. Guest-import/stale-offline và rig phụ kiện gameplay limits vẫn mở; Phase1 seed/Phase3 paused giữ nguyên. Chưa commit/push/deploy.


**MG-04 UI sửa theo Founder 02/10/2026:** bản hiện hành là **một rổ chứa toàn bộ vật, ba số chọn trực tiếp**. Hỏi táo rồi cà rốt/loại tiếp theo, giữ nguyên vật và vị trí. Đã bỏ bảng/ô gỗ cạnh/icon trên cùng/marker/paging/arm được mô tả trong handoff đầu. Tạo/Sửa/preview dùng scene03P và form luật mới; scoring/retry/replay/server giữ. Reuse wicker_basket canonical, không generation. Revision hiện `phase2-pinned-v5-category-basket` thayv4; phát hành cần redeploy Web+Game và worker riêng, acceptance cũ chơi thử lại. Không ENV/key/dependency/migration mới, giữ cấu hìnhlocal/Vercel và không cần lấy key mới. Founder visual/audio QA pending; chưa commit/push/deploy. `/games/new` chọn Kiểm kê giỏ quà → Chơi thử; reload preview cũ để nhận runtime mới.


**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.


**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

**MG-05 / 03Q — Tìm hình quanh mình:** bổ sung `count_life_shapes` cho Shared + Phaser scene + Admin Tạo/Sửa/OCR review/preview. Không phát sinh biến ENV hoặc secret mới; dùng nguyên cấu hình local/Vercel hiện có. Khi phát hành, redeploy Web, Game và OCR worker tách biệt (nếu đang dùng worker riêng) cùng revision `phase2-pinned-v9-life-shapes`; preview cũ cần refresh/chơi lại để nhận runtime mới. Đây là hướng dẫn triển khai khi được duyệt, không có deployment nào được thực hiện trong lượt này.

**MG-05 tinh chỉnh:** runtime mới `phase2-pinned-v9-life-shapes` bỏ icon hình minh họa và giới hạn pulse vật đúng ở 1.5× scale gốc. Khi phát hành, đồng bộ revision mới cho Web, Game và OCR worker tách riêng; preview cũ cần refresh. Không thêm ENV/key.

### MG-06 match-groups runtime
The `match_groups` mechanic (`03R`) is enabled in Admin authoring, Canvas preview, and the Game client under runtime revision `phase2-pinned-v10-match-groups`. It reuses the existing shared fruit and connector assets and needs no new environment variables, credentials, dependencies, or database migration. Build and deploy the Web and Game applications with the same runtime revision; local setup remains the existing `pnpm` workspace setup.


**MG-03 visual feedback update (03/10/2026):** correct answers now fill each counted polygon in bright teal with a dark outline, showing one shape for about 1.3 seconds before advancing. Reduced-motion mode keeps the clear sequential color display without pulsing. No assets, environment variables, dependencies, or migrations were added. Deploy the Game from the current revision; Founder visual QA remains pending.

## Phase 2 mini-game update (03/10/2026)

MG-01–07 implementations are documented in [the seven mini-game plan](docs/phases/phase-02-admin-platform/seven-new-mini-games-plan.md). MG-07 (`match_picture_sum`, screen 03S) reuses existing assets and services. No new environment variables, keys, dependencies, or database migrations are required; keep the existing local/Vercel configuration. Founder manual QA remains pending before release.

## Gameplay refactor — Rừng Số Học (03/10/2026)

The current Forest catalog has 18 placements: `nf_001`–`nf_009` original ordinary seeds, seven stations `nf_011`–`nf_017`, bus `nf_018`, and `nf_010` as the final boss. The 17 ordinary games form the random boss pool; the boss picks 10 distinct levels, so the bus may be selected. All 17 ordinary games (the nine original ordinary seeds, seven prior stations, and the bus) grant no partial reward; the initial cycle has three plays and automatically starts the next generated variant after plays one and two. Its third play opens the chest and grants 3 acorns. After that, each replay cycle also has three automatically chained plays; only play three grants 1 acorn for the whole replay cycle. Previously completed seed history and map unlocks remain; the new three-play reward cycle starts with new runs. A wrong answer repeats the same question; the first wrong answer for that question/run is retained for the mailbox. After five wrong attempts on a question, the child can tap the hint icon to reveal the answer. No numeric progress bar/counter is shown.

The boss selects ten distinct, playable, published ordinary games from the current forest map, including Admin-published games, then sorts them by map difficulty. First clear grants 30 acorns, 3 stars, and the forest badge; a completed replay grants 10 acorns and 1 star, with no additional badge. Boss selection and its active practice blueprint are persisted locally so returning to the boss continues the same selection. The boss introduction wraps its title inside the sign and shows the configured boss portrait plus the required number of themed objects (ten logs in the Forest). In each mini-game, the boss and remaining objects stay in the upper-right area while Nene remains visible in her lower companion position without overlap. The first-clear forest badge flies from the chest to the selected child avatar.

Admin game creation now stores a versioned `campaign_config` with each blueprint revision. The form defaults to three plays per ordinary cycle, 3 acorns/0 stars for the initial cycle, 1 acorn after each three-play replay cycle, immediate retry, one mailbox retry, and the five-error tapped hint; boss games use the boss preset. Admin can edit the policy and set the boss portrait asset ID, themed counter asset ID, and Vietnamese item name for each island before saving. These IDs must refer to assets registered in the shared manifest. The runtime catalog and server completion endpoint read that saved revision.

**Database rollout:** this change adds `game_level_run_completions` with its `policy_version` counter scope, `game_campaign_cycle_rewards`, `game_campaign_replay_cycles`, and `game_blueprint_versions.campaign_config` in `apps/web/src/lib/schema.sql`. Ordinary forest games enforce at least three completed plays regardless of stale Admin config; policy version 2 starts a fresh three-play cycle so runs from the previous reward policy cannot open the chest early. Admin may configure ordinary games for 3–10 plays; the boss remains separate. Before deploying Web, back up the configured database and run `pnpm db:migrate` using the project’s existing database setup. Then run `pnpm db:seed:phase2` to publish the 18 canonical forest placements into the database-backed catalog. The seed moves Forest placements to temporary unique orders inside its transaction, inserts the canonical path, and places prior Admin-authored entries after it while preserving their order and prerequisite links. Deploy Web and Game from the same source revision. No new environment variables or keys are introduced, so `.env.example` is unchanged. Database migration/seed and production deployment were not run in this task; complete them through the normal Founder release process. Typecheck passed; visual and gameplay QA still requires Founder manual review. See [the detailed plan and implementation record](docs/phases/phase-01-mvp-client/gameplay-refactor-plan-review.md).


**03S picture-sum correction (03/10/2026):** result cards are generated one per equation row, with no extra distractor cards. Authoring submission validates the total range and one-to-one matchability; revise invalid rows before saving. Runtime revision: `phase2-pinned-v12-picture-sum-parity`. No new environment variables, dependencies, or migrations. Founder manual visual/touch QA remains pending.


**03S layout correction (03/10/2026):** the equation and result columns now sit farther inside the wooden board, and connector endpoints use the same updated coordinates. Runtime revision `phase2-pinned-v14-picture-sum-layout`. No environment configuration changes, new dependencies, or migrations. Refresh preview before Founder visual QA.


**03S layout follow-up (03/10/2026):** both content columns move down and farther right inside the board; connector endpoints follow the same responsive coordinates. Refresh the preview for revision `phase2-pinned-v14-picture-sum-layout`. No new environment variables, dependencies, or migrations. Founder manual visual QA remains pending.

## Admin builder: live Canvas preview and create errors (03/10/2026)

The manual game builder now shows the Phaser preview next to the form on `/games/new` and `/games/[id]/edit`. Draft changes update the in-memory preview without saving. It uses the existing server-side `GAME_ORIGIN` value and Admin session; no additional local or Vercel environment variable or key is required. Keep the configured Game origin available from the Web Admin host, then restart local services or redeploy Web/Game together when shipping source changes.

If create returns `ADMIN_SCHEMA_OUT_OF_DATE`, apply the existing Phase 2 migration with `pnpm --filter @math-for-kids/web db:migrate` using the database already configured for that environment. If it returns `ADMIN_CATALOG_OUT_OF_SYNC`, apply the migration and then `pnpm --filter @math-for-kids/web db:seed:phase2`. For local setup, use the existing Neon connection configuration from the project's setup steps; for Vercel, run rollout against the intended database from the authorized deployment environment. These steps were not run against a live database as part of this source change.

## Google Analytics for the Phaser Game client

1. In Google Analytics open **Admin → Data streams → Web stream details** and copy the **Measurement ID** (`G-...`). It is a public client identifier, not a secret.
2. For local Game builds, add `VITE_GA_MEASUREMENT_ID=G-...` to the Game's Vite environment configuration (for example, `apps/game/.env.local`). Restart Vite after changing it. The repository's `.env.example` contains the variable name without a real ID.
3. In Vercel, add `VITE_GA_MEASUREMENT_ID` to the **Game frontend project** for the desired environments, then redeploy that project so Vite embeds it in the static build. Do not add it to the Web/server project.
4. The Game sends one `game_visit` event automatically when the app launches. No screen/gameplay events are sent.

The Game sends only `game_visit` on app launch. It does not send screen IDs, child names, profile IDs, answers, level IDs, or URL query strings; Google Signals and ad personalization are disabled. Google Analytics may still collect its standard browser/device technical signals, so disclose both the visit counter and technical data in the public privacy notice before production use. Preview sandboxes do not send analytics.

### Cập nhật dữ liệu gameplay sau sửa lỗi 03S

Các sửa giao diện/đọc lời nhắc 03N, 03Q, 03R và 03S không cần ENV mới. Để cập nhật dữ liệu màn 15 “Bếp Bánh Của Thỏ Trắng” trên catalog database đã seed trước đó, chạy `pnpm --filter @math-for-kids/web db:seed:phase2` với kết nối database của môi trường cần cập nhật, rồi deploy lại Game/Web cùng revision.

## Sửa 03M theo Founder — 04/10/2026

Xe tám cửa alpha, portrait lớn nằm sau vỏ xe; trạm có sàn đào xuống/sàn xanh lên. Kéo khách xuống trước, đưa bạn chờ vào cửa trống sau; hành khách chuyển đi cùng xe. [Contract và checklist manual](docs/phases/phase-03-grade1-expansion/03m-bus-stop-interaction.md). Canonical bus v3 +bus-stop v2 dùng cho M1/M2/M3 và B10. Refresh Canvas tại `/games/new?template=M3` để nhận asset/code mới. Giữ runtime content revision `phase3-v19-template-gallery`, không đổi schema/seed/ENV/key/service/dependency/migration. Deploy asset và client code cùng nhau theo quy trình hiện có; chưa deploy hoặc Founder QA.

## Mỹ thuật/cast 3.B — Founder manual review

Trạm03M bên trái, xe bên phải chạy ra mép phải; nền đường, bụi bánh và engine tổng hợp nhỏ có mute/pause/shutdown.10NPC mới làm hành khách đa dạng, giữ mặt qua trạm;5boss riêng mỗi đảo có4pose và bộ chọn trong B10. J3 bỏ đĩa xanh, bày bánh kem/kem/sô-cô-la trên bàn, treo3đồng hồ; mẫu ăn bánh3giờ, ăn sáng cũ dùng bánh mì-sữa. H2/thước/lịch dùng asset đúng ngữ cảnh; jumper theo chosenAvatarId.

[Report manual và audit từng nhóm](docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý), [catalog10NPC/5boss](docs/phases/phase-03-grade1-expansion/npc-island-cast.md). Typecheck/static asset metadata chỉ xác nhận source; chờ Founder art/Canvas/touch QA. Refresh Admin/Game cùng runtime `phase3-v19-template-gallery`; không migration/seed/service/dependency/ENV mới. PNG+prompt trong shared registry đi cùng client deploy theo hướng dẫn hiện có, chưa deploy. Nếu dùng form draft J3 cũ, chọn Nạp lại mẫu để xem mẫu mới; bản lưu không tự đổi dữ liệu.

## Admin chọn mini game có ảnh — 04/10/2026

`/games/new` → **Xem thư viện**: modal49card có ảnh default gameplay thật và mô tả thao tác, search/filter,3–4cột desktop/1–2cột màn nhỏ. Một iframe/Canvas tạo ảnh tuần tự cho vùng đang xem; virtual rows, WebP480×270, IndexedDB/memory80ảnh. Preview form tạm dừng khi modal mở. Source/asset/font/default thay đổi làm mất hiệu lực cache; scene được chụp lại để ảnh theo game hiện tại. [Contract/rule](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md), [manual report§10](docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#10-modal-chọn-game-có-ảnh--quy-tắc-cập-nhật-ảnh).

Runtime `phase3-v19-template-gallery`: đồng bộ Web/Game khi triển khai và build lại Game để lấy visual fingerprint mới; refresh hai ứng dụng. Dùng cấu hình preview/auth sẵn có, không thêm ENV/key/service/dependency/migration/seed. Không cần lấy key mới hay gán biến mới ở local/Vercel. Không deploy/commit/push trong lượt này. Typecheck PASS; Founder manual ảnh/Canvas/performance pending.

### Gallery loading/layout fix — 04/10/2026

Bộ tạo ảnh ngoài viewport dùng timer riêng30Hz, tắt autofocus; vẫn một Canvas và capture scene thật. Modal flex theo chiều cao, danh sách cuộn riêng, card/skeleton/footer mới; lỗi bootstrap/handshake/revision hiển thị rõ thay loading vô hạn. Cache visual fingerprint tự đổi theo source Game; runtime vẫn `phase3-v19-template-gallery`. Reload Web/Game cùng code khi manual xem. Không ENV/key/service/dependency/migration mới; không cần gán biến mới local/Vercel. [Chi tiết và checklist](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md). Typecheck PASS; Founder manual ảnh/layout pending, chưa deploy.

### Inline Canvas resume sau modal — 04/10/2026

Iframe form được gỡ khi mở thư viện và mount/handshake mới khi đóng; giữ dữ liệu form, unique request version bỏ phản hồi cũ. Phaser STOP/START chờ destroy thật, preview dùng timer riêng30Hz tĩnh/60Hz chơi thử, không autofocus. Có skeleton/timeout và Mở lại Canvas. Runtime vẫn `phase3-v19-template-gallery`; reload Admin/Game cùng code để manual kiểm. Không cấu hình/key/service/dependency/migration mới; không thêm biến local/Vercel. [Checklist](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md). Typecheck PASS; Founder Canvas/modal QA pending.

## Runtime hiện hành v20 — art H/I/K/L và cache ảnh modal

Web/Game phải cùng `phase3-v20-chibi-manipulatives`. Build lại Game để đóng gói11 canonical PNG/sidecar/manifest và visual fingerprint mới, cập nhật Web cùng code theo quy trình triển khai sẵn có; refresh cả hai khi manual review. Không ENV/key/service/dependency/migration mới, không cần lấy hoặc gán biến mới local/Vercel. Chưa deploy trong lượt này.

Đĩa/que lớn, que đo mới, lịch giấy,4toy solids và nền bãi cỏ không bàn đã gắn gameplay; trụ/nón optional Admin L1, bản cũ giữ2 loại. Gallery giữ DOM image đã decode (tối đa80) qua virtual scroll bên cạnh memory/IndexedDB; thay art/default vẫn chụp mới. [Report và checklist§11](docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#11-sửa-mỹ-thuật-hikl-và-nền-bài-học--04102026). Game/Web typecheck PASS; Founder Canvas/touch/art/cache manual pending.

## 00A About tác giả — 04/10/2026

Huy hiệu gỗ tròn không chữ, có nhân vật nằm giữa, đặt cạnh **Gia Đình** trên landing; khi bấm mở modal Canvas có nhân vật Chibi tương tác, lời giới thiệu và chỉ hiện email `trudyan141@gmail.com`. Nhân vật tự vẫy tay chào sau 1 giây khi modal mở và cũng vẫy lại khi được bấm. Tính năng dùng asset/manifest đã đóng gói cùng Game Client; **không cần key hoặc biến ENV mới** ở máy local hay Vercel. Triển khai theo luồng build/deploy game đang dùng. Sau khi cập nhật, Founder kiểm tra thủ công landing, mở/đóng modal, animation blink/wave/nhìn con trỏ, email, thu phóng và reduced-motion. Visual acceptance hiện đang chờ Founder.

### Triển khai mobile chơi ngay từ link — 04/10/2026

- Giữ nguyên host Game/API và Google OAuth hiện có. Không thêm ENV, key, dịch vụ, migration hoặc package; không cần lấy key hay gán biến mới trên local/Vercel. Không đổi callback đăng nhập trong gói này.
- Local chạy Game như hiện tại. Build phát hành giữ pipeline Vite + asset optimization + worker, manifest `/manifest.webmanifest`, worker `/sw.js` và icon Apple/192/512 phải trả file đúng. Manifest có `id: /`, `start_url: /`, `scope: /`, `display: fullscreen`; đây là ưu tiên cho app đã cài, không ép tab browser fullscreen. Identity `/` giữ tương đương start URL trước đó.
- Trong lượt AI này dùng API Vite `build({envFile:false})` để kiểm build mà không đọc `.env*`; bản này không xác nhận cấu hình OAuth/API production. Khi Founder phát hành bằng cấu hình hiện có, dùng domain HTTPS thực tế. HTTP qua IP LAN không đại diện cho cài PWA, Clipboard hoặc service worker trên điện thoại.
- Không force worker mới chiếm quyền giữa lượt chơi. Sau deploy được Founder cho phép, đóng các cửa sổ game cũ rồi mở lại để kiểm bản mới; không yêu cầu xóa IndexedDB/localStorage của bé. Không cache `/api/*` hay cookie đăng nhập.
- Nút **MỞ RỘNG MÀN HÌNH** ở landing/Gia đình/tạm dừng; xoay dọc khi trợ giúp đang mở vẫn đọc được. iPhone Safari: menu Trang → Ẩn thanh công cụ (một số phiên bản qua ba chấm). Zalo/Messenger: mở browser ngoài theo menu ứng dụng hoặc dùng sao chép link. Không tự chuyển browser.
- **LƯU GAME** là lựa chọn chủ động, không chặn chơi. Android chỉ hiện THÊM GAME khi có install event; nếu chưa có thì hướng dẫn menu. iPhone hướng dẫn Chia sẻ → Thêm vào Màn hình chính → mở biểu tượng, không giả lập nút tự cài. Đăng nhập lại bằng cùng tài khoản nếu khác ngữ cảnh lưu trữ; QA đồng bộ còn pending.
- Founder manual: mở link → xoay → Chơi; thoát fullscreen rồi chạm không bị ép lại; Safari ẩn/hiện toolbar; kéo thả không lệch; help đóng về cùng câu; auth quay về đúng hồ sơ; app cũ/new worker; gallery ảnh mới. Chi tiết và kết quả check ở [bàn giao](docs/phases/mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026).

**Mobile fullscreen — sửa 04/10/2026:** Trang trợ giúp giữ nút TOÀN MÀN HÌNH khi chưa fullscreen/standalone, kể cả Safari thiếu API. Máy hỗ trợ gọi API trực tiếp trong pointerup; iPhone không hỗ trợ chuyển sang hướng dẫn Thêm vào Màn hình chính và nói rõ giới hạn. Đã fullscreen/standalone vẫn có Sao chép link. Không đổi ENV, key hay cấu hình local/Vercel; Founder kiểm Safari iPhone thật pending.


## Thư viện ảnh game tự lưu và batch (04/10/2026)

- Không cần export/import ảnh thủ công. Web đọc `/api/admin/games/template-images`; Canvas ẩn tự chụp phần thiếu và upload. Nút **Tạo lại toàn bộ ảnh** gọi `/api/admin/games/template-images/rebuild`, backend lưu job và nhận WebP từng mẫu. `/rebuild/status` kiểm file đã lưu; notification trong khung Admin hiện server-confirmed completion, kể cả modal đóng.
- Reuse private R2 bucket đã dùng cho documents. Nếu chưa có: Founder tự tạo bucket tại Cloudflare R2, tạo API token có quyền đọc/ghi bucket, lấy Account ID ở dashboard; tự gán `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` vào cấu hình local Web và Web Vercel (Preview/Production phù hợp) theo phần R2 hiện có, rồi restart/redeploy Web. Không thêm biến mới và không đưa key vào Game/VITE_*. AI không đọc `.env*` hoặc in giá trị key. Gallery upload qua Web backend, không cần CORS upload từ browser trực tiếp sang R2.
- Prefix ảnh `template-gallery/v1/` tách khỏi tài liệu `phase2/`. Không đặt lifecycle xóa tài liệu tạm lên toàn bucket làm mất gallery. Mỗi source revision/generation có URL riêng; image response có Admin auth, `private, max-age=31536000, immutable`; index/job/status có `no-store`.
- Development chưa có R2 tự lưu thư mục `.cache/template-gallery/` dưới cwd Web (thông thường `apps/web/.cache/template-gallery/`), đã gitignore. Vercel production không dùng disk tạm làm lưu trữ bền vững: thiếu R2 thì modal dùng IndexedDB/cache, nút rebuild báo chưa có kho chung.
- Next Web và Vite Game dùng chung source fingerprint; restart server Web sau sửa Next config, restart Game nếu cần. Khi phát hành, build/deploy cả hai từ cùng source/runtime. Không migration/seed/dependency mới. Lần đầu sau cập nhật revision phải capture ảnh mới; đây là render thật trong tab ứng dụng, không worker headless chạy độc lập khi tab đóng.
- Batch tiếp tục khi modal đóng và khi điều hướng trong Admin; đóng toàn tab thì dừng Canvas, vào Admin lại resume phần thiếu từ server. Không cần giữ modal mở và không cần mở browser riêng. Chỉ server xác nhận đủ file thì hiện thông báo **đã tạo lại ảnh cho X/X game**; lỗi/thiếu không báo thành công.
- Kiểm source: `pnpm check:template-gallery`, Web/Game typecheck. Founder manual: mở thư viện lần đầu để tự lưu → mở lại không chụp nếu đủ ảnh → tạo lại toàn bộ khi đang filter vẫn đủ catalog → đóng modal vẫn có tiến độ/notification → reload tab resume → sửa source/default rồi thấy ảnh mới → lỗi R2 không spinner vô hạn. Actual R2/ảnh/performance pending cho tới kiểm thực tế.

Chi tiết và quy tắc AI thêm/sửa game: [hợp đồng gallery](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server).

**Gallery compact cards 04/10/2026:** Reload Admin để nhận card tự cao theo nội dung và virtual row đo height thực tế. Không thay ENV/key/service/migration, không cần gán biến mới local/Vercel hoặc tạo lại thumbnail vì gameplay không đổi. Web typecheck PASS; Founder kiểm layout/scroll/resize/mobile pending.

**Gallery WebP-only — Founder 04/10/2026:** Card chỉ tải WebP đã lưu; bỏ fallback vẽ/chụp từng ảnh khi mở/scroll/mount hoặc kho lỗi/thiếu. Chỉ nút tạo lại toàn bộ/resume backend batch chưa xong chạy Canvas. Sau server confirm, đọc lại index; modal hiển thị **Kho WebP** cùng location/prefix và số file đúng phiên bản. R2 dùng prefix `template-gallery/v1/<revision>/<generation>/`; dev chưa có R2 lưu `.cache/template-gallery/` dưới cwd Web. Không thay ENV/key/local/Vercel configuration. Source revision đổi có thể khiến bộ ảnh trước không còn hiện hành; không dùng ảnh cũ hoặc tự capture thay thế. Kiểm logic gallery PASS; actual R2/ảnh/manual QA pending.


## Làng Phép Cộng — compiler/revision dự thảo, 04/10/2026

Tuyến chính giữ12 trạm illustrated v2. Bản v3 chuẩn bị hai đáp án cho hai chuyến, bảo toàn blueprint v2/legacy và lựa chọn boss đủ7 kiểu; chưa kích hoạt renderer/art còn dang dở. Chạy `pnpm check:addition-village` để kiểm12 placement,6000 biến thể,500 boss seed và attempt validator theo revision. Không cần ENV mới, key mới hay thay cấu hình local/Vercel cho gói này. Xem [handoff Phase3](docs/phases/phase-03-grade1-expansion/README.md). Thỏ nhận giỏ vẫn là draft lỗi viền; tích hợp gameplay, ảnh gallery và Founder manual QA còn pending.

**Gallery revision/R2 — sửa 04/10/2026:** R2 có ảnh khác revision không có nghĩa upload thất bại. Local gallery APIs dùng fingerprint live source thay compile snapshot của từng route; browser nhận backend revision, Canvas evidence vẫn validate trước lưu. Production server giữ build fingerprint. Counter kho cập nhật từ server progress; lỗi revision tách lỗi storage. Sau đổi Next config, restart Web/Game local và reload Admin; các file R2 cũ được giữ. Không đổi ENV/key hoặc cần nhập lại cấu hình R2. `pnpm check:template-gallery` PASS; full49current batch/manual QA pending.

### Dọn WebP thư viện game (04/10/2026)

Admin tự gọi backend cleanup khi mở, sau batch hoàn tất và mỗi giờ khi đang mở. Backend giữ bộ hiện tại đủ ảnh + một bộ dự phòng, bảo vệ batch đang chạy và các generation mới trong 24 giờ; chỉ xóa WebP dư đúng prefix `template-gallery/v1/`. Nếu revision hiện tại chưa có bộ đầy đủ thì chưa xóa. Không cần ENV mới; R2 token hiện có cần Object Read & Write trên bucket (bao gồm delete), cấu hình local/Vercel dùng cùng các biến R2 đang có. Đóng Admin không có lịch chạy độc lập; mở lại sẽ tiếp tục. Web báo số ảnh/dung lượng đã xóa từ server. Metadata pointer nhỏ được giữ. Chi tiết tại [contract gallery](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md#dọn-kho-ảnh-tự-động--founder-04102026).

## Form ra đề trực quan cho 49 mẫu — 04/10/2026

`/games/new` và `/games/[id]/edit` dùng cùng form dành cho giáo viên: phép tính xếp theo biểu thức (đáp án tự tính), dropdown tiếng Việt cho hình/bối cảnh hợp lệ, ô chọn trực tiếp cho bảng số/mô hình, hàng nhập cho vật/độ dài/trạm xe và từng câu trong thử thách 10 câu. Không hiện JSON, schema/version, seed, mã asset hay tham số không dùng ở màn hiện tại; các giá trị nội bộ và metadata của bản đã lưu được giữ khi sửa. Trang Edit có đủ ba câu của thử thách cũ; hai trang dùng chung trường dữ liệu.

Sửa lỗi preview của dãy số/cộng/trừ/so sánh/story/boss: `LessonSession` nhận blueprint phải giữ screen mapping từ compiler, không gán screenId rỗng. Preview báo lỗi khởi tạo thay vì xác nhận đang chạy trên màn fallback.

A06/S05 hai phép tính dùng ba vùng ngang riêng: khay lấy thêm bên trái, xe/bàn giữa chứa số hiện tại, giỏ bên phải chỉ nhận vật đã bớt/tặng. Props thu nhỏ giữ tỉ lệ, không đè nhau; dấu tính/bước và lời đọc liên kết thao tác với biểu thức. Giữ blueprint và phiên bản v2/v3 đã lưu; không tự kích hoạt tuyến v3. Reuse canonical assets, không tạo/cắt mockup.

Kiểm tra: `pnpm check:teacher-forms` render cả 49 form trong Node, compile default, kiểm lesson sessions/đáp án, chỉnh biểu thức/token/tuần/trạm/boss và metadata; kiểm 6.094 cấu hình hai phép tính cùng các bước chuyển vật. `pnpm check:template-gallery` và Web/Game typecheck PASS. Không browser/ENV/DB/R2 thật trong kiểm tra. Fingerprint source Game/shared-types tự làm hết hiệu lực bộ ảnh gallery cũ; batch hiện có cần chụp lại đủ canonical catalog. **Ảnh WebP thực tế, Canvas/mobile/touch/voice và Founder manual QA pending.**

Không thêm ENV/key/service/dependency/migration. Local và Vercel dùng cấu hình hiện có; phát hành đồng bộ Web/Game khi được Founder cho phép.


## Làng Phép Cộng12 trạm — runtime v3,04/10/2026

Đã kích hoạt12 trạm gồm11 gameplay tương tác và Boss10 vòng/7 kiểu. Hai chuyến có hai lần điền tổng, giữ vật thể; có ba bối cảnh vườn–chợ–tiệc, map với node số theo Rừng (bỏ icon/landmark theo phản hồi05/10), reveal3giây mây/khóa/cửa, retry theo legacy/v2/v3 và kiểm boss phía server. Các ghi chú compiler/revision dự thảo trước đó là lịch sử. [Bàn giao + checklist Founder](docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md).

Kiểm `pnpm check:addition-village`, Game/Web typecheck và `pnpm check:template-gallery`. Game local `http://localhost:5174`; Admin `http://localhost:3000/games/new`. Gallery49 ảnh tự mất hiệu lực theo fingerprint; Founder dùng **Tạo lại toàn bộ ảnh**, đợi server xác nhận đầy đủ rồi kiểm hình. Chưa tự chụp ảnh/browser test; Canvas/mobile/audio/alpha/perspective/path seam còn manual QA. Không đổi18 blueprint Rừng, không đọc ENV hoặc commit/push/deploy.

Không ENV/key/dependency/migration mới, không phải lấy hoặc gán key mới ở local/Vercel; giữ hướng dẫn cấu hình hiện có. Khi được yêu cầu phát hành, deploy Game cùng shared PNG/manifest và Web/shared compiler cùng revision. Asset PNG giữ nguyên đầu ra image generator; metadata frame không sửa pixel.

Làng Cộng 05/10/2026: av_008/av_015 ghép thân xe và bánh rời theo shared registry để quay bánh sau mỗi chuyến; giữ cart legacy. Bàn bánh có action thỏ bưng/đặt hai khay; nơ và cánh cổng reuse canonical, reduced motion bỏ chuyển động. Không ENV/dependency/migration mới; alpha và Canvas/manual gallery QA vẫn pending, xem bàn giao runtime12 trạm.

Sửa theo ảnh Founder05/10/2026: map Cộng bỏ rổ/xe/cổng trang trí và icon hoạt động trên node; màn đá dành vùng riêng cho phép tính, ghi đáp án trên bệ cuối; màn thu hoạch cho kéo từng quả bất kỳ. Không ENV/dependency/migration mới. Gallery visual revision đổi,49 ảnh cần batch chụp lại; Founder Canvas/manual QA sau fix pending.

Overview theo Founder 05/10/2026: Rừng và Làng Cộng đứng yên; sao xoay/lấp lánh và hào quang động chỉ ở đảo có bé. Bỏ cửa nhỏ overlay khi mở Cộng và sau reveal. Không thêm ENV/key/dependency/migration; local/Vercel dùng cấu hình hiện có. Gallery fingerprint đổi theo source; ảnh mới và Canvas Founder manual QA pending.

## Chơi tiếp đúng vị trí — Founder 05/10/2026

Nút Chơi tiếp tại hồ sơ chọn đúng `childId`, truyền region của hồ sơ và đánh dấu resume cho WorldMap. Resume ưu tiên `currentLevel` đã lưu hơn cache node/scroll; không lấy `world-map-region` chung của phiên hay vị trí hồ sơ khác. Với profile cũ lệch world/level, ID `av_*` xác định Làng Cộng, `nf_*` xác định Rừng. Vị trí đảo/node được lưu vào roster local và đồng bộ profile khi vào/rời đường đi hoặc chọn node; node bị xóa/khóa vẫn fallback an toàn theo catalog. Overview đặt bé/sao ở đảo vừa dừng, không mặc định đảo cao nhất đã mở.

Bỏ rổ trang trí cạnh đá cuối của av_001/A02; không tạo hay sửa ảnh. `node scripts/check-campaign-resume.cjs` kiểm handler Chơi tiếp, hai hồ sơ, cache sai, persist và cold reload bằng adapter đã PASS; Game typecheck, Addition và gallery contract PASS. Canvas và ảnh gameplay/gallery mới chờ Founder manual QA. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.


## 03B — Đá sỏi nhiều ô trống (05/10/2026)

Admin chọn nhiều vị trí “?” trong mẫu `number-line`: ít nhất 1, tối đa tổng số đá trừ 1 (dãy 2–20 số liên tiếp, 0–99). Bé ghép từ trái sang phải; mỗi ô có bộ 3 đáp án, đúng thì giữ số đã ghép và nhân vật nhảy tới trước ô tiếp theo, đủ ô mới kết thúc. Dãy ngắn căn giữa màn; dãy dài giữ kéo/cuộn và tự đưa ô đang làm vào vùng nhìn. Chơi lại version2 giữ số ô trống và thay số/vị trí theo seed; retry giữ ID của từng ô. Mẫu một ô cũ giữ ID `:answer` và đáp án đã cấu hình. Reuse `number_stone`, `forest_stream`, glyph và action của `chosenAvatarId`; không thêm asset hoặc ENV.

Runtime `phase3-v22-multi-stone`; source fingerprint làm mất hiệu lực ảnh gallery cũ, mẫu trực tiếp bị ảnh hưởng `number-line`. Giữ batch/resume/repair/retention. Chưa mở browser/capture/upload ảnh thật: Founder manual QA và WebP mới pending; dùng **Thử lại ảnh** trên card hoặc **Tạo lại toàn bộ ảnh** trong Admin.

Triển khai đồng bộ Web/Game/worker để runtime kiểm tra và preview khớp revision; không cần key mới, không cần đổi biến local/Vercel hay migration. Local Game đang có server ở http://localhost:5174; mở Admin → mẫu Tìm số còn thiếu → chọn nhiều ô → preview để kiểm drag/tap, resize, ít/nhiều đá và reduced motion.

## Chuyển đảo bằng bé và Nene — Founder 05/10/2026

Trên overview, chạm đảo đã mở: bé đúng avatar đã chọn và Nene rời đảo đang đứng, cùng nhảy theo cung sang chân đảo đích, đáp nhẹ rồi mới mở đường đi. Chọn lại đảo hiện tại nhảy tại chỗ. Landmark giữ nguyên vị trí, không dùng cả đảo làm đối tượng nhảy/xoay khi đảo đích chưa có nhân vật. Hai actor tạm chuyển vào layer overview để bay giữa hai group; giữ kích thước và identity, gắn về group đích sau khi đáp. Bấm liên tiếp bị chặn trong chuyến nhảy; resize cập nhật điểm đáp, callback cũ sau shutdown không chuyển cảnh. Reduced motion đặt hai nhân vật sang đích và vào đường đi ngay. Reuse sprite canonical hiện có, không cần asset mới.

`node scripts/check-campaign-resume.cjs` kiểm handler thật qua adapter: hai actor cùng nhảy, landmark đứng yên, tap lặp, resize, nhảy tại chỗ, reduced motion và shutdown. Typecheck PASS; Canvas/âm thanh và ảnh gallery thật vẫn chờ Founder manual QA. Source đổi làm visual fingerprint gallery đổi; giữ workflow Thử lại ảnh/Tạo lại toàn bộ ảnh hiện hành. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình sẵn có.

## Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

Theo hai ảnh Founder, thẻ số kéo vào ô đáp án dùng canonical `number_tile` giống Màn 03E, không dùng nút CTA dài. ArithmeticAdventureBoard áp dụng cho thu hoạch, thiếu số, cân bằng, bánh, hai chuyến, picnic/festival và các biến thể/historical board dùng chung; thẻ đáp án màn nhảy đá giữ hình viên đá (Founder đính chính 05/10/2026). Thẻ số/dấu cao và rộng 145px, chữ nằm giữa; thẻ biểu thức dài dùng ô vuông 235px để đủ nội dung. Không thay đổi đáp án/gesture/chấm điểm. NumberLineScene/03B giữ viên đá ở cả khay đáp án và trên suối (đã khôi phục sau khi áp dụng ô gỗ quá rộng). CompareBalanceScene/03C đổi thẻ dấu thành ô vuông và ô nhận thành `number_socket`. MissingNumberScene/03E đã đúng asset vuông như hình 1. Rà các gesture còn lại: quả/giỏ, trứng, hành khách, hình khối và thẻ lịch là vật thể/nội dung thao tác riêng; không chuyển chúng thành thẻ số. Thẻ nối dây và nút chỉ chạm không thuộc thay đổi kéo số vào ô.

Reuse asset thật trong shared registry, không sinh ảnh mới. Game typecheck và `pnpm check:addition-village` PASS, gồm cold-cache preload và kiểm thẻ đáp án vuông trên các board Arithmetic hiện hành/lịch sử. `pnpm check:template-gallery` FAIL tại `scripts/check-template-gallery.cjs:171`: assertion tìm nút `Thử lại ảnh one` trong picker, ngoài các scene sửa ở lượt này. Chưa sửa picker trong gói này. Visual fingerprint đổi; các mẫu Arithmetic A02–A06/board boss dùng chung và 03B/03C cần ảnh gameplay mới theo gallery contract; ảnh đã invalidate nhưng capture/Founder manual Canvas QA vẫn pending. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.


### Đồng bộ đá ghép Qua suối tới vườn — Founder 05/10/2026

`arithmeticAdventure.ts` (av_001, các preset A02/S02 và blueprint dùng activity `stones`): đá đích chưa ghép hiện “?” với cùng viền nâu/cỡ hiển thị theo số trên đá. Khi đáp án đúng được chấp nhận, ẩn và khóa đúng thẻ/đá đáp án đã dùng khỏi khay trước animation nhảy; thay “?” bằng số đúng trên đá đích. Hai đáp án còn lại giữ nguyên; sai hoặc thả ngoài không mất đáp án. Luồng feedback chung áp dụng cả drag, chạm chọn–chạm đích, bàn phím và reduced motion. Reuse asset hiện có, không tạo art hoặc thêm ENV.

`pnpm check:addition-village` và `pnpm typecheck` PASS; adapter bổ sung kiểm dấu hỏi trước/sau ghép, đáp án sai giữ khay và chỉ đáp án đúng biến mất. Visual fingerprint tự invalidation ảnh gallery theo source; mẫu A02/S02 bị ảnh hưởng trực tiếp, giữ batch/resume/repair/retention. Chưa có quyền browser nên không capture/upload WebP mới: Founder manual Canvas/mobile và ảnh gallery pending, dùng **Thử lại ảnh** trên card hoặc full batch theo contract.

Build/deploy Game và Web đồng bộ visual revision để gallery nhận source mới; không cần key mới, không đổi cấu hình local/Vercel.

Đính chính theo Founder 05/10/2026: khôi phục đáp án viên đá trong NumberLineScene/03B của Rừng và activity stones/A02 của Làng Cộng, gồm các bản lịch sử dùng chung renderer. Chỉ các màn điền vào ô dùng thẻ gỗ vuông. Reuse number_stone idle, giữ thao tác và các fix phép tính/số trên bệ; không sinh ảnh mới. Game typecheck và check:addition-village PASS, kiểm thêm không có number_tile trong đáp án đá. Gallery contract vẫn FAIL assertion cardRetry tại dòng 171, như trước lượt sửa; ảnh mới và Founder Canvas QA pending. Không ENV/key/dependency/migration mới, local/Vercel giữ cấu hình hiện có.

## Tỉ lệ nhân vật overview — Founder 05/10/2026

Đã bỏ ép sprite bé thành 105×140 và Nene thành 70×70. Overview dùng cùng helper foot-anchor của đường đi cho avatar, scale đều theo chiều cao hiển thị 140px; Nene wave dùng content frame canonical và scale đều theo chiều cao 70px, origin tại chân. Giữ nguyên ảnh gốc, identity, vị trí đứng và cơ chế nhảy giữa đảo; khi đáp scale trở về tỉ lệ gốc. Không sinh/sửa pixel ảnh.

Game typecheck và `node scripts/check-campaign-resume.cjs` PASS; adapter gọi createAvailableIsland thật kiểm scaleX=scaleY cho cả ba avatar và Nene, cùng regression chuyển đảo/resume. Gallery contract vẫn FAIL assertion cardRetry ở dòng171 như trước; visual fingerprint đổi, ảnh gameplay/gallery mới và Founder Canvas QA pending. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình sẵn có.

## Một rổ trước/sau cho av_005 — Founder 05/10/2026

Trạm Giỏ quà của thỏ / activity missing cộng thiếu số hạng giờ chỉ dùng một rổ: ban đầu có số quả đã biết bên trái, dừng khoảng 1 giây; cùng rổ chuyển sang phải rồi thêm từng quả đến kết quả. Mẫu 3 → 4 → 5, bé điền 2 vào `3 + □ = 5`. Bỏ rổ kết quả thứ hai, khay tiếp liệu và NPC đứng cạnh ở board này; không đổi bài balance hoặc trừ thiếu số. Chạm rổ xem lại; redraw khi sai/resize giữ trạng thái cuối. Đáp án chỉ khóa trong diễn biến, sau đó mọi lựa chọn được chấm bình thường; không còn gate buộc số đã kéo tay trùng lựa chọn. Reduced motion bỏ chuyển động, hiện kết quả và mở đáp án. Thoại compiler mô tả rõ cùng một rổ trước/sau và cách xem lại. Reuse PNG canonical, không tạo asset mới.

Game typecheck và check:addition-village PASS; adapter kiểm số ban đầu/kết quả, đúng một rổ, không nhận đáp án giữa animation, mở cả lựa chọn đúng/sai sau animation, redraw không tự lặp intro và chạm replay. Chưa kiểm Canvas/audio thật. Visual fingerprint đổi cho mẫu thiếu số Arithmetic A03/av_005 và consumer legacy dùng chung; ảnh mới chờ Founder manual QA/capture. Gallery contract đang FAIL cardRetry dòng171 đã ghi ở lượt trước; không thay picker trong gói này. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

## Ô nhận phép toán bàn bánh — Founder 05/10/2026

Chỉ activity recipe (màn bàn bánh): ô nhận tăng từ 112px lên 280px, vùng hit cũng 280×280 trước responsive hit expansion; thẻ phép toán vuông 235px vừa vùng nội dung trong khung, có padding. Sau đáp án đúng, hiện phép toán đã chọn ở hàng trên và `= kết quả` ở hàng dưới (ví dụ 1+1 / =2); sai giữ ô trống. Các màn khác giữ kích thước ô nhận 112px. Reuse number_socket, glyph và math_signs; không tạo ảnh mới.

Game typecheck và check:addition-village PASS, có kiểm riêng kích thước recipe/không đổi ô màn khác, sai không điền, đúng hiện biểu thức và số kết quả. Canvas mobile/desktop và ảnh gallery mới chờ Founder manual QA; fingerprint tự invalidate mẫu recipe/A04 và consumer dùng chung. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## Thu gọn ô bàn bánh — Founder 05/10/2026

Chỉ recipe: thẻ phép toán từ 235 xuống 200px, ô nhận từ 280 xuống 220px và đưa tâm lên y=295. Mép dưới ô nhận ở y=405, trước mép trên hộp mở y=410, giúp thấy nắp hộp giữa bàn. Chữ phép toán giảm từ 48 xuống 40px, dấu từ 40 xuống 34px; bố trí số tại ±48 để có padding. Feedback trong ô vẫn hai hàng: phép toán và kết quả, chữ kết quả 42px. Các màn khác giữ thông số cũ; hitbox vẫn mở rộng theo tỉ lệ canvas, không thu theo ảnh cho nhỏ hơn contract.

Typecheck Game, check:addition-village và check:template-gallery PASS. Adapter kiểm thẻ/ô nhận chỉ recipe thu nhỏ, ô nhận không che nắp hộp và feedback vẫn hiện kết quả. Canvas mobile/desktop và ảnh gallery mới chờ Founder manual QA/capture; visual fingerprint tự đổi. Không asset mới, ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## Giao giỏ: phép toán đủ và táo trên khay — Founder 05/10/2026

Chỉ activity delivery/av_010 và consumer cùng board: mỗi đơn hiển thị `a + b = ?` từ đầu. Khi giao đúng, thay dấu hỏi bằng tổng, ví dụ `4 + 3 = 7`. Giỏ đến khay rồi fade/co nhẹ biến mất; tách fruit khỏi giỏ, hạ từng quả và thu về 48px để nằm trên bề mặt khay. Trạng thái cuối và redraw/đơn tiếp theo chỉ có táo trên khay, không dựng lại rổ đã giao. Giữ số lượng, hai thứ tự giao, sai không đổi đơn, NPC vẫy và reduced motion (đặt táo thẳng lên khay, bỏ rổ ngay). Reuse asset/frame, không sinh ảnh mới.

Game typecheck, Addition và gallery contract PASS. Adapter kiểm dấu hỏi trước giao, phép toán sau giao, sai không complete, rổ bị hủy, đủ quả đúng vùng khay và redraw giữ trạng thái với cả normal/reduced motion. Canvas/audio thật và ảnh gallery mới pending Founder manual QA; visual fingerprint invalidate mẫu delivery/A04/av_010. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## So tổng trên đĩa cân và giữ đáp án trong ô — Founder 05/10/2026

Activity compare/av_012: tăng pan từ 175 lên 290px theo đúng tỉ lệ asset, treo đĩa tại cán y=505. Hai nhóm ứng với mỗi biểu thức đặt trong lòng đĩa tại x±58, tối đa 3 quả/hàng, token36px; đặt quả gần mặt đĩa thay vì pile tọa độ giỏ khiến táo nằm trên cán. Kéo dấu đúng thì ô nhận hiện dấu >/< / =; toàn pan group mang cả hai nhóm khi nghiêng. Cân được nới chân để phù hợp đĩa, giữ data/scoring.

Rà các ô nhận: Arithmetic giữ số/biểu thức và nay bổ sung dấu/operator; shared Phase3 token number_socket đánh dấu để phản hồi số/dấu tại đúng tọa độ sau đáp án đúng (grid, ô thiếu toán, so biểu thức), weekday hiện tên ngày trong ô; spatial-position đặt táo tại ô đúng, shape-sort giữ hình trong ô. MissingNumber/03E và CompareBalance/03C vốn điền tại gesture đã được thêm hold; FriendlyBoss ô so sánh cũng hiện dấu. Các ô nhận này giữ feedback ít nhất1100ms qua FeedbackSequence trước next question, kể cả reduced motion; vòng animation còn đang chạy vẫn tham gia gate hữu hạn. Sai không tự điền đáp án đúng. Không đổi backdrop/tokens vật lý khác, không sinh ảnh mới.

Game typecheck, Addition và gallery contract PASS. Adapter kiểm hai nhóm/tổng số quả trong pan, bounds không nằm trên cán, dấu hiện trong ô; handler shared Phase3 kiểm số/operator/dấu và hold trước chuyển lượt. Canvas mobile/desktop, âm thanh và ảnh gallery mới chờ Founder manual QA. Visual fingerprint invalidate các mẫu Arithmetic compare/A05, shared ô toán/grid, 03C/03E/boss và spatial/calendar liên quan; chưa capture ảnh mới. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

## Hai nhóm trên xe và giỏ trước/sau vượt 10 — Founder 05/10/2026

- `av_008` và xe hai chuyến `av_015`: khay 1 giữ số hạng đầu, khay 2 chứa toàn bộ quả kéo thêm. Thả lên khay 1 vẫn snap vào khay 2; không lấp khay 1 theo tổng. Resize/sai giữ hai nhóm, xe vẫn chạy và bánh xe quay sau đúng.
- `av_014`: cùng một giỏ lúc đầu → sau khi thêm, như `av_005`; tổng 11–20, không cân/khay mười/giỏ thứ hai. Chạm xem lại; đáp án đúng hiện trong ô trước lượt mới. Quả xếp hàng trực tiếp, không tạo asset mới.
- Admin `phase3-fields.tsx` đổi tên lựa chọn/mô tả minh họa. Compiler chung đổi lời hướng dẫn. Giữ activity/ID/schema/đề và cách chấm, không migration hoặc biến ENV mới; preview Tạo/Sửa dùng cùng runtime.
- Visual fingerprint tự đổi theo Game/shared source: ảnh cũ trong thư viện mất hiệu lực (fingerprint toàn catalog). Mẫu trực tiếp ảnh hưởng A03 với `missing`/`balance`/xe và A06 xe; Founder dùng Thử lại ảnh hoặc Tạo lại toàn bộ ảnh để lưu ảnh Canvas mới. Chưa chụp Canvas/kiểm ảnh thật trong phiên AI vì không được tự mở browser.
- Verification: Game/Web typecheck, `check:addition-village` (6.000 replay, 500 boss, drop nhầm khay, giữ hai nhóm, giỏ trước/sau vượt 10, reduced-motion và cold-cache), `check:template-gallery` PASS. Canvas/touch/audio/ảnh gallery mới còn pending Founder manual QA.

## Căn ô táo trên xe ở lượt tiếp theo — Founder 05/10/2026

Sửa `cartFruitPoint`/`cartPile`: táo luôn cao 35px, cùng tâm hàng/cột như khay bên phải. Nhóm ban đầu vượt 10 có khay mười bổ sung phía trên cùng nhóm: 11 = 10 ở khay chính + 1 ở khay bổ sung; nhóm kéo thêm vẫn riêng bên phải. Không thu nhỏ táo hoặc nhét ba hàng vào khay hai hàng. Vùng thả nhận cả khay bổ sung. Admin cập nhật mô tả; cấu hình/đáp án/schema giữ nguyên, không thêm ENV hoặc asset. Regression kiểm 11/14/18 quả, tâm ô, kích thước, số lượng và drop nhầm khay. Visual fingerprint tự invalid ảnh cũ; mẫu xe A03/A06 và ảnh mới trong gallery còn pending Founder manual Canvas QA, chưa tự browser capture.

## Hai cách chơi hai bước trong Admin — review Founder 05/10/2026

Giữ `av_015`/A06 mặc định hai lượt cộng làm quen, hai đáp án (`journeyVersion:3`); không đổi node sang biểu thức đầy đủ hoặc đổi revision đã chơi. Thẻ đánh dấu lượt 1/2 reuse `number_tile` gỗ 64px, thay `number_stone`; không sinh art mới. Admin A06 — Biểu thức hai phép tính và S05 — Trừ qua hai bước có trường Cách chơi hai bước: làm quen hai lượt cộng hoặc biểu thức đầy đủ (`journeyVersion:2`). Chế độ đầy đủ cho sửa độc lập cả hai dấu ++/--/+-/-+, kiểm lượng trung gian/kết quả 0–20; chỉ trả lời kết quả cuối. Preview/Tạo/Sửa/OCR dùng cùng form/runtime.

Xe biểu thức đầy đủ chỉ có khay trái và xe, không có rổ phải; phép trừ đưa quả về khay trái. Fruit là con của container đồ đựng, chuyển hệ tọa độ khi snap, nên táo nằm trên xe và chạy cùng xe trong feedback. Không đổi layout picnic/tiệc nhận quà. Compiler lời hướng dẫn tương ứng; gallery mô tả A06/S05 đồng bộ. Tests chạy kéo thật qua input adapter cả bốn dấu, kiểm số quả cuối, parenting/chuyển động xe, kết quả trong ô và marker gỗ. Không biến ENV, asset mới, migration hoặc Git writes. Visual fingerprint toàn Game invalid ảnh cũ; actual Canvas/ảnh A06/S05 mới và touch/audio vẫn pending Founder manual QA, không tự browser capture.

**Verification lượt review mới:** Game/Web typecheck, `check:addition-village`, `check:template-gallery`, `check:teacher-forms` PASS. Form regression kiểm đổi chế độ, sửa hai dấu, lưu payload và giữ metadata; 6.094 hành trình hai phép tính qua model. Canvas/thumbnail thực tế chưa nghiệm thu.

## Đồng bộ 12 trạm Làng Cộng vào Kho game Admin — Founder 05/10/2026

**Chỉ đạo mới thay phương án chỉ nhập nháp:** 12 trạm đang test được chuyển thành revision CMS xuất bản, giữ đúng ID/thứ tự/payload/prompt/đáp án/star thresholds/campaign/boss. Catalog client lấy `GET /api/learning/catalog?regionId=addition_village` từ DB; chuyển đảo/resize/boss dùng catalog này. DB trống/lỗi không trả catalog source Cộng; offline chỉ dùng snapshot Admin đã xuất bản từng tải về. Revision lịch sử legacy/v2/v3 vẫn dùng để chấm/retry các lượt cũ; các revision CMS đã tải được giữ trong cache phiên và local storage.

Bootstrap transaction/advisory lock nhập game thiếu, chỉ promote draft do importer tạo nếu payload/tên/prompt/campaign nguyên vẹn; không ghi đè author edits, hidden/deleted hoặc revision đã xuất bản, không phục hồi placement bị Admin xóa. Tạo placement cho các game mới/promote. Curriculum supplement vẫn unverified, không tuyên bố đối chiếu SGK. Endpoint Kho game sau author guard hoặc lần tải catalog Cộng đầu tiên chạy migration đã được Founder yêu cầu. Sau đó Admin sửa/tạo revision/preview/publish theo flow hiện có, API nạp active published revision; bản draft không lên map.

**Evidence local 05/10:** request HTTP thật đến API trên localhost:3000 trả `source:database`, 12 level `published`, revision `av_<ID>_cms_import_v3`. Đối chiếu cả 12 payload, tên/prompt, thứ tự, đáp án, star thresholds và campaign PASS. Mock migration kiểm promotion draft nguyên vẹn, giữ edited/hidden/deleted/published, không trùng revision/placement và rollback. Không đọc ENV hoặc mở browser. Lệnh regression: `pnpm --filter @math-for-kids/web exec tsx ../../scripts/check-addition-admin-catalog.ts` (đối chiếu response lưu `/tmp/math-addition-catalog.json` từ API thật).

**UI A06 / av_016, av_018 (và lượt boss dùng cảnh này):** bỏ thú bưng giỏ và hai khay trên nguồn bên trái; chỉ rổ lớn chứa đúng lô quả. Kéo nguyên rổ lên bàn, nghiêng/đổ từng quả rồi rổ rỗng trở lại bên trái. Hai nhóm trên bàn giữ đúng toán hạng: 9+3 → khay trái9, khay phải3; quá10 dùng khay phụ cùng phía cho đúng nhóm, không gom tổng thành10+2. Preview Admin và client dùng cùng renderer. Visual fingerprint invalid ảnh cũ; ảnh mới A06 và Canvas/touch/audio thực tế còn pending Founder manual QA.

Local/Vercel reuse DB/auth/storage hiện có, không ENV/key/dependency/schema mới. Deploy/restart Web và Game cùng source, tải lại trang; Kho game lọc Lớp1/Làng Phép Cộng/Đã xuất bản để sửa từng mã `av_...`. Rule mới trong AGENTS§20/router/navigator: mọi lần tạo/sửa game phải kiểm và đồng bộ Admin trước, preview/runtime/gallery cùng lượt. Typecheck và regression không thay nghiệm thu mỹ thuật.

## Sửa kẹt chuyển đảo và tải catalog — Founder 05/10/2026

Nguyên nhân kẹt: path chưa có catalog/actor nhưng `startPathIdle` gọi `heroBody.add/setScale` trước reveal, khiến chuyển đảo dừng tại overview. Guard actor/pathPose giữ đường chuyển view hoạt động cả lúc dữ liệu trống; màn chờ/thử lại không tạo node từ source Cộng.

Client đọc snapshot Admin đã publish (memory/local storage) ngay khi dựng đường đi; cache memory30s, stale snapshot được revalidate nền và callback cập nhật map khi revision mới về. Prefetch catalog Cộng tại overview, dedupe request theo region và timeout8s. Rừng trước đây dựng seed ngay rồi tải API nên có vẻ nhanh hơn; cache publish giúp Cộng tránh phải chờ lại mỗi lần vào. API rỗng thật cập nhật cache rỗng, không phục hồi trạm hidden/deleted từ source. Không ENV/key/schema/dependency mới. Deploy Game cùng Web hiện có, tải lại trang.

Evidence: HTTP API Cộng local200 khoảng0,47s; không phải đo tải PNG/browser. `check-campaign-resume.cjs` kiểm idle lúc chưa có actor, cached-first, single-flight, fresh revision callback và timeout (timer8s rút ngắn trong mock). Typecheck PASS. Founder manual click island/cold cache/ảnh/Canvas pending; gallery visual fingerprint tự invalidation, không tự browser capture.

Kiểm rộng `check:performance` còn lỗi harness scene-handoff cũ thiếu `document.body` (không phải browser/runtime evidence); không tuyên bố toàn suite performance PASS. Không đổi runtime/harness counting không liên quan. Regression riêng catalog/chuyển đảo và gallery PASS.

## Luồng tải đảo và chọn vùng Admin — Founder 05/10/2026

Rừng có game đã xuất bản trong Admin; đường khởi tạo seed MVP trong client là cơ chế dựng nhanh kế thừa, không có nghĩa nội dung Rừng không thuộc Admin. Làng Cộng hiện prefetch catalog tại overview và dựng ngay từ snapshot Admin đã tải (memory/local storage), revalidate nền30s, single-flight theo vùng, timeout8s. Lần đầu không có snapshot cần API một lần; hiển thị chờ/thử lại, không truy cập actor chưa tạo. Đảo mới tuân thủ cùng flow Admin-publish → snapshot → render nhanh → đồng bộ nền theo AGENTS§21, không tạo catalog client độc lập. API trả rỗng phải bỏ trạm, hidden/deleted không phục hồi từ source; giữ revision cũ riêng cho retry.

Lỗi form manual ghi Làng Phép Cộng “chưa mở”: vùng seed còn `is_active=false`; importer trước đây DO NOTHING với vùng có sẵn và early-return khi đủ12 game nên không sửa cờ. Helper sửa cờ vùng Cộng khi có placement xuất bản; migration upsert và API curriculum dùng cùng helper. Không đổi payload/revision hoặc mở các đảo còn lại, không bỏ unlock của bé. Admin refresh form để nạp curriculum mới, chọn Lớp1/Làng Phép Cộng.

Không ENV/key/schema mới, dùng DB hiện có; deploy Web và Game cùng source. HTTP catalog thật sau sửa trả200/12 published; regression metadata hoạt động chỉ khi có published placement, preserve games/revisions PASS. Tạo/Sửa/OCR và ảnh Canvas thật còn Founder manual QA; không mở browser hoặc đọc ENV.

## Hotfix fade bản đồ — 05/10/2026

Cập nhật Game cùng source hiện hành; local reload Game để bỏ scene đang kẹt từ code cũ. Catalog đồng bộ đợi fade xong mới rebuild trạm; resize chốt fade, deadline750ms phục hồi input nếu tween bị destroy. Không thay dữ liệu Admin/revision hay thêm ENV/key/schema; local/Vercel giữ cấu hình hiện có, không cần lấy/gán key mới. Kiểm `node scripts/check-campaign-resume.cjs` và `pnpm typecheck`; Founder manual kiểm chuyển đảo qua đường đi, quay lại và resize.

**Map riêng theo đảo — 05/10/2026:** Node/bảng tên/font/hit area đồng nhất; đường đi và bước nhảy được phép khác theo vùng. Làng Phép Cộng dùng bước ngang290px, cao độ riêng và đuôi cuộn300px; vào đảo/resize/revalidate lấy đúng `regionId`. Reuse assets và catalog Admin hiện có; không thêm/sửa ENV hoặc key local/Vercel. Deploy Game theo quy trình hiện có rồi tải lại trang. Kiểm tra bằng `pnpm --filter @math-for-kids/game typecheck`, `pnpm check:addition-village`, `pnpm check:template-gallery`; Founder manual QA path/scroll/hop/resize còn pending.

**Sửa touch giả lập mobile — 05/10/2026:** Phaser mặc định phát hiện touch một lần lúc boot. Bật DevTools mobile sau khi trang khởi động desktop có thể không có touch listeners, trong khi điện thoại thật đã có touch từ boot. `gameConfig.input` bật cả mouse và touch capture từ đầu; canvas dùng `touch-action:none` để browser không chiếm thao tác kéo. Dùng cùng config cho client/preview Admin; không đổi blueprint/revision/placement, ENV, key hay dependencies. Local/Vercel deploy Game theo quy trình hiện có rồi reload một lần để nhận config mới; sau đó đổi desktop/mobile không cần khởi tạo lại input. Founder manual QA kéo hai chiều, chạm node, mouse desktop và điện thoại thật còn pending; không tự browser test/capture.

**Verification touch giả lập:** `node scripts/check-touch-emulation.cjs`, Game typecheck, campaign/map regression và `pnpm check:template-gallery` PASS. Test sử dụng TouchManager thật của Phaser với boot desktop không có touch, rồi gửi touch sau boot; xác nhận listeners/capture và mouse vẫn bật. Không phải browser/manual evidence. Không đổi visual/default game; chưa tạo hoặc duyệt ảnh gallery mới.

## Asset mũi tên chuyển vật — 05/10/2026

Phát hành source Game/Web cùng asset `apps/game/public/assets/shared/props/game/fruit-transfer-arrow-v1.png` và manifest; Admin preview nạp cùng renderer như client. Local reload Game/Admin; Vercel dùng quy trình build hiện có. Không lấy/gán thêm key, không ENV/dependency/schema/migration mới. Sau cập nhật, A06/S05 và mẫu chuyển vật có ảnh cũ cần Thử lại ảnh/Tạo lại toàn bộ ảnh theo contract server. Regression: check:addition-village, check:teacher-forms, check:template-gallery và typecheck. Actual Canvas/touch/ảnh mới pending Founder; không tự browser capture.

## Review số lượng trên mũi tên — Founder 05/10/2026

A06/S05 chế độ biểu thức đầy đủ (`journeyVersion:2`, gồm ++/--/+-/-+) hiện số lượng của phép tính đang thao tác trước tokenAsset, phía trên mũi tên. Ví dụ2+3+4: giữ3 bên trái dâu trong cả lượt đầu; sau quả thứ3 hạ vào xe, cụm số/dâu/mũi tên fade out180ms rồi hiện cụm4 của lượt sau220ms. Khi hoàn tất lượt cuối, ẩn cue và mở lựa chọn đáp án. Hướng mũi tên vẫn theo cộng/trừ; không hiển thị số bước hoặc giảm số yêu cầu theo từng quả. Reduced motion chuyển trạng thái trực tiếp. Reuse number glyphs, fruit_transfer_arrow và tokenAsset canonical; giữ khoảng cách số/quả, không đè biểu thức/props.

Client và Admin preview dùng chung ArithmeticAdventureBoard; giữ payload/compiler/default/đáp án/revision/placement hiện có (bao gồm av_015 mặc định hai lượt làm quen). Source visual revision invalidate ảnh gallery A06/S05 và các mẫu dùng transferCue; ảnh mới/Canvas/touch/resize còn Founder manual QA pending, không tự browser capture. Không thêm ENV/key/schema/dependency; local/Vercel deploy Game và Web theo flow hiện hành, refresh preview/client.

## Popup chinh phục đảo — 05/10/2026

Bản sửa iPhone cùng ngày nhận boss theo placement/policy Admin, bao gồm `review_manifest`/`03GPlus`. Cần cập nhật bundle game để thiết bị nhận fix; không cần thay ENV, migration, dữ liệu/revision Admin hoặc xóa cache tiến độ. Chạy thêm `node scripts/check-profile-roster.cjs` và `node scripts/check-profile-sync.cjs` để kiểm tách hồ sơ. Kiểm manual trên một bạn chưa hoàn thành boss; một bạn khác trong cùng tài khoản đã pass không được làm mất popup của bạn này. Hồ sơ đã hoàn thành từ trước vẫn không chúc lại khi replay.

Build Game/Web cùng source, đưa ba PNG panel/forest-clap/lion-clap, shared manifest và shared/audio/sfx/island-clear-v1.wav vào deployment Game. API catalog thêm gradeLevel từ cột Admin hiện có, không migration. Không ENV/key/dependency/service mới: local và Vercel giữ cấu hình hiện hành, không cần lấy/gán thêm key. Local reload Game sau cập nhật.

Kiểm `node scripts/check-island-celebration.cjs`, `pnpm typecheck`, `pnpm check:addition-village`, `node scripts/check-campaign-resume.cjs`, `pnpm check:template-gallery`. Milestone claim ở local storage theo child/lớp/region và firstCompletion lấy từ tiến độ; không xóa lịch sử bé hoặc marker để kiểm replay. Founder dùng hồ sơ mới/chưa hoàn thành boss để manual kiểm lần đầu, rồi replay để kiểm không hiện nữa. Gallery runtime fingerprint invalidates khi source/manifest đổi; tạo lại ảnh theo contract server, chưa capture trong phiên AI. Audio bị chặn/tắt không ngăn CTA.

## Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

Mở rộng cấu hình Admin A03 (Phép cộng thiếu số) và S03 (Phép trừ thiếu số), giữ mặc định một bước. Trường **Số bước của bài thiếu số** cho chọn Một bước/Hai bước. Hai bước dùng cùng màn03EPlus, `adventureVersion:2`, `mode:two_ops`, `activity:missing`, `journeyVersion:2`, `a/b/c/op1/op2/answerSlot`; không thêm catalog client hoặc instance tự publish. Admin chọn độc lập hai dấu ++/--/+-/-+ và đúng một ô trống ở a, b, c hoặc kết quả. Kết quả trung gian và cuối phải là số nguyên0–20; compiler tính đáp án, giữ metadata khi Tạo/Sửa/OCR manual review/preview/lưu. Chuyển về một bước đổi ôc vềb. Không đổi blueprint/revision/placement đã publish của av_005/av_014 hoặc dữ liệu Founder đã test. Khi Founder chọn cấu hình mới và lưu/publish trong Admin, client nhận immutable revision qua flow hiện có.

**Bé chơi:** thấy biểu thức hai phép tính với một ô trống. Một giỏ ở giữa hiện lượng đầu, giữ800ms; từng quả thêm rơi vào giỏ hoặc từng quả lấy ra bay lên và fade350ms. Giữ kết quả bước đầu500ms rồi minh họa bước thứ hai; sau cùng giữ lượng cuối và mở trả lời. Không hiện lời hướng dẫn chứa giá trị của ô trống. Chạm giỏ xem lại cả hai bước; khóa trả lời trong animation, sai sau khi xem xong vẫn được chấm bình thường. Wrong answer/resize giữ trạng thái đã xem; reduced motion hiện lượng cuối trực tiếp. Bước có lượng0 vẫn chuyển hữu hạn; shutdown kiểm board/scene sống.

**Art và parity:** reuse wicker_basket, tree_apple/berry/carrot/life_square_cookie, number_glyphs/math_signs/number_socket/number_tile và background canonical; không asset gap, không trích ảnh mockup. Preview Admin và client cùng ArithmeticAdventureBoard/compiler, practice giữ hai dấu và vị trí thiếu số; validator dùng cùng compileContent. Gallery mô tả A03/S03 cập nhật; visual fingerprint invalidation cho renderer chung. Actual A03/S03 thumbnail generation và Canvas/touch/audio/mobile/resize chưa kiểm, Founder manual QA pending; không tự browser capture.

**Local/Vercel:** không ENV/key/schema/migration/dependency mới; deploy Game/Web theo flow hiện có rồi refresh Admin/client. Trong Admin chọn A03/S03 → Hai bước → nhập ba số, hai dấu và ô trống → preview → lưu revision/publish theo quyền hiện có. Mẫu một bước và revision cũ giữ tương thích.

**Fix bấm đáp án một lần — Founder 05/10/2026:** Thẻ đáp án ArithmeticAdventureBoard trước đây chỉ chọn thẻ khi tap và chờ tap ô trống; gây cảm giác đơ ở9−□+2=7. Thẻ đáp án nay tap một lần gửi vào luồng chấm, giữ canAnswer/animation gate và kéo thả; pointerout hủy tap, release không có press không nộp lại. Thao tác chọn/chuyển quả vẫn giữ riêng. Preview Admin/client cùng runtime; không đổi blueprint/revision/placement/đáp án, ENV/key. Visual fingerprint invalidation; ảnh gallery và Canvas thực tế Founder QA pending, không browser capture. Deploy Game/Web theo flow hiện có, reload preview để nhận code mới.

## Đăng xuất / đổi Google trong game — 05/10/2026

Bản đồ → Cài đặt (bánh răng) → **ĐĂNG XUẤT** → màn Google → chọn tài khoản khác hoặc thêm tài khoản ở Google. POST Better Auth `/api/auth/sign-out` phải xác nhận thành công trước khi chuyển guest; giữ hồ sơ và bài chưa sync theo từng gia đình. Sign-in yêu cầu bộ chọn account; auth request có timeout 12s. Không gộp hai Google vào cùng gia đình. [Handoff và Founder QA](docs/reports/family-account-switch-2026-10-05.md).

Không thêm ENV, key, service, dependency hay migration. Local giữ Vite `/api` proxy; Vercel Game giữ same-origin rewrite hiện có. Dùng cấu hình Google OAuth/Neon/Better Auth đã hướng dẫn, không cần lấy key mới; không đặt secret vào Game. Redeploy Game để nhận thay đổi, Web API `/api/auth/sign-out` đã thuộc Better Auth route hiện có. Kiểm `pnpm check:family-account`, Game typecheck và gallery contract; Google/mobile/logout thật cùng ảnh gallery sau fingerprint mới vẫn Founder manual QA pending.

## iPhone 12: quay lại chọn bạn / vùng màn hình — 05/10/2026

Founder báo quay từ bản đồ về danh sách bạn đã lưu bị đơ. Source có resize handler gọi scene.restart cho mỗi resize, trong khi viewport Safari có thể phát nhiều resize/scroll và ScaleManager.refresh. Đã bỏ restart ở nhánh roster, giữ nguyên sprites trong một container và chỉ cập nhật nền, vị trí nút đóng chuẩn và dịch roster theo tâm khi logical width thay đổi. Không preload/copy snapshot/restart vì resize, không đổi profiles/rewards/Admin content. Regression phát300 resize và width1920→2240→1920 kiểm không restart/không thay container. Đây là khắc phục nguy cơ có evidence source; chưa chứng minh toàn bộ nguyên nhân máy đơ trên iPhone thật.

Full màn hình: game hiện FIT trong vùng visualViewport trừ safe-area để tránh notch/home gesture. Thanh Safari và khoảng trống do tỉ lệ Canvas là hai việc khác nhau; chưa có ảnh mobile/version iOS để xác nhận phần Founder gặp. Manifest/meta đã hỗ trợ Home Screen web app; iPhone mở Safari → Chia sẻ → Thêm vào Màn hình chính → bật Mở dưới dạng ứng dụng web nếu có → mở icon và xoay ngang. Nút MỞ RỘNG MÀN HÌNH hiện có hướng dẫn này. Không ép fullscreen API khi không được browser hỗ trợ, không bỏ safe-area hoặc stretch/crop game tùy tiện. [Apple hướng dẫn](https://support.apple.com/en-lamr/guide/iphone/iphea86e5236/ios). Không sửa scale chung trong lượt này khi thiếu ảnh actual; kiểm thử mobile display capability/viewport hiện có, Founder thực tế pending.

Founder QA: back từ path/overview→danh sách bạn, lặp10 lần, chạm Chơi tiếp/Thêm bạn, xoay và ẩn/hiện thanh Safari; đối chiếu mở Safari vs Home Screen. Nếu còn đơ, cần trace/tình trạng tab trên thiết bị; không kết luận test mock đã sửa toàn bộ máy. Game typecheck/character-selection/mobile-display/gallery kiểm bằng script, ảnh gallery thật pending theo fingerprint source mới. Không ENV mới, không migration, không Git/deploy.

### iPhone12 PWA — bản sửa sau khi Founder làm rõ05/10/2026

Founder đã dùng PWA; viền đen còn xuất hiện và đơ sau chơi lâu→quay chọn bạn. Đã thêm full-bleed visualViewport cho PWA ngang (Safari tab/portrait giữ safe-area cũ), preload roster theo avatar đã lưu và trim unused textures trước preload với explicit keep keys. Giữ FIT/asset identity/dữ liệu; kiểm typecheck, character/mobile/performance/gallery PASS; actual iPhone memory/FPS/nút quanh notch và gallery QA pending. Chi tiết tại `docs/reports/iphone12-character-return-2026-10-05.md`. Không ENV/key/schema/dependency mới; deploy Game cùng source hiện tại, Web/config local/Vercel giữ nguyên. Không claim bản production đã đổi khi chưa deploy.
