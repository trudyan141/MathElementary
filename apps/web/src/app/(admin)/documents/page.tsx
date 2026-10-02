"use client";
import { Button } from "@/src/components/ui/button";
import { AdminIcon } from "@/src/components/admin/icon";

import { Notice, StatusBadge, Modal } from "@/src/components/admin/ui";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Trash2, RefreshCw, Eye, Ban, RotateCcw, FileText } from "lucide-react";
import { ModelSelector } from "@/src/components/admin/model-selector";
import { DEFAULT_GEMINI_OCR_MODEL } from "@/src/lib/gemini-models";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/src/components/ui/tooltip";
import {
  AdminQueryError,
  useAdminQuery,
  useAdminMutation,
  useAdminPaged,
  AdminPagination,
} from "@/src/lib/admin-query";

interface IngestionJob {
  job_id: string;
  cleanup_verified: boolean;
  synthetic: boolean;
  error_code?: string;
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
  const query = useAdminPaged<{ jobs: IngestionJob[] }>("/api/admin/documents");
  const jobs = query.data?.jobs || [];
  const loading = query.isPending;
  const error = query.isError ? "Không thể nạp danh sách tài liệu." : null;
  const write = useAdminMutation();
  const [actionError, setActionError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<IngestionJob | null>(null);
  const [selectedModel, setSelectedModel] = useState<string>(DEFAULT_GEMINI_OCR_MODEL);

  async function confirmDelete() {
    if (!deleteTarget) return;
    setActionError("");
    try {
      await write.mutateAsync({
        url: `/api/admin/documents/${deleteTarget.job_id}`,
        init: { method: "DELETE" },
      });
      setDeleteTarget(null);
      query.refetch();
    } catch (e) {
      setActionError((e as Error).message || "Không thể xóa tài liệu.");
    }
  }
  useEffect(() => {
    if (
      !query.data?.jobs.some(
        (j) =>
          ["queued", "processing"].includes(j.status) ||
          j.cleanup_status === "pending",
      )
    )
      return;
    const timer = setInterval(() => void query.refetch(), 3000);
    return () => clearInterval(timer);
  }, [query.data]);
  async function retry(id: string, action: string) {
    setActionError("");
    try {
      await write.mutateAsync({
        url: `/api/admin/documents/${id}/retry`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, model: selectedModel }),
        },
      });
      query.refetch();
    } catch (e) {
      setActionError((e as Error).message);
    }
  }

  return (
    <div className="space-y-6">
      <AdminQueryError query={query} />
      {actionError && <Notice tone="error">{actionError}</Notice>}
      <Notice tone="neutral">
        OCR và cleanup chạy ở worker. “Đã xóa nguồn” chỉ xuất hiện sau khi mọi
        object đã được kiểm tra không còn trên R2; fixture không có nguồn R2.
      </Notice>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <span>
              <AdminIcon name="file" />
            </span>{" "}
            Pipeline Nạp Đề Thi Trường Học
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Theo dõi upload/OCR, rà soát từng câu và xác minh xóa nguồn.
          </p>
        </div>
        <Link
          href="/documents/upload"
          className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-sm rounded-lg shadow transition flex items-center gap-2"
        >
          <span>
            <AdminIcon name="files" />
          </span>{" "}
          Nạp tài liệu
        </Link>
      </div>

      {/* Model Selection Bar */}
      <ModelSelector value={selectedModel} onChange={setSelectedModel} />

      {loading ? (
        <div className="py-16 text-center text-muted-foreground flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p>Đang tải danh sách tác vụ nạp đề thi...</p>
        </div>
      ) : error ? (
        <div className="p-4 admin-notice admin-notice-error">{error}</div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-xl border border-dashed border-border space-y-3">
          <div className="text-4xl">
            <AdminIcon name="files" />
          </div>
          <h3 className="text-lg font-bold text-foreground">
            Chưa có tài liệu nào được nạp
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Nạp tệp hoặc dùng bộ câu hỏi mẫu để thử luồng rà soát.
          </p>
          <Link
            href="/documents/upload"
            className="inline-block mt-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-lg"
          >
            Nạp tài liệu
          </Link>
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-x-auto shadow-sm">
          <table className="w-full min-w-[850px] text-left border-collapse text-sm">
            <thead>
              <tr className="bg-muted/70 border-b border-border text-xs font-semibold text-muted-foreground">
                <th className="py-3 px-4 min-w-[280px]">Tên Tài Liệu</th>
                <th className="py-3 px-4 w-[130px] whitespace-nowrap">Trạng Thái</th>
                <th className="py-3 px-4 text-center w-[120px] whitespace-nowrap">Tiến Độ Rà Soát</th>
                <th className="py-3 px-4 text-center w-[100px] whitespace-nowrap">Độ Tin Cậy AI</th>
                <th className="py-3 px-4 text-center w-[130px] whitespace-nowrap">Bảo Mật Tệp Nguồn</th>
                <th className="py-3 px-4 text-right min-w-[260px] whitespace-nowrap">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {jobs.map((job) => {
                const total = Number(job.total_questions) || 0;
                const pending = Number(job.pending_count) || 0;
                const approved = Number(job.approved_count) || 0;
                const approvedHidden = Number(job.approved_hidden_count) || 0;
                const discarded = Number(job.discarded_count) || 0;

                const isFinalized = job.status === "finalized";
                const isReady = job.status === "ready_for_review";

                return (
                  <tr
                    key={job.job_id}
                    className="hover:bg-accent/40 transition"
                  >
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground text-sm flex items-center gap-2">
                        <FileText className="size-4 text-primary shrink-0" />
                        <span className="truncate max-w-[340px]" title={job.original_filename}>
                          {job.original_filename}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <StatusBadge status={job.status} />
                      {job.synthetic && <p className="text-xs text-muted-foreground mt-0.5">Dữ liệu mẫu</p>}
                      {job.error_code && (
                        <p className="text-xs text-destructive font-medium mt-0.5" title={job.error_code}>
                          {job.error_code === "OCR_NOT_CONFIGURED"
                            ? "Chưa cấu hình API Key"
                            : job.error_code}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <div className="text-xs font-bold text-foreground">
                        {total - pending}/{total} câu
                      </div>
                      <div className="text-[11px] text-muted-foreground flex items-center justify-center gap-1.5 mt-0.5">
                        <span className="text-success-foreground font-semibold">
                          {approved} duyệt
                        </span>
                        <span className="text-muted-foreground/40">•</span>
                        <span className="text-amber-600 font-semibold">
                          {approvedHidden} ẩn
                        </span>
                        <span className="text-muted-foreground/40">•</span>
                        <span className="text-muted-foreground font-semibold">
                          {discarded} bỏ
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className="font-mono text-xs font-bold text-accent-foreground">
                        {job.confidence_avg == null
                          ? "—"
                          : `${Math.round(Number(job.confidence_avg) * 100)}%`}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span
                        className="admin-badge admin-badge-neutral whitespace-nowrap inline-block"
                        title={job.cleanup_status}
                      >
                        {job.synthetic
                          ? "Dữ liệu mẫu"
                          : job.cleanup_status === "purged"
                            ? job.cleanup_verified
                              ? "Đã xóa nguồn R2"
                              : "Đã đánh dấu xóa"
                            : job.cleanup_status === "failed"
                              ? "Lỗi xóa R2"
                              : job.cleanup_status === "pending"
                                ? "Đang chờ xóa"
                                : "Nguồn đang lưu R2"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5 whitespace-nowrap">
                        {/* 1. Nút Rà Soát (Split-View) / Xem Kết Quả */}
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Link
                              href={`/documents/${job.job_id}/review`}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 border shadow-sm ${
                                isFinalized
                                  ? "bg-secondary text-secondary-foreground border-border hover:bg-secondary/80"
                                  : "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
                              }`}
                            >
                              <Eye className="size-3.5" />
                              <span>{isFinalized ? "Xem kết quả" : "Rà soát"}</span>
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent>
                            {isFinalized
                              ? "Xem lại các câu hỏi và game đã được duyệt và xuất bản"
                              : "Mở giao diện Split-View đối chiếu đề gốc và duyệt câu hỏi"}
                          </TooltipContent>
                        </Tooltip>

                        {/* 2. Nút Chạy lại OCR */}
                        {["failed", "ready_for_review"].includes(job.status) && !job.synthetic && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                disabled={write.isPending}
                                onClick={() => retry(job.job_id, "ocr")}
                                className="text-xs h-8 px-2.5 gap-1.5 border-border hover:bg-accent hover:text-accent-foreground"
                              >
                                <RefreshCw className="size-3.5 text-primary" />
                                <span>Chạy lại OCR</span>
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              Quét lại đề thi bằng mô hình AI đang chọn ({selectedModel})
                            </TooltipContent>
                          </Tooltip>
                        )}

                        {/* 3. Nút Hủy và xóa nguồn */}
                        {["failed", "uploading", "queued", "processing", "ready_for_review"].includes(job.status) &&
                          !job.synthetic && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  disabled={write.isPending}
                                  onClick={() => retry(job.job_id, "cancel")}
                                  className="text-xs h-8 px-2.5 gap-1.5 text-muted-foreground hover:text-destructive hover:border-destructive/30 border-border"
                                >
                                  <Ban className="size-3.5" />
                                  <span>Hủy nguồn</span>
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                Hủy tác vụ và xóa tệp tài liệu gốc trên Cloudflare R2 để bảo mật
                              </TooltipContent>
                            </Tooltip>
                          )}

                        {/* 4. Thử lại xóa R2 nếu purge thất bại */}
                        {job.cleanup_status === "failed" && !job.synthetic && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                disabled={write.isPending}
                                onClick={() => retry(job.job_id, "purge")}
                                className="text-xs h-8 px-2.5 gap-1.5 text-amber-600 border-amber-500/30 hover:bg-amber-500/10"
                              >
                                <RotateCcw className="size-3.5" />
                                <span>Thử lại xóa</span>
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              Thử lại thao tác xóa tệp tài liệu gốc trên Cloudflare R2
                            </TooltipContent>
                          </Tooltip>
                        )}

                        {/* 5. Nút Xóa vĩnh viễn (Trash) */}
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="outline"
                              size="icon"
                              disabled={write.isPending}
                              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8 shrink-0 border-border"
                              aria-label="Xóa vĩnh viễn tài liệu"
                              onClick={() => {
                                setActionError("");
                                setDeleteTarget(job);
                              }}
                            >
                              <Trash2 className="size-3.5" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            Xóa vĩnh viễn bản ghi tài liệu này khỏi hệ thống
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <AdminPagination query={query} />

      {deleteTarget && (
        <Modal
          title="Xác nhận xóa tài liệu"
          busy={write.isPending}
          onClose={() => setDeleteTarget(null)}
        >
          <div className="space-y-3">
            <p className="text-sm text-foreground">
              Bạn có chắc chắn muốn xóa bản ghi tài liệu{" "}
              <strong>{deleteTarget.original_filename}</strong>?
            </p>
            <p className="text-xs text-muted-foreground">
              Thao tác này sẽ xóa vĩnh viễn bản ghi tài liệu, toàn bộ các câu hỏi bóc tách liên quan và dọn sạch tệp nguồn trên Cloudflare R2 (nếu có). Hành động này không thể hoàn tác.
            </p>
            {actionError && <Notice tone="error">{actionError}</Notice>}
            <div className="flex justify-end gap-2.5 pt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDeleteTarget(null)}
                disabled={write.isPending}
              >
                Hủy bỏ
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={confirmDelete}
                disabled={write.isPending}
              >
                {write.isPending ? "Đang xóa..." : "Xác nhận xóa"}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
