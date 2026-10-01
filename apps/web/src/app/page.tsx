import { GAME_TITLE } from '../../../../packages/shared-types/src/branding';
import React from 'react';

export default function AdminHomePage() {
  return (
    <main style={{ maxWidth: 860, margin: '40px auto', padding: '0 24px' }}>
      <header style={{ borderBottom: '3px solid #FF9F1C', paddingBottom: 16, marginBottom: 24 }}>
        <h1 style={{ color: '#5C3D2E', margin: 0, fontSize: 28 }}>
          🌲 {GAME_TITLE} — Phân Hệ Backend API & Auth
        </h1>
        <p style={{ color: '#8D5B4C', marginTop: 8, fontSize: 16 }}>
          Next.js Route Handlers cung cấp dịch vụ cho Game Client Phaser 4.2.1 từ <strong>Phase 1</strong>
        </p>
      </header>

      <section style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, border: '2px solid #FFE49E', marginBottom: 24 }}>
        <h2 style={{ color: '#E71D36', marginTop: 0, fontSize: 20 }}>
          🚀 Danh sách API Endpoints sẵn sàng phục vụ Game Client
        </h2>
        <ul style={{ lineHeight: 1.8, fontSize: 15 }}>
          <li>
            <code>GET/POST /api/auth/*</code>: Better Auth với Google OAuth (Tự động kích hoạt Dev Mock khi chưa có credentials)
          </li>
          <li>
            <code>GET/POST /api/child-profile</code>: Quản lý hồ sơ bé, đồng bộ nhân vật đã chọn (Character Continuity)
          </li>
          <li>
            <code>POST /api/learning/sync-attempts</code>: Tiếp nhận mẻ sự kiện làm bài (Idempotent Event Queue), tổng hợp 3 mức độ nhận thức & nút "LÀM LẠI CÂU SAI"
          </li>
          <li>
            <code>GET /api/health</code>: Kiểm tra trạng thái kết nối máy chủ và môi trường thực thi
          </li>
        </ul>
      </section>

      <section style={{ backgroundColor: '#E8F5E9', borderRadius: 16, padding: 20, border: '2px solid #81C784' }}>
        <h3 style={{ color: '#2E7D32', marginTop: 0, fontSize: 18 }}>
          ℹ️ Phân Kỳ Dự Án (Roadmap Status)
        </h3>
        <p style={{ margin: 0, fontSize: 14, color: '#1B5E20' }}>
          • <strong>Phase 1 (Hiện tại):</strong> Backend Route Handlers phục vụ Game Client chạy 10 màn chơi Rừng Số Học.<br/>
          • <strong>Phase 2:</strong> Giao diện Web Admin CMS quản trị kho đề thi, tải tài liệu PDF/DOCX và rà soát OCR sẽ được kích hoạt tại đây.
        </p>
      </section>
    </main>
  );
}
