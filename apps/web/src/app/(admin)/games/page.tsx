"use client";

import { Button } from "@/src/components/ui/button";
import { useState } from "react";
import Link from "next/link";
import { Gamepad2, Plus, Play, Trash2, RefreshCw, Crown, Sparkles, Filter, Leaf, Trees, Star, Pencil } from "lucide-react";
import {
  AdminQueryError,
  useAdminMutation,
  useAdminPaged,
  AdminPagination,
} from "@/src/lib/admin-query";
import {
  PageHeader,
  Notice,
  StatusBadge,
  EmptyState,
  LoadingSkeleton,
  Modal,
} from "@/src/components/admin/ui";

type Game = {
  blueprintId: string;
  regionNameVi: string;
  mechanicType: string;
  status: string;
  nameVi: string;
  cognitiveLevel: number;
  topic: string;
  pathOrder?: number;
  isBoss?: boolean;
  versionNumber?: number;
};

const regions = [
  ["", "Tất cả 6 vùng đất"],
  ["number_forest", "Rừng Số Học (Number Forest)"],
  ["addition_village", "Làng Phép Cộng (Addition Village)"],
  ["subtraction_river", "Dòng Sông Phép Trừ (Subtraction River)"],
  ["shape_city", "Thành Phố Hình Khối (Shape City)"],
  ["measurement_mountain", "Đỉnh Núi Đo Lường (Measurement Mountain)"],
  ["time_castle", "Lâu Đài Thời Gian (Time Castle)"],
];

