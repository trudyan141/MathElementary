/** Device fallback is independent of the optional Admin cloud policy. */
export const BROWSER_FALLBACK_VOICE = 'en-US-AvaMultilingualNeural';
export const BROWSER_FALLBACK_VERSION = 'browser-fallback-ava-v1';

/** Public voice policy. Never contains host URLs, credentials or learner data. */
export type VoiceProvider = 'vieneu' | 'edge';
export interface VoicePolicy {
  version: 1;
  primary: { voiceId: string };
  secondary: { enabled: boolean; voiceId: string; rate: number; pitch: number };
  browser: { enabled: boolean; approvedNames: string[]; rate: number; pitch: number };
  deadlineMs: number;
  primaryBudgetMs: number;
}
export interface VoiceConfig { revision: string; policy: VoicePolicy }
export interface VoicePreset { id: string; name: string; locale: string; gender?: string }
export interface VoiceCatalog {
  vieneu: { available: boolean; revision: string; voices: VoicePreset[] };
  edge: { available: boolean; revision: string; voices: VoicePreset[] };
}
export const DEFAULT_VOICE_POLICY: VoicePolicy = {
  version: 1,
  primary: { voiceId: 'vi-VN-HoaiMyNeural' },
  secondary: { enabled: false, voiceId: 'vi-VN-NamMinhNeural', rate: -10, pitch: 0 },
  browser: { enabled: true, approvedNames: [], rate: .9, pitch: 1 },
  deadlineMs: 6000, primaryBudgetMs: 1800,
};
export const DEFAULT_VOICE_CONFIG: VoiceConfig = { revision: 'default-v1', policy: DEFAULT_VOICE_POLICY };
export function validateVoicePolicy(value: unknown): VoicePolicy {
  const p = value as VoicePolicy;
  const validId = (id: unknown): id is string => typeof id === 'string' && id.trim().length > 0 && id.length <= 100 && !/[\x00-\x1f]/.test(id);
  const number = (v: unknown, min: number, max: number) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
  if (!p || p.version !== 1 || !validId(p.primary?.voiceId) || !validId(p.secondary?.voiceId) ||
      typeof p.secondary.enabled !== 'boolean' || !number(p.secondary.rate, -30, 20) || !number(p.secondary.pitch, -10, 10) ||
      typeof p.browser?.enabled !== 'boolean' || !Array.isArray(p.browser.approvedNames) || p.browser.approvedNames.length > 20 ||
      !p.browser.approvedNames.every(validId) || !number(p.browser.rate, .7, 1.2) || !number(p.browser.pitch, .8, 1.3) ||
      !number(p.deadlineMs, 1200, 8000) || !number(p.primaryBudgetMs, 400, p.deadlineMs - 400)) throw new Error('Invalid voice policy');
  return { version: 1, primary: { voiceId: p.primary.voiceId.trim() },
    secondary: { enabled: p.secondary.enabled, voiceId: p.secondary.voiceId.trim(), rate: p.secondary.rate, pitch: p.secondary.pitch },
    browser: { enabled: p.browser.enabled, approvedNames: [...new Set(p.browser.approvedNames.map(name => name.trim()))], rate: p.browser.rate, pitch: p.browser.pitch },
    deadlineMs: p.deadlineMs, primaryBudgetMs: p.primaryBudgetMs };
}
/** Preserve question meaning; never read a hidden answer or synthesize new math. */
export function normalizeVoiceText(text: string): string {
  return text.normalize('NFC').replace(/\?(?=\s*[=+<>-])|([=+<>-]\s*)\?(?=\s*(?:[.,]|$))/g, (_match, prefix) => (prefix || '') + ' dấu hỏi ').replace(/>/g, ' lớn hơn ').replace(/</g, ' bé hơn ')
    .replace(/=/g, ' bằng ').replace(/\+/g, ' cộng ').replace(/(\d)\s*-\s*(?=\d)/g, '$1 trừ ')
    .replace(/\s+/g, ' ').trim();
}
