"use client";
import {LegacyTeacherFields} from "@/src/components/admin/legacy-teacher-fields";
import {Phase3Fields,phase3Payload,isPhase3Profile} from "@/src/components/admin/phase3-fields";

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
import {isExtremeTemplate,extremeForTemplate,defaultExtreme,extractExtreme,extremePayload,extremeBuilderPrompt} from '@/src/lib/extreme-builder';
import { Button } from "@/src/components/ui/button";
import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { gameMetadataSchema } from "@/src/lib/admin-form-schemas";
import { DraftGamePreview } from "@/src/components/admin/draft-game-preview";
import { Input } from "@/src/components/ui/input";
import { Field, FieldLabel, FieldError } from "@/src/components/ui/field";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/src/components/ui/tooltip";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  Gamepad2,
  Sparkles,
  Leaf,
  Trees,
  Star,
  Play,
  Save,
  RefreshCw,
} from "lucide-react";
import { PageHeader, Notice, LoadingSkeleton } from "@/src/components/admin/ui";
import { useUnsavedChanges } from "@/src/components/admin/use-unsaved-changes";
import {
  useAdminMutation,
  useAdminQuery,
  AdminHttpError,
} from "@/src/lib/admin-query";
import {
  GAME_TEMPLATES,
  DEFAULT_BUILDER_VALUES,
  builderPayload,
  builderError,
  inferTemplateId,
  extractBuilderValues,
  preserveBuilderPayload,
  type BuilderValues,
} from "@/src/lib/game-builder";

type Node = {
  node_id: string;
  region_id: string;
  grade_level: number;
  topic_number: number;
  topic_name_vi: string;
  target_skill_id: string;
  skill_name_vi: string;
  is_verified: boolean;
};

type Curriculum = {
  regions: { region_id: string; name_vi: string; grade_level: number; is_active: boolean }[];
  curriculumNodes: Node[];
};

type GameDetailResponse = {
  blueprint: {
    blueprintId: string;
    regionId: string;
    regionNameVi: string;
    mechanicType: string;
    status: string;
    activeVersionId: string;
    sourceType: string;
    pathOrder: number | null;
    placementId: string | null;
  };
  versions: {
    versionId: string;
    versionNumber: number;
    gradeLevel: number;
    cognitiveLevel: number;
    cognitiveLabelVi: string;
    symbol: string;
    targetSkillId: string;
    topic: string;
    topicNumber: number;
    nameVi: string;
    questionPromptVi: string;
    gameplayData: Record<string, unknown>;
  }[];
};

const LEVELS = [
  {
    value: 1,
    name: "Nhận biết · Chiếc lá",
    icon: Leaf,
    color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    help: "Bé nhận ra hoặc đếm trực tiếp: đếm đồ vật, nhận diện và ghép hình.",
  },
  {
    value: 2,
    name: "Kết nối và tính toán · Cành cây",
    icon: Trees,
    color: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/25",
    help: "Bé dùng một quy tắc hoặc phép tính: cộng, trừ, so sánh số, tìm số còn thiếu.",
  },
  {
    value: 3,
    name: "Vận dụng · Ngôi sao",
    icon: Star,
    color: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25",
    help: "Bé hiểu tình huống hoặc kết hợp nhiều bước: giải toán kể chuyện, thử thách tổng hợp.",
  },
];

function Help({ text }: { text: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          tabIndex={0}
          aria-label="Giải thích trường này"
          className="ml-1.5 inline-flex cursor-help text-muted-foreground hover:text-foreground transition-colors"
        >
          <HelpCircle size={15} />
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs">{text}</TooltipContent>
    </Tooltip>
  );
}

