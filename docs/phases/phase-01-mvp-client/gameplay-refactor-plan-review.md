# Kế hoạch review — mở rộng Rừng Số và refactor vòng chơi

**Ngày:** 03/10/2026
**Trạng thái:** Plan gốc ngày 03/10 đã được triển khai; bổ sung Founder 04/10 thêm game xe buýt `nf_018` vào Forest ngay trước boss. Source seed đã cập nhật; DB catalog rollout và Founder manual QA đang chờ.
**Phạm vi:** Thiết kế lại nội dung/chính sách gameplay Rừng Số Lớp 1, chơi lại có tiến độ, thưởng và boss.

> Phiên Codex này không có API tạo Antigravity Interactive Artifact Plan native (`RequestFeedback: true`, `UserFacing: true`). File Markdown này là bản review trong workspace, không phải thẻ Plan native và không có nút duyệt/inline comment của Antigravity.

## 1. Tóm tắt đề xuất

1. Bổ sung 7 trạm mini-game ban đầu và game xe buýt `nf_018` vào hành trình Rừng Số, lấy chất liệu cơ chế MG-01–07 đã đặc tả cho Admin làm đầu vào tái sử dụng. Mỗi trạm có tên, bối cảnh và mục tiêu kể chuyện riêng; lời dẫn biến nhiệm vụ toán thành việc giúp bạn bè trong rừng.
2. Giữ nguyên 10 ID seed cũ nhưng đặt `nf_010` ở vai trò boss cuối; chèn 8 trạm thường (7 trạm duyệt ban đầu và xe buýt `nf_018`) sau 9 seed thường `nf_001`–`nf_009` và trước boss. Xếp theo độ khó phù hợp trẻ Lớp 1; MG-03 đếm hình ghép là trạm mới cuối cùng trước boss. Mỗi trạm có 3 lượt chơi với nội dung/biến thể mới. Chỉ sau lượt thứ ba mới mở rương thưởng.
3. Dùng lại hành động “Chơi lại” hiện tại để sinh lượt kế tiếp; không hiển thị bộ đếm tiến độ. Khi đủ ba lượt, kết quả cuối mở rương; không cho mở rương sớm qua điều hướng hoặc tải lại.
4. Boss cuối Rừng Số chuyển từ 3 câu cố định thành 10 mini-game được chọn ngẫu nhiên từ các game trong map, không lặp level và trình bày theo độ khó tăng dần. Boss lần đầu thưởng 30 sồi + 3 sao + huy chương; boss replay thưởng 10 sồi + 1 sao, không huy chương.
5. Chuẩn hóa reward config: toàn bộ 17 mini-game thường trên map, gồm 9 seed thường cũ, 7 trạm ban đầu và xe buýt, nhận tổng 3 sồi sau khi hoàn tất đủ 3 lượt và không có sao. Boss dùng cấu hình riêng lần đầu/replay. Reward là cấu hình theo loại nội dung, không rải số thưởng trong scene.

## 2. Nguồn hiện trạng đã đối chiếu

- Phase 1 README ghi Phase 1 DONE ngày 01/10/2026; yêu cầu thêm trạm và thay vòng thưởng là thay đổi phạm vi sau nghiệm thu.
- `screen-inventory.md` ghi nhận 10 ID seed ban đầu; `nf_010` giữ ID boss cũ và hiện điều phối mười lượt; 03D là template bổ trợ, không phải seed thứ 11.
- `seven-new-mini-games-plan.md` định nghĩa MG-01–07 cho Admin Phase 2, ghi rõ không tự thêm chúng vào 10 seed Phase 1. MG-01–07 đã implementation source nhưng còn chờ Founder manual QA. Đề xuất này tái sử dụng khái niệm/cơ chế, không mặc định rằng các game đã được duyệt để gắn vào map.
- Reward lịch sử của campaign thường là 30 sồi/3 sao ở lần hoàn thành đầu; chính sách này sẽ được thay cho toàn bộ mini-game thường trên map bằng 3 sồi sau ba lượt và không có sao. Replay practice phần lớn không thưởng. Có nhánh retry câu sai cấp 5 sồi và quest riêng cấp 60 sồi; cần rà soát tính tương thích khi triển khai, không âm thầm xóa chúng.
- `FriendlyBossScene` hiện dựng ba chướng ngại/câu; Victory và ledger xử lý kết quả/reward theo level/run. Thay boss thành 10 vòng ảnh hưởng scene orchestration, trạng thái lưu, tiến trình và kiểm chứng thưởng server.

