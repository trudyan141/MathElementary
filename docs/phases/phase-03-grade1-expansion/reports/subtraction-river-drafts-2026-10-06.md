# Sông Phép Trừ — bản nháp để Founder review từng game

## Cách mở và góp ý

Mở [bản đồ Admin](http://localhost:3000/curriculum/maps/subtraction_river) hoặc các link Chơi thử trong bảng. Chọn đúng revision, bấm **Chơi thử / Khởi động lại** để manual chơi. Có thể đổi Bo/Miu/Dino trong preview; nhân vật runtime của bé vẫn lấy từ hồ sơ đã chọn. Góp ý theo tên game + ảnh + thao tác khiến bé khó hiểu. Không cần duyệt cả tuyến cùng lúc.

Bộ review gồm 12 game mới và bản sửa Vịt/Rái Cá. Tất cả giữ bản nháp để sửa sau feedback. Ba game đã xuất bản trước đó chỉ nằm trong bảng để nhìn toàn tuyến; lịch sử immutable của chúng được giữ. Trạng thái thao tác, kiểm chứng và evidence tập trung ở [nhật ký duy nhất](../../../CHANGELOG.md#subtraction-river-current-handoff).

**Quà cho Vịt Vàng:** Vịt240px cầm rổ dài bằng pose mới, rổ nguồn190px; táo80px giữ cùng cỡ nguồn/bay/đã nhận, bay cong tới từng vị trí trong rổ. Vùng chạm/kéo giữ rộng dù art nhỏ; cần manual kiểm độ dễ đếm trên mobile.

**Kích thước cần review:** trong “Kể chuyện ở bến” v4, Vịt và Rái Cá cùng cao220 canvas px, ngang nhân vật bé; hai bạn đều cầm rổ, không còn cao560px như ảnh góp ý. Hải Ly boss dùng320px. Đây là tỷ lệ thiết kế, Founder cần kiểm kích thước thực tế sau FIT trên điện thoại. Các revision S04 v1–v3 vẫn giữ renderer lịch sử để retry đúng phiên bản.

## Danh sách mở trực tiếp trong Admin

Thứ tự dưới đây lấy từ placements Admin hiện hành, không phải một catalog client riêng. Bè gỗ được chèn vào vị trí4 trong lúc form cũ cập nhật thứ tự muộn nên Kể chuyện/Xe buýt/Lá hiện ở5/6/7. Form mới giữ số Founder nhập và tính vị trí nối tiếp từ cả game nháp. Có thể quyết định lại nhịp tuyến sau manual review; không xóa/tạo lại ID để sửa thứ tự.

| Trạm Admin | Game / mở preview | Mẫu | Đề mặc định | Revision | Trạng thái |
|---|---|---|---|---|---|
| 1 | [Lùi về bến cỏ](http://localhost:3000/games/gm_1791219651623_eimto/preview) | S02 | 7 − 3 = 4 | `gm_1791219651623_eimto_v1` | Đã xuất bản trước |
| 4 | [Quà cho Vịt Vàng](http://localhost:3000/games/gm_1791220748940_qw86l/preview) | drag_drop | 8 − 3 = 5 | `gm_1791220748940_qw86l_v2` | Đã xuất bản trước |
| 5 | [Rái Cá đã mang mấy quả?](http://localhost:3000/games/gm_1791226130078_gmiph/preview) | S03 | 7 − □ = 4 | `gm_1791226130078_gmiph_v1` | Đã xuất bản trước |
| 6 | [Bè gỗ rời bến](http://localhost:3000/games/gm_1791230211855_04bpn/preview) | R02 | 8 − 4 = 4 | `gm_1791230211855_04bpn_v2` | Đã xuất bản |
| 7 | [Kể chuyện ở bến](http://localhost:3000/games/gm_1791227619931_g0jtl/preview) | S04 | 6 − 2 = 4 | `gm_1791227619931_g0jtl_v4` | Nháp |
| — | [Xe buýt dừng ở bến](http://localhost:3000/games/gm_1791229971545_uo2ks/preview) | M2 | 7 − 2 = 5 | `gm_1791229971545_uo2ks_v1` | Lịch sử; không thấy trong danh sách hiện hành |
| 9 | [Lá trôi theo dòng nước](http://localhost:3000/games/gm_1791230176002_c7enr/preview) | R01 | 7 − 3 = 4 | `gm_1791230176002_c7enr_v3` | Nháp |
| 10 | [Thu hoạch vừa đủ](http://localhost:3000/games/gm_1791230370007_0m247/preview) | R03 | 7 − □ = 4 | `gm_1791230370007_0m247_v2` | Nháp |
| 11 | [Hai bến còn bao nhiêu?](http://localhost:3000/games/gm_1791230429454_sydd0/preview) | R04 | 7 − 3 = 6 − 2 | `gm_1791230429454_sydd0_v2` | Nháp |
| 2 | [Cổng chọn dấu](http://localhost:3000/games/gm_1791230445412_qpemc/preview) | R05 | 7 □ 3 = 4 | `gm_1791230445412_qpemc_v2` | Nháp |
| 3 | [Bến vắng và số không](http://localhost:3000/games/gm_1791230485938_6exiw/preview) | R06 | 7 − 7 = 0 | `gm_1791230485938_6exiw_v2` | Nháp |
| 12 | [Chọn cầu về nhà](http://localhost:3000/games/gm_1791230493091_xaa95/preview) | R07 | 7 − 3 = 4 | `gm_1791230493091_xaa95_v1` | Nháp |
| 13 | [Khay quả dần vơi](http://localhost:3000/games/gm_1791231116120_mi8iv/preview) | R08 | 14 − 3 = 11 | `gm_1791231116120_mi8iv_v1` | Nháp |
| — | [Xe buýt qua hai bến](http://localhost:3000/games/gm_1791231153715_a4uea/preview) | M3 | 8 − 3 = 5; 5 + 2 = 7 | `gm_1791231153715_a4uea_v1` | Lịch sử; không thấy trong danh sách hiện hành |
| 8 | [Thuyền cập cảng](http://localhost:3000/games/gm_1791238787759_50ake/preview) | M4 | 7 − 2 + 1 = 6 | `gm_1791238787759_50ake_v1` | Nháp |
| 14 | [Hải Ly giữ bến](http://localhost:3000/games/gm_1791231218376_athx1/preview) | B10 | 10 câu tổng hợp trong 10 | `gm_1791231218376_athx1_v1` | Nháp |

## Thuyền cập cảng — khách đi qua cầu bến

Mở [bản nháp M4](http://localhost:3000/games/gm_1791238787759_50ake/preview). Thuyền kem/mint nằm trên mặt nước trước làng ven biển; bến gỗ bên trái có cầu dẫn tới đuôi thuyền. Hai khu có số lượng và mũi tên gỗ: mũi tên xuống ở khu Xuống, mũi tên lên ở khu Lên; đặt phía trên đầu khách để không bị nhân vật che. Các bạn thú nhỏ135px đứng trên boong, không phóng to bằng boss. Bé chạm bạn trên thuyền hoặc kéo xuống bến: bạn đi lần lượt qua cầu rồi đứng ở bến. Đủ2 bạn xuống mới đưa1 bạn chờ lên vị trí trống. Lúc đó còn6 bạn; chọn số đúng mới cho thuyền chạy sang phải. Thuyền đung đưa nhẹ lúc chờ, khách vẫn đi cùng thuyền khi rời cảng; sóng/giọt nước xuất hiện phía đuôi thay cho khói bánh xe. Âm thanh có cue nước khi chuyển khách, còi ngắn và nước/động cơ êm khi khởi hành.

Admin cho sửa số ban đầu, sức chứa tối đa10, lượng xuống/lên và thêm tối đa5 bến. Đặt khách lên0 để tạo phép trừ thuần. Chơi lại thay dữ kiện, vẫn giữ thuyền; giảm chuyển động dùng trạng thái tĩnh và không bắn nước. Mẫu thuyền độc lập, game xe buýt vẫn giữ nguyên. Thuyền là trạm15, boss giữ cuối tuyến tại16; các ID/revision cũ giữ nguyên.

Review: vị trí chân khách có khớp mặt cầu/boong không; kích thước có dễ thương và dễ đếm trên mobile không; thao tác xuống-trước-lên-sau có rõ không; tốc độ đi qua cầu và tiếng nước có dễ chịu không; thử một bến chỉ xuống khách và nhiều bến. Gallery revision đã đổi theo source/default/assets; WebP mới và manual gameplay/audio còn pending. Không coi checks source là Founder nghiệm thu. Quyền debug cần Founder cho phép riêng theo AGENTS§27.

## Gameplay từng bản nháp

### Rái Cá đã mang mấy quả? — táo vào rổ đang cầm

Rổ nguồn giảm chiều cao300→220px; táo vẫn80px, bố trí lại hai hàng. Rái Cá nhỏ220px cầm rổ rộng bằng pose mới cùng identity canonical; không đặt rổ riêng dưới chân. Táo bay cong hai chặng240ms, không thu nhỏ lúc bay hoặc sau khi nhận; vị trí hạ xuống dùng chung với vị trí táo đã giao. Thành rổ phía trước phủ phần dưới quả để thấy táo nằm trong rổ, không lơ lửng. Giữ7−□=4; bé chạm hoặc kéo từng quả vào rổ Rái Cá. Đủ3 quả mới mở lựa chọn, nhóm đã chuyển giữ qua resize/sai. Reduced motion chuyển ngay theo từng thao tác. Không còn auto chuyển/chạm rổ xem lại. Chỗ dùng biến đếm cũ làm dừng dựng cảnh đã được bỏ; chưa chạy kiểm thử nên cần Founder manual xác nhận.

Review: táo giữ cùng cỡ giữa hai bên; vị trí nằm trong rổ/paws và đường bay có hợp lý; source basket đã gọn; mobile dễ đếm. ID gm_1791226130078_gmiph/revision v1 giữ nguyên; source dùng chung Admin/client, chưa kiểm Canvas hoặc ảnh gallery mới.

### Bè gỗ rời bến — chọn theo nhóm

Có8 khúc gỗ trên bờ dưới sông, hai hàng4 khúc. Bé chạm từng khúc để đưa vào **một bè duy nhất** trên nước; chạm lại khúc mờ trên bờ để lấy về. Có thể ghép1,2,3…8 khúc, không ép nhóm2 hoặc ngăn chọn vượt4. Bè dùng sprite AI mới: gỗ sạch, thẳng, buộc dây thừng, không lá/nơ; các module của chính sprite giữ đúng lượng khi chơi lại tới10 khúc. Nút gỗ có hình bàn tay giơ ngón cái, dùng chung cho thao tác hoàn thành phía trên giữa sông, thay nút dấu bằng ở dưới. Chạm nút: bè trôi uốn theo lòng sông trong1900ms rồi chấm số gỗ thực tế còn trên bờ. Đề8−4: chọn4 đúng/còn4; chọn8 vẫn được thả, trả lời0 và nhận feedback sai, tháo bè và trả toàn bộ khúc về bờ để bé ráp lại từ đầu, giữ lượt sai đã ghi nhận. Giảm chuyển động cập nhật ngay theo thao tác.

Admin **Cách ghép bè → Chạm từng khúc trên bờ — ghép một bè** (`raftVersion:2`), đổi độc lập a/b trong10; mẫu v1 chọn theo nhóm vẫn nằm lịch sử. Bản nháp đã lưu thành gm_1791230211855_04bpn_v2, trạm4,8−4=4. Preview chưa được bấm Chơi thử/Xác nhận/Publish.

Các bảng R01–R08 tăng bước glyph75→105px để dấu bằng tách socket; biểu thức hai bước chung tăng120→130px. Giữ cỡ chữ/ô, cập nhật tọa độ kết quả hai vế R04. Review: thả toàn bộ/thiếu/thừa, undo, lượng trên bờ+bè, bè1–8 khúc buộc dây, hình bàn tay giơ ngón cái có dễ hiểu, đường trôi uốn bám lòng sông/không lên bờ, input qua resize và spacing FIT/mobile. Helper thao tác và dòng sông được dùng chung; hình hoàn thành canonical dùng chung cả R02 v2; R06/R07 cũng dùng đường cong này, confirm Phase3/Cộng dùng nút hoàn thành mới. Source checks/gameplay/ảnh gallery mới pending theo quy tắc không debug.

### Kể chuyện ở bến v4 — sửa tỷ lệ hai bạn cầm rổ

Vịt nhỏ cầm rổ có6 bánh. Giữ cảnh ban đầu rồi từng bánh bay sang rổ Rái Cá:2 bánh sang, Vịt còn4. Rái Cá có cùng chiều cao và rổ trên tay. Chỉ sau hoạt cảnh mới hiện ba thẻ phép tính để chọn/kéo thẻ `6−2=4`; thẻ sai phân biệt nhầm số đã cho với số còn lại và nhầm dấu cộng. Chạm rổ Vịt để xem lại. Bánh mặc định tăng18→28px, giữ cùng cỡ ở hai rổ; lượng bánh là sprite riêng, không in vào pose nhân vật. Reduced motion hiện trạng thái cuối và cho chọn ngay.

Khi ghép đúng, thẻ nhỏ được ẩn và chỉ còn đẳng thức trên bảng lớn, không lồng hai khung gỗ. Review: tỷ lệ220px có vừa so với Nene; bánh28px có dễ đếm trên mobile; thẻ sai/xem lại và bảng kết quả. Founder manual QA pending.

### Xe buýt dừng ở bến — tình huống mất bớt thực tế

Xe có7 bạn. Xe dừng,2 bạn xuống; bé xem khách rời xe rồi chọn còn5. Cảnh xe/khách dùng bộ asset xe buýt canonical đang có, cùng renderer `bus_trip`, không dùng hình quà cho nhau. Trả lời đúng xe tiếp tục hành trình. Config rõ số khách ban đầu, số xuống và sức chứa10; replay sinh biến thể hợp lệ, không cho xuống nhiều hơn số đang có.

Review: bé có thấy đủ7 bạn trước hành động và phân biệt khách xuống với khách còn trong xe; tốc độ cửa/khách có vừa để đếm.

### Lá trôi theo dòng nước — bé chủ động bớt

Cây có tán lá xanh đầy đủ như landing, đứng trên đảo cỏ nhỏ bên trái sông. Tán xanh trang trí cố định; đúng7 lá vàng riêng gắn lên tán để đếm. Admin chọn Vật đếm trên cây: lá vàng/táo/lê/dâu, lời đề và sprite đổi đồng bộ; mặc định vẫn7 lá vàng. Bé chạm từng lá: lá lượn nhẹ rơi xuống nước rồi trôi theo đường cong dòng sông. Chạm hình bàn tay giơ ngón cái để xác nhận số lá còn trên cây sau khi lá trôi xong. Đề7−3=4; bé được thả ít/thừa/toàn bộ, hệ thống chấm lượng thật. Sai đưa tất cả lá lên cây để làm lại. Kiểu mới leafVersion2/treeTokenAssetId trong Admin, v1 giữ kiểu cũ lịch sử; dữ kiện và thứ tự trạm7 giữ nguyên.

Review: đủ lá trên cành và dễ chạm trên mobile; lá rơi vào nước, trôi bám dòng không xuyên bờ; nhiều lá rơi cùng lúc vẫn đếm đúng; bấm hoàn thành sau flight, làm lại khi sai, reduced motion/resize. Shared preview/client/gallery runtime cùng phiên bản; chưa tự debug/test, ảnh gallery mới và Founder manual QA pending.

### Thu hoạch vừa đủ — Nene hứng táo trên tán

Đủ7 táo treo trên tán xanh như màn cây lá, yêu cầu để cây còn4 quả. Chạm từng táo: Nene cầm rổ đi tới dưới quả và hứng táo rơi. Bé có thể hái hết7; không chặn theo đáp án3. Bấm bàn tay hoàn thành sau khi hứng xong mới chấm lượng đã hái; đúng điền3 vào7−□=4, sai trả toàn bộ táo lên cây/rổ rỗng để làm lại. Kiểu mới harvestVersion2 trong form Admin, kiểu hàng cũ giữ lịch sử. Dữ kiện và vị trí trạm8 giữ nguyên.

Review: táo thực sự nằm trên tán, đủ số ban đầu; Nene nhỏ/cầm rổ/hứng từng quả, bấm nhanh nhiều táo/hái hết, confirm sau queue, sai làm lại, resize/reduced motion và âm thanh. Chờ Founder manual QA, không tự debug/test. Ngôi sao khen trên bảng phép tính đã bỏ theo runtime Sông chung; các nút xác nhận dùng bàn tay, dấu bằng trong phép tính giữ nguyên.

### Hai bến còn bao nhiêu? — tính hai bên rồi so sánh

Trái có7 lá bớt3, phải có6 lá bớt2. Hai bến minh họa độc lập, sau khi xong đều còn4. Bé chọn `=` trong ba dấu `> < =`. Gate chờ cả hai hoạt cảnh hoàn tất; không hiện lựa chọn khi mới biết một phía. Config đổi riêng hai cặp số; replay tạo cả trường hợp nhiều hơn, ít hơn và bằng nhau, không chỉ lặp đáp án bằng.

Review: hai bến cùng chuyển động có gây phân tán không; nên tuần tự trái rồi phải; biểu thức và socket so sánh có đủ rõ ở điện thoại.

### Cổng chọn dấu — suy ra hành động cộng hay trừ

Có7 quả;3 quả rơi khỏi nhóm, còn4. Phương trình `7 □ 3 = 4`, bé chọn dấu trừ. Admin có thể đổi hành động “thêm vào” để thử dấu cộng; compiler không chấp nhận lượng thay đổi0 vì gây mơ hồ. Lựa chọn chỉ mở sau minh họa. Đúng thì dấu được gắn vào socket trên bảng. Cây và cổng lá là asset chuẩn; số và dấu dùng glyph game.

Review: hành động rơi/được thêm có dễ nhận ra; cổng có cần animation mở rõ hơn sau khi gắn dấu đúng.

### Bến vắng và số không — hiểu “bớt hết”

Có7 lá, cả7 trôi đi, bến không còn lá; bé chọn0. Một mode khác trong Admin là không bớt lá nào (`a−0=a`), dùng để phân biệt hai nghĩa của số không. Form có nút đồng bộ lượng bớt theo tình huống; compiler chặn cấu hình “bớt hết” nhưng lượng bớt không bằng số ban đầu. Hoạt cảnh bắt đầu với đủ lá rồi mới mất bớt; reduced motion giữ kết quả cuối.

Review: bến trống có được hiểu là0; cần giữ rõ khung/bến sau khi không còn token, không để bé tưởng scene chưa tải.

### Chọn cầu về nhà — kết quả dẫn tới lựa chọn đường

Có7 khúc gỗ,3 khúc rời đi, còn4. Bé chọn một trong các cầu có số đáp án, chọn cầu4. Các lựa chọn xáo xác định theo đề; sai giữ cảnh để quan sát lại, đúng điền số còn lại trên bảng. Bản nháp hiện là chọn cầu bằng kết quả; **chưa có hoạt cảnh nhân vật chạy qua cầu đã chọn**. Phần này cần Founder góp ý mức sống động mong muốn trước vòng polish.

Review: ba cầu có khiến bé hiểu là ba đường khác nhau; nên thêm nhân vật đi qua cầu đúng hoặc mở đường trên map sau câu.

### Khay quả dần vơi — nhóm chục và ô trống

Mẫu Admin này có14 quả, lấy bớt3, còn11. Các quả nằm trong khay10 ô; nhìn một khay đủ10 và phần đơn vị. Bé chạm chọn3 quả trước khi chọn số còn lại. Ô có quả đã lấy giữ dấu mờ để thấy vị trí; chạm lại hoàn tác. Hai khay hiện cùng lúc khi đủ không gian; khung nhỏ cho lật từng khay, lượng chọn được giữ. Form chọn Trong10/Trong20; default catalog vẫn10−6, instance này explicit14−3.

Không sinh dạng mượn chục như14−6. Kỹ năng `sub_no_borrow_20` thuộc chủ đề phép cộng/trừ không nhớ, **chưa đối chiếu ấn bản SGK**; không publish trước khi đối chiếu. Review quan trọng: chọn tùy ý quả có làm thao tác nhóm chục khó hiểu; có cần chỉ lấy phần đơn vị trước; nếu phân trang gây mất trực quan thì cần đổi layout.

### Xe buýt qua hai bến — giữ lượng qua hai bước

Ban đầu8 khách. Bến1 xuống3, còn5; bé trả lời5 rồi xe đến bến2. Bến2 lên2, xe có7; bé trả lời7. Đây là hai câu thật với lượng kế thừa, không reset về8 ở bến2. Minh họa vừa phép trừ vừa phép cộng trong tình huống thực tế, tương ứng chuỗi `8−3+2=7`. Admin sửa từng bến, thêm/xóa bến; sức chứa10, không có lượng âm hoặc vượt sức chứa ở giữa hành trình.

Review: bé có nhớ số5 của bến trước; khách chờ lên có khác khách đã xuống; hai bước có quá dài ở chặng này. Gắn kỹ năng trừ trong10 làm trọng tâm, phần lên khách là củng cố cộng trong10.

### Hải Ly giữ bến — boss đúng mười câu

Hải Ly canonical xuất hiện lớn hơn NPC thường. Blueprint và campaign đều dùng `boss_subtraction_beaver`, placement đánh dấu Boss cuối tuyến. Một lượt gồm: lá7−3; bè8−4; hái7−□=4; so sánh hai bến; chọn dấu7□3=4; bớt hết7−7; cầu7−3; khay10−6; xe7−2; nhảy đá9−2. Đúng10 response questions, không nhân thêm câu khi lấy từ mẫu có nhiều bước. Các dạng dùng cùng form/compiler/renderer như game thường, replay giữ miền trong10 của bộ boss này.

Policy bản nháp:1 lượt,10 câu, thưởng lần đầu30 sồi/3 sao, chơi lại10 sồi/1 sao; không tặng lại huy hiệu. Đây là cấu hình để Founder review, chưa phát thưởng từ preview. Review: boss có che token/nút trên mobile không; nhịp10 câu có mệt không; thứ tự dễ→khó và reward cần chỉnh. Frame vỗ tay/popup chinh phục/map release còn gate riêng trước rollout đảo.

## Các dạng bài được dùng và căn cứ

Bộ game chuyển từ “tặng quà rồi chọn đáp án” sang các dạng: tìm phần còn lại, tìm lượng đã bớt, chọn dấu, so sánh kết quả hai phép trừ, trừ hết/trừ0, trừ theo nhóm, chọn đường theo kết quả và giữ lượng qua hai bước. [Ma trận kiểm tra Toán lớp1 của cơ quan giáo dục Bà Rịa](https://storage-edu.vnpt.vn/edu-vtu/503/20242025/KIEMTRAHOCKI/KTHKI/ma-tran-de-kt-toan-hki-nh-2024-2025.pdf) có dạng điền số/dấu, tính nhẩm trong10, hai phép tính theo thứ tự và tình huống thực tế; dùng làm tham khảo dạng ra đề, không thay nguồn SGK duy nhất của dự án.

[NXB Giáo dục giới thiệu Toán1 Kết nối tri thức](https://www.nxbgd.vn/bai-viet/sgk-toan-1-trong-bo-sach-%E2%80%9Cket-noi-tri-thuc-voi-cuoc-song%E2%80%9D-cua-nxb-giao-duc-viet-nam-co-gi-moi) nhấn mạnh tình huống đời sống và hoạt động học. Việc chuyển chúng thành lá/bè/cây/xe là lựa chọn thiết kế gameplay của dự án; không sao chép tranh đề thi/SGK làm asset. Trang/bài của kỹ năng trong20 cần đối chiếu tại [SGK học liệu](https://oltm.hoclieu.vn/sach/83ed6253-441f-4779-bf09-b21f555dac81) trước publish.

## Nội dung cần manual review

Các mẫu mới có form Tạo/Sửa dùng chung với OCR review, validator, blueprint immutable, saved preview và runtime client. Chơi lại có miền biến thể hữu hạn, server chấm cùng dữ kiện; game chưa hỗ trợ vẫn fallback an toàn theo engine chung. Source không chứa tuyến Sông thay cho catalog Admin.

Founder ưu tiên kiểm: nhìn đủ lượng ban đầu; hành động bớt có rõ; câu hỏi có đúng phần còn/đã lấy; undo/sai không reset vô cớ; chữ/số trong khung; hitbox không đè nhau; portrait/landscape; âm thanh; reduced motion; boss không che bài. Các kiểm Node không xác nhận mỹ thuật, âm thanh hoặc cảm nhận của bé.

Gallery đã invalidate bởi runtime/default/asset mới. Ảnh gameplay WebP thật của revision hiện hành còn pending; ảnh evidence Admin chỉ chứng minh bản nháp/placement, không thay thumbnail. Cần dùng luồng tạo ảnh batch/repair server của Admin và Founder manual kiểm. Không xuất bản các bản nháp hoặc mở đảo trong lượt tạo bộ review này.

## Góp ý bốn màn —06/10/2026

- R04: cả hai kết quả vẫn là ?, không tự điền số sau minh họa; lá/táo/lê/dâu ở lòng khay, ô chọn dấu nằm riêng thấp hơn. Đổi vật trong trường “Vật đếm trong khay”.
- R05: chọn “Quan sát cây/khay mới”, táo tự rụng theo dữ kiện và Nene hứng trước khi bé chọn dấu; revision2, đưa lên trạm2. Nhánh phép cộng vẫn giữ animation thêm quả.
- R06: cùng lựa chọn mới, cây trên đảo tự thả lá xuống sông và trôi cong; chọn số lá còn lại sau hoạt cảnh; revision2, trạm3.
- R07: không có sao feedback trên bảng; cầu đúng phóng lớn và ráp vào giữa dòng sông. Giữ dữ kiện/revision1; runtime hình ảnh đổi chung preview/client.

Review manual: quan sát đủ lượng ban đầu trước khi bớt, sai chọn lại giữ đúng lượng còn lại; kiểm chữ ? và vị trí vật trong khay, khoảng cách ô dấu, hoạt cảnh Nene và đường lá/cầu trên desktop/mobile. Ảnh gallery mới cần backend capture/server confirm.
