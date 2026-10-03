"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Notice } from '@/src/components/admin/ui';
import { CONTENT_RUNTIME_REVISION } from '../../../../../packages/shared-types/src/content-runtime';

type DraftBlueprint = {
  levelId: string;
  mechanicType: string;
  gameplayData: Record<string, unknown>;
  questionPromptVi: string;
  nameVi: string;
};

type PreviewSession = {
  sessionId: string;
  gameOrigin: string;
  runtimeRevision: string;
};

export function DraftGamePreview({
  blueprint,
  invalid = false,
}: {
  blueprint: DraftBlueprint | null;
  invalid?: boolean;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const sessionRef = useRef<PreviewSession | null>(null);
  const [session, setSession] = useState<PreviewSession | null>(null);
  const [adminOrigin, setAdminOrigin] = useState('');
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('Đang kết nối Canvas xem trước…');
  const [bootstrapError, setBootstrapError] = useState('');
  const [compileError, setCompileError] = useState('');
  const [compiledBlueprint, setCompiledBlueprint] = useState<DraftBlueprint | null>(null);
  const [heroId, setHeroId] = useState('chibi_bo_superman');
  const blueprintJson = useMemo(() => JSON.stringify(blueprint), [blueprint]);
  const compiledJson = useMemo(() => JSON.stringify(compiledBlueprint), [compiledBlueprint]);

  useEffect(() => {
    let active = true;
    setAdminOrigin(window.location.origin);
    const receive = (event: MessageEvent) => {
      const message = event.data;
      if (
        !sessionRef.current ||
        event.source !== frame.current?.contentWindow ||
        event.origin !== sessionRef.current.gameOrigin ||
        message?.sessionId !== sessionRef.current.sessionId
      ) return;
      if (message.runtimeRevision !== CONTENT_RUNTIME_REVISION) {
        setStatus('Phiên bản Admin và Game không khớp; hãy đồng bộ bản triển khai Web và Game.');
        return;
      }
      if (message.type === 'PREVIEW_READY') {
        setReady(true);
        setStatus('Canvas đã sẵn sàng. Thay đổi ở form sẽ cập nhật tại đây.');
      } else if (message.type === 'PREVIEW_RUNNING') {
        setStatus('Đang hiển thị cấu hình hiện tại');
      } else if (message.type === 'PREVIEW_ERROR') {
        setStatus(message.error || 'Chưa thể dựng Canvas xem trước.');
      }
    };
    window.addEventListener('message', receive);
    void fetch('/api/admin/games/preview-config', { credentials: 'include', cache: 'no-store' })
      .then(async (response) => {
        const body = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
        return body as PreviewSession;
      })
      .then((value) => { if (active) { sessionRef.current = value; setSession(value); } })
      .catch((error) => {
        if (active) setBootstrapError(error instanceof Error && error.message === 'GAME_ORIGIN is not configured'
          ? 'Chưa cấu hình địa chỉ Game cho môi trường Admin.'
          : error instanceof Error ? error.message : 'Không mở được Canvas xem trước.');
      });
    return () => {
      active = false;
      window.removeEventListener('message', receive);
      const current = sessionRef.current;
      if (current) frame.current?.contentWindow?.postMessage({ type: 'PREVIEW_STOP', sessionId: current.sessionId }, current.gameOrigin);
    };
  }, []);

  useEffect(() => {
    if (!blueprint || invalid) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setStatus('Đang kiểm tra và dựng cấu hình mới…');
      void fetch('/api/admin/games/validate', {
        method: 'POST',
        credentials: 'include',
        cache: 'no-store',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: blueprintJson,
      }).then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
        if (!result.isValid || !result.blueprint) throw new Error(result.error || 'Thông số chưa hợp lệ.');
        setCompiledBlueprint(result.blueprint as DraftBlueprint);
        setCompileError('');
      }).catch((error) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setCompileError(error instanceof Error ? error.message : 'Thông số chưa hợp lệ.');
      });
    }, 160);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [blueprintJson, invalid]);

  useEffect(() => {
    if (!session || !ready || !compiledBlueprint || session.runtimeRevision !== CONTENT_RUNTIME_REVISION) return;
    const timer = window.setTimeout(() => {
      setStatus('Đang cập nhật khung Canvas…');
      frame.current?.contentWindow?.postMessage({
        type: 'PREVIEW_START',
        sessionId: session.sessionId,
        runtimeRevision: CONTENT_RUNTIME_REVISION,
        versionId: `draft-${compiledBlueprint.levelId}`,
        heroId,
        staticPreview: true,
        blueprint: compiledBlueprint,
      }, session.gameOrigin);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [compiledJson, heroId, ready, session]);

  useEffect(() => {
    if (!session || ready) return;
    const ping = window.setInterval(() => {
      frame.current?.contentWindow?.postMessage({ type: 'PREVIEW_PING', sessionId: session.sessionId }, session.gameOrigin);
    }, 1000);
    return () => window.clearInterval(ping);
  }, [ready, session]);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="gap-2 pb-4">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-base"><Eye aria-hidden size={18} /> Xem trước Canvas</CardTitle>
          <Badge variant="secondary">Bản nháp</Badge>
        </div>
        <CardDescription>Khung này dùng cùng Phaser runtime với game. Thay đổi sẽ cập nhật tự động, không cần lưu.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <label className="flex items-center gap-3 text-sm font-medium">
          Nhân vật mẫu
          <select aria-label="Nhân vật dùng trong preview Admin" value={heroId} onChange={(event) => setHeroId(event.target.value)} className="min-w-32 rounded-lg border border-input bg-background px-3 py-2 text-sm">
            <option value="chibi_bo_superman">Bo</option>
            <option value="chibi_miu_cat">Miu</option>
            <option value="chibi_dino">Dino</option>
          </select>
        </label>
        {bootstrapError ? <Notice tone="error">Không mở được preview: {bootstrapError}</Notice> : null}
        {invalid || compileError ? <Notice tone="warning">{compileError || 'Thông số đang nhập chưa hợp lệ.'} Canvas giữ cấu hình hợp lệ gần nhất.</Notice> : null}
        <div className="relative aspect-[16/10] min-h-[260px] overflow-hidden rounded-xl border border-border bg-slate-950">
          {session && adminOrigin ? (
            <iframe
              ref={frame}
              title="Canvas xem trước cấu hình game"
              src={`${session.gameOrigin.replace(/\/$/, '')}/preview.html#${new URLSearchParams({ origin: adminOrigin, session: session.sessionId })}`}
              className="absolute inset-0 size-full border-0"
              tabIndex={-1}
              aria-label="Preview Canvas tĩnh, không nhận thao tác chơi"
              style={{ pointerEvents: 'none' }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center gap-2 px-5 text-center text-sm text-slate-200">
              <Loader2 aria-hidden size={18} className="animate-spin" /> Đang kết nối Canvas…
            </div>
          )}
        </div>
        <p aria-live="polite" className="text-xs text-muted-foreground">{status}</p>
        <p className="text-xs text-muted-foreground">Chế độ xem chỉ dựng hình: không lưu tiến trình, không ghi đáp án và không xuất bản game.</p>
      </CardContent>
    </Card>
  );
}
