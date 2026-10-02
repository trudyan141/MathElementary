"use client";

import { Button } from "@/src/components/ui/button";
import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Files,
  ArrowLeft,
  UploadCloud,
  FlaskConical,
  FileText,
  FileCode,
  Image as ImageIcon,
  CheckCircle2,
  X,
  AlertCircle,
  Loader2,
  ShieldCheck,
  FileCheck,
} from "lucide-react";
import { useAdminMutation } from "@/src/lib/admin-query";
import { PageHeader, Notice } from "@/src/components/admin/ui";
import { ModelSelector } from "@/src/components/admin/model-selector";
import { DEFAULT_GEMINI_OCR_MODEL } from "@/src/lib/gemini-models";

const ALLOWED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".docx"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MiB

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

function getFileMeta(filename: string) {
  const ext = filename.slice(filename.lastIndexOf(".")).toLowerCase();
  if (ext === ".pdf") {
    return {
      typeLabel: "PDF Tài liệu",
      icon: FileText,
      color: "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/25",
      badgeColor: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
    };
  }
  if (ext === ".docx") {
    return {
      typeLabel: "Word DOCX",
      icon: FileCode,
      color: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/25",
      badgeColor: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
    };
  }
  if ([".png", ".jpg", ".jpeg"].includes(ext)) {
    return {
      typeLabel: "Hình ảnh đề bài",
      icon: ImageIcon,
      color: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/25",
      badgeColor: "bg-purple-500/15 text-purple-700 dark:text-purple-300",
    };
  }
  return {
    typeLabel: "Tệp tin",
    icon: FileText,
    color: "text-muted-foreground bg-muted border-border",
    badgeColor: "bg-muted text-muted-foreground",
  };
}