## 3. Bảy trạm mới trong phương án gốc và thứ tự độ khó

Các cốt truyện/thứ tự dưới đây được Founder duyệt; thứ tự map tăng dần độ khó.

| Thứ tự | Cơ chế nguồn | Câu chuyện cho bé | Nhiệm vụ toán trong truyện | Lý do xếp độ khó |
|---|---|---|---|---|
| 1 | MG-04: kiểm kê nhiều nhóm | **Giỏ picnic của Sóc Nâu** — Sóc cần chuẩn bị trái cây cho buổi picnic | Đếm từng nhóm đồ vật và chọn số lượng tương ứng | Nhận diện/đếm trực tiếp, ít suy luận |
| 2 | MG-05: tìm hình quanh mình | **Ngôi nhà của bạn Rùa** — tìm đồ vật có hình tròn, vuông quanh nhà | Phân loại hình dạng rồi đếm | Thêm bước phân loại trước khi đếm |
| 3 | MG-01: chọn nhiều nhất | **Thu hoạch vườn Táo** — tìm giỏ đầy nhất giúp bác Gấu | So sánh 3–4 nhóm hoặc thẻ số để tìm lớn nhất | So sánh nhiều đại lượng |
| 4 | MG-02: chọn ít nhất | **Giải cứu dòng suối** — chọn giỏ nhẹ nhất để bè không chìm | Tìm ít nhất/bé nhất trong nhiều nhóm | Cùng so sánh nhưng cần phân biệt mục tiêu min/max |
| 5 | MG-06: nối nhóm với số | **Chuyến thư của Chim Sẻ** — ghép mỗi đàn/giỏ với thẻ số đúng | Ghép nhiều nhóm với số, tránh ghép trùng | Nhiều cặp và duy trì chú ý |
| 6 | MG-07: nối tổng bằng hình | **Bếp bánh của Thỏ Trắng** — ghép hai khay bánh với tổng số bánh | Tính tổng từ hai nhóm hình và nối kết quả | Có phép tính và ghép nhiều đáp án |
| 7 | MG-03: đếm hình ghép | **Cổng bí mật của Cú Mèo** — đếm các hình ẩn để mở cổng | Đếm hình ghép theo family/loại hình đã kiểm chứng | Suy luận hình học, nhiều hình ẩn/chồng lồng |

**Nguyên tắc kể chuyện:** mỗi mini-game có một mục tiêu trong thế giới, nhân vật bé đã chọn là người giúp giải quyết tình huống, Nene/NPC hướng dẫn bằng lời thoại ngắn tiếng Việt. Tránh lời dẫn kiểu “hãy làm phép toán”; nội dung toán vẫn rõ qua vật thể, thao tác và phản hồi. Giữ quy tắc Canvas/asset hiện có, không dùng mockup làm asset.

**Art/assets:** Rùa và Cú Mèo trong bảng chỉ là ví dụ kể chuyện, không bắt buộc phải xuất hiện trong game và không phải lý do tự tạo asset cho hai con vật này. Với từng mini-game, trước hết kiểm kê asset canonical và tái sử dụng những asset phù hợp. Nếu một vật thể/NPC/đạo cụ thực sự cần cho gameplay mà chưa có asset phù hợp, tạo mới độc lập theo Chibi Storybook hiện hành của project: tỷ lệ chibi 1:2 khi là nhân vật, viền nâu sô-cô-la `#5C3D2E` dày 3–4 px, màu pastel ấm, đổ bóng matte nhẹ, nền alpha trong suốt, không chữ/không UI/không 3D. Đăng ký canonical `assetId`, prompt sidecar và provenance; tạo đúng pose/action mà cảnh sử dụng. Không crop/trích ảnh mockup.

**Quyết định gốc 03/10:** đặt 7 trạm mới sau 9 seed thường và trước boss; MG-03 đứng cuối nhóm đó. Bổ sung Founder 04/10 đặt xe buýt `nf_018` sau nhóm này và trước boss. Giữ nguyên ID của 10 seed cũ; `nf_010` tiếp tục là boss.

