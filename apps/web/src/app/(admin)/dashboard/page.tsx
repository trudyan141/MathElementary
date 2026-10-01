'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface DashboardStats {
  kpis: {
    totalGames: number;
    publishedGames: number;
    totalJobs: number;
    totalExams: number;
    totalChildren: number;
    totalDispatches: number;
  };
  recentLogs: Array<{
    log_id: string;
    action: string;
    target_type: string;
    target_id: string;
    details?: any;
    created_at: string;
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(res => res.json())
      .then(resData => {
        setData(resData);
      })
      .catch(err => {
        console.error('Failed to load dashboard:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const kpis = data?.kpis || {
    totalGames: 10,
    publishedGames: 10,
    totalJobs: 0,
    totalExams: 0,
    totalChildren: 0,
    totalDispatches: 0
  };

  const logs = data?.recentLogs || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-amber-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-amber-950 flex items-center gap-2">
            <span>🌲</span> Tổng Quan Cổng Quản Trị Sư Phạm (Screen 14)
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Bảng điều khiển trung tâm quản lý kho game, pipeline đề thi trường học và giám sát học viên Lớp 1
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full border border-emerald-300">
            ✓ SGK Kết Nối Tri Thức
          </span>
          <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full border border-amber-300">
            Phase 2 Live
          </span>
        </div>
      </div>

      {/* 4 Khối Chỉ Số KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-wider">
            <span>Kho Game Lớp 1</span>
            <span className="text-xl">🎮</span>
          </div>
          <div className="text-3xl font-black text-stone-900">{kpis.totalGames}</div>
          <div className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
            <span>✓</span> {kpis.publishedGames} màn chơi đã xuất bản
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-wider">
            <span>Đề Thi Trường Học</span>
            <span className="text-xl">📄</span>
          </div>
          <div className="text-3xl font-black text-amber-900">{kpis.totalJobs}</div>
          <div className="text-xs text-stone-500 font-medium">
            Tài liệu nạp qua AI Gemini OCR
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-wider">
            <span>Bộ Đề Đã Phát</span>
            <span className="text-xl">📮</span>
          </div>
          <div className="text-3xl font-black text-stone-900">{kpis.totalExams}</div>
          <div className="text-xs text-amber-700 font-semibold">
            {kpis.totalDispatches} lượt phát tới hòm thư
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-wider">
            <span>Học Viên / Bé</span>
            <span className="text-xl">👶</span>
          </div>
          <div className="text-3xl font-black text-stone-900">{kpis.totalChildren}</div>
          <div className="text-xs text-stone-500 font-medium">
            Hồ sơ nhân vật Chibi hoạt động
          </div>
        </div>
      </div>

      {/* Lối Tắt Nhanh (Quick Actions) */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-stone-800">Thao Tác Nhanh (Quick Actions)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Link
            href="/documents/upload"
            className="p-4 rounded-xl border border-amber-200 bg-amber-50/50 hover:bg-amber-100/70 transition space-y-1 block"
          >
            <div className="text-2xl">📤</div>
            <div className="text-sm font-bold text-stone-900">Nạp Đề Thi (15A)</div>
            <div className="text-xs text-stone-600">Tải file PDF/ảnh scan trường học bóc tách AI</div>
          </Link>

          <Link
            href="/games/new"
            className="p-4 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 transition space-y-1 block"
          >
            <div className="text-2xl">➕</div>
            <div className="text-sm font-bold text-stone-900">Soạn Game Mới (16E)</div>
            <div className="text-xs text-stone-600">Tạo câu hỏi thủ công theo 5 dạng mini-game</div>
          </Link>

          <Link
            href="/exams/new"
            className="p-4 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 transition space-y-1 block"
          >
            <div className="text-2xl">📮</div>
            <div className="text-sm font-bold text-stone-900">Soạn Đề Thi (19)</div>
            <div className="text-xs text-stone-600">Lập bộ đề và phát vào hòm thư các bé</div>
          </Link>

          <Link
            href="/curriculum"
            className="p-4 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 transition space-y-1 block"
          >
            <div className="text-2xl">🌲</div>
            <div className="text-sm font-bold text-stone-900">Cây Kỹ Năng SGK (17)</div>
            <div className="text-xs text-stone-600">Quản lý chuẩn kiến thức 6 vùng canonical</div>
          </Link>
        </div>
      </div>

      {/* Bảng Nhật Ký Kiểm Toán (Recent Audit Logs) */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <h2 className="text-base font-bold text-stone-800 flex items-center gap-2">
            <span>🛡️</span> Nhật Ký Kiểm Toán Admin (Audit Logs)
          </h2>
          <span className="text-xs text-stone-500 font-medium">Bảo mật & minh bạch 100%</span>
        </div>

        {loading ? (
          <div className="py-8 text-center text-xs text-stone-500">Đang nạp nhật ký kiểm toán...</div>
        ) : logs.length === 0 ? (
          <div className="py-8 text-center text-xs text-stone-500">Chưa có hành động nào được ghi nhận.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200 text-stone-600 font-semibold">
                  <th className="py-2.5 px-3">Thời Gian</th>
                  <th className="py-2.5 px-3">Hành Động</th>
                  <th className="py-2.5 px-3">Đối Tượng</th>
                  <th className="py-2.5 px-3">Mã Đối Tượng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {logs.map((l) => (
                  <tr key={l.log_id} className="hover:bg-stone-50 transition">
                    <td className="py-2.5 px-3 text-stone-500 font-mono">
                      {new Date(l.created_at).toLocaleString('vi-VN')}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-amber-900 font-mono">
                      {l.action}
                    </td>
                    <td className="py-2.5 px-3 text-stone-700">
                      {l.target_type}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-stone-600">
                      {l.target_id}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
