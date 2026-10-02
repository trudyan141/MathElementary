"use client";
import { Button } from "@/src/components/ui/button";
import {
  TreePine,
  Loader2,
  LogIn,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Notice, LoadingSkeleton } from "@/src/components/admin/ui";
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

type Admin = { userId: string; name: string; email: string; role: string };
const Identity = createContext<Admin | null>(null);
export class AdminHttpError extends Error {
  constructor(
    public status: number,
    message: string,
    public code?: string,
  ) {
    super(message);
  }
}
export async function adminResponse(
  url: string,
  init: RequestInit = {},
): Promise<Response> {
  const response = await fetch(url, {
    ...init,
    credentials: "include",
    cache: "no-store",
  });
  if (!response.ok) {
    const data = await response
      .clone()
      .json()
      .catch(() => ({}));
    throw new AdminHttpError(
      response.status,
      data.error || `HTTP ${response.status}`,
      data.code,
    );
  }
  return response;
}
export async function adminRequest<T>(
  url: string,
  init: RequestInit = {},
): Promise<T> {
  return (await adminResponse(url, init)).json();
}
export const adminKeys = {
  session: ["admin-session"] as const,
  resource: (owner: string, url: string) => ["admin", owner, url] as const,
};
export const readRetry = (count: number, error: Error) =>
  count < 1 && (!(error instanceof AdminHttpError) || error.status >= 500);

function SessionBoundary({ children }: { children: React.ReactNode }) {
  const client = useQueryClient();
  const previous = useRef<string>();
  const session = useQuery({
    queryKey: adminKeys.session,
    queryFn: ({ signal }) =>
      adminRequest<{ authenticated: boolean; admin: Admin | null }>(
        "/api/admin/session",
        { signal },
      ),
    staleTime: 0,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: readRetry,
  });
  const admin = session.data?.authenticated ? session.data.admin : null;
  useEffect(() => {
    const owner = admin?.userId;
    if (previous.current !== owner) {
      void client.cancelQueries({
        predicate: (query) =>
          query.queryKey[0] === "admin" && query.queryKey[1] !== owner,
      });
      client.removeQueries({
        predicate: (query) =>
          query.queryKey[0] === "admin" && query.queryKey[1] !== owner,
      });
      previous.current = owner;
    }
  }, [admin?.userId, client]);
  if (!admin) {
    return <AdminLoginGuard session={session} />;
  }
  return (
    <Identity.Provider value={admin}>
      <React.Fragment key={admin.userId}>{children}</React.Fragment>
    </Identity.Provider>
  );
}

function AdminLoginGuard({ session }: { session: any }) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/auth/sign-in/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: "google",
          callbackURL: `${window.location.origin}/dashboard`,
          errorCallbackURL: `${window.location.origin}/dashboard`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (data?.url) {
        window.location.assign(data.url);
      } else {
        throw new Error(
          data?.message ||
            data?.error ||
            "Không thể tạo phiên đăng nhập Google. Vui lòng liên hệ người quản trị cấu hình đăng nhập.",
        );
      }
    } catch (e: any) {
      setErrorMsg(e.message || "Lỗi kết nối khi gọi đăng nhập Google.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <section className="admin-card w-full max-w-md space-y-6 text-center">
        <div className="flex justify-center">
          <span className="admin-title-icon">
            <TreePine size={30} aria-hidden />
          </span>
        </div>
        <div>
          <h1>Cổng quản trị sư phạm</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Không gian biên soạn nội dung và hỗ trợ học tập Lớp 1.
          </p>
        </div>
        {session.isPending ? (
          <LoadingSkeleton label="Đang kiểm tra phiên đăng nhập…" />
        ) : (
          <>
            {(errorMsg || session.isError) && (
              <Notice tone="error">
                {errorMsg || "Chưa kiểm tra được phiên đăng nhập."}
                {session.isError && (
                  <button
                    className="ml-2 underline"
                    onClick={() => session.refetch()}
                  >
                    Thử lại
                  </button>
                )}
              </Notice>
            )}
            <Button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              variant="default"
              className="w-full"
            >
              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <LogIn size={18} />
              )}{" "}
              {loading ? "Đang chuyển đến Google…" : "Đăng nhập bằng Google"}
            </Button>
            <p className="text-xs text-muted-foreground">
              Chỉ tài khoản được cấp quyền quản trị mới truy cập được nội dung.
            </p>
          </>
        )}
        <a
          href="/"
          className="inline-block text-xs text-muted-foreground underline"
        >
          Về trang API
        </a>
      </section>
    </div>
  );
}

