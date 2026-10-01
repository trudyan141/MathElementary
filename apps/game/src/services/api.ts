import { isSelectableAvatar } from '../../../../packages/shared-types/src/avatars';
import { buyCosmetic,equipCosmetic } from '../../../../packages/shared-types/src/closet';
import { journalSnapshot } from '../models/journal';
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
import { EventStore } from './eventStore';

const API_BASE_URL = '';

const STORAGE_KEY_PROFILE = 'math_kids_active_child_profile';
const STORAGE_KEY_PENDING_ATTEMPTS = 'math_kids_pending_attempts';

export class GameApiService {
  private activeProfile: ChildProfile;
  private pendingAttempts: LearningAttemptEvent[] = [];
  private isOnline: boolean = typeof navigator==='undefined'||navigator.onLine;
  private history: LearningAttemptEvent[] = [];
  private events = new EventStore();
  readonly ready:Promise<void>;
  private cloudHistoryReady:Promise<void>=Promise.resolve();
  waitForHistory(){return Promise.all([this.ready,this.cloudHistoryReady]).then(()=>{});}
  private acknowledgedIds=new Set<string>();
  private cosmetics:{action:'buy'|'equip';itemId:string;childId:string}[]=[];
  private flushing?:Promise<SessionSummaryReport|null>;
  private completions: {levelId:string;runId:string;childId:string;questId?:string}[]=[];
  syncStatus:'local'|'offline'|'syncing'|'synced'|'expired'|'error'='local';

