import { apiUrl } from './apiUrl';
import type { ChildProfile } from '@math-for-kids/shared-types';

export type FamilySession = { user: { id: string }; session: { expiresAt: string } };
export async function familyRequest<T>(path: string, init: RequestInit = {}, signal?: AbortSignal): Promise<T> {
  const response = await fetch(apiUrl(path), { ...init, credentials: 'include', signal,
    headers: { 'Content-Type': 'application/json', ...init.headers } });
  if (!response.ok) {
    if (response.status === 401) throw new Error('Phiên đăng nhập đã hết. Cha mẹ đăng nhập lại nhé.');
    if (response.status === 503) throw new Error('Cổng đăng nhập chưa sẵn sàng. Cha mẹ thử lại sau nhé.');
    throw new Error('Chưa kết nối được. Cha mẹ thử lại nhé.');
  }
  return response.json();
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
export async function beginGoogleSignIn(signal?: AbortSignal): Promise<void> {
  const callback = new URL('/', window.location.origin);
  callback.searchParams.set('auth', 'callback');
  const result = await familyRequest<{ url?: string }>('/api/auth/sign-in/social', {
    method: 'POST', body: JSON.stringify({ provider: 'google', callbackURL: callback.href, errorCallbackURL: callback.href })
  }, signal);
  if (!result.url) throw new Error('Cổng Google chưa sẵn sàng. Cha mẹ thử lại sau nhé.');
  const target = new URL(result.url);
  if (target.protocol !== 'https:' || target.hostname !== 'accounts.google.com') {
    throw new Error('Không thể mở cổng Google. Cha mẹ thử lại nhé.');
  }
  window.location.assign(target.href);
}
