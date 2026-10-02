"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Search,
  Users,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  Sparkles,
  Gamepad2,
  CheckSquare,
  Square,
  Code,
} from "lucide-react";
import { useAdminQuery } from "@/src/lib/admin-query";
import { Button } from "@/src/components/ui/button";

export interface ChildItem {
  childId: string;
  parentId: string;
  name: string;
  avatarId: string;
  acorns: number;
  stars: number;
  completedLevelsCount: number;
  totalAttempts: number;
  lastPlayedAt: string | null;
  updatedAt: string;
}

interface ChildrenApiResponse {
  children: ChildItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const AVATAR_MAP: Record<string, { name: string; image: string }> = {
  chibi_bo_superman: { name: "Bé Bo Siêu Nhân", image: "/assets/avatars/bo.png" },
  chibi_miu_cat: { name: "Bé Miu Tai Mèo", image: "/assets/avatars/miu.png" },
  chibi_dino: { name: "Bé Khủng Long Dino", image: "/assets/avatars/dino.png" },
  hero_boy_yellow: { name: "Bé Bo", image: "/assets/avatars/bo.png" },
  hero_girl_orange: { name: "Bé Miu", image: "/assets/avatars/miu.png" },
  hero_boy_green: { name: "Bé Dino", image: "/assets/avatars/dino.png" },
};

export function ChildSelector({
  selectedIds,
  onChange,
}: {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showManualInput, setShowManualInput] = useState(false);
  const [manualText, setManualText] = useState("");

  // Store metadata for selected children so we can render nice chips even across pages
  const [knownChildren, setKnownChildren] = useState<Record<string, ChildItem>>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const limit = 6;
  const query = useAdminQuery<ChildrenApiResponse>(
    `/api/admin/users/children?search=${encodeURIComponent(debouncedSearch)}&page=${page}&limit=${limit}`
  );

  const children = query.data?.children || [];
  const total = query.data?.total || 0;
  const totalPages = query.data?.totalPages || 1;
  const loading = query.isPending;

  // Cache known children
  useEffect(() => {
    if (children.length > 0) {
      setKnownChildren((prev) => {
        const next = { ...prev };
        for (const c of children) {
          next[c.childId] = c;
        }
        return next;
      });
    }
  }, [children]);

  const toggleChild = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((item) => item !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  const isAllCurrentPageSelected =
    children.length > 0 && children.every((c) => selectedIds.includes(c.childId));

  const toggleSelectAllCurrentPage = () => {
    if (isAllCurrentPageSelected) {
      const pageIds = new Set(children.map((c) => c.childId));
      onChange(selectedIds.filter((id) => !pageIds.has(id)));
    } else {
      const combined = new Set([...selectedIds, ...children.map((c) => c.childId)]);
      onChange(Array.from(combined));
    }
  };

  const handleApplyManual = () => {
    const parsed = manualText
      .split(/[\n,]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const combined = new Set([...selectedIds, ...parsed]);
    onChange(Array.from(combined));
    setManualText("");
  };

  return (
    <div className="space-y-3.5 bg-muted/30 p-3.5 rounded-xl border border-border">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Users size={16} className="text-primary" />
          <span className="font-bold text-xs text-foreground uppercase tracking-wider">
            Chọn học sinh nhận đề
          </span>
          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold">
            Đã chọn {selectedIds.length} bé
          </span>
        </div>

        <div className="flex items-center gap-2">
          {children.length > 0 && (
            <button
              type="button"
              onClick={toggleSelectAllCurrentPage}
              className="text-[11px] font-medium text-primary hover:underline flex items-center gap-1"
            >
              {isAllCurrentPageSelected ? (
                <>
                  <CheckSquare size={13} /> Bỏ chọn trang
                </>
              ) : (
                <>
                  <Square size={13} /> Chọn cả trang ({children.length})
                </>
              )}
            </button>
          )}

          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-[11px] font-medium text-destructive hover:underline ml-2"
            >
              Bỏ chọn tất cả
            </button>
          )}
        </div>
      </div>

      {/* Selected Chips */}
      {selectedIds.length > 0 && (
        <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1.5 bg-background/80 rounded-lg border border-border/60">
          {selectedIds.map((id) => {
            const info = knownChildren[id];
            const name = info?.name || id;
            const avatar = AVATAR_MAP[info?.avatarId || ""]?.image || "/assets/avatars/bo.png";
            return (
              <span
                key={id}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] bg-primary/10 text-primary border border-primary/20 animate-in fade-in"
              >
                <img
                  src={avatar}
                  alt=""
                  className="w-3.5 h-3.5 rounded-full object-cover"
                />
                <span className="font-semibold max-w-[120px] truncate">{name}</span>
                <button
                  type="button"
                  onClick={() => toggleChild(id)}
                  className="hover:bg-primary/20 rounded-full p-0.5"
                  title="Gỡ chọn"
                >
                  <X size={11} />
                </button>
              </span>
            );
          })}
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="text"
          placeholder="Tìm theo tên bé, tài khoản phụ huynh hoặc mã ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-8 pr-8 py-2 rounded-lg border border-border bg-background text-xs focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Children List */}
      <div className="space-y-1.5 min-h-[160px]">
        {loading ? (
          <div className="py-8 text-center text-muted-foreground flex flex-col items-center justify-center gap-2">
            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[11px]">Đang tải danh sách học sinh...</p>
          </div>
        ) : children.length === 0 ? (
          <div className="py-8 text-center bg-background/50 rounded-lg border border-dashed border-border text-muted-foreground space-y-1">
            <p className="text-xs font-medium">Không tìm thấy hồ sơ bé nào phù hợp</p>
            <p className="text-[10px]">Thử tìm với từ khóa hoặc tên khác</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {children.map((child) => {
              const isSelected = selectedIds.includes(child.childId);
              const avatar =
                AVATAR_MAP[child.avatarId]?.image || "/assets/avatars/bo.png";

              return (
                <div
                  key={child.childId}
                  onClick={() => toggleChild(child.childId)}
                  className={`p-2.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all select-none ${
                    isSelected
                      ? "border-primary bg-primary/5 ring-1 ring-primary shadow-xs"
                      : "border-border bg-background hover:border-primary/50 hover:bg-muted/40"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center border transition ${
                      isSelected
                        ? "bg-primary border-primary text-primary-foreground"
                        : "border-muted-foreground/40 bg-background"
                    }`}
                  >
                    {isSelected && <Check size={11} strokeWidth={3} />}
                  </div>

                  <img
                    src={avatar}
                    alt=""
                    className="w-9 h-9 rounded-full object-cover border border-border shadow-xs bg-muted"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs text-foreground truncate">
                        {child.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-0.5">
                      <span className="flex items-center gap-0.5 text-amber-500 font-semibold">
                        <Star size={10} className="fill-amber-400 text-amber-500" />
                        {child.stars}
                      </span>
                      <span>🌰 {child.acorns}</span>
                      <span className="truncate max-w-[80px]" title={child.parentId}>
                        acc: {child.parentId.slice(0, 8)}...
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between pt-2 border-t border-border/60 text-[11px] text-muted-foreground">
        <div>
          Tổng số <span className="font-semibold text-foreground">{total}</span> bé{" "}
          {totalPages > 1 && `(Trang ${page}/${totalPages})`}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="h-7 px-2 text-[11px] gap-1"
            >
              <ChevronLeft size={13} /> Trước
            </Button>
            <span className="px-2 font-mono text-xs font-semibold text-foreground">
              {page}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="h-7 px-2 text-[11px] gap-1"
            >
              Sau <ChevronRight size={13} />
            </Button>
          </div>
        )}
      </div>

      {/* Manual Input Toggle */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setShowManualInput(!showManualInput)}
          className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1 underline underline-offset-2"
        >
          <Code size={11} />
          {showManualInput ? "Ẩn khung nhập ID thủ công" : "Nhập thêm danh sách ID thủ công"}
        </button>

        {showManualInput && (
          <div className="mt-2 space-y-2 p-2.5 rounded-lg border border-border bg-background text-xs animate-in fade-in">
            <p className="text-[11px] text-muted-foreground">
              Dán các mã ID (phân cách bằng dấu phẩy hoặc dòng mới) để thêm nhanh:
            </p>
            <textarea
              rows={2}
              placeholder="child_xxx, child_yyy"
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              className="w-full p-2 rounded border border-border text-xs font-mono"
            />
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={handleApplyManual}
              disabled={!manualText.trim()}
              className="text-xs h-7"
            >
              Thêm vào danh sách đã chọn
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
