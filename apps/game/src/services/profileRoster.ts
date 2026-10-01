import type {ChildProfile} from '@math-for-kids/shared-types';
import {GUEST_PARENT_ID,MAX_CHILD_PROFILES,isChildProfile} from '../../../../packages/shared-types/src/profiles';
const KEY='math_kids_profile_roster_v1';
const LEGACY='math_kids_active_child_profile';
export class ProfileRoster {
 profiles:ChildProfile[]=[];parentId=GUEST_PARENT_ID;activeChildId='';deleted:string[]=[];
 constructor(){
  const stored=localStorage.getItem(KEY);
  if(stored){const data=JSON.parse(stored);if(data.version!==1||!Array.isArray(data.profiles)||!data.profiles.every(isChildProfile)||!Array.isArray(data.deleted))throw new Error('Không đọc được hồ sơ đã lưu. Dữ liệu cũ được giữ nguyên.');this.profiles=data.profiles;this.parentId=data.parentId||GUEST_PARENT_ID;this.activeChildId=data.activeChildId||'';this.deleted=data.deleted;}
  else{const legacy=localStorage.getItem(LEGACY);if(legacy){localStorage.setItem(LEGACY+'_backup',legacy);const old=JSON.parse(legacy);if(!isChildProfile(old))throw new Error('Hồ sơ cũ chưa đọc được. Dữ liệu được giữ để khôi phục.');this.profiles=[old];this.parentId=old.parentId;this.activeChildId=old.childId;}this.save();}
 }
 list(){return this.profiles.filter(p=>p.parentId===this.parentId&&!this.deleted.includes(p.childId)).map(p=>JSON.parse(JSON.stringify(p)) as ChildProfile);}
 active(){return this.list().find(p=>p.childId===this.activeChildId);}
 save(){localStorage.setItem(KEY,JSON.stringify({version:1,parentId:this.parentId,activeChildId:this.activeChildId,profiles:this.profiles,deleted:this.deleted}));}
 private mutate<T>(operation:()=>T):T {
  const before={profiles:this.profiles,parentId:this.parentId,activeChildId:this.activeChildId,deleted:this.deleted};
  try{
   // Read sibling-tab saves before committing a new slot or a deletion.
   const stored=localStorage.getItem(KEY);
   if(stored){const data=JSON.parse(stored);if(data.version!==1||!Array.isArray(data.profiles)||!data.profiles.every(isChildProfile)||!Array.isArray(data.deleted))throw new Error('Dữ liệu đã lưu chưa đọc được.');this.profiles=data.profiles;this.deleted=data.deleted;}
   const result=operation();this.save();return result;
  }catch(error){Object.assign(this,before);throw error;}
 }
 put(profile:ChildProfile){return this.mutate(()=>{
  if(this.deleted.includes(profile.childId))return false;
  const old=this.profiles.find(p=>p.childId===profile.childId);
  if(!old&&this.profiles.filter(p=>p.parentId===profile.parentId).length>=MAX_CHILD_PROFILES)throw new Error('Đã đủ ba bạn chơi.');
  if(old&&old.parentId!==profile.parentId)throw new Error('Profile owner mismatch');
  this.profiles=this.profiles.filter(p=>p.childId!==profile.childId);
  this.profiles.push(JSON.parse(JSON.stringify(profile)));return true;
 });}
 select(childId:string){return this.mutate(()=>{const profile=this.list().find(p=>p.childId===childId);if(!profile)throw new Error('Không tìm thấy bạn chơi.');this.activeChildId=childId;return profile;});}
 remove(childId:string){this.mutate(()=>{if(!this.list().some(p=>p.childId===childId))return;this.deleted=[...this.deleted,childId];this.profiles=this.profiles.filter(p=>p.childId!==childId);if(this.activeChildId===childId)this.activeChildId='';});}
 scope(parentId:string){this.mutate(()=>{this.parentId=parentId;this.activeChildId='';});}
 replaceCloud(parentId:string,profiles:ChildProfile[]){this.mutate(()=>{
  if(profiles.length>MAX_CHILD_PROFILES||profiles.some(p=>!isChildProfile(p)||p.parentId!==parentId))throw new Error('Invalid cloud roster');
  const oldIds=this.profiles.filter(p=>p.parentId===parentId).map(p=>p.childId),removed=oldIds.filter(id=>!profiles.some(p=>p.childId===id));
  this.deleted=[...new Set([...this.deleted,...removed])];this.profiles=this.profiles.filter(p=>p.parentId!==parentId);
  this.profiles.push(...profiles.filter(p=>!this.deleted.includes(p.childId)));this.parentId=parentId;if(!this.active())this.activeChildId='';
 });}
}
