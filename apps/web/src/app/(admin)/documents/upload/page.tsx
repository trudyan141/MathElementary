"use client";
import { Button } from "@/src/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Files, ArrowLeft, UploadCloud, FlaskConical } from "lucide-react";
import { useAdminMutation } from "@/src/lib/admin-query";
import { PageHeader, Notice } from "@/src/components/admin/ui";
export default function Upload() {
  const router = useRouter(),
    write = useAdminMutation();
  const [file, setFile] = useState<File | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [progress, setProgress] = useState("");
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
    if (file.size > 10 * 1024 * 1024) {
      setError("Tối đa 10 MiB");
      return;
    }
    setBusy(true);
    setError("");
    try {
      setProgress("Kiểm tra checksum…");
      const bytes = await file.arrayBuffer(),
        hash = await crypto.subtle.digest("SHA-256", bytes),
        sha256 = Array.from(new Uint8Array(hash), (b) =>
          b.toString(16).padStart(2, "0"),
        ).join("");
      const intent = await call({
        action: "intent",
        filename: file.name,
        type: file.type,
        size: file.size,
        sha256,
      });
      setProgress("Đang tải tệp lên R2…");
      const put = await fetch(intent.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!put.ok)
        throw Error("Không tải được lên R2. Kiểm tra CORS bucket và thử lại.");
      setProgress("Xác minh tệp và đưa vào hàng đợi…");
      await call({ action: "confirm", jobId: intent.jobId });
      router.push("/documents");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
      setProgress("");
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
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Nạp tài liệu"
        icon={Files}
        description="PDF, ảnh hoặc DOCX; OCR chạy ở worker riêng, kết quả luôn cần rà soát."
        actions={
          <Link href="/documents" className="admin-btn">
            <ArrowLeft size={16} />
            Danh sách
          </Link>
        }
      />
      <Notice>
        Tệp nguồn được giữ tối đa 24 giờ. Sau chốt/huỷ, worker xóa R2 và xác
        minh absence. DOCX cần LibreOffice trên worker; cấu hình thiếu sẽ báo
        lỗi, không trả fixture thay tệp thật.
      </Notice>
      {error && <Notice tone="error">{error}</Notice>}
      {progress && <Notice tone="neutral">{progress}</Notice>}
      <form
        className="admin-card space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          void upload();
        }}
      >
        <label>
          Tệp nguồn (tối đa 10 MiB)
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.docx"
            disabled={busy}
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>
        <Button variant="default" disabled={!file || busy}>
          <UploadCloud size={18} />
          Nạp và chạy OCR
        </Button>
      </form>
      <section className="admin-card">
        <p className="mb-3 text-sm text-muted-foreground">
          Fixture là luồng thử riêng, không được trình bày như OCR tài liệu.
        </p>
        <Button variant="outline" disabled={busy} onClick={fixture}>
          <FlaskConical size={18} />
          Dùng bộ câu hỏi mẫu
        </Button>
      </section>
    </div>
  );
}
