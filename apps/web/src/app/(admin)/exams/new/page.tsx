"use client";
import { Button } from "@/src/components/ui/button";
import { AdminIcon } from "@/src/components/admin/icon";

import { useUnsavedChanges } from "@/src/components/admin/use-unsaved-changes";
import { ArrowUp, ArrowDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { examFormSchema } from "@/src/lib/admin-form-schemas";
import { FieldError } from "@/src/components/ui/field";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AdminQueryError,
  useAdminQuery,
  useAdminMutation,
  useAdminPaged,
  AdminPagination,
} from "@/src/lib/admin-query";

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
  const form = useForm({
    resolver: zodResolver(examFormSchema),
    mode: "onBlur",
    defaultValues: {
      titleVi: "",
      descriptionVi: "",
      hasSandTimer: true,
      suggestedMinutes: 15,
      completionStars: 3,
      completionAcorns: 50,
    },
  });
  const {
    titleVi,
    descriptionVi,
    hasSandTimer,
    suggestedMinutes,
    completionStars,
    completionAcorns,
  } = form.watch();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const query = useAdminPaged<{ games: GameItem[] }>(
    "/api/admin/games?summary=1&status=published",
  );
  const availableGames: GameItem[] = (query.data?.games || []).map(
    (game: any) => ({
      blueprint_id: game.blueprint_id ?? game.blueprintId,
      name_vi: game.name_vi ?? game.nameVi,
      mechanic_type: game.mechanic_type ?? game.mechanicType,
      cognitive_label_vi: game.cognitive_label_vi ?? game.cognitiveLabelVi,
      active_version_id: game.active_version_id ?? game.activeVersionId,
      region_id: game.region_id ?? game.regionId,
    }),
  );
  const loadingGames = query.isPending;
  useUnsavedChanges(
    !saving && Boolean(titleVi || descriptionVi || selectedVersionIds.length),
  );
  const write = useAdminMutation();

  function handleToggleGame(versionId: string) {
    if (selectedVersionIds.includes(versionId)) {
      setSelectedVersionIds(
        selectedVersionIds.filter((id) => id !== versionId),
      );
    } else {
      setSelectedVersionIds([...selectedVersionIds, versionId]);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hasSandTimer) form.setValue("suggestedMinutes", 15);
    if (!(await form.trigger(undefined, { shouldFocus: true }))) return;
    if (selectedVersionIds.length === 0) {
      setError("Vui lòng chọn ít nhất một màn câu hỏi cho đề thi.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await write.mutateAsync({
        url: "/api/admin/exams",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            titleVi: titleVi.trim(),
            descriptionVi: descriptionVi.trim() || null,
            blueprintVersionIds: selectedVersionIds,
            rewardConfig: {
              completionStars: Number(completionStars),
              completionAcorns: Number(completionAcorns),
              awardToken: "badge_exam_master",
              hasSandTimer: Boolean(hasSandTimer),
              suggestedTimeMinutes: Number(suggestedMinutes),
            },
          }),
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Lỗi lưu đề thi");
      }

      router.push("/exams");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
      setSaving(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <AdminQueryError query={query} />
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <span>
              <AdminIcon name="plus" />
            </span>{" "}
            Soạn Bộ Đề Thi Mới
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Kết hợp các màn câu hỏi từ Kho Game thành bộ đề thi khảo sát năng
            lực Lớp 1
          </p>
        </div>
        <Link
          href="/exams"
          className="text-xs font-semibold text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg border border-border bg-card"
        >
          ← Danh Sách Đề Thi
        </Link>
      </div>

      {error && (
        <div className="p-4 admin-notice admin-notice-error">{error}</div>
      )}

      <form noValidate onSubmit={handleSubmit} className="space-y-6">
        {/* Thông tin chung */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-foreground border-b pb-2">
            1. Thông Tin Chung Đề Thi
          </h2>
          <div>
            <label
              className="block text-xs font-bold text-foreground uppercase tracking-wider mb-1.5"
              htmlFor="field-new-1"
            >
              Tiêu Đề Bộ Đề Thi
            </label>
            <input
              id="field-new-1"
              type="text"
              required
              placeholder="ví dụ: Đề Khảo Sát Toán Lớp 1 — Học Kỳ 1 (TH Chu Văn An)"
              {...form.register("titleVi")}
              aria-invalid={!!form.formState.errors.titleVi}
              className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-ring"
            />
            <FieldError errors={[form.formState.errors.titleVi]} />
          </div>

          <div>
            <label
              className="block text-xs font-bold text-foreground uppercase tracking-wider mb-1.5"
              htmlFor="field-new-2"
            >
              Mô Tả / Hướng Dẫn Bé Làm Bài
            </label>
            <textarea
              id="field-new-2"
              rows={2}
              placeholder="ví dụ: Con hãy cùng Nene vượt qua 5 trạm thử thách để rinh huy hiệu Bậc Thầy Toán Học nhé!"
              {...form.register("descriptionVi")}
              aria-invalid={!!form.formState.errors.descriptionVi}
              className="w-full px-3 py-2 border border-border rounded-lg text-xs focus:ring-2 focus:ring-ring"
            />
            <FieldError errors={[form.formState.errors.descriptionVi]} />
          </div>

          {/* Cấu hình Đồng hồ cát & Phần thưởng */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-3 bg-accent/50 border border-border rounded-xl space-y-2">
              <label className="flex items-center gap-2 text-xs font-bold text-foreground cursor-pointer">
                <input type="checkbox" {...form.register("hasSandTimer")} />
                <span>Bật đồng hồ cát</span>
              </label>
              {hasSandTimer && (
                <div>
                  <div className="text-[10px] text-muted-foreground mb-1">
                    Thời gian gợi ý (phút)
                  </div>
                  <input
                    type="number"
                    min={5}
                    max={45}
                    {...form.register("suggestedMinutes", {
                      valueAsNumber: true,
                    })}
                    aria-invalid={!!form.formState.errors.suggestedMinutes}
                    className="w-full px-2.5 py-1 border border-border rounded text-xs"
                  />
                  <FieldError
                    errors={[form.formState.errors.suggestedMinutes]}
                  />
                </div>
              )}
            </div>

            <div className="p-3 bg-accent/50 border border-border rounded-xl space-y-2">
              <label
                className="block text-xs font-bold text-foreground"
                htmlFor="field-new-3"
              >
                Sao tặng bé
              </label>
              <input
                id="field-new-3"
                type="number"
                min={1}
                max={10}
                {...form.register("completionStars", { valueAsNumber: true })}
                aria-invalid={!!form.formState.errors.completionStars}
                className="w-full px-2.5 py-1 border border-border rounded text-xs"
              />
              <FieldError errors={[form.formState.errors.completionStars]} />
              <span className="text-[10px] text-muted-foreground">
                Thưởng khi hoàn thành trọn bộ
              </span>
            </div>

            <div className="p-3 bg-accent/50 border border-border rounded-xl space-y-2">
              <label
                className="block text-xs font-bold text-foreground"
                htmlFor="field-new-4"
              >
                {" "}
                Hạt Dẻ Thưởng Thêm
              </label>
              <input
                id="field-new-4"
                type="number"
                min={10}
                max={200}
                step={10}
                {...form.register("completionAcorns", { valueAsNumber: true })}
                aria-invalid={!!form.formState.errors.completionAcorns}
                className="w-full px-2.5 py-1 border border-border rounded text-xs"
              />
              <FieldError errors={[form.formState.errors.completionAcorns]} />
              <span className="text-[10px] text-muted-foreground">
                Tặng kèm Huy Hiệu Master
              </span>
            </div>
          </div>
        </div>

        {/* Chọn các câu hỏi từ Kho Game */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <div>
              <h2 className="text-base font-bold text-foreground">
                2. Chọn Màn Câu Hỏi Cho Đề Thi
              </h2>
              <p className="text-xs text-muted-foreground">
                Đã chọn <b>{selectedVersionIds.length}</b> câu hỏi từ Kho Game
                Lớp 1
              </p>
            </div>
            <span className="text-xs font-semibold text-accent-foreground bg-accent px-2.5 py-1 rounded-full">
              Khối 1 (Toán Học)
            </span>
          </div>

          {loadingGames ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              Đang tải Kho Game...
            </div>
          ) : availableGames.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              Chưa có game nào trong kho.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
              {availableGames.map((g) => {
                const isSelected = selectedVersionIds.includes(
                  g.active_version_id,
                );
                return (
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    key={g.blueprint_id}
                    onClick={() => handleToggleGame(g.active_version_id)}
                    className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between gap-3 ${
                      isSelected
                        ? "border-primary bg-accent shadow-sm"
                        : "border-border hover:bg-muted"
                    }`}
                  >
                    <span className="space-y-1 text-left">
                      <span className="flex items-center gap-1.5">
                        <span className="text-xs font-mono font-bold bg-card px-1.5 py-0.5 rounded border border-border">
                          {g.blueprint_id}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {g.mechanic_type}
                        </span>
                      </span>
                      <span className="text-xs font-bold text-foreground">
                        {g.name_vi}
                      </span>
                      <span className="text-[11px] text-success-foreground">
                        {g.cognitive_label_vi}
                      </span>
                    </span>

                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                        isSelected
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-border text-transparent"
                      }`}
                    >
                      <AdminIcon name="check" />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {selectedVersionIds.length > 0 && (
          <section className="admin-card space-y-3">
            <h2>Thứ tự câu hỏi đã chọn</h2>
            {selectedVersionIds.map((id, index) => (
              <div
                key={id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border p-3"
              >
                <span className="min-w-0 break-all text-xs">
                  {index + 1}. {id}
                </span>
                <div className="flex gap-1">
                  {[-1, 1].map((direction) => (
                    <button
                      key={direction}
                      type="button"
                      className="admin-icon-button"
                      aria-label={
                        direction < 0 ? "Chuyển câu lên" : "Chuyển câu xuống"
                      }
                      disabled={
                        index + direction < 0 ||
                        index + direction >= selectedVersionIds.length
                      }
                      onClick={() =>
                        setSelectedVersionIds((old) => {
                          const next = [...old];
                          [next[index], next[index + direction]] = [
                            next[index + direction],
                            next[index],
                          ];
                          return next;
                        })
                      }
                    >
                      {direction < 0 ? (
                        <ArrowUp size={16} />
                      ) : (
                        <ArrowDown size={16} />
                      )}
                    </button>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleToggleGame(id)}
                  >
                    Bỏ chọn
                  </Button>
                </div>
              </div>
            ))}
          </section>
        )}
        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            href="/exams"
            className="px-4 py-2 border border-border text-foreground rounded-lg text-xs font-semibold hover:bg-muted"
          >
            Hủy bỏ
          </Link>
          <Button
            type="submit"
            disabled={saving || selectedVersionIds.length === 0}
            variant="default"
            className="transition disabled:opacity-50 flex items-center gap-2"
          >
            {saving ? "Đang tạo đề thi..." : "Lưu & Xuất Bản Bộ Đề Thi"}
          </Button>
        </div>
      </form>
      <AdminPagination query={query} />
    </div>
  );
}
