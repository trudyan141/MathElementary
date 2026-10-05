# Kế hoạch tối ưu tài liệu và luồng làm việc AI — Founder review

Ngày khảo sát: 05/10/2026. **FOUNDER ĐÃ DUYỆT TOÀN BỘ PLAN VÀ INDEX/HELPER; cho phép triển khai tái tổ chức. Phase 3 vẫn tạm dừng.**

Môi trường không có công cụ Antigravity Interactive Artifact Plan native. Đây là file review tiếng Việt để Founder đọc/góp ý; không giả lập `RequestFeedback`/`UserFacing` hoặc tuyên bố đã tạo artifact native.

## 1. Kết luận để Founder quyết định

Đề nghị tối ưu theo **một nơi giữ luật, một tài liệu chịu trách nhiệm cho mỗi nội dung, một nhật ký, đọc đúng phạm vi task**. Không đặt mục tiêu xóa Markdown cho đủ một con số: prompt asset, license, skill và ý tưởng chưa triển khai có giá trị khác tài liệu định tuyến. Số file ít hơn chỉ là kết quả phụ; mục tiêu chính là AI không đọc sai bản cũ, không đọc cả thư viện và không ghi cùng thông tin nhiều nơi.

Phạm vi ban đầu: kiểm kê, tìm tham chiếu/trùng lặp, nêu mâu thuẫn và lập kế hoạch; tạo plan và CSV. Sau góp ý Founder, đã bổ sung riêng rules giữ bản asset mới nhất được chốt và đọc log có chọn lọc vào AGENTS cùng owner policy/workflow; ghi sự kiện một lần trong CHANGELOG. Những chỉnh sửa gom log từ yêu cầu trước là baseline khảo sát, không phải toàn bộ plan mới đã được thực thi. Founder đã cho phép thực hiện toàn plan, bao gồm gộp/xóa docs và tạo index/helper. Evidence triển khai chỉ ghi tại CHANGELOG; cleanup ảnh/prompt kho cũ vẫn cần danh sách audit cụ thể để Founder xác nhận. Không tiếp tục code Sông hay publish Admin.

Đề xuất thực hiện sau Founder duyệt:

1. Sửa luồng đọc/ghi và nguồn chuẩn trước, bảo toàn tất cả luật hiện hành.
2. Sửa link và xóa 8 report chỉ còn link chuyển hướng sau kiểm chứng.
3. Đối chiếu 7 ứng viên gộp từng heading/bảng/decision; chỉ xóa file nguồn khi thông tin riêng đã có đích và không còn consumer.
4. Kiểm 220 prompt sidecar cùng ảnh/version liên quan: giữ bản đang dùng và phần chưa triển khai; đề nghị xóa ảnh/version cũ cùng prompt đã xác minh không còn dùng, sau danh sách đối chiếu Founder review. Giữ thư viện skill, loại khỏi luồng đọc mặc định. Tài liệu còn lại đọc theo feature/gate.
5. Kiểm toàn bộ references, anchors, thông tin được duyệt và các tình huống resume trước khi kết thúc.

## 2. Thống kê thực tế, vì sao khác con số 324

Đếm bằng `rg --files --hidden -g '*.md'`, loại `.git`, dependency/build/cache (`node_modules`, `.next`, `dist`, `.cache`, `.venv`, `__pycache__`). Không đọc ENV thật. Đây là file trên working tree tại thời điểm khảo sát, không phải chỉ file tracked hoặc riêng docs. Chưa biết cách đếm 324 trước đó nên không quy chênh lệch cho một nguyên nhân cụ thể.

| Nhóm không trùng nhau | File | Vai trò |
|---|---:|---|
| Prompt sidecar `.prompt.md` | 220 | 181 cạnh runtime asset; 39 trong docs cạnh mockup (25 Phase1, 11 Phase2, 3 Phase3). Đây là tổng kiểm kê, không phải cam kết giữ cả 220; phân loại giữ/xóa sau kiểm consumer tại §2.1. |
| Markdown bộ skill, ngoài prompt | 38 | 18 entrypoint SKILL, 20 reference/rule/license; nạp khi task cần |
| Tài liệu docs ngoài prompt | 84 | Plan, contract, index, lịch sử, hướng dẫn |
| Markdown khác | 6 | AGENTS gốc/router, README, SETUP, font README, license UI |
| **Tổng baseline** | **348** | **29.991 dòng; không có nghĩa mỗi task phải đọc cả 348** |

Riêng `docs/` có **123 file = 84 tài liệu + 39 prompt**. File plan mới này tăng 1 MD, CSV không tăng số Markdown. CSV liệt kê đủ **348 file baseline**, hash, độ dài, nhóm, đề xuất hành động và incoming references; bảng §11 liệt kê riêng 90 file tài liệu/rules ngoài skill/prompt.

### 2.1 Review ảnh/prompt — giữ bản mới nhất Founder chốt, dọn version cũ

