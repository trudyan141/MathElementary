"use client";
import { Button } from "@/src/components/ui/button";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Gamepad2, ArrowLeft, Loader2 } from "lucide-react";
import {
  useAdminQuery,
  AdminQueryError,
  useAdminMutation,
  AdminHttpError,
} from "@/src/lib/admin-query";
import {
  PageHeader,
  Notice,
  LoadingSkeleton,
  StatusBadge,
} from "@/src/components/admin/ui";
import { CONTENT_RUNTIME_REVISION } from "../../../../../../../../packages/shared-types/src/content-runtime";
import { PRACTICE_MECHANICS } from "../../../../../../../../packages/shared-types/src/practice";
type Version = {
  gradeLevel: number;
  versionId: string;
  versionNumber: number;
  nameVi: string;
  questionPromptVi: string;
  targetSkillId: string;
  topic: string;
  topicNumber: number;
  gameplayData: Record<string, unknown>;
};
type Detail = {
  blueprint: {
    blueprintId: string;
    activeVersionId: string;
    regionId: string;
    status: string;
  };
  versions: Version[];
};
export default function GamePreview() {
  const { id } = useParams<{ id: string }>(),
    query = useAdminQuery<Detail>(`/api/admin/games/${encodeURIComponent(id)}`),
    write = useAdminMutation();
  const curriculum = useAdminQuery<{
    curriculumNodes: {
      node_id: string;
      region_id: string;
      grade_level: number;
      skill_name_vi: string;
      topic_name_vi: string;
      is_verified: boolean;
    }[];
  }>("/api/admin/curriculum");
  const [nodeId, setNodeId] = useState("");
  const frame = useRef<HTMLIFrameElement>(null);
  const [bossRounds,setBossRounds]=useState<unknown>();
  const [practiceSeed,setPracticeSeed]=useState<number|undefined>();
  const [selected, setSelected] = useState(""),
    [hero, setHero] = useState("chibi_bo_superman"),
    [session, setSession] = useState<any>(),
    [status, setStatus] = useState(""),
    [answers, setAnswers] = useState<Record<string, string | number>>(),
    [error, setError] = useState(""),
    [accepted, setAccepted] = useState(false),
    [errorCode, setErrorCode] = useState("");
  const version =
    query.data?.versions.find(
      (v) =>
        v.versionId === (selected || query.data?.blueprint.activeVersionId),
    ) || query.data?.versions[0];
  useEffect(() => {
    if (!session) return;
    let running = false,
      sentStart = false;
    const timeout = setTimeout(() => {
      if (!running) {
        setStatus("");
        setError(
          "Trò chơi chưa phản hồi. Kiểm tra server Game và khởi động lại.",
        );
      }
    }, 20_000);
    const receive = (event: MessageEvent) => {
      const b = event.data;
      if (
        event.source !== frame.current?.contentWindow ||
        event.origin !== session.gameOrigin ||
        b?.sessionId !== session.sessionId ||
        b.runtimeRevision !== CONTENT_RUNTIME_REVISION
      )
        return;
      if (b.type === "PREVIEW_READY") {
        if (sentStart) return;
        sentStart = true;
        frame.current?.contentWindow?.postMessage(
          {
            type: "PREVIEW_START",
            sessionId: session.sessionId,
            versionId: session.versionId,
            contentHash: session.contentHash,
            runtimeRevision: session.runtimeRevision,
            blueprint: session.blueprint,
            authoringReviewPool:session.authoringReviewPool,
            heroId: hero,
            practiceSeed,
          },
          session.gameOrigin,
        );
      } else if (b.versionId !== session.versionId) return;
      else if (b.type === "PREVIEW_RUNNING") {
        running = true;
        setStatus("Canvas đang chạy — dữ liệu người chơi tách biệt.");
        setError("");
      } else if (
        b.type === "PREVIEW_COMPLETE" &&
        b.contentHash === session.contentHash
      ) {
        if(b.practiceSeed!==practiceSeed)return;
        setAnswers(b.answers);setBossRounds(b.bossRounds);
        setStatus(
          session.authoringReviewOnly?"Đã review boss bằng revision nháp Admin. Để xác nhận xuất bản, cần 10 nguồn đã publish và chơi thử lại.":practiceSeed===undefined?"Đã hoàn thành lượt thử. Kiểm tra kết quả rồi xác nhận phiên bản.":"Đã thử biến thể chơi mới. Khởi động lại bài gốc để xác nhận phiên bản.",
        );
      } else if (b.type === "PREVIEW_ERROR" || b.type === "PREVIEW_CLOSED") {
        clearTimeout(timeout);
        setStatus("");
        setAnswers(undefined);setBossRounds(undefined);
        setAccepted(false);
        setError(b.error || "Đã đóng lượt thử");
      }
    };
    window.addEventListener("message", receive);
    frame.current?.contentWindow?.postMessage(
      { type: "PREVIEW_PING", sessionId: session.sessionId },
      session.gameOrigin,
    );
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
      frame.current?.contentWindow?.postMessage(
        { type: "PREVIEW_STOP", sessionId: session.sessionId },
        session.gameOrigin,
      );
    };
  }, [session, hero, practiceSeed]);
  async function start() {
    if (!version) return;
    setError("");
    setErrorCode("");
    setSession(undefined);
    setPracticeSeed(undefined);
    setAnswers(undefined);setBossRounds(undefined);
    setAccepted(false);
    setStatus("Đang kết nối Canvas…");
    try {
      const r = await write.mutateAsync({
        url: `/api/admin/games/${id}/preview`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "start",
            versionId: version.versionId,
          }),
        },
      });
      setSession(await r.json());
    } catch (e) {
      setStatus("");
      setError((e as Error).message);
      setErrorCode(e instanceof AdminHttpError ? e.code || "" : "");
    }
  }
  async function accept() {
    if(practiceSeed!==undefined||!session||!answers||session.authoringReviewOnly)return;
    try {
      await write.mutateAsync({
        url: `/api/admin/games/${id}/preview`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "accept",
            versionId: session.versionId,
            sessionId: session.sessionId,
            previewToken: session.previewToken,
            runtimeRevision: CONTENT_RUNTIME_REVISION,
            answers,
            bossRounds,
          }),
        },
      });
      setAccepted(true);
      setStatus("Đã xác nhận chơi thử đúng phiên bản.");
    } catch (e) {
      setStatus("");
      setError((e as Error).message);
      setErrorCode(e instanceof AdminHttpError ? e.code || "" : "");
    }
  }
  async function attachGoal() {
    if (!version || !nodeId) return;
    setError("");
    setErrorCode("");
    try {
      const r = await write.mutateAsync({
        url: `/api/admin/games/${id}`,
        init: {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            versionId: version.versionId,
            curriculumNodeId: nodeId,
          }),
        },
      });
      const b = await r.json();
      setSelected(b.versionId);
      setSession(undefined);
      setAnswers(undefined);setBossRounds(undefined);
      setAccepted(false);
      setNodeId("");
      setStatus(
        "Đã tạo phiên bản nháp mới với mục tiêu học tập. Chơi thử lại phiên bản này trước khi xuất bản.",
      );
      await query.refetch();
    } catch (e) {
      setStatus("");
      setError((e as Error).message);
      setErrorCode(e instanceof AdminHttpError ? e.code || "" : "");
    }
  }
  async function publish() {
    try {
      await write.mutateAsync({
        url: `/api/admin/games/${id}/visibility`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "published" }),
        },
      });
      setStatus("Đã xuất bản.");
      query.refetch();
    } catch (e) {
      setStatus("");
      setError((e as Error).message);
      setErrorCode(e instanceof AdminHttpError ? e.code || "" : "");
    }
  }
  return (
    <div className="space-y-6">
      <PageHeader
        title={version?.nameVi || "Chơi thử game"}
        description="Cùng runtime Phaser, đúng phiên bản; sandbox không lưu tiến độ, điểm hoặc hồ sơ người chơi."
        icon={Gamepad2}
        actions={
          <Link href="/games" className="admin-btn">
            <ArrowLeft size={16} />
            Kho game
          </Link>
        }
      />
      <AdminQueryError query={query} />
      {query.isPending ? (
        <LoadingSkeleton />
      ) : (
        version && (
          <>
            <div className="admin-card flex flex-wrap items-end gap-4">
              <label>
                Phiên bản
                <select
                  value={version.versionId}
                  onChange={(e) => {
                    setSelected(e.target.value);
                    setSession(undefined);
                    setAccepted(false);
                    setAnswers(undefined);setBossRounds(undefined);
                  }}
                >
                  {query.data?.versions.map((v) => (
                    <option key={v.versionId} value={v.versionId}>
                      v{v.versionNumber} — {v.nameVi}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Nhân vật
                <select
                  disabled={!!session}
                  value={hero}
                  onChange={(e) => setHero(e.target.value)}
                >
                  <option value="chibi_bo_superman">Bo</option>
                  <option value="chibi_miu_cat">Miu</option>
                  <option value="chibi_dino">Dino</option>
                </select>
              </label>
              <StatusBadge status={query.data!.blueprint.status} />
              <Button
                variant="outline"
                disabled={write.isPending}
                onClick={start}
              >
                {write.isPending && (
                  <Loader2 size={16} className="animate-spin" />
                )}
                Chơi thử / Khởi động lại
              </Button>
              {PRACTICE_MECHANICS.includes(session?.blueprint?.mechanicType||'') && <Button variant="outline" disabled={!answers||write.isPending} onClick={()=>{
                let next=crypto.getRandomValues(new Uint32Array(1))[0];if(next===practiceSeed)next=(next+1)>>>0;
                setAnswers(undefined);setBossRounds(undefined);setAccepted(false);setError('');setStatus('Đang mở biến thể chơi mới…');setPracticeSeed(next);
              }}>Chơi mới — thử biến thể</Button>}
              <Button
                variant="outline"
                disabled={!answers || practiceSeed!==undefined || write.isPending || accepted || session?.authoringReviewOnly}
                onClick={accept}
              >
                Xác nhận phiên bản
              </Button>
              <Button
                variant="default"
                disabled={
                  !accepted ||
                  write.isPending ||
                  version.versionId !== query.data?.blueprint.activeVersionId
                }
                onClick={publish}
              >
                Xuất bản
              </Button>
            </div>
            <section className="admin-card space-y-3">
              <h2>Mục tiêu học tập</h2>
              <p className="text-sm text-muted-foreground">
                {version.targetSkillId === "unmapped" || !version.topicNumber
                  ? "Chưa gắn mục tiêu. Game vẫn chơi thử được; chọn mục tiêu đã đối chiếu trước khi xuất bản."
                  : `Chủ đề đang gắn: ${version.topic}`}
              </p>
              <details>
                <summary className="cursor-pointer font-semibold text-brand">
                  Bổ sung hoặc đổi mục tiêu
                </summary>
                <p className="my-3 text-sm text-muted-foreground">
                  Chọn kỹ năng bằng tên. Hệ thống tạo phiên bản nháp mới để giữ
                  nguyên nội dung và bằng chứng của phiên bản cũ; cần chơi thử
                  lại trước khi xuất bản.
                </p>
                <div className="flex flex-wrap items-end gap-3">
                  <label className="flex-1">
                    Kỹ năng bé luyện
                    <select
                      value={nodeId}
                      onChange={(e) => setNodeId(e.target.value)}
                    >
                      <option value="">Chọn mục tiêu…</option>
                      {curriculum.data?.curriculumNodes
                        .filter(
                          (n) =>
                            n.region_id === query.data?.blueprint.regionId &&
                            n.grade_level === version?.gradeLevel,
                        )
                        .map((n) => (
                          <option key={n.node_id} value={n.node_id}>
                            {n.skill_name_vi} · {n.topic_name_vi}
                            {n.is_verified ? "" : " — chưa đối chiếu"}
                          </option>
                        ))}
                    </select>
                  </label>
                  <Button
                    variant="outline"
                    disabled={
                      !nodeId ||
                      write.isPending ||
                      version.versionId !==
                        query.data?.blueprint.activeVersionId
                    }
                    onClick={attachGoal}
                  >
                    Lưu vào phiên bản mới
                  </Button>
                </div>
                <AdminQueryError query={curriculum} />
              </details>
            </section>
            <div className="admin-card space-y-4">
              {error && (
                <Notice tone="error">
                  {error}
                </Notice>
              )}
              {status && (
                <Notice tone={accepted ? "success" : "neutral"}>
                  {status}
                </Notice>
              )}
              <div className="aspect-video">
                {session ? (
                  <iframe
                    key={session.sessionId}
                    ref={frame}
                    onLoad={() =>
                      frame.current?.contentWindow?.postMessage(
                        { type: "PREVIEW_PING", sessionId: session.sessionId },
                        session.gameOrigin,
                      )
                    }
                    onError={() => {
                      setStatus("");
                      setError(
                        "Không tải được trang Game. Kiểm tra game server rồi khởi động lại.",
                      );
                    }}
                    title="Canvas sandbox"
                    sandbox="allow-scripts allow-same-origin"
                    allow="autoplay"
                    className="h-full w-full border-0"
                    src={`${session.gameOrigin}/preview.html#${new URLSearchParams({ origin: location.origin, session: session.sessionId })}`}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-muted">
                    {write.isPending
                      ? "Đang lấy nội dung chơi thử…"
                      : error
                        ? "Chưa mở được game. Xem thông báo ngay phía trên."
                        : "Chọn phiên bản và nhấn Chơi thử."}
                  </div>
                )}
              </div>
              <p className="mt-4">{version.questionPromptVi}</p>
            </div>
          </>
        )
      )}
    </div>
  );
}
