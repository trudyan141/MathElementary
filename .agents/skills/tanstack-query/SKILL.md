---
name: tanstack-query
description: "Mastery guide and best practices for TanStack Query (React Query) v5 in Next.js 14 App Router and React applications. Covers caching strategies (staleTime, gcTime), QueryClient provider architecture, query key factories, optimistic mutations, prefetching, and eliminating useEffect data-fetching anti-patterns."
---

# TanStack Query v5 Mastery Skill

Use this skill when implementing, refactoring, or optimizing data fetching and caching with `@tanstack/react-query` (v5) in React and Next.js applications.

---

## 1. Core Principles & Architecture

TanStack Query manages **Server State** (cache, deduplication, background synchronization, out-of-date detection) separately from UI Client State.

### Key Rules (v5):
1. **Never use `useEffect` for data fetching:** Replace `useEffect + useState(data, loading, error)` with `useQuery`.
2. **`gcTime` replaces `cacheTime`:** In v5, unused cache garbage collection time is `gcTime` (default 5 minutes). `staleTime` defaults to `0` (mark as stale immediately unless configured).
3. **QueryClient Singleton per Request/Client:**
   - In Next.js Client Components, use `useState(() => new QueryClient({ ... }))` or `get从QueryClient` singleton to prevent recreating the client on every re-render.
4. **Stable Query Keys:** Always use query key arrays and structured factory objects.

---

## 2. Next.js 14 App Router Provider Setup

Create a client provider wrapper at `src/app/providers.tsx`:

```tsx
'use client';

import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute fresh window (avoids redundant refetches during navigation)
            gcTime: 10 * 60 * 1000, // 10 minutes cache retention
            refetchOnWindowFocus: false, // Prevents sudden flashes when tabbing
            retry: 1, // Only retry once on failure
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

Wrap `RootLayout` (`src/app/layout.tsx`):
```tsx
import Providers from './providers';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

---

## 3. Query Key Factory Pattern

Define centralized, type-safe query keys:

```ts
export const queryKeys = {
  dashboard: ['admin', 'dashboard'] as const,
  games: {
    all: ['admin', 'games'] as const,
    list: (filters?: { status?: string; topic?: string }) =>
      ['admin', 'games', 'list', filters] as const,
    detail: (id: string) => ['admin', 'games', 'detail', id] as const,
  },
  curriculum: ['admin', 'curriculum'] as const,
  documents: {
    all: ['admin', 'documents'] as const,
    detail: (jobId: string) => ['admin', 'documents', jobId] as const,
  },
  exams: ['admin', 'exams'] as const,
  users: ['admin', 'users'] as const,
  session: ['admin', 'session'] as const,
};
```

---

## 4. Query & Mutation Patterns

### 4.1 Data Query with `useQuery`:
```tsx
const { data, isLoading, isError, error, refetch } = useQuery({
  queryKey: queryKeys.games.list({ status: 'published' }),
  queryFn: async () => {
    const res = await fetch('/api/admin/games?status=published');
    if (!res.ok) throw new Error('Không thể tải danh sách game');
    return res.json();
  },
});
```

### 4.2 Mutation with Invalidation (`useMutation`):
```tsx
const queryClient = useQueryClient();

const toggleVisibility = useMutation({
  mutationFn: async ({ id, status }: { id: string; status: string }) => {
    const res = await fetch(`/api/admin/games/${id}/visibility`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Không thể cập nhật trạng thái');
    return res.json();
  },
  onSuccess: () => {
    // Invalidate game list to trigger automatic fresh background refetch
    queryClient.invalidateQueries({ queryKey: queryKeys.games.all });
    queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
  },
});
```

### 4.3 Optimistic Updates (Instant UI feedback):
```tsx
const mutation = useMutation({
  mutationFn: updateTodo,
  onMutate: async (newTodo) => {
    await queryClient.cancelQueries({ queryKey: ['todos'] });
    const previousTodos = queryClient.getQueryData(['todos']);
    queryClient.setQueryData(['todos'], (old: any) => [...old, newTodo]);
    return { previousTodos };
  },
  onError: (err, newTodo, context) => {
    queryClient.setQueryData(['todos'], context?.previousTodos);
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] });
  },
});
```
