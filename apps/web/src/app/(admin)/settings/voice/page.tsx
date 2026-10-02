"use client";
import { Button } from "@/src/components/ui/button";
import { PageHeader, Notice } from "@/src/components/admin/ui";
import { useUnsavedChanges } from "@/src/components/admin/use-unsaved-changes";
import { useEffect, useRef, useState } from "react";
import {
  Play,
  Save,
  Upload,
  RotateCcw,
  RefreshCw,
  Volume2,
} from "lucide-react";
import {
  adminResponse,
  useAdminIdentity,
  useAdminMutation,
  useAdminQuery,
} from "@/src/lib/admin-query";
import {
  validateVoicePolicy,
  type VoiceCatalog,
  type VoiceConfig,
  type VoicePolicy,
} from "../../../../../../../packages/shared-types/src/voice";

type Settings = {
  active: VoiceConfig;
  draft: VoicePolicy;
  draftVersion: number;
  history: { revision: string; created_at: string }[];
  catalog: VoiceCatalog;
};

const field = "flex flex-col gap-2 text-sm";
const card = "rounded-xl border border-border bg-card p-6 shadow-sm";

export default function VoiceSettingsPage() {
  const query = useAdminQuery<Settings>("/api/admin/voice-settings");
  const mutation = useAdminMutation(),
    admin = useAdminIdentity();
  const [policy, setPolicy] = useState<VoicePolicy>();
  const [base, setBase] = useState<{
    draftVersion: number;
    revision: string;
  }>();
  const [dirty, setDirty] = useState(false),
    [message, setMessage] = useState("");
  const [text, setText] = useState(
    "Chào bạn nhỏ! Có ba quả táo và hai quả táo nữa. Có tất cả bao nhiêu quả táo?",
  );
  const [previewing, setPreviewing] = useState(false),
    [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [browserName, setBrowserName] = useState(""),
    [heard, setHeard] = useState("");
  const playback = useRef<HTMLAudioElement>(),
    url = useRef(""),
    previewAbort = useRef<AbortController>();
  const generation = useRef(0);
  useUnsavedChanges(dirty);

  function stop() {
    generation.current++;
    previewAbort.current?.abort();
    playback.current?.pause();
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = "";
    window.speechSynthesis?.cancel();
  }

  useEffect(() => {
    if (query.data && !base) {
      setPolicy(query.data.draft);
      setBase({
        draftVersion: query.data.draftVersion,
        revision: query.data.active.revision,
      });
    }
  }, [query.data, base]);

  useEffect(() => {
    const synth = window.speechSynthesis;
    const update = () =>
      setVoices(
        synth?.getVoices().filter((v) => /^vi(?:-|$)/i.test(v.lang)) || [],
      );
    update();
    synth?.addEventListener("voiceschanged", update);
    return () => {
      synth?.removeEventListener("voiceschanged", update);
      stop();
    };
  }, []);

  function edit(next: VoicePolicy) {
    setPolicy(next);
    setDirty(true);
    setMessage("");
  }

  async function save(
    action: "draft" | "publish" | "rollback",
    revision?: string,
  ) {
    if (!policy || !base) return;
    setMessage("");
    try {
      const response = await mutation.mutateAsync({
        url: "/api/admin/voice-settings",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action,
            policy: validateVoicePolicy(policy),
            revision,
            expectedDraftVersion: base.draftVersion,
            expectedRevision: base.revision,
          }),
        },
      });
      const data = (await response.json()) as Settings;
      setPolicy(data.draft);
      setBase({
        draftVersion: data.draftVersion,
        revision: data.active.revision,
      });
      setDirty(false);
      setMessage(
        action === "draft"
          ? "Đã lưu nháp. Game vẫn dùng phiên bản đã xuất bản."
          : "Đã xuất bản. Game nhận cấu hình mới khi kiểm tra API tiếp theo.",
      );
      await query.refetch();
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  async function previewEdge() {
    if (!policy) return;
    stop();
    const epoch = generation.current;
    setPreviewing(true);
    setMessage("Đang kết nối Microsoft Edge TTS để tạo âm thanh...");
    const controller = new AbortController();
    previewAbort.current = controller;

    // Mở Audio context trước trong user gesture
    const audio = new Audio();
    playback.current = audio;

    try {
      const response = await adminResponse(
        "/api/admin/voice-settings/preview",
        {
          method: "POST",
          signal: controller.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            policy: validateVoicePolicy(policy),
            provider: "edge",
          }),
        },
      );
      const blob = await response.blob();
      if (generation.current !== epoch) return;
      url.current = URL.createObjectURL(blob);
      audio.src = url.current;
      await audio.play();
      setMessage("Đang phát mẫu giọng Edge TTS.");
    } catch (error) {
      if (generation.current === epoch) setMessage((error as Error).message);
    } finally {
      if (generation.current === epoch) setPreviewing(false);
    }
  }

  function previewBrowser() {
    stop();
    setHeard("");
    setPreviewing(false);
    const voice = voices.find((v) => v.name === browserName);
    if (!policy || !window.speechSynthesis) return;
    const epoch = generation.current;
    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang || "vi-VN";
    utterance.rate = policy.browser.rate;
    utterance.pitch = policy.browser.pitch;
    utterance.onend = () => {
      if (generation.current === epoch) setHeard(voice?.name || "");
    };
    window.speechSynthesis.speak(utterance);
  }

  if (query.isError)
    return (
      <div role="alert" className="p-6">
        {query.error.message}{" "}
        <button onClick={() => query.refetch()} className="ml-2 underline">
          Thử lại
        </button>
      </div>
    );
  if (!policy || !query.data)
    return (
      <div className="animate-pulse p-6" role="status">
        Đang tải cấu hình giọng đọc…
      </div>
    );

  const catalog = query.data.catalog;
  const editable = admin?.role === "admin" && !mutation.isPending;
  const number = (
    label: string,
    value: number,
    min: number,
    max: number,
    change: (n: number) => void,
    step = 1,
  ) => (
    <label className={field}>
      {label}
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={!editable}
        onChange={(e) => change(Number(e.target.value))}
        className="rounded border border-border p-2"
      />
    </label>
  );

  return (
    <div className="voice-settings mx-auto flex max-w-5xl flex-col gap-6 p-6 text-foreground">
      <PageHeader
        title="Giọng đọc"
        icon={Volume2}
        description="Giọng mặc định theo browser/thiết bị, ưu tiên phản hồi nhanh theo tương tác."
        actions={
          <Button
            variant="outline"
            disabled={query.isFetching}
            onClick={() => query.refetch()}
          >
            <RefreshCw size={16} />
            Làm mới
          </Button>
        }
      />
      <Notice>
        Giọng Việt tự nhiên với phản hồi tức thì chưa được giải quyết
        (AUDIO-001). Nghe thử browser chỉ phản ánh thiết bị này; UI không tự
        thay cấu hình đã xuất bản.
      </Notice>
      <Notice tone="neutral">
        Cấu hình đang xuất bản:{" "}
        {query.data.active.policy.secondary.enabled
          ? "Edge TTS được bật"
          : query.data.active.policy.browser.enabled
            ? "Browser / giọng thiết bị"
            : "Không có giọng được bật"}
        .{" "}
        {query.data.active.policy.secondary.enabled &&
          "Khác default browser hiện hành; cấu hình chưa bị tự thay đổi."}
      </Notice>

      <div className="admin-notice admin-notice-warning">
        Phiên bản đang dùng: <code>{query.data.active.revision}</code>
        {dirty && (
          <strong className="text-inherit"> · Có thay đổi chưa lưu</strong>
        )}
        <br />
        Cấu hình được lưu khi API xác nhận thành công. Game kiểm tra cấu hình ở
        các ranh giới đã triển khai; không đổi giọng giữa câu đang phát.
      </div>

      {message && (
        <div
          role="status"
          className="rounded-lg border border-border bg-card p-4 text-sm shadow-sm"
        >
          {message}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Tầng 1: Microsoft Edge TTS */}
        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="mt-0 text-lg font-semibold text-success-foreground">
              Tùy chọn thử nghiệm · Edge TTS
            </h2>
            <span className="rounded bg-success-subtle px-2 py-0.5 text-xs font-medium text-success-foreground">
              Thử nghiệm
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Tổng hợp từ mạng và cache có độ trễ. Chưa nghiệm thu natural tiếng
            Việt cùng phản hồi tức thì.
          </p>

          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={policy.secondary.enabled}
              disabled={!editable}
              onChange={(e) =>
                edit({
                  ...policy,
                  secondary: { ...policy.secondary, enabled: e.target.checked },
                })
              }
            />
            Bật giọng Edge TTS (Cloud AI)
          </label>

          <label className={field}>
            <span className="font-medium">Giọng người đọc</span>
            <select
              value={policy.secondary.voiceId}
              disabled={!editable || !policy.secondary.enabled}
              onChange={(e) => {
                const vid = e.target.value;
                edit({
                  ...policy,
                  primary: { voiceId: vid },
                  secondary: { ...policy.secondary, voiceId: vid },
                });
              }}
              className="rounded border border-border p-2 disabled:bg-muted disabled:opacity-60"
            >
              {catalog.edge.voices.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.id})
                </option>
              ))}
            </select>
          </label>

          <div className="mt-4 grid grid-cols-2 gap-4">
            {number("Tốc độ (%)", policy.secondary.rate, -30, 20, (rate) =>
              edit({ ...policy, secondary: { ...policy.secondary, rate } }),
            )}
            {number("Cao độ (Hz)", policy.secondary.pitch, -10, 10, (pitch) =>
              edit({ ...policy, secondary: { ...policy.secondary, pitch } }),
            )}
          </div>
        </section>

        {/* Tầng 2: Browser Web Speech */}
        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="mt-0 text-lg font-semibold text-blue-900">
              Mặc định · Giọng browser/thiết bị
            </h2>
            <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800">
              Tùy browser/OS
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Ưu tiên đọc ngay khi tương tác, không chờ cloud khi Edge tắt. Chất
            lượng và khả năng phát phụ thuộc browser/OS.
          </p>

          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={policy.browser.enabled}
              disabled={!editable}
              onChange={(e) =>
                edit({
                  ...policy,
                  browser: { ...policy.browser, enabled: e.target.checked },
                })
              }
            />
            Bật giọng browser
          </label>

          <div className="my-4 flex flex-wrap gap-2">
            <select
              aria-label="Giọng browser"
              value={browserName}
              onChange={(e) => {
                setBrowserName(e.target.value);
                setHeard("");
              }}
              className="flex-1 rounded border border-border p-2 text-sm"
            >
              <option value="">
                Mặc định browser (có {voices.length} giọng Việt được liệt kê)
              </option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.name}>
                  {v.name}
                </option>
              ))}
            </select>
            <button
              disabled={!text.trim() || !policy.browser.enabled}
              onClick={previewBrowser}
              className="flex items-center gap-1 rounded bg-muted px-3 py-2 text-sm hover:bg-muted disabled:opacity-50"
            >
              <Play size={16} /> Nghe thử
            </button>
            <button
              disabled={!editable || heard !== browserName || !heard}
              onClick={() =>
                edit({
                  ...policy,
                  browser: {
                    ...policy.browser,
                    approvedNames: [
                      ...new Set([...policy.browser.approvedNames, heard]),
                    ],
                  },
                })
              }
              className="rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
            >
              Duyệt giọng
            </button>
          </div>

          {policy.browser.approvedNames.map((name) => (
            <div
              key={name}
              className="mb-2 flex items-center justify-between rounded-lg bg-muted p-2 text-sm"
            >
              <span>{name}</span>
              <button
                disabled={!editable}
                onClick={() =>
                  edit({
                    ...policy,
                    browser: {
                      ...policy.browser,
                      approvedNames: policy.browser.approvedNames.filter(
                        (n) => n !== name,
                      ),
                    },
                  })
                }
                className="text-xs text-error-foreground hover:underline disabled:opacity-50"
              >
                Bỏ duyệt
              </button>
            </div>
          ))}

          <div className="mt-4 grid grid-cols-2 gap-4">
            {number(
              "Tốc độ browser",
              policy.browser.rate,
              0.7,
              1.2,
              (rate) =>
                edit({ ...policy, browser: { ...policy.browser, rate } }),
              0.05,
            )}
            {number(
              "Cao độ browser",
              policy.browser.pitch,
              0.8,
              1.3,
              (pitch) =>
                edit({ ...policy, browser: { ...policy.browser, pitch } }),
              0.05,
            )}
          </div>
        </section>
      </div>

      {/* Nghe thử & Giới hạn chờ */}
      <section className={card}>
        <h2 className="mt-0 text-lg font-semibold">Nghe thử câu thoại mẫu</h2>
        <label className={field}>
          <span className="font-medium">
            Nội dung đọc mẫu (tối đa 600 ký tự)
          </span>
          <textarea
            rows={3}
            maxLength={600}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setHeard("");
            }}
            className="w-full rounded border border-border p-2"
          />
        </label>
        <div className="my-4 flex flex-wrap gap-3">
          <Button
            disabled={previewing || !catalog.edge.available || !text.trim()}
            onClick={previewEdge}
            variant="default"
            className="flex items-center gap-1.5 disabled:opacity-50"
          >
            <Play size={18} />{" "}
            {previewing ? "Đang tạo âm thanh..." : "Nghe giọng Edge TTS"}
          </Button>
          <Button
            onClick={() => {
              stop();
              setPreviewing(false);
            }}
            variant="outline"
          >
            Dừng
          </Button>
          <Button
            disabled={!url.current}
            onClick={() =>
              playback.current
                ?.play()
                .catch(() => setMessage("Không phát được âm thanh."))
            }
            variant="outline"
            className="disabled:opacity-50"
          >
            Phát lại
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {number(
            "Thời gian chờ tối đa (ms)",
            policy.deadlineMs,
            1200,
            8000,
            (deadlineMs) => edit({ ...policy, deadlineMs }),
          )}
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          disabled={!editable || !dirty}
          onClick={() => save("draft")}
          className="flex items-center gap-2 rounded-lg bg-stone-800 px-5 py-2.5 font-medium text-white hover:bg-stone-900 disabled:opacity-50"
        >
          <Save size={18} /> Lưu nháp
        </button>
        <Button
          disabled={!editable || !catalog.edge.available}
          onClick={() => save("publish")}
          variant="default"
          className="flex items-center gap-2 disabled:opacity-50"
        >
          <Upload size={18} /> Xuất bản cấu hình
        </Button>
        <Button
          disabled={mutation.isPending || !dirty}
          onClick={() => {
            setDirty(false);
            if (query.data) {
              setPolicy(query.data.draft);
              setBase({
                draftVersion: query.data.draftVersion,
                revision: query.data.active.revision,
              });
            }
          }}
          variant="outline"
          className="disabled:opacity-50"
        >
          Hủy thay đổi
        </Button>
      </div>

      {!catalog.edge.available && (
        <Notice tone="neutral">
          Provider Edge chưa khả dụng. UI giữ nguyên giới hạn publish hiện tại;
          không tự chuyển provider hoặc báo đã lưu thành công.
        </Notice>
      )}
      {/* Lịch sử */}
      <section className={card}>
        <h2 className="mt-0 text-lg font-semibold">Lịch sử cấu hình</h2>
        {query.data.history.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Chưa có phiên bản nào được xuất bản.
          </p>
        ) : (
          query.data.history.map((v) => (
            <div
              key={v.revision}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-3"
            >
              <div>
                <code className="font-semibold">{v.revision}</code>
                <br />
                <small className="text-muted-foreground">
                  {new Date(v.created_at).toLocaleString("vi-VN")}
                </small>
              </div>
              <Button
                disabled={
                  !editable ||
                  dirty ||
                  v.revision === query.data!.active.revision
                }
                onClick={() => save("rollback", v.revision)}
                variant="outline"
                className="flex items-center gap-1 disabled:opacity-50"
              >
                <RotateCcw size={14} /> Khôi phục
              </Button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
