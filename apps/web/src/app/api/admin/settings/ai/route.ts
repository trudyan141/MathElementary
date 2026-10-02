import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';
import { DEFAULT_GEMINI_OCR_MODEL, GEMINI_OCR_MODELS } from '@/src/lib/gemini-models';
import { randomUUID } from 'node:crypto';

export const dynamic = 'force-dynamic';

function maskKey(key: string): string {
  if (!key) return '';
  if (key.length <= 10) return '••••••••••';
  return key.slice(0, 6) + '...' + key.slice(-4);
}

async function ensureTable() {
  if (!pool) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_system_settings (
      key text PRIMARY KEY,
      value text NOT NULL,
      updated_at timestamptz NOT NULL DEFAULT now(),
      updated_by text
    );
  `);
}

export async function GET(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
  }

  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    await ensureTable();

    const res = await pool.query(
      "SELECT key, value, updated_at FROM admin_system_settings WHERE key IN ('gemini_api_key', 'gemini_ocr_model')"
    );

    const rows = res.rows;
    const dbKeyRow = rows.find((r) => r.key === 'gemini_api_key');
    const dbModelRow = rows.find((r) => r.key === 'gemini_ocr_model');

    const envKey = process.env.GEMINI_API_KEY || '';
    const activeKey = dbKeyRow?.value || envKey;
    const source: 'database' | 'env' | 'none' = dbKeyRow?.value
      ? 'database'
      : envKey
      ? 'env'
      : 'none';

    const activeModel =
      dbModelRow?.value || process.env.GEMINI_OCR_MODEL || DEFAULT_GEMINI_OCR_MODEL;

    return NextResponse.json({
      configured: Boolean(activeKey),
      source,
      maskedKey: maskKey(activeKey),
      model: activeModel,
      hasDbKey: Boolean(dbKeyRow?.value),
      updatedAt: dbKeyRow?.updated_at || null,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
  }

  const denied = await adminDenied(session, 'author');
  if (denied) return denied;

  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    await ensureTable();
    const body = await request.json().catch(() => ({}));
    const { action, apiKey, model } = body;

    if (action === 'clear_key') {
      await pool.query("DELETE FROM admin_system_settings WHERE key = 'gemini_api_key'");
      await pool.query(
        `INSERT INTO admin_audit_logs(log_id, user_id, action, target_type, target_id, details)
         VALUES($1, $2, 'AI_SETTINGS_CLEAR_KEY', 'system_setting', 'gemini_api_key', $3)`,
        [randomUUID(), session.userId, JSON.stringify({ action: 'clear_key' })]
      );
    } else {
      if (apiKey !== undefined) {
        const trimmed = String(apiKey).trim();
        if (!trimmed) {
          await pool.query("DELETE FROM admin_system_settings WHERE key = 'gemini_api_key'");
        } else {
          if (trimmed.length < 15) {
            return NextResponse.json(
              { error: 'API Key không hợp lệ (độ dài tối thiểu 15 ký tự).' },
              { status: 400 }
            );
          }
          await pool.query(
            `INSERT INTO admin_system_settings(key, value, updated_at, updated_by)
             VALUES('gemini_api_key', $1, now(), $2)
             ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
            [trimmed, session.userId]
          );
        }
      }

      if (model !== undefined) {
        const trimmedModel = String(model).trim();
        if (trimmedModel && /^[a-zA-Z0-9._-]+$/.test(trimmedModel)) {
          await pool.query(
            `INSERT INTO admin_system_settings(key, value, updated_at, updated_by)
             VALUES('gemini_ocr_model', $1, now(), $2)
             ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
            [trimmedModel, session.userId]
          );
        }
      }

      await pool.query(
        `INSERT INTO admin_audit_logs(log_id, user_id, action, target_type, target_id, details)
         VALUES($1, $2, 'AI_SETTINGS_UPDATE', 'system_setting', 'gemini', $3)`,
        [
          randomUUID(),
          session.userId,
          JSON.stringify({
            updatedKey: apiKey !== undefined,
            updatedModel: model !== undefined,
          }),
        ]
      );
    }

    // Return latest state
    const res = await pool.query(
      "SELECT key, value, updated_at FROM admin_system_settings WHERE key IN ('gemini_api_key', 'gemini_ocr_model')"
    );
    const rows = res.rows;
    const dbKeyRow = rows.find((r) => r.key === 'gemini_api_key');
    const dbModelRow = rows.find((r) => r.key === 'gemini_ocr_model');

    const envKey = process.env.GEMINI_API_KEY || '';
    const activeKey = dbKeyRow?.value || envKey;
    const source = dbKeyRow?.value ? 'database' : envKey ? 'env' : 'none';

    return NextResponse.json({
      success: true,
      configured: Boolean(activeKey),
      source,
      maskedKey: maskKey(activeKey),
      model: dbModelRow?.value || process.env.GEMINI_OCR_MODEL || DEFAULT_GEMINI_OCR_MODEL,
      hasDbKey: Boolean(dbKeyRow?.value),
      updatedAt: dbKeyRow?.updated_at || null,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
