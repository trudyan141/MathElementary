"use client";
import { cn } from "@/src/lib/utils";

import { Alert, AlertDescription } from "@/src/components/ui/alert";
import { Badge } from "@/src/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/src/components/ui/card";
import { Skeleton } from "@/src/components/ui/skeleton";
import { useEffect, useId, useRef, type ReactNode } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  FileQuestion,
  Loader2,
  X,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export function PageHeader({
  title,
  description,
  icon: Icon,
  actions,
}: {
  title: string;
  description?: string;
  icon?: LucideIcon;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-border/60">
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-sm">
              <Icon size={20} aria-hidden />
            </div>
          )}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
              {title}
            </h1>
          </div>
        </div>
        {description && (
          <p className="text-sm text-muted-foreground ml-0 sm:ml-13">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2.5">{actions}</div>
      )}
    </header>
  );
}

export function Notice({
  children,
  tone = "warning",
}: {
  children: ReactNode;
  tone?: "warning" | "error" | "success" | "neutral";
}) {
  const Icon =
    tone === "success" ? CheckCircle2 : tone === "neutral" ? Info : AlertCircle;
  return (
    <Alert variant={tone} role={tone === "error" ? "alert" : "status"} className="rounded-xl border shadow-sm">
      <Icon size={18} aria-hidden className="shrink-0" />
      <AlertDescription className="text-sm leading-relaxed">{children}</AlertDescription>
    </Alert>
  );
}

export function LoadingSkeleton({
  label = "Đang tải dữ liệu…",
}: {
  label?: string;
}) {
  return (
    <div role="status" aria-label={label} className="space-y-4 py-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground animate-pulse">
        <Loader2 size={16} className="animate-spin text-primary" aria-hidden />
        <span>{label}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-2xl w-full" />
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border/80 bg-card/40 my-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-4 shadow-inner">
        <FileQuestion size={28} aria-hidden />
      </div>
      <h3 className="text-base font-semibold text-foreground mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-sm mb-5">
          {description}
        </p>
      )}
      {action}
    </div>
  );
}

const statuses: Record<string, { label: string; tone: "success" | "warning" | "error" | "neutral" }> = {
  uploading: { label: "Đang nạp nguồn", tone: "neutral" },
  started: { label: "Đang làm", tone: "warning" },
  completed: { label: "Đã hoàn thành", tone: "success" },
  published: { label: "Đã xuất bản", tone: "success" },
  hidden: { label: "Tạm ẩn", tone: "warning" },
  draft: { label: "Bản nháp", tone: "neutral" },
  deleted: { label: "Đã xóa mềm", tone: "neutral" },
  pending: { label: "Chờ duyệt", tone: "warning" },
  approved: { label: "Đã duyệt", tone: "success" },
  approved_hidden: { label: "Duyệt tạm ẩn", tone: "warning" },
  discarded: { label: "Đã loại", tone: "neutral" },
  ready_for_review: { label: "Chờ rà soát", tone: "warning" },
  queued: { label: "Đang chờ", tone: "neutral" },
  processing: { label: "Đang xử lý", tone: "warning" },
  failed: { label: "Lỗi", tone: "error" },
  cancelled: { label: "Đã hủy", tone: "neutral" },
  finalized: { label: "Đã chốt", tone: "success" },
};

export function StatusBadge({ status }: { status: string }) {
  const data = statuses[status] || { label: status || "Chưa xác định", tone: "neutral" };
  
  const toneClasses = {
    success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    error: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    neutral: "bg-muted text-muted-foreground border-border/80",
  };

  const dotClasses = {
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    error: "bg-rose-500",
    neutral: "bg-muted-foreground",
  };

  return (
    <Badge
      variant="outline"
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${toneClasses[data.tone]}`}
      title={status}
    >
      <span className="relative flex h-2 w-2">
        {data.tone === "success" && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${dotClasses[data.tone]}`} />
      </span>
      <span>{data.label}</span>
    </Badge>
  );
}

const toneStyles = {
  amber: {
    bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    border: "hover:border-amber-500/40",
    badge: "text-amber-600 dark:text-amber-400",
  },
  blue: {
    bg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    border: "hover:border-blue-500/40",
    badge: "text-blue-600 dark:text-blue-400",
  },
  violet: {
    bg: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    border: "hover:border-indigo-500/40",
    badge: "text-indigo-600 dark:text-indigo-400",
  },
  green: {
    bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    border: "hover:border-emerald-500/40",
    badge: "text-emerald-600 dark:text-emerald-400",
  },
};

export function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "amber",
}: {
  label: string;
  value: number | string;
  detail?: string;
  icon: LucideIcon;
  tone?: keyof typeof toneStyles;
}) {
  const currentTone = toneStyles[tone] || toneStyles.amber;

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-md ${currentTone.border} group`}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${currentTone.bg} shadow-sm transition-transform duration-300 group-hover:scale-105`}>
          <Icon size={18} aria-hidden />
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground tabular-nums">
          {value}
        </p>
        {detail && (
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/60" />
            {detail}
          </p>
        )}
      </div>
    </div>
  );
}

export function BentoCard({
  title,
  description,
  badge,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md ${className}`}>
      {(title || badge) && (
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-border/50 mb-5">
          <div>
            {title && <h2 className="text-base font-semibold text-foreground">{title}</h2>}
            {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
          </div>
          {badge}
        </div>
      )}
      {children}
    </div>
  );
}

export function Modal({
  title,
  children,
  onClose,
  busy = false,
  className = "max-w-lg",
  contentClassName,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  busy?: boolean;
  className?: string;
  contentClassName?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const id = useId();

  useEffect(() => {
    const node = ref.current;
    const trigger = document.activeElement as HTMLElement | null;
    node?.showModal();
    return () => {
      node?.close();
      trigger?.focus();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      className={`m-auto rounded-2xl border border-border/80 bg-card p-6 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm ${className} w-[calc(100%-2rem)] text-foreground focus:outline-none`}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) closeRef.current();
      }}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border/60 pb-4">
        <h2 id={id} className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
          {title}
        </h2>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors disabled:opacity-50"
          aria-label="Đóng hộp thoại"
          disabled={busy}
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>
      <div className={cn("flex flex-col gap-4 pt-4",contentClassName)}>{children}</div>
    </dialog>
  );
}

export function FixtureNotice() {
  return (
    <Notice>
      Đây là tác vụ fixture để thử luồng rà soát; không phải kết quả OCR tệp
      thật và không có source R2 để xóa.
    </Notice>
  );
}