export default function Upload() {
  const router = useRouter();
  const write = useAdminMutation();

  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [progressStep, setProgressStep] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");
  const [selectedModel, setSelectedModel] = useState<string>(DEFAULT_GEMINI_OCR_MODEL);

  const inputRef = useRef<HTMLInputElement>(null);

  function validateAndSelect(selectedFile: File) {
    setError("");
    const ext = selectedFile.name.slice(selectedFile.name.lastIndexOf(".")).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setError(`Định dạng tệp "${ext}" không được hỗ trợ. Vui lòng chọn tệp PDF, DOCX, PNG hoặc JPG.`);
      return;
    }
    if (selectedFile.size > MAX_FILE_SIZE) {
      setError(`Dung lượng tệp (${formatBytes(selectedFile.size)}) vượt quá giới hạn cho phép (10 MiB).`);
      return;
    }
    setFile(selectedFile);
  }

  function handleDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (!busy) setIsDragging(true);
  }

  function handleDragLeave(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (busy) return;
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      validateAndSelect(droppedFile);
    }
  }

  function handleFileInputChange(e: ChangeEvent<HTMLInputElement>) {
    const chosen = e.target.files?.[0];
    if (chosen) {
      validateAndSelect(chosen);
    }
  }

  async function call(body: Record<string, unknown>) {
    const r = await write.mutateAsync({
      url: "/api/admin/documents/upload",
      init: {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    });
    return r.json();
  }

  async function upload() {
    if (!file || busy) return;
    setBusy(true);
    setError("");
    try {
      setProgressStep(1);
      setProgressLabel("Đang tính toán mã băm bảo mật SHA-256…");
      const bytes = await file.arrayBuffer();
      const hash = await crypto.subtle.digest("SHA-256", bytes);
      const sha256 = Array.from(new Uint8Array(hash), (b) =>
        b.toString(16).padStart(2, "0")
      ).join("");

      const intent = await call({
        action: "intent",
        filename: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        sha256,
      });

      setProgressStep(2);
      setProgressLabel("Đang tải tệp an toàn lên Cloudflare R2…");
      const put = await fetch(intent.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type || "application/octet-stream" },
        body: file,
      });
      if (!put.ok) {
        throw new Error("Không tải được tệp lên máy chủ R2. Vui lòng kiểm tra kết nối mạng và thử lại.");
      }

      setProgressStep(3);
      setProgressLabel("Đang xác minh chữ ký tệp và đưa vào hàng đợi OCR worker…");
      await call({ action: "confirm", jobId: intent.jobId, model: selectedModel });

      router.push("/documents");
    } catch (e) {
      const rawMsg = (e as Error).message || "";
      if (rawMsg.includes("Failed to fetch") || rawMsg.includes("NetworkError")) {
        setError("Không thể kết nối hoặc tải tệp lên Cloudflare R2 (Lỗi CORS hoặc cấu hình Bucket). Vui lòng thêm CORS Policy cho bucket math-kids-temp-docs theo hướng dẫn trong SETUP_AND_DEPLOYMENT.md.");
      } else {
        setError(rawMsg || "Có lỗi xảy ra trong quá trình nạp tệp.");
      }
    } finally {
      setBusy(false);
      setProgressStep(0);
      setProgressLabel("");
    }
  }

  async function fixture() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const r = await call({
        useFixture: true,
        filename: "Bộ câu hỏi mẫu — fixture",
      });
      router.push(`/documents/${r.jobId}/review`);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const fileMeta = file ? getFileMeta(file.name) : null;
  const FileIcon = fileMeta?.icon || FileText;

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-12">
      <PageHeader
        title="Nạp Tài Liệu & Đề Thi"
        icon={Files}
        description="Nạp file đề kiểm tra định dạng PDF, ảnh chụp hoặc Word DOCX để hệ thống OCR bóc tách câu hỏi toán học."
        actions={
          <Link
            href="/documents"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border border-border/80 bg-card hover:bg-muted text-foreground transition-all shadow-sm active:scale-[0.98]"
          >
            <ArrowLeft size={16} />
            Danh sách tài liệu
          </Link>
        }
      />

      <Notice>
        <span className="font-semibold text-foreground">Chính sách bảo mật & lưu trữ:</span> Tệp nguồn được lưu tạm tối đa 24 giờ.
        Sau khi hoàn tất rà soát hoặc hủy, worker sẽ tự động xóa vĩnh viễn tệp khỏi Cloudflare R2 để bảo mật bản quyền đề thi.
      </Notice>

      {error && (
        <Notice tone="error">
          <div className="flex items-start gap-2">
            <AlertCircle size={16} className="text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">{error}</div>
          </div>
        </Notice>
      )}

      {/* Model Selection Dropdown */}
      <ModelSelector value={selectedModel} onChange={setSelectedModel} className="mb-4" />

      {/* Main Drag and Drop Form */}
      <form
        className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          void upload();
        }}
      >
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <UploadCloud size={18} className="text-primary" />
            <h2 className="text-sm font-bold text-foreground">
              1. Tải Lên Tệp Nguồn
            </h2>
          </div>
          <span className="text-xs font-mono text-muted-foreground bg-muted px-2.5 py-0.5 rounded-md font-medium">
            Tối đa 10 MiB
          </span>
        </div>

        {/* Hidden Native File Input */}
        <input
          ref={inputRef}
          type="file"
          accept={ALLOWED_EXTENSIONS.join(",")}
          disabled={busy}
          onChange={handleFileInputChange}
          className="hidden"
          id="document-file-input"
        />

        {!file ? (
          /* Dropzone State (When no file selected) */
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !busy && inputRef.current?.click()}
            className={`group relative flex flex-col items-center justify-center p-8 sm:p-12 rounded-2xl border-2 border-dashed transition-all cursor-pointer select-none text-center ${
              isDragging
                ? "border-primary bg-primary/5 scale-[1.01] shadow-md shadow-primary/10"
                : "border-border/80 bg-muted/20 hover:border-primary/60 hover:bg-muted/30"
            }`}
          >
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all mb-4 ${
                isDragging
                  ? "bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/25"
                  : "bg-primary/10 text-primary group-hover:scale-105"
              }`}
            >
              <UploadCloud size={32} />
            </div>

            <p className="text-sm font-semibold text-foreground mb-1">
              {isDragging ? "Thả tệp vào đây ngay" : "Kéo và thả tệp tài liệu vào đây"}
            </p>
            <p className="text-xs text-muted-foreground max-w-sm mb-4">
              hoặc <span className="text-primary font-semibold underline underline-offset-2">bấm vào đây để chọn tệp</span> từ thiết bị của bạn
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-muted-foreground font-mono">
              <span className="px-2 py-0.5 rounded-md bg-muted/80 border border-border/60">PDF</span>
              <span className="px-2 py-0.5 rounded-md bg-muted/80 border border-border/60">DOCX</span>
              <span className="px-2 py-0.5 rounded-md bg-muted/80 border border-border/60">PNG</span>
              <span className="px-2 py-0.5 rounded-md bg-muted/80 border border-border/60">JPG</span>
            </div>
          </div>
        ) : (
          /* Selected File Card Preview */
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border border-border/80 bg-muted/20 gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${fileMeta?.color}`}
                >
                  <FileIcon size={24} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <strong className="text-sm font-semibold text-foreground truncate block max-w-[280px] sm:max-w-md">
                      {file.name}
                    </strong>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${fileMeta?.badgeColor}`}>
                      {fileMeta?.typeLabel}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                    {formatBytes(file.size)} • Sẵn sàng nạp
                  </p>
                </div>
              </div>

              {!busy && (
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setError("");
                    if (inputRef.current) inputRef.current.value = "";
                  }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  title="Hủy chọn tệp này"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Upload Progress Stepper */}
            {busy && (
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-primary">
                  <span className="flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin" />
                    {progressLabel}
                  </span>
                  <span>Bước {progressStep}/3</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-primary/20">
                  <div
                    className="h-full bg-primary transition-all duration-300 rounded-full"
                    style={{ width: `${(progressStep / 3) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Submit Actions */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span>Mã hóa SHA-256 toàn vẹn</span>
          </div>

          <Button
            type="submit"
            variant="default"
            disabled={!file || busy}
            className="gap-2 rounded-xl px-5 shadow-sm shadow-primary/20"
          >
            {busy ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Đang xử lý…</span>
              </>
            ) : (
              <>
                <UploadCloud size={16} />
                <span>Nạp và chạy OCR</span>
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Demo Fixture Section */}
      <section className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <FlaskConical size={16} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                Bộ Câu Hỏi Mẫu (Demo Fixture)
              </h3>
              <p className="text-xs text-muted-foreground">
                Khởi tạo nhanh phiên rà soát với bộ câu hỏi toán học chuẩn có sẵn mà không cần tải tệp lên R2.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={fixture}
            className="gap-2 rounded-xl text-xs font-semibold"
          >
            <FlaskConical size={14} />
            <span>Dùng bộ câu hỏi mẫu</span>
          </Button>
        </div>
      </section>
    </div>
  );
}
