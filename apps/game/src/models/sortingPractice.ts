import type {PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import { blueprintForLevel } from './regionPath';
/** Supplemental template uses an existing seed sequence; never creates an 11th level. */
export class SortingPractice {
 readonly sequence:number[];
 readonly filled=new Set<number>();
 constructor(readonly levelId='nf_008',practice?:PracticeDescriptor){
  const level=blueprintForLevel(levelId,practice);
  if(!level)throw new Error('Level not found');
  const seq=(level.blueprint.gameplayData as any)?.sequence||(level.blueprint.deterministicValidation as any)?.fullSequence;
  if(!Array.isArray(seq))throw new Error('Practice requires a valid sequence');
  this.sequence=[...seq];
  if(!this.sequence.length||new Set(this.sequence).size!==this.sequence.length||this.sequence.some((v,i)=>!Number.isInteger(v)||v<0||v>99||i>0&&v<=this.sequence[i-1]))throw new Error('Invalid ascending sequence');
 }
 place(value:number,index:number){if(!Number.isInteger(index)||index<0||index>=this.sequence.length||this.filled.has(index))return false;if(this.sequence[index]!==value)return false;this.filled.add(index);return true;}
 get complete(){return this.filled.size===this.sequence.length;}
}
