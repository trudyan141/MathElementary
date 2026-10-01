'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface ExamItem {
  exam_id: string;
  title_vi: string;
  description_vi: string | null;
  grade_level: number;
  status: string;
  active_version_id: string;
  created_at: string;
  version_number: number;
  reward_config: {
    completionStars?: number;
    completionAcorns?: number;
    awardToken?: string;
    hasSandTimer?: boolean;
    suggestedTimeMinutes?: number;
  };
  total_items: string;
  total_dispatches: string;
  total_assigned_students: string;
  total_completed_students: string;
}

export default function ExamsListPage() {
  const [exams, setExams] = useState<ExamItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Dispatch modal state
  const [dispatchModalExam, setDispatchModalExam] = useState<ExamItem | null>(null);
  const [audienceType, setAudienceType] = useState<'all' | 'selected'>('all');
  const [selectedChildIdsText, setSelectedChildIdsText] = useState('');
  const [dispatching, setDispatching] = useState(false);
  const [dispatchSuccessMessage, setDispatchSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchExams();
  }, []);

  async function fetchExams() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/exams');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setExams(data.exams || []);
    } catch (err: unknown) {
      console.error(err);
      setError('Không thể nạp danh sách đề thi.');
    } finally {
      setLoading(false);
    }
  }

  async function handleDispatch(e: React.FormEvent) {
    e.preventDefault();
    if (!dispatchModalExam) return;

    setDispatching(true);
    setDispatchSuccessMessage(null);

    try {
      const selectedIds = audienceType === 'selected'
        ? selectedChildIdsText.split(',').map(s => s.trim()).filter(Boolean)
        : [];

      const res = await fetch(`/api/admin/exams/${dispatchModalExam.exam_id}/dispatch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audienceType,
          selectedChildIds: selectedIds
        })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Phát đề thất bại');
      }

      const result = await res.json();
      setDispatchSuccessMessage(
        `✓ Đã phát đề thi thành công tới ${result.assignedStudentsCount} hòm thư học sinh!`
      );
      await fetchExams();
    } catch (err: unknown) {
      alert('Lỗi phát đề: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      setDispatching(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-amber-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-amber-950 flex items-center gap-2">
            <span>📮</span> Quản Lý Bộ Đề Thi & Phát Đề Vào Hòm Thư (Screen 19)
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Soạn bộ đề thi kiểm tra năng lực Lớp 1, cấu hình đồng hồ cát và phát tới hòm thư các bé trong game
          </p>
        </div>
        <Link
          href="/exams/new"
          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm rounded-lg shadow transition flex items-center gap-2"
        >
          <span>➕</span> Soạn Đề Thi Mới
        </Link>
      </div>

      {loading ? (
        <div className="py-16 text-center text-stone-500 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Đang tải danh sách đề thi...</p>
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      ) : exams.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-stone-300 space-y-3">
          <div className="text-4xl">📜</div>
          <h3 className="text-lg font-bold text-stone-800">Chưa có bộ đề thi nào được tạo</h3>
          <p className="text-sm text-stone-500 max-w-md mx-auto">
            Admin có thể chọn các câu hỏi từ Kho Game hoặc tạo từ tài liệu trường học để lập thành bộ đề kiểm tra định kỳ.
          </p>
          <Link
            href="/exams/new"
            className="inline-block mt-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-lg"
          >
            Soạn Đề Thi Đầu Tiên
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exams.map((exam) => {
            const reward = typeof exam.reward_config === 'string'
              ? JSON.parse(exam.reward_config)
              : exam.reward_config || {};

            const totalAssigned = Number(exam.total_assigned_students) || 0;
            const totalCompleted = Number(exam.total_completed_students) || 0;
            const completionRate = totalAssigned > 0 ? Math.round((totalCompleted / totalAssigned) * 100) : 0;

            return (
              <div key={exam.exam_id} className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4 hover:shadow-md transition">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono font-bold bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200">
                      {exam.exam_id} (v{exam.version_number})
                    </span>
                    <h3 className="text-base font-bold text-stone-900 mt-1">{exam.title_vi}</h3>
                    {exam.description_vi && (
                      <p className="text-xs text-stone-500 line-clamp-2">{exam.description_vi}</p>
                    )}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                    Lớp 1
                  </span>
                </div>

                {/* Reward & Timer Info */}
                <div className="grid grid-cols-3 gap-2 bg-amber-50/50 rounded-xl p-3 border border-amber-100 text-center text-xs">
                  <div>
                    <div className="text-[10px] text-stone-500">Màn Câu Hỏi</div>
                    <div className="font-bold text-stone-900 mt-0.5">{exam.total_items} câu</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-stone-500">Đồng Hồ Cát</div>
                    <div className="font-bold text-amber-900 mt-0.5">
                      {reward.hasSandTimer ? `⏳ ${reward.suggestedTimeMinutes || 15}p` : 'Không giới hạn'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-stone-500">Phần Thưởng</div>
                    <div className="font-bold text-amber-600 mt-0.5">
                      ⭐ {reward.completionStars || 3} • 🌰 {reward.completionAcorns || 50}
                    </div>
                  </div>
                </div>

                {/* Dispatch Stats */}
                <div className="flex items-center justify-between text-xs text-stone-600 pt-1 border-t border-stone-100">
                  <div>
                    <span>Đã phát: <b>{totalAssigned}</b> học sinh</span>
                    {totalAssigned > 0 && (
                      <span className="ml-2 text-emerald-700 font-semibold">
                        ({totalCompleted} hoàn thành — {completionRate}%)
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setDispatchModalExam(exam);
                      setDispatchSuccessMessage(null);
                    }}
                    className="px-4 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-1.5"
                  >
                    <span>📮</span> Phát Đề Ngay
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Phát Đề Thi Vào Hòm Thư */}
      {dispatchModalExam && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="text-lg font-bold text-stone-900">Phát Đề Thi Vào Hòm Thư Của Bé</h3>
                <p className="text-xs text-stone-500">{dispatchModalExam.title_vi}</p>
              </div>
              <button
                onClick={() => setDispatchModalExam(null)}
                className="text-stone-400 hover:text-stone-600 text-xl font-bold"
              >
                ✕
              </button>
            </div>

            {dispatchSuccessMessage ? (
              <div className="py-6 text-center space-y-3">
                <div className="text-4xl">📬</div>
                <div className="text-sm font-bold text-emerald-700">{dispatchSuccessMessage}</div>
                <p className="text-xs text-stone-500">
                  Các bé khi đăng nhập vào Game sẽ thấy thông báo Thư Đề Thi mới trong Hòm Thư (Màn 05) và có thể mở Trang Exam Level Path (Màn 05A) để làm bài.
                </p>
                <button
                  onClick={() => setDispatchModalExam(null)}
                  className="mt-2 px-5 py-2 bg-stone-800 text-white rounded-lg text-xs font-semibold"
                >
                  Đóng Hộp Thoại
                </button>
              </div>
            ) : (
              <form onSubmit={handleDispatch} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-700 mb-2">Đối tượng nhận đề thi:</label>
                  <div className="grid grid-cols-2 gap-3">
                    <label
                      className={`p-3 rounded-xl border flex flex-col gap-1 cursor-pointer transition ${
                        audienceType === 'all'
                          ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold'
                          : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="audience"
                          checked={audienceType === 'all'}
                          onChange={() => setAudienceType('all')}
                        />
                        <span>Tất Cả Học Viên (Broadcast)</span>
                      </div>
                      <span className="text-[10px] text-stone-500 font-normal">
                        Tự động gửi vào hòm thư tất cả các bé hiện có trong hệ thống.
                      </span>
                    </label>

                    <label
                      className={`p-3 rounded-xl border flex flex-col gap-1 cursor-pointer transition ${
                        audienceType === 'selected'
                          ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold'
                          : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="audience"
                          checked={audienceType === 'selected'}
                          onChange={() => setAudienceType('selected')}
                        />
                        <span>Bé Được Chọn Lọc (Targeted)</span>
                      </div>
                      <span className="text-[10px] text-stone-500 font-normal">
                        Chỉ gửi cho các bé cụ thể cần kiểm tra định kỳ hoặc khảo sát.
                      </span>
                    </label>
                  </div>
                </div>

                {audienceType === 'selected' && (
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">
                      Danh sách Child ID (Phân cách bằng dấu phẩy):
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="ví dụ: child_123, child_456"
                      value={selectedChildIdsText}
                      onChange={(e) => setSelectedChildIdsText(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs font-mono"
                    />
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-3 border-t">
                  <button
                    type="button"
                    onClick={() => setDispatchModalExam(null)}
                    disabled={dispatching}
                    className="px-4 py-2 border border-stone-300 text-stone-700 rounded-lg font-semibold hover:bg-stone-50"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    disabled={dispatching}
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-bold shadow transition disabled:opacity-50 flex items-center gap-2"
                  >
                    {dispatching ? 'Đang gửi đề...' : 'Xác Nhận Phát Đề'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
