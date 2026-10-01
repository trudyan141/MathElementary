'use client';
import { useAdminMutation } from '@/src/lib/admin-query';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DocumentUploadPage() {
  const write = useAdminMutation();
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [docName, setDocName] = useState('');
  const [docSource, setDocSource] = useState('school_exam');
  const [uploading, setUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleFileSelect(selectedFile: File) {
    setErrorMessage(null);

    // Kiểm tra dung lượng tối đa 15MB (Screen 20A)
    if (selectedFile.size > 15 * 1024 * 1024) {
      setErrorMessage('❌ Tệp vượt quá 15MB. Vui lòng nén nhỏ hoặc tách bớt số trang trước khi tải lên.');
      setFile(null);
      return;
    }

    // Kiểm tra định dạng (Screen 20A)
    const allowed = ['application/pdf', 'image/png', 'image/jpeg', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const isAllowed = allowed.includes(selectedFile.type) || /\.(pdf|docx|png|jpe?g)$/i.test(selectedFile.name);
    if (!isAllowed) {
      setErrorMessage('❌ Định dạng tệp không được hỗ trợ. Hệ thống chỉ nhận tệp PDF, DOCX, PNG hoặc JPG.');
      setFile(null);
      return;
    }

    setFile(selectedFile);
    if (!docName) {
      setDocName(selectedFile.name.replace(/\.[^/.]+$/, ''));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setErrorMessage('Vui lòng chọn một tệp đề thi hoặc click nút "Dùng Bộ Đề Mẫu".');
      return;
    }

    setUploading(true);
    setErrorMessage(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('docName', docName);
      formData.append('docSource', docSource);

      const res = await write.mutateAsync({ url: '/api/admin/documents/upload', init: {
        method: 'POST',
        body: formData
      } });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      const result = await res.json();
      router.push(`/documents/${result.jobId}/review`);
    } catch (err: unknown) {
      console.error(err);
      setErrorMessage(err instanceof Error ? err.message : 'Lỗi khi tải lên và bóc tách tài liệu.');
      setUploading(false);
    }
  }

  async function handleUseSampleFixture() {
    setUploading(true);
    setErrorMessage(null);

    try {
      const res = await write.mutateAsync({ url: '/api/admin/documents/upload', init: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          useFixture: true,
          filename: 'Đề Khảo Sát Toán Lớp 1 — Chuẩn SGK Kết Nối Tri Thức.pdf'
        })
      } });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      const result = await res.json();
      router.push(`/documents/${result.jobId}/review`);
    } catch (err: unknown) {
      console.error(err);
      setErrorMessage('Lỗi khi nạp dữ liệu mẫu thử nghiệm.');
      setUploading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-amber-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-amber-950 flex items-center gap-2">
            <span>📤</span> Nạp Tài Liệu Đề Thi Trường Học (Screen 15A)
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Bóc tách câu hỏi toán học bằng AI Gemini Vision & tự động kiểm tra sư phạm SGK Lớp 1
          </p>
        </div>
        <Link
          href="/documents"
          className="text-xs font-semibold text-stone-600 hover:text-stone-900 px-3 py-1.5 rounded-lg border border-stone-300 bg-white"
        >
          ← Danh Sách Tác Vụ
        </Link>
      </div>

      {/* Thông Báo Lỗi Tệp (Screen 20A) */}
      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm flex items-start gap-3 shadow-sm">
          <span className="text-lg">⚠️</span>
          <div className="flex-1">
            <div className="font-bold">Không thể xử lý tệp:</div>
            <div className="mt-0.5">{errorMessage}</div>
          </div>
        </div>
      )}

      {/* Main Upload Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-6">
        {/* Context Pre-Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              Khối Lớp
            </label>
            <input
              type="text"
              disabled
              value="Toán Lớp 1 (Chuẩn SGK Kết nối tri thức)"
              className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-lg text-stone-600 font-semibold text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              Nguồn Đề Thi
            </label>
            <select
              value={docSource}
              onChange={(e) => setDocSource(e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-amber-500 bg-white"
            >
              <option value="school_exam">Đề kiểm tra trường tiểu học</option>
              <option value="weekly_worksheet">Phiếu bài tập rèn luyện tuần</option>
              <option value="semester_survey">Đề khảo sát chất lượng đầu/cuối kỳ</option>
              <option value="sgk_supplementary">Tài liệu bổ trợ chuyên đề</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
            Tên Bộ Đề Thi / Tài Liệu
          </label>
          <input
            type="text"
            required
            placeholder="Ví dụ: Đề Khảo Sát Toán Lớp 1 — TH Chu Văn An"
            value={docName}
            onChange={(e) => setDocName(e.target.value)}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Dropzone Area */}
        <div>
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
            Tệp Đề Thi (PDF, DOCX, PNG, JPG — Tối Đa 15MB)
          </label>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files?.[0]) {
                handleFileSelect(e.dataTransfer.files[0]);
              }
            }}
            className="border-2 border-dashed border-stone-300 hover:border-amber-500 rounded-2xl p-8 text-center bg-stone-50 hover:bg-amber-50/30 transition cursor-pointer relative"
          >
            <input
              type="file"
              accept=".pdf,.docx,.png,.jpg,.jpeg"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFileSelect(e.target.files[0]);
              }}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="space-y-2">
              <div className="text-4xl text-amber-600">📁</div>
              {file ? (
                <div>
                  <div className="text-sm font-bold text-stone-900">{file.name}</div>
                  <div className="text-xs text-stone-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB • Sẵn sàng tải lên
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-sm font-semibold text-stone-700">
                    Kéo và thả file đề thi vào đây, hoặc click để chọn tệp từ máy tính
                  </div>
                  <div className="text-xs text-stone-500 mt-1">
                    Hỗ trợ file PDF scan, hình ảnh đề thi hoặc file Word DOCX
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-200">
          {/* Nút 1-Click Thử Nghiệm Nhanh */}
          <button
            type="button"
            onClick={handleUseSampleFixture}
            disabled={uploading}
            className="w-full sm:w-auto px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
          >
            <span>⚡</span> Dùng Thử Bộ Đề Mẫu Chuẩn Lớp 1 (1-Click Test)
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <Link
              href="/documents"
              className="px-4 py-2 text-stone-600 hover:text-stone-800 text-xs font-semibold"
            >
              Hủy bỏ
            </Link>
            <button
              type="submit"
              disabled={uploading || !file}
              className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {uploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Đang tải lên & xử lý AI...</span>
                </>
              ) : (
                <>
                  <span>🚀</span> Bắt Đầu Bóc Tách Đề Thi
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
