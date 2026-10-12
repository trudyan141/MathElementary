"use client";

import { Tooltip, TooltipTrigger, TooltipContent } from "@/src/components/ui/tooltip";
import { Button } from "@/src/components/ui/button";
import { TwoPlayMigration } from "@/src/components/admin/two-play-migration";
import { TimeCastleDraftSet } from '@/src/components/admin/time-castle-draft-set';
import { MountainDraftSet } from "@/src/components/admin/mountain-draft-set";
import { useState,useEffect } from "react";
import {useSavedAdminFilters} from "@/src/components/admin/use-saved-admin-filters";
import Link from "next/link";
import { Gamepad2, Plus, Play, Trash2, RefreshCw, Crown, Sparkles, Filter, Pencil, Eye, EyeOff } from "lucide-react";
import {
  AdminQueryError,
  useAdminMutation,
  useAdminQuery,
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
  gradeLevel: number;
  skillNameVi?: string;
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

const BANK_FILTER_DEFAULTS={grade:'',region:'',skill:'',status:''};
function normalizeBankFilters(raw:unknown){
  const data=raw&&typeof raw==='object'?raw as Record<string,unknown>:{};
  const grade=typeof data.grade==='string'&&/^[1-5]$/.test(data.grade)?data.grade:'';
  return {grade,region:grade&&typeof data.region==='string'?data.region:'',skill:grade&&typeof data.skill==='string'?data.skill:'',status:typeof data.status==='string'&&['published','hidden','draft','deleted'].includes(data.status)?data.status:''};
}

export default function GameBank() {
  const filters=useSavedAdminFilters("game-bank",BANK_FILTER_DEFAULTS,normalizeBankFilters);
  const {grade,skill,region,status}=filters.value;
  const curriculum = useAdminQuery<{regions:{region_id:string;name_vi:string;grade_level:number}[];curriculumNodes:{node_id:string;grade_level:number;region_id:string;target_skill_id:string;skill_name_vi:string}[]}>("/api/admin/curriculum");
  const regions = curriculum.data?.regions.filter(r=>String(r.grade_level)===grade) || [];
  const skills = curriculum.data?.curriculumNodes.filter(n=>String(n.grade_level)===grade && (!region || n.region_id===region)) || [];
  useEffect(()=>{
    if(!filters.ready||!curriculum.data)return;
    if(region&&!regions.some(r=>r.region_id===region)){filters.update({region:'',skill:''});return;}
    if(skill&&!skills.some(n=>n.target_skill_id===skill))filters.update({skill:''});
  },[filters.ready,curriculum.data,grade,region,skill]);
  const [message, setMessage] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Game | null>(null);
  const [actionError, setActionError] = useState("");

  const query = useAdminPaged<{ games: Game[] }>(
    `/api/admin/games?summary=1&regionId=${encodeURIComponent(region)}&status=${encodeURIComponent(status)}&gradeLevel=${grade}&targetSkillId=${encodeURIComponent(skill)}`,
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
        description="Danh mục màn chơi và thử thách 2D Chibi hỗ trợ bé học toán. Tham chiếu SGK là tùy chọn."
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
      <TwoPlayMigration onApplied={() => { void query.refetch(); }} />
      {grade==='1'&&region==='time_castle'&&<TimeCastleDraftSet onSaved={() => { void query.refetch(); }} />}
      {grade==='1'&&region==='measurement_mountain'&&<MountainDraftSet onSaved={() => { void query.refetch(); }} />}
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
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="text-xs font-medium">Lớp</label>
            <select aria-label="Lọc lớp" className="w-full rounded-lg border border-input bg-background p-2" value={grade} onChange={e=>{filters.update({grade:e.target.value,region:'',skill:''});}}><option value="">Tất cả lớp</option>{[1,2,3,4,5].map(g=><option key={g} value={g}>Lớp {g}</option>)}</select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">
              Phân vùng đại lục
            </label>
            <select
              aria-label="Lọc vùng đất"
              disabled={!grade}
              value={region}
              onChange={(e) => {filters.update({region:e.target.value,skill:''});}}
              className="w-full rounded-xl border border-border/80 bg-background px-3 py-2 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="">{!grade ? "Chọn lớp trước" : regions.length ? "Tất cả vùng đất của lớp" : "Lớp này chưa có vùng đất"}</option>
              {regions.map(r => (
                <option key={r.region_id} value={r.region_id}>
                  {r.name_vi}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium">Kỹ năng</label>
            <select aria-label="Lọc kỹ năng" disabled={!grade} className="w-full rounded-lg border border-input bg-background p-2" value={skill} onChange={e=>filters.update({skill:e.target.value})}><option value="">{grade ? "Tất cả kỹ năng" : "Chọn lớp trước"}</option>{skills.map(n=><option key={n.node_id} value={n.target_skill_id}>{n.skill_name_vi}</option>)}</select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">
              Trạng thái xuất bản
            </label>
            <select
              value={status}
              onChange={(e) => filters.update({status:e.target.value})}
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

      {!filters.ready || query.isPending ? (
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
                  <th className="py-3.5 px-4">Lớp & Kỹ năng</th>
                  <th className="py-3.5 px-4">Vùng đất</th>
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
                    <td className="py-3.5 px-4"><div className="font-medium">Lớp {game.gradeLevel}</div><div className="text-xs text-muted-foreground">{game.skillNameVi || "Chưa gắn kỹ năng"}</div></td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-muted/80 text-sm font-medium text-foreground">
                        {game.regionNameVi || "Chưa gắn vùng đất"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap"><StatusBadge status={game.status} /></td>
                    <td className="py-3.5 px-4 text-right w-px whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Tooltip><TooltipTrigger asChild><Button variant="outline" size="icon" asChild><Link aria-label="Chỉnh sửa màn chơi" href={`/games/${encodeURIComponent(game.blueprintId)}/edit`}><Pencil className="size-4" /></Link></Button></TooltipTrigger><TooltipContent>Chỉnh sửa màn chơi</TooltipContent></Tooltip>
                        <Tooltip><TooltipTrigger asChild><Button variant="outline" size="icon" asChild><Link aria-label="Chơi thử" href={`/games/${encodeURIComponent(game.blueprintId)}/preview`}><Play className="size-4" /></Link></Button></TooltipTrigger><TooltipContent>Chơi thử</TooltipContent></Tooltip>
                        {["published","hidden"].includes(game.status) && <Tooltip><TooltipTrigger asChild><Button variant="outline" size="icon" disabled={write.isPending} aria-label={game.status === "published" ? "Tạm ẩn màn chơi" : "Phát hành màn chơi"} onClick={()=>visibility(game)}>{game.status === "published" ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</Button></TooltipTrigger><TooltipContent>{game.status === "published" ? "Tạm ẩn màn chơi" : "Phát hành màn chơi"}</TooltipContent></Tooltip>}
                        {game.status !== "deleted" && !game.blueprintId.startsWith("nf_") && <Tooltip><TooltipTrigger asChild><Button variant="outline" size="icon" disabled={write.isPending} className="text-destructive hover:text-destructive" aria-label="Xóa màn chơi" onClick={()=>{setActionError("");setDeleteTarget(game);}}><Trash2 className="size-4" /></Button></TooltipTrigger><TooltipContent>Xóa màn chơi</TooltipContent></Tooltip>}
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
