import type {PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import { blueprintForLevel } from './regionPath';
/** Supplemental template uses an existing seed sequence; never creates an 11th level. */
export class SortingPractice {
 readonly levelId:string;
 readonly blueprint:NonNullable<ReturnType<typeof blueprintForLevel>>["blueprint"];
 readonly sequence:number[];
 readonly order:"asc"|"desc";
 readonly filled=new Set<number>();
 readonly activeSlots:number[];
 constructor(levelId='nf_008',practice?:PracticeDescriptor,retryIds?:string[],contentVersionId?:string|null){
  const level=blueprintForLevel(levelId,practice,contentVersionId);
  if(!level)throw new Error('Level not found');
  this.blueprint=level.blueprint;this.levelId=level.blueprint.levelId;
  const seq=(level.blueprint.gameplayData as any)?.sequence||(level.blueprint.deterministicValidation as any)?.fullSequence;
  if(!Array.isArray(seq))throw new Error('Practice requires a valid sequence');
  this.order=level.blueprint.gameplayData.sortVersion===2&&level.blueprint.gameplayData.order==='desc'?'desc':'asc';this.sequence=[...seq];
  if(!this.sequence.length||new Set(this.sequence).size!==this.sequence.length||this.sequence.some((v,i)=>!Number.isInteger(v)||v<0||v>99||i>0&&v-this.sequence[i-1] !== (this.order==='desc'?-1:1)))throw new Error('Invalid ordered sequence');
  if(retryIds&&(!retryIds.length||new Set(retryIds).size!==retryIds.length||retryIds.some(id=>{const prefix=this.levelId+':sequence:';if(!id.startsWith(prefix))return true;const suffix=id.slice(prefix.length),index=Number(suffix);return !Number.isInteger(index)||String(index)!==suffix||index<0||index>=this.sequence.length;})))throw new Error('Invalid retry queue');
  this.activeSlots=retryIds?retryIds.map(id=>Number(id.slice(id.lastIndexOf(':')+1))):this.sequence.map((_,index)=>index);
  this.sequence.forEach((_,index)=>{if(!this.activeSlots.includes(index))this.filled.add(index);});
 }
 place(value:number,index:number){if(!Number.isInteger(index)||index<0||index>=this.sequence.length||!this.activeSlots.includes(index)||this.filled.has(index))return false;if(this.sequence[index]!==value)return false;this.filled.add(index);return true;}
 get complete(){return this.filled.size===this.sequence.length;}
}
