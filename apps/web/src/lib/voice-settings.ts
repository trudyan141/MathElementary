import { randomUUID } from 'node:crypto';
import { pool } from './pool';
import { DEFAULT_VOICE_CONFIG, validateVoicePolicy, type VoiceConfig } from '../../../../packages/shared-types/src/voice';

export class VoiceSettingsError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export async function publishedVoiceConfig(): Promise<VoiceConfig> {
  if (!pool) return DEFAULT_VOICE_CONFIG;
  const result = await pool.query(`SELECT active_revision, versions.policy FROM voice_settings state
    JOIN voice_setting_versions versions ON versions.revision = state.active_revision WHERE state.id = 1`);
  if (!result.rows.length) return DEFAULT_VOICE_CONFIG;
  return { revision: result.rows[0].active_revision, policy: validateVoicePolicy(result.rows[0].policy) };
}
export async function voiceConfigForRevision(revision: string): Promise<VoiceConfig> {
  let active: VoiceConfig;
  try { active = await publishedVoiceConfig(); } catch (error) {
    // Additive rollout: the built-in policy may serve before voice tables exist.
    // Never substitute it for a custom revision or a general DB outage.
    if ((error as {code?: string}).code === '42P01' && revision === DEFAULT_VOICE_CONFIG.revision) return DEFAULT_VOICE_CONFIG;
    throw error;
  }
  if (active.revision === revision) return active;
  if (!pool) throw new VoiceSettingsError(409, 'Voice configuration changed');
  if (revision === DEFAULT_VOICE_CONFIG.revision) {
    const first = await pool.query("SELECT MIN(created_at) > NOW() - INTERVAL '15 minutes' AS recent FROM voice_setting_versions");
    if (first.rows[0]?.recent) return DEFAULT_VOICE_CONFIG;
    throw new VoiceSettingsError(409, 'Voice configuration changed');
  }
  // A brief transition window permits an already prepared question to finish.
  const rows = await pool.query(`SELECT revision, policy FROM voice_setting_versions
    WHERE revision = $1 AND retired_at > NOW() - INTERVAL '15 minutes'`, [revision]);
  if (!rows.rows.length) throw new VoiceSettingsError(409, 'Voice configuration changed');
  return { revision, policy: validateVoicePolicy(rows.rows[0].policy) };
}
export async function readVoiceSettings() {
  if (!pool) throw new VoiceSettingsError(503, 'Database unavailable');
  const active = await publishedVoiceConfig();
  const [state, history] = await Promise.all([
    pool.query('SELECT draft, draft_version FROM voice_settings WHERE id = 1'),
    pool.query('SELECT revision, policy, created_at FROM voice_setting_versions ORDER BY created_at DESC LIMIT 10'),
  ]);
  return { active, draft: state.rows[0]?.draft || active.policy, draftVersion: state.rows[0]?.draft_version || 0, history: history.rows };
}
export async function changeVoiceSettings(userId: string, body: { action: string; expectedDraftVersion: number; expectedRevision: string; policy?: unknown; revision?: string }) {
  if (!pool) throw new VoiceSettingsError(503, 'Database unavailable');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`INSERT INTO voice_settings (id, draft) VALUES (1, $1) ON CONFLICT (id) DO NOTHING`, [JSON.stringify(DEFAULT_VOICE_CONFIG.policy)]);
    const row = (await client.query('SELECT * FROM voice_settings WHERE id = 1 FOR UPDATE')).rows[0];
    if (row.draft_version !== body.expectedDraftVersion || (row.active_revision || 'default-v1') !== body.expectedRevision)
      throw new VoiceSettingsError(409, 'Configuration changed. Reload before saving.');
    let policy;
    if (body.action === 'rollback') {
      if (body.revision === 'default-v1') policy = DEFAULT_VOICE_CONFIG.policy;
      else policy = (await client.query('SELECT policy FROM voice_setting_versions WHERE revision = $1', [body.revision])).rows[0]?.policy;
      if (!policy) throw new VoiceSettingsError(400, 'Unknown revision');
    } else if (body.action === 'draft' || body.action === 'publish') policy = body.policy;
    else throw new VoiceSettingsError(400, 'Unknown action');
    try { policy = validateVoicePolicy(policy); } catch { throw new VoiceSettingsError(400, 'Invalid voice policy'); }
    let revision = row.active_revision;
    if (body.action !== 'draft') {
      if (row.active_revision) await client.query('UPDATE voice_setting_versions SET retired_at = NOW() WHERE revision = $1', [row.active_revision]);
      revision = randomUUID();
      await client.query('INSERT INTO voice_setting_versions (revision, policy, changed_by) VALUES ($1, $2, $3)', [revision, JSON.stringify(policy), userId]);
    }
    await client.query('UPDATE voice_settings SET draft = $1, draft_version = draft_version + 1, active_revision = $2 WHERE id = 1', [JSON.stringify(policy), revision]);
    await client.query(`INSERT INTO admin_audit_logs (log_id, user_id, action, target_type, target_id, details)
      VALUES ($1, $2, $3, 'voice_settings', 'global', $4)`, [randomUUID(), userId, 'voice.' + body.action, JSON.stringify({ revision, previousRevision: row.active_revision })]);
    await client.query('COMMIT');
  } catch (error) { await client.query('ROLLBACK'); throw error; }
  finally { client.release(); }
  return readVoiceSettings();
}
