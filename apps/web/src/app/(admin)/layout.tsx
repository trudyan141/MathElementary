"use client";

import {ADMIN_MAP_NAVIGATION} from '@/src/lib/admin-map-navigation';
import {GalleryBatchNotification} from '@/src/components/admin/gallery-batch-notification';
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Gamepad2,
  Network,
  Map,
  Files,
  Mail,
  Users,
  SlidersHorizontal,
  TreePine,
  Menu,
  LogOut,
  ArrowUpRight,
  ChevronRight,
  Loader2,
  Search,
  Sparkles,
  Command,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  AdminQueryProvider,
  useAdminIdentity,
  adminKeys,
} from "@/src/lib/admin-query";
import { useAdminHealth } from "@/src/components/admin/health";
import { TooltipProvider } from "@/src/components/ui/tooltip";
import { ThemeToggle } from "@/src/components/admin/theme-toggle";
import { Modal, Notice } from "@/src/components/admin/ui";

const items = [
  {
    href: "/dashboard",
    label: "Tổng quan",
    icon: LayoutDashboard,
    group: "Không gian làm việc",
  },
  {...ADMIN_MAP_NAVIGATION,icon:Map,group:"Nội dung game"},
  {
    href: "/games",
    label: "Kho game",
    icon: Gamepad2,
    group: "Nội dung sư phạm",
  },
  {
    href: "/curriculum",
    label: "Chương trình SGK",
    icon: Network,
    group: "Nội dung sư phạm",
  },
  {
    href: "/documents",
    label: "Pipeline nạp đề & OCR",
    icon: Files,
    group: "Nội dung sư phạm",
  },
  { href: "/exams", label: "Đề thi & hòm thư", icon: Mail, group: "Khảo thí" },
  { href: "/users", label: "Học viên & tiến độ", icon: Users, group: "Khảo thí" },
  {
    href: "/settings/voice",
    label: "Cấu hình giọng đọc",
    icon: SlidersHorizontal,
    group: "Cấu hình hệ thống",
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-root min-h-screen">
      <TooltipProvider delayDuration={200}>
        <AdminQueryProvider>
          <AdminShell>{children}</AdminShell>
        </AdminQueryProvider>
      </TooltipProvider>
    </div>
  );
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const identity = useAdminIdentity();
  const client = useQueryClient();
  const health = useAdminHealth();

  const [drawer, setDrawer] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setDrawer(false);
  }, [pathname]);

  const current = items.find(
    (item) => pathname === item.href || pathname.startsWith(item.href + "/"),
  );

  const childLabel = pathname.endsWith("/preview")
    ? "Chơi thử"
    : pathname.endsWith("/new")
      ? "Tạo mới"
      : pathname.endsWith("/upload")
        ? "Nạp tài liệu"
        : pathname.endsWith("/review")
          ? "Rà soát"
          : null;

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    setError("");
    try {
      const response = await fetch("/api/auth/sign-out", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      if (!response.ok)
        throw new Error("Chưa đăng xuất được. Vui lòng thử lại.");
      await client.cancelQueries();
      client.clear();
      client.setQueryData(adminKeys.session, {
        authenticated: false,
        admin: null,
      });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSigningOut(false);
    }
  }

  const groups = Array.from(new Set(items.map((i) => i.group)));

  const navigation = (
    <nav aria-label="Điều hướng quản trị" className="space-y-6">
      {groups.map((group) => (
        <div key={group} className="space-y-1.5">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
            {group}
          </p>
          <div className="space-y-1">
            {items
              .filter((i) => i.group === group)
              .map(({ href, label, icon: Icon }) => {
                const active =
                  pathname === href || pathname.startsWith(href + "/");
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                      active
                        ? "bg-primary/10 text-primary font-semibold shadow-sm shadow-primary/5"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={active ? "text-primary" : "text-muted-foreground"}
                      aria-hidden
                    />
                    <span>{label}</span>
                  </Link>
                );
              })}
          </div>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen">
      {/* 2026 Modern Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-border/70 bg-card/85 backdrop-blur-xl sticky top-0 h-screen z-30">
        {/* Brand Header */}
        <div className="p-5 border-b border-border/60">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-indigo-400 text-primary-foreground shadow-md shadow-primary/25 transition-transform duration-200 group-hover:scale-105">
              <TreePine size={22} />
            </div>
            <div>
              <div className="font-bold tracking-tight text-foreground text-sm flex items-center gap-1.5">
                Math for Kids
                <span className="px-1.5 py-0.2 rounded-md bg-primary/10 text-[10px] font-semibold text-primary">2026</span>
              </div>
              <div className="text-xs text-muted-foreground">Quản Trị Sư Phạm</div>
            </div>
          </Link>
        </div>

        {/* Navigation Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {navigation}
        </div>

        {/* User Profile Card at Bottom */}
        <div className="p-4 border-t border-border/60 bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 text-primary font-bold text-sm border border-primary/20 shadow-sm">
              {identity?.name?.charAt(0) || "A"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-foreground">
                {identity?.name || "Quản trị viên"}
              </div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
                {identity?.role === "admin" ? "Toàn quyền" : "Biên tập viên"}
              </div>
            </div>
            <button
              onClick={signOut}
              disabled={signingOut}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors disabled:opacity-50"
              title="Đăng xuất"
              aria-label="Đăng xuất"
            >
              {signingOut ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <LogOut size={16} />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="min-w-0 flex-1 flex flex-col">
        {/* Modern Sticky Topbar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 h-16 border-b border-border/60 bg-card/80 backdrop-blur-xl px-4 sm:px-8">
          {/* Left: Mobile trigger & Breadcrumbs */}
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-border/80 bg-muted/40 text-foreground hover:bg-muted transition-colors"
              aria-label="Mở điều hướng"
              onClick={() => setDrawer(true)}
            >
              <Menu size={20} />
            </button>
            <nav
              aria-label="Đường dẫn"
              className="flex items-center gap-2 text-xs sm:text-sm"
            >
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                Quản trị
              </Link>
              <ChevronRight size={14} className="text-muted-foreground/60" />
              <Link
                href={current?.href || "/dashboard"}
                className="font-semibold text-foreground"
              >
                {current?.label || "Tổng quan"}
              </Link>
              {childLabel && (
                <>
                  <ChevronRight size={14} className="text-muted-foreground/60" />
                  <span className="text-muted-foreground font-medium">{childLabel}</span>
                </>
              )}
            </nav>
          </div>

          {/* Right: Quick actions & System indicators */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Database Connection Pill */}
            <div
              className={`hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                health.isPending
                  ? "bg-muted text-muted-foreground border-border"
                  : !health.isError && health.data?.backend?.database?.connected
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25"
                    : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25"
              }`}
            >
              {health.isPending ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <span className="relative flex h-2 w-2">
                  {!health.isError && health.data?.backend?.database?.connected && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-2 w-2 ${
                      !health.isError && health.data?.backend?.database?.connected
                        ? "bg-emerald-500"
                        : "bg-amber-500"
                    }`}
                  />
                </span>
              )}
              <span>
                {health.isPending
                  ? "Kiểm tra CSDL…"
                  : health.isError
                    ? "Lỗi CSDL"
                    : health.data?.backend?.database?.connected
                      ? "Neon Postgres Sẵn Sàng"
                      : "CSDL Chưa Sẵn Sàng"}
              </span>
            </div>

            <ThemeToggle />

            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/80 bg-muted/30 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              title="Về Cổng Game / API"
              aria-label="Về Cổng Game"
            >
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {error && <Notice tone="error">{error}</Notice>}
          <GalleryBatchNotification />
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {drawer && (
        <Modal title="Điều hướng quản trị" onClose={() => setDrawer(false)}>
          <div className="py-2">{navigation}</div>
        </Modal>
      )}
    </div>
  );
}