  constructor() {
    this.activeProfile = this.loadLocalProfile();
    try{this.cosmetics=JSON.parse(localStorage.getItem('math_kids_cosmetics')||'[]');}catch{}
    this.loadPendingAttempts();
    try { this.history=JSON.parse(localStorage.getItem('math_kids_history')||'[]');this.completions=JSON.parse(localStorage.getItem('math_kids_completions')||'[]'); } catch {}
    this.ready=Promise.all([this.events.all(),this.events.pending()]).then(([events,pending])=>{const byId=new Map([...events,...this.history].map(e=>[e.eventId,e]));this.history=[...byId.values()];this.pendingAttempts=[...new Map([...pending,...this.pendingAttempts].filter(e=>!this.acknowledgedIds.has(e.eventId)).map(e=>[e.eventId,e])).values()];this.savePendingAttempts();});

    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.isOnline = true;
        this.flushPendingAttempts();
      });
      window.addEventListener('offline', () => {
        this.isOnline = false;
        this.syncStatus='offline';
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

  purchaseItem(itemId:string){const profile=buyCosmetic(this.activeProfile,itemId);if(!profile)return false;const owned=this.activeProfile.inventory.includes(itemId);this.saveLocalProfile(profile);if(!owned){this.cosmetics.push({action:'buy',itemId,childId:profile.childId});this.saveCosmetics();void this.flushPendingAttempts();}return true;}
  equipItem(itemId:string){if(this.activeProfile.equippedItems?.includes(itemId))return true;const profile=equipCosmetic(this.activeProfile,itemId);if(!profile)return false;this.saveLocalProfile(profile);this.cosmetics.push({action:'equip',itemId,childId:profile.childId});this.saveCosmetics();void this.flushPendingAttempts();return true;}
  private saveCosmetics(){try{localStorage.setItem('math_kids_cosmetics',JSON.stringify(this.cosmetics));}catch{}}
  getChosenAvatarId(): string {
    return this.activeProfile.chosenAvatarId;
  }
  getHistory(){return this.history.filter(event=>event.childId===this.activeProfile.childId);}
  getPendingCount(){return this.pendingAttempts.filter(event=>event.childId===this.activeProfile.childId).length;}
  adoptProfile(profile:ChildProfile){
    const previous=this.activeProfile;
    if(previous.parentId==='usr_parent_demo'&&previous.childId!==profile.childId){
      const rebase=(event:LearningAttemptEvent)=>event.childId===previous.childId?{...event,childId:profile.childId}:event;
      this.history=this.history.map(rebase);this.pendingAttempts=this.pendingAttempts.map(rebase);this.history.forEach(event=>void this.events.put(event,this.pendingAttempts.some(e=>e.eventId===event.eventId)));
      this.completions=this.completions.map(c=>c.childId===previous.childId?{...c,childId:profile.childId}:c);
      this.cosmetics=this.cosmetics.map(c=>c.childId===previous.childId?{...c,childId:profile.childId}:c);this.saveCosmetics();this.savePendingAttempts();this.saveCompletions();try{localStorage.setItem('math_kids_history',JSON.stringify(this.history));}catch{}
    }
    this.saveLocalProfile(profile);this.syncStatus='local';void this.flushPendingAttempts();this.cloudHistoryReady=this.loadCloudHistory();
  }

  setChosenAvatar(avatarId: string, nickname?: string): ChildProfile {
    if (!isSelectableAvatar(avatarId)) throw new Error('Avatar is not selectable in Phase 1');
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
  resumeAuthenticatedParent(parentId:string){if(parentId!==this.activeProfile.parentId||parentId==='usr_parent_demo')return false;this.syncStatus='local';void this.flushPendingAttempts();return true;}
  async saveFamilyProfile(updates:Pick<Partial<ChildProfile>,'nickname'|'isFastTrackEnabled'>){
    if(this.activeProfile.parentId==='usr_parent_demo')return false;const childId=this.activeProfile.childId;
    try{const response=await fetch('/api/child-profile',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({...this.activeProfile,...updates})});
      if(!response.ok){this.syncStatus=response.status===401?'expired':'error';return false;}const body=await response.json();if(body.profile?.childId!==childId||this.activeProfile.childId!==childId)return false;
      this.saveLocalProfile({...this.activeProfile,nickname:body.profile.nickname,isFastTrackEnabled:body.profile.isFastTrackEnabled});return true;
    }catch{this.syncStatus='offline';return false;}
  }

  recordLevelCompletion(levelId: string, starsGained: number, acornsGained: number, questId?:string): ChildProfile {
    if (!Number.isInteger(starsGained) || starsGained < 0 || starsGained > 3 || !Number.isInteger(acornsGained) || acornsGained < 0) {
      throw new Error('Invalid completion reward');
    }
    const last=[...this.getHistory()].reverse().find(event=>event.levelId===levelId&&event.isCorrect);
    if(last&&!this.completions.some(c=>c.levelId===levelId&&c.runId===(last.runId||last.eventId)&&c.childId===this.activeProfile.childId)){
      this.completions.push({levelId,runId:last.runId||last.eventId,childId:this.activeProfile.childId,...(questId?{questId}:{})});this.saveCompletions();void this.flushPendingAttempts();
    }
    if(questId&&last){const previous=this.getHistory().filter(e=>e.runId!==last.runId),quest=journalSnapshot(previous).retry.find(q=>q.levelId===levelId&&q.questId===questId);
      const run=this.getHistory().filter(e=>e.runId===last.runId);if(quest&&quest.questionIds.every(id=>run.some(e=>e.questionId===id&&e.isCorrect))&&run.every(e=>e.isCorrect)&&!this.activeProfile.completedQuestIds?.includes(questId)){
       this.activeProfile.totalAcorns+=this.activeProfile.completedLevels.includes(levelId)?60:30;this.activeProfile.completedQuestIds=[...(this.activeProfile.completedQuestIds||[]),questId];this.saveLocalProfile(this.activeProfile);
      }}
    if (this.activeProfile.completedLevels.includes(levelId)) return this.activeProfile;
    this.activeProfile.completedLevels.push(levelId);
    this.activeProfile.totalStars += starsGained;
    this.activeProfile.totalAcorns += acornsGained;
    if(levelId==='nf_010'&&!this.activeProfile.inventory.includes('forest_badge'))this.activeProfile.inventory.push('forest_badge');
    this.activeProfile.currentLevel = levelId;
    this.activeProfile.updatedAt = new Date().toISOString();
    this.saveLocalProfile(this.activeProfile);
    return this.activeProfile;
  }

  // --- Attempts Event Queue ---
  pushAttempt(event: LearningAttemptEvent) {
    if (this.pendingAttempts.some(attempt => attempt.eventId === event.eventId)) return;
    this.pendingAttempts.push(event);
    this.history.push(event);void this.events.put(event);
    try{localStorage.setItem('math_kids_history',JSON.stringify(this.history));}catch{}
    this.savePendingAttempts();

    // Thử đồng bộ ngay nếu đang có kết nối
    if (this.isOnline) {
      this.flushPendingAttempts();
    }
  }

  async flushPendingAttempts(): Promise<SessionSummaryReport | null> {
    if(this.flushing)return this.flushing;
    this.flushing=this.flush();try{return await this.flushing;}finally{this.flushing=undefined;if(this.syncStatus==='synced'&&(this.getPendingCount()>0||this.completions.some(c=>c.childId===this.activeProfile.childId)||this.cosmetics.some(c=>c.childId===this.activeProfile.childId)))void this.flushPendingAttempts();}
  }
  private saveCompletions(){try{localStorage.setItem('math_kids_completions',JSON.stringify(this.completions));}catch{}}
  private async flush():Promise<SessionSummaryReport|null>{
    if(!this.isOnline){this.syncStatus='offline';return null;}
    if(this.activeProfile.parentId==='usr_parent_demo'){this.syncStatus='local';return null;}
    const attemptsToSync = this.pendingAttempts.filter(event=>event.childId===this.activeProfile.childId).slice(0,400);
    if(!attemptsToSync.length&&!this.completions.some(c=>c.childId===this.activeProfile.childId)&&!this.cosmetics.some(c=>c.childId===this.activeProfile.childId))return null;
    this.syncStatus='syncing';

    try {
      const res = await fetch(`${API_BASE_URL}/api/learning/sync-attempts`, {
        method: 'POST',
        credentials:'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attempts: attemptsToSync })
      });

      if (res.ok) {
        const data = await res.json();
        // Xóa các event đã gửi thành công
        const syncedEventIds = new Set(attemptsToSync.map(a => a.eventId));
        this.pendingAttempts = this.pendingAttempts.filter(a => !syncedEventIds.has(a.eventId));
        syncedEventIds.forEach(id=>this.acknowledgedIds.add(id));await this.events.acknowledge([...syncedEventIds]);
        this.savePendingAttempts();
        let cloudProfile:ChildProfile|undefined;
        for(const completion of this.getPendingCount()?[]:[...this.completions].filter(c=>c.childId===this.activeProfile.childId)){
          const reward=await fetch('/api/learning/complete-level',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(completion)});
          if(reward.ok){const body=await reward.json();cloudProfile=body.profile;this.completions=this.completions.filter(c=>c!==completion);this.saveCompletions();}
          else if(reward.status===401){this.syncStatus='expired';return null;}
          else {this.syncStatus='error';return null;}
        }
        for(const intent of this.getPendingCount()?[]:[...this.cosmetics].filter(c=>c.childId===this.activeProfile.childId)){const response=await fetch('/api/child-profile/cosmetics',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(intent)});if(!response.ok){if(response.status===409){const body=await response.json();if(body.profile)this.reconcileCloudProfile(body.profile);this.cosmetics=this.cosmetics.filter(c=>c!==intent&&!(c.itemId===intent.itemId&&c.childId===intent.childId));this.saveCosmetics();}this.syncStatus=response.status===401?'expired':'error';return null;}const body=await response.json();cloudProfile=body.profile;this.cosmetics=this.cosmetics.filter(c=>c!==intent);this.saveCosmetics();}
        if(cloudProfile&&!this.getPendingCount()&&!this.completions.some(c=>c.childId===this.activeProfile.childId)&&!this.cosmetics.some(c=>c.childId===this.activeProfile.childId))this.reconcileCloudProfile(cloudProfile);
        this.syncStatus='synced';
        return data.summaryReport || null;
      }
      this.syncStatus=res.status===401?'expired':'error';
    } catch {
      this.syncStatus='offline';
      // Backend tạm thời không truy cập được -> giữ nguyên trong queue để thử lại sau
    }

    return null;
  }

  private async loadCloudHistory(){const childId=this.activeProfile.childId;if(this.activeProfile.parentId==='usr_parent_demo')return;try{const response=await fetch('/api/learning/history',{credentials:'include'});if(response.ok){const body=await response.json();if(this.activeProfile.childId===childId&&Array.isArray(body.events)){const events=body.events.filter((e:LearningAttemptEvent)=>e.childId===childId);this.history=[...new Map([...events,...this.history].map(e=>[e.eventId,e])).values()];events.forEach((e:LearningAttemptEvent)=>void this.events.put(e,false));try{localStorage.setItem('math_kids_history',JSON.stringify(this.history));}catch{}}}}catch{}}
  private reconcileCloudProfile(profile:ChildProfile){if(profile.childId!==this.activeProfile.childId)return;this.saveLocalProfile({...this.activeProfile,totalStars:profile.totalStars,totalAcorns:profile.totalAcorns,completedLevels:profile.completedLevels,completedQuestIds:profile.completedQuestIds,inventory:profile.inventory,equippedItems:profile.equippedItems});}
  private async syncProfileWithBackend(profile: ChildProfile) {
    const originalUpdatedAt=profile.updatedAt;
    try {
      const response=await fetch(`${API_BASE_URL}/api/child-profile`, {
        method: 'POST',
        credentials:'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      if(response.ok){const body=await response.json();if(body.profile&&this.activeProfile.childId===profile.childId&&this.activeProfile.updatedAt===originalUpdatedAt){
        if(profile.parentId==='usr_parent_demo')this.adoptProfile(body.profile);
      }}else if(response.status===401&&profile.parentId!=='usr_parent_demo')this.syncStatus='expired';
    } catch {
      // Offline fallback
    }
  }
}

export const gameApi = new GameApiService();
