/** Pure policy shared by edge CORS and Node route guards; never imports auth/pg. */
export function configuredOrigins(value = process.env.GAME_ORIGIN || 'http://localhost:5174') {
  return value.split(',').map(origin => origin.trim()).filter(Boolean);
}
export function allowedOrigin(origin: string | null, requestUrl: string, origins = configuredOrigins()) {
  if (!origin) return true;
  if (origin === new URL(requestUrl).origin) return true;
  if (origins.includes(origin)) return true;
  try {
    const url = new URL(origin);
    if (url.hostname === 'math-lands.vercel.app' || url.hostname === 'admin-math-lands.vercel.app') {
      return true;
    }
    if (url.hostname.endsWith('.vercel.app') && (url.hostname.includes('math-') || url.hostname.includes('admin-math-'))) {
      return true;
    }
  } catch {}
  return false;
}
