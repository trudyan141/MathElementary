"use client";
import { Button } from "@/src/components/ui/button";
import { AdminIcon } from "@/src/components/admin/icon";

import { Notice, StatusBadge } from "@/src/components/admin/ui";
import { useState, useEffect } from "react";
import Link from "next/link";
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
          body: JSON.stringify({ action }),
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
          <table className="w-full min-w-[800px] text-left border-collapse text-sm">
            <thead>
              <tr className="bg-muted border-b border-border text-xs font-semibold text-muted-foreground">
                <th className="py-3 px-4">Mã Tác Vụ / Tên Tệp</th>
                <th className="py-3 px-4">Trạng Thái Xử Lý</th>
                <th className="py-3 px-4 text-center">Tiến Độ Rà Soát</th>
                <th className="py-3 px-4 text-center">Độ Tin Cậy AI</th>
                <th className="py-3 px-4 text-center">Bảo Mật R2</th>
                <th className="py-3 px-4 text-right">Thao Tác</th>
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
                      <div className="font-semibold text-foreground">
                        {job.original_filename}
                      </div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {job.job_id} •{" "}
                        {new Date(job.created_at).toLocaleDateString("vi-VN")}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={job.status} />
                      {job.synthetic && <p className="text-xs">Fixture</p>}
                      {job.error_code && (
                        <p className="text-xs text-error-foreground">
                          {job.error_code}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="text-xs font-bold text-foreground">
                        {total - pending}/{total} câu
                      </div>
                      <div className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
                        <span className="text-success-foreground font-bold">
                          {approved} duyệt
                        </span>{" "}
                        •{" "}
                        <span className="text-amber-600">
                          {approvedHidden} ẩn
                        </span>{" "}
                        •{" "}
                        <span className="text-muted-foreground">
                          {discarded} bỏ
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="font-mono text-xs font-bold text-accent-foreground">
                        {job.confidence_avg == null
                          ? "—"
                          : `${Math.round(Number(job.confidence_avg) * 100)}% ${job.synthetic ? "(mẫu)" : ""}`}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className="admin-badge admin-badge-neutral"
                        title={job.cleanup_status}
                      >
                        {job.synthetic
                          ? "Fixture — không có R2"
                          : job.cleanup_status === "purged"
                            ? job.cleanup_verified
                              ? "Đã xóa nguồn, kiểm HEAD 404"
                              : "Cờ cũ — chưa có evidence xóa"
                            : job.cleanup_status === "failed"
                              ? "Xóa thất bại — cần retry"
                              : job.cleanup_status === "pending"
                                ? "Đang chờ xóa"
                                : "Nguồn đang lưu"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex flex-wrap justify-end gap-2">
                        {[
                          "failed",
                          "uploading",
                          "queued",
                          "processing",
                          "ready_for_review",
                        ].includes(job.status) &&
                          !job.synthetic && (
                            <Button
                              variant="outline"
                              disabled={write.isPending}
                              onClick={() => retry(job.job_id, "cancel")}
                            >
                              Hủy và xóa nguồn
                            </Button>
                          )}
                        {job.status === "failed" && !job.synthetic && (
                          <Button
                            variant="outline"
                            disabled={write.isPending}
                            onClick={() => retry(job.job_id, "ocr")}
                          >
                            Thử lại OCR
                          </Button>
                        )}
                        {job.cleanup_status === "failed" && !job.synthetic && (
                          <Button
                            variant="outline"
                            disabled={write.isPending}
                            onClick={() => retry(job.job_id, "purge")}
                          >
                            Thử lại xóa
                          </Button>
                        )}
                      </div>
                      <Link
                        href={`/documents/${job.job_id}/review`}
                        className="px-3 py-1.5 bg-accent hover:bg-accent text-accent-foreground border border-primary/30 rounded text-xs font-semibold transition inline-flex items-center gap-1"
                      >
                        {isFinalized ? "Xem Kết Quả" : "Rà Soát (Split-View)"}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <AdminPagination query={query} />
    </div>
  );
}