export default function EditGamePage() {
  const router = useRouter();
  const params = useParams();
  const blueprintId = (params?.id as string) || "";

  const write = useAdminMutation();
  const curriculum = useAdminQuery<Curriculum>("/api/admin/curriculum");
  const gameQuery = useAdminQuery<GameDetailResponse>(`/api/admin/games/${encodeURIComponent(blueprintId)}`);

  const [phase3Drafts,setPhase3Drafts]=useState<Record<string,string>>({});
  const [templateId, setTemplateId] = useState("count");
  const [extreme, setExtreme] = useState(defaultExtreme);
  const [composite,setComposite]=useState(defaultComposite);
  const [lifeShapes,setLifeShapes]=useState(defaultLife);
  const [categories,setCategories]=useState(defaultCategories);
  const [matchGroups,setMatchGroups]=useState(defaultMatchGroups);
  const [pictureSums,setPictureSums]=useState(defaultPictureSums);
  const [values, setValues] = useState<BuilderValues>({ ...DEFAULT_BUILDER_VALUES });
  const [originalPayload,setOriginalPayload]=useState<Record<string,unknown>>({});
  const [originalTemplateId,setOriginalTemplateId]=useState('');
  const [orderIndex,setOrderIndex]=useState<number | "">("");
  const [region, setRegion] = useState("number_forest");
  const [grade, setGrade] = useState(1);
  const [nodeId, setNodeId] = useState("");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [loadedInitial, setLoadedInitial] = useState(false);

  const metadata = useForm<{ name: string; prompt: string; level: number }>({
    resolver: zodResolver(gameMetadataSchema),
    mode: "onBlur",
    defaultValues: { name: "", prompt: "", level: 1 },
  });

  const { name, prompt, level } = metadata.watch();
  const setLevel = (lvl: number) => metadata.setValue("level", lvl, { shouldDirty: true });

  // Nạp dữ liệu hiện có từ backend vào form khi load xong
  useEffect(() => {
    if (!gameQuery.data || loadedInitial) return;
    const bp = gameQuery.data.blueprint;
    const activeVer =
      gameQuery.data.versions?.find((v) => v.versionId === bp.activeVersionId) ||
      gameQuery.data.versions?.[0];
    if (!bp || !activeVer) return;

    setOrderIndex(bp.pathOrder ?? "");
    setGrade(activeVer.gradeLevel || 1);
    setRegion(bp.regionId || "number_forest");
    metadata.reset({
      name: activeVer.nameVi || "",
      prompt: activeVer.questionPromptVi || "",
      level: activeVer.cognitiveLevel || 1,
    });

    let rawPayload: Record<string, unknown> = {};
    try {
      rawPayload =
        typeof activeVer.gameplayData === "string"
          ? JSON.parse(activeVer.gameplayData)
          : activeVer.gameplayData || {};
    } catch {
      rawPayload = {};
    }

    const inferred = inferTemplateId(bp.mechanicType, rawPayload);
    setOriginalPayload(rawPayload);
    setOriginalTemplateId(inferred);
    if(inferred==='unsupported')setError('Game này chưa có form sửa tương thích. Giữ nguyên dữ liệu; không lưu thành mẫu đếm.');
    setTemplateId(inferred);
    if(inferred==='categories'){try{setCategories(validateCategories(rawPayload));}catch(e){setCategories({...defaultCategories(),groups:[]});setError((e as Error).message);}}
    if(inferred==='match-groups'){try{setMatchGroups(validateMatchGroups(rawPayload));}catch(e){setMatchGroups({...defaultMatchGroups(),groups:[]});setError((e as Error).message);}}
    if(inferred==='picture-sums'){try{setPictureSums(validatePictureSums(rawPayload));}catch(e){setPictureSums(defaultPictureSums());setError((e as Error).message);}}
    if(inferred==='life-shapes'){try{setLifeShapes(validateLife(rawPayload));}catch(e){setLifeShapes({...defaultLife(),objects:[]});setError((e as Error).message);}}
    if(isPhase3Profile(inferred))setPhase3Drafts(cur=>({...cur,[inferred]:JSON.stringify(rawPayload,null,2)}));
    if(inferred==='composite'){try{setComposite(validateComposite(rawPayload));}catch(e){setComposite({...defaultComposite(),targetShapes:[]});setError((e as Error).message);}}
    if(isExtremeTemplate(inferred)){try{setExtreme(extractExtreme(rawPayload));}catch(e){
      // Keep invalid authored quantities invalid until the editor explicitly fixes them.
      setExtreme({...extremeForTemplate(inferred),options:[]});setError((e as Error).message);
    }}

    const extracted = extractBuilderValues(inferred, rawPayload);
    setValues(extracted);

    // Tìm node tương ứng nếu có
    const matchNode = curriculum.data?.curriculumNodes.find(
      (n) => n.target_skill_id === activeVer.targetSkillId && n.region_id === bp.regionId && n.grade_level === activeVer.gradeLevel && n.topic_number === activeVer.topicNumber
    );
    setNodeId(matchNode?.node_id || (activeVer.targetSkillId && activeVer.targetSkillId !== "unmapped" ? "__existing__" : ""));

    setLoadedInitial(true);
  }, [gameQuery.data, curriculum.data, loadedInitial, metadata]);

  const template = GAME_TEMPLATES.find((t) => t.id === templateId) || GAME_TEMPLATES[0];
  const draftPreview = useMemo(() => {
    try {
      const generated = isPhase3Profile(templateId)?phase3Payload(templateId,phase3Drafts):templateId === 'categories' ? categoryPayload(categories)
        : templateId === 'match-groups' ? validateMatchGroups(matchGroups)
        : templateId === 'picture-sums' ? validatePictureSums(pictureSums)
        : templateId === 'life-shapes' ? lifePayload(lifeShapes)
        : templateId === 'composite' ? compositePayload(composite)
        : isExtremeTemplate(templateId) ? extremePayload(extreme)
        : builderPayload(templateId, values);
      const gameplayData=originalTemplateId===templateId?preserveBuilderPayload(templateId,values,originalPayload,generated):generated;
      const questionPromptVi = prompt.trim() || (templateId === 'categories' ? categoryPrompt(categories)
        : templateId === 'match-groups' ? matchGroupsPrompt(matchGroups)
        : templateId === 'picture-sums' ? pictureSumsPrompt()
        : templateId === 'life-shapes' ? lifePrompt(lifeShapes)
        : templateId === 'composite' ? compositePrompt(composite)
        : isExtremeTemplate(templateId) ? extremeBuilderPrompt(extreme)
        : prompt);
      return { blueprint: { levelId: `admin-${templateId}`, worldId:region, mechanicType: template.mechanic, gameplayData, questionPromptVi, nameVi: name.trim() || template.name }, invalid: false };
    } catch {
      return { blueprint: null, invalid: true };
    }
  }, [template, templateId, phase3Drafts, categories, matchGroups, pictureSums, lifeShapes, composite, extreme, values, prompt, name,region,originalPayload,originalTemplateId]);
  const nodes =
    curriculum.data?.curriculumNodes.filter(
      (n) => n.region_id === region && n.grade_level === grade
    ) || [];

  const change = () => {
    setDirty(true);
    setError("");
  };

  useUnsavedChanges(dirty && !saving);

  async function saveGame(previewAfter: boolean = false) {
    if(originalTemplateId==='unsupported'){
      setError('Game này chưa có form sửa tương thích. Giữ nguyên dữ liệu; hãy dùng một game mới cho mẫu khác.');
      return;
    }
    const valid = await metadata.trigger();
    if (!valid) return;

    let payload: Record<string, unknown>;
    try {
      if (!draftPreview.blueprint) throw new Error('Thông số chưa hợp lệ. Hãy sửa dữ liệu để cập nhật preview trước khi lưu.');
      payload = draftPreview.blueprint.gameplayData;
    } catch (err) {
      setError((err as Error).message);
      return;
    }

    if (!grade || !region) {setError("Chọn lớp rồi chọn vùng đất trước khi lưu.");return;}
    if(orderIndex!=="" && (!Number.isSafeInteger(orderIndex)||orderIndex<1)){setError('Thứ tự trạm phải là số nguyên từ 1 trở lên.');return;}
    setSaving(true);
    setError("");
    setErrorCode("");

    try {
      await write.mutateAsync({
        url: `/api/admin/games/${encodeURIComponent(blueprintId)}`,
        init: {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nameVi: name,
            questionPromptVi: prompt.trim() || (template.id==='categories'?categoryPrompt(categories):template.id==='match-groups'?matchGroupsPrompt(matchGroups):template.id==='picture-sums'?pictureSumsPrompt():template.id==='life-shapes'?lifePrompt(lifeShapes):template.id==='composite'?compositePrompt(composite):isExtremeTemplate(template.id)?extremeBuilderPrompt(extreme):prompt),
            cognitiveLevel: level,
            regionId: region,
            gradeLevel: grade,
            curriculumNodeId: nodeId === "__existing__" ? undefined : nodeId,
            gameplayData: payload,
            ...(orderIndex!=="" && orderIndex!==gameQuery.data?.blueprint.pathOrder ? {orderIndex} : {}),
          }),
        },
      });

      setDirty(false);
      if (previewAfter) {
        router.push(`/games/${encodeURIComponent(blueprintId)}/preview`);
      } else {
        router.push("/games");
      }
    } catch (err) {
      const e = err as AdminHttpError;
      setError(builderError(e.message || "Không thể lưu cập nhật màn chơi."));
      setErrorCode(e.code || "");
    } finally {
      setSaving(false);
    }
  }

  if (gameQuery.isLoading || !loadedInitial) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Chỉnh Sửa Màn Chơi"
          description="Đang tải dữ liệu màn chơi từ cơ sở dữ liệu..."
          icon={Gamepad2}
        />
        <LoadingSkeleton label="Đang tải dữ liệu màn chơi..." />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      <PageHeader
        title="Chỉnh Sửa Màn Chơi"
        description={`Cập nhật nội dung, tham số toán học và câu hỏi cho màn: ${name || blueprintId}`}
        icon={Gamepad2}
        actions={
          <Link href="/games">
            <Button variant="outline" size="sm" className="gap-2 rounded-xl">
              <ArrowLeft size={14} />
              Quay lại kho game
            </Button>
          </Link>
        }
      />

      {error && (
        <Notice tone="error">
          <p className="font-semibold text-sm">Chưa thể lưu thay đổi:</p>
          <p className="text-xs mt-1">{error}</p>
          {errorCode && <p className="text-[11px] font-mono mt-1 opacity-70">Mã lỗi: {errorCode}</p>}
        </Notice>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.92fr)] lg:items-start">
        {/* Cột trái: Thông tin cơ bản */}
        <div className="min-w-0 space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-border/60 pb-3">
              <Sparkles size={16} className="text-primary" />
              <h3 className="font-semibold text-sm text-foreground">1. Thông tin màn chơi & SGK</h3>
            </div>

            <Field data-invalid={!!metadata.formState.errors.name}>
              <FieldLabel className="flex items-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Tên màn chơi (Tiếng Việt)
                <Help text="Tên ngắn gọn, dễ thương hiển thị trên bản đồ thế giới." />
              </FieldLabel>
              <Input
                placeholder="VD: Đếm Táo Cùng Nene, Tìm Số Còn Thiếu..."
                className="mt-1.5 rounded-xl font-medium"
                {...metadata.register("name")}
                onChange={(e) => {
                  metadata.register("name").onChange(e);
                  change();
                }}
              />
              <FieldError errors={[metadata.formState.errors.name]} />
            </Field>

            <Field data-invalid={!!metadata.formState.errors.prompt}>
              <FieldLabel className="flex items-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Câu hỏi & Giọng đọc bé nghe
                <Help text="Câu hỏi hiển thị trên bảng gỗ và phát âm thanh hướng dẫn bé." />
              </FieldLabel>
              <Input
                placeholder="VD: Bé hãy chọn số còn thiếu trên dòng suối nhé!"
                className="mt-1.5 rounded-xl"
                {...metadata.register("prompt")}
                onChange={(e) => {
                  metadata.register("prompt").onChange(e);
                  change();
                }}
              />
              <FieldError errors={[metadata.formState.errors.prompt]} />
            </Field>

