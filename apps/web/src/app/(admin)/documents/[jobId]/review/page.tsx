"use client";
import {CategoryFields} from '@/src/components/admin/category-fields';
import {defaultCategories,validateCategories,categoryPrompt,categoryPayload} from '@/src/lib/category-builder';
import {LifeShapeFields} from '@/src/components/admin/life-shape-fields';
import {MatchGroupsFields} from '@/src/components/admin/match-groups-fields';
import {defaultMatchGroups,validateMatchGroups,matchGroupsPrompt} from '../../../../../../../../packages/shared-types/src/match-groups';
import {PictureSumsFields} from '@/src/components/admin/picture-sums-fields';
import {defaultPictureSums,validatePictureSums,pictureSumsPrompt} from '../../../../../../../../packages/shared-types/src/picture-sums';
import {defaultLife,validateLife,lifePrompt,lifePayload} from '@/src/lib/life-shape-builder';
import {CompositeFields} from '@/src/components/admin/composite-fields';
import {defaultComposite,validateComposite,compositePrompt,compositePayload} from '@/src/lib/composite-builder';
import {ExtremeFields} from '@/src/components/admin/extreme-fields';
import {isExtremeTemplate,extremeForTemplate,defaultExtreme,extractExtreme,extremePayload} from '@/src/lib/extreme-builder';
import { Button } from "@/src/components/ui/button";
import { AdminIcon } from "@/src/components/admin/icon";

import {
  FixtureNotice,
  Modal,
  Notice,
  StatusBadge,
} from "@/src/components/admin/ui";
import { useUnsavedChanges } from "@/src/components/admin/use-unsaved-changes";
import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAdminQuery, useAdminMutation } from "@/src/lib/admin-query";
import {
  GAME_TEMPLATES,
  DEFAULT_BUILDER_VALUES,
  type BuilderValues,
  inferTemplateId,
  extractBuilderValues,
  builderPayload,
  parseMathQuestionHeuristic,isCategoryQuestion,isLifeShapeQuestion,
} from "@/src/lib/game-builder";
import { Sliders, Code2, MapPin, CheckCircle2 } from "lucide-react";

interface QuestionItem {
  question_id: string;
  job_id: string;
  page_index: number;
  bounding_box: { x?: number; y?: number; width?: number; height?: number };
  raw_question_vi: string;
  confidence_score: number;
  suggested_mechanic: string;
  suggested_cognitive_level: number;
  extracted_payload: {
    nenePromptVi?: string;
    gameplayData?: Record<string, unknown>;
    targetSkillId?: string;
    topicNumber?: number;
    topic?: string;
    regionId?: string;
  };
  validation_result: {
    isValid?: boolean;
    calculation?: string;
    expectedAnswer?: unknown;
  };
  disposition: "pending" | "approved" | "approved_hidden" | "discarded";
  blueprint_id?: string;
}

interface IngestionJob {
  job_id: string;
  original_filename: string;
  status: string;
  cleanup_status: string;
  confidence_avg: number;
  created_at: string;
  page_count?: number;
  synthetic?: boolean;
  file_type?: string;
  error_code?: string;
}