## 4. Luồng 3 lượt và mở rương

### Luồng đã chốt

1. Bé vào một trạm mới; tiến độ nội bộ bắt đầu ở lượt đầu tiên. Không vẽ thanh progress hay con số kiểu `0/3`.
2. Trong mỗi lượt, bé xử lý lần lượt các câu. Nếu sai, giữ nguyên câu hiện tại và cho bé làm lại ngay; không chuyển câu/lượt cho đến khi câu được giải quyết đúng. Ghi câu sai vào Hộp thư tối đa một entry cho cùng một câu trong cùng một lượt chơi; Hộp thư cho phép làm lại câu đó thêm một lần.
3. Đếm số lần trả lời sai riêng cho mỗi câu. Sau 5 lần sai cùng câu, mới hiện một icon gợi ý bấm được; chỉ khi bé bấm icon mới xem được đáp án/lời giải ngắn. Trước lần sai thứ năm không hiện icon này. Sau khi xem gợi ý, bé vẫn làm lại câu hiện tại để hoàn tất lượt.
4. Hoàn tất lượt thứ nhất hoặc thứ hai: lưu blueprint/seed và tự động chuyển thẳng sang lượt kế với biến thể mới; không chen màn chúc mừng/rương trung gian. Rương còn đóng. Câu chuyện/cảnh phản hồi kín đáo, không dùng chỉ báo tiến độ riêng.
5. Hoàn tất đủ cả ba lượt: tổng kết trạm, trao thưởng theo cấu hình, mở rương một lần và ghi nhận completion.
6. Sau chu kỳ đầu, nút Chơi lại bắt đầu chu kỳ replay mới gồm ba lượt. Hai lượt đầu tự chuyển sang biến thể kế tiếp; sau lượt thứ ba trao tổng cộng 1 sồi cho chu kỳ replay đó.

### Quy tắc tiến độ cần chốt

- Đã chốt: “3 lần” nghĩa là ba lượt hoàn thành hợp lệ, không phải ba lần bấm nút; bỏ dở/thoát không tiêu hao lượt.
- Mỗi lượt phải có blueprint/seed riêng và lưu bền vững qua reload/offline; không lặp nguyên đề có chủ ý trong cùng chuỗi.
- Sai câu nào thì làm lại ngay câu đó cho đến khi đúng; cùng một câu trong một lượt chỉ lưu một lần vào Hộp thư để có một lượt làm lại bổ sung. Sau 5 lần sai cùng câu mới hiện icon gợi ý có thể bấm để xem đáp án.
- Rương và phần thưởng phải idempotent: hoàn tất/đồng bộ lặp lại không thể cấp trùng; server phải xác minh 3 completion proofs.
- Không thêm thanh progress, số đếm lượt hoặc widget tiến độ riêng trên map/HUD. Dùng tín hiệu diegetic kín đáo trong cảnh/câu chuyện để thể hiện kết quả từng lượt; bé vẫn chỉ thấy mình đang giúp nhân vật. Node chỉ được đánh dấu hoàn tất và mở node kế tiếp sau khi đủ điều kiện.

## 5. Boss 10 vòng

- Tập nguồn: mini-game khả dụng trong map tại thời điểm vào boss. Không chọn boss để tránh đệ quy; danh sách eligible cần snapshot theo phiên.
- Lấy ngẫu nhiên 10 level thường khác nhau từ catalog Rừng Số hiện hành (gồm game Admin đã xuất bản và có renderer), sau đó sắp theo thứ tự độ khó trên map. Không lặp level; lưu snapshot danh sách đã chọn cho phiên boss. Nếu có dưới 10 game khả dụng, không bắt đầu boss và đưa bé về map an toàn.
- Mỗi vòng dùng mechanic adapter hiện có, cùng giao diện kết quả nhất quán. Không hiện thanh tiến độ kiểu dashboard; màn mở đầu và góc giao diện trong mỗi vòng dùng số prop theo chủ đề (Rừng Số: khúc gỗ) để bé hiểu thử thách cần hoàn thành bao nhiêu lượt. Hiển thị boss theo asset cấu hình của đảo, không hardcode Thần Rừng cho mọi đảo; phản hồi câu chuyện kín đáo theo từng lượt, không dùng ngôn ngữ chiến đấu.
- Lưu snapshot danh sách level/seed/độ khó để tiếp tục đúng vòng khi reload/offline; không reroll để né câu khó.
- Boss trao 30 sồi + 3 sao + huy chương khi hoàn tất lần đầu cả 10 vòng; hoàn tất boss replay trao 10 sồi + 1 sao, không huy chương.

