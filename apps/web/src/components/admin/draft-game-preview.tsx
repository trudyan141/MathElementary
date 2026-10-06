"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, Loader2, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { Skeleton } from '@/src/components/ui/skeleton';
import { Notice } from '@/src/components/admin/ui';
import { CONTENT_RUNTIME_REVISION } from '../../../../../packages/shared-types/src/content-runtime';

type DraftBlueprint = {
  levelId: string;
  worldId?: string;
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
  suspended = false,
}: {
  blueprint: DraftBlueprint | null;
  invalid?: boolean;
  suspended?: boolean;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const sessionRef = useRef<PreviewSession | null>(null);
  const [session, setSession] = useState<PreviewSession | null>(null);
  const [adminOrigin, setAdminOrigin] = useState('');
  const [interactive,setInteractive]=useState(false);
  const [ready, setReady] = useState(false);
  const [previewFailed,setPreviewFailed]=useState(false);
  const [running,setRunning]=useState(false),[connectionVersion,setConnectionVersion]=useState(0),[frameVersion,setFrameVersion]=useState(0);
  const requestVersion=useRef(''),requestSerial=useRef(0);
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
        setPreviewFailed(true);setStatus('Phiên bản Admin và Game không khớp; hãy đồng bộ bản triển khai Web và Game.');
        return;
      }
      if (message.type === 'PREVIEW_READY') {
        setReady(true);setConnectionVersion(v=>v+1);
        setStatus('Canvas đã sẵn sàng. Thay đổi ở form sẽ cập nhật tại đây.');
      } else if (message.type === 'PREVIEW_RUNNING'&&message.versionId===requestVersion.current) {
        setRunning(true);setStatus('Đang hiển thị cấu hình hiện tại');
      } else if (message.type === 'PREVIEW_ERROR'&&message.versionId===requestVersion.current) {
        setRunning(false);setPreviewFailed(true);setStatus(message.error || 'Chưa thể dựng Canvas xem trước.');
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
    setCompiledBlueprint(null);setCompileError('');setRunning(false);
    const current=sessionRef.current;if(current)frame.current?.contentWindow?.postMessage({type:'PREVIEW_STOP',sessionId:current.sessionId},current.gameOrigin);
    if (!blueprint || invalid){setStatus('Thông số chưa hợp lệ; sửa form để dựng lại Canvas.');return;}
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
        if(controller.signal.aborted)return;
        if (!result.isValid || !result.blueprint) throw new Error(result.error || 'Thông số chưa hợp lệ.');
        setCompiledBlueprint({...result.blueprint,...(blueprint.worldId?{worldId:blueprint.worldId}:{} )} as DraftBlueprint);
        setCompileError('');
      }).catch((error) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setCompileError(error instanceof Error ? error.message : 'Thông số chưa hợp lệ.');
      });
    }, 160);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [blueprintJson, invalid]);

  useEffect(()=>{if(suspended){setReady(false);setRunning(false);requestVersion.current='';setStatus('Preview tạm dừng trong lúc xem thư viện game.');}},[suspended]);

  useEffect(() => {
    if (suspended || !session || !ready || !compiledBlueprint || session.runtimeRevision !== CONTENT_RUNTIME_REVISION) return;
    const timer = window.setTimeout(() => {
      setRunning(false);setPreviewFailed(false);setStatus('Đang cập nhật khung Canvas…');
      const versionId=`draft-${compiledBlueprint.levelId}-${++requestSerial.current}`;requestVersion.current=versionId;
      frame.current?.contentWindow?.postMessage({
        type: 'PREVIEW_START',
        sessionId: session.sessionId,
        runtimeRevision: CONTENT_RUNTIME_REVISION,
        versionId,
        heroId,
        staticPreview: !interactive,
        blueprint: compiledBlueprint,
      }, session.gameOrigin);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [compiledJson, heroId, ready, session,interactive,suspended,connectionVersion,frameVersion]);

  useEffect(() => {
    if (suspended || !session || ready) return;
    const ping = window.setInterval(() => {
      frame.current?.contentWindow?.postMessage({ type: 'PREVIEW_PING', sessionId: session.sessionId }, session.gameOrigin);
    }, 1000);
    const timeout=window.setTimeout(()=>{setPreviewFailed(true);setStatus('Chưa kết nối được Canvas. Bấm Mở lại Canvas để thử lại.');},15000);
    return () => {window.clearInterval(ping);window.clearTimeout(timeout);};
  }, [ready, session,suspended,frameVersion]);

  useEffect(()=>{if(suspended||!ready||running||previewFailed||!compiledBlueprint)return;const timer=window.setTimeout(()=>{setPreviewFailed(true);setStatus('Canvas chưa dựng xong. Bấm Mở lại Canvas để thử lại.');},25000);return()=>clearTimeout(timer);},[suspended,ready,running,compiledJson,connectionVersion,frameVersion,previewFailed]);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="gap-2 pb-4">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-base"><Eye aria-hidden size={18} /> Xem trước Canvas</CardTitle>
          <Badge variant="secondary">Bản nháp</Badge>
        </div>
        <label className="text-sm flex gap-2"><input type="checkbox" checked={interactive} onChange={e=>setInteractive(e.target.checked)}/>Chơi thử bản nháp ngay trong form (không ghi thưởng)</label>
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
          {session && adminOrigin && !suspended ? (
            <iframe
              ref={frame}
              key={frameVersion}
              onLoad={()=>{setReady(false);setRunning(false);setPreviewFailed(false);}}
              title="Canvas xem trước cấu hình game"
              src={`${session.gameOrigin.replace(/\/$/, '')}/preview.html#${new URLSearchParams({ origin: adminOrigin, session: session.sessionId })}`}
              className="absolute inset-0 size-full border-0"
              tabIndex={-1}
              aria-label="Preview Canvas tĩnh, không nhận thao tác chơi"
              style={{ pointerEvents: interactive&&!suspended&&!invalid&&!compileError&&compiledBlueprint?'auto':'none' }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center gap-2 px-5 text-center text-sm text-slate-200">
              <Loader2 aria-hidden size={18} className="animate-spin" /> {suspended?'Preview tạm dừng khi thư viện mở':'Đang kết nối Canvas…'}
            </div>
          )}
        {!running&&!suspended&&session&&adminOrigin&&<div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-muted px-6"><Skeleton className="h-24 w-40 rounded-xl"/><Skeleton className="h-3 w-60"/><span className="flex items-center gap-2 text-sm text-muted-foreground">{!previewFailed&&<Loader2 className="size-4 animate-spin" aria-hidden/>}{status}</span></div>}
        </div>
        <div className="flex items-center justify-between gap-3"><p aria-live="polite" className="text-xs text-muted-foreground">{status}</p><Button type="button" size="sm" variant="outline" disabled={suspended} onClick={()=>{requestVersion.current='';setReady(false);setRunning(false);setPreviewFailed(false);setFrameVersion(v=>v+1);setStatus('Đang mở lại Canvas…');}}><RotateCcw data-icon="inline-start"/>Mở lại Canvas</Button></div>
        <p className="text-xs text-muted-foreground">Chế độ xem chỉ dựng hình: không lưu tiến trình, không ghi đáp án và không xuất bản game.</p>
      </CardContent>
    </Card>
  );
}
