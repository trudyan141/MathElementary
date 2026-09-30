/**
 * Math for Kids — Game API Service & Offline Event Queue
 * 
 * Căn cứ: MASTER_PLAN.md (§8.2, §8.3)
 * Giao tiếp với Next.js Route Handlers trong apps/web:
 * - /api/child-profile
 * - /api/learning/sync-attempts
 * Có hàng đợi ngoại tuyến (Offline Event Queue) lưu tại LocalStorage / IndexedDB.
 */

import { ChildProfile, LearningAttemptEvent, SessionSummaryReport } from '@math-for-kids/shared-types';

const API_BASE_URL = typeof window !== 'undefined' && window.location.port === '3000'
  ? ''
  : 'http://localhost:3000';

const STORAGE_KEY_PROFILE = 'math_kids_active_child_profile';
const STORAGE_KEY_PENDING_ATTEMPTS = 'math_kids_pending_attempts';

export class GameApiService {
  private activeProfile: ChildProfile;
  private pendingAttempts: LearningAttemptEvent[] = [];
  private isOnline: boolean = true;

  constructor() {
    this.activeProfile = this.loadLocalProfile();
    this.loadPendingAttempts();

    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.isOnline = true;
        this.flushPendingAttempts();
      });
      window.addEventListener('offline', () => {
        this.isOnline = false;
      });
    }
  }

  private loadLocalProfile(): ChildProfile {
    if (typeof window === 'undefined') {
      return this.getDefaultProfile();
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // Fallback
    }
    const def = this.getDefaultProfile();
    this.saveLocalProfile(def);
    return def;
  }

  private getDefaultProfile(): ChildProfile {
    return {
      childId: 'chd_bo_001',
      parentId: 'usr_parent_demo',
      nickname: 'Bé Bo',
      fullName: 'Nguyễn Hoàng Bo',
      chosenAvatarId: 'chibi_bo_superman',
      currentWorld: 'number_forest',
      currentLevel: 'nf_001',
      completedLevels: [],
      totalStars: 0,
      totalAcorns: 0,
      inventory: ['cape_red_star'],
      isFastTrackEnabled: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  private saveLocalProfile(profile: ChildProfile) {
    this.activeProfile = profile;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
      } catch {
        // Safe ignore
      }
    }
  }

  private loadPendingAttempts() {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PENDING_ATTEMPTS);
      if (stored) {
        this.pendingAttempts = JSON.parse(stored);
      }
    } catch {
      this.pendingAttempts = [];
    }
  }

  private savePendingAttempts() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY_PENDING_ATTEMPTS, JSON.stringify(this.pendingAttempts));
    } catch {
      // Safe ignore
    }
  }

  // --- Character Continuity Guarantee ---
  getProfile(): ChildProfile {
    return this.activeProfile;
  }

  getChosenAvatarId(): string {
    return this.activeProfile.chosenAvatarId || 'chibi_bo_superman';
  }

  setChosenAvatar(avatarId: string, nickname?: string): ChildProfile {
    this.activeProfile.chosenAvatarId = avatarId;
    if (nickname) {
      this.activeProfile.nickname = nickname;
    }
    this.activeProfile.updatedAt = new Date().toISOString();
    this.saveLocalProfile(this.activeProfile);
    this.syncProfileWithBackend(this.activeProfile);
    return this.activeProfile;
  }

  updateProfile(updates: Partial<ChildProfile>): ChildProfile {
    this.activeProfile = { ...this.activeProfile, ...updates, updatedAt: new Date().toISOString() };
    this.saveLocalProfile(this.activeProfile);
    this.syncProfileWithBackend(this.activeProfile);
    return this.activeProfile;
  }

  recordLevelCompletion(levelId: string, starsGained: number, acornsGained: number): ChildProfile {
    if (!Number.isInteger(starsGained) || starsGained < 0 || starsGained > 3 || !Number.isInteger(acornsGained) || acornsGained < 0) {
      throw new Error('Invalid completion reward');
    }
    if (this.activeProfile.completedLevels.includes(levelId)) return this.activeProfile;
    this.activeProfile.completedLevels.push(levelId);
    this.activeProfile.totalStars += starsGained;
    this.activeProfile.totalAcorns += acornsGained;
    this.activeProfile.currentLevel = levelId;
    this.activeProfile.updatedAt = new Date().toISOString();
    this.saveLocalProfile(this.activeProfile);
    this.syncProfileWithBackend(this.activeProfile);
    return this.activeProfile;
  }

  // --- Attempts Event Queue ---
  pushAttempt(event: LearningAttemptEvent) {
    if (this.pendingAttempts.some(attempt => attempt.eventId === event.eventId)) return;
    this.pendingAttempts.push(event);
    this.savePendingAttempts();

    // Thử đồng bộ ngay nếu đang có kết nối
    if (this.isOnline) {
      this.flushPendingAttempts();
    }
  }

  async flushPendingAttempts(): Promise<SessionSummaryReport | null> {
    if (this.pendingAttempts.length === 0) return null;

    const attemptsToSync = [...this.pendingAttempts];

    try {
      const res = await fetch(`${API_BASE_URL}/api/learning/sync-attempts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attempts: attemptsToSync })
      });

      if (res.ok) {
        const data = await res.json();
        // Xóa các event đã gửi thành công
        const syncedEventIds = new Set(attemptsToSync.map(a => a.eventId));
        this.pendingAttempts = this.pendingAttempts.filter(a => !syncedEventIds.has(a.eventId));
        this.savePendingAttempts();
        return data.summaryReport || null;
      }
    } catch {
      // Backend tạm thời không truy cập được -> giữ nguyên trong queue để thử lại sau
    }

    return null;
  }

  private async syncProfileWithBackend(profile: ChildProfile) {
    try {
      await fetch(`${API_BASE_URL}/api/child-profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
    } catch {
      // Offline fallback
    }
  }
}

export const gameApi = new GameApiService();