**Rule Founder bổ sung:** với cùng một asset và cùng vai trò/bối cảnh, khi Founder xác nhận chốt version mới, project chỉ giữ **version mới nhất đã chốt và prompt tương ứng**. Version số cao hơn nhưng chưa duyệt không tự trở thành bản chuẩn. AI phải cập nhật consumer/registry/manifest/reference phù hợp rồi xóa ảnh/prompt version cũ đã được thay thế; không giữ toàn bộ bản cũ vì “đã từng dùng”. Rule thường trực đã ghi tại [AGENTS §24](../AGENTS.md#24-chỉ-giữ-version-asset-mới-nhất-founder-đã-chốt) và [workflow asset](phases/shared-asset-screen-workflow.md#version-asset-sau-khi-founder-chốt).

Giữ phần chưa triển khai còn trong kế hoạch. PNG nguồn, WebP dẫn xuất, atlas/frame/alpha mask cần cho cùng version được chốt không phải những version cũ để xóa. Asset/reference khác vai trò là asset riêng, không ép gộp chỉ vì hình giống nhau. Với lịch sử Admin/retry/offline thật sự cần chính xác bản cũ, không tự viết lại immutable revision hoặc xóa làm hỏng consumer: trình Founder bằng chứng và cách chuyển an toàn hoặc ngoại lệ giữ có phạm vi. Không mặc định giữ version cũ lâu dài chỉ vì tìm thấy một reference chưa cập nhật.

| Kết quả kiểm một ảnh/version và prompt | Hành động đề xuất |
|---|---|
| Founder đã chốt version mới cho cùng asset/vai trò | Giữ bản mới đã chốt + prompt, chuyển consumer/reference phù hợp sang bản mới rồi dọn ảnh/prompt cũ |
| Consumer cũ cần chính xác ảnh cũ, chưa thể chuyển an toàn (ví dụ immutable revision) | Báo Founder bằng chứng và phương án/ngoại lệ; không tự đổi lịch sử hoặc tự giữ nhiều version vô thời hạn |
| Đã thay bằng bản mới; không còn consumer runtime/reference/history cần phục vụ; prompt chỉ mô tả bản cũ | Đưa **cả ảnh cũ + prompt cũ** vào danh sách xóa để Founder review sau đối chiếu |
| Dành cho feature/màn/asset chưa làm, vẫn nằm trong kế hoạch hoặc backlog còn giữ | Giữ ảnh/prompt/đặc tả; không xóa vì chưa được import vào source |
| Chưa xác minh được consumer, snapshot hoặc prompt có thông tin riêng | Giữ tạm, ghi rõ câu hỏi; trình kết luận/bằng chứng để Founder xác nhận |

Trước khi chốt danh sách xóa phải kiểm: import/loader/texture key; shared registry/phase manifest/consumer; Admin blueprint/revision/placement và gallery; offline/cache/service worker; plan/sidecar dùng ảnh làm reference; asset nguồn cần cho frame/generation; revision lịch sử còn cần tái dựng retry/chấm điểm. Đây là **phạm vi cần đối chiếu**, không khẳng định đã kiểm live Admin hoặc tất cả ảnh trong lượt sửa plan này. File `v1` có thể vẫn là canonical; số version hoặc không có link Markdown không đủ để kết luận unused.

Danh sách cleanup hiện hữu để Founder review cần từng cặp **ảnh + prompt**, assetId/version/hash, consumer đã tìm, version giữ thay thế và lý do xóa. Trong các task art tương lai, Founder chốt bản thay thế đã là căn cứ thực hiện rule cleanup; không hỏi lại quyền xóa từng bản đã được xác minh obsolete trong cùng phạm vi. Chỉ hỏi khi có mâu thuẫn, cần ngoại lệ hoặc tác động ngoài phạm vi. Nếu prompt cũ có quyết định/negative prompt/thông số riêng còn cần, chuyển phần đó vào prompt/owner hiện hành trước rồi mới xóa file cũ. Lịch sử xóa chỉ giữ provenance gọn trong CHANGELOG (ID/path/hash/lý do/bản thay thế), không chép mọi prompt đã bỏ hoặc giữ cả folder archive trong project làm tài liệu đọc mặc định. Backup phục hồi trước xóa theo §9 không thành kho version cũ hoạt động.

CSV hiện liệt kê **220 prompt cần phân loại**, chưa có audit đầy đủ các file ảnh nhị phân. Lượt triển khai phải bổ sung cột ảnh ghép cặp, assetId/version, consumer, bản giữ, kết luận và Founder xác nhận trước khi xóa. Chưa có số lượng ảnh/prompt được phép xóa; không gọi toàn bộ 220 là unused.

| Điểm nặng context | Dòng | Vấn đề |
|---|---:|---|
| `docs/CHANGELOG.md` | 3.871 | Một log đúng hướng nhưng đọc toàn bộ sẽ tốn context; nhiều đoạn nhập từ nguồn cũ |
| `docs/MASTER_PLAN.md` | 1.963 | Lẫn phạm vi, kiến trúc, chi tiết feature và quy tắc nhiều lớp |
| `curriculum-level-map.md` Phase3 | 978 | Register lịch sử lớn; không phải mọi task cần đọc |
| `founder-review-plan.md` Phase3 | 560 | Plan cũ + nguyên văn nguồn Antigravity trong phụ lục |
| `seven-new-mini-games-plan.md` Phase2 | 548 | Có chi tiết game thực; cần đọc đúng MG, không xóa vì dài |
| README / SETUP | 517 / 397 | Dễ lặp cấu hình/kiến trúc với các owner chuyên môn |

## 3. Những vấn đề có bằng chứng — baseline trước migration

### 3.1 Nhiều nơi tự giữ cùng rules

AGENTS gốc, router, skills-lock và navigator đang lặp gallery, ENV, Admin-first, art workflow. Có bản gallery cũ chỉ full batch được capture cạnh quyết định mới cho retry một card. Navigator nhúng số trạm/phase scope nên dễ hết hiệu lực dù nhiệm vụ của skill chỉ là hướng dẫn tìm docs. Đây là rủi ro chọn sai luật, không chỉ thừa chữ.

### 3.2 Scope lịch sử xuất hiện như hiện hành

`docs/phases/README.md` vừa có 110 vừa có 111 node, còn ghi Làng 12 trạm. Navigator vẫn dùng phân bổ 17/19/19/19/18/18. Phase3 README có 111; plan đảo Sông đã chốt 15. `addition-village-delivery.md` vẫn mô tả 19 và source fallback; handoff khác mô tả 12. Founder xác nhận Admin Làng đã 15. Không sửa tất cả số thành 15: Sông 15 là quy mô thiết kế đã duyệt; Làng 15 là snapshot Founder từng xác nhận sau thêm/bỏ game, không phải số cố định. Admin có thể thêm/xóa/ẩn/publish làm số trạm tiếp tục thay đổi. Plan/log chỉ tham khảo khi cần số hiện tại; phải đối chiếu database hoặc Admin/API live đúng lớp/vùng, trạng thái và revision, ghi thời điểm/bộ lọc. Phân biệt kế hoạch với placement đang publish; không ép dữ liệu Admin bằng số trong plan. Quy tắc tại [AGENTS §26](../AGENTS.md#26-số-trạm-đảo-là-dữ-liệu-admin-động--founder-05102026); [ví dụ lệnh tiếp Phase 3 có graph](documentation-policy.md#ví-dụ-lệnh-kiểm-tra-và-làm-tiếp-phase-3). Khi resume phần nội dung phải đối chiếu Admin/API; lượt audit docs này chưa truy vấn DB/live catalog.

### 3.3 Có file chỉ còn chuyển hướng và có bản chép nguyên văn

8 report §7 chỉ có tiêu đề và link tới log. Chúng chưa thể xóa ngay vì một số README/MASTER/FLOW/plan vẫn trỏ vào đó. Một số có 0 incoming reference trong tập tìm kiếm, nhưng 0 không chứng minh không có bookmark hoặc consumer ngoài repo.

Phần thân `antigravity-source-plan.md` từ heading lớn trở xuống **36.862 ký tự trùng nguyên văn** phụ lục A00 trong `founder-review-plan.md`. Lời cảnh báo ARCHIVE ở đầu vẫn cần giữ. Hai LICENSE skill shadcn và component UI trùng nguyên file; **giữ cả hai**, vì license/attribution đi cùng bundle, không phải rác docs.

### 3.4 Gom log chưa đủ để chứng minh không mất thông tin

Checker `check-doc-log-policy.cjs` hiện chỉ bắt một số mẫu heading, kiểm anchor/link log và marker comment template. Nó không chứng minh mọi rule đã có owner, mọi đoạn trùng đã gộp đúng, mọi link/heading hợp lệ hoặc lịch sử đã bảo toàn. Không lấy PASS của checker này làm giấy phép xóa hàng loạt. Nhật ký nhập từ nguồn cũ cần phân biệt ngày sự kiện với ngày nhập; không lấy thứ tự file nhập làm thứ tự thời gian.

### 3.5 Giới hạn khảo sát

Đã kiểm kê/hash toàn bộ Markdown, tìm link local Markdown và tham chiếu đường dẫn trong các file source/config dạng văn bản, xem cấu trúc và nội dung các ứng viên chính. Việc tìm chưa bao phủ URL encode, đường dẫn ghép động, symlink/bookmark ngoài repo; kiểm ngữ nghĩa từng đoạn của 7 ứng viên gộp là gate triển khai bắt buộc. Chưa tuyên bố 348 file đã được đọc/nghiệm thu toàn bộ nội dung. Không browser test, không đọc ENV thật, không Git mutation.

## 4. Cấu trúc và nơi chịu trách nhiệm sau tổ chức

Giữ đường dẫn owner đang dùng khi có thể; tránh đổi tên cả cây chỉ để đẹp. Tạo `docs/README.md` làm index nhỏ, và chỉ tạo thêm `docs/architecture/client-performance.md` nếu gộp hai performance report đạt gate. Không thêm cả loạt folder/README không có consumer.

| Nơi | Chứa gì | AI cần đọc khi nào |
|---|---|---|
| `AGENTS.md` | Luật bắt buộc, quyền/hạn chế, ID và đường dẫn chi tiết | Rules tự nạp/bắt đầu task; ngắn nhưng không mất luật |
| `router/AGENTS.md` | Task → owner, skill, check bắt buộc | Chọn tuyến đọc, không lặp toàn AGENTS |
| `docs/README.md` **mới** | Index theo feature/domain, trạng thái tài liệu hiện hành/lịch sử, owner/anchors | Tìm đúng đặc tả, không chứa log |
| `docs/documentation-policy.md` | Quy trình docs/read/write/delete, nguồn chuẩn và kiểm chứng | Khi tạo/sửa rules/docs hoặc task cần quyết định ghi đâu |
| `docs/CHANGELOG.md` | Một lịch sử duy nhất: task/decision/evidence/handoff/pending | Tìm topic/ID và đọc đúng mục mới liên quan, không đọc cả file |
| `docs/MASTER_PLAN.md` | Kiến trúc/phạm vi tổng và quyết định cấp dự án | Chỉ heading bị tác động bởi thay đổi kiến trúc/scope |
| `docs/FULL_SCREEN_FLOW.md` | ID màn, entry/exit, trạng thái/điều hướng | Thay đổi screen/flow, đọc đúng ID |
| `docs/phases/README.md` + phase README | Thứ tự gate và đường dẫn package | Task thuộc phase, không đọc README mọi phase |
| Plan Founder của feature/đảo | Thao tác của bé, bảng màn, art/animation/audio, quyết định review | Feature mới hoặc thay đổi gameplay; giữ bảng chi tiết được duyệt |
| Contract feature/package | Dữ liệu, behavior, parity, validation, acceptance | Task code/fix feature này |
| Registry/manifest + prompt sidecar | Asset canonical, consumer, phiên bản/hash/prompt/provenance | Chỉ asset thật đang dùng/sửa; có thể tìm cả registry để tránh tạo trùng |
| `docs/skills-lock.md` | Nguồn/phiên bản/license/hash của skill | Cài/update/audit skill hoặc cần xác minh provenance |
| README / SETUP / `.env.example` | Giới thiệu/lệnh nhanh; hướng dẫn cài/deploy; biến mẫu và note ENV | Chỉ cập nhật phần hướng dẫn bị thay đổi thực sự |

**Thứ tự khi gặp mâu thuẫn:** chỉ đạo Founder mới nhất trong phiên → luật hiện hành → owner đã duyệt → source/API bằng chứng hiện tại. Code cho biết đã triển khai gì, không tự biến bug thành quyết định thiết kế. Log giúp truy lịch sử/quyền duyệt, không thay owner. Ngày mới hơn không tự thắng nếu nội dung chưa duyệt. Phần không xác minh được ghi rõ chưa xác minh, không âm thầm chọn.

Rules có ID ổn định: rule ngắn ở AGENTS dẫn tới phần chi tiết owner. Owner chứa điều kiện cụ thể một lần; router/skill chỉ dẫn, không chép lại bảng/nhánh luật. Di chuyển phải giữ anchor cũ bằng alias trong file còn tồn tại hoặc sửa mọi reference; ID đã dùng trong handoff không được mất. Mỗi rule gốc phải có hàng đối chiếu trước/sau.

## 5. Luồng đọc AI cho một task

```mermaid
flowchart TD
  A[Founder yêu cầu] --> B[Đọc rules và xác định feature / loại việc]
  B --> C[Router + docs index: chọn owner]
  C --> D[Tìm index / CHANGELOG theo feature hoặc ID; đọc mục mới liên quan, bỏ lịch sử cũ mặc định]
  D --> E[Đọc owner và đúng heading; skill cần thiết]
  E --> F{Có mâu thuẫn hoặc thiếu dữ kiện?}
  F -- Có --> G[Đối chiếu quyết định / source / API; ghi rõ chưa xác minh]
  G --> R[Trình Founder: mâu thuẫn / bằng chứng / kết luận đề nghị]
  R --> V{Founder xác nhận kết luận?}
  V -- Đúng --> H[Thực hiện trong phạm vi đã cho phép]
  V -- Cần sửa hoặc còn thiếu --> G
  F -- Không --> H
  H --> I[Cập nhật đặc tả owner nếu behavior đổi]
  I --> J[Ghi một mục log: thay đổi / kiểm chứng / pending / next]
  J --> K[Kiểm docs + check phù hợp; Founder QA theo rules]
```

**Review thứ nhất — xác nhận sau đối chiếu:** khi gặp mâu thuẫn/thiếu dữ kiện cần chọn kết luận, AI đối chiếu xong rồi trình Founder bảng ngắn: nguồn nào nói gì, source/API xác minh được gì, quyết định đã duyệt nào liên quan, kết luận đề nghị và phần chưa rõ. Founder xác nhận đúng hoặc sửa trước khi AI áp dụng kết luận vào docs/rules, gộp/xóa hay công việc phụ thuộc. Trong lúc chờ vẫn làm phần độc lập đã được cho phép. Không tự coi không trả lời là đồng ý; không hỏi lại quyết định đã chốt rõ hoặc mọi thao tác thường ngày không có mâu thuẫn. Lượt này cập nhật cơ chế trong plan, chưa có kết luận asset cụ thể cần Founder xác nhận.

Không ép một hạn mức token làm bỏ sót tài liệu. Tuyến thông thường: rules/router + index nhỏ, một mục log, một owner chính, package/skill đúng việc. Chỉ mở rộng khi owner dẫn dependency có liên quan. Audit toàn repo như lượt này là ngoại lệ cần inventory rộng.

Ví dụ **sửa trạm Sông**: tìm `sr_00x` trong log → plan Sông đúng trạm → contract mechanic/Admin → blueprint/revision/placement đúng ID → asset sidecar đúng consumer nếu sửa art. Không đọc plan Núi/Lâu đài, toàn curriculum register hay tất cả 220 prompt. **Sửa OAuth**: owner auth/flow và SETUP phần OAuth, log auth; không đọc bảng 15 trạm Sông.

### 5.1 Review CHANGELOG — file lớn, context đọc nhỏ

**Có, log cũ có thể không đọc trong task thường ngày.** Tìm kiếm trên ổ đĩa không đồng nghĩa nạp toàn file vào context: công cụ chỉ trả kết quả được chọn. AI ưu tiên spec hiện hành và mục log mới liên quan; phần lịch sử giữ để tra cứu khi có lý do. Quy tắc đọc chọn lọc đã ghi tại [AGENTS §25](../AGENTS.md#25-đọc-nhật-ký-theo-task-không-nạp-toàn-bộ-lịch-sử) và [documentation policy](documentation-policy.md#đọc-log-nhanh-khi-nhật-ký-lớn).

**Hợp đồng index/helper đã được Founder duyệt:**

1. Mỗi mục log có anchor/taskId, feature/screen/level/assetId khi có, ngày sự kiện và ngày cập nhật, trạng thái task, link owner. Đối với decision: có hiệu lực/đã thay thế; đối với pending: còn mở/đã đóng. Task đã đóng không có nghĩa quyết định trong task hết hiệu lực.
2. Tạo `docs/changelog-index.json` **tự sinh** từ log, chỉ giữ metadata: ID, ngày, tags, trạng thái, anchor, vị trí đoạn và hash nguồn. Không chép lại mô tả feature/checks/handoff thành log thứ hai; không sửa index bằng tay. Helper chỉ trả rows khớp task, không đọc toàn JSON vào context AI.
3. Lệnh helper `pnpm docs:log -- --feature subtraction_river --limit 3` trả các mục liên quan mới nhất theo ngày metadata, kèm mục metadata explicit còn mở/quyết định có hiệu lực liên quan. Cũng tìm theo `--id sr_001`/assetId/taskId; `--metadata` chỉ metadata và vị trí, `--max-lines` giới hạn excerpt. Nếu ID chưa có log, trả kết quả rỗng và đọc owner, không bịa log. Script `scripts/read-doc-log.cjs`; không suy status từ chữ pending trong log nhập cũ.
4. Mặc định đọc khoảng **1–3 mục mới nhất liên quan**, đây là điểm bắt đầu chứ không phải trần cứng. Task đang dở, pending/blocker liên quan và decision có hiệu lực phải được xét dù cũ. Nếu một mục quá dài, helper trả metadata/heading trước rồi đọc phần evidence hoặc handoff đúng việc; không cắt mất điều kiện quan trọng để đạt số dòng.
5. Index thiếu/lỗi thời hoặc hash không khớp thì rebuild/kiểm lại; không trả “không có log” từ cache cũ. Khi cần tìm ngoài metadata hoặc kiểm log nhập cũ, dùng `rg -n` tìm feature/ID trong CHANGELOG rồi đọc đúng phạm vi dòng/heading; không dùng `cat` cả file. Thứ tự xuất hiện trong bản log đã gom không chứng minh mục nào mới nhất.
6. Chỉ mở rộng về lịch sử khi regression, mâu thuẫn, thiếu decision trong owner, giữ revision/ID cũ, cần provenance/quyền duyệt hoặc Founder yêu cầu audit. Báo lý do mở rộng, tìm đúng ID/anchor; không tự đọc cả tháng/cả phase.

| Loại log cũ | Có đọc mặc định không? | Khi nào mở lại? |
|---|---|---|
| Task đã đóng, spec đã đồng bộ owner, không liên quan việc hiện tại | Không | Điều tra regression hoặc Founder yêu cầu lịch sử |
| Bản nháp/rejected/superseded | Không | Cần hiểu vì sao bỏ phương án, tránh lặp lỗi |
| Bug/blocker/manual QA còn mở liên quan | Có, dù lâu ngày | Bắt buộc trước khi kết luận đã xong/được mở gate |
| Quyết định còn hiệu lực liên quan | Đọc rule/spec owner; tra log nếu thiếu nguồn hoặc đang mâu thuẫn | Không bỏ quyết định chỉ vì cũ |
| Revision/asset/version cần bảo toàn để sửa lỗi cụ thể | Đọc đúng ID cần làm | Retry, chấm điểm, migration hoặc asset lineage |

Có thể dùng **30 ngày gần nhất làm bộ lọc khởi đầu** cho task rộng chưa có ID, nhưng không là hạn dùng của rules/approval/pending. Khi đã có feature/ID thì độ liên quan quan trọng hơn ngày; feature lâu không sửa có thể cần log từ nhiều tháng trước. “Không đọc log cũ mặc định” không có nghĩa xóa log cũ, xóa anchor hoặc mất lịch sử. Không đề xuất tự xóa log vì quá 30/90 ngày.

Ví dụ: sửa `sr_001` → owner trạm + kết quả tìm 1–3 mục Sông liên quan + pending; không nạp toàn lịch sử Phase0/1/2. Nếu log về gallery retry riêng card cũ nhưng owner vẫn hiệu lực, làm theo contract gallery; chỉ mở decision log khi cần xác minh. Khi CHANGELOG tăng nhiều lần, AI vẫn nhận các đoạn được chọn thay vì cả file; không cam kết token cố định vì độ dài từng mục và phạm vi audit khác nhau.

## 6. Luồng ghi sau này, theo từng loại việc

| Loại việc | Đọc trước | Viết/cập nhật | Khi nào được thêm file |
|---|---|---|---|
| Feature mới | Owner vùng liên quan + log gần nhất + scope/flow nếu bị ảnh hưởng | Plan review tiếng Việt khi cần Founder review; contract và code; log 1 mục; index dẫn owner | Chưa có owner hoặc cần review độc lập có bảng/flow đủ lớn; khai báo consumer và thay thế file nào |
| Update feature cũ | Owner/đúng ID, decision và code/API hiện tại | Sửa owner đúng mục; giữ phần không bị yêu cầu; log delta/evidence/revision | Không tạo `v2`, `new`, `final` chỉ vì task mới; ưu tiên sửa owner |
| Fix bug | Owner acceptance, log/regression gần nhất và source lỗi | Code + kiểm phù hợp; log nguyên nhân/phạm vi/check/pending; owner chỉ đổi nếu contract cần làm rõ | Bug nhỏ không tạo report riêng; điều tra dài chưa chốt có thể dùng heading trong owner/plan review |
| Thêm/sửa docs | Index/owner, tìm nội dung tương tự và incoming refs | Sửa đúng nơi; sửa index/link nếu đổi đường dẫn; log thay đổi docs | Chỉ thêm khi nội dung độc lập, có tên ổn định, owner rõ và tuyến đọc sử dụng |
| Thêm/sửa rules | AGENTS và owner của luật, quyết định Founder | Rule ngắn/ID ở AGENTS; chi tiết tại owner; router/navigator sửa route khi cần; log lý do/hiệu lực | Không thêm cùng rule vào README, SETUP, lockfile và nhiều skill |
| Art/game/mechanic | Plan/contract, registry/manifest, Admin instance và gallery contract | Owner/art provenance/manifest, runtime chung preview-client, gallery revision và log | Prompt sidecar mới cho asset mới là hợp lệ; không tạo plan phụ chỉ để báo đã generate |
| ENV/config/script | SETUP đúng phần, README commands, config/code an toàn | README/SETUP phần hướng dẫn có tác động; `.env.example` chỉ actual ENV delta; log 1 mục | Không file handoff ENV; không đọc ENV thật, không ghi `no new ENV` vào template |
| Kết thúc/dừng/resume | Mục log của task + owner gate | Cập nhật một mục log task với next action/điều kiện/pending, giữ ID | Không tạo handoff/report mới chỉ để chép lại trạng thái |

Một mục log có **task ID, feature ID, ngày sự kiện, quyết định/phạm vi được cho phép, thay đổi, evidence/check thực tế, revision liên quan, hạn chế/manual QA, next action và link owner**. Trong cùng task update mục đó, task khác giữ mục khác kể cả cùng ngày. Cùng câu chữ nhưng khác revision/QA không phải bản trùng. Nội dung spec thay đổi phải được cập nhật vào owner, không chỉ ghi log.

Chỉ mục đầu CHANGELOG trỏ tới anchor feature/task. Trạng thái mới nhất theo feature nằm ở mục task mới nhất có nguồn; chỉ mục không chép lại trạng thái thành một nơi thứ hai. Bản nhập lịch sử giữ nguồn, ngày gốc và ngày nhập tách biệt. Đoạn trùng phải có link tới đoạn giữ lại, tránh heading rỗng sau dedupe. Không tách thêm nhiều file log theo ngày/phase.

## 7. Tám file đề nghị xóa sau đổi link và kiểm coverage

Các file dưới đây hiện không chứa spec độc lập. Số incoming refs là số file tham chiếu tìm được, gồm cả lịch sử provenance trong CHANGELOG; đường dẫn nguồn lịch sử dạng inline code phải được phân biệt với link cần còn tồn tại.

| File | Đích hiện có | File tham chiếu | Điều kiện xóa |
|---|---|---:|---|
| `docs/phases/phase-02-admin-platform/admin-ui-implementation-report.md` | `docs/CHANGELOG.md#log-0077` | 2 | Giữ anchor/nội dung lịch sử, sửa link source/config; không xóa trước kiểm. |
| `docs/phases/phase-02-admin-platform/mobile-voice-implementation-report.md` | `docs/CHANGELOG.md#log-0076` | 5 | Giữ anchor/nội dung lịch sử, sửa link source/config; không xóa trước kiểm. |
| `docs/phases/phase-02-admin-platform/performance-implementation-report.md` | `docs/CHANGELOG.md#log-0079` | 7 | Giữ anchor/nội dung lịch sử, sửa link source/config; không xóa trước kiểm. |
| `docs/phases/phase-02-admin-platform/runtime-integration-report.md` | `docs/CHANGELOG.md#log-0078` | 5 | Giữ anchor/nội dung lịch sử, sửa link source/config; không xóa trước kiểm. |
| `docs/reports/client-performance-implementation-2026-10-05.md` | `docs/CHANGELOG.md#log-0084` | 3 | Giữ anchor/nội dung lịch sử, sửa link source/config; không xóa trước kiểm. |
| `docs/reports/family-account-switch-2026-10-05.md` | `docs/CHANGELOG.md#log-0080` | 3 | Giữ anchor/nội dung lịch sử, sửa link source/config; không xóa trước kiểm. |
| `docs/reports/google-login-mobile-investigation-2026-10-05.md` | `docs/CHANGELOG.md#log-0081` | 0 | Giữ anchor/nội dung lịch sử, sửa link source/config; không xóa trước kiểm. |
| `docs/reports/iphone12-character-return-2026-10-05.md` | `docs/CHANGELOG.md#log-0082` | 0 | Giữ anchor/nội dung lịch sử, sửa link source/config; không xóa trước kiểm. |

Xóa stub có thể làm bookmark file cũ ngoài repo mất đích; giữ bảng `old path → new anchor` trong index và inventory để tra cứu, không hứa redirect filesystem tự hoạt động. Nếu phát hiện công cụ ngoài repo đang yêu cầu đường dẫn, giữ stub tới khi đổi consumer. Đề xuất 8 là danh sách ứng viên đã rõ cấu trúc, không phải quyền xóa ngay.

## 8. Bảy ứng viên gộp — chưa đủ điều kiện xóa

| File nguồn | Nơi nhận dự kiến | Nội dung cần bảo toàn |
|---|---|---|
| `docs/phases/phase-03-grade1-expansion/antigravity-source-plan.md` | `founder-review-plan.md §A00 → CHANGELOG lịch sử` | Phần thân 36.862 ký tự trùng nguyên văn phụ lục A00; giữ lời cảnh báo ARCHIVE và nguồn. |
| `docs/phases/phase-03-grade1-expansion/founder-review-plan.md` | `implementation-plan.md + CHANGELOG lịch sử` | P01–P10 và A00 có bảng/ý tưởng riêng; lập bản đối chiếu từng mục, giữ lịch sử 64 màn, không áp dụng scope cũ. |
| `docs/phases/phase-03-grade1-expansion/implementation-technical-notes.md` | `implementation-plan.md / mechanic-contracts.md / content-admin-integration.md + CHANGELOG` | Gộp theo nội dung kỹ thuật; chưa chứng minh mọi đoạn đã có đích nên chưa đủ điều kiện xóa. |
| `docs/phases/phase-03-grade1-expansion/addition-village-delivery.md` | `addition-village-gameplay-review-2026-10-04.md + CHANGELOG` | Đề cũ 19 placement và source fallback phải thành lịch sử; giữ ID, câu hỏi, asset, dữ kiện riêng. |
| `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md` | `addition-village-gameplay-review-2026-10-04.md + CHANGELOG` | Snapshot 12 trạm không là catalog hiện hành; giữ campaign/reward/mapping và evidence theo revision. |
| `docs/reports/client-performance-ai-handoff-2026-10-05.md` | `docs/architecture/client-performance.md + CHANGELOG` | Hợp nhất phương án kỹ thuật với plan Founder, bảo toàn giới hạn đo và mọi acceptance. |
| `docs/reports/client-performance-founder-review-2026-10-05.md` | `docs/architecture/client-performance.md + CHANGELOG` | Giữ bản giải thích tiếng Việt, quyết định Founder và liên kết provenance; không mất checklist mobile. |

Đích gộp không được nhận cả plan cũ như spec hiện hành. Tách **contract còn hiệu lực** vào owner, **phương án/phiên bản lịch sử** vào CHANGELOG dưới nhãn nguồn/status rõ. `antigravity-source-plan.md` → phụ lục A00 là bước trung gian; nếu file chứa A00 tiếp tục gộp thì đích cuối phải có toàn thân gốc một lần. Không xóa file nguồn và file chứa phụ lục cùng lúc khi chưa có bản cuối được kiểm hash/body.

Các plan còn lại, kể cả ngày cũ, chưa có chứng cứ thay thế hết nên giữ. Khi gộp thành file quá dài thì dùng heading/index và chỉ đọc từng đoạn; không hy sinh bảng chi tiết để giảm dòng. Không coi các bảng gameplay khác nhau là trùng chỉ vì cùng mechanic.

## 9. Điều kiện bắt buộc trước mỗi lần xóa

1. Chụp inventory hash nguồn tại thời điểm làm; nếu file thay đổi từ audit, đọc/diff lại trước áp dụng. Không ghi đè chỉnh sửa Founder hoặc chat khác.
2. Lập ma trận **đường dẫn + heading nguồn → đường dẫn + anchor đích → giữ nguyên/gộp trùng/lịch sử/thay thế**. Mọi heading, bảng, Mermaid, prompt, ID và quyết định riêng phải có đích hoặc lý do được Founder duyệt; không chỉ kiểm vài keyword.
3. Kiểm bảng đủ hàng, screen/level/mechanic/asset IDs, câu hỏi/đáp án/campaign/boss, luật/progression/parent quyền, revision/check/pending, nguồn/licensing. Phần được duyệt không mất chi tiết; phần chưa duyệt không thành đã duyệt.
4. Tìm link Markdown, HTML anchors, inline paths và source/scripts/manifests/config references. Kiểm path tương đối sau move, heading anchors, links ngoài tập tìm kiếm đã biết. Asset registry/consumer quyết định nhu cầu giữ prompt.
5. Backup nguồn ứng viên bằng file snapshot ngoài tuyến docs đang đọc, có hash và manifest phục hồi; không chứa ENV/secret. Không tự commit/push để làm backup. Không chỉ chuyển cả đống Markdown sang folder archive rồi lại cho AI đọc mặc định.
6. Gộp và đổi references trước, kiểm nội dung/links trước, xóa cuối. Diff trước/sau để chứng minh unique content không mất. Không xóa theo ngày cũ, zero incoming ref, file dài hay “phase done”.
7. Trình Founder danh sách đối chiếu cụ thể trước gộp/xóa: nguồn→đích, thông tin giữ, mâu thuẫn và kết luận; với asset thêm cặp ảnh/prompt và version thay thế. Chờ Founder xác nhận kết luận/danh sách rồi mới thực hiện phần phụ thuộc; không chỉ xin duyệt tiêu chí chung khi chưa có evidence.
8. Chạy checks và mô phỏng bằng việc truy tài liệu cho các task §10. Nếu thiếu thông tin hoặc consumer thì phục hồi đúng file từ backup và sửa mapping; không bù bằng phỏng đoán.

Ngày cũ/superseded chỉ là tín hiệu khảo sát. Với file có thông tin riêng, mặc định giữ cho tới khi gate chứng minh đủ. License/font provenance, ảnh/prompt đang dùng và tài liệu future feature chưa được triển khai được bảo vệ. Version ảnh/prompt cũ đã xác minh unused được đề xuất xóa theo §2.1; không bảo vệ toàn bộ version cũ chỉ vì từng được generate.

## 10. Các gói thực hiện và tiêu chí Founder review

| Gói | Thực hiện sau duyệt | Evidence để kết thúc |
|---|---|---|
| A — Nguồn chuẩn và routing | Tạo docs index, sửa policy/router/navigator/lockfile; đối chiếu từng rule AGENTS | Ma trận toàn bộ luật cũ→mới, không mất hạn chế; task chọn được owner rõ |
| B — Log | Index task/feature tự sinh + helper đọc chọn lọc theo §5.1; giữ 221 anchor baseline, kiểm lịch sử/dedupe/source/status | Mỗi đoạn có nguồn, tìm đúng feature/ID; index stale phải phát hiện; không bỏ pending/decision còn hiệu lực vì cũ |
| C — 8 stub | Rewire refs, coverage, backup rồi xóa file đã đạt gate | Không link/code consumer gãy; 8 nguồn có đích tìm lại được |
| D — 7 file gộp | Xử lý từng file, không bulk; đối chiếu bảng/rule/ID, trình Founder kết luận và nghiệm thu coverage trước xóa | Danh sách nguồn→đích từng heading, Founder xác nhận, số file thật đạt gate và file còn phải giữ |
| D2 — Ảnh/version/prompt | Kiểm từng cặp ảnh/prompt theo §2.1; giữ active/reference/future, đề xuất bỏ obsolete unused | Danh sách consumer/bản thay thế/hash, kết luận Founder xác nhận, references/manifest còn đúng sau xóa |
| E — Owner/spec | Gỡ mâu thuẫn scope, giảm sao chép MASTER/FLOW/README/SETUP; index mọi owner còn lại | Chỉ sửa thông tin có căn cứ, bảo toàn future proposals; live Admin chưa kiểm ghi rõ |
| F — Chống tái phát | Nâng checker docs và route manifest, thêm lệnh check trong package | Check locallinks/anchors/owner coverage/rule mapping/retired paths; nội dung ngữ nghĩa vẫn review diff |
| G — Handoff | Một log task tổng hợp kết quả, số file trước/sau, những gì giữ và bước resume | Founder thấy diff và có thể tra feature cũ, Phase3 vẫn dừng tới khi yêu cầu resume |

Không cần tự browser game cho tái tổ chức tài liệu. Chạy `pnpm check:docs-log-policy` hiện có; mở rộng checker mới để kiểm link/owner/retired paths và chạy lại sau migration. Nếu sửa script/config thì kiểm chức năng phù hợp; không chạy build/gameplay rộng chỉ để báo PASS đẹp. Checker phải loại ENV thật/secret và không tự sửa/xóa file. Checker coverage/link/anchor và freshness nằm tại `scripts/check-docs.cjs`; helper có regression riêng `scripts/check-doc-log-reader.cjs`. Coverage hash không thay review ngữ nghĩa.

**Bài kiểm luồng đọc:** yêu cầu AI chỉ ra owner/log/decision cần đọc cho (1) game Sông mới Admin-first, (2) fix gallery retry một card, (3) OAuth mobile, (4) sửa popup chinh phục, (5) thay asset map không header/node/actor, (6) replay game Admin chưa có generator, (7) thay ENV, (8) resume trạm đã duyệt. Mỗi bài phải tìm được luật/flow/acceptance và phần manual QA pending; không cần đọc mọi phase/prompt. Ghi danh sách file/heading đã đọc để Founder kiểm luồng.

**Mục tiêu số lượng:** baseline 348; riêng 8 stub nếu đạt gate giúp giảm 8. Tối đa 7 ứng viên gộp nữa chỉ giảm khi coverage đạt. Có plan/index và có thể một owner performance mới nên số cuối phải tính từ file thực tế; chưa cam kết giảm xuống 50/100 hoặc xóa đủ 15. Phần giảm context lớn nhất đến từ không đọc 220 prompt/38 skill mặc định, không nhúng specs lặp vào rules và không đọc toàn nhật ký. Số ảnh/prompt version cũ xóa thêm chỉ tính sau audit §2.1 và Founder xác nhận, không nằm trong 8 stub/7 file gộp.

## 11. Danh sách 90 tài liệu/rules: hành động từng file

Đây là inventory baseline; file plan/CSV vừa tạo không nằm trong 348. “GIỮ / ĐỊNH TUYẾN” nghĩa chưa được xóa, cần index đúng việc; không phải yêu cầu đọc file trong mọi task. Nếu phát hiện log còn sót thì chuyển có coverage, giữ nguyên phần kỹ thuật. 220 prompt và 38 skill có từng path/hash/action trong CSV; prompt đang ở bước cần phân loại theo §2.1, chưa chốt giữ/xóa từng ảnh. Ngoại lệ navigator đã ghi rõ bên dưới.

| File | Dòng | Hành động đề xuất | Nội dung sửa/giữ và đích |
|---|---:|---|---|
| `AGENTS.md` | 111 | **SỬA** | Giữ rules bắt buộc ngắn với ID ổn định; chuyển chi tiết sang owner, sửa §5/§7/§13 rõ phạm vi; không mất quyền/hạn chế. Đã bổ sung riêng §24/§25 theo review Founder; 111 là số dòng baseline. |
| `README.md` | 517 | **SỬA** | Giới thiệu, kiến trúc tổng quan, lệnh nhanh và link; hướng dẫn cài/deploy chi tiết chỉ ở SETUP. |
| `SETUP_AND_DEPLOYMENT.md` | 397 | **SỬA** | Cài đặt/ENV/deploy/troubleshooting hiện hành; không lịch sử task hoặc hợp đồng gameplay. |
| `apps/game/public/assets/shared/fonts/README.md` | 3 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `apps/web/src/components/ui/LICENSE.md` | 21 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/CHANGELOG.md` | 3871 | **SỬA** | Giữ một log, anchor và provenance; metadata/index tự sinh và helper đọc theo §5.1, không nạp lịch sử cũ mặc định; không bỏ pending/decision còn hiệu lực. |
| `docs/FULL_SCREEN_FLOW.md` | 475 | **SỬA** | Screen ID và chuyển trạng thái; link mechanic/asset/owner thay sao chép toàn contract. |
| `docs/MASTER_PLAN.md` | 1963 | **SỬA** | Scope/kiến trúc tổng; bỏ chi tiết trùng owner sau đối chiếu; lịch sử phạm vi gắn rõ; không tự tính lại tổng node. |
| `docs/agent-skill-validation.md` | 151 | **SỬA** | Giữ tiêu chí kiểm skill; sự kiện nghiệm thu R.1 chuyển log, không xóa fixture/evidence cần tra. |
| `docs/architecture/universal-practice-engine.md` | 99 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/art-bible.md` | 182 | **SỬA** | Owner phong cách; skill art giữ hướng dẫn dùng, không tạo bảng màu đối lập. |
| `docs/documentation-policy.md` | 23 | **SỬA** | Nguồn duy nhất quy trình viết/đọc/gộp/xóa docs, owner và điều kiện tạo tài liệu mới. |
| `docs/golden-ref-briefs.md` | 118 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/README.md` | 53 | **SỬA** | Index phase/gate; bỏ số 110/111/12 lỗi thời ở vai trò hiện hành, không nhúng tiến độ lịch sử. |
| `docs/phases/mobile-fullscreen-review-2026-10-04.md` | 281 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-00-foundation/README.md` | 13 | **SỬA** | Giữ nền tảng và link; evidence nghiệm thu vào log, không bắt đọc Phase0 mỗi task. |
| `docs/phases/phase-01-mvp-client/01-screen-mockups.md` | 46 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-01-mvp-client/02-asset-generation.md` | 382 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-01-mvp-client/02-region-path-interaction-plan.md` | 44 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-01-mvp-client/03-client-ui-animation.md` | 363 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-01-mvp-client/03F-puzzle-gate-delivery.md` | 38 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-01-mvp-client/README.md` | 20 | **SỬA** | Index baseline/owner và link log; tách 10 seed lịch sử khỏi placement bổ sung. |
| `docs/phases/phase-01-mvp-client/gameplay-refactor-plan-review.md` | 147 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-01-mvp-client/mockups/README.md` | 18 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md` | 240 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-01-mvp-client/screen-inventory.md` | 514 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/01-screen-mockups.md` | 32 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/02-assets.md` | 32 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/03-admin-cms.md` | 93 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/04-exam-client.md` | 33 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/05-verification.md` | 24 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/README.md` | 108 | **SỬA** | Index Admin/exam/OCR; gate có owner, progress đọc log đúng mục. |
| `docs/phases/phase-02-admin-platform/admin-ui-implementation-report.md` | 3 | **XÓA SAU ĐỔI LINK** | Chỉ còn 3 dòng tiêu đề/link; kiểm coverage lịch sử trước xóa. Đích: `docs/CHANGELOG.md`. |
| `docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md` | 210 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/asset-resource-matrix.md` | 58 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/exam-completion-effects-plan.md` | 59 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/fixtures/README.md` | 24 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/implementation-plan.md` | 209 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/mobile-transition-vietnamese-voice-plan.md` | 189 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/mobile-voice-implementation-report.md` | 3 | **XÓA SAU ĐỔI LINK** | Chỉ còn 3 dòng tiêu đề/link; kiểm coverage lịch sử trước xóa. Đích: `docs/CHANGELOG.md`. |
| `docs/phases/phase-02-admin-platform/mockups/README.md` | 46 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/open-issues.md` | 74 | **SỬA** | Giữ issue ID/điều kiện đóng chưa giải quyết; sự kiện kiểm/đóng ở log, không dựng log thứ hai. |
| `docs/phases/phase-02-admin-platform/performance-implementation-report.md` | 3 | **XÓA SAU ĐỔI LINK** | Chỉ còn 3 dòng tiêu đề/link; kiểm coverage lịch sử trước xóa. Đích: `docs/CHANGELOG.md`. |
| `docs/phases/phase-02-admin-platform/performance-optimization-plan.md` | 194 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/runtime-integration-report.md` | 3 | **XÓA SAU ĐỔI LINK** | Chỉ còn 3 dòng tiêu đề/link; kiểm coverage lịch sử trước xóa. Đích: `docs/CHANGELOG.md`. |
| `docs/phases/phase-02-admin-platform/screen-inventory.md` | 83 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-02-admin-platform/seven-new-mini-games-plan.md` | 548 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/01-screen-delta-mockups.md` | 125 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/02-client-ui-animation.md` | 196 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/03-mockup-generation-prompts.md` | 139 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/03m-bus-stop-interaction.md` | 28 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/04-asset-generation-prompts.md` | 262 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/05-asset-review.md` | 58 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/06-grade1-scenes.md` | 76 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/README.md` | 94 | **SỬA** | Index theo đảo/mechanic; chỉ dẫn nguồn Sông 15 trạm; đánh dấu Phase3 tạm dừng theo yêu cầu hiện tại trong log. |
| `docs/phases/phase-03-grade1-expansion/addition-village-delivery.md` | 72 | **GỘP; CHƯA ĐƯỢC XÓA** | Đề cũ 19 placement và source fallback phải thành lịch sử; giữ ID, câu hỏi, asset, dữ kiện riêng. Đích: `addition-village-gameplay-review-2026-10-04.md + CHANGELOG`. |
| `docs/phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md` | 294 | **SỬA** | Owner tiếng Việt của Làng sau gộp; 12-trạm là snapshot, 15 theo Founder/Admin phải có provenance kiểm lại khi resume. |
| `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md` | 50 | **GỘP; CHƯA ĐƯỢC XÓA** | Snapshot 12 trạm không là catalog hiện hành; giữ campaign/reward/mapping và evidence theo revision. Đích: `addition-village-gameplay-review-2026-10-04.md + CHANGELOG`. |
| `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md` | 88 | **SỬA** | Owner duy nhất gallery; retry riêng card là luật mới, full batch/resume/retention còn hiệu lực. |
| `docs/phases/phase-03-grade1-expansion/antigravity-source-plan.md` | 376 | **GỘP; CHƯA ĐƯỢC XÓA** | Phần thân 36.862 ký tự trùng nguyên văn phụ lục A00; giữ lời cảnh báo ARCHIVE và nguồn. Đích: `founder-review-plan.md §A00 → CHANGELOG lịch sử`. |
| `docs/phases/phase-03-grade1-expansion/asset-reuse-matrix.md` | 239 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/catalog-source-audit-2026-10-04.md` | 190 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/content-admin-integration.md` | 76 | **SỬA** | Owner blueprint/revision/placement/form/OCR/preview/parent unlock; nguồn chuẩn Admin và client cache. |
| `docs/phases/phase-03-grade1-expansion/curriculum-level-map.md` | 978 | **SỬA** | Giữ register/mapping/nguồn SGK; phân biệt 64-row lịch sử và mapping đảo hiện hành, không suy số màn từ tài liệu cũ. |
| `docs/phases/phase-03-grade1-expansion/founder-review-plan-2026-10-03.md` | 446 | **SỬA** | Giữ review/33 công thức/35 profile/ý tưởng chưa triển khai; chỉ rõ phần phân bổ cũ bị plan đảo thay thế. |
| `docs/phases/phase-03-grade1-expansion/founder-review-plan.md` | 560 | **GỘP; CHƯA ĐƯỢC XÓA** | P01–P10 và A00 có bảng/ý tưởng riêng; lập bản đối chiếu từng mục, giữ lịch sử 64 màn, không áp dụng scope cũ. Đích: `implementation-plan.md + CHANGELOG lịch sử`. |
| `docs/phases/phase-03-grade1-expansion/implementation-plan.md` | 332 | **SỬA** | Đầu mối lộ trình Phase3 sau gộp; scope cũ thành lịch sử, chi tiết giao cho contract/plan đảo. |
| `docs/phases/phase-03-grade1-expansion/implementation-technical-notes.md` | 157 | **GỘP; CHƯA ĐƯỢC XÓA** | Gộp theo nội dung kỹ thuật; chưa chứng minh mọi đoạn đã có đích nên chưa đủ điều kiện xóa. Đích: `implementation-plan.md / mechanic-contracts.md / content-admin-integration.md + CHANGELOG`. |
| `docs/phases/phase-03-grade1-expansion/island-clear-celebration.md` | 54 | **SỬA** | Owner popup chinh phục lần đầu; giữ toàn điều kiện childId/boss/reward/reduced motion/audio. |
| `docs/phases/phase-03-grade1-expansion/mechanic-contracts.md` | 76 | **SỬA** | Owner hành vi/validator/runtime shared; đối chiếu nội dung technical notes trước gộp. |
| `docs/phases/phase-03-grade1-expansion/nang-cap-mini-game-va-cau-hinh-admin.md` | 243 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/phase-03-grade1-expansion/npc-island-cast.md` | 40 | **SỬA** | Owner identity/cast/action frame; giữ canonical, không chép roster vào các rules khác. |
| `docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md` | 251 | **SỬA** | Giữ ma trận manual QA/profile/33 công thức; sự kiện triển khai vào log, route chọn đúng gate. |
| `docs/phases/phase-03-grade1-expansion/screen-inventory.md` | 98 | **SỬA** | Owner danh sách screen/layout/states, liên kết package/asset; không trộn số profile với node. |
| `docs/phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md` | 113 | **SỬA** | Owner prompt art/audio: sông lớn/cầu, nền sạch không header/node/actor/UI; giữ reference Rừng/Cộng và lineage. |
| `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md` | 98 | **SỬA** | Hợp đồng thực thi/API/cache/rollout; progress sang log, không chép toàn bảng 15 trạm. |
| `docs/phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md` | 342 | **SỬA** | Giữ đầy đủ 15 trạm, 3 mini game mới, 3 extension, miền số, flow/animation/audio và phản hồi đã duyệt; không rút gọn. |
| `docs/phases/phase-03-grade1-expansion/verification-and-release.md` | 51 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/phases/shared-asset-screen-workflow.md` | 109 | **SỬA** | Owner chung asset/reuse/Zero Mockup Crop/context/từng màn; rules và skill dẫn đúng mục. |
| `docs/reports/client-performance-ai-handoff-2026-10-05.md` | 80 | **GỘP; CHƯA ĐƯỢC XÓA** | Hợp nhất phương án kỹ thuật với plan Founder, bảo toàn giới hạn đo và mọi acceptance. Đích: `docs/architecture/client-performance.md + CHANGELOG`. |
| `docs/reports/client-performance-founder-review-2026-10-05.md` | 95 | **GỘP; CHƯA ĐƯỢC XÓA** | Giữ bản giải thích tiếng Việt, quyết định Founder và liên kết provenance; không mất checklist mobile. Đích: `docs/architecture/client-performance.md + CHANGELOG`. |
| `docs/reports/client-performance-implementation-2026-10-05.md` | 3 | **XÓA SAU ĐỔI LINK** | Chỉ còn 3 dòng tiêu đề/link; kiểm coverage lịch sử trước xóa. Đích: `docs/CHANGELOG.md`. |
| `docs/reports/family-account-switch-2026-10-05.md` | 3 | **XÓA SAU ĐỔI LINK** | Chỉ còn 3 dòng tiêu đề/link; kiểm coverage lịch sử trước xóa. Đích: `docs/CHANGELOG.md`. |
| `docs/reports/google-login-mobile-investigation-2026-10-05.md` | 3 | **XÓA SAU ĐỔI LINK** | Chỉ còn 3 dòng tiêu đề/link; kiểm coverage lịch sử trước xóa. Đích: `docs/CHANGELOG.md`. |
| `docs/reports/iphone12-character-return-2026-10-05.md` | 3 | **XÓA SAU ĐỔI LINK** | Chỉ còn 3 dòng tiêu đề/link; kiểm coverage lịch sử trước xóa. Đích: `docs/CHANGELOG.md`. |
| `docs/skills-lock.md` | 98 | **SỬA** | Chỉ phiên bản, nguồn, license, hash, phạm vi skill; rules workflow dẫn owner, không lặp gallery/ENV/dispatch. |
| `docs/smoke-tests/sample-art-prompt.md` | 30 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/smoke-tests/sample-diegetic-ui.md` | 19 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `docs/ui-mockups/README.md` | 20 | **GIỮ / ĐỊNH TUYẾN** | Có vai trò đặc tả/plan/fixture/asset/license; chưa đủ chứng cứ thay thế đầy đủ. Chỉ bỏ log còn sót sau mapping. |
| `router/AGENTS.md` | 112 | **SỬA** | Chỉ định tuyến task→owner/skill/check; bỏ bản chép rules, số trạm và log hiệu lực lặp. |

### Skill, prompt, script và file mới có liên quan

| File/nhóm | Hành động đề xuất |
|---|---|
| `.agents/skills/phase-workflow-navigator/SKILL.md` | Sửa routing và bỏ scope/rules sao chép; là 1 trong 38 skill Markdown, không xóa |
| 37 Markdown skill còn lại | Giữ; nạp đúng skill/reference, không sửa upstream/license để giảm file |
| 220 `.prompt.md` và ảnh/version liên quan | Đối chiếu để phân loại: giữ active/reference/future; đề xuất xóa cặp ảnh cũ + prompt không còn dùng sau Founder xác nhận; chưa chốt số xóa. Không đọc cả kho mỗi task |
| `scripts/check-doc-log-policy.cjs` | Mở rộng hoặc kết hợp checker dependencies/owner; không khẳng định checker hiện tại bao phủ ngữ nghĩa |
| `package.json` | Đăng ký check docs và `docs:log` nếu helper §5.1 được triển khai; không thêm dependency chỉ để đếm Markdown |
| `docs/changelog-index.json` mới có điều kiện | Metadata tự sinh theo §5.1, source hash/anchor/range; không là log/spec thứ hai |
| `scripts/read-doc-log.cjs` mới có điều kiện | Helper build/query index, lọc feature/ID/recent/open/decision và trả đoạn liên quan; không nạp toàn log vào context |
| `docs/README.md` mới | Index ngắn, route theo task/owner, mapping retired path; không thành spec/log thứ hai |
| `docs/architecture/client-performance.md` mới có điều kiện | Nhận đầy đủ hai performance report sau Founder duyệt gộp; plan tiếng Việt + contract, events nằm log |
| `.env.example` | Không đổi trong gói tái tổ chức nếu không actual ENV delta; không đọc ENV thật |
| Plan này + CSV đi kèm | Giữ để review và làm baseline migration; sự kiện triển khai tương lai chỉ trong CHANGELOG |

## 12. Founder đã duyệt và phạm vi xác nhận còn lại

Founder đã đồng ý cả ba việc: (1) tổ chức theo owner/log duy nhất/đọc theo task và triển khai index/helper tự sinh, (2) xóa 8 report chuyển hướng sau coverage/link checks, (3) gộp 7 nguồn cũ bảo toàn thông tin riêng. Không cần xin duyệt lại các bước đó. Bảng/file nguồn trong §7/§8/§11 là inventory trước migration; đích sau migration tra `documentation-migration-map.json`, kết quả/checks đọc log task `documentation-reorganization-2026-10-05`.

Rules ảnh/prompt giữ bản mới nhất Founder chốt và đọc log chọn lọc vẫn hiệu lực. Founder đã xác nhận riêng **13 cặp ảnh/prompt ở §13**; 10 ảnh còn dependency giữ nguyên. Chỉ trình lại nếu audit tiếp phát hiện mâu thuẫn hoặc cần xử lý ngoài danh sách đã duyệt. Không suy approval plan thành xác nhận tất cả 220 prompt đều unused; không duyệt lại gameplay Sông đã chốt. Future ideas/tables được giữ, không biến historical snapshot thành spec hiện hành.

[CSV kiểm kê đủ 348 file](documentation-reorganization-inventory-2026-10-05.csv) chứa hash, incoming references và quyết định dự kiến để kiểm lại khi triển khai. CSV là evidence khảo sát, không phải nguồn thay thế spec.

## 13. Danh sách ảnh/version/prompt đã được Founder xác nhận

[CSV toàn bộ 220 prompt](asset-prompt-usage-audit-2026-10-05.csv) ghi cặp ảnh/registry/hash và phần còn cần tra theo ID. [CSV 23 ảnh version cũ](asset-version-cleanup-review-2026-10-05.csv) có đường dẫn/hash/reference/bản thay thế. Audit tĩnh kiểm 293 ảnh trong asset/mockup folders, source/docs và registry; chưa xác minh live Admin/history/offline snapshots. Founder đã xác nhận dọn 13 cặp ở §13.1 và giữ 10 ảnh ở §13.2. Kết quả/checks ở log task; CSV giữ snapshot audit và cột outcome, [manifest cleanup](asset-version-cleanup-manifest.json) giữ hash/đích thay thế. Không suy approval cleanup thành nghiệm thu Canvas hoặc publish Sông.

### 13.1 Founder đã duyệt dọn 13 ảnh cũ và 13 prompt, giữ bản thay thế

11 ảnh không thấy consumer tĩnh trong tập tìm; 2 ảnh `cube-v1` và concept cầu Sông V2 còn reference cần chuyển (kể cả sidecar V3). Chốt danh sách đồng nghĩa xác nhận dùng các bản thay thế bên dưới; trước xóa vẫn kiểm consumer/revision/future khác vai trò, chuyển reference và giữ prompt/thông số còn cần. Nếu phát hiện dependency chưa thể chuyển, giữ riêng file đó và báo lý do. Dọn cặp prompt nếu có, không xóa prompt dùng chung cho asset khác.

| Ảnh đề nghị bỏ | Bản giữ/thay thế | Prompt cũ | Kết luận audit |
|---|---|---|---|
| `apps/game/public/assets/shared/props/closet/cat_headband-v1.png` | `apps/game/public/assets/shared/props/closet/cat_headband-v2.png` | `apps/game/public/assets/shared/props/closet/cat_headband-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/game/number-stone-v1.png` | `apps/game/public/assets/shared/props/game/number-stone-v2.png` | `apps/game/public/assets/shared/props/game/number-stone-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/game/orchard-cart-body-v1.png` | `apps/game/public/assets/shared/props/game/orchard-cart-body-v2.png` | `apps/game/public/assets/shared/props/game/orchard-cart-body-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/phase3/bus-v1.png` | `apps/game/public/assets/shared/props/phase3/bus-v3.png` | `apps/game/public/assets/shared/props/phase3/bus-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/phase3/bus-v2.png` | `apps/game/public/assets/shared/props/phase3/bus-v3.png` | `apps/game/public/assets/shared/props/phase3/bus-v2.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/phase3/bus-stop-v1.png` | `apps/game/public/assets/shared/props/phase3/bus-stop-v2.png` | `apps/game/public/assets/shared/props/phase3/bus-stop-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/phase3/calendar-board-v1.png` | `apps/game/public/assets/shared/props/phase3/calendar-board-v2.png` | `apps/game/public/assets/shared/props/phase3/calendar-board-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/phase3/cube-v1.png` | `apps/game/public/assets/shared/props/phase3/cube-v2.png` | `apps/game/public/assets/shared/props/phase3/cube-v1.prompt.md` | ĐỀ NGHỊ XÓA SAU CẬP NHẬT REFERENCE |
| `apps/game/public/assets/shared/props/phase3/cuboid-v1.png` | `apps/game/public/assets/shared/props/phase3/cuboid-v2.png` | `apps/game/public/assets/shared/props/phase3/cuboid-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/settings/audio-speaker-v1.png` | `apps/game/public/assets/shared/props/settings/audio-speaker-v2.png` | `apps/game/public/assets/shared/props/settings/audio-speaker-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/settings/toggle-track-v1.png` | `apps/game/public/assets/shared/props/settings/toggle-track-v2.png` | `apps/game/public/assets/shared/props/settings/toggle-track-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `apps/game/public/assets/shared/props/status/offline-mail-v1.png` | `apps/game/public/assets/shared/props/status/offline-mail-v2.png` | `apps/game/public/assets/shared/props/status/offline-mail-v1.prompt.md` | ĐỀ NGHỊ XÓA — KHÔNG THẤY CONSUMER TĨNH |
| `docs/phases/phase-03-grade1-expansion/mockups/p3-sr-bridge-background-v2.png` | `docs/phases/phase-03-grade1-expansion/mockups/p3-sr-bridge-background-v3.png` | `docs/phases/phase-03-grade1-expansion/mockups/p3-sr-bridge-background-v2.prompt.md` | ĐỀ NGHỊ XÓA SAU CẬP NHẬT REFERENCE |

### 13.2 Giữ tạm 10 ảnh, không đưa vào lệnh xóa lúc này

| Nhóm | Số ảnh | Lý do / việc cần đối chiếu |
|---|---:|---|
| Runtime tile Sông v1–v4 | 4 | Vẫn có trong registry/manifest; cần kiểm Admin map revisions và sửa whitelist/reference trước dọn. V4 còn là input của script sửa seam v5. Không tự viết lại immutable revision. |
| Sheet NPC `*-generated-v1` của Rùa/Panda/Alpaca/Vịt/Rái Cá/Mèo | 6 | Phải kiểm lineage/reference/generation và phần đảo chưa làm; không xóa chỉ vì có sheet generated-v2. |

Bản concept cầu Sông V3 vẫn là reference được Founder duyệt, runtime tile V5 là asset riêng; không gộp hai vai trò. `p3-sr-path-v1.png` có prompt `p3-sr-path.prompt.md` khác tên và khác concept: giữ tạm, chưa có kết luận unused chỉ từ phép so filename. CSV không suy tên gần giống thành cùng asset. PNG/WebP/frame cần cho cùng bản hiện hành và phần chưa triển khai vẫn giữ.
