import {EXTREME_OBJECTS} from './select-extreme';
export const MATCH_GROUPS_SCREEN_ID='03R';
export type MatchGroup={groupId:string;assetId:string;count:number};
export type MatchPolicy='unique_slot'|'reuse_value';
export type MatchGroupsData={groups:MatchGroup[];reusePolicy:MatchPolicy;layoutSeed:number;practiceRange:{min:number;max:number}};
export type MatchCard={cardId:string;value:number};
export const defaultMatchGroups=():MatchGroupsData=>({groups:[
 {groupId:'group_apple',assetId:'tree_apple',count:5},
 {groupId:'group_carrot',assetId:'carrot',count:3},
 {groupId:'group_pear',assetId:'pear',count:1},
],reusePolicy:'unique_slot',layoutSeed:1,practiceRange:{min:1,max:10}});
const int=(n:unknown,min=0,max=10)=>typeof n==='number'&&Number.isInteger(n)&&n>=min&&n<=max;
export function validateMatchGroups(value:unknown):MatchGroupsData{
 const d=value as MatchGroupsData;
 if(!d||typeof d!=='object'||Array.isArray(d)||!int(d.layoutSeed,0,0xffffffff))throw Error('Seed vị trí thẻ số không hợp lệ.');
 if(!Array.isArray(d.groups)||d.groups.length<2||d.groups.length>4)throw Error('Chọn từ hai đến bốn nhóm đồ vật.');
 if(!['unique_slot','reuse_value'].includes(d.reusePolicy))throw Error('Cấu hình thẻ số chưa hợp lệ.');
 if(!d.practiceRange||!int(d.practiceRange.min)||!int(d.practiceRange.max)||d.practiceRange.min>=d.practiceRange.max)throw Error('Miền chơi lại cần có ít nhất hai số từ 0 đến 10.');
 if(d.practiceRange.max-d.practiceRange.min+1<d.groups.length)throw Error('Miền chơi lại cần đủ số khác nhau cho từng nhóm.');
 const ids=new Set<string>(),assets=new Set<string>();
 const groups=d.groups.map(g=>{
  if(!g||typeof g.groupId!=='string'||!/^group_[a-zA-Z0-9_-]{1,40}$/.test(g.groupId)||ids.has(g.groupId))throw Error('Mỗi nhóm cần mã riêng hợp lệ.');ids.add(g.groupId);
  if(!EXTREME_OBJECTS.some(a=>a.assetId===g.assetId)||assets.has(g.assetId))throw Error('Chọn mỗi loại đồ vật có asset đã hỗ trợ một lần.');assets.add(g.assetId);
  if(!int(g.count))throw Error('Số lượng mỗi nhóm phải từ 0 đến 10.');
  return {groupId:g.groupId,assetId:g.assetId,count:g.count};
 });
 if(new Set(groups.map(group=>group.count)).size!==groups.length)throw Error('Mỗi nhóm cần số lượng khác nhau để không có thẻ đáp án trùng.');
 return {groups,reusePolicy:'unique_slot',layoutSeed:d.layoutSeed,practiceRange:{...d.practiceRange}};
}
export function matchCards(data:MatchGroupsData):MatchCard[]{
 const d=validateMatchGroups(data);
 if(d.reusePolicy==='unique_slot')return d.groups.map(g=>({cardId:'card_'+g.groupId.slice(6),value:g.count}));
 return [...new Set(d.groups.map(g=>g.count))].sort((a,b)=>a-b).map(value=>({cardId:'card_value_'+value,value}));
}
export function matchPrompt(data:MatchGroupsData,group?:MatchGroup){
 const name=group&&EXTREME_OBJECTS.find(a=>a.assetId===group.assetId)?.nameVi;
 return group?`Con đếm nhóm ${name||'đồ vật'} rồi nối với số đúng nhé.`:'Con đếm từng nhóm đồ vật rồi nối với số lượng tương ứng nhé.';
}
export function matchQuestions(levelId:string,data:MatchGroupsData){
 const d=validateMatchGroups(data),cards=matchCards(d);
 return d.groups.map(g=>{
  const acceptedAnswers=cards.filter(c=>c.value===g.count).map(c=>c.cardId);
  return {id:levelId+':group:'+g.groupId,expected:acceptedAnswers[0],acceptedAnswers,options:cards.map(c=>c.cardId),groupId:g.groupId,assetId:g.assetId,prompt:matchPrompt(d,g)};
 });
}
export function matchGroupsPrompt(data:MatchGroupsData){return matchPrompt(data);}
export function randomMatchGroups(data:MatchGroupsData,int:(min:number,max:number)=>number):MatchGroupsData{
 const d=validateMatchGroups(data),values=Array.from({length:d.practiceRange.max-d.practiceRange.min+1},(_,i)=>d.practiceRange.min+i);
 for(let i=values.length-1;i>0;i--){const j=int(0,i);[values[i],values[j]]=[values[j],values[i]];}
 const groups=d.groups.map((group,index)=>({...group,count:values[index]}));
 return {...d,groups,layoutSeed:int(0,0xffffffff)};
}
export function matchAnswersAreUnique(data:MatchGroupsData,answers:Record<string,unknown>,levelId:string){
  validateMatchGroups(data);
  const questions=matchQuestions(levelId,data),picked=questions.map(q=>answers[q.id]);
 return picked.length===matchCards(data).length&&picked.every(id=>typeof id==='string')&&new Set(picked as string[]).size===picked.length;
}
