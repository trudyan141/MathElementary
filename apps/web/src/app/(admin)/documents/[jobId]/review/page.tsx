"use client";
import { Button } from "@/src/components/ui/button";
import { AdminIcon } from "@/src/components/admin/icon";

import {
  FixtureNotice,
  Modal,
  Notice,
  StatusBadge,
} from "@/src/components/admin/ui";
import { useUnsavedChanges } from "@/src/components/admin/use-unsaved-changes";
import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminQuery, useAdminMutation } from "@/src/lib/admin-query";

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
    targetSkillId?: string;
    topicNumber?: number;
    topic?: string;
  };
  validation_result: {
    isValid?: boolean;
    calculation?: string;
    expectedAnswer?: unknown;
  };
  disposition: "pending" | "approved" | "approved_hidden" | "discarded";
  blueprint_id?: string;
}

interface IngestionJob {
  job_id: string;
  original_filename: string;
  status: string;
  cleanup_status: string;
  confidence_avg: number;
  created_at: string;
  synthetic?: boolean;
  file_type?: string;
  error_code?: string;
}

export default function DocumentReviewPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = (params?.jobId as string) || "";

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
  const [editJson, setEditJson] = useState("{}");
  const [editSkill, setEditSkill] = useState("");
  const [editTopic, setEditTopic] = useState(1);
  const [editPrompt, setEditPrompt] = useState("");
  const [editMechanic, setEditMechanic] = useState("tap_count");
  const [editCognitive, setEditCognitive] = useState(1);
  const [actionError, setActionError] = useState("");
  const [dirty, setDirty] = useState(false);
  useUnsavedChanges(dirty);
  const [savingItem, setSavingItem] = useState(false);

  const query = useAdminQuery<{ job: IngestionJob; questions: QuestionItem[] }>(
    `/api/admin/documents/${jobId}`,
  );
  const loading =
    query.isPending || (Boolean(query.data) && job?.job_id !== jobId);
  const error = query.isError
    ? "Không thể nạp dữ liệu câu hỏi từ tác vụ."
    : null;
  const initializedJob = useRef<string>();
  const currentJob = useRef(jobId);
  currentJob.current = jobId;
  const write = useAdminMutation();
  // Initialize once per job. Revalidation must not replace an unsaved review form.
  useEffect(() => {
    if (!query.data || initializedJob.current === jobId) return;
    initializedJob.current = jobId;
    setSavingItem(false);
    setFinalizing(false);
    setShowFinalizeModal(false);
    setFinalizeResult(null);
    setJob(query.data.job);
    const qList = (query.data.questions || []).map((q: any) => ({
      ...q,
      bounding_box:
        typeof q.bounding_box === "string"
          ? JSON.parse(q.bounding_box)
          : q.bounding_box,
      extracted_payload:
        typeof q.extracted_payload === "string"
          ? JSON.parse(q.extracted_payload)
          : q.extracted_payload,
      validation_result:
        typeof q.validation_result === "string"
          ? JSON.parse(q.validation_result)
          : q.validation_result,
    }));
    setQuestions(qList);
    setCurrentIndex(0);
    if (qList.length) initEditState(qList[0]);
  }, [jobId, query.data]);

  function initEditState(item: QuestionItem) {
    setDirty(false);
    setEditJson(
      JSON.stringify(item.extracted_payload?.gameplayData || {}, null, 2),
    );
    setEditSkill(item.extracted_payload?.targetSkillId || "");
    setEditTopic(item.extracted_payload?.topicNumber || 1);
    setEditPrompt(
      item.extracted_payload?.nenePromptVi || item.raw_question_vi || "",
    );
    setEditMechanic(item.suggested_mechanic || "tap_count");
    setEditCognitive(item.suggested_cognitive_level || 1);
  }

  function handleSelectQuestion(index: number) {
    if (
      savingItem ||
      (dirty && !window.confirm("Bỏ thay đổi chưa lưu của câu hiện tại?"))
    )
      return;
    setCurrentIndex(index);
    if (questions[index]) {
      initEditState(questions[index]);
    }
  }

  async function handleSetDisposition(
    newDisposition: "pending" | "approved" | "approved_hidden" | "discarded",
  ) {
    const currentQ = questions[currentIndex];
    if (!currentQ || savingItem || job?.status === "finalized") return;
    setActionError("");

    setSavingItem(true);
    try {
      const payload = {
        disposition: newDisposition,
        rawQuestionVi: currentQ.raw_question_vi,
        suggestedMechanic: editMechanic,
        suggestedCognitiveLevel: Number(editCognitive),
        extractedPayload: {
          ...currentQ.extracted_payload,
          nenePromptVi: editPrompt,
          gameplayData: JSON.parse(editJson),
          targetSkillId: editSkill,
          topicNumber: editTopic,
        },
        validationResult: currentQ.validation_result,
      };

      const res = await write.mutateAsync({
        url: `/api/admin/documents/${jobId}/questions/${currentQ.question_id}`,
        init: {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      });

      if (!res.ok) throw new Error("Cập nhật trạng thái câu hỏi thất bại");

      if (currentJob.current !== jobId) return;
      const saved = await res.json();
      // Update state local
      const updatedList = [...questions];
      updatedList[currentIndex] = {
        ...currentQ,
        blueprint_id: saved.blueprintId,
        disposition: newDisposition,
        suggested_mechanic: editMechanic,
        suggested_cognitive_level: Number(editCognitive),
        extracted_payload: payload.extractedPayload,
      };
      setDirty(false);
      setQuestions(updatedList);
      query.setData((old) => (old ? { ...old, questions: updatedList } : old));

      // Tự động nhảy sang câu kế tiếp nếu còn câu pending
      if (newDisposition !== "pending" && currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        initEditState(updatedList[currentIndex + 1]);
      }
    } catch (err: unknown) {
      if (currentJob.current === jobId)
        setActionError(err instanceof Error ? err.message : String(err));
    } finally {
      if (currentJob.current === jobId) setSavingItem(false);
    }
  }

  async function handleFinalizeAndPurge() {
    if (
      finalizing ||
      dirty ||
      questions.some((q) => q.disposition === "pending")
    )
      return;
    setActionError("");
    setFinalizing(true);
    try {
      const res = await write.mutateAsync({
        url: `/api/admin/documents/${jobId}/finalize`,
        init: {
          method: "POST",
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Chốt duyệt thất bại");
      }

      const data = await res.json();
      if (currentJob.current !== jobId) return;
      setFinalizeResult({
        success: true,
        createdCount: data.createdBlueprintsCount,
      });
      // Refresh job state
      if (job) {
        const finalized = {
          ...job,
          status: "finalized",
          cleanup_status: data.cleanupStatus || job.cleanup_status,
        };
        setJob(finalized);
        query.setData((old) => (old ? { ...old, job: finalized } : old));
      }
    } catch (err: unknown) {
      if (currentJob.current === jobId)
        setActionError(err instanceof Error ? err.message : String(err));
    } finally {
      if (currentJob.current === jobId) setFinalizing(false);
    }
  }

  if (loading) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-muted-foreground font-medium">
          Đang tải giao diện đối chiếu Split-View...
        </p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="p-6 bg-error-subtle border border-error/30 rounded-xl text-center space-y-3">
        <div className="text-3xl">
          <AdminIcon name="warning" />
        </div>
        <p className="text-error-foreground text-sm font-semibold">
          {error || "Không tìm thấy tác vụ nạp đề thi."}
        </p>
        <Link
          href="/documents"
          className="inline-block px-4 py-2 bg-foreground text-background rounded-lg text-xs font-bold"
        >
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const pendingCount = questions.filter(
    (q) => q.disposition === "pending",
  ).length;
  const approvedCount = questions.filter(
    (q) => q.disposition === "approved" || q.disposition === "approved_hidden",
  ).length;
  const isAllDecided = pendingCount === 0 && questions.length > 0;
  const isAlreadyFinalized = job.status === "finalized";

  return (
    <div className="space-y-4">
      {job?.synthetic ? (
        <FixtureNotice />
      ) : (
        <Notice tone="neutral">
          OCR từ tệp nguồn thật; kiểm nội dung và vùng nguồn trước khi duyệt.
          Sau finalize, worker xóa các bản nguồn đã đăng ký và xác minh absence.
        </Notice>
      )}
      {actionError && <Notice tone="error">{actionError}</Notice>}
      {/* Top Banner & Finalize Action */}
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link
              href="/documents"
              className="hover:text-foreground font-semibold"
            >
              ← Tác Vụ Đề Thi
            </Link>
            <span>•</span>
            <span className="font-mono">{job.job_id}</span>
            <span>•</span>
            <span className="text-success-foreground font-semibold">
              Độ tin cậy AI: {Math.round((job.confidence_avg ?? 0) * 100)}%
            </span>
          </div>
          <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
            <span>
              <AdminIcon name="file" />
            </span>{" "}
            {job.original_filename}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right text-xs">
            <div className="font-bold text-foreground">
              Tiến độ: {questions.length - pendingCount}/{questions.length} câu
            </div>
            <div className="text-muted-foreground">
              {pendingCount > 0
                ? `Còn ${pendingCount} câu chờ duyệt`
                : " Sẵn sàng xuất bản"}
            </div>
          </div>

          {!isAlreadyFinalized ? (
            <button
              onClick={() => setShowFinalizeModal(true)}
              disabled={!isAllDecided || dirty || savingItem}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold shadow transition flex items-center gap-2 ${
                isAllDecided
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              <span>
                <AdminIcon name="lock" />
              </span>{" "}
              Chốt dữ liệu mẫu
            </button>
          ) : (
            <div className="px-4 py-2 bg-success-subtle border border-success/30 rounded-xl text-xs font-bold text-success-foreground flex items-center gap-1.5">
              <span>
                <AdminIcon name="shield" />
              </span>{" "}
              Đã chốt dữ liệu mẫu
            </div>
          )}
        </div>
      </div>

      {/* Question Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border">
        {questions.map((q, idx) => {
          const isSelected = idx === currentIndex;

          return (
            <button
              key={q.question_id}
              onClick={() => handleSelectQuestion(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted hover:bg-muted text-foreground"
              }`}
            >
              <StatusBadge status={q.disposition} />
              <span>Câu {idx + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Split-View Container (Màn Hình 15C) */}
      {currentQ && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Cột Trái: Nguồn Gốc Câu Hỏi (Source Document View) */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <span>
                  <AdminIcon name="file" />
                </span>{" "}
                Dữ liệu mẫu (Trang {currentQ.page_index + 1})
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-accent text-accent-foreground border border-border">
                Confidence: {Math.round((currentQ.confidence_score ?? 0) * 100)}
                %
              </span>
            </div>

            <div className="rounded-xl border border-border p-3 space-y-3">
              {!job?.synthetic &&
                !isAlreadyFinalized &&
                (job?.file_type?.startsWith("image/") ? (
                  <div className="relative">
                    <img
                      alt="Tệp nguồn OCR"
                      className="w-full"
                      src={`/api/admin/documents/${jobId}/source`}
                    />
                    <div
                      className="pointer-events-none absolute border-2 border-primary"
                      style={{
                        left: `${(currentQ.bounding_box?.x ?? 0) * 100}%`,
                        top: `${(currentQ.bounding_box?.y ?? 0) * 100}%`,
                        width: `${(currentQ.bounding_box?.width ?? 0) * 100}%`,
                        height: `${(currentQ.bounding_box?.height ?? 0) * 100}%`,
                      }}
                    />
                  </div>
                ) : (
                  <iframe
                    title="Tài liệu nguồn"
                    className="h-[500px] w-full border-0"
                    src={`/api/admin/documents/${jobId}/source#page=${currentQ.page_index + 1}`}
                  />
                ))}
              <p className="text-xs text-muted-foreground">
                Trang {currentQ.page_index + 1} · Vùng OCR:{" "}
                {JSON.stringify(currentQ.bounding_box)}
              </p>
              <p className="text-sm">{currentQ.raw_question_vi}</p>
            </div>

            {/* Validation Indicator Box */}
            <div className="p-3 bg-success-subtle border border-success/30 rounded-xl text-xs space-y-1">
              <div className="font-bold text-success-foreground flex items-center gap-1.5">
                <span>
                  <AdminIcon name="check" />
                </span>{" "}
                {currentQ.validation_result?.isValid === true
                  ? "Có kết quả toán học được lưu; server kiểm lại trước publish"
                  : "Chưa có kết quả kiểm tra hợp lệ"}
              </div>
              <div className="text-success-foreground font-mono text-[11px]">
                Logic:{" "}
                {currentQ.validation_result?.calculation ||
                  "Chưa có bằng chứng kiểm định nội dung SGK"}
              </div>
            </div>
          </div>

          {/* Cột Phải: Dữ Liệu Số Hóa & Form Chỉnh Sửa */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <span>
                  <AdminIcon name="settings" />
                </span>{" "}
                Game Hóa & Lời Dẫn Nene
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded font-bold ${
                  currentQ.disposition === "approved"
                    ? "bg-success-subtle text-success-foreground"
                    : currentQ.disposition === "approved_hidden"
                      ? "bg-accent text-accent-foreground"
                      : currentQ.disposition === "discarded"
                        ? "bg-error-subtle text-error-foreground"
                        : "bg-muted text-muted-foreground"
                }`}
              >
                Trạng thái: {currentQ.disposition}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    className="block font-bold text-foreground mb-1"
                    htmlFor="field-review-1"
                  >
                    Dạng Mini-Game Đề Xuất
                  </label>
                  <select
                    id="field-review-1"
                    value={editMechanic}
                    onChange={(e) => {
                      setEditMechanic(e.target.value);
                      setDirty(true);
                    }}
                    disabled={savingItem || isAlreadyFinalized}
                    className="w-full px-2.5 py-1.5 border border-border rounded-lg bg-card font-medium"
                  >
                    <option value="tap_count"> Đếm Chạm (Tap Count)</option>
                    <option value="compare_balance">
                      {" "}
                      Cán Cân So Sánh (Compare Balance)
                    </option>
                    <option value="drag_drop">
                      {" "}
                      Kéo Thả Phân Loại (Drag & Drop)
                    </option>
                    <option value="number_line">
                      {" "}
                      Trục Số Bước Nhảy (Number Line)
                    </option>
                    <option value="missing_number">
                      {" "}
                      Điền Số Còn Thiếu (Missing Number)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    className="block font-bold text-foreground mb-1"
                    htmlFor="field-review-2"
                  >
                    Mức Độ Nhận Thức
                  </label>
                  <select
                    id="field-review-2"
                    value={editCognitive}
                    onChange={(e) => {
                      setEditCognitive(Number(e.target.value));
                      setDirty(true);
                    }}
                    disabled={savingItem || isAlreadyFinalized}
                    className="w-full px-2.5 py-1.5 border border-border rounded-lg bg-card font-medium"
                  >
                    <option value={1}> Mức 1: Chiếc lá (Nhận biết)</option>
                    <option value={2}> Mức 2: Cành cây (Thông hiểu)</option>
                    <option value={3}>⭐ Mức 3: Ngôi sao (Vận dụng cao)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="block font-bold text-foreground mb-1"
                  htmlFor="field-review-3"
                >
                  Lời Dẫn Tiếng Việt Nene (Giọng đọc 3s)
                </label>
                <textarea
                  id="field-review-3"
                  rows={3}
                  value={editPrompt}
                  onChange={(e) => {
                    setEditPrompt(e.target.value);
                    setDirty(true);
                  }}
                  disabled={savingItem || isAlreadyFinalized}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-ring font-medium leading-relaxed"
                />
              </div>

              <div>
                <label
                  className="block font-bold text-foreground mb-1"
                  htmlFor="ocr-payload"
                >
                  Dữ liệu gameplay (JSON)
                </label>
                <textarea
                  id="ocr-payload"
                  aria-label="Dữ liệu gameplay"
                  value={editJson}
                  onChange={(e) => {
                    setEditJson(e.target.value);
                    setDirty(true);
                  }}
                  disabled={savingItem || isAlreadyFinalized}
                  rows={10}
                  className="p-2 bg-muted border border-border rounded font-mono text-[10px] text-foreground max-h-36 overflow-y-auto"
                ></textarea>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                Mã skill SGK
                <input
                  value={editSkill}
                  onChange={(e) => {
                    setEditSkill(e.target.value);
                    setDirty(true);
                  }}
                  disabled={savingItem || isAlreadyFinalized}
                />
              </label>
              <label>
                Số chủ đề SGK
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={editTopic}
                  onChange={(e) => {
                    setEditTopic(Number(e.target.value));
                    setDirty(true);
                  }}
                  disabled={savingItem || isAlreadyFinalized}
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                disabled={savingItem || isAlreadyFinalized}
                onClick={() => handleSetDisposition("pending")}
              >
                Lưu nháp để chơi thử
              </Button>
              {currentQ.blueprint_id && (
                <Link
                  className="admin-btn"
                  target="_blank"
                  href={`/games/${currentQ.blueprint_id}/preview`}
                >
                  Chơi thử phiên bản đã lưu
                </Link>
              )}
            </div>
            {/* Action Buttons Cho Câu Hỏi Hiện Tại */}
            <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleSetDisposition("discarded")}
                disabled={savingItem || isAlreadyFinalized}
                className="px-3 py-2 bg-error-subtle hover:bg-error-subtle text-error-foreground border border-error/30 rounded-lg text-xs font-bold transition flex items-center gap-1"
              >
                <span>
                  <AdminIcon name="close" />
                </span>{" "}
                Loại Bỏ
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSetDisposition("approved_hidden")}
                  disabled={savingItem || isAlreadyFinalized}
                  className="px-3 py-2 bg-accent hover:bg-accent text-accent-foreground border border-primary/30 rounded-lg text-xs font-bold transition flex items-center gap-1"
                >
                  <span></span> Duyệt Tạm Ẩn
                </button>

                <button
                  type="button"
                  onClick={() => handleSetDisposition("approved")}
                  disabled={savingItem || isAlreadyFinalized}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-1"
                >
                  <span>
                    <AdminIcon name="check" />
                  </span>{" "}
                  Chấp Thuận Công Khai
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Chốt Duyệt & Purge R2 (Màn Hình 16D) */}
      {showFinalizeModal && (
        <Modal
          title="Chốt tài liệu và xóa nguồn"
          busy={finalizing}
          onClose={() => setShowFinalizeModal(false)}
        >
          {actionError && <Notice tone="error">{actionError}</Notice>}
          {!finalizeResult ? (
            <>
              <div className="flex items-center gap-3 text-error-foreground border-b pb-3">
                <span className="text-3xl">
                  <AdminIcon name="shield" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    Xác nhận chốt toàn bộ tài liệu
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Worker sẽ xóa và xác minh các bản nguồn sau khi chốt
                  </p>
                </div>
              </div>

              <div className="text-xs text-foreground space-y-3 leading-relaxed">
                <p>
                  Hệ thống sẽ chuyển <b>{approvedCount} câu hỏi đã duyệt</b>{" "}
                  thành các bản ghi game trong cơ sở dữ liệu. Trạng thái xóa là
                  pending tới khi worker xác minh mọi object không còn.
                </p>
                <div className="p-3 bg-error-subtle border border-error/30 rounded-xl text-error-foreground space-y-1">
                  <div className="font-bold">
                    {" "}
                    Hành động không thể hoàn tác:
                  </div>
                  <div>
                    Dữ liệu được ghi vào kho game. Nguồn sẽ không còn để đối
                    chiếu sau khi worker xóa thành công.
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t">
                <Button
                  type="button"
                  onClick={() => setShowFinalizeModal(false)}
                  disabled={finalizing}
                  variant="outline"
                >
                  Hủy bỏ
                </Button>
                <button
                  type="button"
                  onClick={handleFinalizeAndPurge}
                  disabled={finalizing}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-2 disabled:opacity-50"
                >
                  {finalizing ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Đang chốt dữ liệu…</span>
                    </>
                  ) : (
                    <>
                      <span>
                        <AdminIcon name="shield" />
                      </span>{" "}
                      Chốt bộ câu hỏi mẫu
                    </>
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="text-5xl">
                <AdminIcon name="sparkles" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Chốt Duyệt Thành Công!
              </h3>
              <p className="text-xs text-muted-foreground">
                Đã tạo thành công <b>{finalizeResult.createdCount} màn chơi</b>{" "}
                mới vào Kho Game.
                <br />
                Theo dõi trạng thái cleanup trong danh sách tài liệu; chỉ purged
                mới là ACK xóa được xác minh.
              </p>
              <div className="pt-2 flex items-center justify-center gap-3">
                <Link
                  href="/games"
                  className="px-5 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-xs font-bold shadow"
                >
                  Đến Kho Game Xem Kết Quả
                </Link>
                <Button
                  onClick={() => setShowFinalizeModal(false)}
                  variant="outline"
                >
                  Đóng
                </Button>
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