## 6. Ma trận thưởng đã chốt

| Nội dung | Mặc định lần đầu | Mặc định chơi lại | Sao/huy chương | Rương |
|---|---:|---:|---|---|
| 7 trạm mới thường trên map | **0 sồi ở từng lượt; hoàn tất đủ 3 lượt mới cấp tổng cộng 3 sồi** | Mỗi chu kỳ replay gồm 3 lượt; sau lượt thứ ba trao tổng cộng **1 sồi/chu kỳ** | **Không có sao** | Chỉ mở sau đủ 3 lượt đầu |
| 9 seed thường cũ (`nf_001`–`nf_009`) | Áp dụng chính sách map thường mới: **0 sồi từng lượt; tổng 3 sồi sau khi hoàn tất đủ 3 lượt** | Mỗi chu kỳ replay gồm 3 lượt; sau lượt thứ ba trao tổng cộng **1 sồi/chu kỳ** | **Không có sao** | Chỉ mở sau đủ 3 lượt đầu |
| Boss Rừng | 30 sồi khi hoàn thành đủ 10 vòng lần đầu | **10 sồi + 1 sao**, không huy chương | **3 sao + huy chương** lần đầu; replay thêm 1 sao, không huy chương | Mở khi hoàn thành đủ 10 vòng; huy chương chỉ lần đầu |
| Retry câu sai / quest | Giữ mức 5/60 sồi và điều kiện hiện hữu | Không đổi | Theo policy hiện hữu | Không đổi |

**Đã chốt theo góp ý Founder:** toàn bộ 17 mini-game thường trên map (9 seed thường cũ + 7 trạm ban đầu + xe buýt) không trả sồi theo từng lượt; hoàn thành đủ ba lượt mới trao tổng cộng 3 sồi và không trao sao. `nf_010` là boss riêng: lần đầu nhận 30 sồi + 3 sao + huy chương; replay nhận 10 sồi + 1 sao, không huy chương. Phần thưởng phải được cấp idempotent và chỉ sau điều kiện hoàn tất tương ứng.

## 7. Kiến trúc refactor dự kiến sau khi duyệt