export default function GameBank() {
  const [region, setRegion] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Game | null>(null);
  const [actionError, setActionError] = useState("");

  const query = useAdminPaged<{ games: Game[] }>(
    `/api/admin/games?summary=1&regionId=${encodeURIComponent(region)}&status=${encodeURIComponent(status)}`,
  );
  const write = useAdminMutation();

  async function visibility(game: Game) {
    if (write.isPending || !["published", "hidden"].includes(game.status))
      return;
    setMessage("");
    setActionError("");
    try {
      await write.mutateAsync({
        url: `/api/admin/games/${encodeURIComponent(game.blueprintId)}/visibility`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: game.status === "published" ? "hidden" : "published",
          }),
        },
      });
      setMessage(
        `Đã chuyển trạng thái game "${game.nameVi || game.blueprintId}" sang ${game.status === "published" ? "Tạm ẩn" : "Đã xuất bản"}.`,
      );
      await query.refetch();
    } catch (e) {
      setActionError((e as Error).message);
    }
  }

  async function remove(game: Game) {
    if (write.isPending) return;
    setMessage("");
    setActionError("");
    try {
      await write.mutateAsync({
        url: `/api/admin/games/${encodeURIComponent(game.blueprintId)}`,
        init: { method: "DELETE" },
      });
      setMessage(`Đã xóa mềm bản nháp game "${game.nameVi || game.blueprintId}".`);
      setDeleteTarget(null);
      await query.refetch();
    } catch (e) {
      setActionError((e as Error).message);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản Lý Kho Game"
        description="Danh mục các màn chơi 2D Chibi cốt lõi và màn thử thách theo chuẩn SGK Kết Nối Tri Thức."
        icon={Gamepad2}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 rounded-xl border-border/80 bg-card hover:bg-muted"
              onClick={() => query.refetch()}
              disabled={query.isFetching}
            >
              <RefreshCw
                size={14}
                className={query.isFetching ? "animate-spin" : ""}
              />
              Làm mới
            </Button>
            <Link
              href="/games/new"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:brightness-110 shadow-sm shadow-primary/20 transition-all active:scale-[0.98]"
            >
              <Plus size={16} />
              Tạo game mới
            </Link>
          </>
        }
      />

      <AdminQueryError query={query} />
      {message && <Notice tone="success">{message}</Notice>}
      {actionError && !deleteTarget && (
        <Notice tone="error">{actionError}</Notice>
      )}

      {/* Filter Toolbar 2026 */}
      <div className="rounded-2xl border border-border/70 bg-card/60 p-4 shadow-sm backdrop-blur-sm">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          <Filter size={14} className="text-primary" />
          <span>Bộ Lọc Kho Màn Chơi</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">
              Phân vùng đại lục
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full rounded-xl border border-border/80 bg-background px-3 py-2 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {regions.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">
              Trạng thái xuất bản
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl border border-border/80 bg-background px-3 py-2 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="">Tất cả trạng thái</option>
              <option value="published">Đã xuất bản (Live)</option>
              <option value="hidden">Tạm ẩn</option>
              <option value="draft">Bản nháp</option>
              <option value="deleted">Đã xóa mềm</option>
            </select>
          </div>
        </div>
      </div>

      {query.isPending ? (
        <LoadingSkeleton label="Đang tải danh mục màn chơi…" />
      ) : query.isError ? null : !query.data?.games.length ? (
        <EmptyState
          title="Không tìm thấy game nào"
          description="Chưa có màn chơi nào phù hợp với bộ lọc hiện tại."
          action={
            <Link
              href="/games/new"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:brightness-110 shadow-sm"
            >
              <Plus size={16} /> Tạo game đầu tiên
            </Link>
          }
        />
      ) : (
        <div className="rounded-2xl border border-border/70 bg-card overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border/70 bg-muted/40 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="py-3.5 px-4 w-16">Thứ tự</th>
                  <th className="py-3.5 px-4">Tên Màn & Chủ Đề</th>
                  <th className="py-3.5 px-4">Cơ chế Gameplay</th>
                  <th className="py-3.5 px-4">Mức độ</th>
                  <th className="py-3.5 px-4">Trạng thái</th>
                  <th className="py-3.5 px-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {query.data.games.map((game) => (
                  <tr
                    key={game.blueprintId}
                    className="group hover:bg-muted/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 tabular-nums">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <span className="flex h-7 px-2 items-center justify-center rounded-lg bg-muted text-xs font-bold text-foreground">
                          {game.pathOrder ? `Màn ${game.pathOrder}` : "—"}
                        </span>
                        {game.isBoss && (
                          <span
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-400 text-[11px] font-bold"
                            title="Màn Boss Ôn Tập Vùng"
                          >
                            <Crown size={13} />
                            Boss
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {game.nameVi || game.blueprintId}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {game.topic}
                      </div>
                      <div className="font-mono text-[11px] text-muted-foreground/80 mt-1">
                        {game.blueprintId} · v{game.versionNumber ?? "1"}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-muted/80 text-xs font-mono font-medium text-foreground">
                        {game.mechanicType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {game.cognitiveLevel === 3 ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                          <Star size={13} className="fill-amber-500 text-amber-500" />
                          Mức 3 (Ngôi sao)
                        </span>
                      ) : game.cognitiveLevel === 2 ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                          <Trees size={13} className="text-blue-500" />
                          Mức 2 (Cành cây)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          <Leaf size={13} className="text-emerald-500" />
                          Mức 1 (Chiếc lá)
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="space-y-1">
                        <StatusBadge status={game.status} />
                        {["published", "hidden"].includes(game.status) && (
                          <button
                            className="block text-[11px] text-primary hover:underline font-medium transition-colors disabled:opacity-50"
                            disabled={write.isPending}
                            onClick={() => visibility(game)}
                          >
                            {game.status === "published"
                              ? "Chuyển tạm ẩn"
                              : "Kích hoạt phát hành"}
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/games/${encodeURIComponent(game.blueprintId)}/edit`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border/80 bg-background hover:bg-muted text-xs font-medium text-foreground transition-colors shadow-sm"
                          title="Chỉnh sửa nội dung & tham số màn chơi"
                        >
                          <Pencil size={12} className="text-primary" />
                          <span>Chỉnh sửa</span>
                        </Link>
                        <Link
                          href={`/games/${encodeURIComponent(game.blueprintId)}/preview`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border/80 bg-background hover:bg-muted text-xs font-medium text-foreground transition-colors shadow-sm"
                          title="Chơi thử trên Canvas Phaser"
                        >
                          <Play size={12} className="text-emerald-600 fill-emerald-600" />
                          <span>Chơi thử</span>
                        </Link>
                        {game.status !== "deleted" && !game.blueprintId.startsWith("nf_") && (
                          <button
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-rose-600 hover:bg-rose-500/10 transition-colors"
                            onClick={() => {
                              setActionError("");
                              setDeleteTarget(game);
                            }}
                            title="Xóa màn chơi này"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AdminPagination query={query} />

      {deleteTarget && (
        <Modal
          title="Xác nhận xóa màn chơi"
          busy={write.isPending}
          onClose={() => setDeleteTarget(null)}
        >
          <div className="space-y-3">
            <p className="text-sm text-foreground">
              Bạn có chắc muốn xóa màn chơi{" "}
              <strong>{deleteTarget.nameVi || deleteTarget.blueprintId}</strong>?
            </p>
            {deleteTarget.status === "published" && (
              <p className="text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20 font-medium">
                ⚠️ Màn chơi này đang được xuất bản (Live). Khi xóa, màn sẽ được gỡ khỏi bản đồ hành trình của bé.
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Thao tác này đánh dấu trạng thái <code>deleted</code> (xóa mềm). Lịch sử làm bài trước đây của bé (nếu có) vẫn được lưu giữ an toàn trong hệ thống báo cáo.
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
                onClick={() => remove(deleteTarget)}
                disabled={write.isPending}
              >
                Xác nhận xóa
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
