# Issues còn mở — Phase 2

File này lưu vấn đề cần giải quyết sau; trạng thái delivery/gate vẫn ở README phase. Không dùng việc redesign/build PASS để đóng issue integration.

<a id="audio-001"></a>

## AUDIO-001 — Tiếng Việt natural và phản hồi tức thì

- **Trạng thái: OPEN**, cập nhật Founder 02/10/2026.
- **Vấn đề:** chưa tìm được cách đọc câu tiếng Việt động đủ natural và phản hồi tức thì trên browser/thiết bị mục tiêu. Synth phía server có độ trễ; giọng browser tùy OS/browser và chưa đồng nhất chất lượng.
- **Luồng hiện hành:** ưu tiên Web Speech; thiếu API/giọng Việt, lỗi hoặc không bắt đầu trong1,5s dùng backend Edge TTS giọng nữ Ava Natural đa ngôn ngữ. Fallback không phụ thuộc cloud toggle Admin, cần mạng/provider; không cam kết offline hoặc phản hồi tức thì trên mọi máy.
- **Contract:** `browserTts.ts` phát hiện giọng/timeout; `audio.ts` chuyển fallback, hủy câu cũ và giữ mute; `/api/voice` chọn voice cố định cho `browserFallback:true`, không publish DB. Hướng dẫn tại [SETUP](../../../SETUP_AND_DEPLOYMENT.md#vietnamese-voice-worker); evidence triển khai/kiểm thực tế ở nhật ký tập trung.
- **Admin:** `/settings/voice` đã dựng tạm; tiếp tục làm đẹp trong [plan Admin UI](admin-ui-redesign-plan.md). Preview tại máy Admin không chứng minh trải nghiệm trên máy bé. Giữ nhãn issue và phân biệt source default với active revision; không tự bật/publish cloud để sửa UI.
- **Không chặn:** CSS/components/shell và redesign các trang Admin.
- **Chưa nghiệm thu:** giải pháp VieNeu/Edge/cache cho natural + phản hồi tức thì. Các benchmark trước đây là bằng chứng thử nghiệm, không phải SLA thiết bị.

### Điều kiện xem xét giải quyết

1. Chốt với Founder tiêu chí nghe và ngân sách tap/play → first audible sound trên thiết bị/browser mục tiêu; đo warm/cold/cache miss/câu mới thay số, offline và concurrency nếu có server.
2. Founder nghe thử cùng bộ câu tiếng Việt, số/dấu toán, rapid count; kiểm mute/pause/đổi câu/scene và stale cancellation. Không dùng clip câu cũ cho prompt mới.
3. Ghi lựa chọn provider/host/cache và tradeoff thực tế; naturalness, first sound và độ phủ có evidence riêng. Không lấy thời gian lookup cache làm end-to-end latency.
4. Founder chấp nhận chất lượng và độ trễ; cập nhật docs/policy/integration evidence rồi mới đóng issue. Không tự mở browser khi chưa được phép.

### UI sau redesign 02/10

Đã bỏ claim 0ms/miễn phí vĩnh viễn và ưu tiên Edge khỏi copy; hiển thị active policy từ API, cho nghe browser mặc định. API catalog vẫn khai báo Edge available tĩnh, không phải health check provider; `assertPublishableVoices` kiểm tên giọng cloud, chưa kiểm theo provider đang bật. Không đổi policy DB/deployment; AUDIO-001 vẫn OPEN.

## Runtime đã triển khai — 02/10/2026

Founder đã yêu cầu thực hiện cả bốn nhóm. [Báo cáo runtime và evidence](../../CHANGELOG.md#log-0078) thay nhận định source chưa có ở audit UI trước. Trạng thái các mục dưới: **IMPLEMENTED / integration deployment và Founder QA pending**, không còn chỉ là đề xuất code.

<a id="auth-001"></a>
## AUTH-001 — Capability & Google OAuth (Đã bãi bỏ MFA nội bộ)

- **Source: RESOLVED & SIMPLIFIED (02/10/2026).** Theo lệnh trực tiếp của Founder, đã bãi bỏ 100% cơ chế OTP/MFA nội bộ và grant 15 phút. Quyền quản trị xác thực trực tiếp qua Google OAuth + `ADMIN_EMAILS`, phân quyền `admin` / `editor` qua matrix capabilities. Không còn lỗi chặn lưu nháp hay cản trở thao tác biên soạn.
- **Nghiệm thu: READY.** Hoàn tất và tương thích hoàn toàn với luồng đăng nhập Google Admin hiện hành.

<a id="preview-001"></a>
## PREVIEW-001 — Canvas sandbox

- **Source: IMPLEMENTED.** Entry preview.html cùng Phaser; pinned revision/hash/runtime và bridge kiểm origin/source/session, dịch vụ memory-only.
- **Nghiệm thu: PENDING.** Kiểm trên OAuth/Neon/game origin/worker/provider thật theo [báo cáo](../../CHANGELOG.md#log-0078); không đóng toàn Phase 2 từ test mock/build.

<a id="publish-001"></a>
## PUBLISH-001 — Server publish gate

- **Source: IMPLEMENTED.** Compiler/scorer chung, canonical curriculum verified và accepted exact revision ở visibility/approval/finalize/exam create/dispatch; create chỉ draft.
- **Nghiệm thu: PENDING.** Kiểm trên OAuth/Neon/game origin/worker/provider thật theo [báo cáo](../../CHANGELOG.md#log-0078); không đóng toàn Phase 2 từ test mock/build.

<a id="ocr-001"></a>
## OCR-001 — Real document pipeline

- **Source: IMPLEMENTED.** Signed private R2 upload/checksum + Postgres leased worker, Gemini inline OCR, DOCX→PDF, source review thật, retry/cancel.
- **Nghiệm thu: PENDING.** Kiểm trên OAuth/Neon/game origin/worker/provider thật theo [báo cáo](../../CHANGELOG.md#log-0078); không đóng toàn Phase 2 từ test mock/build.

<a id="purge-001"></a>
## PURGE-001 — Evidence-based purge

- **Source: IMPLEMENTED.** Tracked source/rendered, DELETE+HEAD404, chờ PUT URL hết hạn, pending/failed/retry/TTL; legacy flag không coi là evidence.
- **Nghiệm thu: PENDING.** Kiểm trên OAuth/Neon/game origin/worker/provider thật theo [báo cáo](../../CHANGELOG.md#log-0078); không đóng toàn Phase 2 từ test mock/build.

<a id="exam-001"></a>
## EXAM-001 — Gameplay/run/response

- **Source: IMPLEMENTED.** Pinned adapter, owner-checked first/retry/practice, server score, carry-forward đúng, completion proof fail-closed, once-only rewards.
- **Nghiệm thu: PENDING.** Kiểm trên OAuth/Neon/game origin/worker/provider thật theo [báo cáo](../../CHANGELOG.md#log-0078); không đóng toàn Phase 2 từ test mock/build.

<a id="ui-qa-001"></a>
## UI-QA-001 — Founder manual QA còn pending (P2, OPEN)

- Agent chưa mở browser theo Rule 8. HTTP 200 không chứng minh responsive, keyboard hoặc thao tác có phiên OAuth/DB thật.
- Kiểm desktop/tablet/mobile, dialog focus/Escape, form validation/dirty, filters/cursor, 401/403, delete/hide 409, lỗi mutation, sign-out đổi tài khoản và audio trên thiết bị mục tiêu.
- Dirty guard hiện bảo vệ reload/đóng tab và link navigation; Back/Forward của browser chưa có blocker trong Next App Router. Cần xác nhận hành vi hoặc bổ sung theo workflow đã chọn.
- Đóng sau Founder QA; không tự nâng toàn Phase 2 thành production-ready.