1. **Data/catalog:** thêm 7 records có `levelId`, `mechanicType`, `difficultyRank`, narrative copy, blueprint constraints và `rewardConfig`; không tạo scene riêng cho mỗi câu nếu mechanic adapter dùng chung được.
2. **Map/progression:** mở rộng ordered level records, path/culling và unlock dependency. Bảo toàn seed ID, history và progress cũ; migration rõ ràng nếu có thứ tự/map topology mới.
3. **Play-session orchestration:** descriptor chuỗi 3 lượt chứa child, level, mode, run IDs, seeds, generator/template versions, attempt index, snapshot, per-question wrong count và completion proofs. Sai câu phải ở lại câu đó đến khi trả lời đúng; đáp án chỉ được lộ sau lần sai thứ 5. Resume khôi phục đúng lượt/câu/boss round và RNG snapshot.
4. **Gameplay/result:** sau lượt 1 và 2 tự động mở biến thể kế tiếp, không hiện VictoryScene/rương trung gian; sau lượt 3 mới hiện rương và trao thưởng. Không để VictoryScene cấp thưởng từng lượt theo logic campaign cũ.
5. **Boss composition:** boss controller chọn/snapshot 10 vòng, điều phối các mechanic adapter, difficulty order, resume, final reward và badge.
6. **Rewards/ledger/API:** chuyển số thưởng thành cấu hình có schema/version; toàn bộ 17 mini-game thường trên map trao 3 sồi sau đủ 3 lượt và không có sao, boss có lần đầu/replay reward riêng. Lưu một entry mỗi câu/lượt vào Hộp thư và một retry bổ sung; lưu số lần sai để mở icon gợi ý sau lần thứ 5, đáp án chỉ hiện khi bé bấm icon. Cập nhật client/server cùng nguồn xác minh, idempotency keys và tương thích lịch sử; không tin số thưởng gửi từ client.
7. **Admin game-creation defaults:** khi Admin chọn một trong các mini-game này để tạo game, form được điền sẵn default gameplay/reward phù hợp; Admin có thể chỉnh các thông số của game đang tạo trước khi lưu/publish. Defaults phải là cấu hình có version trong catalog/schema, không hardcode riêng ở UI. Tối thiểu gồm số lượt 3, phần thưởng tổng 3 sồi sau đủ 3 lượt, 0 sao cho game thường; retry ngay câu sai, lưu Hộp thư tối đa một lần/câu/lượt với một lần làm lại bổ sung; ngưỡng gợi ý 5 lần sai và icon bấm để xem đáp án. Boss có preset riêng: 10 level khác nhau xếp tăng độ khó; first-clear 30 sồi/3 sao/huy chương, replay 10 sồi/1 sao/không huy chương. Preview và runtime phải lấy đúng giá trị đã chỉnh trong draft; validator/server xác minh cùng config.
8. **Docs đồng bộ sau khi được duyệt:** cập nhật `docs/MASTER_PLAN.md`, `docs/FULL_SCREEN_FLOW.md`, `docs/phases/README.md`, Phase 1 `README.md`, `screen-inventory.md`, `03-client-ui-animation.md`, Phase 2 `seven-new-mini-games-plan.md` và Admin create/edit/preview contracts, package practice/reward liên quan, `README.md` gốc và nếu phạm vi kiến trúc/tính năng thay đổi thì `SETUP_AND_DEPLOYMENT.md` + `.env.example` (chỉ khi có thay đổi ENV; dự kiến không cần ENV mới). Phân biệt rõ default dùng cho Admin-authored content và instances trong Forest campaign.

## 8. Trình tự triển khai sau phê duyệt

1. Chốt quyết định/phạm vi ở mục 9; lập sơ đồ map và migration matrix cho 9 seed thường cũ + 7 trạm ban đầu + xe buýt `nf_018` + boss `nf_010`.
2. Rà cơ chế/runtime và content schema, hoàn tất bảng mapping MG → renderer/compiler/validator/assets/retry/reward; đánh dấu gap thật.
3. Cập nhật và đồng bộ tài liệu chuẩn trước khi code; cập nhật README, SETUP và env example nếu dự án có cấu hình môi trường mới.
4. Tách refactor session/progression/reward ledger thành lớp dùng chung; bảo toàn legacy level IDs/progress.
5. Thêm story + 7 data definitions theo thứ tự dễ → khó, triển khai/kiểm tra từng mechanic qua flow map → 3 lượt → chest → history.
6. Chuyển boss sang composition 10 lượt và resume an toàn.
7. Thực hiện kiểm tra tự động/typecheck/build theo gate repo; không tự mở browser. Founder manual QA trên runtime thực tế, bao gồm reload/offline, replay, phần thưởng và chosenAvatarId.

## 9. Các quyết định Founder đã chốt

1. **Vị trí/thứ tự:** giữ 10 ID seed cũ; đặt 7 trạm sau 9 seed thường `nf_001`–`nf_009` và trước boss `nf_010`. Sắp 7 trạm theo độ khó phù hợp Lớp 1, MG-03 đếm hình ghép là trạm mới cuối cùng trước boss.
2. **Reward mini-game thường:** mỗi trạm thường, gồm seed cũ, 7 trạm ban đầu và game xe buýt, cần hoàn thành đủ 3 lượt; không trao sồi theo từng lượt; sau lượt thứ ba cấp tổng cộng 3 sồi. Màn thường không có sao.
3. **Seed cũ:** chín seed thường `nf_001`–`nf_009` áp dụng chính sách map mới: đủ 3 lượt mới cấp tổng cộng 3 sồi, không có sao. `nf_010` giữ vai trò boss với reward riêng.
4. **Sai câu:** làm lại ngay chính câu đó rồi tiếp tục khi đúng. Lưu một entry cho câu đó trong Hộp thư để bé làm lại thêm một lần; sau 5 lần sai cùng câu mới hiện icon gợi ý, bé bấm vào mới xem đáp án. Chuỗi 3 lượt chỉ hoàn tất khi cả câu trong cả ba lượt được giải quyết.
5. **Boss random:** chọn 10 level khác nhau, không lặp level; xếp lại theo độ khó tăng dần. Nếu mechanic trùng giữa level khác nhau thì chấp nhận.
6. **Boss replay:** hoàn tất replay thưởng 10 sồi + 1 sao, không huy chương. Thắng lần đầu thưởng 30 sồi + 3 sao + huy chương.
7. **Câu chuyện/độ khó:** đã duyệt thứ tự/cốt truyện đề xuất; MG-03 là game khó nhất trong 7 game và đứng cuối trước boss. Boss có thể chọn MG-03 trong pool random.

