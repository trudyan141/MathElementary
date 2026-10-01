# Issues còn mở — Phase 2

File này lưu vấn đề cần giải quyết sau; trạng thái delivery/gate vẫn ở README phase. Không dùng việc redesign/build PASS để đóng issue integration.

<a id="audio-001"></a>

## AUDIO-001 — Tiếng Việt natural và phản hồi tức thì

- **Trạng thái: OPEN**, cập nhật Founder 02/10/2026.
- **Vấn đề:** chưa tìm được cách đọc câu tiếng Việt động đủ natural và phản hồi tức thì trên browser/thiết bị mục tiêu. Synth phía server có độ trễ; giọng browser tùy OS/browser và chưa đồng nhất chất lượng.
- **Quyết định tạm:** dùng Web Speech/giọng browser sẵn có mặc định để ưu tiên phản hồi ngay, không chờ network synth. Chất lượng/giọng phụ thuộc thiết bị; không cam kết natural, offline hoặc 0ms trên mọi máy.
- **Evidence source:** `packages/shared-types/src/voice.ts` default Edge OFF/browser ON; `apps/game/src/services/audio.ts` gọi browser trực tiếp khi cloud OFF. Cấu hình DB/last-known-good có thể override default; chưa kiểm DB/deployment trong lượt docs này.
- **Admin:** `/settings/voice` đã dựng tạm; tiếp tục làm đẹp trong [plan Admin UI](admin-ui-redesign-plan.md). Preview tại máy Admin không chứng minh trải nghiệm trên máy bé. Giữ nhãn issue và phân biệt source default với active revision; không tự bật/publish cloud để sửa UI.
- **Không chặn:** CSS/components/shell và redesign các trang Admin.
- **Chưa nghiệm thu:** giải pháp VieNeu/Edge/cache cho natural + phản hồi tức thì. Các benchmark trước đây là bằng chứng thử nghiệm, không phải SLA thiết bị.

### Điều kiện xem xét giải quyết

1. Chốt với Founder tiêu chí nghe và ngân sách tap/play → first audible sound trên thiết bị/browser mục tiêu; đo warm/cold/cache miss/câu mới thay số, offline và concurrency nếu có server.
2. Founder nghe thử cùng bộ câu tiếng Việt, số/dấu toán, rapid count; kiểm mute/pause/đổi câu/scene và stale cancellation. Không dùng clip câu cũ cho prompt mới.
3. Ghi lựa chọn provider/host/cache và tradeoff thực tế; naturalness, first sound và độ phủ có evidence riêng. Không lấy thời gian lookup cache làm end-to-end latency.
4. Founder chấp nhận chất lượng và độ trễ; cập nhật docs/policy/integration evidence rồi mới đóng issue. Không tự mở browser khi chưa được phép.

### Khác biệt cần xử lý khi làm UI

Trang audio hiện còn copy “0ms/100% miễn phí” và ưu tiên Edge, không khớp quyết định browser default. Một số controls/publish phụ thuộc Edge availability; cần UI feedback trung thực khi API không hỗ trợ thao tác. UI task không tự thay contract/backend; ghi limitation và đề xuất fix riêng nếu cần.
