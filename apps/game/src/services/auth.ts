import { apiUrl } from './apiUrl';
import type { ChildProfile } from '@math-for-kids/shared-types';

export type FamilySession = { user: { id: string }; session: { expiresAt: string } };
export async function familyRequest<T>(path: string, init: RequestInit = {}, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  let timedOut = false;
  const cancel = () => controller.abort();
  if (signal?.aborted) cancel();
  else signal?.addEventListener('abort', cancel, { once: true });
  const deadline = setTimeout(() => { timedOut = true; controller.abort(); }, 12_000);
  try {
    const response = await fetch(apiUrl(path), { ...init, credentials: 'include', signal: controller.signal,
      headers: { 'Content-Type': 'application/json', ...init.headers } });
    if (!response.ok) {
      if (response.status === 401) throw new Error('Phiên đăng nhập đã hết. Cha mẹ đăng nhập lại nhé.');
      if (response.status === 403) throw new Error('Địa chỉ game chưa được phép kết nối. Cha mẹ mở lại trang game chính thức nhé.');
      if (response.status === 503) throw new Error('Cổng đăng nhập chưa sẵn sàng. Cha mẹ thử lại sau nhé.');
      throw new Error('Chưa kết nối được. Cha mẹ thử lại nhé.');
    }
    return await response.json();
  } catch (error) {
    if (timedOut) throw new Error('Kết nối quá lâu. Cha mẹ kiểm tra mạng rồi thử lại nhé.');
    throw error;
  } finally {
    clearTimeout(deadline);
    signal?.removeEventListener('abort', cancel);
  }
}
export async function getFamilySession(signal?: AbortSignal): Promise<FamilySession | null> {
  const data = await familyRequest<(FamilySession & { mode?: string }) | null>('/api/auth/get-session', {}, signal);
  // Legacy mock responses must never unlock a real child's account.
  if (!data || data.mode === 'mock_dev' || !data.user?.id || !data.session?.expiresAt ||
      !Number.isFinite(Date.parse(data.session.expiresAt)) || Date.parse(data.session.expiresAt) <= Date.now()) return null;
  return data;
}
export async function getFamilyProfile(signal?: AbortSignal): Promise<ChildProfile | null> {
  return (await familyRequest<{ profile: ChildProfile | null }>('/api/child-profile', {}, signal)).profile;
}
/** End only the current game session; never delete the family or its profiles. */
export async function signOutFamily(signal?: AbortSignal): Promise<void> {
  const result = await familyRequest<{ success?: boolean }>('/api/auth/sign-out', {
    method: 'POST', body: JSON.stringify({ disableRedirect: true })
  }, signal);
  if (result?.success !== true) throw new Error('Chưa đăng xuất được. Cha mẹ thử lại nhé.');
}
export async function beginGoogleSignIn(signal?: AbortSignal): Promise<void> {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const callback = new URL('/', origin || undefined);
  callback.searchParams.set('auth', 'callback');
  const result = await familyRequest<{ url?: string }>('/api/auth/sign-in/social', {
    method: 'POST', body: JSON.stringify({ provider: 'google', callbackURL: callback.href, errorCallbackURL: callback.href, additionalParams: { prompt: 'select_account' } })
  }, signal);
  if (!result.url) throw new Error('Cổng Google chưa sẵn sàng. Cha mẹ thử lại sau nhé.');
  const target = new URL(result.url);
  if (target.protocol !== 'https:' || target.hostname !== 'accounts.google.com') {
    throw new Error('Không thể mở cổng Google. Cha mẹ thử lại nhé.');
  }

  // Đảm bảo redirect_uri của Google OAuth quay về đúng origin của Game Client
  // để cookie better-auth.state và callback luôn cùng domain, giải quyết triệt để lỗi state_mismatch
  if (origin) {
    const redirectUri = target.searchParams.get('redirect_uri');
    if (redirectUri) {
      try {
        const parsed = new URL(redirectUri);
        if (parsed.origin !== origin) {
          parsed.protocol = window.location.protocol;
          parsed.host = window.location.host;
          target.searchParams.set('redirect_uri', parsed.href);
        }
      } catch {
        // ignore
      }
    }
  }

  window.location.assign(target.href);
}
