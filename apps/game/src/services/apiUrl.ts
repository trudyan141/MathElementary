/** Public build-time API origin; empty keeps the local/same-origin proxy contract. */
const base = (import.meta.env?.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
export function apiUrl(path: string, origin = base) {
  if (!path.startsWith('/api/')) throw new Error('Invalid API path');
  return origin.replace(/\/+$/, '') + path;
}
