"use client";

import Link from "next/link";
import {
  Gamepad2,
  Files,
  Mail,
  Users,
  Plus,
  ArrowRight,
  LayoutDashboard,
  Sparkles,
  UploadCloud,
  CheckCircle2,
  Clock,
  BookOpen,
  Layers,
} from "lucide-react";
import { AdminQueryError, useAdminQuery } from "@/src/lib/admin-query";
import { useAdminHealth } from "@/src/components/admin/health";
import {
  PageHeader,
  MetricCard,
  BentoCard,
  LoadingSkeleton,
  EmptyState,
  Notice,
} from "@/src/components/admin/ui";

type Stats = {
  kpis: {
    totalGames: number;
    publishedGames: number;
    totalJobs: number;
    totalExams: number;
    totalChildren: number;
    totalDispatches: number;
  };
  recentLogs: {
    log_id: string;
    action: string;
    target_type: string;
    target_id: string;
    created_at: string;
  }[];
};

export default function Dashboard() {
  const query = useAdminQuery<Stats>("/api/admin/dashboard");
  const health = useAdminHealth();

  const connected =
    !health.isError && health.data?.backend?.database?.connected;
  const kpis = query.data?.kpis;

  return (
    <div className="space-y-8">
      {/* 2026 Page Header with Action Buttons */}
      <PageHeader
        title="Tổng Quan Quản Trị"
        description="Bảng điều khiển trung tâm quản lý kho game, pipeline đề thi trường học và theo dõi học viên Lớp 1."
        icon={LayoutDashboard}
        actions={
          <div className="flex items-center gap-2.5">
            <Link
              href="/documents/upload"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border border-border/80 bg-card hover:bg-muted text-foreground transition-all shadow-sm active:scale-[0.98]"
            >
              <UploadCloud size={16} className="text-muted-foreground" />
              Nạp đề thi
            </Link>
            <Link
              href="/games/new"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-primary text-primary-foreground hover:brightness-110 shadow-sm shadow-primary/25 transition-all active:scale-[0.98]"
            >
              <Plus size={16} />
              Tạo game mới
            </Link>
          </div>
        }
      />

      <AdminQueryError query={query} />

      {health.isPending || query.isPending ? (
        <LoadingSkeleton label="Đang đồng bộ dữ liệu tổng quan…" />
      ) : !connected ? (
        <Notice tone="warning">
          Chưa xác minh được kết nối CSDL Neon Postgres. Các chỉ số và nhật ký được tạm ẩn để tránh hiển thị dữ liệu mẫu như dữ liệu thật.
        </Notice>
      ) : (
        kpis && (
          <>
            {/* Bento Hero Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-background p-6 sm:p-8 shadow-sm">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold tracking-wide border border-primary/25">
                    <Sparkles size={13} />
                    <span>CHUẨN SGK KẾT NỐI TRI THỨC — 2026</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    Cổng Quản Trị Sư Phạm & Biên Tập Nội Dung
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Hệ thống đã sẵn sàng với <strong>{kpis.publishedGames} màn chơi hoạt động</strong>, quản lý ngân hàng câu hỏi thích ứng theo 3 Mức độ nhận thức của Bộ Giáo dục & Đào tạo.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="px-4 py-3 rounded-2xl bg-card/80 border border-border/80 text-center shadow-sm">
                    <div className="text-xs text-muted-foreground font-medium">Tỷ lệ xuất bản</div>
                    <div className="text-xl font-bold text-primary tabular-nums">
                      {kpis.totalGames > 0 ? Math.round((kpis.publishedGames / kpis.totalGames) * 100) : 0}%
                    </div>
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-card/80 border border-border/80 text-center shadow-sm">
                    <div className="text-xs text-muted-foreground font-medium">Lớp học tiếp nhận</div>
                    <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {kpis.totalDispatches}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Ambient Glow Metric Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                tone="amber"
                icon={Gamepad2}
                label="Kho game Lớp 1"
                value={kpis.totalGames}
                detail={`${kpis.publishedGames} game đã kích hoạt xuất bản`}
              />
              <MetricCard
                tone="blue"
                icon={Files}
                label="Tài liệu & Đề thi"
                value={kpis.totalJobs}
                detail="Tác vụ OCR & đề thi đã xử lý"
              />
              <MetricCard
                tone="violet"
                icon={Mail}
                label="Gói đề khảo thí"
                value={kpis.totalExams}
                detail={`${kpis.totalDispatches} lượt phân bổ tới học viên`}
              />
              <MetricCard
                tone="green"
                icon={Users}
                label="Học viên đồng bộ"
                value={kpis.totalChildren}
                detail="Hồ sơ đám mây của các bé"
              />
            </div>

            {/* Bento Grid: Recent Logs & Quick Operations */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Activity Log (2 cols on desktop) */}
              <div className="lg:col-span-2">
                <BentoCard
                  title="Nhật Ký Hoạt Động Hệ Thống"
                  description="Ghi nhận các thao tác biên tập, xuất bản và cập nhật gần nhất."
                  badge={
                    <span className="text-xs text-muted-foreground font-medium px-2.5 py-1 rounded-full bg-muted border border-border/80">
                      Thời gian thực
                    </span>
                  }
                >
                  {(query.data?.recentLogs?.length ?? 0) > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-border/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            <th className="pb-3 pr-4">Thao tác</th>
                            <th className="pb-3 px-4">Đối tượng</th>
                            <th className="pb-3 pl-4 text-right">Thời gian</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/40">
                          {query.data?.recentLogs?.map((log) => (
                            <tr
                              key={log.log_id}
                              className="group hover:bg-muted/40 transition-colors"
                            >
                              <td className="py-3.5 pr-4 font-medium text-foreground flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                {log.action}
                              </td>
                              <td className="py-3.5 px-4 text-xs">
                                <span className="inline-block px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-medium mr-2">
                                  {log.target_type}
                                </span>
                                <span className="font-mono text-muted-foreground">
                                  {log.target_id.slice(0, 16)}…
                                </span>
                              </td>
                              <td className="py-3.5 pl-4 text-right text-xs text-muted-foreground whitespace-nowrap tabular-nums">
                                {new Date(log.created_at).toLocaleString("vi-VN", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  day: "2-digit",
                                  month: "2-digit",
                                })}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <EmptyState
                      title="Chưa có hoạt động nào"
                      description="Nhật ký kiểm toán sẽ tự động hiển thị khi có thao tác xuất bản hoặc nạp đề thi."
                    />
                  )}
                </BentoCard>
              </div>

              {/* Quick Operation Cards (1 col on desktop) */}
              <div className="space-y-4">
                <BentoCard
                  title="Truy Cập Nhanh Phân Hệ"
                  description="Chuyển hướng tức thì đến các module tác vụ."
                >
                  <div className="space-y-2.5">
                    {[
                      {
                        href: "/games",
                        title: "Kho game & Màn chơi",
                        detail: "Quản lý 10 màn Rừng Số Học & mini-games",
                        icon: Gamepad2,
                        color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
                      },
                      {
                        href: "/curriculum",
                        title: "Cây Kỹ Năng SGK",
                        detail: "Chủ đề Toán 1 Kết Nối Tri Thức",
                        icon: BookOpen,
                        color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
                      },
                      {
                        href: "/documents/upload",
                        title: "Pipeline Nạp Đề Thi",
                        detail: "Tải đề PDF/DOCX và rà soát câu hỏi OCR",
                        icon: Files,
                        color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
                      },
                      {
                        href: "/exams/new",
                        title: "Soạn Đề & Giao Bài",
                        detail: "Đóng gói đề thi gửi vào Hòm thư của bé",
                        icon: Mail,
                        color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
                      },
                    ].map(({ href, title, detail, icon: Icon, color }) => (
                      <Link
                        key={href}
                        href={href}
                        className="flex items-center justify-between p-3.5 rounded-2xl border border-border/70 bg-card hover:bg-muted/50 hover:border-primary/30 transition-all duration-200 group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${color}`}>
                            <Icon size={18} />
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                              {title}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              {detail}
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          size={15}
                          className="text-muted-foreground/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                        />
                      </Link>
                    ))}
                  </div>
                </BentoCard>
              </div>
            </div>
          </>
        )
      )}
    </div>
  );
}
