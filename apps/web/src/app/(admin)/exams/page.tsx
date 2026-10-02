"use client";
import { Button } from "@/src/components/ui/button";
import { AdminIcon } from "@/src/components/admin/icon";

import { Modal, Notice, StatusBadge } from "@/src/components/admin/ui";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  AdminQueryError,
  useAdminQuery,
  useAdminMutation,
  useAdminPaged,
  AdminPagination,
} from "@/src/lib/admin-query";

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
  // Dispatch modal state
  const [dispatchModalExam, setDispatchModalExam] = useState<ExamItem | null>(
    null,
  );
  const [audienceType, setAudienceType] = useState<"all" | "selected">("all");
  const [selectedChildIdsText, setSelectedChildIdsText] = useState("");
  const [dispatchKey, setDispatchKey] = useState("");
  const [dispatchError, setDispatchError] = useState("");
  const [dispatching, setDispatching] = useState(false);
  const [dispatchSuccessMessage, setDispatchSuccessMessage] = useState<
    string | null
  >(null);

  const query = useAdminPaged<{ exams: ExamItem[] }>("/api/admin/exams");
  const exams = query.data?.exams || [];
  const loading = query.isPending;
  const error = query.isError ? "Không thể nạp danh sách đề thi." : null;
  const write = useAdminMutation();

  async function handleDispatch(e: React.FormEvent) {
    e.preventDefault();
    if (!dispatchModalExam || dispatching) return;
    setDispatchError("");

    setDispatching(true);
    setDispatchSuccessMessage(null);

    try {
      const selectedIds =
        audienceType === "selected"
          ? selectedChildIdsText
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];

      const res = await write.mutateAsync({
        url: `/api/admin/exams/${dispatchModalExam.exam_id}/dispatch`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            audienceType,
            selectedChildIds: selectedIds,
            dispatchKey,
          }),
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Phát đề thất bại");
      }

      const result = await res.json();
      setDispatchSuccessMessage(
        ` Đã phát đề thi thành công tới ${result.assignedCount} hòm thư học sinh!`,
      );
    } catch (err: unknown) {
      setDispatchError(err instanceof Error ? err.message : String(err));
    } finally {
      setDispatching(false);
    }
  }

  return (
    <div className="space-y-6">
      <AdminQueryError query={query} />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <span>
              <AdminIcon name="mail" />
            </span>{" "}
            Quản Lý Bộ Đề Thi & Phát Đề Vào Hòm Thư
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Soạn bộ đề thi kiểm tra năng lực Lớp 1, cấu hình đồng hồ cát và phát
            tới hòm thư các bé trong game
          </p>
        </div>
        <Link
          href="/exams/new"
          className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-sm rounded-lg shadow transition flex items-center gap-2"
        >
          <span>
            <AdminIcon name="plus" />
          </span>{" "}
          Soạn Đề Thi Mới
        </Link>
      </div>

      {loading ? (
        <div className="py-16 text-center text-muted-foreground flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p>Đang tải danh sách đề thi...</p>
        </div>
      ) : error ? (
        <div className="p-4 admin-notice admin-notice-error">{error}</div>
      ) : exams.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-xl border border-dashed border-border space-y-3">
          <div className="text-4xl">
            <AdminIcon name="file" />
          </div>
          <h3 className="text-lg font-bold text-foreground">
            Chưa có bộ đề thi nào được tạo
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Admin có thể chọn các câu hỏi từ Kho Game hoặc tạo từ tài liệu
            trường học để lập thành bộ đề kiểm tra định kỳ.
          </p>
          <Link
            href="/exams/new"
            className="inline-block mt-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-lg"
          >
            Soạn Đề Thi Đầu Tiên
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exams.map((exam) => {
            const reward =
              typeof exam.reward_config === "string"
                ? JSON.parse(exam.reward_config)
                : exam.reward_config || {};

            const totalAssigned = Number(exam.total_assigned_students) || 0;
            const totalCompleted = Number(exam.total_completed_students) || 0;
            const completionRate =
              totalAssigned > 0
                ? Math.round((totalCompleted / totalAssigned) * 100)
                : 0;

            return (
              <div
                key={exam.exam_id}
                className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono font-bold bg-accent text-accent-foreground px-2 py-0.5 rounded border border-border">
                      {exam.exam_id} (v{exam.version_number})
                    </span>
                    <h3 className="text-base font-bold text-foreground mt-1">
                      {exam.title_vi}
                    </h3>
                    {exam.description_vi && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {exam.description_vi}
                      </p>
                    )}
                  </div>
                  <StatusBadge status={exam.status} />
                </div>

                {/* Reward & Timer Info */}
                <div className="grid grid-cols-3 gap-2 bg-accent/50 rounded-xl p-3 border border-amber-100 text-center text-xs">
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Màn Câu Hỏi
                    </div>
                    <div className="font-bold text-foreground mt-0.5">
                      {exam.total_items} câu
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Đồng Hồ Cát
                    </div>
                    <div className="font-bold text-accent-foreground mt-0.5">
                      {reward.hasSandTimer
                        ? `⏳ ${reward.suggestedTimeMinutes || 15}p`
                        : "Không giới hạn"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Phần Thưởng
                    </div>
                    <div className="font-bold text-amber-600 mt-0.5">
                      ⭐ {reward.completionStars ?? 0} •{" "}
                      {reward.completionAcorns ?? 0}
                    </div>
                  </div>
                </div>

                {/* Dispatch Stats */}
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border">
                  <div>
                    <span>
                      Đã phát: <b>{totalAssigned}</b> học sinh
                    </span>
                    {totalAssigned > 0 && (
                      <span className="ml-2 text-success-foreground font-semibold">
                        ({totalCompleted} hoàn thành — {completionRate}%)
                      </span>
                    )}
                  </div>

                  <Button
                    onClick={() => {
                      setDispatchModalExam(exam);
                      setDispatchKey(crypto.randomUUID());
                      setDispatchSuccessMessage(null);
                      setDispatchError("");
                    }}
                    variant="default"
                    className="transition flex items-center gap-1.5"
                  >
                    <span>
                      <AdminIcon name="mail" />
                    </span>{" "}
                    Phát Đề Ngay
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Phát Đề Thi Vào Hòm Thư */}
      {dispatchModalExam && (
        <Modal
          title="Phát đề thi vào hòm thư"
          busy={dispatching}
          onClose={() => setDispatchModalExam(null)}
        >
          {dispatchError && <Notice tone="error">{dispatchError}</Notice>}
          <p className="text-sm text-muted-foreground">
            {dispatchModalExam.title_vi}
          </p>

          {dispatchSuccessMessage ? (
            <div className="py-6 text-center space-y-3">
              <div className="text-4xl">
                <AdminIcon name="mail" />
              </div>
              <div className="text-sm font-bold text-success-foreground">
                {dispatchSuccessMessage}
              </div>
              <p className="text-xs text-muted-foreground">
                Phân bổ đã được ghi vào hệ thống. Luồng gameplay đề thi còn chờ
                hoàn thiện adapter và nghiệm thu.
              </p>
              <button
                onClick={() => setDispatchModalExam(null)}
                className="mt-2 px-5 py-2 bg-foreground text-background rounded-lg text-xs font-semibold"
              >
                Đóng Hộp Thoại
              </button>
            </div>
          ) : (
            <form onSubmit={handleDispatch} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-foreground mb-2">
                  Đối tượng nhận đề thi:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`p-3 rounded-xl border flex flex-col gap-1 cursor-pointer transition ${
                      audienceType === "all"
                        ? "border-primary bg-accent text-foreground font-bold"
                        : "border-border hover:bg-muted text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="audience"
                        checked={audienceType === "all"}
                        onChange={() => setAudienceType("all")}
                      />
                      <span>Tất cả hồ sơ cloud</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground font-normal">
                      Tự động gửi vào hòm thư tất cả các bé hiện có trong hệ
                      thống.
                    </span>
                  </label>

                  <label
                    className={`p-3 rounded-xl border flex flex-col gap-1 cursor-pointer transition ${
                      audienceType === "selected"
                        ? "border-primary bg-accent text-foreground font-bold"
                        : "border-border hover:bg-muted text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="audience"
                        checked={audienceType === "selected"}
                        onChange={() => setAudienceType("selected")}
                      />
                      <span>Bé Được Chọn Lọc (Targeted)</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground font-normal">
                      Chỉ gửi cho các bé cụ thể cần kiểm tra định kỳ hoặc khảo
                      sát.
                    </span>
                  </label>
                </div>
              </div>

              {audienceType === "selected" && (
                <div>
                  <label
                    className="block font-bold text-foreground mb-1"
                    htmlFor="field-exams-1"
                  >
                    Danh sách Child ID (Phân cách bằng dấu phẩy):
                  </label>
                  <textarea
                    id="field-exams-1"
                    rows={3}
                    required
                    placeholder="ví dụ: child_123, child_456"
                    value={selectedChildIdsText}
                    onChange={(e) => setSelectedChildIdsText(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg text-xs font-mono"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-3 border-t">
                <Button
                  type="button"
                  onClick={() => setDispatchModalExam(null)}
                  disabled={dispatching}
                  variant="outline"
                >
                  Hủy bỏ
                </Button>
                <Button
                  type="submit"
                  disabled={dispatching}
                  variant="default"
                  className="transition disabled:opacity-50 flex items-center gap-2"
                >
                  {dispatching ? "Đang gửi đề..." : "Xác Nhận Phát Đề"}
                </Button>
              </div>
            </form>
          )}
        </Modal>
      )}
      <AdminPagination query={query} />
    </div>
  );
}
