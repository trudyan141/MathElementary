'use client';
import { useQuery } from '@tanstack/react-query';
import { useAdminIdentity, adminKeys } from '@/src/lib/admin-query';
type Health = { backend?: { database?: { connected?: boolean } }; status?: string };
export function useAdminHealth() {
  const owner = useAdminIdentity();
  return useQuery({ queryKey: adminKeys.resource(owner?.userId || '', '/api/health'), enabled: Boolean(owner), staleTime: 15_000, refetchInterval: 60_000, retry: 1,
    queryFn: async ({ signal }) => {
      const response = await fetch('/api/health', { signal, cache: 'no-store', credentials: 'include' });
      // Degraded 503 includes useful health JSON; other errors are request failures.
      if (!response.ok && response.status !== 503) throw new Error('Không kiểm tra được kết nối');
      return await response.json() as Health;
    },
  });
}
