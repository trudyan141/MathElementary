'use client';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

type Admin = { userId: string; name: string; email: string; role: string };
const Identity = createContext<Admin | null>(null);
export class AdminHttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export async function adminResponse(url: string, init: RequestInit = {}): Promise<Response> {
  const response = await fetch(url, { ...init, credentials: 'include', cache: 'no-store' });
  if (!response.ok) {
    const data = await response.clone().json().catch(() => ({}));
    throw new AdminHttpError(response.status, data.error || `HTTP ${response.status}`);
  }
  return response;
}
export async function adminRequest<T>(url: string, init: RequestInit = {}): Promise<T> {
  return (await adminResponse(url, init)).json();
}
export const adminKeys = {
  session: ['admin-session'] as const,
  resource: (owner: string, url: string) => ['admin', owner, url] as const,
};
export const readRetry = (count: number, error: Error) => count < 1 &&
  (!(error instanceof AdminHttpError) || error.status >= 500);

function SessionBoundary({ children }: { children: React.ReactNode }) {
  const client = useQueryClient();
  const previous = useRef<string>();
  const session = useQuery({ queryKey: adminKeys.session,
    queryFn: ({ signal }) => adminRequest<{ authenticated: boolean; admin: Admin | null }>('/api/admin/session', { signal }),
    staleTime: 0, refetchOnWindowFocus: true, refetchOnReconnect: true, retry: readRetry });
  const admin = session.data?.authenticated ? session.data.admin : null;
  useEffect(() => {
    const owner = admin?.userId;
    if (previous.current !== owner) {
      void client.cancelQueries({ predicate: query => query.queryKey[0] === 'admin' && query.queryKey[1] !== owner });
      client.removeQueries({ predicate: query => query.queryKey[0] === 'admin' && query.queryKey[1] !== owner });
      previous.current = owner;
    }
  }, [admin?.userId, client]);
  if (!admin) {
    return <AdminLoginGuard session={session} />;
  }
  return <Identity.Provider value={admin}><React.Fragment key={admin.userId}>{children}</React.Fragment></Identity.Provider>;
}