**Chi tiết triển khai đã ghi nhận:** Hộp thư giữ tối đa một entry cho mỗi câu sai trong một lượt chơi, dù bé sai câu đó nhiều lần. Lượt làm lại trong Hộp thư là một cơ hội riêng sau khi câu đã được giải quyết trong flow hiện tại. Sau lần sai thứ năm, icon gợi ý chỉ mở đáp án/lời giải khi bé chủ động bấm; bé vẫn làm lại câu đang chơi để hoàn tất lượt.

## 10. Acceptance criteria đề xuất

- Map thể hiện đúng thứ tự 9 seed thường cũ, 7 trạm `nf_011–nf_017`, xe buýt `nf_018`, boss `nf_010`; giữ nguyên cả 10 seed ID/history cũ.
- Mỗi trạm mới có story brief, lời đọc/feedback tiếng Việt, mechanic renderer đúng, dữ liệu sinh hợp lệ và difficulty rank; chosenAvatarId được giữ ở gameplay/result/boss.
- Mỗi trạm yêu cầu đủ 3 lượt hoàn thành với blueprint khác nhau; trước lượt thứ ba không mở rương và không có counter/bar tiến độ; reload/offline không reset/tăng đôi tiến trình nội bộ.
- Thưởng theo config, idempotent qua client/server; cả 9 seed thường cũ, 7 trạm ban đầu và xe buýt chỉ cấp 3 sồi sau ba lượt, không có sao; boss first-clear/replay đúng mức thưởng và huy chương.
- Câu sai được lặp ngay đến khi đúng; Hộp thư chỉ lưu một entry/câu/lượt và cho một lượt retry thêm; sau lần sai thứ 5 mới hiện icon để bé bấm xem đáp án. Reload/offline giữ nguyên counter và câu hiện tại.
- Form Admin tự điền đúng defaults cho gameplay/reward và cho phép chỉnh thông số trước khi lưu; preview, published content, server validator và runtime dùng cùng revision/config.
- Boss chạy đúng 10 level không trùng, lựa chọn được lưu và sắp tăng dần độ khó; hoàn tất lần đầu cấp 30 sồi/3 sao/huy chương, replay cấp 10 sồi/1 sao/không huy chương.
- Kiểm chứng migration/legacy profile, đồng bộ ledger, nhiều profile, duplicate request, incomplete run, kết nối mất giữa reward grant và UI.
- Bộ tài liệu canonical nói cùng một chính sách về số trạm, IDs, thứ tự, replay, boss, reward, stories và trạng thái gate.

## 11. Trạng thái triển khai — 03/10/2026

