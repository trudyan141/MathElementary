import { isPreviewWindow, pinned, recordPinned } from './pinnedRuntime';
import { apiUrl } from './apiUrl';
import { ReadCache } from './readCache';
import { ProfileRoster } from './profileRoster';
import { GUEST_PARENT_ID,MAX_CHILD_PROFILES,newChildProfile } from '../../../../packages/shared-types/src/profiles';
import { isSelectableAvatar } from '../../../../packages/shared-types/src/avatars';
import { buyCosmetic,equipCosmetic,unequipCosmetic } from '../../../../packages/shared-types/src/closet';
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

import { ChildProfile, LearningAttemptEvent, SessionSummaryReport, safeUUID } from '@math-for-kids/shared-types';
import { EventStore } from './eventStore';
import {normalizeGameplayPolicy,type GameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';
import type {BossChildRun} from '../models/bossRun';
import { ADDITION_LEVELS } from '../../../../packages/shared-types/src/addition-island';
import { ISLAND_UNLOCK_TAPS, ISLAND_UNLOCK_WINDOW_MS, hasIslandEasterEggAccess, islandUnlockRevealKey, mergeIslandAccess, recordIslandUnlockTap } from '../../../../packages/shared-types/src/island-easter-egg';


const STORAGE_KEY_PROFILE = 'math_kids_active_child_profile';
const STORAGE_KEY_PENDING_ATTEMPTS = 'math_kids_pending_attempts';

export class GameApiService {
  private activeProfile: ChildProfile;
  private roster?:ProfileRoster;
  private profileGeneration=0;
  rosterError='';
  private pendingAttempts: LearningAttemptEvent[] = [];
  private isOnline: boolean = typeof navigator==='undefined'||navigator.onLine;
  private history: LearningAttemptEvent[] = [];
  private events = new EventStore();
  readonly ready:Promise<void>;
  private cloudHistoryReady:Promise<void>=Promise.resolve();
  waitForHistory(){return Promise.all([this.ready,this.cloudHistoryReady]).then(()=>{});}
  private acknowledgedIds=new Set<string>();
  private cosmetics:{action:'buy'|'equip'|'unequip';itemId:string;childId:string}[]=[];
  private flushing?:Promise<SessionSummaryReport|null>;
  private completions: {levelId:string;runId:string;runIds?:string[];bossRuns?:BossChildRun[];bossContentVersionId?:string;campaignReplay?:boolean;childId:string;questId?:string}[]=[];
  private campaignRuns: Record<string,string[]> = {};
  syncStatus:'local'|'offline'|'syncing'|'synced'|'expired'|'error'='local';

  private inboxCache = new ReadCache<any[]>(30_000);
  inboxStatus: 'idle' | 'fresh' | 'offline' | 'expired' | 'error' = 'idle';
  private advanceProfileGeneration() {
    this.profileGeneration++; this.islandGestureTaps.clear(); this.inboxCache.clear(); this.inboxStatus = 'idle';
  }
  constructor() {
    if(isPreviewWindow()){this.activeProfile=this.getDefaultProfile();this.ready=Promise.resolve();return;}
    try{if(typeof localStorage!=='undefined')this.roster=new ProfileRoster();}catch(error){this.rosterError=error instanceof Error?error.message:'Không đọc được hồ sơ.';}
    this.activeProfile = this.roster?.active() || this.getDefaultProfile();
    try{this.cosmetics=JSON.parse(localStorage.getItem('math_kids_cosmetics')||'[]');}catch{}
    this.loadPendingAttempts();
    try { this.history=JSON.parse(localStorage.getItem('math_kids_history')||'[]');this.completions=JSON.parse(localStorage.getItem('math_kids_completions')||'[]');this.campaignRuns=JSON.parse(localStorage.getItem('math_kids_campaign_runs')||'{}'); } catch {}
    this.ready=Promise.all([this.events.all(),this.events.pending()]).then(([events,pending])=>{const byId=new Map([...events,...this.history].map(e=>[e.eventId,e]));this.history=[...byId.values()].filter(e=>!this.roster?.deleted.includes(e.childId));this.pendingAttempts=[...new Map([...pending,...this.pendingAttempts].filter(e=>!this.acknowledgedIds.has(e.eventId)&&!this.roster?.deleted.includes(e.childId)).map(e=>[e.eventId,e])).values()];this.savePendingAttempts();});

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
    if(isPreviewWindow())return;
    if(this.roster?.deleted.includes(profile.childId))return;
    this.activeProfile = profile;
    if(this.roster?.profiles.some(p=>p.childId===profile.childId))this.roster.put(profile);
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
  unequipItem(itemId:string){const profile=unequipCosmetic(this.activeProfile,itemId);if(!profile)return false;if(!this.activeProfile.equippedItems?.includes(itemId))return true;this.saveLocalProfile(profile);this.cosmetics.push({action:'unequip',itemId,childId:profile.childId});this.saveCosmetics();void this.flushPendingAttempts();return true;}
  private saveCosmetics(){try{localStorage.setItem('math_kids_cosmetics',JSON.stringify(this.cosmetics));}catch{}}
  getChosenAvatarId(): string {
    return pinned()?.heroId || this.activeProfile.chosenAvatarId;
  }
  getHistory(){return this.history.filter(event=>event.childId===this.activeProfile.childId);}
  getPendingCount(){return this.pendingAttempts.filter(event=>event.childId===this.activeProfile.childId).length;}
  getSavedProfiles(){return this.roster?.list()||[];}
  getProfileOwner(){return this.roster?.parentId||this.activeProfile.parentId;}
  selectProfile(childId:string){if(!this.roster)throw new Error(this.rosterError||'Bộ nhớ chưa sẵn sàng.');this.advanceProfileGeneration();this.saveLocalProfile(this.roster.select(childId));this.syncStatus='local';this.cloudHistoryReady=this.loadCloudHistory();void this.flushPendingAttempts();return this.activeProfile;}
  enterGuest(){
    this.advanceProfileGeneration();this.roster?.scope(GUEST_PARENT_ID);
    // Detach the active account without replacing any saved child or pending event.
    this.activeProfile=this.getDefaultProfile();this.syncStatus='local';
    try{localStorage.setItem(STORAGE_KEY_PROFILE,JSON.stringify(this.activeProfile));}catch{}
  }
  async loadFamilyRoster(parentId:string,signal?:AbortSignal){
    this.advanceProfileGeneration();const generation=this.profileGeneration;
    const response=await fetch(apiUrl('/api/child-profiles'),{credentials:'include',signal});if(!response.ok)throw new Error('Chưa tải được các bạn chơi.');const body=await response.json();
    if(generation!==this.profileGeneration||signal?.aborted)return;
    if(!this.roster)throw new Error(this.rosterError||'Bộ nhớ chưa sẵn sàng.');
    const merged=body.profiles.map((remote:ChildProfile)=>{const local=this.roster?.profiles.find(p=>p.childId===remote.childId&&p.parentId===parentId);const hasPending=this.pendingAttempts.some(e=>e.childId===remote.childId)||this.completions.some(e=>e.childId===remote.childId)||this.cosmetics.some(e=>e.childId===remote.childId);if(!local)return remote;const access=mergeIslandAccess(local,remote);return hasPending?access:{...remote,isFastTrackEnabled:access.isFastTrackEnabled,islandEasterEgg:access.islandEasterEgg};});
    this.roster.replaceCloud(parentId,merged);this.purgeDeletedData();this.activeProfile=this.roster.active()||{...this.getDefaultProfile(),parentId,childId:'pending'};this.syncStatus='local';
  }
  async createProfile(avatarId:string,nickname:string){
    if(!this.roster)throw new Error(this.rosterError||'Bộ nhớ chưa sẵn sàng.');if(this.roster.list().length>=MAX_CHILD_PROFILES)throw new Error('Đã đủ 3 bạn. Xóa một bạn để thêm nhé.');
    const parentId=this.roster.parentId,generation=this.profileGeneration;
    let profile=newChildProfile(safeUUID(),parentId,avatarId,nickname);
    if(parentId!==GUEST_PARENT_ID){const response=await fetch(apiUrl('/api/child-profiles'),{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({chosenAvatarId:avatarId,nickname})});if(!response.ok)throw new Error(response.status===409?'Đã đủ ba bạn trong tài khoản.':'Chưa lưu được bạn mới. Cha mẹ thử lại nhé.');profile=(await response.json()).profile;}
    if(generation!==this.profileGeneration||parentId!==this.roster.parentId)throw new Error('Tài khoản đã thay đổi. Hãy chọn lại bạn chơi.');
    this.roster.put(profile);this.roster.select(profile.childId);this.saveLocalProfile(profile);this.advanceProfileGeneration();return profile;
  }
  private purgeDeletedData(){
    const deleted=new Set(this.roster?.deleted||[]);this.history=this.history.filter(e=>!deleted.has(e.childId));this.pendingAttempts=this.pendingAttempts.filter(e=>!deleted.has(e.childId));this.completions=this.completions.filter(e=>!deleted.has(e.childId));this.cosmetics=this.cosmetics.filter(e=>!deleted.has(e.childId));
    deleted.forEach(id=>{void this.events.removeChild(id);const prefix='math_kids_boss_run_'+id;for(let i=localStorage.length-1;i>=0;i--){const key=localStorage.key(i);if(key===prefix||key?.startsWith(prefix+'_'))localStorage.removeItem(key);}for(const key of Object.keys(this.campaignRuns))if(key.startsWith(id+':'))delete this.campaignRuns[key];});this.savePendingAttempts();this.saveCompletions();this.saveCosmetics();try{localStorage.setItem('math_kids_history',JSON.stringify(this.history));localStorage.setItem('math_kids_campaign_runs',JSON.stringify(this.campaignRuns));}catch{}
  }
  getImportCandidates(){return this.roster?.parentId===GUEST_PARENT_ID?[]:this.roster?.profiles.filter(p=>p.parentId===GUEST_PARENT_ID)||[];}
  async importGuest(childId:string){
    await this.ready;if(!this.roster)throw new Error('Bộ nhớ chưa sẵn sàng.');const local=this.getImportCandidates().find(p=>p.childId===childId);if(!local)throw new Error('Không tìm thấy hành trình trên máy.');
    const parentId=this.roster.parentId,generation=this.profileGeneration;
    const response=await fetch(apiUrl('/api/child-profiles'),{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({sourceChildId:childId,nickname:local.nickname,chosenAvatarId:local.chosenAvatarId,attempts:this.history.filter(e=>e.childId===childId)})});
    if(!response.ok)throw new Error(response.status===409?'Tài khoản đã đủ 3 bạn. Xóa bớt một bạn nhé.':'Chưa chuyển được hành trình. Bản trên máy vẫn được giữ.');
    const {profile}=await response.json();if(generation!==this.profileGeneration||parentId!==this.roster.parentId)return;this.roster.put(profile);this.selectProfile(profile.childId);
  }
  async deleteProfile(childId:string){
    if(!this.roster||!this.roster.list().some(p=>p.childId===childId))throw new Error('Không tìm thấy bạn chơi.');const parentId=this.roster.parentId,generation=this.profileGeneration;
    if(parentId!==GUEST_PARENT_ID){const response=await fetch(apiUrl('/api/child-profiles'),{method:'DELETE',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({childId})});if(!response.ok)throw new Error('Chưa xóa được. Cần kết nối tài khoản để xóa tiến trình.');}
    if(generation!==this.profileGeneration||parentId!==this.roster.parentId)return;
    this.roster.remove(childId);this.advanceProfileGeneration();try{const backup=JSON.parse(localStorage.getItem(STORAGE_KEY_PROFILE+'_backup')||'null');if(backup?.childId===childId)localStorage.removeItem(STORAGE_KEY_PROFILE+'_backup');}catch{}this.history=this.history.filter(e=>e.childId!==childId);this.pendingAttempts=this.pendingAttempts.filter(e=>e.childId!==childId);this.completions=this.completions.filter(e=>e.childId!==childId);this.cosmetics=this.cosmetics.filter(e=>e.childId!==childId);
    await this.events.removeChild(childId);this.savePendingAttempts();this.saveCompletions();this.saveCosmetics();localStorage.setItem('math_kids_history',JSON.stringify(this.history));localStorage.removeItem('math_kids_path_focus_'+childId);const bossPrefix='math_kids_boss_run_'+childId;for(let i=localStorage.length-1;i>=0;i--){const key=localStorage.key(i);if(key===bossPrefix||key?.startsWith(bossPrefix+'_'))localStorage.removeItem(key);}for(const key of Object.keys(this.campaignRuns))if(key.startsWith(childId+':'))delete this.campaignRuns[key];localStorage.setItem('math_kids_campaign_runs',JSON.stringify(this.campaignRuns));for(let i=localStorage.length-1;i>=0;i--){const key=localStorage.key(i);if(key?.startsWith('math_kids_practice_'+childId+'_'))localStorage.removeItem(key);}if(this.activeProfile.childId===childId){this.activeProfile={...this.getDefaultProfile(),parentId,childId:'pending'};localStorage.removeItem(STORAGE_KEY_PROFILE);}
  }
  adoptProfile(profile:ChildProfile){
    if(this.roster){if(this.roster.parentId!==profile.parentId)this.roster.scope(profile.parentId);if(!this.roster.put(profile))return;this.roster.select(profile.childId);}
    this.advanceProfileGeneration();this.saveLocalProfile(profile);this.syncStatus='local';void this.flushPendingAttempts();this.cloudHistoryReady=this.loadCloudHistory();
  }

  setChosenAvatar(avatarId: string, nickname?: string): ChildProfile {
    if (!isSelectableAvatar(avatarId)) throw new Error('Avatar is not selectable');
    // Legacy caller: only metadata of the active slot, never create another slot.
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
    if(this.activeProfile.parentId==='usr_parent_demo')return false;const childId=this.activeProfile.childId,generation=this.profileGeneration;
    try{const response=await fetch(apiUrl('/api/child-profile'),{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({childId,nickname:updates.nickname??this.activeProfile.nickname,chosenAvatarId:this.activeProfile.chosenAvatarId,...(typeof updates.isFastTrackEnabled==='boolean'?{isFastTrackEnabled:updates.isFastTrackEnabled,fastTrackIntent:'parent'}:{})})});
      if(!response.ok){this.syncStatus=response.status===401?'expired':'error';return false;}const body=await response.json();if(generation!==this.profileGeneration||body.profile?.childId!==childId||this.activeProfile.childId!==childId)return false;
      this.saveLocalProfile({...mergeIslandAccess(this.activeProfile,body.profile),nickname:body.profile.nickname});return true;
    }catch{this.syncStatus='offline';return false;}
  }

  /** Only island entry is granted. Station prerequisites and rewards are untouched. */
  private islandGestureTaps=new Map<string,{id:string;at:number}[]>();
  private islandUnlockInFlight=new Set<string>();
  async tapPublishedIsland(regionId:string,onOptimistic?:()=>void):Promise<'pending'|'unlocked'|'blocked'|'error'>{
    if(isPreviewWindow())return 'error';
    const profile=this.activeProfile,childId=profile.childId,generation=this.profileGeneration,tapId=safeUUID();
    const current=()=>generation===this.profileGeneration&&childId===this.activeProfile.childId;
    const key=generation+':'+childId+':'+regionId;
    if(profile.islandEasterEgg?.parentOverride===false){this.islandGestureTaps.clear();return 'blocked';}
    if(profile.isFastTrackEnabled||hasIslandEasterEggAccess(profile,regionId))return 'pending';
    const pendingKey=generation+':'+childId+':'+regionId;
    if(this.islandUnlockInFlight.has(pendingKey))return 'pending';
    const now=Date.now(),taps=(this.islandGestureTaps.get(key)||[]).filter(tap=>now-tap.at<=ISLAND_UNLOCK_WINDOW_MS);
    if(taps.length<ISLAND_UNLOCK_TAPS)taps.push({id:tapId,at:now});this.islandGestureTaps.set(key,taps);
    if(taps.length<ISLAND_UNLOCK_TAPS)return 'pending';
    this.islandGestureTaps.delete(key);this.islandUnlockInFlight.add(pendingKey);
    let confirmed=false;
    try{
      onOptimistic?.();
      let result:{profile:ChildProfile;blocked:boolean};
      if(profile.parentId===GUEST_PARENT_ID){
        // A guest can discover the secret locally, but cannot invent a release.
        let fresh=await this.refreshMapAvailability();
        if(!current())return 'error';
        if(!fresh)fresh=await this.refreshMapAvailability(true);
        if(!current()||!fresh||this.mapAvailability[regionId]!==true)return 'error';
        let guestProfile=this.activeProfile;
        result=recordIslandUnlockTap(guestProfile,regionId,taps[0].id,Date.now());
        for(const tap of taps.slice(1))result=recordIslandUnlockTap(result.profile,regionId,tap.id,Date.now());
      }else{
        // A timed-out POST may already have committed. Read back before retrying the same IDs.
        let body:{profile?:ChildProfile;reason?:string}|undefined;
        for(let attempt=0;attempt<2;attempt++){
          const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
          try{
            const response=await fetch(apiUrl('/api/learning/island-unlock'),{method:'POST',credentials:'include',signal:controller.signal,
              headers:{'Content-Type':'application/json'},body:JSON.stringify({childId,regionId,tapIds:taps.map(tap=>tap.id)})});
            body=await response.json();
            if(!body)throw new Error('Invalid island confirmation');
            if(!current())return 'error';
            if(!response.ok&&body.reason!=='parent-off'){
              if(response.status<500)return 'error';
              throw new Error('Island confirmation unavailable');
            }
            if(body.profile?.childId!==childId||body.profile?.parentId!==profile.parentId)throw new Error('Invalid island confirmation');
            break;
          }catch{
            if(!current())return 'error';
            await this.refreshIslandAccess(onOptimistic?regionId:undefined);
            if(!current())return 'error';
            if(this.activeProfile.islandEasterEgg?.parentOverride===false)return 'blocked';
            if(hasIslandEasterEggAccess(this.activeProfile,regionId)){
              confirmed=true;
              return 'unlocked';
            }
            if(attempt===1)return 'error';
          }finally{clearTimeout(timer);}
        }
        if(!body?.profile)return 'error';
        result={profile:body.profile,blocked:body.reason==='parent-off'};
      }
      if(!current())return 'error';
      const hadAccess=hasIslandEasterEggAccess(this.activeProfile,regionId);
      this.saveLocalProfile(mergeIslandAccess(this.activeProfile,result.profile));
      const unlocked=!hadAccess&&hasIslandEasterEggAccess(this.activeProfile,regionId);
      if(unlocked&&!onOptimistic){try{localStorage.setItem(islandUnlockRevealKey(childId,regionId),'true');}catch{}}
      confirmed=unlocked||hasIslandEasterEggAccess(this.activeProfile,regionId);
      return confirmed?'unlocked':result.blocked||this.activeProfile.islandEasterEgg?.parentOverride===false?'blocked':'error';
    }catch{return 'error';}finally{
      this.islandUnlockInFlight.delete(pendingKey);
      // Keep a failed gesture for a one-tap retry within its original 60-second window.
      if(current()&&!confirmed&&this.activeProfile.islandEasterEgg?.parentOverride!==false)this.islandGestureTaps.set(key,taps);
    }
  }

  async refreshIslandAccess(skipRevealRegion?:string):Promise<boolean>{
    const profile=this.activeProfile,generation=this.profileGeneration;
    if(profile.parentId===GUEST_PARENT_ID||isPreviewWindow())return false;
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
    try{
      const response=await fetch(apiUrl('/api/child-profile?childId='+encodeURIComponent(profile.childId)),{credentials:'include',cache:'no-store',signal:controller.signal});
      if(!response.ok)return false;const body=await response.json();
      if(generation!==this.profileGeneration||this.activeProfile.childId!==profile.childId||body.profile?.childId!==profile.childId)return false;
      const before=JSON.stringify([this.activeProfile.isFastTrackEnabled,this.activeProfile.islandEasterEgg]);
      const previous=this.activeProfile;
      this.saveLocalProfile(mergeIslandAccess(previous,body.profile));
      for(const regionId of this.activeProfile.islandEasterEgg?.unlockedRegionIds||[]){
        if(regionId!==skipRevealRegion&&!hasIslandEasterEggAccess(previous,regionId)&&hasIslandEasterEggAccess(this.activeProfile,regionId)){try{localStorage.setItem(islandUnlockRevealKey(profile.childId,regionId),'true');}catch{}}
      }
      return before!==JSON.stringify([this.activeProfile.isFastTrackEnabled,this.activeProfile.islandEasterEgg]);
    }catch{return false;}finally{clearTimeout(timer);}
  }

  recordLevelCompletion(levelId: string, starsGained: number, acornsGained: number, questId?:string,policyValue?:GameplayPolicy,campaignReplay=false): ChildProfile {
    if(pinned()||isPreviewWindow())return this.activeProfile;
    if (!Number.isInteger(starsGained) || starsGained < 0 || starsGained > 3 || !Number.isInteger(acornsGained) || acornsGained < 0) {
      throw new Error('Invalid completion reward');
    }
    const last=[...this.getHistory()].reverse().find(event=>event.levelId===levelId&&event.isCorrect);
    if(last?.practice&&!campaignReplay)return this.activeProfile;
    const runId=last?.runId||last?.eventId;
    if(last&&runId&&this.completions.some(c=>c.levelId===levelId&&c.runId===runId&&c.childId===this.activeProfile.childId))return this.activeProfile;
    if(questId&&last&&runId){
      this.completions.push({levelId,runId,runIds:[runId],childId:this.activeProfile.childId,questId});this.saveCompletions();
      if(!this.activeProfile.completedQuestIds?.includes(questId)){this.activeProfile.totalAcorns+=this.activeProfile.completedLevels.includes(levelId)?60:30;this.activeProfile.completedQuestIds=[...(this.activeProfile.completedQuestIds||[]),questId];this.activeProfile.updatedAt=new Date().toISOString();this.saveLocalProfile(this.activeProfile);}
      void this.flushPendingAttempts();return this.activeProfile;
    }
    if(last&&runId&&!this.completions.some(c=>c.levelId===levelId&&c.runId===runId&&c.childId===this.activeProfile.childId)){
      const isBoss=levelId==='nf_010'||Boolean(policyValue?.boss),policy=normalizeGameplayPolicy(policyValue,isBoss);
      const key=this.activeProfile.childId+':'+levelId+':v'+policy.version,played=this.campaignRuns[key]||[];
      if(played.includes(runId))return this.activeProfile;
      const runs=played.includes(runId)?played:[...played,runId];this.campaignRuns[key]=runs;
      try{localStorage.setItem('math_kids_campaign_runs',JSON.stringify(this.campaignRuns));}catch{}
      const required=policy.playsRequired,cycleComplete=runs.length>=required;
      const replayed=isBoss?this.activeProfile.completedLevels.includes(levelId):runs.length>required;
      const firstCycleComplete=!this.activeProfile.completedLevels.includes(levelId)&&runs.length>=required;
      const replayCycleComplete=!isBoss&&runs.length>required&&(runs.length-required)%required===0;
      const rewardStars=isBoss?(replayed?policy.boss?.replayStars??policy.replay.stars:policy.reward.stars):firstCycleComplete?policy.reward.stars:replayCycleComplete?policy.replay.stars:0;
      const rewardAcorns=isBoss?(replayed?policy.boss?.replayAcorns??policy.replay.acorns:policy.reward.acorns):firstCycleComplete?policy.reward.acorns:replayCycleComplete?policy.replay.acorns:0;
      this.completions.push({levelId,runId,runIds:runs.slice(-required),childId:this.activeProfile.childId,...(questId?{questId}:{}),...(campaignReplay?{campaignReplay:true}:{})});this.saveCompletions();void this.flushPendingAttempts();
      if(cycleComplete||isBoss){
        if(!this.activeProfile.completedLevels.includes(levelId))this.activeProfile.completedLevels.push(levelId);
        this.activeProfile.totalStars+=rewardStars;this.activeProfile.totalAcorns+=rewardAcorns;
        const badge=levelId==='nf_010'?'forest_badge':levelId==='av_019'?'addition_badge':undefined;
        if(isBoss&&badge&&!this.activeProfile.inventory.includes(badge))this.activeProfile.inventory.push(badge);
        this.activeProfile.currentLevel=levelId;this.activeProfile.updatedAt=new Date().toISOString();this.saveLocalProfile(this.activeProfile);
      }else if(rewardAcorns){this.activeProfile.totalAcorns+=rewardAcorns;this.activeProfile.updatedAt=new Date().toISOString();this.saveLocalProfile(this.activeProfile);}
      return this.activeProfile;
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

  getCampaignPlayCount(levelId:string,policyValue?:GameplayPolicy){const isBoss=levelId==='nf_010'||Boolean(policyValue?.boss),policy=normalizeGameplayPolicy(policyValue,isBoss);return (this.campaignRuns[this.activeProfile.childId+':'+levelId+':v'+policy.version]||[]).length;}
  reconcileCampaignPolicy(levelId:string,policyValue?:GameplayPolicy){
    if(pinned()||isPreviewWindow()||!policyValue||policyValue.boss||policyValue.playsRequired!==2||this.activeProfile.completedLevels.includes(levelId))return;
    const policy=normalizeGameplayPolicy(policyValue);
    if(this.getCampaignPlayCount(levelId,policy)<2)return;
    this.activeProfile.completedLevels.push(levelId);
    this.activeProfile.totalAcorns+=policy.reward.acorns;this.activeProfile.totalStars+=policy.reward.stars;
    this.activeProfile.updatedAt=new Date().toISOString();this.saveLocalProfile(this.activeProfile);
  }
  getCampaignPlaysRequired(levelId:string,policy?:GameplayPolicy){return normalizeGameplayPolicy(policy,levelId==='nf_010'||Boolean(policy?.boss)).playsRequired;}

  recordBossCompletion(levelId:string,runId:string,bossRuns:BossChildRun[],policyValue?:GameplayPolicy,bossContentVersionId?:string){
    const policy=normalizeGameplayPolicy(policyValue,true);
    if(pinned()||isPreviewWindow()||bossRuns.length!==(policy.boss?.rounds||10)||policy.boss?.selectDistinctLevels!==false&&new Set(bossRuns.map(run=>run.levelId)).size!==bossRuns.length)return this.activeProfile;
    if(this.completions.some(item=>item.levelId===levelId&&item.runId===runId&&item.childId===this.activeProfile.childId))return this.activeProfile;
    this.completions.push({levelId,runId,runIds:[runId],bossRuns,...(bossContentVersionId?{bossContentVersionId}:{}),childId:this.activeProfile.childId});this.saveCompletions();
    const replay=this.activeProfile.completedLevels.includes(levelId);this.activeProfile.totalAcorns+=replay?(policy.boss?.replayAcorns??policy.replay.acorns):policy.reward.acorns;this.activeProfile.totalStars+=replay?(policy.boss?.replayStars??policy.replay.stars):policy.reward.stars;
    if(!replay){this.activeProfile.completedLevels.push(levelId);const badge=levelId==='nf_010'?'forest_badge':levelId==='av_019'?'addition_badge':undefined;if(badge&&!this.activeProfile.inventory.includes(badge))this.activeProfile.inventory.push(badge);}
    this.activeProfile.currentLevel=levelId;this.activeProfile.updatedAt=new Date().toISOString();this.saveLocalProfile(this.activeProfile);void this.flushPendingAttempts();return this.activeProfile;
  }

  recordRetryReward(acornsGained: number = 5): ChildProfile {
    if(pinned()||isPreviewWindow())return this.activeProfile;
    if (!Number.isInteger(acornsGained) || acornsGained < 0) {
      throw new Error('Invalid retry reward');
    }
    this.activeProfile.totalAcorns += acornsGained;
    this.activeProfile.updatedAt = new Date().toISOString();
    this.saveLocalProfile(this.activeProfile);
    void this.flushPendingAttempts();
    return this.activeProfile;
  }

  // --- Attempts Event Queue ---
  pushAttempt(event: LearningAttemptEvent) {
    if(recordPinned(event)||isPreviewWindow())return;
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
    if(isPreviewWindow()||pinned())return null;
    if(this.flushing)return this.flushing;
    const generation=this.profileGeneration;this.flushing=this.flush();try{return await this.flushing;}finally{this.flushing=undefined;if((generation!==this.profileGeneration||this.syncStatus==='synced')&&this.activeProfile.parentId!==GUEST_PARENT_ID&&(this.getPendingCount()>0||this.completions.some(c=>c.childId===this.activeProfile.childId)||this.cosmetics.some(c=>c.childId===this.activeProfile.childId)))void this.flushPendingAttempts();}
  }
  private saveCompletions(){try{localStorage.setItem('math_kids_completions',JSON.stringify(this.completions));}catch{}}
  private async flush():Promise<SessionSummaryReport|null>{
    const childId=this.activeProfile.childId,parentId=this.activeProfile.parentId,generation=this.profileGeneration;
    const current=()=>this.activeProfile.childId===childId&&this.activeProfile.parentId===parentId&&this.profileGeneration===generation;
    if(!this.isOnline){this.syncStatus='offline';return null;}
    if(this.activeProfile.parentId==='usr_parent_demo'){this.syncStatus='local';return null;}
    const attemptsToSync = this.pendingAttempts.filter(event=>event.childId===this.activeProfile.childId).slice(0,400);
    if(!attemptsToSync.length&&!this.completions.some(c=>c.childId===this.activeProfile.childId)&&!this.cosmetics.some(c=>c.childId===this.activeProfile.childId))return null;
    this.syncStatus='syncing';

    try {
      const res = await fetch(apiUrl('/api/learning/sync-attempts'), {
        method: 'POST',
        credentials:'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childId,attempts: attemptsToSync })
      });

      if (res.ok) {
        const data = await res.json();if(!current())return null;
        // Xóa các event đã gửi thành công
        const syncedEventIds = new Set(attemptsToSync.map(a => a.eventId));
        this.pendingAttempts = this.pendingAttempts.filter(a => !syncedEventIds.has(a.eventId));
        syncedEventIds.forEach(id=>this.acknowledgedIds.add(id));await this.events.acknowledge([...syncedEventIds]);if(!current())return null;
        this.savePendingAttempts();
        let cloudProfile:ChildProfile|undefined;
        for(const completion of this.getPendingCount()?[]:[...this.completions].filter(c=>c.childId===this.activeProfile.childId)){
          const reward=await fetch(apiUrl('/api/learning/complete-level'),{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(completion)});if(!current())return null;
          if(reward.ok){const body=await reward.json();if(!current())return null;cloudProfile=body.profile;this.completions=this.completions.filter(c=>c!==completion);this.saveCompletions();}
          else if(reward.status===401){this.syncStatus='expired';return null;}
          else {this.syncStatus='error';return null;}
        }
        for(const intent of this.getPendingCount()?[]:[...this.cosmetics].filter(c=>c.childId===this.activeProfile.childId)){const response=await fetch(apiUrl('/api/child-profile/cosmetics'),{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(intent)});if(!current())return null;if(!response.ok){if(response.status===409){const body=await response.json();if(!current())return null;if(body.profile)this.reconcileCloudProfile(body.profile);this.cosmetics=this.cosmetics.filter(c=>c!==intent&&!(c.itemId===intent.itemId&&c.childId===intent.childId));this.saveCosmetics();}this.syncStatus=response.status===401?'expired':'error';return null;}const body=await response.json();if(!current())return null;cloudProfile=body.profile;this.cosmetics=this.cosmetics.filter(c=>c!==intent);this.saveCosmetics();}
        if(cloudProfile&&!this.getPendingCount()&&!this.completions.some(c=>c.childId===this.activeProfile.childId)&&!this.cosmetics.some(c=>c.childId===this.activeProfile.childId))this.reconcileCloudProfile(cloudProfile);
        this.syncStatus='synced';
        return data.summaryReport || null;
      }
      if(!current())return null;
      this.syncStatus=res.status===401?'expired':'error';
    } catch {
      if(!current())return null;
      this.syncStatus='offline';
      // Backend tạm thời không truy cập được -> giữ nguyên trong queue để thử lại sau
    }

    return null;
  }

  private async loadCloudHistory(){const childId=this.activeProfile.childId;const generation=this.profileGeneration;if(this.activeProfile.parentId==='usr_parent_demo')return;try{const response=await fetch(apiUrl('/api/learning/history?childId='+encodeURIComponent(childId)),{credentials:'include'});if(response.ok){const body=await response.json();if(this.profileGeneration===generation&&this.activeProfile.childId===childId&&Array.isArray(body.events)){const events=body.events.filter((e:LearningAttemptEvent)=>e.childId===childId);this.history=[...new Map([...events,...this.history].map(e=>[e.eventId,e])).values()];await this.events.putMany(events,false);if(this.profileGeneration!==generation||this.activeProfile.childId!==childId)return;try{localStorage.setItem('math_kids_history',JSON.stringify(this.history));}catch{}}}}catch{}}
  private reconcileCloudProfile(profile:ChildProfile){if(profile.childId!==this.activeProfile.childId)return;this.saveLocalProfile({...mergeIslandAccess(this.activeProfile,profile),totalStars:profile.totalStars,totalAcorns:profile.totalAcorns,completedLevels:profile.completedLevels,completedQuestIds:profile.completedQuestIds,inventory:profile.inventory,equippedItems:profile.equippedItems});}
  private async syncProfileWithBackend(profile: ChildProfile) {
    if(profile.parentId===GUEST_PARENT_ID)return;
    const originalUpdatedAt=profile.updatedAt;
    try {
      const response=await fetch(apiUrl('/api/child-profile'), {
        method: 'POST',
        credentials:'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({childId:profile.childId,nickname:profile.nickname,fullName:profile.fullName,chosenAvatarId:profile.chosenAvatarId})
      });
      if(response.ok){const body=await response.json();if(body.profile&&this.activeProfile.childId===profile.childId&&this.activeProfile.updatedAt===originalUpdatedAt){
        this.saveLocalProfile(mergeIslandAccess(this.activeProfile,body.profile));
      }}else if(response.status===401&&profile.parentId!=='usr_parent_demo'&&this.activeProfile.childId===profile.childId)this.syncStatus='expired';
    } catch {
      // Offline fallback
    }
  }

  getCachedInboxExams(): any[] {
    const { parentId, childId } = this.activeProfile;
    return this.inboxCache.peek(JSON.stringify([parentId, childId, this.profileGeneration])) || [];
  }
  async fetchInboxExams(onFresh?: (exams: any[]) => void): Promise<any[]> {
    const { childId, parentId } = this.activeProfile, generation = this.profileGeneration;
    const current = () => generation === this.profileGeneration && childId === this.activeProfile.childId && parentId === this.activeProfile.parentId;
    if (parentId === GUEST_PARENT_ID) return [];
    const key = JSON.stringify([parentId, childId, generation]);
    try {
      const exams = await this.inboxCache.read(key, async () => {
        try {
          const res = await fetch(apiUrl(`/api/learning/inbox?childId=${encodeURIComponent(childId)}`), { credentials: 'include' });
          if (!res.ok) {
            if (current()) { this.inboxStatus = res.status === 401 || res.status === 403 ? 'expired' : 'error';
              if (this.inboxStatus === 'expired') this.inboxCache.clear(); }
            throw new Error('Inbox unavailable');
          }
          const data = await res.json();
          if (!current()) throw new Error('Profile changed');
          if (!Array.isArray(data.exams)) throw new Error('Invalid inbox response');
          this.inboxStatus = 'fresh'; return data.exams;
        } catch (error) { if (current() && this.inboxStatus !== 'expired' && this.inboxStatus !== 'error') this.inboxStatus = 'offline'; throw error; }
      }, fresh => { if (current()) onFresh?.(fresh); }, () => {
        if (current() && this.inboxStatus === 'expired') onFresh?.([]);
      });
      return current() ? exams : [];
    } catch { return current() ? this.inboxCache.peek(key) || [] : []; }
  }

  async completeExam(assignmentId: string): Promise<boolean> {
    const childId = this.activeProfile.childId, generation = this.profileGeneration;
    const originalUpdatedAt = this.activeProfile.updatedAt;
    try {
      const res = await fetch(apiUrl(`/api/learning/inbox/${encodeURIComponent(assignmentId)}/complete`), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childId })
      });
      if (res.ok) {
        const body = await res.json();
        if (generation !== this.profileGeneration || childId !== this.activeProfile.childId) return false;
        if (body.success !== true) return false;
        this.inboxCache.clear();
        if (body.profile?.childId === childId && body.profile.parentId === this.activeProfile.parentId &&
            originalUpdatedAt === this.activeProfile.updatedAt &&
            !this.cosmetics.some(entry => entry.childId === childId) &&
            !this.completions.some(entry => entry.childId === childId)) this.reconcileCloudProfile(body.profile);
        return true;
      }
      if ((res.status === 401 || res.status === 403) && generation === this.profileGeneration && childId === this.activeProfile.childId) {
        this.inboxCache.clear(); this.inboxStatus = 'expired';
      }
    } catch {
      // Offline fallback
    }
    return false;
  }

  private catalogs = new ReadCache<any[]>(30_000, 6);
  getCachedLearningCatalog(regionId: string): any[] {
    const memory=this.catalogs.peek(regionId);if(memory!==undefined)return memory;
    try{const saved=JSON.parse(localStorage.getItem(regionId==='addition_village'?'math_published_addition_catalog':'math_published_catalog_'+regionId)||'[]');return Array.isArray(saved)?saved.filter(level=>level.status==='published'&&(regionId!=='addition_village'||typeof level.contentVersionId==='string')):[];}catch{return [];}
  }
  private mapAvailability:Record<string,boolean>=(()=>{
    if(isPreviewWindow())return {};
    try{const value=JSON.parse(localStorage.getItem('math_map_availability_grade1')||'{}');return Object.fromEntries(Object.entries(value).filter(([key,v])=>typeof key==='string'&&typeof v==='boolean'));}catch{return {};}
  })() as Record<string,boolean>;
  isMapAvailable(region:string){return this.mapAvailability[region]!==false;}
  private mapAvailabilityFetchedAt=0;
  private mapAvailabilityPending?:Promise<boolean>;
  async refreshMapAvailability(force=false):Promise<boolean>{
    if(this.mapAvailabilityPending)return this.mapAvailabilityPending;
    if(!force&&Date.now()-this.mapAvailabilityFetchedAt<30_000)return true;
    const pending=this.fetchMapAvailability();this.mapAvailabilityPending=pending;
    try{return await pending;}finally{if(this.mapAvailabilityPending===pending)this.mapAvailabilityPending=undefined;}
  }
  private async fetchMapAvailability(){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
    try{
      const response=await fetch(apiUrl('/api/learning/map-availability?gradeLevel=1'),{cache:'no-store',signal:controller.signal});
      if(!response.ok)return false;
      const body=await response.json();if(body.gradeLevel!==1||!Array.isArray(body.regions))return false;
      this.mapAvailability={number_forest:false,addition_village:false,subtraction_river:false,shape_city:false,measurement_mountain:false,time_castle:false};
      for(const entry of body.regions)if(typeof entry.regionId==='string'&&typeof entry.available==='boolean')this.mapAvailability[entry.regionId]=entry.available;
      this.mapAvailabilityFetchedAt=Date.now();
      try{localStorage.setItem('math_map_availability_grade1',JSON.stringify(this.mapAvailability));}catch{}
      return true;
    }catch{return false;}finally{clearTimeout(timer);}
  }
  async getLearningCatalog(regionId: string = 'number_forest', onFresh?: (levels:any[])=>void): Promise<any[]> {
    const cached=this.getCachedLearningCatalog(regionId);
    if(cached.length)this.catalogs.seed(regionId,cached);
    try {
      return await this.catalogs.read(regionId,async()=>{
        const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
        try{
          const res=await fetch(apiUrl(`/api/learning/catalog?regionId=${encodeURIComponent(regionId)}`),{cache:'no-store',signal:controller.signal});
          if(!res.ok)throw new Error('Catalog fetch failed');
          const body=await res.json();
          if(body.released===false){this.mapAvailability[regionId]=false;try{localStorage.setItem('math_map_availability_grade1',JSON.stringify(this.mapAvailability));}catch{}}
          if(['addition_village','subtraction_river','shape_city','measurement_mountain'].includes(regionId)&&body.source!=='database')throw new Error('Published Admin catalog required');
          const levels=Array.isArray(body.levels)?body.levels:[];
          if(body.source==='database'){try{localStorage.setItem(regionId==='addition_village'?'math_published_addition_catalog':'math_published_catalog_'+regionId,JSON.stringify(levels));}catch{}}
          return levels;
        }finally{clearTimeout(timer);}
      },onFresh);
    } catch (err) {
      console.warn('[GameApi] Catalog unavailable; using previously published snapshot:',err);
      return this.getCachedLearningCatalog(regionId);
    }
  }

}

export const gameApi = new GameApiService();
