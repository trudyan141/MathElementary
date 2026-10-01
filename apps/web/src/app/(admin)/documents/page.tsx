'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface IngestionJob {
  job_id: string;
  original_filename: string;
  file_type: string;
  status: string;
  page_count: number;
  confidence_avg: number;
  cleanup_status: string;
  created_at: string;
  total_questions: string;
  approved_count: string;
  approved_hidden_count: string;
  discarded_count: string;
  pending_count: string;
}

export default function DocumentsListPage() {
  const [jobs, setJobs] = useState<IngestionJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/documents');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setJobs(data.jobs || []);
    } catch (err: unknown) {
      console.error(err);
      setError('Không thể nạp danh sách tài liệu.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-amber-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-amber-950 flex items-center gap-2">
            <span>📄</span> Pipeline Nạp Đề Thi Trường Học (OCR Ingestion)
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Số hóa tài liệu đề thi Toán Lớp 1 bằng AI Gemini Vision, kiểm tra toán học và xóa sạch tệp nguồn R2 sau khi chốt duyệt
          </p>
        </div>
        <Link
          href="/documents/upload"
          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm rounded-lg shadow transition flex items-center gap-2"
        >
          <span>📤</span> Tải Lên Đề Thi Mới
        </Link>
      </div>

      {loading ? (
        <div className="py-16 text-center text-stone-500 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Đang tải danh sách tác vụ nạp đề thi...</p>
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-stone-300 space-y-3">
          <div className="text-4xl">📥</div>
          <h3 className="text-lg font-bold text-stone-800">Chưa có tài liệu nào được nạp</h3>
          <p className="text-sm text-stone-500 max-w-md mx-auto">
            Hệ thống hỗ trợ nạp đề thi PDF, DOCX, ảnh PNG/JPG hoặc dùng thử ngay bộ đề kiểm tra mẫu Lớp 1.
          </p>
          <Link
            href="/documents/upload"
            className="inline-block mt-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-lg"
          >
            Tải Lên Đề Thi Đầu Tiên
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold text-stone-600">
                <th className="py-3 px-4">Mã Tác Vụ / Tên Tệp</th>
                <th className="py-3 px-4">Trạng Thái Xử Lý</th>
                <th className="py-3 px-4 text-center">Tiến Độ Rà Soát</th>
                <th className="py-3 px-4 text-center">Độ Tin Cậy AI</th>
                <th className="py-3 px-4 text-center">Bảo Mật R2</th>
                <th className="py-3 px-4 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {jobs.map((job) => {
                const total = Number(job.total_questions) || 0;
                const pending = Number(job.pending_count) || 0;
                const approved = Number(job.approved_count) || 0;
                const approvedHidden = Number(job.approved_hidden_count) || 0;
                const discarded = Number(job.discarded_count) || 0;

                const isFinalized = job.status === 'finalized';
                const isReady = job.status === 'ready_for_review';

                return (
                  <tr key={job.job_id} className="hover:bg-amber-50/40 transition">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-stone-900">{job.original_filename}</div>
                      <div className="text-xs text-stone-500 font-mono">
                        {job.job_id} • {new Date(job.created_at).toLocaleDateString('vi-VN')}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {isFinalized ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                          ✓ Đã Chốt & Xuất Bản
                        </span>
                      ) : isReady ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                          ⏳ Đang Rà Soát ({pending} câu chờ)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                          ⚙️ Đang Bóc Tách
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="text-xs font-bold text-stone-800">
                        {total - pending}/{total} câu
                      </div>
                      <div className="text-[11px] text-stone-500 flex items-center justify-center gap-1">
                        <span className="text-emerald-600 font-bold">{approved} duyệt</span> •{' '}
                        <span className="text-amber-600">{approvedHidden} ẩn</span> •{' '}
                        <span className="text-stone-400">{discarded} bỏ</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="font-mono text-xs font-bold text-amber-900">
                        {Math.round((Number(job.confidence_avg) || 0.95) * 100)}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {job.cleanup_status === 'purged' ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          🛡️ Đã Xóa R2 (Purged)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                          Tệp Tạm Lưu
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/documents/${job.job_id}/review`}
                        className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded text-xs font-semibold transition inline-flex items-center gap-1"
                      >
                        {isFinalized ? 'Xem Kết Quả' : 'Rà Soát (Split-View)'}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
