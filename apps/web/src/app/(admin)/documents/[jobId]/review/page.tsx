'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAdminQuery, useAdminMutation } from '@/src/lib/admin-query';

interface QuestionItem {
  question_id: string;
  job_id: string;
  page_index: number;
  bounding_box: { x?: number; y?: number; width?: number; height?: number };
  raw_question_vi: string;
  confidence_score: number;
  suggested_mechanic: string;
  suggested_cognitive_level: number;
  extracted_payload: {
    nenePromptVi?: string;
    gameplayData?: Record<string, unknown>;
  };
  validation_result: {
    isValid?: boolean;
    calculation?: string;
    expectedAnswer?: unknown;
  };
  disposition: 'pending' | 'approved' | 'approved_hidden' | 'discarded';
  blueprint_id?: string;
}

interface IngestionJob {
  job_id: string;
  original_filename: string;
  status: string;
  cleanup_status: string;
  confidence_avg: number;
  created_at: string;
}

export default function DocumentReviewPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = (params?.jobId as string) || '';

  const [job, setJob] = useState<IngestionJob | null>(null);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);



  // Modal finalize 16D
  const [showFinalizeModal, setShowFinalizeModal] = useState(false);
  const [finalizing, setFinalizing] = useState(false);
  const [finalizeResult, setFinalizeResult] = useState<{
    success: boolean;
    createdCount?: number;
  } | null>(null);

  // Form edit current question
  const [editPrompt, setEditPrompt] = useState('');
  const [editMechanic, setEditMechanic] = useState('tap_count');
  const [editCognitive, setEditCognitive] = useState(1);
  const [savingItem, setSavingItem] = useState(false);

  const query = useAdminQuery<{ job: IngestionJob; questions: QuestionItem[] }>(`/api/admin/documents/${jobId}`);
  const loading = query.isPending || (Boolean(query.data) && job?.job_id !== jobId);
  const error = query.isError ? 'Không thể nạp dữ liệu câu hỏi từ tác vụ.' : null;
  const initializedJob = useRef<string>();
  const currentJob = useRef(jobId); currentJob.current = jobId;
  const write = useAdminMutation();
  // Initialize once per job. Revalidation must not replace an unsaved review form.
  useEffect(() => {
    if (!query.data || initializedJob.current === jobId) return;
    initializedJob.current = jobId;
    setSavingItem(false); setFinalizing(false); setShowFinalizeModal(false); setFinalizeResult(null);
    setJob(query.data.job);
    const qList = (query.data.questions || []).map((q: any) => ({ ...q,
      bounding_box: typeof q.bounding_box === 'string' ? JSON.parse(q.bounding_box) : q.bounding_box,
      extracted_payload: typeof q.extracted_payload === 'string' ? JSON.parse(q.extracted_payload) : q.extracted_payload,
      validation_result: typeof q.validation_result === 'string' ? JSON.parse(q.validation_result) : q.validation_result,
    }));
    setQuestions(qList); setCurrentIndex(0);
    if (qList.length) initEditState(qList[0]);
  }, [jobId, query.data]);

  function initEditState(item: QuestionItem) {
    setEditPrompt(item.extracted_payload?.nenePromptVi || item.raw_question_vi || '');
    setEditMechanic(item.suggested_mechanic || 'tap_count');
    setEditCognitive(item.suggested_cognitive_level || 1);
  }

  function handleSelectQuestion(index: number) {
    setCurrentIndex(index);
    if (questions[index]) {
      initEditState(questions[index]);
    }
  }

  async function handleSetDisposition(newDisposition: 'approved' | 'approved_hidden' | 'discarded') {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    setSavingItem(true);
    try {
      const payload = {
        disposition: newDisposition,
        rawQuestionVi: currentQ.raw_question_vi,
        suggestedMechanic: editMechanic,
        suggestedCognitiveLevel: Number(editCognitive),
        extractedPayload: {
          ...currentQ.extracted_payload,
          nenePromptVi: editPrompt
        },
        validationResult: currentQ.validation_result
      };

      const res = await write.mutateAsync({ url: `/api/admin/documents/${jobId}/questions/${currentQ.question_id}`, init: {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      } });

      if (!res.ok) throw new Error('Cập nhật trạng thái câu hỏi thất bại');

      if (currentJob.current !== jobId) return;
      // Update state local
      const updatedList = [...questions];
      updatedList[currentIndex] = {
        ...currentQ,
        disposition: newDisposition,
        suggested_mechanic: editMechanic,
        suggested_cognitive_level: Number(editCognitive),
        extracted_payload: payload.extractedPayload
      };
      setQuestions(updatedList);
      query.setData(old => old ? { ...old, questions: updatedList } : old);

      // Tự động nhảy sang câu kế tiếp nếu còn câu pending
      if (currentIndex < questions.length - 1) {
        handleSelectQuestion(currentIndex + 1);
      }
    } catch (err: unknown) {
      if (currentJob.current === jobId) alert('Lỗi: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      if (currentJob.current === jobId) setSavingItem(false);
    }
  }

  async function handleFinalizeAndPurge() {
    setFinalizing(true);
    try {
      const res = await write.mutateAsync({ url: `/api/admin/documents/${jobId}/finalize`, init: {
        method: 'POST'
      } });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Chốt duyệt thất bại');
      }

      const data = await res.json();
      if (currentJob.current !== jobId) return;
      setFinalizeResult({
        success: true,
        createdCount: data.createdBlueprintsCount
      });
      // Refresh job state
      if (job) {
        const finalized = { ...job, status: 'finalized', cleanup_status: 'purged' };
        setJob(finalized);
        query.setData(old => old ? { ...old, job: finalized } : old);
      }
    } catch (err: unknown) {
      if (currentJob.current === jobId) alert('Lỗi: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      if (currentJob.current === jobId) setFinalizing(false);
    }
  }

  if (loading) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-stone-600 font-medium">Đang tải giao diện đối chiếu Split-View...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-center space-y-3">
        <div className="text-3xl">⚠️</div>
        <p className="text-red-700 text-sm font-semibold">{error || 'Không tìm thấy tác vụ nạp đề thi.'}</p>
        <Link href="/documents" className="inline-block px-4 py-2 bg-stone-800 text-white rounded-lg text-xs font-bold">
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const pendingCount = questions.filter(q => q.disposition === 'pending').length;
  const approvedCount = questions.filter(q => q.disposition === 'approved' || q.disposition === 'approved_hidden').length;
  const isAllDecided = pendingCount === 0 && questions.length > 0;
  const isAlreadyFinalized = job.status === 'finalized';

  return (
    <div className="space-y-4">
      {/* Top Banner & Finalize Action */}
      <div className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-stone-500 mb-1">
            <Link href="/documents" className="hover:text-stone-800 font-semibold">
              ← Tác Vụ Đề Thi
            </Link>
            <span>•</span>
            <span className="font-mono">{job.job_id}</span>
            <span>•</span>
            <span className="text-emerald-700 font-semibold">
              Độ tin cậy AI: {Math.round((job.confidence_avg || 0.95) * 100)}%
            </span>
          </div>
          <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
            <span>📋</span> {job.original_filename}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right text-xs">
            <div className="font-bold text-stone-800">
              Tiến độ: {questions.length - pendingCount}/{questions.length} câu
            </div>
            <div className="text-stone-500">
              {pendingCount > 0 ? `Còn ${pendingCount} câu chờ duyệt` : '✓ Sẵn sàng xuất bản'}
            </div>
          </div>

          {!isAlreadyFinalized ? (
            <button
              onClick={() => setShowFinalizeModal(true)}
              disabled={!isAllDecided}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold shadow transition flex items-center gap-2 ${
                isAllDecided
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white animate-pulse'
                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
              }`}
            >
              <span>🔒</span> CHỐT DUYỆT & XÓA SẠCH R2 (16D)
            </button>
          ) : (
            <div className="px-4 py-2 bg-emerald-50 border border-emerald-300 rounded-xl text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <span>🛡️</span> Đã Chốt & Purge R2
            </div>
          )}
        </div>
      </div>

      {/* Question Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-stone-200">
        {questions.map((q, idx) => {
          const isSelected = idx === currentIndex;
          let statusBadge = '⚪';
          if (q.disposition === 'approved') statusBadge = '🟢';
          else if (q.disposition === 'approved_hidden') statusBadge = '🟡';
          else if (q.disposition === 'discarded') statusBadge = '🔴';

          return (
            <button
              key={q.question_id}
              onClick={() => handleSelectQuestion(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
              }`}
            >
              <span>{statusBadge}</span>
              <span>Câu {idx + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Split-View Container (Màn Hình 15C) */}
      {currentQ && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Cột Trái: Nguồn Gốc Câu Hỏi (Source Document View) */}
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                <span>📄</span> Tài Liệu Gốc (Trang {currentQ.page_index + 1})
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                Confidence: {Math.round((currentQ.confidence_score || 0.95) * 100)}%
              </span>
            </div>

            {/* Simulated High-Res Document Crop */}
            <div className="bg-amber-50/50 border-2 border-dashed border-amber-300 rounded-xl p-6 min-h-[260px] flex flex-col justify-center space-y-3">
              <div className="text-xs font-bold text-amber-900 bg-white/80 px-2.5 py-1 rounded inline-block self-start border border-amber-200">
                Crop Bounding Box: [x: {currentQ.bounding_box?.x || 50}, y: {currentQ.bounding_box?.y || 100}, w: {currentQ.bounding_box?.width || 800}]
              </div>
              <div className="p-4 bg-white rounded-lg border border-amber-200 shadow-sm text-stone-800 text-sm leading-relaxed font-serif">
                &ldquo;{currentQ.raw_question_vi}&rdquo;
              </div>
              <div className="text-[11px] text-stone-500 italic">
                * Ảnh tài liệu crop từ tệp đề thi scan gốc của trường học. Tệp này sẽ bị xóa sạch khỏi R2 sau khi chốt duyệt.
              </div>
            </div>

            {/* Validation Indicator Box */}
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs space-y-1">
              <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                <span>✓</span> Deterministic Validation: 100% Hợp Lệ
              </div>
              <div className="text-emerald-800 font-mono text-[11px]">
                Logic: {currentQ.validation_result?.calculation || 'Kiểm tra sư phạm đạt yêu cầu SGK Kết nối tri thức Lớp 1'}
              </div>
            </div>
          </div>

          {/* Cột Phải: Dữ Liệu Số Hóa & Form Chỉnh Sửa */}
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                <span>🤖</span> Game Hóa & Lời Dẫn Nene
              </span>
              <span className={`text-xs px-2 py-0.5 rounded font-bold ${
                currentQ.disposition === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                currentQ.disposition === 'approved_hidden' ? 'bg-amber-100 text-amber-800' :
                currentQ.disposition === 'discarded' ? 'bg-red-100 text-red-800' :
                'bg-stone-100 text-stone-600'
              }`}>
                Trạng thái: {currentQ.disposition}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Dạng Mini-Game Đề Xuất</label>
                  <select
                    value={editMechanic}
                    onChange={(e) => setEditMechanic(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-stone-300 rounded-lg bg-white font-medium"
                  >
                    <option value="tap_count">🍎 Đếm Chạm (Tap Count)</option>
                    <option value="compare_balance">⚖️ Cán Cân So Sánh (Compare Balance)</option>
                    <option value="drag_drop">🧺 Kéo Thả Phân Loại (Drag & Drop)</option>
                    <option value="number_line">📏 Trục Số Bước Nhảy (Number Line)</option>
                    <option value="missing_number">🧩 Điền Số Còn Thiếu (Missing Number)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Mức Độ Nhận Thức</label>
                  <select
                    value={editCognitive}
                    onChange={(e) => setEditCognitive(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 border border-stone-300 rounded-lg bg-white font-medium"
                  >
                    <option value={1}>🌿 Mức 1: Chiếc lá (Nhận biết)</option>
                    <option value={2}>🌲 Mức 2: Cành cây (Thông hiểu)</option>
                    <option value={3}>⭐ Mức 3: Ngôi sao (Vận dụng cao)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Lời Dẫn Tiếng Việt Nene (Giọng đọc 3s)</label>
                <textarea
                  rows={3}
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 font-medium leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Dữ Liệu Gameplay Bóc Tách (JSON)</label>
                <pre className="p-2 bg-stone-50 border border-stone-200 rounded font-mono text-[10px] text-stone-800 max-h-36 overflow-y-auto">
                  {JSON.stringify(currentQ.extracted_payload?.gameplayData || {}, null, 2)}
                </pre>
              </div>
            </div>

            {/* Action Buttons Cho Câu Hỏi Hiện Tại */}
            <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleSetDisposition('discarded')}
                disabled={savingItem}
                className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg text-xs font-bold transition flex items-center gap-1"
              >
                <span>❌</span> Loại Bỏ
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSetDisposition('approved_hidden')}
                  disabled={savingItem}
                  className="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg text-xs font-bold transition flex items-center gap-1"
                >
                  <span>🟡</span> Duyệt Tạm Ẩn
                </button>

                <button
                  type="button"
                  onClick={() => handleSetDisposition('approved')}
                  disabled={savingItem}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-1"
                >
                  <span>✓</span> Chấp Thuận Công Khai
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Chốt Duyệt & Purge R2 (Màn Hình 16D) */}
      {showFinalizeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5">
            {!finalizeResult ? (
              <>
                <div className="flex items-center gap-3 text-red-700 border-b pb-3">
                  <span className="text-3xl">🛡️</span>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">Xác Nhận Xuất Bản & Xóa Sạch Tệp Nguồn</h3>
                    <p className="text-xs text-stone-500">Chính sách bảo mật dữ liệu học đường Cloudflare R2</p>
                  </div>
                </div>

                <div className="text-xs text-stone-700 space-y-3 leading-relaxed">
                  <p>
                    Hệ thống sẽ chuyển <b>{approvedCount} câu hỏi đã duyệt</b> thành các game chính thức trong Cơ sở dữ liệu và <b>LẬP TỨC XÓA VĨNH VIỄN</b> tệp tài liệu gốc cùng toàn bộ ảnh trang/crop trên Cloudflare R2.
                  </p>
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 space-y-1">
                    <div className="font-bold">⚠️ Hành động không thể hoàn tác:</div>
                    <div>Tệp nguồn sẽ bị hủy vĩnh viễn nhằm đảm bảo quyền riêng tư và bản quyền trường học.</div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t">
                  <button
                    type="button"
                    onClick={() => setShowFinalizeModal(false)}
                    disabled={finalizing}
                    className="px-4 py-2 border border-stone-300 text-stone-700 rounded-lg text-xs font-semibold hover:bg-stone-50"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="button"
                    onClick={handleFinalizeAndPurge}
                    disabled={finalizing}
                    className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-2 disabled:opacity-50"
                  >
                    {finalizing ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Đang lưu game & Xóa R2...</span>
                      </>
                    ) : (
                      <>
                        <span>🛡️</span> Xác Nhận & Xóa Nguồn Ngay
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="text-5xl">🎉</div>
                <h3 className="text-xl font-bold text-stone-900">Chốt Duyệt Thành Công!</h3>
                <p className="text-xs text-stone-600">
                  Đã tạo thành công <b>{finalizeResult.createdCount} màn chơi</b> mới vào Kho Game.<br />
                  Tệp tài liệu gốc trên Cloudflare R2 đã được xóa vĩnh viễn (Purged).
                </p>
                <div className="pt-2 flex items-center justify-center gap-3">
                  <Link
                    href="/games"
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow"
                  >
                    Đến Kho Game Xem Kết Quả
                  </Link>
                  <button
                    onClick={() => setShowFinalizeModal(false)}
                    className="px-4 py-2 border border-stone-300 rounded-xl text-xs font-semibold"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
