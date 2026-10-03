"use client";

import {CategoryFields} from '@/src/components/admin/category-fields';
import {defaultCategories,validateCategories,categoryPrompt,categoryPayload} from '@/src/lib/category-builder';
import {LifeShapeFields} from '@/src/components/admin/life-shape-fields';
import {MatchGroupsFields} from '@/src/components/admin/match-groups-fields';
import {PictureSumsFields} from '@/src/components/admin/picture-sums-fields';
import {defaultMatchGroups,validateMatchGroups,matchGroupsPrompt} from '../../../../../../../packages/shared-types/src/match-groups';
import {defaultPictureSums,validatePictureSums,pictureSumsPrompt} from '../../../../../../../packages/shared-types/src/picture-sums';
import {defaultLife,validateLife,lifePrompt,lifePayload} from '@/src/lib/life-shape-builder';
import {CompositeFields} from '@/src/components/admin/composite-fields';
import {defaultComposite,validateComposite,compositePrompt,compositePayload} from '@/src/lib/composite-builder';
import {ExtremeFields} from '@/src/components/admin/extreme-fields';
import {isExtremeTemplate,extremeForTemplate,defaultExtreme,extremePayload,extremeBuilderPrompt} from '@/src/lib/extreme-builder';
import { Button } from "@/src/components/ui/button";
import {DEFAULT_FOREST_BOSS_POLICY,DEFAULT_FOREST_GAMEPLAY_POLICY,type GameplayPolicy} from "../../../../../../../packages/shared-types/src/gameplay-policy";
import { useRef, useState, useEffect, useMemo } from "react";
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
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  ArrowLeft,
  CheckCircle2,
  Search,
  ChevronDown,
  HelpCircle,
  Gamepad2,
  Sparkles,
  Layers,
  Leaf,
  Trees,
  Star,
  Play,
  Save,
} from "lucide-react";
import { PageHeader, Notice } from "@/src/components/admin/ui";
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

