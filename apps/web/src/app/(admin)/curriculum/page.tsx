"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import {
  Network,
  Plus,
  Gamepad2,
  Search,
  BookOpen,
  CheckCircle2,
  Layers,
  Loader2,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { curriculumFormSchema } from "@/src/lib/admin-form-schemas";
import {
  AdminQueryError,
  useAdminQuery,
  useAdminMutation,
  useAdminIdentity,
} from "@/src/lib/admin-query";
import {
  PageHeader,
  Modal,
  Notice,
  LoadingSkeleton,
  EmptyState,
} from "@/src/components/admin/ui";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/src/components/ui/card";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/src/components/ui/tabs";
import { Badge } from "@/src/components/ui/badge";
import { Switch } from "@/src/components/ui/switch";
import { Input } from "@/src/components/ui/input";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/src/components/ui/field";
type Region = {
  grade_level: number;
  region_id: string;
  name_vi: string;
  total_core_levels: number;
  is_active: boolean;
};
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
type Stat = {
  grade_level: number;
  region_id: string;
  target_skill_id: string;
  total_games: string;
  published_games: string;
};
type Form = z.infer<typeof curriculumFormSchema>;
export default function CurriculumPage() {
  const identity = useAdminIdentity();
  const verification = useAdminMutation();
  const verificationBusy = useRef(false);
  const [savingVerification, setSavingVerification] = useState<string>();
  const [verificationNotices, setVerificationNotices] = useState<Record<string, { tone: "success" | "error"; text: string }>>({});
  const [grade, setGrade] = useState(1);
  const [regionId, setRegionId] = useState("number_forest"),
    [search, setSearch] = useState(""),
    [open, setOpen] = useState(false),
    [error, setError] = useState("");
  const query = useAdminQuery<{
      regions: Region[];
      curriculumNodes: Node[];
      gameStats: Stat[];
    }>("/api/admin/curriculum", 300_000),
    write = useAdminMutation();
  const form = useForm<Form>({
    resolver: zodResolver(curriculumFormSchema),
    mode: "onBlur",
    defaultValues: {
      gradeLevel: 1,
      nodeId: "",
      targetSkillId: "",
      topicNumber: 1,
      topicNameVi: "",
      skillNameVi: "",
      isVerified: false,
    },
  });
  const regions = query.data?.regions.filter(r=>r.grade_level===grade) || [],
    nodes = (query.data?.curriculumNodes || []).filter(
      (n) => n.region_id === regionId && n.grade_level === grade,
    ),
    region = regions.find((r) => r.region_id === regionId),
    stats = (query.data?.gameStats || []).filter(
      (s) => s.region_id === regionId && s.grade_level === grade,
    );
  const filtered = nodes.filter((n) =>
    (n.skill_name_vi + " " + n.topic_name_vi)
      .toLocaleLowerCase("vi")
      .includes(search.toLocaleLowerCase("vi")),
  );
  const topics = [...new Set(filtered.map((n) => n.topic_number))].sort(
    (a, b) => a - b,
  );
  async function save(values: Form) {
    setError("");
    try {
      await write.mutateAsync({
        url: "/api/admin/curriculum",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, regionId }),
        },
      });
      setOpen(false);
      form.reset();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  async function setVerified(node: Node, isVerified: boolean) {
    if (verificationBusy.current || identity?.role !== "admin") return;
    verificationBusy.current = true;
    setSavingVerification(node.node_id);
    setVerificationNotices(old => { const next = { ...old }; delete next[node.node_id]; return next; });
    try {
      const response = await verification.mutateAsync({
        url: "/api/admin/curriculum",
        init: { method: "PATCH", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nodeId: node.node_id, regionId: node.region_id, gradeLevel: node.grade_level, isVerified }) },
      });
      const saved = await response.json() as { nodeId: string; isVerified: boolean };
      query.setData(old => old ? { ...old, curriculumNodes: old.curriculumNodes.map(n => n.node_id === saved.nodeId ? { ...n, is_verified: saved.isVerified } : n) } : old);
      setVerificationNotices(old => ({ ...old, [node.node_id]: { tone: "success", text: saved.isVerified ? "Đã lưu: kỹ năng đã đối chiếu SGK." : "Đã lưu: kỹ năng chưa đối chiếu SGK." } }));
    } catch (e) {
      setVerificationNotices(old => ({ ...old, [node.node_id]: { tone: "error", text: (e as Error).message } }));
    } finally {
      verificationBusy.current = false;
      setSavingVerification(undefined);
    }
  }
  function textField(
    key: "nodeId" | "targetSkillId" | "topicNameVi" | "skillNameVi",
    label: string,
    help?: string,
  ) {
    const err = form.formState.errors[key];
    return (
      <Field data-invalid={!!err}>
        <FieldLabel htmlFor={`curr-${key}`}>{label}</FieldLabel>
        <Input
          id={`curr-${key}`}
          {...form.register(key)}
          aria-invalid={!!err}
          aria-describedby={
            err ? `curr-${key}-error` : help ? `curr-${key}-help` : undefined
          }
        />
        {help && (
          <FieldDescription id={`curr-${key}-help`}>{help}</FieldDescription>
        )}
        {err && <FieldError id={`curr-${key}-error`} errors={[err]} />}
      </Field>
    );
  }
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Chương trình & kỹ năng"
        description="Quản lý mục tiêu học tập lớp 1–5 và nội dung gắn với từng chủ đề."
        icon={Network}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/games/new">
                <Gamepad2 data-icon="inline-start" />
                Tạo game
              </Link>
            </Button>
            <Button
              onClick={() => {
                setError("");
                form.setValue("gradeLevel",grade);
                setOpen(true);
              }}
            >
              <Plus data-icon="inline-start" />
              Thêm kỹ năng
            </Button>
          </>
        }
      />
      <label className="text-sm font-medium">Lớp<select aria-label="Lớp kỹ năng" value={grade} onChange={e=>{setGrade(Number(e.target.value));setRegionId("");setSearch("");}} className="ml-3 rounded-lg border border-input bg-background p-2">{[1,2,3,4,5].map(g=><option key={g} value={g}>Lớp {g}</option>)}</select></label>
      <p className="text-sm text-muted-foreground">Bật “Đã đối chiếu SGK” sau khi kiểm tra kỹ năng với ấn bản sách đang dùng. Trạng thái được lưu ngay; chỉ quản trị viên có quyền xuất bản được thay đổi. SGK là tham chiếu tùy chọn: trạng thái này không chặn xuất bản và không tự ẩn game.</p>
      <AdminQueryError query={query} />
      {query.isPending ? (
        <LoadingSkeleton />
      ) : (
        query.data && (
          <Tabs
            value={regionId}
            onValueChange={(id) => {
              setRegionId(id);
              setSearch("");
            }}
            className="flex flex-col gap-6"
          >
            <div className="overflow-x-auto pb-1">
              <TabsList
                aria-label="Các vùng học tập"
                className="h-auto w-max justify-start gap-1 p-1.5"
              >
                {regions.map((r) => (
                  <TabsTrigger
                    key={r.region_id}
                    value={r.region_id}
                    className="gap-2 px-4 py-2"
                  >
                    {r.name_vi}
                    {r.is_active && (
                      <span
                        aria-label="Đang mở"
                        className="size-1.5 rounded-full bg-emerald-500"
                      />
                    )}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {regions.map((r) => (
              <TabsContent
                value={r.region_id}
                key={r.region_id}
                className="mt-0 flex flex-col gap-6"
              >
                <Card>
                  <CardHeader className="flex-row flex-wrap items-start justify-between gap-6">
                    <div className="flex flex-col gap-2">
                      <Badge variant="secondary" className="w-fit">
                        {r.is_active ? "Đang mở" : "Vùng chưa mở"}
                      </Badge>
                      <CardTitle>{r.name_vi}</CardTitle>
                      <CardDescription>
                        Lớp {grade} · Bộ Kết nối tri
                        thức với cuộc sống
                      </CardDescription>
                    </div>

                    <div className="flex gap-8">
                      <div>
                        <p className="text-xs text-muted-foreground">Kỹ năng</p>
                        <p className="mt-1 text-2xl font-semibold tabular-nums">
                          {nodes.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Game đang gắn
                        </p>
                        <p className="mt-1 text-2xl font-semibold tabular-nums">
                          {stats.reduce((a, s) => a + Number(s.total_games), 0)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Đã đối chiếu
                        </p>
                        <p className="mt-1 text-2xl font-semibold tabular-nums">
                          {nodes.filter((n) => n.is_verified).length}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Layers size={16} />
                    {topics.length} chủ đề · {filtered.length} kỹ năng
                  </div>
                  <div className="relative w-full max-w-xs">
                    <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                    <Input
                      aria-label="Tìm kỹ năng hoặc chủ đề"
                      placeholder="Tìm kỹ năng hoặc chủ đề…"
                      className="pl-9"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>
                {!filtered.length ? (
                  <EmptyState
                    title={
                      search
                        ? "Không tìm thấy kỹ năng"
                        : "Chưa có kỹ năng trong vùng này"
                    }
                    description={
                      search
                        ? "Thử từ khóa khác hoặc xóa bộ lọc."
                        : "Thêm mục tiêu học tập để gắn nội dung game."
                    }
                    action={
                      !search && (
                        <Button onClick={() => setOpen(true)}>
                          <Plus />
                          Thêm kỹ năng
                        </Button>
                      )
                    }
                  />
                ) : (
                  topics.map((topic) => (
                    <Card key={topic} className="overflow-hidden">
                      <CardHeader className="flex-row items-center justify-between gap-4 border-b bg-muted/40 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex size-8 items-center justify-center rounded-lg bg-secondary text-sm font-semibold text-secondary-foreground">
                            {topic}
                          </span>
                          <CardTitle>
                            {
                              filtered.find((n) => n.topic_number === topic)
                                ?.topic_name_vi
                            }
                          </CardTitle>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {
                            filtered.filter((n) => n.topic_number === topic)
                              .length
                          }{" "}
                          kỹ năng
                        </span>
                      </CardHeader>
                      <CardContent className="divide-y p-0">
                        {filtered
                          .filter((n) => n.topic_number === topic)
                          .map((n) => {
                            const stat = stats.find(
                              (s) => s.target_skill_id === n.target_skill_id,
                            );
                            return (
                              <div
                                key={n.node_id}
                                className="flex flex-col justify-between gap-4 px-6 py-5 transition-colors hover:bg-muted/40 md:flex-row md:items-center"
                              >
                                <div className="flex flex-col gap-2">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-medium">
                                      {n.skill_name_vi}
                                    </span>
                                    <Badge
                                      variant="outline"
                                      className={
                                        n.is_verified
                                          ? "admin-badge admin-badge-success"
                                          : "admin-badge admin-badge-warning"
                                      }
                                    >
                                      {n.is_verified ? (
                                        <CheckCircle2 size={12} />
                                      ) : (
                                        <BookOpen size={12} />
                                      )}{" "}
                                      {n.is_verified
                                        ? "Đã đối chiếu"
                                        : "Chưa đối chiếu"}
                                    </Badge>
                                  </div>
                                  {verificationNotices[n.node_id] && <Notice tone={verificationNotices[n.node_id].tone}>{verificationNotices[n.node_id].text}</Notice>}
                                  <details className="text-xs text-muted-foreground">
                                    <summary className="cursor-pointer">
                                      Thông tin kỹ thuật
                                    </summary>
                                    <p className="mt-2 font-mono">
                                      {n.node_id} · {n.target_skill_id}
                                    </p>
                                  </details>
                                </div>
                                <div className="flex flex-wrap items-center gap-5">
                                  <Field orientation="horizontal" className="w-auto">
                                    <Switch id={`verified-${n.node_id}`} checked={n.is_verified}
                                      aria-label={`Đã đối chiếu SGK: ${n.skill_name_vi}`}
                                      aria-busy={savingVerification === n.node_id}
                                      disabled={!!savingVerification || identity?.role !== "admin"}
                                      onCheckedChange={value => void setVerified(n, value)} />
                                    <FieldLabel htmlFor={`verified-${n.node_id}`}>Đã đối chiếu SGK</FieldLabel>
                                    {savingVerification === n.node_id && <Loader2 className="animate-spin" aria-label="Đang lưu trạng thái" />}
                                  </Field>
                                  <div className="min-w-28 text-right text-xs text-muted-foreground">
                                    <span className="font-medium text-foreground">
                                      {Number(stat?.published_games || 0)} xuất
                                      bản
                                    </span>{" "}
                                    / {Number(stat?.total_games || 0)} game
                                  </div>
                                  <Button variant="outline" size="sm" asChild>
                                    <Link
                                      href={`/games/new?curriculumNodeId=${encodeURIComponent(n.node_id)}`}
                                    >
                                      <Plus />
                                      Tạo game
                                    </Link>
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            ))}
          </Tabs>
        )
      )}
      {open && (
        <Modal
          title="Thêm kỹ năng học tập"
          busy={write.isPending}
          onClose={() => setOpen(false)}
        >
          <p className="text-sm text-muted-foreground">
            Thêm vào {region?.name_vi}. Chỉ đánh dấu đối chiếu sau khi kiểm tra
            với ấn bản SGK áp dụng.
          </p>
          {error && (
            <Notice tone="error">
              {error}
            </Notice>
          )}
          <form
            noValidate
            onSubmit={form.handleSubmit(save)}
            className="flex flex-col gap-6"
          >
            <FieldGroup>
              <Field><FieldLabel htmlFor="curr-grade">Lớp</FieldLabel><select id="curr-grade" className="rounded-lg border border-input bg-background p-2" {...form.register("gradeLevel",{valueAsNumber:true})}>{[1,2,3,4,5].map(g=><option key={g} value={g}>Lớp {g}</option>)}</select><FieldError errors={[form.formState.errors.gradeLevel]} /></Field>
              {textField(
                "skillNameVi",
                "Tên kỹ năng",
                "Mục tiêu bé luyện, ví dụ: đếm trong phạm vi 5.",
              )}
              {textField("topicNameVi", "Tên chủ đề")}
              <Field data-invalid={!!form.formState.errors.topicNumber}>
                <FieldLabel htmlFor="curr-topic">Số thứ tự chủ đề</FieldLabel>
                <Input
                  id="curr-topic"
                  type="number"
                  {...form.register("topicNumber", { valueAsNumber: true })}
                  aria-invalid={!!form.formState.errors.topicNumber}
                />
                <FieldError errors={[form.formState.errors.topicNumber]} />
              </Field>
              <details
                open={
                  !!(
                    form.formState.errors.nodeId ||
                    form.formState.errors.targetSkillId
                  )
                }
                className="rounded-lg border p-4"
              >
                <summary className="cursor-pointer text-sm font-medium">
                  Mã liên kết kỹ thuật
                </summary>
                <FieldGroup className="mt-4">
                  {textField(
                    "nodeId",
                    "Mã kỹ năng",
                    "Mã duy nhất để hệ thống liên kết dữ liệu.",
                  )}
                  {textField(
                    "targetSkillId",
                    "Mã mục tiêu",
                    "Ví dụ: count_0_5. Không phải tên hiển thị cho bé.",
                  )}
                </FieldGroup>
              </details>
              <Field orientation="horizontal">
                <input
                  id="curr-verified"
                  type="checkbox"
                  {...form.register("isVerified")}
                />
                <FieldLabel htmlFor="curr-verified">
                  Đã đối chiếu với ấn bản SGK áp dụng
                </FieldLabel>
              </Field>
            </FieldGroup>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={write.isPending}
                onClick={() => setOpen(false)}
              >
                Hủy
              </Button>
              <Button disabled={write.isPending}>
                {write.isPending && <Loader2 className="animate-spin" />}Lưu kỹ
                năng
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
