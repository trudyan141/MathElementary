import type {PrebuiltLevelBlueprint} from './index';
import type {PracticeDescriptor} from './practice';
import {exactPracticeSpace,taskIdentity} from './practice-space';
const stringify=(v:unknown)=>JSON.stringify(v,(_,x)=>typeof x==='bigint'?x.toString():x);
/** Mathematical fields only. Option layout/unused quantities/art never make a new task. */
export function practiceSignature(level:PrebuiltLevelBlueprint){return stringify(taskIdentity(level));}
interface Segment{base:PrebuiltLevelBlueprint;offset:string;step:string;cursor:string}
export interface VarietyHistory{used:string[];last?:string;cycle:number;format?:3;segments?:Segment[]}
export interface VarietySelection{practice:PracticeDescriptor;history:VarietyHistory;distinct:string;single:boolean}
export const practiceDomain=exactPracticeSpace;
const mod=(a:bigint,n:bigint)=>(a%n+n)%n;
function gcd(a:bigint,b:bigint):bigint{while(b){[a,b]=[b,a%b];}return a;}
function inverse(a:bigint,n:bigint){let [oldR,r,oldS,s]=[a,n,1n,0n];while(r){const q=oldR/r;[oldR,r]=[r,oldR-q*r];[oldS,s]=[s,oldS-q*s];}return mod(oldS,n);}
function makeSegment(base:PrebuiltLevelBlueprint,random:number):Segment{
 const size=exactPracticeSpace(base).size;let step=size<2n?1n:BigInt(random>>>0)%size||1n;
 // A coprime stride is a bijection; one is always a safe finite fallback.
 for(let i=0;i<32&&gcd(step,size)!==1n;i++)step=mod(step+1n,size)||1n;
 if(gcd(step,size)!==1n)step=1n;
 return {base:JSON.parse(JSON.stringify(base)),offset:(BigInt(random>>>0)%size).toString(),step:step.toString(),cursor:'0'};
}
/** Membership in an entire visited permutation prefix, with constant-size history. */
function visited(segment:Segment,level:PrebuiltLevelBlueprint){
 const domain=exactPracticeSpace(segment.base),rank=domain.rank(level);if(rank===undefined)return false;
 if(domain.size===1n)return BigInt(segment.cursor)>0n;
 const position=mod((rank-BigInt(segment.offset))*inverse(BigInt(segment.step),domain.size),domain.size);
 return position<BigInt(segment.cursor);
}
/** Prove full coverage without scanning a billion-task narrowed number domain. */
function covers(outer:PrebuiltLevelBlueprint,inner:PrebuiltLevelBlueprint){
 const old=exactPracticeSpace(outer),current=exactPracticeSpace(inner);if(old.id===current.id)return true;
 if(outer.mechanicType!=='select_extreme'||inner.mechanicType!=='select_extreme')return false;
 const a=outer.gameplayData as any,b=inner.gameplayData as any;
 return a.range.min<=b.range.min&&a.range.max>=b.range.max&&exactPracticeSpace({...inner,gameplayData:{...b,range:a.range}}).id===old.id;
}
/** Enumerate every legal semantic rank exactly once; never guess exhaustion by seed collisions. */
export function* selectFreshPracticeSteps(base:PrebuiltLevelBlueprint,previous:VarietyHistory,random:number):Generator<void,VarietySelection>{
 const domain=exactPracticeSpace(base),history:VarietyHistory={...previous,format:3,used:[...new Set(previous.used)],segments:(Array.isArray(previous.segments)?previous.segments:[]).filter(s=>{try{if(!s?.base||s.base.levelId!==base.levelId||![s.offset,s.step,s.cursor].every(v=>typeof v==='string'&&/^(0|[1-9]\d*)$/.test(v)&&v.length<=200))return false;const n=exactPracticeSpace(s.base).size;return BigInt(s.offset)<n&&BigInt(s.step)>0n&&gcd(BigInt(s.step),n)===1n&&BigInt(s.cursor)<=n;}catch{return false;}}).map(s=>({...s}))};
 // New histories include the authored first play. Old signature bags are upgraded once.
 if(previous.format!==3){
  history.used=previous.used.flatMap(signature=>{try{const tuple=JSON.parse(signature);if(tuple.length===3&&tuple[0]===base.mechanicType){if(Array.isArray(tuple[1])||tuple[1]===null||typeof tuple[1]==='string'||typeof tuple[1]==='number')return [signature];return [practiceSignature({...base,gameplayData:tuple[1],deterministicValidation:tuple[2]})];}}catch{}return [];});
  history.used.push(practiceSignature(base));
 }
 if(!history.segments!.length)history.segments!.push(makeSegment(base,random));
 let segment=history.segments!.find(s=>exactPracticeSpace(s.base).id===domain.id);
 if(!segment){segment=makeSegment(base,random);history.segments!.push(segment);}
 // A fully visited superset means true exhaustion of this domain, not a seed limit.
 if(history.segments!.some(s=>s!==segment&&BigInt(s.cursor)===exactPracticeSpace(s.base).size&&covers(s.base,base)))segment.cursor=domain.size.toString();
 const last=history.last;let skipped=0;
 for(;;){
  let cursor=BigInt(segment.cursor);
  if(cursor>=domain.size){
   history.cycle++;history.used=[];history.segments=[makeSegment(base,(random+history.cycle)>>>0)];segment=history.segments[0];
   // Rotate a whole bijection, rather than removing the last task from the new bag.
   if(domain.size>1n&&practiceSignature(domain.at(BigInt(segment.offset)))===last)segment.offset=mod(BigInt(segment.offset)+BigInt(segment.step),domain.size).toString();
   cursor=0n;
  }
  const rank=mod(BigInt(segment.offset)+BigInt(segment.step)*cursor,domain.size),candidate=domain.at(rank,random),signature=practiceSignature(candidate);
  const wasUsed=history.used.includes(signature)||history.segments!.some(s=>s!==segment&&visited(s,candidate));
  segment.cursor=(cursor+1n).toString();
  if(wasUsed){if(++skipped%128===0)yield;continue;}
  history.last=signature;
  const practice:PracticeDescriptor={version:3,seed:random>>>0,rank:rank.toString(),levelId:base.levelId,...(base.contentVersionId?{contentVersionId:base.contentVersionId}:{})};
  return {practice,history,distinct:domain.size.toString(),single:domain.size===1n};
 }
}

/** Synchronous convenience for offline verification; scenes use the cooperative iterator. */
export function selectFreshPractice(base:PrebuiltLevelBlueprint,history:VarietyHistory,random:number):VarietySelection{const steps=selectFreshPracticeSteps(base,history,random);let step=steps.next();while(!step.done)step=steps.next();return step.value;}
