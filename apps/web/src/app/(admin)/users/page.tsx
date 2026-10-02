"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Mail,
  Home,
  Star,
  Sparkles,
  Trophy,
  Calendar,
  Gamepad2,
} from "lucide-react";
import {
  AdminQueryError,
  useAdminMutation,
  useAdminPaged,
  AdminPagination,
} from "@/src/lib/admin-query";
import {
  PageHeader,
  MetricCard,
  EmptyState,
  LoadingSkeleton,
  Notice,
} from "@/src/components/admin/ui";

interface ChildProfileData {
  childId: string;
  name: string;
  avatarId: string;
  acorns: number;
  stars: number;
  completedLevelsCount: number;
  totalAttempts: number;
  lastPlayedAt: string | null;
  updatedAt: string;
}

interface FamilyAccount {
  parentId: string;
  profiles: ChildProfileData[];
}

const AVATAR_MAP: Record<string, { name: string; image: string }> = {
  chibi_bo_superman: { name: "Bé Bo Siêu Nhân", image: "/assets/avatars/bo.png" },
  chibi_miu_cat: { name: "Bé Miu Tai Mèo", image: "/assets/avatars/miu.png" },
  chibi_dino: { name: "Bé Khủng Long Dino", image: "/assets/avatars/dino.png" },
  hero_boy_yellow: { name: "Bé Bo", image: "/assets/avatars/bo.png" },
  hero_girl_orange: { name: "Bé Miu", image: "/assets/avatars/miu.png" },
  hero_boy_green: { name: "Bé Dino", image: "/assets/avatars/dino.png" },
};

export default function LearnersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchTerm), 250);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const query = useAdminPaged<{
    families: FamilyAccount[];
    totalChildren: number;
    totalFamilies: number;
  }>(`/api/admin/users?search=${encodeURIComponent(search)}`);

  const families = query.data?.families || [];
  const loading = query.isPending;
  const error = query.isError ? "Không thể nạp danh sách học viên." : null;

  const totalChildren =
    query.data?.totalChildren ??
    families.reduce((acc, f) => acc + f.profiles.length, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản Lý Học Viên & Hồ Sơ Gia Đình"
        description="Tra cứu an toàn (Read-only) các tài khoản gia đình, tiến độ học tập và nhân vật Chibi của bé."
        icon={Users}
        actions={
          <Link
            href="/exams"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-primary text-primary-foreground hover:brightness-110 shadow-sm shadow-primary/20 transition-all active:scale-[0.98]"
          >
            <Mail size={16} />
            Phát Đề Thi Vào Hòm Thư
          </Link>
        }
      />

      <AdminQueryError query={query} />

      {/* Overview Metric Stats 2026 */}
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          tone="blue"
          icon={Home}
          label="Tài Khoản Gia Đình"
          value={query.data ? query.data.totalFamilies : "—"}
          detail="Tài khoản Google cha mẹ đã đăng nhập"
        />
        <MetricCard
          tone="green"
          icon={Users}
          label="Tổng Số Nhân Vật Bé"
          value={query.data ? totalChildren : "—"}
          detail="Nhân vật Chibi độc lập được tạo"
        />
        <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-center">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
            Tìm kiếm học viên
          </label>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
            <input
              type="text"
              aria-label="Tìm học viên theo ID hoặc tên"
              placeholder="Tìm theo ID phụ huynh hoặc tên bé…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-border/80 bg-background rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSkeleton label="Đang tải danh sách tài khoản gia đình…" />
      ) : error ? (
        <Notice tone="error">{error}</Notice>
      ) : families.length === 0 ? (
        <EmptyState
          title="Chưa có dữ liệu học viên"
          description="Dữ liệu sẽ tự động hiển thị khi phụ huynh đăng nhập và tạo nhân vật bé trong game."
        />
      ) : (
        <div className="space-y-4">
          {families.map((fam) => (
            <div
              key={fam.parentId}
              className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                    <Home size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Tài khoản Phụ huynh
                    </span>
                    <div className="text-sm font-bold text-foreground font-mono">
                      {fam.parentId}
                    </div>
                  </div>
                </div>
                <div className="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                  {fam.profiles.length} nhân vật bé (tối đa 3)
                </div>
              </div>

              {/* Danh sách các nhân vật Chibi của bé */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {fam.profiles.map((child) => {
                  const avatarInfo = AVATAR_MAP[child.avatarId] || {
                    name: "Chưa xác định nhân vật",
                    image: "",
                  };
                  return (
                    <div
                      key={child.childId}
                      className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3 hover:border-primary/40 hover:bg-muted/30 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-card border border-primary/20 flex items-center justify-center text-xl shadow-sm shrink-0 overflow-hidden">
                          {avatarInfo.image ? (
                            <img
                              src={avatarInfo.image}
                              alt={avatarInfo.name}
                              className="h-10 w-9 object-contain"
                            />
                          ) : (
                            <span className="text-muted-foreground font-bold">?</span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-foreground text-sm truncate">
                            {child.name}
                          </div>
                          <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 font-mono truncate">
                            <span>ID: {child.childId.slice(0, 8)}…</span>
                            <span>•</span>
                            <span className="text-primary font-sans font-medium">
                              {avatarInfo.name}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center bg-card rounded-xl p-2.5 border border-border/60 text-xs">
                        <div>
                          <div className="text-[10px] text-muted-foreground">
                            🌰 Hạt Sồi
                          </div>
                          <div className="font-bold text-foreground mt-0.5 tabular-nums">
                            {child.acorns}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-muted-foreground">
                            ⭐ Ngôi Sao
                          </div>
                          <div className="font-bold text-amber-500 mt-0.5 tabular-nums">
                            {child.stars}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-muted-foreground">
                            🏆 Đã Vượt
                          </div>
                          <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 tabular-nums">
                            {child.completedLevelsCount}
                          </div>
                        </div>
                      </div>

                      <div className="text-[11px] text-muted-foreground flex items-center justify-between pt-1 border-t border-border/40">
                        <span className="flex items-center gap-1">
                          <Gamepad2 size={12} />
                          Lượt chơi: <b className="text-foreground">{child.totalAttempts}</b>
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {child.lastPlayedAt
                            ? new Date(child.lastPlayedAt).toLocaleDateString("vi-VN")
                            : "Chưa chơi"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminPagination query={query} />
    </div>
  );
}