export default function DocumentReviewPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = (params?.jobId as string) || "";

  const [job, setJob] = useState<IngestionJob | null>(null);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Modal finalize 16D
  const [showFinalizeModal, setShowFinalizeModal] = useState(false);
  const [finalizing, setFinalizing] = useState(false);
  const [finalizeResult, setFinalizeResult] = useState<{
    success: boolean;
    createdCount?: number;
  } | null>(null);

  // Form edit current question
  const [extreme,setExtreme]=useState(defaultExtreme);
  const [composite,setComposite]=useState(defaultComposite);
  const [lifeShapes,setLifeShapes]=useState(defaultLife);
  const [categories,setCategories]=useState(defaultCategories);
  const [templateId, setTemplateId] = useState<string>("addition");
  const [builderValues, setBuilderValues] = useState<BuilderValues>(DEFAULT_BUILDER_VALUES);
  const [showRawJson, setShowRawJson] = useState(false);
  const [editRegion, setEditRegion] = useState("number_forest");
  const [selectedNodeId, setSelectedNodeId] = useState<string>("");

  const [editJson, setEditJson] = useState("{}");
  const [matchGroups,setMatchGroups]=useState(defaultMatchGroups);
  const [pictureSums,setPictureSums]=useState(defaultPictureSums);
  const [editSkill, setEditSkill] = useState("");
  const [editTopic, setEditTopic] = useState(1);
  const [editPrompt, setEditPrompt] = useState("");
  const [editMechanic, setEditMechanic] = useState("drag_drop");
  const [editCognitive, setEditCognitive] = useState(1);
  const [actionError, setActionError] = useState("");
  const [dirty, setDirty] = useState(false);
  useUnsavedChanges(dirty);
  const [savingItem, setSavingItem] = useState(false);
  const [tabFilter, setTabFilter] = useState<"all" | "pending" | "approved">("all");
  const [batchApproving, setBatchApproving] = useState(false);

  const curriculum = useAdminQuery<{
    regions: Array<{ region_id: string; name_vi: string; grade_level: number }>;
    curriculumNodes: Array<{
      node_id: string;
      region_id: string;
      grade_level: number;
      topic_number: number;
      topic_name_vi: string;
      target_skill_id: string;
      skill_name_vi: string;
      is_verified: boolean;
    }>;
  }>("/api/admin/curriculum", 300_000);

  const query = useAdminQuery<{ job: IngestionJob; questions: QuestionItem[] }>(
    `/api/admin/documents/${jobId}`,
  );
  const loading =
    query.isPending || (Boolean(query.data) && job?.job_id !== jobId);
  const error = query.isError
    ? "Không thể nạp dữ liệu câu hỏi từ tác vụ."
    : null;
  const initializedJob = useRef<string>();
  const currentJob = useRef(jobId);
  currentJob.current = jobId;
  const write = useAdminMutation();
  // Initialize once per job. Revalidation must not replace an unsaved review form.
  useEffect(() => {
    if (!query.data || initializedJob.current === jobId) return;
    initializedJob.current = jobId;
    setSavingItem(false);
    setFinalizing(false);
    setShowFinalizeModal(false);
    setFinalizeResult(null);
    setJob(query.data.job);
    const qList = (query.data.questions || []).map((q: any) => ({
      ...q,
      bounding_box:
        typeof q.bounding_box === "string"
          ? JSON.parse(q.bounding_box)
          : q.bounding_box,
      extracted_payload:
        typeof q.extracted_payload === "string"
          ? JSON.parse(q.extracted_payload)
          : q.extracted_payload,
      validation_result:
        typeof q.validation_result === "string"
          ? JSON.parse(q.validation_result)
          : q.validation_result,
    }));
    setQuestions(qList);
    setCurrentIndex(0);
    if (qList.length) initEditState(qList[0]);
  }, [jobId, query.data]);

  function initEditState(item: QuestionItem) {
    setDirty(false);
    setShowRawJson(false);
    const rawText = item.raw_question_vi || "";
    const promptText = item.extracted_payload?.nenePromptVi || rawText;
    setEditPrompt(promptText);
    setEditCognitive(item.suggested_cognitive_level || 1);

    const heuristic = parseMathQuestionHeuristic(rawText);
    const existingPayload =
      item.extracted_payload?.gameplayData &&
      Object.keys(item.extracted_payload.gameplayData).length > 0
        ? item.extracted_payload.gameplayData
        : null;

    let activeTid = "addition";
    let activeValues = { ...DEFAULT_BUILDER_VALUES };
    let initialSkill = item.extracted_payload?.targetSkillId || "";
    let initialTopic = item.extracted_payload?.topicNumber || 1;

    if (existingPayload) {
      activeTid = inferTemplateId(item.suggested_mechanic, existingPayload);
      activeValues = extractBuilderValues(activeTid, existingPayload);
    } else if (heuristic) {
      activeTid = heuristic.templateId;
      activeValues = { ...DEFAULT_BUILDER_VALUES, ...heuristic.values };
      if (!initialSkill) initialSkill = heuristic.targetSkillId;
      if (!item.extracted_payload?.topicNumber) initialTopic = heuristic.topicNumber;
    } else if (isLifeShapeQuestion(rawText)) {
      activeTid='life-shapes';
    } else if (isCategoryQuestion(rawText)) {
      activeTid='categories';
    } else if (/(?:lớn|nhiều|bé|nhỏ|ít) nhất/i.test(rawText)) {
      // An image without readable quantities is not a default counting exercise.
      activeTid = /(?:bé|nhỏ|ít) nhất/i.test(rawText)?'smallest':'largest';
    } else if (/(?:tam giác|ngũ giác|hình vuông|hình chữ nhật)/i.test(rawText)&&/(?:đếm|bao nhiêu|trong (?:hình|sơ đồ)|hình ghép)/i.test(rawText)) {
      activeTid='composite';
    } else {
      activeTid = inferTemplateId(item.suggested_mechanic || "tap_count", {});
      activeValues = { ...DEFAULT_BUILDER_VALUES };
    }

    setActionError("");
    let invalidExtreme=false;
    let nextExtreme=extremeForTemplate(activeTid);
    if(isExtremeTemplate(activeTid)){try{nextExtreme=extractExtreme(existingPayload||heuristic?.gameplayData||{});}catch(e){invalidExtreme=true;setShowRawJson(true);setActionError((e as Error).message);}}
    let nextCategories=defaultCategories();
    if(activeTid==='categories'){try{nextCategories=validateCategories(existingPayload||heuristic?.gameplayData||{});}catch(e){invalidExtreme=true;setShowRawJson(true);setActionError((e as Error).message);}}
    setCategories(nextCategories);
    let nextMatchGroups=defaultMatchGroups();
    if(activeTid==='match-groups'){try{nextMatchGroups=validateMatchGroups(existingPayload||heuristic?.gameplayData||{});}catch(e){invalidExtreme=true;setShowRawJson(true);setActionError((e as Error).message);}}
    setMatchGroups(nextMatchGroups);
    let nextPictureSums=defaultPictureSums();
    if(activeTid==='picture-sums'){try{nextPictureSums=validatePictureSums(existingPayload||heuristic?.gameplayData||{});}catch(e){invalidExtreme=true;setShowRawJson(true);setActionError((e as Error).message);}}
    setPictureSums(nextPictureSums);
    let nextLife=defaultLife();
    if(activeTid==='life-shapes'){try{nextLife=validateLife(existingPayload||heuristic?.gameplayData||{});}catch(e){invalidExtreme=true;setShowRawJson(true);setActionError((e as Error).message);}}
    setLifeShapes(nextLife);
    let nextComposite=defaultComposite();
    if(activeTid==='composite'){try{nextComposite=validateComposite(existingPayload||{});}catch(e){invalidExtreme=true;setShowRawJson(true);setActionError((e as Error).message);}}
    setComposite(nextComposite);
    setExtreme(nextExtreme);
    setTemplateId(activeTid);
    setBuilderValues(activeValues);
    setEditSkill(initialSkill);
    setEditTopic(initialTopic);

    const templateDef =
      GAME_TEMPLATES.find((t) => t.id === activeTid) || GAME_TEMPLATES[0];
    setEditMechanic(templateDef.mechanic);

    let compiledPayload: Record<string, unknown> = {};
    try {
      compiledPayload = invalidExtreme?(existingPayload||{}):activeTid==='categories'?categoryPayload(nextCategories):activeTid==='match-groups'?validateMatchGroups(nextMatchGroups):activeTid==='picture-sums'?validatePictureSums(nextPictureSums):activeTid==='life-shapes'?lifePayload(nextLife):activeTid==='composite'?compositePayload(nextComposite):builderPayload(activeTid, activeValues,nextExtreme);
    } catch {
      compiledPayload = existingPayload || {};
    }
    setEditJson(JSON.stringify(compiledPayload, null, 2));

    if (curriculum.data?.curriculumNodes) {
      const matchNode = curriculum.data.curriculumNodes.find(
        (n) =>
          n.target_skill_id === initialSkill &&
          (initialTopic ? n.topic_number === initialTopic : true)
      );
      if (matchNode) {
        setSelectedNodeId(matchNode.node_id);
        setEditRegion(matchNode.region_id);
      } else {
        setSelectedNodeId("");
        setEditRegion(item.extracted_payload?.regionId || "number_forest");
      }
    }
  }

  function updateBuilderValue(field: keyof BuilderValues, val: any) {
    const nextValues = { ...builderValues, [field]: val };
    setBuilderValues(nextValues);
    setDirty(true);
    try {
      const nextPayload = builderPayload(templateId, nextValues);
      setEditJson(JSON.stringify(nextPayload, null, 2));
    } catch {}
  }

  function handleSelectTemplate(newTid: string) {
    const tpl = GAME_TEMPLATES.find((t) => t.id === newTid) || GAME_TEMPLATES[0];
    setTemplateId(newTid);
    setEditMechanic(tpl.mechanic);
    setDirty(true);
    try {
      const nextExtreme={...extreme,target:extremeForTemplate(newTid).target};
      if(isExtremeTemplate(newTid))setExtreme(nextExtreme);
      const nextPayload = newTid==='categories'?categoryPayload(categories):newTid==='life-shapes'?lifePayload(lifeShapes):newTid==='composite'?compositePayload(composite):builderPayload(newTid, builderValues,nextExtreme);
      setEditJson(JSON.stringify(nextPayload, null, 2));
    } catch {}
  }

  function handleSelectQuestion(index: number) {
    if (
      savingItem ||
      (dirty && !window.confirm("Bỏ thay đổi chưa lưu của câu hiện tại?"))
    )
      return;
    setCurrentIndex(index);
    if (questions[index]) {
      initEditState(questions[index]);
    }
  }

  async function handleSetDisposition(
    newDisposition: "pending" | "approved" | "approved_hidden" | "discarded",
  ) {
    const currentQ = questions[currentIndex];
    if (!currentQ || savingItem || job?.status === "finalized") return;
    setActionError("");

    setSavingItem(true);
    try {
      const payload = {
        disposition: newDisposition,
        rawQuestionVi: currentQ.raw_question_vi,
        suggestedMechanic: editMechanic,
        suggestedCognitiveLevel: Number(editCognitive),
        regionId: editRegion,
        extractedPayload: {
          ...currentQ.extracted_payload,
          nenePromptVi: editPrompt.trim() || (templateId==='match-groups'?matchGroupsPrompt(matchGroups):templateId==='picture-sums'?pictureSumsPrompt():editPrompt),
          gameplayData: templateId==='match-groups'&&!showRawJson?validateMatchGroups(matchGroups):templateId==='picture-sums'&&!showRawJson?validatePictureSums(pictureSums):templateId==='life-shapes'&&!showRawJson?lifePayload(lifeShapes):templateId==='categories'&&!showRawJson?categoryPayload(categories):templateId==='composite'&&!showRawJson?compositePayload(composite):isExtremeTemplate(templateId)&&!showRawJson?extremePayload(extreme):JSON.parse(editJson),
          targetSkillId: editSkill,
          topicNumber: editTopic,
          regionId: editRegion,
        },
        validationResult: currentQ.validation_result,
      };

      const res = await write.mutateAsync({
        url: `/api/admin/documents/${jobId}/questions/${currentQ.question_id}`,
        init: {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      });

      if (!res.ok) throw new Error("Cập nhật trạng thái câu hỏi thất bại");

      if (currentJob.current !== jobId) return;
      const saved = await res.json();
      // Update state local
      const updatedList = [...questions];
      updatedList[currentIndex] = {
        ...currentQ,
        blueprint_id: saved.blueprintId,
        disposition: newDisposition,
        suggested_mechanic: editMechanic,
        suggested_cognitive_level: Number(editCognitive),
        extracted_payload: payload.extractedPayload,
      };
      setDirty(false);
      setQuestions(updatedList);
      query.setData((old) => (old ? { ...old, questions: updatedList } : old));

      // Tự động nhảy sang câu kế tiếp nếu còn câu pending
      if (newDisposition !== "pending" && currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        initEditState(updatedList[currentIndex + 1]);
      }
    } catch (err: unknown) {
      if (currentJob.current === jobId)
        setActionError(err instanceof Error ? err.message : String(err));
    } finally {
      if (currentJob.current === jobId) setSavingItem(false);
    }
  }

  async function handleBatchApproveValid() {
    if (batchApproving || savingItem || job?.status === "finalized") return;
    setBatchApproving(true);
    setActionError("");
    try {
      const res = await write.mutateAsync({
        url: `/api/admin/documents/${jobId}/batch-approve`,
        init: { method: "POST" },
      });
      if (!res.ok) {
        const d = await res.json().catch(() => null);
        throw new Error(d?.error || "Duyệt hàng loạt thất bại");
      }
      const data = await res.json();
      const approvedSet = new Set(data.approvedIds || []);
      const updatedList = questions.map((q) =>
        approvedSet.has(q.question_id)
          ? { ...q, disposition: "approved" as const }
          : q
      );
      setQuestions(updatedList);
      query.setData((old) => (old ? { ...old, questions: updatedList } : old));
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : String(err));
    } finally {
      setBatchApproving(false);
    }
  }

  async function handleFinalizeAndPurge() {
    if (
      finalizing ||
      dirty ||
      questions.some((q) => q.disposition === "pending")
    )
      return;
    setActionError("");
    setFinalizing(true);
    try {
      const res = await write.mutateAsync({
        url: `/api/admin/documents/${jobId}/finalize`,
        init: {
          method: "POST",
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Chốt duyệt thất bại");
      }

      const data = await res.json();
      if (currentJob.current !== jobId) return;
      setFinalizeResult({
        success: true,
        createdCount: data.createdBlueprintsCount,
      });
      // Refresh job state
      if (job) {
        const finalized = {
          ...job,
          status: "finalized",
          cleanup_status: data.cleanupStatus || job.cleanup_status,
        };
        setJob(finalized);
        query.setData((old) => (old ? { ...old, job: finalized } : old));
      }
    } catch (err: unknown) {
      if (currentJob.current === jobId)
        setActionError(err instanceof Error ? err.message : String(err));
    } finally {
      if (currentJob.current === jobId) setFinalizing(false);
    }
  }

  if (loading) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-muted-foreground font-medium">
          Đang tải giao diện đối chiếu Split-View...
        </p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="p-6 bg-error-subtle border border-error/30 rounded-xl text-center space-y-3">
        <div className="text-3xl">
          <AdminIcon name="warning" />
        </div>
        <p className="text-error-foreground text-sm font-semibold">
          {error || "Không tìm thấy tác vụ nạp đề thi."}
        </p>
        <Link
          href="/documents"
          className="inline-block px-4 py-2 bg-foreground text-background rounded-lg text-xs font-bold"
        >
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const pendingCount = questions.filter(
    (q) => q.disposition === "pending",
  ).length;
  const approvedCount = questions.filter(
    (q) => q.disposition === "approved" || q.disposition === "approved_hidden",
  ).length;
  const isAllDecided = pendingCount === 0 && questions.length > 0;
  const isAlreadyFinalized = job.status === "finalized";

  const nodes = curriculum.data?.curriculumNodes || [];
  const regions = curriculum.data?.regions || [];

  const topicMap = new Map<
    number,
    { topic_number: number; topic_name_vi: string; region_id: string; regionName: string }
  >();
  for (const n of nodes) {
    if (!topicMap.has(n.topic_number)) {
      const reg = regions.find((r) => r.region_id === n.region_id);
      topicMap.set(n.topic_number, {
        topic_number: n.topic_number,
        topic_name_vi: n.topic_name_vi,
        region_id: n.region_id,
        regionName: reg?.name_vi || n.region_id,
      });
    }
  }
  const distinctTopics = Array.from(topicMap.values()).sort(
    (a, b) => a.topic_number - b.topic_number
  );
  const filteredNodes = nodes.filter((n) => n.topic_number === editTopic);
  const activeTemplate =
    GAME_TEMPLATES.find((t) => t.id === templateId) || GAME_TEMPLATES[0];

  const validPendingCount = questions.filter(
    (q) => q.disposition === "pending" && q.validation_result?.isValid === true
  ).length;

  const visibleQuestions = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      if (tabFilter === "pending") return q.disposition === "pending";
      if (tabFilter === "approved")
        return q.disposition === "approved" || q.disposition === "approved_hidden";
      return true;
    });

  return (
    <div className="space-y-4">
      {job?.synthetic ? (
        <FixtureNotice />
      ) : (
        <Notice tone="neutral">
          OCR từ tệp nguồn thật; kiểm nội dung và vùng nguồn trước khi duyệt.
          Sau finalize, worker xóa các bản nguồn đã đăng ký và xác minh absence.
        </Notice>
      )}
      {actionError && <Notice tone="error">{actionError}</Notice>}
      {/* Top Banner & Finalize Action */}
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link
              href="/documents"
              className="hover:text-foreground font-semibold"
            >
              ← Tác Vụ Đề Thi
            </Link>
            <span>•</span>
            <span>Số trang: <strong className="text-foreground">{job.page_count || 1}</strong></span>
            <span>•</span>
            <span className="text-success-foreground font-semibold">
              Độ tin cậy AI: {Math.round((job.confidence_avg ?? 0) * 100)}%
            </span>
          </div>
          <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
            <span>
              <AdminIcon name="file" />
            </span>{" "}
            {job.original_filename}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right text-xs">
            <div className="font-bold text-foreground">
              Tiến độ: {questions.length - pendingCount}/{questions.length} câu
            </div>
            <div className="text-muted-foreground">
              {pendingCount > 0
                ? `Còn ${pendingCount} câu chờ duyệt`
                : " Sẵn sàng xuất bản"}
            </div>
          </div>

          {!isAlreadyFinalized ? (
            <button
              onClick={() => setShowFinalizeModal(true)}
              disabled={!isAllDecided || dirty || savingItem}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold shadow transition flex items-center gap-2 ${
                isAllDecided
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              <span>
                <AdminIcon name="lock" />
              </span>{" "}
              Chốt dữ liệu mẫu
            </button>
          ) : (
            <div className="px-4 py-2 bg-success-subtle border border-success/30 rounded-xl text-xs font-bold text-success-foreground flex items-center gap-1.5">
              <span>
                <AdminIcon name="shield" />
              </span>{" "}
              Đã chốt dữ liệu mẫu
            </div>
          )}
        </div>
      </div>

      {/* AI Auto-Pass Summary Banner */}
      {pendingCount > 0 ? (
        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
            <span className="text-base">✨</span>
            <span>
              AI đã tự động phân tích & duyệt sẵn <strong>{approvedCount}/{questions.length}</strong> câu. Còn{" "}
              <strong className="text-rose-600 dark:text-rose-400 font-bold underline decoration-rose-500/40">{pendingCount} câu</strong> cần kiểm tra (được đánh dấu ĐỎ).
            </span>
          </div>
          {validPendingCount > 0 && (
            <Button
              size="sm"
              variant="outline"
              disabled={batchApproving || savingItem}
              onClick={handleBatchApproveValid}
              className="text-xs h-7 px-3 bg-primary/10 text-primary border-primary/30 hover:bg-primary/20 shrink-0 font-bold"
            >
              {batchApproving ? "Đang duyệt..." : `Duyệt nhanh ${validPendingCount} câu hợp lệ`}
            </Button>
          )}
        </div>
      ) : (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold shadow-xs">
          <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
          <span>Toàn bộ {questions.length} câu đã được đối chiếu hợp lệ và sẵn sàng chốt xuất bản!</span>
        </div>
      )}

      {/* Filter Tabs Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-b border-border/80 pb-2">
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-muted-foreground font-medium mr-1">Lọc câu hỏi:</span>
          <button
            type="button"
            onClick={() => setTabFilter("all")}
            className={`px-2.5 py-1 rounded-lg font-semibold transition ${
              tabFilter === "all"
                ? "bg-foreground text-background shadow-xs"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            Tất cả ({questions.length})
          </button>
          <button
            type="button"
            onClick={() => setTabFilter("pending")}
            className={`px-2.5 py-1 rounded-lg font-semibold transition flex items-center gap-1.5 ${
              tabFilter === "pending"
                ? "bg-rose-600 text-white shadow-xs"
                : "bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 border border-rose-500/30"
            }`}
          >
            <span>⚠️ Cần rà soát</span>
            <span className="font-bold">({pendingCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setTabFilter("approved")}
            className={`px-2.5 py-1 rounded-lg font-semibold transition flex items-center gap-1.5 ${
              tabFilter === "approved"
                ? "bg-emerald-600 text-white shadow-xs"
                : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/30"
            }`}
          >
            <span>✓ Đã duyệt</span>
            <span className="font-bold">({approvedCount})</span>
          </button>
        </div>
      </div>

      {/* Question Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border">
        {visibleQuestions.map(({ q, idx }) => {
          const isSelected = idx === currentIndex;
          const isPending = q.disposition === "pending";
          const isApproved = q.disposition === "approved" || q.disposition === "approved_hidden";

          return (
            <button
              key={q.question_id}
              onClick={() => handleSelectQuestion(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 border ${
                isSelected
                  ? "ring-2 ring-primary ring-offset-2 shadow-sm "
                  : ""
              } ${
                isPending
                  ? "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/50 hover:bg-rose-500/25 font-bold animate-pulse"
                  : isApproved
                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
                    : "bg-muted text-muted-foreground border-border hover:bg-accent"
              }`}
            >
              <span>{isPending ? "⚠️" : isApproved ? "✓" : "—"}</span>
              <span>Câu {idx + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Split-View Container (Màn Hình 15C) */}
      {currentQ && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Cột Trái: Nguồn Gốc Câu Hỏi (Source Document View) */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <span>
                  <AdminIcon name="file" />
                </span>{" "}
                Dữ liệu mẫu (Trang {currentQ.page_index + 1})
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-accent text-accent-foreground border border-border">
                Confidence: {Math.round((currentQ.confidence_score ?? 0) * 100)}
                %
              </span>
            </div>

            <div className="rounded-xl border border-border p-3 space-y-3">
              {!job?.synthetic &&
                !isAlreadyFinalized &&
                (job?.file_type?.startsWith("image/") ? (
                  <div className="relative">
                    <img
                      alt="Tệp nguồn OCR"
                      className="w-full"
                      src={`/api/admin/documents/${jobId}/source`}
                    />
                    <div
                      className="pointer-events-none absolute border-2 border-primary"
                      style={{
                        left: `${(currentQ.bounding_box?.x ?? 0) * 100}%`,
                        top: `${(currentQ.bounding_box?.y ?? 0) * 100}%`,
                        width: `${(currentQ.bounding_box?.width ?? 0) * 100}%`,
                        height: `${(currentQ.bounding_box?.height ?? 0) * 100}%`,
                      }}
                    />
                  </div>
                ) : (
                  <iframe
                    title="Tài liệu nguồn"
                    className="h-[500px] w-full border-0"
                    src={`/api/admin/documents/${jobId}/source#page=${currentQ.page_index + 1}`}
                  />
                ))}
              <p className="text-xs text-muted-foreground">
                Trang {currentQ.page_index + 1} · Vùng OCR:{" "}
                {JSON.stringify(currentQ.bounding_box)}
              </p>
              <p className="text-sm">{currentQ.raw_question_vi}</p>
            </div>

            {/* Validation Indicator Box */}
            <div className="p-3 bg-success-subtle border border-success/30 rounded-xl text-xs space-y-1">
              <div className="font-bold text-success-foreground flex items-center gap-1.5">
                <span>
                  <AdminIcon name="check" />
                </span>{" "}
                {currentQ.validation_result?.isValid === true
                  ? "Có kết quả toán học được lưu; server kiểm lại trước publish"
                  : "Chưa có kết quả kiểm tra hợp lệ"}
              </div>
              <div className="text-success-foreground font-mono text-[11px]">
                Logic:{" "}
                {currentQ.validation_result?.calculation ||
                  "Chưa có bằng chứng kiểm định nội dung SGK"}
              </div>
            </div>
          </div>

          {/* Cột Phải: Dữ Liệu Số Hóa & Form Chỉnh Sửa */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <span>
                  <AdminIcon name="settings" />
                </span>{" "}
                Game Hóa & Lời Dẫn Nene
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded font-bold ${
                  currentQ.disposition === "approved"
                    ? "bg-success-subtle text-success-foreground"
                    : currentQ.disposition === "approved_hidden"
                      ? "bg-accent text-accent-foreground"
                      : currentQ.disposition === "discarded"
                        ? "bg-error-subtle text-error-foreground"
                        : "bg-muted text-muted-foreground"
                }`}
              >
                Trạng thái: {currentQ.disposition}
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    className="block font-bold text-foreground mb-1"
                    htmlFor="field-review-template"
                  >
                    Dạng Mini-Game Chuẩn
                  </label>
                  <select
                    id="field-review-template"
                    value={templateId}
                    onChange={(e) => handleSelectTemplate(e.target.value)}
                    disabled={savingItem || isAlreadyFinalized}
                    className="w-full px-2.5 py-1.5 border border-border rounded-lg bg-card font-medium text-xs shadow-xs"
                  >
                    {/* Phép tính */}
                    <optgroup label="Phép tính">
                      {GAME_TEMPLATES.filter((t) => t.group === "Phép tính").map((t) => (
                        <option key={t.id} value={t.id} disabled={(t as any).disabled}>
                          {t.name}
                        </option>
                      ))}
                    </optgroup>
                    {/* Số và thứ tự */}
                    <optgroup label="Số và thứ tự">
                      {GAME_TEMPLATES.filter((t) => t.group === "Số và thứ tự").map((t) => (
                        <option key={t.id} value={t.id} disabled={(t as any).disabled}>
                          {t.name}
                        </option>
                      ))}
                    </optgroup>
                    {/* So sánh */}
                    <optgroup label="So sánh">
                      {GAME_TEMPLATES.filter((t) => t.group === "So sánh").map((t) => (
                        <option key={t.id} value={t.id} disabled={(t as any).disabled}>
                          {t.name}
                        </option>
                      ))}
                    </optgroup>
                    {/* Hình học */}
                    <optgroup label="Hình học">
                      {GAME_TEMPLATES.filter((t) => t.group === "Hình học").map((t) => (
                        <option key={t.id} value={t.id} disabled={(t as any).disabled}>
                          {t.name}
                        </option>
                      ))}
                    </optgroup>
                    {/* Tổng hợp */}
                    <optgroup label="Tổng hợp">
                      {GAME_TEMPLATES.filter((t) => t.group === "Tổng hợp").map((t) => (
                        <option key={t.id} value={t.id} disabled={(t as any).disabled}>
                          {t.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label
                    className="block font-bold text-foreground mb-1"
                    htmlFor="field-review-2"
                  >
                    Mức Độ Nhận Thức
                  </label>
                  <select
                    id="field-review-2"
                    value={editCognitive}
                    onChange={(e) => {
                      setEditCognitive(Number(e.target.value));
                      setDirty(true);
                    }}
                    disabled={savingItem || isAlreadyFinalized}
                    className="w-full px-2.5 py-1.5 border border-border rounded-lg bg-card font-medium shadow-xs"
                  >
                    <option value={1}> Mức 1: Chiếc lá (Nhận biết)</option>
                    <option value={2}> Mức 2: Cành cây (Thông hiểu)</option>
                    <option value={3}>⭐ Mức 3: Ngôi sao (Vận dụng cao)</option>
                  </select>
                </div>
              </div>

              {/* Lời dẫn Nene */}
              <div>
                <label
                  className="block font-bold text-foreground mb-1"
                  htmlFor="field-review-3"
                >
                  Lời Dẫn Tiếng Việt Nene (Giọng đọc 3s)
                </label>
                <textarea
                  id="field-review-3"
                  rows={2}
                  value={editPrompt}
                  onChange={(e) => {
                    setEditPrompt(e.target.value);
                    setDirty(true);
                  }}
                  disabled={savingItem || isAlreadyFinalized}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-ring font-medium leading-relaxed"
                />
              </div>

              {/* Bộ chọn Cây Kỹ Năng SGK & Đảo Game (Cascading) */}
              <div className="p-3 bg-muted/40 border border-border rounded-xl space-y-2.5">
                <div className="font-bold text-foreground flex items-center justify-between text-xs border-b border-border/60 pb-1.5">
                  <span className="flex items-center gap-1.5 text-primary">
                    <MapPin className="size-3.5" />
                    Ánh Xạ Chương Trình SGK & Đảo Game
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Vùng: <strong className="text-foreground">{editRegion}</strong>
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium text-muted-foreground mb-1 text-[11px]">
                      Chủ đề SGK & Đảo Game
                    </label>
                    <select
                      value={editTopic}
                      onChange={(e) => {
                        const topNum = Number(e.target.value);
                        setEditTopic(topNum);
                        setDirty(true);
                        const firstNode = (curriculum.data?.curriculumNodes || []).find(
                          (n) => n.topic_number === topNum
                        );
                        if (firstNode) {
                          setSelectedNodeId(firstNode.node_id);
                          setEditSkill(firstNode.target_skill_id);
                          setEditRegion(firstNode.region_id);
                        }
                      }}
                      disabled={savingItem || isAlreadyFinalized}
                      className="w-full px-2.5 py-1.5 border border-border rounded-lg bg-card text-xs font-medium"
                    >
                      {distinctTopics.map((top) => (
                        <option key={top.topic_number} value={top.topic_number}>
                          [Chủ đề {top.topic_number}] {top.regionName} — {top.topic_name_vi}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-medium text-muted-foreground mb-1 text-[11px]">
                      Kỹ năng mục tiêu SGK
                    </label>
                    <select
                      value={selectedNodeId}
                      onChange={(e) => {
                        const nodeId = e.target.value;
                        setSelectedNodeId(nodeId);
                        setDirty(true);
                        const matchNode = (curriculum.data?.curriculumNodes || []).find(
                          (n) => n.node_id === nodeId
                        );
                        if (matchNode) {
                          setEditSkill(matchNode.target_skill_id);
                          setEditTopic(matchNode.topic_number);
                          setEditRegion(matchNode.region_id);
                        }
                      }}
                      disabled={savingItem || isAlreadyFinalized}
                      className="w-full px-2.5 py-1.5 border border-border rounded-lg bg-card text-xs font-medium"
                    >
                      {filteredNodes.length > 0 ? (
                        filteredNodes.map((node) => (
                          <option key={node.node_id} value={node.node_id}>
                            {node.skill_name_vi} ({node.target_skill_id})
                          </option>
                        ))
                      ) : (
                        <option value="">{editSkill || "Chưa có kỹ năng cụ thể"}</option>
                      )}
                    </select>
                  </div>
                </div>
              </div>

              {/* Form Trực Quan Hóa Dữ Liệu Gameplay */}
              <div className="p-3.5 bg-card border border-border/80 rounded-xl space-y-3 shadow-xs">
                <div className="flex items-center justify-between border-b border-border/60 pb-2">
                  <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                    <Sliders className="size-3.5 text-primary" />
                    Cấu hình Gameplay: {activeTemplate.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if(showRawJson&&templateId==='categories'){try{setCategories(validateCategories(JSON.parse(editJson)));}catch(e){setActionError((e as Error).message);return;}}
                      if(showRawJson&&templateId==='composite'){try{setComposite(validateComposite(JSON.parse(editJson)));}catch(e){setActionError((e as Error).message);return;}}
                      if(showRawJson&&isExtremeTemplate(templateId)){
                        try{setExtreme(extractExtreme(JSON.parse(editJson)));setActionError("");}
                        catch(e){setActionError((e as Error).message);return;}
                      }
                      setShowRawJson(!showRawJson);
                    }}
                    className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 font-mono underline"
                  >
                    <Code2 className="size-3" />
                    {showRawJson ? "Ẩn JSON" : "Mã JSON"}
                  </button>
                </div>
                {templateId==='categories'&&showRawJson&&<Button type="button" variant="outline" onClick={()=>{const sample=defaultCategories();setCategories(sample);setEditJson(JSON.stringify(sample,null,2));setShowRawJson(false);setDirty(true);setActionError('Đang dùng mẫu giỏ quà; nhập số lượng đúng theo đề gốc trước khi duyệt.');}}>Dùng mẫu giỏ quà để biên soạn</Button>}
                {templateId==='composite'&&showRawJson&&<Button type="button" variant="outline" size="sm" onClick={()=>{const sample=defaultComposite();setComposite(sample);setEditJson(JSON.stringify(sample,null,2));setShowRawJson(false);setDirty(true);setActionError('Đang dùng mẫu sơ đồ; chọn thông số khớp với đề gốc trước khi duyệt.');}}>Dùng mẫu hình ghép để biên soạn</Button>}
                {isExtremeTemplate(templateId)&&showRawJson&&<Button type="button" variant="outline" size="sm" onClick={()=>{
                  const sample=extremeForTemplate(templateId);setExtreme(sample);setEditJson(JSON.stringify(sample,null,2));setShowRawJson(false);setDirty(true);
                  setActionError('Đang dùng thông số mẫu để biên soạn thủ công. Hãy nhập đúng loại vật, chế độ và số lượng từ đề trước khi duyệt.');
                }}>Biên soạn thủ công bằng form từ thông số mẫu</Button>}

                {/* 1. Addition Form */}
                {templateId === "addition" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Số ban đầu (a)</label>
                          <strong className="text-foreground font-mono">{builderValues.a}</strong>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={10}
                          value={builderValues.a}
                          onChange={(e) => updateBuilderValue("a", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Số thêm vào (b)</label>
                          <strong className="text-foreground font-mono">{builderValues.b}</strong>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={10}
                          value={builderValues.b}
                          onChange={(e) => updateBuilderValue("b", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                    </div>
                    <div className="p-2.5 bg-primary/5 border border-primary/20 rounded-lg text-[11px] text-primary font-medium flex items-center justify-between">
                      <span>Bé có {builderValues.a} vật, gộp thêm {builderValues.b} vật vào rổ</span>
                      <span className="font-bold font-mono text-xs">{builderValues.a} + {builderValues.b} = {builderValues.a + builderValues.b}</span>
                    </div>
                  </div>
                )}

                {/* 2. Subtraction Form */}
                {templateId === "subtraction" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Số ban đầu (a)</label>
                          <strong className="text-foreground font-mono">{builderValues.a}</strong>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={10}
                          value={builderValues.a}
                          onChange={(e) => updateBuilderValue("a", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Số bớt đi (b)</label>
                          <strong className="text-foreground font-mono">{builderValues.b}</strong>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={Math.max(1, builderValues.a)}
                          value={builderValues.b}
                          onChange={(e) => updateBuilderValue("b", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                    </div>
                    <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-700 dark:text-amber-400 font-medium flex items-center justify-between">
                      <span>Bé có {builderValues.a} vật, lấy bớt đi {builderValues.b} vật</span>
                      <span className="font-bold font-mono text-xs">{builderValues.a} - {builderValues.b} = {builderValues.a - builderValues.b}</span>
                    </div>
                  </div>
                )}

                {/* 3. Count Form */}
                {templateId==='categories'&&!showRawJson&&<CategoryFields value={categories} onChange={next=>{setCategories(next);setDirty(true);setEditJson(JSON.stringify(next,null,2));}}/>}
                {templateId==='match-groups'&&!showRawJson&&<MatchGroupsFields value={matchGroups} onChange={next=>{setMatchGroups(next);setDirty(true);setEditJson(JSON.stringify(next,null,2));}}/>}
                {templateId==='picture-sums'&&!showRawJson&&<PictureSumsFields value={pictureSums} onChange={next=>{setPictureSums(next);setDirty(true);setEditJson(JSON.stringify(next,null,2));}}/>}
                {templateId==='life-shapes'&&!showRawJson&&<LifeShapeFields value={lifeShapes} onChange={next=>{setLifeShapes(next);setDirty(true);setEditJson(JSON.stringify(next,null,2));}}/>}
                {templateId==='composite'&&!showRawJson&&<CompositeFields value={composite} onChange={next=>{setComposite(next);setDirty(true);setEditJson(JSON.stringify(next,null,2));}}/>}
                {isExtremeTemplate(templateId)&&!showRawJson&&<ExtremeFields value={extreme} onChange={next=>{setExtreme(next);setDirty(true);setEditJson(JSON.stringify(next,null,2));}}/>}
                {templateId === "count" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Số lượng cần đếm</label>
                          <strong className="text-foreground font-mono">{builderValues.count}</strong>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={10}
                          value={builderValues.count}
                          onChange={(e) => updateBuilderValue("count", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="block text-muted-foreground font-medium mb-1">Loại đồ vật</label>
                        <select
                          value={builderValues.objectType}
                          onChange={(e) => updateBuilderValue("objectType", e.target.value)}
                          className="w-full px-2 py-1.5 border border-border rounded-lg bg-card text-xs font-medium"
                        >
                          <option value="apple_red">Quả táo đỏ</option>
                          <option value="acorn_gold">Quả sồi vàng</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Number Line Form */}
                {templateId === "number-line" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-muted-foreground font-medium mb-1">Bắt đầu</label>
                        <input
                          type="number"
                          min={0}
                          max={20}
                          value={builderValues.start}
                          onChange={(e) => updateBuilderValue("start", Number(e.target.value))}
                          className="w-full px-2 py-1 border border-border rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-muted-foreground font-medium mb-1">Độ dài</label>
                        <input
                          type="number"
                          min={2}
                          max={10}
                          value={builderValues.length}
                          onChange={(e) => updateBuilderValue("length", Number(e.target.value))}
                          className="w-full px-2 py-1 border border-border rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-muted-foreground font-medium mb-1">Vị trí khuyết</label>
                        <input
                          type="number"
                          min={1}
                          max={builderValues.length}
                          value={builderValues.missing}
                          onChange={(e) => updateBuilderValue("missing", Number(e.target.value))}
                          className="w-full px-2 py-1 border border-border rounded-lg text-xs"
                        />
                      </div>
                    </div>
                    <div className="p-2 bg-muted rounded-lg font-mono text-[11px] text-center">
                      Dãy hiển thị: [ {Array.from({ length: builderValues.length }, (_, i) => i === builderValues.missing - 1 ? "?" : builderValues.start + i).join(", ")} ]
                    </div>
                  </div>
                )}

                {/* 4B. Sorting Eggs Form */}
                {templateId === "sorting" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Bắt đầu dãy</label>
                          <strong className="text-foreground font-mono">{builderValues.start}</strong>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="10"
                          value={builderValues.start}
                          onChange={(e) => updateBuilderValue("start", Number(e.target.value))}
                          className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Số lượng trứng (2–6)</label>
                          <strong className="text-foreground font-mono">{builderValues.length}</strong>
                        </div>
                        <input
                          type="range"
                          min="2"
                          max="6"
                          value={builderValues.length}
                          onChange={(e) => updateBuilderValue("length", Number(e.target.value))}
                          className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                    <div className="p-2 bg-muted rounded-lg font-mono text-[11px] text-center">
                      Dãy trứng cần xếp: [ {Array.from({ length: Math.min(6, Math.max(2, builderValues.length)) }, (_, i) => builderValues.start + i).join(", ")} ]
                    </div>
                  </div>
                )}

                {/* 5. Compare Form */}
                {(templateId === "compare-side" || templateId === "compare-sign") && (
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Bên trái (a)</label>
                          <strong className="text-foreground font-mono">{builderValues.left}</strong>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={10}
                          value={builderValues.left}
                          onChange={(e) => updateBuilderValue("left", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Bên phải (b)</label>
                          <strong className="text-foreground font-mono">{builderValues.right}</strong>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={10}
                          value={builderValues.right}
                          onChange={(e) => updateBuilderValue("right", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                    </div>
                    <div className="p-2 bg-muted rounded-lg font-mono text-[11px] text-center font-bold">
                      {builderValues.left} {builderValues.left > builderValues.right ? ">" : builderValues.left < builderValues.right ? "<" : "="} {builderValues.right}
                    </div>
                  </div>
                )}

                {/* 6. Shapes Form */}
                {templateId === "shapes" && (
                  <div className="space-y-2 text-xs">
                    <label className="block text-muted-foreground font-medium">Chọn hình ghép:</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: "circle", label: "Hình tròn" },
                        { id: "square", label: "Hình vuông" },
                        { id: "triangle", label: "Hình tam giác" },
                        { id: "rectangle", label: "Hình chữ nhật" },
                      ].map((shp) => {
                        const checked = builderValues.shapes.includes(shp.id);
                        return (
                          <label key={shp.id} className="flex items-center gap-1.5 px-2.5 py-1 bg-muted rounded-lg cursor-pointer text-[11px]">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) => {
                                const next = e.target.checked
                                  ? [...builderValues.shapes, shp.id]
                                  : builderValues.shapes.filter((s) => s !== shp.id);
                                updateBuilderValue("shapes", next.length ? next : ["circle"]);
                              }}
                            />
                            {shp.label}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 7. Story Form */}
                {templateId === "story" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Quả của Gấu (a)</label>
                          <strong className="text-foreground font-mono">{builderValues.a}</strong>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          value={builderValues.a}
                          onChange={(e) => updateBuilderValue("a", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <label className="text-muted-foreground font-medium">Quả của Nhím (b)</label>
                          <strong className="text-foreground font-mono">{builderValues.b}</strong>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          value={builderValues.b}
                          onChange={(e) => updateBuilderValue("b", Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 8. Boss Form */}
                {templateId === "boss" && (
                  <div className="space-y-2 text-xs">
                    <div className="p-2 bg-muted/60 rounded-lg text-[11px]">
                      Thử thách 3 bước: Bước 1 đếm nấm ({builderValues.count}), Bước 2 cộng ({builderValues.a} + {builderValues.b}), Bước 3 so sánh ({builderValues.left} vs {builderValues.right}).
                    </div>
                  </div>
                )}

                {/* Fallback & Raw JSON textarea */}
                {showRawJson && (
                  <div className="pt-2 border-t border-border/70 space-y-1">
                    <span className="text-[10px] text-muted-foreground font-mono">Dữ liệu gameplay JSON sinh tự động:</span>
                    <textarea
                      id="ocr-payload"
                      aria-label="Dữ liệu gameplay"
                      value={editJson}
                      onChange={(e) => {
                        setEditJson(e.target.value);
                        setDirty(true);
                      }}
                      disabled={savingItem || isAlreadyFinalized}
                      rows={5}
                      className="w-full p-2 bg-muted border border-border rounded font-mono text-[10px] text-foreground max-h-36 overflow-y-auto"
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                disabled={savingItem || isAlreadyFinalized}
                onClick={() => handleSetDisposition("pending")}
              >
                Lưu nháp để chơi thử
              </Button>
              {currentQ.blueprint_id && (
                <Link
                  className="admin-btn"
                  target="_blank"
                  href={`/games/${currentQ.blueprint_id}/preview`}
                >
                  Chơi thử phiên bản đã lưu
                </Link>
              )}
            </div>
            {/* Action Buttons Cho Câu Hỏi Hiện Tại */}
            <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleSetDisposition("discarded")}
                disabled={savingItem || isAlreadyFinalized}
                className="px-3 py-2 bg-error-subtle hover:bg-error-subtle text-error-foreground border border-error/30 rounded-lg text-xs font-bold transition flex items-center gap-1"
              >
                <span>
                  <AdminIcon name="close" />
                </span>{" "}
                Loại Bỏ
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSetDisposition("approved_hidden")}
                  disabled={savingItem || isAlreadyFinalized}
                  className="px-3 py-2 bg-accent hover:bg-accent text-accent-foreground border border-primary/30 rounded-lg text-xs font-bold transition flex items-center gap-1"
                >
                  <span></span> Duyệt Tạm Ẩn
                </button>

                <button
                  type="button"
                  onClick={() => handleSetDisposition("approved")}
                  disabled={savingItem || isAlreadyFinalized}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-1"
                >
                  <span>
                    <AdminIcon name="check" />
                  </span>{" "}
                  Chấp Thuận Công Khai
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Chốt Duyệt & Purge R2 (Màn Hình 16D) */}
      {showFinalizeModal && (
        <Modal
          title="Chốt tài liệu và xóa nguồn"
          busy={finalizing}
          onClose={() => setShowFinalizeModal(false)}
        >
          {actionError && <Notice tone="error">{actionError}</Notice>}
          {!finalizeResult ? (
            <>
              <div className="flex items-center gap-3 text-error-foreground border-b pb-3">
                <span className="text-3xl">
                  <AdminIcon name="shield" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    Xác nhận chốt toàn bộ tài liệu
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Worker sẽ xóa và xác minh các bản nguồn sau khi chốt
                  </p>
                </div>
              </div>

              <div className="text-xs text-foreground space-y-3 leading-relaxed">
                <p>
                  Hệ thống sẽ chuyển <b>{approvedCount} câu hỏi đã duyệt</b>{" "}
                  thành các bản ghi game trong cơ sở dữ liệu. Trạng thái xóa là
                  pending tới khi worker xác minh mọi object không còn.
                </p>
                <div className="p-3 bg-error-subtle border border-error/30 rounded-xl text-error-foreground space-y-1">
                  <div className="font-bold">
                    {" "}
                    Hành động không thể hoàn tác:
                  </div>
                  <div>
                    Dữ liệu được ghi vào kho game. Nguồn sẽ không còn để đối
                    chiếu sau khi worker xóa thành công.
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t">
                <Button
                  type="button"
                  onClick={() => setShowFinalizeModal(false)}
                  disabled={finalizing}
                  variant="outline"
                >
                  Hủy bỏ
                </Button>
                <button
                  type="button"
                  onClick={handleFinalizeAndPurge}
                  disabled={finalizing}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-2 disabled:opacity-50"
                >
                  {finalizing ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Đang chốt dữ liệu…</span>
                    </>
                  ) : (
                    <>
                      <span>
                        <AdminIcon name="shield" />
                      </span>{" "}
                      Chốt bộ câu hỏi mẫu
                    </>
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="text-5xl">
                <AdminIcon name="sparkles" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Chốt Duyệt Thành Công!
              </h3>
              <p className="text-xs text-muted-foreground">
                Đã tạo thành công <b>{finalizeResult.createdCount} màn chơi</b>{" "}
                mới vào Kho Game.
                <br />
                Theo dõi trạng thái cleanup trong danh sách tài liệu; chỉ purged
                mới là ACK xóa được xác minh.
              </p>
              <div className="pt-2 flex items-center justify-center gap-3">
                <Link
                  href="/games"
                  className="px-5 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-xs font-bold shadow"
                >
                  Đến Kho Game Xem Kết Quả
                </Link>
                <Button
                  onClick={() => setShowFinalizeModal(false)}
                  variant="outline"
                >
                  Đóng
                </Button>
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
