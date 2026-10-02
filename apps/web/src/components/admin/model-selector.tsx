"use client";

import { useState, useEffect } from "react";
import { Sparkles, Key, Eye, EyeOff, Check, X, Shield, ExternalLink, Database, FileText } from "lucide-react";
import {
  GEMINI_OCR_MODELS,
  DEFAULT_GEMINI_OCR_MODEL,
  getGeminiModel,
} from "@/src/lib/gemini-models";
import { Button } from "@/src/components/ui/button";
import { Modal, Notice } from "@/src/components/admin/ui";
import { useAdminQuery, useAdminMutation } from "@/src/lib/admin-query";

interface AiSettingsResponse {
  configured: boolean;
  source: "database" | "env" | "none";
  maskedKey: string;
  model: string;
  hasDbKey: boolean;
  updatedAt: string | null;
}

export function ModelSelector({
  value,
  onChange,
  className = "",
}: {
  value?: string;
  onChange?: (modelId: string) => void;
  className?: string;
}) {
  const [selectedModel, setSelectedModel] = useState<string>(
    value || DEFAULT_GEMINI_OCR_MODEL
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [inputKey, setInputKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const query = useAdminQuery<AiSettingsResponse>("/api/admin/settings/ai");
  const write = useAdminMutation();

  const settings = query.data;

  useEffect(() => {
    if (typeof window !== "undefined" && !value) {
      const saved = localStorage.getItem("admin_selected_ocr_model");
      if (saved && GEMINI_OCR_MODELS.some((m) => m.id === saved)) {
        setSelectedModel(saved);
        onChange?.(saved);
      }
    }
  }, []);

  useEffect(() => {
    if (value && value !== selectedModel) {
      setSelectedModel(value);
    }
  }, [value]);

  const handleChange = (newModel: string) => {
    setSelectedModel(newModel);
    if (typeof window !== "undefined") {
      localStorage.setItem("admin_selected_ocr_model", newModel);
    }
    onChange?.(newModel);
  };

  const handleSaveKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaveSuccess(null);

    if (!inputKey.trim()) {
      setSaveError("Vui lòng nhập API Key.");
      return;
    }

    try {
      const res = await write.mutateAsync({
        url: "/api/admin/settings/ai",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ apiKey: inputKey.trim() }),
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Không thể lưu API Key");
      }

      setSaveSuccess("Đã lưu API Key vào cơ sở dữ liệu (Neon Postgres) thành công!");
      setInputKey("");
      query.refetch();
    } catch (err: unknown) {
      setSaveError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleClearDbKey = async () => {
    if (!confirm("Bạn có chắc chắn muốn xóa API Key khỏi Database? Hệ thống sẽ quay về dùng key trong file .env (nếu có).")) {
      return;
    }
    setSaveError(null);
    setSaveSuccess(null);
    try {
      const res = await write.mutateAsync({
        url: "/api/admin/settings/ai",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "clear_key" }),
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Không thể xóa API Key");
      }

      setSaveSuccess("Đã xóa key khỏi Database. Hệ thống sẽ dùng cấu hình file ENV.");
      query.refetch();
    } catch (err: unknown) {
      setSaveError(err instanceof Error ? err.message : String(err));
    }
  };

  const currentInfo = getGeminiModel(selectedModel);

  return (
    <>
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-3 p-3 rounded-xl border border-border bg-card shadow-xs ${className}`}>
        {/* Model Selection Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1">
          <div className="flex items-center gap-2 text-xs font-bold text-foreground shrink-0">
            <div className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Sparkles size={14} />
            </div>
            <span>AI Model:</span>
          </div>

          <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="relative min-w-[240px] flex-1">
              <select
                value={selectedModel}
                onChange={(e) => handleChange(e.target.value)}
                className="w-full text-xs font-semibold rounded-lg border border-border bg-background py-1.5 pl-2.5 pr-8 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer appearance-none"
              >
                {GEMINI_OCR_MODELS.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name} — {model.badge}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-[10px]">
                ▼
              </div>
            </div>

            <span className="text-[11px] text-muted-foreground italic truncate max-w-xs" title={currentInfo.description}>
              {currentInfo.description}
            </span>
          </div>
        </div>

        {/* API Key Status & Config Button */}
        <div className="flex items-center gap-2 shrink-0 border-t md:border-t-0 md:border-l border-border/60 pt-2 md:pt-0 md:pl-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSaveError(null);
              setSaveSuccess(null);
              setModalOpen(true);
            }}
            className="h-8 text-xs gap-1.5 font-medium"
          >
            <Key size={13} className={settings?.configured ? "text-emerald-500" : "text-amber-500"} />
            {settings?.configured ? (
              <span className="flex items-center gap-1.5">
                <span>Key: <code className="font-mono text-[11px] font-bold">{settings.maskedKey}</code></span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${settings.source === 'database' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  {settings.source === 'database' ? 'DB' : 'ENV'}
                </span>
              </span>
            ) : (
              <span className="text-amber-600 dark:text-amber-400 font-semibold">Cài đặt API Key</span>
            )}
          </Button>
        </div>
      </div>

      {/* Modal Cài Đặt API Key */}
      {modalOpen && (
        <Modal
          title="Cài Đặt Gemini API Key (Lưu Database)"
          onClose={() => setModalOpen(false)}
          className="max-w-lg"
        >
          <div className="space-y-4 text-xs">
            <p className="text-muted-foreground text-xs leading-relaxed">
              Bạn có thể nhập trực tiếp <strong>Gemini API Key</strong> để lưu vào Database. Khi lưu vào DB, hệ thống sẽ ưu tiên sử dụng key này mà <strong>không cần phải sửa file .env hay khởi động lại server</strong>!
            </p>

            {/* Current Status Badge */}
            <div className="p-3 rounded-xl border border-border bg-muted/40 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-muted-foreground">Trạng thái hiện tại:</span>
                {settings?.configured ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    <Check size={13} /> Đã cấu hình ({settings.maskedKey})
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-rose-500">Chưa có API Key</span>
                )}
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">Nguồn cấp key:</span>
                <span className="font-medium flex items-center gap-1">
                  {settings?.source === "database" ? (
                    <>
                      <Database size={12} className="text-primary" />
                      <span className="font-bold text-primary">Cơ sở dữ liệu (Database)</span>
                    </>
                  ) : settings?.source === "env" ? (
                    <>
                      <FileText size={12} className="text-amber-500" />
                      <span className="font-bold text-amber-600 dark:text-amber-400">File môi trường (.env)</span>
                    </>
                  ) : (
                    <span className="text-muted-foreground italic">Chưa thiết lập</span>
                  )}
                </span>
              </div>
            </div>

            {saveSuccess && <Notice tone="success">{saveSuccess}</Notice>}
            {saveError && <Notice tone="error">{saveError}</Notice>}

            {/* Form Input Key */}
            <form onSubmit={handleSaveKey} className="space-y-3 pt-1">
              <div>
                <label className="block font-bold text-foreground mb-1">
                  Nhập Gemini API Key mới:
                </label>
                <div className="relative">
                  <input
                    type={showKey ? "text" : "password"}
                    placeholder="Dán mã AIzaSy... vào đây"
                    value={inputKey}
                    onChange={(e) => setInputKey(e.target.value)}
                    className="w-full pr-10 pl-3 py-2 rounded-lg border border-border bg-background text-xs font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    title={showKey ? "Ẩn key" : "Hiện key"}
                  >
                    {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                <div className="flex items-center justify-between mt-1 text-[11px] text-muted-foreground">
                  <span>Chỉ tài khoản Admin mới có quyền xem/sửa key.</span>
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline flex items-center gap-1 font-medium"
                  >
                    Lấy key miễn phí tại Google AI Studio <ExternalLink size={10} />
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                {settings?.hasDbKey ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleClearDbKey}
                    disabled={write.isPending}
                    className="text-destructive hover:bg-destructive/10 text-xs h-8"
                  >
                    Xóa key khỏi DB (Dùng ENV)
                  </Button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setModalOpen(false)}
                    className="text-xs h-8"
                  >
                    Đóng
                  </Button>
                  <Button
                    type="submit"
                    variant="default"
                    size="sm"
                    disabled={write.isPending || !inputKey.trim()}
                    className="text-xs h-8"
                  >
                    {write.isPending ? "Đang lưu..." : "Lưu vào Database"}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </Modal>
      )}
    </>
  );
}