function AdminLoginGuard({ session }: { session: any }) {
  const [devLoading, setDevLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDevLogin = async () => {
    setDevLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/dev-login', { method: 'POST' });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Đăng nhập dev thất bại');
      }
      await session.refetch();
    } catch (e: any) {
      setErrorMsg(e.message || 'Lỗi khi đăng nhập chế độ Dev');
    } finally {
      setDevLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `/api/auth/sign-in/social?provider=google&callbackURL=${encodeURIComponent('/dashboard')}`;
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#FFF8EE',
      padding: '24px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '460px',
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        border: '2px solid #5C3D2E',
        boxShadow: '0 20px 25px -5px rgba(92, 61, 46, 0.12), 0 8px 10px -6px rgba(92, 61, 46, 0.08)',
        padding: '36px 32px',
        textAlign: 'center',
        position: 'relative'
      }}>
        {/* Logo / Badge */}
        <div style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          backgroundColor: '#FEF3C7',
          border: '2px solid #FF9F1C',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 32,
          margin: '0 auto 16px auto'
        }}>
          🌲
        </div>

        <h2 style={{
          margin: '0 0 6px 0',
          fontSize: '20px',
          fontWeight: 800,
          color: '#5C3D2E',
          letterSpacing: '-0.02em'
        }}>
          Cổng Quản Trị Sư Phạm
        </h2>
        <p style={{
          margin: '0 0 24px 0',
          fontSize: '13px',
          color: '#78716C',
          lineHeight: '1.5'
        }}>
          Hệ thống Toán Tiểu Học Lớp 1 — Screen 13<br />
          <span style={{ fontSize: '12px', color: '#A8A29E' }}>Dành riêng cho Ban Biên Tập SGK & Quản Trị Viên</span>
        </p>

        {errorMsg && (
          <div style={{
            marginBottom: '18px',
            padding: '10px 14px',
            borderRadius: '8px',
            backgroundColor: '#FEF2F2',
            border: '1px solid #FECACA',
            color: '#991B1B',
            fontSize: '13px',
            textAlign: 'left'
          }}>
            ⚠️ {errorMsg}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Nút 1: Đăng nhập nhanh Local Dev */}
          <button
            type="button"
            onClick={handleDevLogin}
            disabled={devLoading || session.isPending}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '13px 20px',
              backgroundColor: '#FF9F1C',
              color: '#FFFFFF',
              border: '2px solid #5C3D2E',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 700,
              cursor: devLoading ? 'not-allowed' : 'pointer',
              boxShadow: '0 3px 0 #5C3D2E',
              transition: 'transform 0.1s ease',
              opacity: devLoading ? 0.7 : 1
            }}
          >
            <span>⚡</span>
            {devLoading ? 'Đang cấp quyền Admin…' : 'Đăng Nhập Nhanh Quản Trị (Local Dev)'}
          </button>

          {/* Nút 2: Đăng nhập bằng Google */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '12px 20px',
              backgroundColor: '#FFFFFF',
              color: '#374151',
              border: '1px solid #D1D5DB',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background-color 0.15s ease'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            Đăng nhập bằng Google (OAuth)
          </button>
        </div>

        {/* Hướng dẫn cấu hình */}
        <div style={{
          marginTop: '24px',
          paddingTop: '18px',
          borderTop: '1px dashed #E5E7EB',
          fontSize: '12px',
          color: '#6B7280',
          lineHeight: '1.6',
          textAlign: 'left'
        }}>
          💡 <strong>Quyền Quản Trị Viên:</strong> Khi đăng nhập Google, tài khoản có email nằm trong biến môi trường <code style={{ backgroundColor: '#F3F4F6', padding: '2px 4px', borderRadius: '4px', color: '#1F2937' }}>ADMIN_EMAILS</code> (ví dụ: <code style={{ backgroundColor: '#F3F4F6', padding: '2px 4px', borderRadius: '4px', color: '#1F2937' }}>trudyan141@gmail.com</code>) sẽ tự động được cấp toàn quyền Admin.
        </div>
      </div>
    </div>
  );
}
export function AdminQueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: {
    staleTime: 60_000, gcTime: 600_000, refetchOnWindowFocus: false, retry: readRetry,
  }, mutations: { retry: false } } }));
  return <QueryClientProvider client={client}><SessionBoundary>{children}</SessionBoundary></QueryClientProvider>;
}
export function useAdminIdentity() { return useContext(Identity); }
export function AdminQueryError({ query }: { query: { isError: boolean; refetch: () => unknown } }) {
  if (!query.isError) return null;
  return <div role="alert" style={{ padding: 16, background: '#fff1f2', color: '#9f1239', borderRadius: 8 }}>
    Chưa tải được dữ liệu. <button type="button" onClick={() => void query.refetch()}>Thử lại</button>
  </div>;
}
export function useAdminQuery<T>(url: string, staleTime = 60_000) {
  const owner = useAdminIdentity();
  const client = useQueryClient();
  const query = useQuery({ queryKey: adminKeys.resource(owner?.userId || '', url), enabled: Boolean(owner), staleTime,
    queryFn: async ({ signal }) => {
      try { return await adminRequest<T>(url, { signal }); }
      catch (error) {
        if (error instanceof AdminHttpError && (error.status === 401 || error.status === 403) &&
            (client.getQueryData<{ admin?: Admin }>(adminKeys.session)?.admin?.userId === owner?.userId)) {
          client.removeQueries({ queryKey: ['admin'] });
          client.setQueryData(adminKeys.session, { authenticated: false, admin: null });
          void client.invalidateQueries({ queryKey: adminKeys.session });
        }
        throw error;
      }
    },
  });
  return { ...query, setData: (update: (old: T | undefined) => T | undefined) =>
    client.getQueryData<{ admin?: Admin }>(adminKeys.session)?.admin?.userId === owner?.userId ?
      client.setQueryData<T>(adminKeys.resource(owner?.userId || '', url), update) : undefined };
}
export function useAdminMutation() {
  const owner = useAdminIdentity();
  const client = useQueryClient();
  return useMutation({ mutationFn: ({ url, init }: { url: string; init?: RequestInit }) => adminResponse(url, init),
    onSuccess: (_data, { url }) => {
      const groups = ['/api/admin/dashboard'];
      for (const group of ['games', 'exams', 'curriculum', 'documents']) {
        if (url.startsWith('/api/admin/' + group)) groups.push('/api/admin/' + group);
      }
      if (url.includes('/finalize')) groups.push('/api/admin/games', '/api/admin/curriculum');
      // Review detail is edited locally; a background response must not replace a dirty form.
      void client.invalidateQueries({ predicate: query => query.queryKey[0] === 'admin' && query.queryKey[1] === owner?.userId &&
        groups.some(group => String(query.queryKey[2]).split('?')[0] === group) });
    },
    onError: error => {
      if (error instanceof AdminHttpError && (error.status === 401 || error.status === 403) &&
            (client.getQueryData<{ admin?: Admin }>(adminKeys.session)?.admin?.userId === owner?.userId)) {
        client.removeQueries({ queryKey: ['admin'] });
        client.setQueryData(adminKeys.session, { authenticated: false, admin: null });
        void client.invalidateQueries({ queryKey: adminKeys.session });
      }
    }, retry: false,
  });
}

export function useAdminPaged<T>(baseUrl: string, limit = 25) {
  const [navigation, setNavigation] = useState({ baseUrl, cursors: [''], index: 0 });
  const current = navigation.baseUrl === baseUrl ? navigation : { baseUrl, cursors: [''], index: 0 };
  useEffect(() => { if (navigation.baseUrl !== baseUrl) setNavigation(current); }, [baseUrl]);
  const [path, search] = baseUrl.split('?');
  const params = new URLSearchParams(search); params.set('limit', String(limit));
  if (current.cursors[current.index]) params.set('cursor', current.cursors[current.index]);
  const query = useAdminQuery<T & { pagination?: { hasMore: boolean; nextCursor: string | null } }>(path + '?' + params);
  return { ...query, page: current.index + 1,
    previous: () => setNavigation({ ...current, index: Math.max(0, current.index - 1) }),
    next: () => { const cursor = query.data?.pagination?.nextCursor; if (cursor)
      setNavigation({ baseUrl, cursors: [...current.cursors.slice(0, current.index + 1), cursor], index: current.index + 1 }); },
  };
}
export function AdminPagination({ query }: { query: { page: number; previous: () => void; next: () => void;
  isFetching: boolean; data?: { pagination?: { hasMore: boolean } } } }) {
  return <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 20 }}>
    <button type="button" disabled={query.page === 1 || query.isFetching} onClick={query.previous}>Trang trước</button>
    <span>Trang {query.page}</span>
    <button type="button" disabled={!query.data?.pagination?.hasMore || query.isFetching} onClick={query.next}>Trang tiếp</button>
  </div>;
}