export function AdminQueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            gcTime: 600_000,
            refetchOnWindowFocus: false,
            retry: readRetry,
          },
          mutations: { retry: false },
        },
      }),
  );
  return (
    <QueryClientProvider client={client}>
      <SessionBoundary>{children}</SessionBoundary>
    </QueryClientProvider>
  );
}
export function useAdminIdentity() {
  return useContext(Identity);
}
export function AdminQueryError({
  query,
}: {
  query: { isError: boolean; refetch: () => unknown };
}) {
  if (!query.isError) return null;
  return (
    <Notice tone="error">
      Chưa tải được dữ liệu.{" "}
      <button
        type="button"
        className="ml-2 font-semibold underline"
        onClick={() => void query.refetch()}
      >
        Thử lại
      </button>
    </Notice>
  );
}
export function useAdminQuery<T>(url: string, staleTime = 60_000) {
  const owner = useAdminIdentity();
  const client = useQueryClient();
  const query = useQuery({
    queryKey: adminKeys.resource(owner?.userId || "", url),
    enabled: Boolean(owner),
    staleTime,
    queryFn: async ({ signal }) => {
      try {
        return await adminRequest<T>(url, { signal });
      } catch (error) {
        if (
          error instanceof AdminHttpError &&
          (error.status === 401 || error.status === 403) &&
          client.getQueryData<{ admin?: Admin }>(adminKeys.session)?.admin
            ?.userId === owner?.userId
        ) {
          client.removeQueries({ queryKey: ["admin"] });
          client.setQueryData(adminKeys.session, {
            authenticated: false,
            admin: null,
          });
          void client.invalidateQueries({ queryKey: adminKeys.session });
        }
        throw error;
      }
    },
  });
  return {
    ...query,
    setData: (update: (old: T | undefined) => T | undefined) =>
      client.getQueryData<{ admin?: Admin }>(adminKeys.session)?.admin
        ?.userId === owner?.userId
        ? client.setQueryData<T>(
            adminKeys.resource(owner?.userId || "", url),
            update,
          )
        : undefined,
  };
}
export function useAdminMutation() {
  const owner = useAdminIdentity();
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ url, init }: { url: string; init?: RequestInit }) =>
      adminResponse(url, init),
    onSuccess: async (_data, { url }) => {
      const groups = ["/api/admin/dashboard"];
      for (const group of [
        "games",
        "exams",
        "curriculum",
        "documents",
        "voice-settings",
      ]) {
        if (url.startsWith("/api/admin/" + group))
          groups.push("/api/admin/" + group);
      }
      if (url.includes("/finalize"))
        groups.push("/api/admin/games", "/api/admin/curriculum");
      // Edit and preview share this detail cache. Refresh even an inactive
      // entry before navigation, otherwise preview can start the previous version.
      const gameDetail = url.split("?")[0].match(/^\/api\/admin\/games\/([^/]+)(?:\/visibility)?$/);
      if (gameDetail && gameDetail[1] !== "validate") {
        const queryKey = adminKeys.resource(
          owner?.userId || "",
          `/api/admin/games/${gameDetail[1]}`,
        );
        await client.cancelQueries({ queryKey, exact: true });
        await client.invalidateQueries({ queryKey, exact: true, refetchType: "all" });
      }
      // Review detail is edited locally; a background response must not replace a dirty form.
      void client.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === "admin" &&
          query.queryKey[1] === owner?.userId &&
          groups.some(
            (group) => String(query.queryKey[2]).split("?")[0] === group,
          ),
      });
    },
    onError: (error) => {
      if (
        error instanceof AdminHttpError &&
        error.status === 401 &&
        client.getQueryData<{ admin?: Admin }>(adminKeys.session)?.admin
          ?.userId === owner?.userId
      ) {
        client.removeQueries({ queryKey: ["admin"] });
        client.setQueryData(adminKeys.session, {
          authenticated: false,
          admin: null,
        });
        void client.invalidateQueries({ queryKey: adminKeys.session });
      }
    },
    retry: false,
  });
}

export function useAdminPaged<T>(baseUrl: string, limit = 25) {
  const [navigation, setNavigation] = useState({
    baseUrl,
    cursors: [""],
    index: 0,
  });
  const current =
    navigation.baseUrl === baseUrl
      ? navigation
      : { baseUrl, cursors: [""], index: 0 };
  useEffect(() => {
    if (navigation.baseUrl !== baseUrl) setNavigation(current);
  }, [baseUrl]);
  const [path, search] = baseUrl.split("?");
  const params = new URLSearchParams(search);
  params.set("limit", String(limit));
  if (current.cursors[current.index])
    params.set("cursor", current.cursors[current.index]);
  const query = useAdminQuery<
    T & { pagination?: { hasMore: boolean; nextCursor: string | null } }
  >(path + "?" + params);
  return {
    ...query,
    page: current.index + 1,
    previous: () =>
      setNavigation({ ...current, index: Math.max(0, current.index - 1) }),
    next: () => {
      const cursor = query.data?.pagination?.nextCursor;
      if (cursor)
        setNavigation({
          baseUrl,
          cursors: [...current.cursors.slice(0, current.index + 1), cursor],
          index: current.index + 1,
        });
    },
  };
}
export function AdminPagination({
  query,
}: {
  query: {
    page: number;
    previous: () => void;
    next: () => void;
    isFetching: boolean;
    data?: { pagination?: { hasMore: boolean } };
  };
}) {
  return (
    <nav
      aria-label="Phân trang"
      className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm"
    >
      <span className="text-muted-foreground">Trang {query.page}</span>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={query.page === 1 || query.isFetching}
          onClick={query.previous}
        >
          <ChevronLeft size={16} /> Trang trước
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={!query.data?.pagination?.hasMore || query.isFetching}
          onClick={query.next}
        >
          Trang tiếp <ChevronRight size={16} />
        </Button>
      </div>
    </nav>
  );
}
