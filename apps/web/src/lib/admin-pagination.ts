export type Page = { limit: number; cursor?: { at: string; id: string; rank?: number }; enabled: boolean };
export function readPage(params: URLSearchParams): Page {
  const enabled = params.has('limit') || params.has('cursor');
  const limit = Number(params.get('limit') || 25);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new Error('Invalid page limit');
  let cursor: Page['cursor'];
  const encoded = params.get('cursor');
  if (encoded) {
    if (encoded.length > 2048) throw new Error('Invalid page cursor');
    cursor = JSON.parse(Buffer.from(encoded, 'base64url').toString());
    if (!cursor || typeof cursor.id !== 'string' || cursor.id.length > 256 || !cursor.id ||
        typeof cursor.at !== 'string' || !Number.isFinite(Date.parse(cursor.at)) ||
        (cursor.rank !== undefined && !Number.isInteger(cursor.rank))) throw new Error('Invalid page cursor');
  }
  return { limit, cursor, enabled };
}
export function pageResult<T>(rows: T[], page: Page, position: (row: T) => { at: string | Date; id: string; rank?: number }) {
  const clean = (values: T[]) => values.map(row => { const copy = { ...row }; delete (copy as any).__cursorAt; return copy; });
  if (!page.enabled) return { rows: clean(rows) };
  const hasMore = rows.length > page.limit, result = rows.slice(0, page.limit), last = result.at(-1);
  const value = last && position(last);
  const nextCursor = hasMore && value ? Buffer.from(JSON.stringify({ ...value,
    at: value.at instanceof Date ? value.at.toISOString() : value.at })).toString('base64url') : null;
  return { rows: clean(result), pagination: { hasMore, nextCursor } };
}
