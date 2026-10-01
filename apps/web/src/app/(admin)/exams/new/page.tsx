'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AdminQueryError, useAdminQuery, useAdminMutation, useAdminPaged, AdminPagination } from '@/src/lib/admin-query';

interface GameItem {
  blueprint_id: string;
  name_vi: string;
  mechanic_type: string;
  cognitive_label_vi: string;
  active_version_id: string;
  region_id: string;
}

export default function NewExamPage() {
  const router = useRouter();

  const [selectedVersionIds, setSelectedVersionIds] = useState<string[]>([]);

  // Exam info
  const [titleVi, setTitleVi] = useState('');
  const [descriptionVi, setDescriptionVi] = useState('');
  const [hasSandTimer, setHasSandTimer] = useState(true);
  const [suggestedMinutes, setSuggestedMinutes] = useState(15);
  const [completionStars, setCompletionStars] = useState(3);
  const [completionAcorns, setCompletionAcorns] = useState(50);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const query = useAdminPaged<{ games: GameItem[] }>('/api/admin/games?summary=1&status=published');
  const availableGames: GameItem[] = (query.data?.games || []).map((game: any) => ({
    blueprint_id: game.blueprint_id ?? game.blueprintId, name_vi: game.name_vi ?? game.nameVi,
    mechanic_type: game.mechanic_type ?? game.mechanicType,
    cognitive_label_vi: game.cognitive_label_vi ?? game.cognitiveLabelVi,
    active_version_id: game.active_version_id ?? game.activeVersionId, region_id: game.region_id ?? game.regionId,
  }));
  const loadingGames = query.isPending;
  const write = useAdminMutation();

  function handleToggleGame(versionId: string) {
    if (selectedVersionIds.includes(versionId)) {
      setSelectedVersionIds(selectedVersionIds.filter((id) => id !== versionId));
    } else {
      setSelectedVersionIds([...selectedVersionIds, versionId]);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedVersionIds.length === 0) {
      setError('Vui lòng chọn ít nhất một màn câu hỏi cho đề thi.');
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await write.mutateAsync({ url: '/api/admin/exams', init: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titleVi: titleVi.trim(),
          descriptionVi: descriptionVi.trim() || null,
          blueprintVersionIds: selectedVersionIds,
          rewardConfig: {
            completionStars: Number(completionStars),
            completionAcorns: Number(completionAcorns),
            awardToken: 'badge_exam_master',
            hasSandTimer: Boolean(hasSandTimer),
            suggestedTimeMinutes: Number(suggestedMinutes)
          }
        })
      } });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Lỗi lưu đề thi');
      }

      router.push('/exams');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
      setSaving(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <AdminQueryError query={query} />
      {/* Header */}
      <div className="flex items-center justify-between border-b border-amber-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-amber-950 flex items-center gap-2">
            <span>➕</span> Soạn Bộ Đề Thi Mới (Screen 19)
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Kết hợp các màn câu hỏi từ Kho Game thành bộ đề thi khảo sát năng lực Lớp 1
          </p>
        </div>
        <Link
          href="/exams"
          className="text-xs font-semibold text-stone-600 hover:text-stone-900 px-3 py-1.5 rounded-lg border border-stone-300 bg-white"
        >
          ← Danh Sách Đề Thi
        </Link>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Thông tin chung */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-stone-800 border-b pb-2">1. Thông Tin Chung Đề Thi</h2>
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              Tiêu Đề Bộ Đề Thi
            </label>
            <input
              type="text"
              required
              placeholder="ví dụ: Đề Khảo Sát Toán Lớp 1 — Học Kỳ 1 (TH Chu Văn An)"
              value={titleVi}
              onChange={(e) => setTitleVi(e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              Mô Tả / Hướng Dẫn Bé Làm Bài
            </label>
            <textarea
              rows={2}
              placeholder="ví dụ: Con hãy cùng Nene vượt qua 5 trạm thử thách để rinh huy hiệu Bậc Thầy Toán Học nhé!"
              value={descriptionVi}
              onChange={(e) => setDescriptionVi(e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Cấu hình Đồng hồ cát & Phần thưởng */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2">
              <label className="flex items-center gap-2 text-xs font-bold text-stone-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasSandTimer}
                  onChange={(e) => setHasSandTimer(e.target.checked)}
                />
                <span>⏳ Bật Đồng Hồ Cát</span>
              </label>
              {hasSandTimer && (
                <div>
                  <div className="text-[10px] text-stone-500 mb-1">Thời gian gợi ý (phút)</div>
                  <input
                    type="number"
                    min={5}
                    max={45}
                    value={suggestedMinutes}
                    onChange={(e) => setSuggestedMinutes(Number(e.target.value))}
                    className="w-full px-2.5 py-1 border border-stone-300 rounded text-xs"
                  />
                </div>
              )}
            </div>

            <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2">
              <label className="block text-xs font-bold text-stone-800">⭐ Ngôi Sao Tặng Bé</label>
              <input
                type="number"
                min={1}
                max={10}
                value={completionStars}
                onChange={(e) => setCompletionStars(Number(e.target.value))}
                className="w-full px-2.5 py-1 border border-stone-300 rounded text-xs"
              />
              <span className="text-[10px] text-stone-500">Thưởng khi hoàn thành trọn bộ</span>
            </div>

            <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2">
              <label className="block text-xs font-bold text-stone-800">🌰 Hạt Dẻ Thưởng Thêm</label>
              <input
                type="number"
                min={10}
                max={200}
                step={10}
                value={completionAcorns}
                onChange={(e) => setCompletionAcorns(Number(e.target.value))}
                className="w-full px-2.5 py-1 border border-stone-300 rounded text-xs"
              />
              <span className="text-[10px] text-stone-500">Tặng kèm Huy Hiệu Master</span>
            </div>
          </div>
        </div>

        {/* Chọn các câu hỏi từ Kho Game */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <div>
              <h2 className="text-base font-bold text-stone-800">2. Chọn Màn Câu Hỏi Cho Đề Thi</h2>
              <p className="text-xs text-stone-500">
                Đã chọn <b>{selectedVersionIds.length}</b> câu hỏi từ Kho Game Lớp 1
              </p>
            </div>
            <span className="text-xs font-semibold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
              Khối 1 (Toán Học)
            </span>
          </div>

          {loadingGames ? (
            <div className="py-8 text-center text-xs text-stone-500">Đang tải Kho Game...</div>
          ) : availableGames.length === 0 ? (
            <div className="py-8 text-center text-xs text-stone-500">Chưa có game nào trong kho.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
              {availableGames.map((g) => {
                const isSelected = selectedVersionIds.includes(g.active_version_id);
                return (
                  <div
                    key={g.blueprint_id}
                    onClick={() => handleToggleGame(g.active_version_id)}
                    className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50 shadow-sm'
                        : 'border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-stone-200">
                          {g.blueprint_id}
                        </span>
                        <span className="text-[11px] text-stone-500">{g.mechanic_type}</span>
                      </div>
                      <div className="text-xs font-bold text-stone-900">{g.name_vi}</div>
                      <div className="text-[11px] text-emerald-700">{g.cognitive_label_vi}</div>
                    </div>

                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                      isSelected
                        ? 'bg-amber-600 border-amber-600 text-white'
                        : 'border-stone-300 text-transparent'
                    }`}>
                      ✓
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            href="/exams"
            className="px-4 py-2 border border-stone-300 text-stone-700 rounded-lg text-xs font-semibold hover:bg-stone-50"
          >
            Hủy bỏ
          </Link>
          <button
            type="submit"
            disabled={saving || selectedVersionIds.length === 0}
            className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow transition disabled:opacity-50 flex items-center gap-2"
          >
            {saving ? 'Đang tạo đề thi...' : 'Lưu & Xuất Bản Bộ Đề Thi'}
          </button>
        </div>
      </form>
      <AdminPagination query={query} />
    </div>
  );
}
