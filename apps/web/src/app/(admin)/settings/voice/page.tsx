'use client';
import { useEffect, useRef, useState } from 'react';
import { Play, Save, Upload, RotateCcw, RefreshCw, Volume2 } from 'lucide-react';
import { adminResponse, useAdminIdentity, useAdminMutation, useAdminQuery } from '@/src/lib/admin-query';
import { validateVoicePolicy, type VoiceCatalog, type VoiceConfig, type VoicePolicy } from '../../../../../../../packages/shared-types/src/voice';

type Settings = {
  active: VoiceConfig;
  draft: VoicePolicy;
  draftVersion: number;
  history: { revision: string; created_at: string }[];
  catalog: VoiceCatalog;
};

const field = 'flex flex-col gap-2 text-sm';
const card = 'rounded-xl border border-stone-200 bg-white p-6 shadow-sm';

export default function VoiceSettingsPage() {
  const query = useAdminQuery<Settings>('/api/admin/voice-settings');
  const mutation = useAdminMutation(), admin = useAdminIdentity();
  const [policy, setPolicy] = useState<VoicePolicy>();
  const [base, setBase] = useState<{ draftVersion: number; revision: string }>();
  const [dirty, setDirty] = useState(false), [message, setMessage] = useState('');
  const [text, setText] = useState('Chào bạn nhỏ! Có ba quả táo và hai quả táo nữa. Có tất cả bao nhiêu quả táo?');
  const [previewing, setPreviewing] = useState(false), [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [browserName, setBrowserName] = useState(''), [heard, setHeard] = useState('');
  const playback = useRef<HTMLAudioElement>(), url = useRef(''), previewAbort = useRef<AbortController>();
  const generation = useRef(0);

  function stop() {
    generation.current++;
    previewAbort.current?.abort();
    playback.current?.pause();
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = '';
    window.speechSynthesis?.cancel();
  }

  useEffect(() => {
    if (query.data && !base) {
      setPolicy(query.data.draft);
      setBase({ draftVersion: query.data.draftVersion, revision: query.data.active.revision });
    }
  }, [query.data, base]);

  useEffect(() => {
    const synth = window.speechSynthesis;
    const update = () => setVoices(synth?.getVoices().filter(v => /^vi(?:-|$)/i.test(v.lang)) || []);
    update();
    synth?.addEventListener('voiceschanged', update);
    return () => { synth?.removeEventListener('voiceschanged', update); stop(); };
  }, []);

  function edit(next: VoicePolicy) {
    setPolicy(next);
    setDirty(true);
    setMessage('');
  }

  async function save(action: 'draft' | 'publish' | 'rollback', revision?: string) {
    if (!policy || !base) return;
    setMessage('');
    try {
      const response = await mutation.mutateAsync({
        url: '/api/admin/voice-settings',
        init: {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action,
            policy: validateVoicePolicy(policy),
            revision,
            expectedDraftVersion: base.draftVersion,
            expectedRevision: base.revision,
          }),
        },
      });
      const data = await response.json() as Settings;
      setPolicy(data.draft);
      setBase({ draftVersion: data.draftVersion, revision: data.active.revision });
      setDirty(false);
      setMessage(action === 'draft' ? 'Đã lưu nháp. Game vẫn dùng phiên bản đã xuất bản.' : 'Đã xuất bản. Game nhận cấu hình mới khi kiểm tra API tiếp theo.');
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
    setMessage('Đang kết nối Microsoft Edge TTS để tạo âm thanh...');
    const controller = new AbortController();
    previewAbort.current = controller;

    // Mở Audio context trước trong user gesture
    const audio = new Audio();
    playback.current = audio;

    try {
      const response = await adminResponse('/api/admin/voice-settings/preview', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, policy: validateVoicePolicy(policy), provider: 'edge' }),
      });
      const blob = await response.blob();
      if (generation.current !== epoch) return;
      url.current = URL.createObjectURL(blob);
      audio.src = url.current;
      await audio.play();
      setMessage('Đang phát mẫu giọng Edge TTS.');
    } catch (error) {
      if (generation.current === epoch) setMessage((error as Error).message);
    } finally {
      if (generation.current === epoch) setPreviewing(false);
    }
  }

  function previewBrowser() {
    stop();
    setHeard('');
    setPreviewing(false);
    const voice = voices.find(v => v.name === browserName);
    if (!voice || !policy) return;
    const epoch = generation.current;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = policy.browser.rate;
    utterance.pitch = policy.browser.pitch;
    utterance.onend = () => { if (generation.current === epoch) setHeard(voice.name); };
    window.speechSynthesis.speak(utterance);
  }

  if (query.isError) return <div role="alert" className="p-6">{query.error.message} <button onClick={() => query.refetch()} className="ml-2 underline">Thử lại</button></div>;
  if (!policy || !query.data) return <div className="animate-pulse p-6" role="status">Đang tải cấu hình giọng đọc…</div>;

  const catalog = query.data.catalog;
  const editable = admin?.role === 'admin' && !mutation.isPending;
  const number = (label: string, value: number, min: number, max: number, change: (n: number) => void, step = 1) => (
    <label className={field}>
      {label}
      <input type="number" min={min} max={max} step={step} value={value} disabled={!editable} onChange={e => change(Number(e.target.value))} className="rounded border border-stone-300 p-2" />
    </label>
  );

  return (
    <div className="voice-settings mx-auto flex max-w-5xl flex-col gap-6 p-6 text-stone-800">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="m-0 flex items-center gap-2 text-2xl font-bold text-amber-950">
            <Volume2 size={24} /> Cấu hình giọng đọc tiếng Việt
          </h1>
          <p className="text-sm text-stone-500">
            Dùng chung toàn bộ game. Microsoft Edge TTS (Cloud AI) → Browser tiếng Việt (Fallback tức thì 0ms). 100% Miễn phí, 0đ server.
          </p>
        </div>
        <button onClick={() => query.refetch()} disabled={query.isFetching} className="flex items-center gap-1 rounded bg-stone-100 px-3 py-1.5 text-sm hover:bg-stone-200">
          <RefreshCw size={16} /> Làm mới
        </button>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm">
        Phiên bản đang dùng: <code>{query.data.active.revision}</code>
        {dirty && <strong className="text-amber-700"> · Có thay đổi chưa lưu</strong>}
        <br />
        Cấu hình được lưu trực tiếp vào cơ sở dữ liệu Neon. Game và Admin tự động cập nhật ngay khi xuất bản mà không cần build lại.
      </div>

      {message && <div role="status" className="rounded-lg border border-stone-200 bg-white p-4 text-sm shadow-sm">{message}</div>}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Tầng 1: Microsoft Edge TTS */}
        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="mt-0 text-lg font-semibold text-emerald-900">Tầng 1 · Microsoft Edge TTS (Cloud AI)</h2>
            <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">100% Miễn phí</span>
          </div>
          <p className="text-xs text-stone-500">
            Giọng đọc tự nhiên, truyền cảm như phát thanh viên. Tự động lưu cache để đọc trong 0ms.
          </p>

          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={policy.secondary.enabled}
              disabled={!editable}
              onChange={e => edit({ ...policy, secondary: { ...policy.secondary, enabled: e.target.checked } })}
            />
            Bật giọng Edge TTS (Cloud AI)
          </label>

          <label className={field}>
            <span className="font-medium">Giọng người đọc</span>
            <select
              value={policy.secondary.voiceId}
              disabled={!editable || !policy.secondary.enabled}
              onChange={e => {
                const vid = e.target.value;
                edit({
                  ...policy,
                  primary: { voiceId: vid },
                  secondary: { ...policy.secondary, voiceId: vid },
                });
              }}
              className="rounded border border-stone-300 p-2 disabled:bg-stone-100 disabled:opacity-60"
            >
              {catalog.edge.voices.map(v => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.id})
                </option>
              ))}
            </select>
          </label>

          <div className="mt-4 grid grid-cols-2 gap-4">
            {number('Tốc độ (%)', policy.secondary.rate, -30, 20, rate => edit({ ...policy, secondary: { ...policy.secondary, rate } }))}
            {number('Cao độ (Hz)', policy.secondary.pitch, -10, 10, pitch => edit({ ...policy, secondary: { ...policy.secondary, pitch } }))}
          </div>
        </section>

        {/* Tầng 2: Browser Web Speech */}
        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="mt-0 text-lg font-semibold text-blue-900">Tầng 2 · Giọng thiết bị (Browser Fallback)</h2>
            <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800">0ms Độ trễ</span>
          </div>
          <p className="text-xs text-stone-500">
            Phản hồi tức thì khi bé chạm tương tác nhanh hoặc khi mất mạng / chưa kịp tải file âm thanh.
          </p>

          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={policy.browser.enabled}
              disabled={!editable}
              onChange={e => edit({ ...policy, browser: { ...policy.browser, enabled: e.target.checked } })}
            />
            Bật dự phòng browser tức thì
          </label>

          <div className="my-4 flex flex-wrap gap-2">
            <select
              aria-label="Giọng browser"
              value={browserName}
              onChange={e => { setBrowserName(e.target.value); setHeard(''); }}
              className="flex-1 rounded border border-stone-300 p-2 text-sm"
            >
              <option value="">Chọn giọng trên thiết bị này ({voices.length} giọng)</option>
              {voices.map(v => <option key={v.voiceURI} value={v.name}>{v.name}</option>)}
            </select>
            <button
              disabled={!browserName}
              onClick={previewBrowser}
              className="flex items-center gap-1 rounded bg-stone-100 px-3 py-2 text-sm hover:bg-stone-200 disabled:opacity-50"
            >
              <Play size={16} /> Nghe thử
            </button>
            <button
              disabled={!editable || heard !== browserName || !heard}
              onClick={() => edit({ ...policy, browser: { ...policy.browser, approvedNames: [...new Set([...policy.browser.approvedNames, heard])] } })}
              className="rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
            >
              Duyệt giọng
            </button>
          </div>

          {policy.browser.approvedNames.map(name => (
            <div key={name} className="mb-2 flex items-center justify-between rounded-lg bg-stone-50 p-2 text-sm">
              <span>{name}</span>
              <button
                disabled={!editable}
                onClick={() => edit({ ...policy, browser: { ...policy.browser, approvedNames: policy.browser.approvedNames.filter(n => n !== name) } })}
                className="text-xs text-red-600 hover:underline disabled:opacity-50"
              >
                Bỏ duyệt
              </button>
            </div>
          ))}

          <div className="mt-4 grid grid-cols-2 gap-4">
            {number('Tốc độ browser', policy.browser.rate, .7, 1.2, rate => edit({ ...policy, browser: { ...policy.browser, rate } }), .05)}
            {number('Cao độ browser', policy.browser.pitch, .8, 1.3, pitch => edit({ ...policy, browser: { ...policy.browser, pitch } }), .05)}
          </div>
        </section>
      </div>

      {/* Nghe thử & Giới hạn chờ */}
      <section className={card}>
        <h2 className="mt-0 text-lg font-semibold">Nghe thử câu thoại mẫu</h2>
        <label className={field}>
          <span className="font-medium">Nội dung đọc mẫu (tối đa 600 ký tự)</span>
          <textarea
            rows={3}
            maxLength={600}
            value={text}
            onChange={e => { setText(e.target.value); setHeard(''); }}
            className="w-full rounded border border-stone-300 p-2"
          />
        </label>
        <div className="my-4 flex flex-wrap gap-3">
          <button
            disabled={previewing || !catalog.edge.available || !text.trim()}
            onClick={previewEdge}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 font-medium text-white shadow hover:bg-emerald-800 disabled:opacity-50"
          >
            <Play size={18} /> {previewing ? 'Đang tạo âm thanh...' : 'Nghe giọng Edge TTS'}
          </button>
          <button
            onClick={() => { stop(); setPreviewing(false); }}
            className="rounded-lg border border-stone-300 px-4 py-2 hover:bg-stone-50"
          >
            Dừng
          </button>
          <button
            disabled={!url.current}
            onClick={() => playback.current?.play().catch(() => setMessage('Không phát được âm thanh.'))}
            className="rounded-lg border border-stone-300 px-4 py-2 hover:bg-stone-50 disabled:opacity-50"
          >
            Phát lại
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {number('Thời gian chờ tối đa (ms)', policy.deadlineMs, 1200, 8000, deadlineMs => edit({ ...policy, deadlineMs }))}
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          disabled={!editable || !dirty}
          onClick={() => save('draft')}
          className="flex items-center gap-2 rounded-lg bg-stone-800 px-5 py-2.5 font-medium text-white hover:bg-stone-900 disabled:opacity-50"
        >
          <Save size={18} /> Lưu nháp
        </button>
        <button
          disabled={!editable || !catalog.edge.available}
          onClick={() => save('publish')}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 font-medium text-white shadow hover:bg-emerald-700 disabled:opacity-50"
        >
          <Upload size={18} /> Xuất bản cấu hình
        </button>
        <button
          disabled={mutation.isPending || !dirty}
          onClick={() => {
            setDirty(false);
            if (query.data) {
              setPolicy(query.data.draft);
              setBase({ draftVersion: query.data.draftVersion, revision: query.data.active.revision });
            }
          }}
          className="rounded-lg border border-stone-300 px-4 py-2 text-stone-700 hover:bg-stone-50 disabled:opacity-50"
        >
          Hủy thay đổi
        </button>
      </div>

      {/* Lịch sử */}
      <section className={card}>
        <h2 className="mt-0 text-lg font-semibold">Lịch sử cấu hình</h2>
        {query.data.history.length === 0 ? (
          <p className="text-sm text-stone-500">Chưa có phiên bản nào được xuất bản.</p>
        ) : (
          query.data.history.map(v => (
            <div key={v.revision} className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 py-3">
              <div>
                <code className="font-semibold">{v.revision}</code>
                <br />
                <small className="text-stone-500">{new Date(v.created_at).toLocaleString('vi-VN')}</small>
              </div>
              <button
                disabled={!editable || dirty || v.revision === query.data!.active.revision}
                onClick={() => save('rollback', v.revision)}
                className="flex items-center gap-1 rounded border border-stone-200 px-3 py-1.5 text-xs hover:bg-stone-50 disabled:opacity-50"
              >
                <RotateCcw size={14} /> Khôi phục
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
