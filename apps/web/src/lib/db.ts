/**
 * Math for Kids — Database Access Layer (Neon Postgres with In-Memory Dev Fallback)
 * 
 * Khi chưa cấu hình DATABASE_URL trong .env, hệ thống tự động sử dụng In-Memory Dev Store
 * để phục vụ kiểm thử cục bộ và phát triển Game Client mà không bị gián đoạn hay crash.
 */

import { ChildProfile, LearningAttemptEvent } from '@math-for-kids/shared-types';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  image?: string;
  createdAt: Date;
}

class InMemoryStore {
  users: Map<string, UserAccount> = new Map();
  childProfiles: Map<string, ChildProfile> = new Map();
  attempts: Map<string, LearningAttemptEvent> = new Map(); // Keyed by eventId (idempotent)

  constructor() {
    // Seed tài khoản mặc định cho môi trường phát triển / demo
    const defaultParent: UserAccount = {
      id: 'usr_parent_demo',
      name: 'Phụ huynh Bé Bo',
      email: 'parent.demo@mathforkids.vn',
      image: '',
      createdAt: new Date()
    };
    this.users.set(defaultParent.id, defaultParent);

    // Seed hồ sơ bé mặc định
    const defaultChild: ChildProfile = {
      childId: 'chd_bo_001',
      parentId: defaultParent.id,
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
    this.childProfiles.set(defaultChild.childId, defaultChild);
  }

  // --- Child Profile Methods ---
  async getChildProfile(childId: string): Promise<ChildProfile | null> {
    return this.childProfiles.get(childId) || null;
  }

  async getChildProfileByParent(parentId: string): Promise<ChildProfile | null> {
    for (const profile of Array.from(this.childProfiles.values())) {
      if (profile.parentId === parentId) {
        return profile;
      }
    }
    return null;
  }

  async upsertChildProfile(profile: Partial<ChildProfile> & { childId: string }): Promise<ChildProfile> {
    const existing = this.childProfiles.get(profile.childId);
    const now = new Date().toISOString();

    const merged: ChildProfile = {
      childId: profile.childId,
      parentId: profile.parentId || existing?.parentId || 'usr_parent_demo',
      nickname: profile.nickname || existing?.nickname || 'Bé Yêu',
      fullName: profile.fullName || existing?.fullName,
      chosenAvatarId: profile.chosenAvatarId || existing?.chosenAvatarId || 'chibi_bo_superman',
      currentWorld: profile.currentWorld || existing?.currentWorld || 'number_forest',
      currentLevel: profile.currentLevel || existing?.currentLevel || 'nf_001',
      completedLevels: Array.from(new Set([...(existing?.completedLevels || []), ...(profile.completedLevels || [])])),
      totalStars: profile.totalStars !== undefined ? profile.totalStars : (existing?.totalStars || 0),
      totalAcorns: profile.totalAcorns !== undefined ? profile.totalAcorns : (existing?.totalAcorns || 0),
      inventory: Array.from(new Set([...(existing?.inventory || []), ...(profile.inventory || [])])),
      isFastTrackEnabled: profile.isFastTrackEnabled !== undefined ? profile.isFastTrackEnabled : (existing?.isFastTrackEnabled || false),
      createdAt: existing?.createdAt || now,
      updatedAt: now
    };

    this.childProfiles.set(profile.childId, merged);
    return merged;
  }

  // --- Attempts Sync Methods ---
  async saveAttemptsBatch(events: LearningAttemptEvent[]): Promise<{
    inserted: number;
    duplicates: number;
    totalStored: number;
  }> {
    let inserted = 0;
    let duplicates = 0;

    for (const event of events) {
      if (this.attempts.has(event.eventId)) {
        duplicates++;
      } else {
        this.attempts.set(event.eventId, event);
        inserted++;
      }
    }

    return {
      inserted,
      duplicates,
      totalStored: this.attempts.size
    };
  }

  async getAttemptsByChild(childId: string): Promise<LearningAttemptEvent[]> {
    return Array.from(this.attempts.values()).filter(a => a.childId === childId);
  }
}

// Global singleton instance for in-memory store in dev
const globalForStore = globalThis as unknown as {
  inMemoryStoreInstance?: InMemoryStore;
};

export const inMemoryStore = globalForStore.inMemoryStoreInstance || new InMemoryStore();
if (process.env.NODE_ENV !== 'production') {
  globalForStore.inMemoryStoreInstance = inMemoryStore;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.length > 0);
}