export default function NewGamePage() {
  const router = useRouter();
  const write = useAdminMutation();
  const curriculum = useAdminQuery<Curriculum>("/api/admin/curriculum");
  const picker = useRef<HTMLDetailsElement>(null);
  const didPrefill = useRef(false);

  const [templateId, setTemplateId] = useState("count");
  const [extreme, setExtreme] = useState(defaultExtreme);
  const [composite,setComposite]=useState(defaultComposite);
  const [lifeShapes,setLifeShapes]=useState(defaultLife);
  const [categories,setCategories]=useState(defaultCategories);
  const [matchGroups,setMatchGroups]=useState(defaultMatchGroups);
  const [pictureSums,setPictureSums]=useState(defaultPictureSums);
  const [search, setSearch] = useState("");
  const [values, setValues] = useState<BuilderValues>({
    ...DEFAULT_BUILDER_VALUES,
  });
  const [region, setRegion] = useState("");
  const [grade, setGrade] = useState(0);
  const [nodeId, setNodeId] = useState("");
  const [orderIndex, setOrderIndex] = useState<number | "">("");
  const [isBoss, setIsBoss] = useState(false);
  const [campaignConfig,setCampaignConfig]=useState<GameplayPolicy>({...DEFAULT_FOREST_GAMEPLAY_POLICY});
  const [currentMaxOrder, setCurrentMaxOrder] = useState<number>(0);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [validation, setValidation] = useState<{
    isValid: boolean;
    error?: string;
    questionCount?: number;
  } | null>(null);

  const metadata = useForm<{ name: string; prompt: string; level: number }>({
    resolver: zodResolver(gameMetadataSchema),
    mode: "onBlur",
    defaultValues: { name: "", prompt: "", level: 1 },
  });

  const { name, prompt, level } = metadata.watch();
  const setLevel = (level: number) =>
    metadata.setValue("level", level, { shouldDirty: true });

  useEffect(() => {
    if (!grade || !region) {setOrderIndex("");setCurrentMaxOrder(0);return;}
    let isMounted = true;
    fetch(`/api/learning/catalog?regionId=${region}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!isMounted || !data?.levels) return;
        const maxOrd = data.levels.reduce(
          (max: number, lvl: { order?: number; orderIndex?: number }) =>
            Math.max(max, lvl.order || lvl.orderIndex || 0),
          0
        );
        const next = maxOrd > 0 ? maxOrd + 1 : data.levels.length + 1;
        setCurrentMaxOrder(next - 1);
        setOrderIndex((prev) => (prev === "" || typeof prev === "number" ? next : prev));
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [region, grade]);

  useEffect(() => {
    if (didPrefill.current) return;
    const requested = new URLSearchParams(window.location.search).get(
      "curriculumNodeId",
    );
    const n = curriculum.data?.curriculumNodes.find(
      (n) => n.node_id === requested,
    );
    if (n) {
      setGrade(n.grade_level);
      setRegion(n.region_id);
      setNodeId(n.node_id);
      didPrefill.current = true;
    }
  }, [curriculum.data]);

  const template = GAME_TEMPLATES.find((t) => t.id === templateId)!;
  const draftPreview = useMemo(() => {
    try {
      const gameplayData = templateId === 'categories' ? categoryPayload(categories)
        : templateId === 'match-groups' ? validateMatchGroups(matchGroups)
        : templateId === 'picture-sums' ? validatePictureSums(pictureSums)
        : templateId === 'life-shapes' ? lifePayload(lifeShapes)
        : templateId === 'composite' ? compositePayload(composite)
        : isExtremeTemplate(templateId) ? extremePayload(extreme)
        : builderPayload(templateId, values);
      const questionPromptVi = prompt.trim() || (templateId === 'categories' ? categoryPrompt(categories)
        : templateId === 'match-groups' ? matchGroupsPrompt(matchGroups)
        : templateId === 'picture-sums' ? pictureSumsPrompt()
        : templateId === 'life-shapes' ? lifePrompt(lifeShapes)
        : templateId === 'composite' ? compositePrompt(composite)
        : isExtremeTemplate(templateId) ? extremeBuilderPrompt(extreme)
        : `Bé hãy cùng Nene chơi ${name.trim()} nhé!`);
      return { blueprint: { levelId: `admin-${templateId}`, mechanicType: template.mechanic, gameplayData, questionPromptVi, nameVi: name.trim() || template.name }, invalid: false };
    } catch {
      return { blueprint: null, invalid: true };
    }
  }, [template, templateId, categories, matchGroups, pictureSums, lifeShapes, composite, extreme, values, prompt, name]);
  const supportedTemplateCount = GAME_TEMPLATES.length;
  const supportedMechanicCount = new Set(GAME_TEMPLATES.map((item) => item.mechanic)).size;
  const node = curriculum.data?.curriculumNodes.find(
    (n) => n.node_id === nodeId,
  );
  const nodes =
    curriculum.data?.curriculumNodes.filter(
      (n) => n.region_id === region && n.grade_level === grade,
    ) || [];

  const shown = GAME_TEMPLATES.filter((t) =>
    (t.name + " " + t.group + " " + t.description)
      .toLocaleLowerCase("vi")
      .includes(search.toLocaleLowerCase("vi")),
  );

  const change = () => {
    setDirty(true);
    setValidation(null);
    setError("");
  };

  useUnsavedChanges(dirty && !saving);

  function numberField(
    key: keyof BuilderValues,
    label: string,
    min = 0,
    max = 10,
  ) {
    return (
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-foreground block">
          {label}
        </label>
        <input
          type="number"
          min={min}
          max={max}
          required
          value={values[key] as number}
          onChange={(e) =>
            setValues({ ...values, [key]: Number(e.target.value) })
          }
          className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
    );
  }

  function failure(e: unknown) {
    setError(
      e instanceof Error
        ? builderError(e instanceof AdminHttpError && e.code ? e.code : e.message)
        : "Không thực hiện được thao tác.",
    );
    setErrorCode(e instanceof AdminHttpError ? e.code || "" : "");
  }

  async function validate() {
    setError("");
    if (!draftPreview.blueprint) { setError("Thông số hiện chưa hợp lệ; hãy sửa dữ liệu để tạo preview trước khi kiểm tra."); return; }
    try {
      const r = await write.mutateAsync({
        url: "/api/admin/games/validate",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mechanicType: template.mechanic,
            levelId: draftPreview.blueprint.levelId,
            questionPromptVi: draftPreview.blueprint.questionPromptVi,
            nameVi: draftPreview.blueprint.nameVi,
            gameplayData: draftPreview.blueprint?.gameplayData,
          }),
        },
      });
      setValidation(await r.json());
    } catch (e) {
      failure(e);
    }
  }

  async function save() {
    if (!(await metadata.trigger(undefined, { shouldFocus: true }))) return;
    if (!draftPreview.blueprint) { setError("Thông số hiện chưa hợp lệ; hãy sửa dữ liệu để lưu game."); return; }
    if (!grade || !region) {setError("Chọn lớp rồi chọn vùng đất trước khi lưu.");return;}
    setSaving(true);
    setError("");
    try {
      const r = await write.mutateAsync({
        url: "/api/admin/games",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            regionId: region,
            mechanicType: template.mechanic,
            nameVi: name.trim(),
            cognitiveLevel: level,
            gradeLevel: grade,
            curriculumNodeId: nodeId || undefined,
            questionPromptVi: draftPreview.blueprint?.questionPromptVi,
            gameplayData: draftPreview.blueprint?.gameplayData,
            publishImmediately: false,
            orderIndex:
              typeof orderIndex === "number" && orderIndex > 0
                ? orderIndex
                : undefined,
            isBoss: Boolean(isBoss),
            campaignConfig,
          }),
        },
      });
      const b = await r.json();
      setDirty(false);
      router.push(`/games/${b.blueprintId}/preview`);
    } catch (e) {
      failure(e);
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-[1800px] mx-auto pb-16">
      <PageHeader
        title="Tạo Màn Game Cho Bé"
        description="Chỉnh thông số ở bên trái và xem cấu hình Canvas cập nhật trực tiếp ở bên phải."
        icon={Plus}
        actions={
          <Link
            href="/games"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-border/80 bg-card hover:bg-muted text-foreground transition-all shadow-sm active:scale-[0.98]"
          >
            <ArrowLeft size={16} />
            Kho game
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.12fr)_minmax(420px,0.88fr)] xl:items-start">
      <form
        className="min-w-0 space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          void save();
        }}
        onChange={change}
      >
        {/* Section 1: Template Selection */}
        <section className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-bold">1</span>
              Chọn Cách Chơi (Mini-Game Mechanic)
            </h2>
            <span className="text-xs text-muted-foreground font-medium">{supportedTemplateCount} mẫu tương tác · {supportedMechanicCount} cơ chế hỗ trợ</span>
          </div>

          <details ref={picker} className="admin-template-picker">
            <summary>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                  <Gamepad2 size={20} />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {template.group}
                  </div>
                  <strong className="text-sm font-bold text-foreground block">
                    {template.name}
                  </strong>
                </div>
              </div>
              <ChevronDown size={18} className="text-muted-foreground" />
            </summary>

            <div className="space-y-3 border-t border-border/60 p-4 bg-muted/20">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
                <input
                  aria-label="Tìm dạng mini-game"
                  placeholder="Tìm dạng chơi: đếm, ghép hình, phép tính, so sánh…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-border/80 bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="admin-template-options">
                {shown.map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    disabled={Boolean((t as any).disabled)}
                    aria-pressed={templateId === t.id}
                    onClick={() => {
                      setTemplateId(t.id);
                      setLevel(t.level);
                      setValues({ ...DEFAULT_BUILDER_VALUES });
                      setExtreme(extremeForTemplate(t.id));setComposite(defaultComposite());setLifeShapes(defaultLife());setCategories(defaultCategories());setMatchGroups(defaultMatchGroups());setPictureSums(defaultPictureSums());
                      change();
                      setSearch("");
                      if (picker.current) picker.current.open = false;
                    }}
                    className="admin-template-option group"
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                        {t.name}
                      </span>
                      <span className="text-[10px] font-medium uppercase px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                        {t.group}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground line-clamp-2">
                      {(t as any).disabled ? "Chưa hỗ trợ trong Admin" : t.description}
                    </span>
                  </button>
                ))}
                {!shown.length && (
                  <p className="text-xs text-muted-foreground col-span-full py-4 text-center">
                    Không tìm thấy mẫu phù hợp.
                  </p>
                )}
              </div>
            </div>
          </details>

          <p className="text-xs text-muted-foreground italic">
            💡 {template.description}
          </p>
        </section>

        {/* Section 2: Game Content & Level */}
        <section className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-bold">2</span>
              Nội Dung & Dữ Liệu Bài Toán
            </h2>
          </div>

          <Field data-invalid={!!metadata.formState.errors.name}>
            <FieldLabel htmlFor="game-name">Tên trò chơi cho bé</FieldLabel>
            <Input
              id="game-name"
              {...metadata.register("name")}
              aria-invalid={!!metadata.formState.errors.name}
              aria-describedby="game-name-error"
              placeholder="Ví dụ: Thu hoạch táo cùng Sóc Nene, Đếm hạt sồi vàng…"
            />
            <FieldError
              id="game-name-error"
              errors={[metadata.formState.errors.name]}
            />
          </Field>

          {/* Dynamic Builder Fields */}
          <div className="grid gap-4 sm:grid-cols-2 pt-1">
            {templateId==='categories'&&<CategoryFields value={categories} onChange={next=>{setCategories(next);change();}}/>}
            {templateId==='match-groups'&&<MatchGroupsFields value={matchGroups} onChange={next=>{setMatchGroups(next);change();}}/>}
            {templateId==='picture-sums'&&<PictureSumsFields value={pictureSums} onChange={next=>{setPictureSums(next);change();}}/>}
            {templateId==='life-shapes'&&<LifeShapeFields value={lifeShapes} onChange={next=>{setLifeShapes(next);change();}}/>}
            {templateId==='composite'&&<CompositeFields value={composite} onChange={next=>{setComposite(next);change();}}/>}
            {isExtremeTemplate(templateId) && <ExtremeFields value={extreme} onChange={next=>{setExtreme(next);change();}}/>}
            {templateId === "count" && (
              <>
                {numberField("count", "Số đồ vật cần đếm (0–10)", 1)}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground block">
                    Loại đồ vật tương tác
                  </label>
                  <select
                    value={values.objectType}
                    onChange={(e) =>
                      setValues({ ...values, objectType: e.target.value })
                    }
                    className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="apple_red">🍎 Táo đỏ tươi</option>
                    <option value="acorn_gold">🌰 Quả sồi vàng cổ tích</option>
                  </select>
                </div>
              </>
            )}

            {["compare-side", "compare-sign", "boss"].includes(templateId) && (
              <>
                {numberField("left", "Số lượng bên trái (0–10)")}
                {numberField("right", "Số lượng bên phải (0–10)")}
              </>
            )}

            {["addition", "subtraction", "story", "boss"].includes(templateId) && (
              <>
                {numberField(
                  "a",
                  templateId === "story"
                    ? "Số quả lê của Gấu ban đầu"
                    : "Số đồ vật ban đầu (a)",
                )}
                {numberField(
                  "b",
                  templateId === "story"
                    ? "Số quả lê Nhím mang đến thêm"
                    : templateId === "subtraction"
                      ? "Số đồ vật bớt đi (b)"
                      : "Số đồ vật thêm vào (b)",
                )}
              </>
            )}

            {templateId === "number-line" && (
              <>
                {numberField("start", "Số bắt đầu dãy (0–7)", 0, 7)}
                {numberField("length", "Độ dài dãy số (2–8)", 2, 8)}
                {numberField("missing", "Vị trí số khuyết (1 đến độ dài)", 1, values.length || 5)}
              </>
            )}

            {templateId === "sorting" && (
              <>
                {numberField("start", "Số bắt đầu dãy (0–7)", 0, 7)}
                {numberField("length", "Số lượng quả trứng cần xếp (2–6)", 2, 6)}
              </>
            )}

            {templateId === "shapes" && (
              <div className="sm:col-span-2 space-y-2">
                <label className="text-xs font-semibold text-foreground block">
                  Các hình học bé cần ghép
                </label>
                <div className="flex flex-wrap gap-3">
                  {[
                    { id: "circle", label: "⚪ Hình tròn" },
                    { id: "square", label: "🟦 Hình vuông" },
                    { id: "triangle", label: "🔺 Hình tam giác" },
                    { id: "rectangle", label: "▭ Hình chữ nhật" },
                  ].map((s) => {
                    const checked = values.shapes.includes(s.id);
                    return (
                      <label
                        key={s.id}
                        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border cursor-pointer transition-all ${
                          checked
                            ? "border-primary bg-primary/10 text-primary font-medium"
                            : "border-border/80 bg-card hover:bg-muted text-foreground"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const next = e.target.checked
                              ? [...values.shapes, s.id]
                              : values.shapes.filter((x) => x !== s.id);
                            setValues({ ...values, shapes: next });
                            change();
                          }}
                          className="h-4 w-4 rounded accent-primary"
                        />
                        <span className="text-xs">{s.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Cognitive Levels (Thang 3 Mức Nhận Thức) */}
          <div className="space-y-3 pt-3 border-t border-border/60">
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
                Mức độ nhận thức (Thang 3 Mức Bộ GD&ĐT)
              </label>
              <Help text="Thang đánh giá dịu êm của Bộ GD&ĐT: Mức 1 (Nhận biết/Chiếc lá), Mức 2 (Kết nối/Cành cây), Mức 3 (Vận dụng/Ngôi sao). Không dùng % điểm số khô khan." />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {LEVELS.map((l) => {
                const Icon = l.icon;
                const active = level === l.value;
                return (
                  <button
                    type="button"
                    key={l.value}
                    onClick={() => setLevel(l.value)}
                    className={`flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                      active
                        ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary"
                        : "border-border/80 bg-card hover:bg-muted/50"
                    }`}
                  >
                    <div className={`flex h-8 w-8 items-center justify-center rounded-xl shrink-0 border ${l.color}`}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-foreground">
                        {l.name}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                        {l.help}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Vị Trí Bản Đồ & Mục Tiêu SGK */}
        <section className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-bold">3</span>
              Thiết Lập Vị Trí Bản Đồ & Mục Tiêu SGK
            </h2>
            <span className="text-xs text-muted-foreground font-medium">Bản đồ thế giới & Sư phạm</span>
          </div>

<div className="space-y-1.5"><label htmlFor="game-grade" className="text-sm font-semibold">1. Lớp</label><select id="game-grade" className="w-full rounded-xl border border-input bg-background px-3 py-2" value={grade} onChange={e=>{setGrade(Number(e.target.value));setRegion("");setNodeId("");setDirty(true);}}><option value={0}>Chọn lớp trước</option>{[1,2,3,4,5].map(g=><option key={g} value={g}>Lớp {g}</option>)}</select><p className="text-xs text-muted-foreground">Chọn lớp → vùng đất → kỹ năng.</p></div>
          {/* Map Placement Settings */}
          <div className="grid gap-4 sm:grid-cols-3 p-4 rounded-xl border border-border/70 bg-muted/20">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <label className="text-xs font-semibold text-foreground block">
                  2. Vùng đất (Island)
                </label>
                <Help text="Chọn đại lục mà màn chơi sẽ xuất hiện trên bản đồ thế giới của bé." />
              </div>
              <select
                disabled={!grade}
                value={region}
                onChange={(e) => {
                  setRegion(e.target.value);
                  setNodeId("");
                }}
                className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">{grade ? "Chọn vùng đất của lớp" : "Chọn lớp trước"}</option>
                {curriculum.data?.regions
                  .filter((r) => r.grade_level === grade)
                  .map((r) => (
                    <option
                      key={r.region_id}
                      value={r.region_id}
                      disabled={!r.is_active}
                    >
                      {r.name_vi}
                      {!r.is_active ? " — chưa mở" : ""}
                    </option>
                  ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <label className="text-xs font-semibold text-foreground block">
                  Thứ tự trạm trên bản đồ
                </label>
                <Help text={`Thứ tự trạm (Màn số mấy) trên đường mòn. Hiện tại vùng này có ${currentMaxOrder} trạm. Nếu chọn số đã tồn tại, hệ thống sẽ tự động chèn vào và dời các trạm sau lên 1 nấc.`} />
              </div>
              <input
                type="number"
                min={1}
                max={99}
                value={orderIndex}
                onChange={(e) => {
                  const val = e.target.value === "" ? "" : Number(e.target.value);
                  setOrderIndex(val);
                }}
                placeholder={`Màn ${currentMaxOrder + 1}`}
                className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <span className="text-[11px] text-muted-foreground block">
                Mặc định: <strong>Màn {currentMaxOrder + 1}</strong> (nối tiếp cuối bản đồ)
              </span>
            </div>

            <div className="space-y-1.5 flex flex-col justify-end">
              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-border/80 bg-card hover:bg-muted/40 cursor-pointer transition-all">
                <input
                  type="checkbox"
                  checked={isBoss}
                  onChange={(e) => {const checked=e.target.checked;setIsBoss(checked);setCampaignConfig(checked?{...DEFAULT_FOREST_BOSS_POLICY}:{...DEFAULT_FOREST_GAMEPLAY_POLICY});change();}}
                  className="h-4 w-4 rounded accent-primary"
                />
                <div>
                  <span className="text-xs font-bold text-foreground block">
                    🚩 Màn Thử Thách Boss
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Cắm cờ đỏ lớn & thử thách đặc biệt
                  </span>
                </div>
              </label>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 p-4 rounded-xl border border-border/70 bg-muted/20">
            <div className="space-y-1.5"><label className="text-xs font-semibold">Số lượt cần hoàn thành</label><input type="number" min={isBoss?1:3} max={10} value={campaignConfig.playsRequired} onChange={e=>{setCampaignConfig({...campaignConfig,playsRequired:Number(e.target.value)});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
            <div className="space-y-1.5"><label className="text-xs font-semibold">Sồi thưởng lần đầu</label><input type="number" min={0} max={999} value={campaignConfig.reward.acorns} onChange={e=>{setCampaignConfig({...campaignConfig,reward:{...campaignConfig.reward,acorns:Number(e.target.value)}});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
            <div className="space-y-1.5"><label className="text-xs font-semibold">Sao thưởng lần đầu</label><input type="number" min={0} max={3} value={campaignConfig.reward.stars} onChange={e=>{setCampaignConfig({...campaignConfig,reward:{...campaignConfig.reward,stars:Number(e.target.value)}});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
            <div className="space-y-1.5"><label className="text-xs font-semibold">Sồi khi chơi lại hoàn tất</label><input type="number" min={0} max={999} value={isBoss?(campaignConfig.boss?.replayAcorns??campaignConfig.replay.acorns):campaignConfig.replay.acorns} onChange={e=>{const acorns=Number(e.target.value);setCampaignConfig({...campaignConfig,replay:{...campaignConfig.replay,acorns},...(isBoss?{boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),replayAcorns:acorns}}:{})});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
            <div className="space-y-1.5"><label className="text-xs font-semibold">Sao khi chơi lại hoàn tất</label><input type="number" min={0} max={3} value={isBoss?(campaignConfig.boss?.replayStars??campaignConfig.replay.stars):campaignConfig.replay.stars} onChange={e=>{const stars=Number(e.target.value);setCampaignConfig({...campaignConfig,replay:{...campaignConfig.replay,stars},...(isBoss?{boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),replayStars:stars}}:{})});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
            <div className="space-y-1.5"><label className="text-xs font-semibold">Sai cùng câu để mở gợi ý</label><input type="number" min={1} max={20} value={campaignConfig.answerHint.wrongAttemptsToShowIcon} onChange={e=>{setCampaignConfig({...campaignConfig,answerHint:{...campaignConfig.answerHint,wrongAttemptsToShowIcon:Number(e.target.value)}});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
            <div className="space-y-1.5"><label className="text-xs font-semibold">Số lần làm lại trong Hộp thư</label><input type="number" min={0} max={5} value={campaignConfig.retry.mailboxRetryLimit} onChange={e=>{setCampaignConfig({...campaignConfig,retry:{...campaignConfig.retry,mailboxRetryLimit:Number(e.target.value)}});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
            {isBoss&&<>
              <div className="space-y-1.5"><label className="text-xs font-semibold">Số mini-game trong boss</label><input type="number" min={1} max={10} value={campaignConfig.boss?.rounds||10} onChange={e=>{setCampaignConfig({...campaignConfig,boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),rounds:Number(e.target.value)}});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
              <div className="space-y-1.5"><label className="text-xs font-semibold">Asset nhân vật boss (ID dùng chung)</label><input value={campaignConfig.boss?.actorAssetId||''} onChange={e=>{setCampaignConfig({...campaignConfig,boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),actorAssetId:e.target.value}});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
              <div className="space-y-1.5"><label className="text-xs font-semibold">Asset vật phẩm đếm thử thách</label><input value={campaignConfig.boss?.progressItemAssetId||''} onChange={e=>{setCampaignConfig({...campaignConfig,boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),progressItemAssetId:e.target.value}});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
              <div className="space-y-1.5"><label className="text-xs font-semibold">Tên vật phẩm cần thu thập</label><input value={campaignConfig.boss?.progressItemNameVi||''} onChange={e=>{setCampaignConfig({...campaignConfig,boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),progressItemNameVi:e.target.value}});change();}} className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm" /></div>
              <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={campaignConfig.boss?.selectDistinctLevels!==false} onChange={e=>{setCampaignConfig({...campaignConfig,boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),selectDistinctLevels:e.target.checked}});change();}} /> Không lặp trạm trong boss</label>
              <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={campaignConfig.boss?.sortByDifficultyAscending!==false} onChange={e=>{setCampaignConfig({...campaignConfig,boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),sortByDifficultyAscending:e.target.checked}});change();}} /> Sắp độ khó tăng dần</label>
              <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={campaignConfig.boss?.replayBadge===true} onChange={e=>{setCampaignConfig({...campaignConfig,boss:{...(campaignConfig.boss||DEFAULT_FOREST_BOSS_POLICY.boss!),replayBadge:e.target.checked}});change();}} /> Tặng lại huy hiệu khi chơi boss lại</label>
            </>}
            <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={campaignConfig.retry.immediatelyRepeatWrongQuestion} onChange={e=>{setCampaignConfig({...campaignConfig,retry:{...campaignConfig.retry,immediatelyRepeatWrongQuestion:e.target.checked}});change();}} /> Làm lại câu sai ngay</label>
            <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={campaignConfig.answerHint.revealOnlyWhenTapped} onChange={e=>{setCampaignConfig({...campaignConfig,answerHint:{...campaignConfig.answerHint,revealOnlyWhenTapped:e.target.checked}});change();}} /> Chỉ hiện đáp án khi bé chạm biểu tượng</label>
          </div>


          {/* SGK Curriculum linkage */}
          <details className="rounded-xl border border-border/70 p-4 bg-muted/10">
            <summary className="cursor-pointer text-sm font-semibold text-primary hover:underline">
              {node
                ? `Đã liên kết mục tiêu SGK: ${node.skill_name_vi}`
                : "Liên kết với chuẩn kỹ năng SGK Kết Nối Tri Thức (Tùy chọn)"}
            </summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-1">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground block">
                  Kỹ năng bài học theo khung SGK
                </label>
                <select
                  disabled={!region}
                  value={nodeId}
                  onChange={(e) => setNodeId(e.target.value)}
                  className="w-full rounded-xl border border-border/85 bg-card px-3.5 py-2.5 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Chưa gắn — lưu nháp và chơi thử trước</option>
                  {nodes.map((n) => (
                    <option key={n.node_id} value={n.node_id}>
                      {n.skill_name_vi} · {n.topic_name_vi}
                      {!n.is_verified ? " — chưa đối chiếu" : ""}
                    </option>
                  ))}
                </select>
              </div>

              {node && (
                <p className="text-xs text-muted-foreground">
                  Chủ đề: <strong>{node.topic_name_vi}</strong>.{" "}
                  {node.is_verified
                    ? "✓ Đã đối chiếu chính thức với ấn bản SGK Kết Nối Tri Thức."
                    : "Chưa đối chiếu; sẽ được thẩm định trước khi xuất bản chính thức."}
                </p>
              )}
            </div>
          </details>
        </section>

        {/* Section 4: Validation & Save Actions */}
        <section className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-xl border-border/80 bg-background hover:bg-muted"
              disabled={write.isPending}
              onClick={validate}
            >
              <CheckCircle2 size={16} className="text-emerald-600" />
              {write.isPending ? "Đang kiểm tra…" : "Kiểm tra luật và tính đáp án"}
            </Button>
            <Help text="Hệ thống tự động tính toán đáp án toán học, bảo đảm tính đúng đắn 100% không để xảy ra câu đố vô nghiệm." />
          </div>

          {validation && (
            <Notice tone={validation.isValid ? "success" : "error"}>
              {validation.isValid
                ? `✓ Luật và đáp án hoàn toàn hợp lệ${validation.questionCount ? ` (${validation.questionCount} lượt chơi)` : ""}. Sẵn sàng lưu bản nháp!`
                : builderError(validation.error || "Kiểm tra lại số liệu đã nhập.")}
            </Notice>
          )}

          {error && (
            <Notice tone="error">
              {error}
              {errorCode ? <span className="mt-1 block text-xs opacity-75">Mã lỗi: {errorCode}</span> : null}
            </Notice>
          )}

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-border/60">
            <Link
              href="/games"
              className="px-4 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              Hủy bỏ
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:brightness-110 shadow-md shadow-primary/25 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Đang lưu game…" : "Lưu bản nháp & Chơi thử ngay"}
            </button>
          </div>
        </section>
      </form>
      <aside className="min-w-0 xl:sticky xl:top-6">
        <DraftGamePreview blueprint={draftPreview.blueprint} invalid={draftPreview.invalid} />
      </aside>
      </div>
    </div>
  );
}
