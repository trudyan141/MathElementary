import type { ChildProfile } from './index';
import { isSelectableAvatar } from './avatars';
export const GUEST_PARENT_ID = 'usr_parent_demo';
export const MAX_CHILD_PROFILES = 3;
export function newChildProfile(childId: string, parentId: string, chosenAvatarId: string, nickname: string): ChildProfile {
 if (!isSelectableAvatar(chosenAvatarId) || !nickname.trim() || nickname.trim().length > 40) throw new Error('Invalid child profile');
 const now = new Date().toISOString();
 return {childId,parentId,chosenAvatarId,nickname:nickname.trim(),currentWorld:'number_forest',currentLevel:'nf_001',completedLevels:[],totalStars:0,totalAcorns:0,inventory:[],equippedItems:[],completedQuestIds:[],isFastTrackEnabled:false,createdAt:now,updatedAt:now};
}
export function isChildProfile(value: unknown): value is ChildProfile {
 if(!value || typeof value!=='object')return false;const p=value as ChildProfile;
 return typeof p.childId==='string'&&p.childId.length>0&&typeof p.parentId==='string'&&typeof p.nickname==='string'&&p.nickname.trim().length>0&&p.nickname.length<=40&&isSelectableAvatar(p.chosenAvatarId)&&Array.isArray(p.completedLevels)&&Array.isArray(p.inventory)&&Number.isInteger(p.totalStars)&&p.totalStars>=0&&Number.isInteger(p.totalAcorns)&&p.totalAcorns>=0;
}