<div className="space-y-1.5"><label htmlFor="game-grade" className="text-sm font-semibold">1. Lớp</label><select id="game-grade" className="w-full rounded-xl border border-input bg-background px-3 py-2" value={grade} onChange={e=>{setGrade(Number(e.target.value));setRegion("");setNodeId("");setDirty(true);}}><option value={0}>Chọn lớp trước</option>{[1,2,3,4,5].map(g=><option key={g} value={g}>Lớp {g}</option>)}</select><p className="text-xs text-muted-foreground">Chọn lớp → vùng đất → kỹ năng.</p></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center mb-1.5">
                  Vùng đất (Hòn đảo)
                  <Help text="Chọn đảo đặt trạm chơi; tham chiếu SGK là tùy chọn." />
                </label>
                <select
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  disabled={!grade}
                  value={region}
                  onChange={(e) => {
                    setRegion(e.target.value);
                    setNodeId("");
                    change();
                  }}
                >
                  <option value="">Chọn vùng đất của lớp</option>
                  {curriculum.data?.regions.filter(r=>r.grade_level===grade).map((r) => (
                    <option key={r.region_id} value={r.region_id}>
                      {r.name_vi}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center mb-1.5">
                  Tham chiếu SGK (tùy chọn)
                  <Help text="Không liên kết hoặc chưa đối chiếu SGK vẫn có thể xuất bản sau khi kiểm tra và chơi thử." />
                </label>
                <select
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  disabled={!region}
                  value={nodeId}
                  onChange={(e) => {
                    setNodeId(e.target.value);
                    change();
                  }}
                >
                  {nodeId === "__existing__" && <option value="__existing__">Giữ tham chiếu SGK hiện tại</option>}
                  <option value="">Không liên kết SGK</option>
                  {nodes.map((n) => (
                    <option key={n.node_id} value={n.node_id}>
                      Bài {n.topic_number}: {n.skill_name_vi}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <Field>
              <FieldLabel htmlFor="game-station-order">Thứ tự trạm trên bản đồ</FieldLabel>
              <Input id="game-station-order" type="number" min={1} step={1} value={orderIndex}
                disabled={!gameQuery.data?.blueprint.placementId || saving}
                onChange={e=>{setOrderIndex(e.target.value===""?"":Number(e.target.value));change();}}
                aria-describedby="game-station-order-help" />
              <p id="game-station-order-help" className="text-sm text-muted-foreground">
                {gameQuery.data?.blueprint.placementId
                  ? 'Nhập vị trí mới trong lớp và vùng hiện tại. Các trạm liên quan tự dời; vượt cuối tuyến sẽ đưa màn về cuối. Để trống để giữ nguyên thứ tự.'
                  : 'Màn chưa được gắn vào bản đồ. Gắn placement trước khi đổi thứ tự.'}
              </p>
            </Field>

            <div className="pt-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center mb-2.5">
                Mức độ nhận thức (3 Cấp sao)
                <Help text="Đánh giá theo 3 mức độ nhẹ nhàng phù hợp tâm lý học sinh lớp 1." />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {LEVELS.map((lvl) => {
                  const Icon = lvl.icon;
                  const isSel = level === lvl.value;
                  return (
                    <button
                      key={lvl.value}
                      type="button"
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                        isSel
                          ? `${lvl.color} ring-2 ring-primary shadow-sm font-semibold`
                          : "border-border/80 bg-background hover:bg-muted/60 text-muted-foreground"
                      }`}
                      onClick={() => {
                        setLevel(lvl.value);
                        change();
                      }}
                    >
                      <Icon size={20} className="mb-1.5" />
                      <span className="text-xs font-medium">{lvl.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tham số Gameplay Builder */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="flex items-center gap-2">
                <Gamepad2 size={16} className="text-primary" />
                <h3 className="font-semibold text-sm text-foreground">
                  2. Đề bài: {template.name}
                </h3>
              </div>
            </div>


            {/* Bộ chọn biến thể nếu mechanic hỗ trợ nhiều template */}
            {gameQuery.data?.blueprint?.mechanicType === "drag_drop" && (
              <div className="flex gap-2 p-1 bg-muted/50 rounded-xl border border-border/60">
                {[
                  { id: "addition", label: "Phép cộng (+)" },
                  { id: "subtraction", label: "Phép trừ (−)" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTemplateId(item.id);
                      change();
                    }}
                    className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg transition-all ${
                      templateId === item.id
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {gameQuery.data?.blueprint?.mechanicType === "compare_balance" && (
              <div className="flex gap-2 p-1 bg-muted/50 rounded-xl border border-border/60">
                {[
                  { id: "compare-side", label: "So sánh đồ vật" },
                  { id: "compare-sign", label: "Chọn dấu >, <, =" },
                  { id: "story", label: "Toán câu chuyện" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTemplateId(item.id);
                      change();
                    }}
                    className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg transition-all ${
                      templateId === item.id
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {isPhase3Profile(templateId)&&<Phase3Fields profile={templateId} drafts={phase3Drafts} onChange={text=>{setPhase3Drafts(cur=>({...cur,[templateId]:text}));change();}}/>}
            {template.id==='categories'&&<CategoryFields value={categories} onChange={next=>{setCategories(next);change();}}/>}
            {template.id==='match-groups'&&<MatchGroupsFields value={matchGroups} onChange={next=>{setMatchGroups(next);change();}}/>}
            {template.id==='picture-sums'&&<PictureSumsFields value={pictureSums} onChange={next=>{setPictureSums(next);change();}}/>}
            {template.id==='life-shapes'&&<LifeShapeFields value={lifeShapes} onChange={next=>{setLifeShapes(next);change();}}/>}
            {template.id==='composite'&&<CompositeFields value={composite} onChange={next=>{setComposite(next);change();}}/>}
            {isExtremeTemplate(template.id) && <ExtremeFields value={extreme} onChange={next=>{setExtreme(next);change();}}/>}
            <LegacyTeacherFields templateId={templateId} value={values} onChange={next=>{setValues(next);change();}}/>
          </div>
        </div>

        {/* Cột phải: Canvas xem trước và thao tác */}
        <aside className="min-w-0 space-y-6 lg:sticky lg:top-6">
          <DraftGamePreview blueprint={draftPreview.blueprint} invalid={draftPreview.invalid} />
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
            <h3 className="font-semibold text-sm text-foreground border-b border-border/60 pb-3 flex items-center gap-2">
              <Save size={16} className="text-primary" />
              Thao tác xuất bản
            </h3>

            <div className="space-y-2.5">
              <Button
                className="w-full gap-2 rounded-xl py-5 font-semibold shadow-md shadow-primary/20"
                onClick={() => saveGame(false)}
                disabled={saving}
              >
                {saving ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
                <span>Lưu thay đổi</span>
              </Button>

              <Button
                variant="outline"
                className="w-full gap-2 rounded-xl py-5 font-medium border-primary/30 hover:bg-primary/5 text-primary"
                onClick={() => saveGame(true)}
                disabled={saving}
              >
                <Play size={16} className="text-emerald-500 fill-emerald-500" />
                <span>Lưu & Chơi thử ngay</span>
              </Button>

              <Link href="/games" className="block pt-1">
                <Button variant="ghost" className="w-full rounded-xl text-muted-foreground hover:text-foreground">
                  Hủy bỏ
                </Button>
              </Link>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/30 p-3.5 space-y-2 text-xs text-muted-foreground mt-4">
              <div className="font-semibold text-foreground">Bảo vệ phiên bản an toàn:</div>
              <p>
                Khi bạn bấm lưu, hệ thống tự động ghi nhận phiên bản mới (Versioning). Dữ liệu điểm số và bài làm trước đó của học sinh hoàn toàn không bị ảnh hưởng.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
