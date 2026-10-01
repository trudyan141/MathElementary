'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface GameDetail {
  blueprint_id: string;
  region_id: string;
  mechanic_type: string;
  lifecycle_status: string;
  source_type: string;
  version_number: number;
  name_vi: string;
  question_prompt_vi: string;
  cognitive_level: number;
  cognitive_label_vi: string;
  target_skill_id: string;
  topic: string;
  gameplay_payload: Record<string, unknown>;
  deterministic_validation: Record<string, unknown>;
}

interface EventLog {
  id: string;
  timestamp: string;
  source: 'ADMIN' | 'GAME_CLIENT';
  event: string;
  payload?: unknown;
}

const HEROES = [
  { id: 'hero_boy_yellow', name: 'Bé Bo', icon: '👦', desc: 'Áo vàng dũng cảm' },
  { id: 'hero_girl_orange', name: 'Bé Miu', icon: '👧', desc: 'Váy cam lanh lợi' },
  { id: 'hero_boy_green', name: 'Bé Dino', icon: '🧒', desc: 'Khăn xanh thông thái' }
];

export default function GamePreviewSandboxPage() {
  const params = useParams();
  const router = useRouter();
  const gameId = (params?.id as string) || '';

  const [game, setGame] = useState<GameDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Sandbox State
  const [selectedHero, setSelectedHero] = useState<string>('hero_boy_yellow');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [logs, setLogs] = useState<EventLog[]>([]);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [sessionId] = useState(() => 'sandbox_' + Math.random().toString(36).substring(2, 9));
  const [gameClientUrl] = useState(() => {
    if (typeof window !== 'undefined') {
      const port = window.location.port === '3000' ? '5173' : window.location.port;
      return `${window.location.protocol}//${window.location.hostname}:${port}`;
    }
    return 'http://localhost:5173';
  });

  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!gameId) return;

    async function loadGame() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/admin/games/${gameId}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setGame(data);
        appendLog('ADMIN', 'GAME_LOADED', { blueprintId: data.blueprint_id, version: data.version_number });
      } catch (err: unknown) {
        console.error(err);
        setError('Không thể nạp thông tin game từ cơ sở dữ liệu.');
      } finally {
        setLoading(false);
      }
    }

    loadGame();
  }, [gameId]);

  // Lắng nghe EventBridge từ iframe Phaser Game Client
  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (!event.data || typeof event.data !== 'object') return;
      const { type, payload, previewSessionId } = event.data;

      // Chỉ lọc sự kiện thuộc về session hiện tại hoặc chung
      if (previewSessionId && previewSessionId !== sessionId) return;

      if (type && typeof type === 'string' && type.startsWith('GAME_')) {
        appendLog('GAME_CLIENT', type, payload);
      }
    }

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [sessionId]);

  function appendLog(source: 'ADMIN' | 'GAME_CLIENT', event: string, payload?: unknown) {
    const newLog: EventLog = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour12: false }),
      source,
      event,
      payload
    };
    setLogs((prev) => [newLog, ...prev.slice(0, 49)]);
  }

  function sendBridgeCommand(action: string, extra: Record<string, unknown> = {}) {
    if (!iframeRef.current?.contentWindow) return;
    const message = {
      type: `ADMIN_${action}`,
      previewSessionId: sessionId,
      blueprintId: gameId,
      ...extra
    };
    iframeRef.current.contentWindow.postMessage(message, '*');
    appendLog('ADMIN', `ADMIN_${action}`, extra);
  }

  function handleSwitchHero(heroId: string) {
    setSelectedHero(heroId);
    sendBridgeCommand('SWITCH_AVATAR', { avatarId: heroId });
  }

  function handleToggleAudio() {
    const next = !audioEnabled;
    setAudioEnabled(next);
    sendBridgeCommand('TOGGLE_AUDIO', { enabled: next });
  }

  function handleAutoWin() {
    sendBridgeCommand('FORCE_AUTO_SOLVE');
  }

  function handleForceWrong() {
    sendBridgeCommand('FORCE_INCORRECT_TRY');
  }

  function handleReloadGame() {
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src;
      appendLog('ADMIN', 'SANDBOX_RELOADED');
    }
  }

  if (loading) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-stone-600 font-medium">Đang khởi tạo Review Canvas Sandbox...</p>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-6 bg-red-50 border border-red-200 rounded-xl text-center space-y-4">
        <div className="text-4xl">⚠️</div>
        <h2 className="text-xl font-bold text-red-800">Không tìm thấy màn chơi</h2>
        <p className="text-sm text-red-700">{error || 'Màn chơi không tồn tại hoặc đã bị xóa.'}</p>
        <Link
          href="/games"
          className="inline-block px-4 py-2 bg-stone-800 text-white rounded-lg text-sm font-semibold hover:bg-stone-900"
        >
          Quay lại Kho Game
        </Link>
      </div>
    );
  }

  const iframeSrc = `${gameClientUrl}/?preview=true&level=${encodeURIComponent(game.blueprint_id)}&previewSessionId=${encodeURIComponent(sessionId)}&avatar=${encodeURIComponent(selectedHero)}`;

  return (
    <div className="space-y-4">
      {/* Top Header Bar */}
      <div className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Link
              href="/games"
              className="text-xs font-semibold text-stone-500 hover:text-stone-800 flex items-center gap-1"
            >
              <span>←</span> Kho Game
            </Link>
            <span className="text-stone-300">|</span>
            <span className="text-xs font-mono font-bold bg-stone-100 text-stone-700 px-2 py-0.5 rounded border border-stone-200">
              {game.blueprint_id} (v{game.version_number})
            </span>
            <span className="text-xs px-2 py-0.5 rounded font-semibold bg-amber-100 text-amber-900 border border-amber-300">
              {game.mechanic_type}
            </span>
            <span className="text-xs px-2 py-0.5 rounded font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              {game.cognitive_label_vi || 'Mức 1 (Chiếc lá)'}
            </span>
          </div>
          <h1 className="text-xl font-black text-amber-950 flex items-center gap-2">
            <span>🎮</span> {game.name_vi}
          </h1>
          <p className="text-xs text-stone-600 line-clamp-1 italic">
            Lời dẫn: &quot;{game.question_prompt_vi}&quot;
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleReloadGame}
            className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-xs font-semibold border border-stone-300 transition flex items-center gap-1.5"
            title="Tải lại Canvas"
          >
            <span>🔄</span> Tải Lại Canvas
          </button>
          <div className="px-3 py-1 bg-amber-50 border border-amber-200 rounded-lg text-[11px] text-amber-900 font-mono">
            Session: <span className="font-bold">{sessionId}</span>
          </div>
        </div>
      </div>

      {/* Main Sandbox Canvas & Debug Side Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        {/* Khung Canvas Game View (3 cols) */}
        <div className="xl:col-span-3 space-y-3">
          <div className="bg-stone-900 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#5C3D2E] relative aspect-[16/9] flex items-center justify-center">
            {/* Iframe Phaser Game */}
            <iframe
              ref={iframeRef}
              src={iframeSrc}
              onLoad={() => setIframeLoaded(true)}
              className="w-full h-full border-0"
              allow="autoplay"
              title={`Phaser Review Sandbox - ${game.blueprint_id}`}
            />

            {!iframeLoaded && (
              <div className="absolute inset-0 bg-stone-900/90 backdrop-blur-sm flex flex-col items-center justify-center text-white gap-3 z-10">
                <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm font-semibold text-amber-200">Đang khởi chạy Phaser Canvas 4.2.1...</p>
                <p className="text-xs text-stone-400">Kết nối port Game Client ({gameClientUrl})</p>
              </div>
            )}
          </div>

          {/* Admin Debug Bar (Thao tác thử nghiệm nhanh) */}
          <div className="bg-amber-900/90 backdrop-blur text-white rounded-xl p-3 shadow-lg flex flex-wrap items-center justify-between gap-3 border border-amber-700">
            {/* Chọn nhân vật */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-200">Bé chơi:</span>
              <div className="flex items-center gap-1.5">
                {HEROES.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => handleSwitchHero(h.id)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition flex items-center gap-1 ${
                      selectedHero === h.id
                        ? 'bg-amber-400 text-stone-950 font-bold shadow'
                        : 'bg-amber-950/60 text-amber-100 hover:bg-amber-800'
                    }`}
                  >
                    <span>{h.icon}</span>
                    <span>{h.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Giả lập hành vi */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handleToggleAudio}
                className={`px-3 py-1 rounded text-xs font-semibold transition flex items-center gap-1 ${
                  audioEnabled ? 'bg-emerald-600 text-white' : 'bg-stone-700 text-stone-300'
                }`}
              >
                <span>{audioEnabled ? '🔊 Bật tiếng' : '🔇 Tắt tiếng'}</span>
              </button>

              <button
                onClick={handleAutoWin}
                className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded text-xs font-bold shadow transition flex items-center gap-1"
                title="Giả lập bé trả lời đúng hoàn hảo để xem pháo hoa"
              >
                <span>🌟</span> Thử Thắng (Auto-Win)
              </button>

              <button
                onClick={handleForceWrong}
                className="px-3 py-1 bg-stone-700 hover:bg-stone-600 text-stone-100 rounded text-xs font-semibold transition flex items-center gap-1"
                title="Giả lập trả lời sai để xem phản ứng Nene & gợi ý"
              >
                <span>❌</span> Thử Sai
              </button>
            </div>
          </div>
        </div>

        {/* Cột Phải: EventBridge Logs & Game Blueprint Payload (1 col) */}
        <div className="space-y-4 flex flex-col h-full">
          {/* Thông báo Sandbox Memory-only */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 text-xs space-y-1">
            <div className="font-bold flex items-center gap-1">
              <span>🛡️</span> Sandbox Memory-Only
            </div>
            <p className="text-[11px] text-blue-800">
              Lượt chơi thử trong Review Canvas hoàn toàn trên RAM tạm, tuyệt đối không ghi dữ liệu điểm vào bảng người chơi thật.
            </p>
          </div>

          {/* EventBridge Console */}
          <div className="bg-stone-900 rounded-xl p-3 border border-stone-800 text-white flex-1 flex flex-col min-h-[300px] shadow-sm">
            <div className="flex items-center justify-between border-b border-stone-800 pb-2 mb-2">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                EventBridge Stream
              </span>
              <button
                onClick={() => setLogs([])}
                className="text-[10px] text-stone-400 hover:text-stone-200"
              >
                Xóa log
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-[11px] pr-1">
              {logs.length === 0 ? (
                <div className="text-stone-500 text-center py-8">Chưa có sự kiện nào...</div>
              ) : (
                logs.map((l) => (
                  <div key={l.id} className="p-1.5 rounded bg-stone-800/80 border border-stone-700/50">
                    <div className="flex items-center justify-between text-[10px] text-stone-400 mb-0.5">
                      <span className={l.source === 'ADMIN' ? 'text-amber-300 font-bold' : 'text-cyan-300 font-bold'}>
                        [{l.source}]
                      </span>
                      <span>{l.timestamp}</span>
                    </div>
                    {Boolean(l.payload) ? (
                      <pre className="text-[10px] text-stone-300 overflow-x-auto mt-1 p-1 bg-stone-950/60 rounded">
                        {JSON.stringify(l.payload, null, 2)}
                      </pre>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Gameplay Payload JSON Preview */}
          <div className="bg-white border border-stone-200 rounded-xl p-3 text-xs space-y-2">
            <div className="font-bold text-stone-800 flex items-center justify-between">
              <span>📋 Gameplay Data Payload</span>
              <span className="text-[10px] font-mono bg-stone-100 px-1.5 py-0.5 rounded text-stone-600">JSON</span>
            </div>
            <pre className="p-2 bg-stone-50 border border-stone-200 rounded text-[11px] font-mono max-h-48 overflow-y-auto text-stone-800">
              {JSON.stringify(game.gameplay_payload, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