- Đã thêm bảy trạm vào seed Rừng Số Học, giữ nguyên IDs cũ, đặt boss sau các trạm thường; seed hiện có 17 entries. Các trạm mới dùng mechanics và story copy trong blueprint hiện hành.
- Đã thêm `campaignConfig` có version trong shared types và seed, lưu theo blueprint version ở Admin. Form tạo game điền defaults cho lượt, thưởng, replay, retry, gợi ý và boss; API/catalog trả cùng cấu hình cho runtime.
- Đã nối chu kỳ thường đầu tiên gồm 3 lượt → tự chuyển lượt sau 1/2 và chỉ hiện rương sau lượt 3, trao tổng 3 sồi/0 sao. Mỗi chu kỳ replay cũng có 3 lượt tự chuyển đề và trao tổng 1 sồi sau lượt thứ ba; server lưu run/cycle ID để chống thưởng trùng. Rà soát toàn bộ 16 màn thường: config seed đều là 3, runtime/API chặn config dưới 3 (Admin có thể đặt 3–10); policy version 2 cô lập bộ đếm mới khỏi lượt lịch sử, tránh rương mở sớm do bộ đếm cũ. Boss lần đầu 30 sồi/3 sao/huy hiệu và replay 10 sồi/1 sao.
- Hồ sơ đã hoàn thành seed cũ được giữ nguyên để không khóa lại đường map; chu kỳ thưởng mới dùng ledger policy/run riêng và bắt đầu đủ ba lượt mới cho rương 3 sồi, không tính completion lịch sử là một trong ba lượt.
- Câu sai trong `LessonScene` hiện ở lại câu đó; mỗi lần sai có event riêng, Hộp thư gom lần sai đầu cho một câu trong cùng lượt. Từ ngưỡng cấu hình, icon hint mở đáp án khi được chạm.
- Boss điều phối 10 lượt chọn ngẫu nhiên từ game thường đang published trong catalog Rừng Số (seed và game Admin khả dụng), không trùng và sắp theo rank map; server xác minh từng proof, level còn được publish và thứ tự trước khi trao thưởng. Nếu catalog có dưới 10 game khả dụng, luồng đưa bé về map mà không trao thưởng boss.
- Boss entry nay có màn giới thiệu hiển thị actor theo `campaignConfig.boss.actorAssetId`, số thử thách và prop theo `progressItemAssetId`/`progressItemNameVi`; trong từng mini-game, số khúc gỗ còn lại cập nhật theo các vòng đã hoàn tất. Huy hiệu Rừng lần đầu bay từ rương tới avatar đang chọn và tan bằng sparkle; replay không hiển thị huy hiệu mới.
- Chưa hoàn tất kiểm chứng manual UI/game, offline resume của boss và giới hạn retry Hộp thư qua toàn bộ mechanic; không ghi nhận nghiệm thu Founder. Không tạo art mới: NPC rùa/cú chỉ là ví dụ truyện, không phải asset bắt buộc.


## 12. Founder bổ sung — game xe buýt trong Rừng và boss random (04/10/2026)

- Thêm `nf_018 — Chuyến Xe Buýt Qua Rừng` ngay sau `nf_017` và trước `nf_010`. Đây là game thường thứ 17 của Rừng, dùng renderer `03M` đã có, preset `M3` (tuyến nhiều trạm), NPC/hành khách và asset xe/trạm canonical. Đề bài mẫu: xe có 4 bạn, đón 2 ở trạm đầu, trả 1 ở trạm sau; bé lần lượt theo dõi 6 rồi 5 bạn.
- Giữ `nf_010` làm boss cuối cùng. Boss vẫn lấy ngẫu nhiên 10 level khác nhau từ catalog game thường của Rừng, sắp theo độ khó; `nf_018` được đưa vào pool và có thể là một trong mười game được chọn. Danh sách/blueprint đã chọn tiếp tục được snapshot để resume không reroll.
- Không tạo mechanic, scene, asset family, ENV hay migration schema mới. Seed dùng `mechanicType: bus_trip`, profile `M3`, generator practice Phase 3 và campaign policy thường hiện có: 3 lượt mỗi chu kỳ, tổng 3 sồi sau chu kỳ đầu, 1 sồi mỗi chu kỳ replay.
- Map đổi từ 17 lên 18 placements: 9 seed thường cũ + 7 trạm `nf_011–nf_017` + `nf_018` bus + boss `nf_010`; có 17 game thường trong pool boss. Giữ toàn bộ ID/history cũ. Scope Phase 3 đổi từ 110 thành 111 node: 18 Forest placements +93 node năm đảo mới; phân bổ dự kiến `18/19/19/19/18/18`.
- Đã cập nhật `docs/seed-levels-phase1.json` và số lượng canonical Forest trong `seed-phase2-content.mjs`. Sau khi Founder cho phép rollout DB, chạy lệnh seed Phase 2 hiện có để Neon catalog nhận placement mới; trước đó, fallback catalog từ seed source đã gồm xe buýt. Không chạy migration hay thêm ENV.
- Trạng thái nghiệm thu không đổi: bus/Forest đang chờ Founder manual QA; boss pool từ catalog Neon chỉ chứa bus sau khi DB được seed lại.
