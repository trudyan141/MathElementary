import {castleVariants,castleIdentity} from './time-castle-games';
import {MOUNTAIN_ACTIVITY_PROFILES,mountainActivityVariants,mountainActivityIdentity} from './mountain-activities';
import {cityTask,cityVariants} from './shape-city-games';
import {riverDomain} from './river-games';
import type {PrebuiltLevelBlueprint} from './index';
import {compileContent,numberLineOptions} from './content-runtime';
import {compileArithmeticAdventure} from './arithmetic-adventure';
import {PHASE3_PROFILES,SOLID_IDS,compilePhase3} from './phase3-games';
import {mountainPairs} from './mountain-games';
import {LIFE_ASSETS,LIFE_SHAPES} from './count-life-shapes';
import {countOptions} from './count-category';

export interface Space<T>{size:bigint;at(rank:bigint):T;rank(value:T):bigint|undefined}
const equal=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b);
export function values<T>(items:T[]):Space<T>{const ranks=new Map<string,bigint>();items.forEach((item,i)=>{const key=JSON.stringify(item);if(!ranks.has(key))ranks.set(key,BigInt(i));});return {size:BigInt(items.length),at:r=>{if(r<0n||r>=BigInt(items.length))throw Error('Practice rank out of range');return items[Number(r)];},rank:v=>ranks.get(JSON.stringify(v))};}
export function integers(min:number,max:number){return values(Array.from({length:Math.max(0,max-min+1)},(_,i)=>min+i));}
export function product(parts:Space<any>[]):Space<any[]>{
 const size=parts.reduce((n,p)=>n*p.size,1n);
 return {size,at:r=>{if(r<0n||r>=size)throw Error('Practice rank out of range');const result=parts.map(()=>undefined);for(let i=parts.length-1;i>=0;i--){result[i]=parts[i].at(r%parts[i].size);r/=parts[i].size;}return result;},rank:v=>{if(!Array.isArray(v)||v.length!==parts.length)return;let r=0n;for(let i=0;i<parts.length;i++){const x=parts[i].rank(v[i]);if(x===undefined)return;r=r*parts[i].size+x;}return r;}};
}
function choose(n:number,k:number){if(k<0||k>n)return 0n;let result=1n;for(let i=1;i<=k;i++)result=result*BigInt(n-i+1)/BigInt(i);return result;}
/** Sorted subsets: no factorial-sized array and no cosmetic permutations counted as tasks. */
export function combinations(min:number,max:number,k:number):Space<number[]>{
 const n=max-min+1,size=choose(n,k);
 return {size,at:r=>{if(r<0n||r>=size)throw Error('Practice rank out of range');const result:number[]=[];let start=min;for(let i=0;i<k;i++)for(let x=start;x<=max;x++){const count=choose(max-x,k-i-1);if(r<count){result.push(x);start=x+1;break;}r-=count;}return result;},rank:v=>{if(!Array.isArray(v)||v.length!==k||v.some((x,i)=>!Number.isInteger(x)||x<min||x>max||i>0&&x<=v[i-1]))return;let r=0n,start=min;for(let i=0;i<k;i++){for(let x=start;x<v[i];x++)r+=choose(max-x,k-i-1);start=v[i]+1;}return r;}};
}
export function orderedDistinct(min:number,max:number,k:number):Space<number[]>{
 const n=max-min+1;let size=1n;for(let i=0;i<k;i++)size*=BigInt(n-i);
 const tail=(left:number,slots:number)=>{let n=1n;for(let i=0;i<slots;i++)n*=BigInt(left-i);return n;};
 return {size,at:r=>{if(r<0n||r>=size)throw Error('Practice rank out of range');const pool=Array.from({length:n},(_,i)=>min+i),result:number[]=[];for(let i=0;i<k;i++){const block=tail(pool.length-1,k-i-1),index=Number(r/block);result.push(pool.splice(index,1)[0]);r%=block;}return result;},rank:v=>{if(!Array.isArray(v)||v.length!==k)return;const pool=Array.from({length:n},(_,i)=>min+i);let r=0n;for(let i=0;i<k;i++){const index=pool.indexOf(v[i]);if(index<0)return;r+=BigInt(index)*tail(pool.length-1,k-i-1);pool.splice(index,1);}return r;}};
}
/** Conditional paths (bus/picture rows). Memoized counts, only the selected path is built. */
function paths<S,T>(initial:S,depth:number,options:(state:S,index:number)=>T[],next:(state:S,item:T)=>S,key:(state:S)=>string):Space<T[]>{
 const memo=new Map<string,bigint>();
 const count=(state:S,index:number):bigint=>{if(index===depth)return 1n;const k=index+':'+key(state);let n=memo.get(k);if(n===undefined){n=options(state,index).reduce((sum,item)=>sum+count(next(state,item),index+1),0n);memo.set(k,n);}return n;};
 return {size:count(initial,0),at:r=>{if(r<0n||r>=count(initial,0))throw Error('Practice rank out of range');let state=initial;const result:T[]=[];for(let i=0;i<depth;i++)for(const item of options(state,i)){const to=next(state,item),n=count(to,i+1);if(r<n){result.push(item);state=to;break;}r-=n;}return result;},rank:v=>{if(!Array.isArray(v)||v.length!==depth)return;let r=0n,state=initial;for(let i=0;i<depth;i++){let found=false;for(const item of options(state,i)){const to=next(state,item);if(equal(item,v[i])){state=to;found=true;break;}r+=count(to,i+1);}if(!found)return;}return r;}};
}
const clone=<T>(v:T):T=>JSON.parse(JSON.stringify(v));
type Data=Record<string,any>;
export interface PracticeSpace{size:bigint;id:string;at(rank:bigint,seed?:number):PrebuiltLevelBlueprint;rank(level:PrebuiltLevelBlueprint):bigint|undefined;identity(level:PrebuiltLevelBlueprint):unknown;supported:boolean}
const cache=new Map<string,PracticeSpace>();
/** Complete, finite semantic domain. Legacy v1/v2 PRNG recipes remain untouched. */
export function exactPracticeSpace(base:PrebuiltLevelBlueprint):PracticeSpace{
 const cacheKey=JSON.stringify(base);const cached=cache.get(cacheKey);if(cached)return cached;
 const d=base.gameplayData as Data,m:string=base.mechanicType,id=base.levelId;
 let space:Space<any>=values([null]),read:(d:Data,v:Data)=>any=()=>null,write:(d:Data,x:any)=>void=()=>{},config:any=[m],supported=true;
 const fields=(names:string[],ranges:Space<any>[])=>{space=product(ranges);read=data=>names.map(n=>data[n]);write=(data,x)=>names.forEach((n,i)=>data[n]=x[i]);config=[m,names,ranges.map(r=>r.size.toString())];};
 const pair=(minA:number,maxA:number,minB:number,maxB:number,valid:(a:number,b:number)=>boolean)=>{const pairs:number[][]=[];for(let a=minA;a<=maxA;a++)for(let b=minB;b<=maxB;b++)if(valid(a,b))pairs.push([a,b]);return values(pairs);};
 if(d.castleVersion===1){
  const variants=castleVariants(d),identities=variants.map(castleIdentity);space=values(identities);read=data=>castleIdentity(data);write=(data,x)=>{const i=identities.findIndex(v=>JSON.stringify(v)===JSON.stringify(x));if(i>=0)Object.assign(data,variants[i]);};config=[m,d.profile,d.practiceHourMin,d.practiceHourMax,d.daysInMonth];
 }else if(m==='tap_count'){
  const min=id==='nf_001'?1:id==='nf_002'?6:Number(d.minCount??(Number(d.targetCount)>5?6:1)),max=id==='nf_001'?5:id==='nf_002'?10:Number(d.maxCount??(Number(d.targetCount)>5?10:5));
  space=integers(Math.max(1,min),Math.min(10,max));read=data=>data.targetCount;write=(data,n)=>{data.targetCount=n;data.spawnCount=n;delete data.spawnPositions;};config=[m,min,max];
 }else if(m==='drag_drop'||m==='story'||m==='compare_balance'&&typeof d.bearPears==='number'){
  const story=m==='story'||typeof d.bearPears==='number',sub=d.removeCount!==undefined||d.operation==='subtraction'||base.deterministicValidation.operation==='subtraction';
  const river=m==='drag_drop'&&d.deliveryContext==='river_gift';
  space=pair(river?1:0,10,river?1:0,10,(a,b)=>sub?b<=a:a+b<=10);
  read=data=>story?[data.bearPears,data.hedgehogPears]:[data.initialCount,sub?data.removeCount:data.addCount];
  write=(data,[a,b])=>{if(story){data.bearPears=a;data.hedgehogPears=b;data.narrative=`Gấu có ${a} quả lê, Nhím có ${b} quả lê.`;}else{data.initialCount=a;if(sub){data.removeCount=b;delete data.addCount;}else{data.addCount=b;delete data.removeCount;}delete data.formula;delete data.correctNumber;}};config=[m,story,sub,space.size.toString()];if(river){config.push('river_gift');if(d.deliveryVersion===2)config.push(2);}
 }else if(m==='compare_balance'){
  const groups=typeof d.leftItemsCount==='number';space=pair(0,10,0,10,(a,b)=>!groups||a!==b);read=data=>groups?[data.leftItemsCount,data.rightItemsCount]:[data.leftValue,data.rightValue];
  write=(data,[a,b])=>{if(groups){data.leftItemsCount=a;data.rightItemsCount=b;}else{data.leftValue=a;data.rightValue=b;}delete data.expectedAnswer;};config=[m,groups];
 }else if(m==='puzzle_gate'){
  const shapes=[...(d.availableShapes||['circle','square','triangle','rectangle'])].sort(),count=d.targetSlots.length;space=combinations(0,shapes.length-1,count);read=data=>data.targetSlots.map((s:string)=>shapes.indexOf(s.replace('slot_',''))).sort((a:number,b:number)=>a-b);write=(data,x)=>data.targetSlots=x.map((i:number)=>'slot_'+shapes[i]);config=[m,shapes,count];
 }else if(m==='number_line'){
  const original=compileContent(id,m,d).blueprint.deterministicValidation.fullSequence as number[],len=d.sequence.length,max=Math.min(99,Math.max(10,...original)),missing=d.sequence.filter((v:unknown)=>v===null).length;
  const slots=combinations(0,len-1,missing);space=product([integers(0,id==='nf_008'?7:max-len+1),slots]);
  read=(data,v)=>[(v.fullSequence||compileContent(id,m,data).blueprint.deterministicValidation.fullSequence)[0],data.sequence.flatMap((n:unknown,i:number)=>n===null?[i]:[])];write=(data,[start,slots])=>{data.sequence=Array.from({length:len},(_,i)=>slots.includes(i)?null:start+i);data.options=numberLineOptions(start+slots[0]);};config=[m,len,max,missing,id==='nf_008'];
 }else if(m==='sort'){
  const original=compileContent(id,m,d).blueprint.gameplayData.sequence as number[],len=original.length,max=Math.min(99,Math.max(10,...original));space=integers(0,max-len+1);read=data=>Math.min(...data.sequence);write=(data,n)=>{data.sequence=Array.from({length:len},(_,i)=>n+i);if(data.sortVersion===2&&data.order==='desc')data.sequence.reverse();delete data.items;};config=[m,len,max,d.order||'asc'];
 }else if(m==='select_extreme'){
  const len=d.options.length;space=combinations(d.range.min,d.range.max,len);read=data=>data.options.map((o:any)=>o.value).sort((a:number,b:number)=>a-b);write=(data,x)=>data.options=data.options.map((o:any,i:number)=>({...o,value:x[i]}));config=[m,d.target,d.range,len];
 }else if(m==='count_by_category'){
  space=product(d.groups.map((g:any)=>integers(g.range.min,g.range.max)));read=data=>data.groups.map((g:any)=>g.count);write=(data,x)=>data.groups=data.groups.map((g:any,i:number)=>({...g,count:x[i],options:countOptions(x[i])}));config=[m,d.groups.map((g:any)=>[g.groupId,g.range])];
 }else if(m==='count_life_shapes'){
  // Class quantities, not rotations, object identities or interchangeable artwork.
  const tuples:number[][]=[];for(let a=0;a<=d.practiceRange.max;a++)for(let b=0;b<=d.practiceRange.max-a;b++)for(let c=0;c<=d.practiceRange.max-a-b;c++)for(let e=0;e<=d.practiceRange.max-a-b-c;e++){const sum=a+b+c+e;if(sum>=d.practiceRange.min)tuples.push([a,b,c,e]);}
  space=values(tuples);read=data=>LIFE_SHAPES.map(shape=>data.objects.filter((o:any)=>o.shapeClass===shape).length);write=(data,x)=>{data.objects=[];LIFE_SHAPES.forEach((shape,i)=>{const asset=LIFE_ASSETS.find(a=>a.shapeClass===shape)!;for(let j=0;j<x[i];j++)data.objects.push({objectId:'object_'+(data.objects.length+1),assetId:asset.assetId,shapeClass:shape,rotation:0});});};config=[m,d.practiceRange,d.targetShapes];
 }else if(m==='count_composite'&&d.family==='city-house'){
  space=values(d.targetShapes.length===1?['triangle','square','rectangle'].map(shape=>[shape]):[d.targetShapes]);read=data=>data.targetShapes;write=(data,x)=>data.targetShapes=x;config=[m,d.family,d.includeSquares,d.targetShapes.length];
 }else if(m==='count_composite'){
  const fan=['triangle-fan','pentagon-house'].includes(d.family);space=fan?integers(1,3):values([[1,1],[1,2],[1,3],[2,2],[2,3]]);read=data=>fan?data.parts:[data.rows,data.columns].sort((a,b)=>a-b);write=(data,x)=>{if(fan)data.parts=x;else [data.rows,data.columns]=x;};config=[m,d.family,d.targetShapes,d.includeSquares];
 }else if(m==='match_groups'){
  space=orderedDistinct(d.practiceRange.min,d.practiceRange.max,d.groups.length);read=data=>data.groups.map((g:any)=>g.count);write=(data,x)=>data.groups=data.groups.map((g:any,i:number)=>({...g,count:x[i]}));config=[m,d.groups.map((g:any)=>g.groupId),d.practiceRange];
 }else if(m==='match_picture_sum'){
  const pairs:{a:number;b:number}[]=[];for(let a=d.practiceRange.min;a<=d.practiceRange.max;a++)for(let b=d.practiceRange.min;b<=d.practiceRange.max;b++)if(a+b>=d.sumRange.min&&a+b<=d.sumRange.max)pairs.push({a,b});
  space=paths<number[],{a:number;b:number}>([],d.rows.length,used=>pairs.filter(p=>!used.includes(p.a+p.b)),(used,p)=>[...used,p.a+p.b].sort((a,b)=>a-b),used=>used.join(','));
  read=data=>data.rows.map((r:any)=>({a:r.a,b:r.b}));write=(data,x)=>data.rows=data.rows.map((row:any,i:number)=>({...row,...x[i]}));config=[m,d.rows.map((r:any)=>r.rowId),d.practiceRange,d.sumRange];
 }else if(m==='bus_trip'){
  const max=d.maxPassengers,stops=d.stops.length;
  const options=(n:number)=>{const result:{off:number;on:number}[]=[];for(let off=0;off<=(d.mode==='boarding'?0:n);off++){const capacity=max-(n-off);for(let on=0;on<=(d.mode==='exit'?0:capacity);on++)result.push({off,on});}return result;};
  const starts=Array.from({length:max+1},(_,i)=>i),tails=starts.map(n=>paths(n,stops,options,(n,s)=>n-s.off+s.on,n=>String(n)));
  space={size:tails.reduce((n,s)=>n+s.size,0n),at:r=>{for(let i=0;i<starts.length;i++){if(r<tails[i].size)return [starts[i],tails[i].at(r)];r-=tails[i].size;}throw Error('Practice rank out of range');},rank:v=>{const i=starts.indexOf(v[0]);if(i<0)return;const r=tails[i].rank(v[1]);return r===undefined?undefined:tails.slice(0,i).reduce((n,s)=>n+s.size,0n)+r;}};read=data=>[data.initial,data.stops.map((s:any)=>({off:s.off,on:s.on}))];write=(data,[n,s])=>{data.initial=n;data.stops=s;};config=[m,max,stops,d.mode,...(d.transport?[d.transport]:[])];
 }else if(m==='task_variant'&&d.cityVersion===1){
  const variants=cityVariants(d).map(cityTask);space=values(variants);read=data=>cityTask(data);write=(data,x)=>Object.assign(data,x);config=[m,d.profile,d.cityVersion,variants];
 }else if(m==='task_variant'&&d.riverVersion===1){
  const names=d.profile==='R04'?['a','b','secondA','secondB']:['a','b'];space=values(riverDomain(d));read=data=>names.map(n=>data[n]);write=(data,x)=>names.forEach((n,i)=>data[n]=x[i]);config=[m,d.profile,d.mode,d.riverVersion,d.operatorTarget,d.zeroCase,d.groups,d.maxQuantity,space.size.toString(),...(d.profile==='R02'&&d.raftVersion!==undefined?[d.raftVersion]:[]),...(d.profile==='R01'&&d.leafVersion!==undefined?[d.leafVersion]:[]),...(d.profile==='R01'&&d.treeTokenAssetId!==undefined?[d.treeTokenAssetId]:[]),...(d.profile==='R03'&&d.harvestVersion!==undefined?[d.harvestVersion]:[]),...(d.observationVersion!==undefined?[d.observationVersion,d.treeTokenAssetId]:[])];
 }else if(m==='task_variant'&&d.adventureVersion===2){
  const double=d.mode==='two_ops',delivery=d.activity==='delivery',compare=d.activity==='compare',min=Number(d.resultMin??0),max=Number(d.resultMax??20),names=delivery?['orders']:['a','b',...(double?['c']:[]),...(compare?['secondA','secondB']:[])];
  const expressionRows:number[][]=[];
  if(!delivery)for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let c=0;c<=(double?20:0);c++){
   const next:Data={...d,a,b,...(double?{c}:{}),...(compare?{secondA:0,secondB:0}:{})};try{const qs=compileArithmeticAdventure(id,next);if(qs.every(q=>q.data.result>=0&&q.data.result<=max)&&qs.at(-1)!.data.result>=min)expressionRows.push(double?[a,b,c]:[a,b]);}catch{/* Outside the configured arithmetic domain. */}
  }
  if(delivery){
   const pairs=pair(0,20,0,20,(a,b)=>a+b>=min&&a+b<=Math.min(20,max));const options=Array.from({length:Number(pairs.size)},(_,i)=>pairs.at(BigInt(i))).map(([a,b])=>({a,b}));
   space=paths<number[],{a:number;b:number}>([],2,used=>options.filter(p=>!used.includes(p.a+p.b)),(used,p)=>[...used,p.a+p.b],used=>used.join(','));read=data=>data.orders.map((r:any)=>({a:r.a,b:r.b}));write=(data,x)=>data.orders=x;
  }else if(compare){
   space=product([values(expressionRows),pair(0,20,0,20,(a,b)=>a+b<=Math.min(20,max))]);read=data=>[[data.a,data.b,...(double?[data.c]:[])],[data.secondA,data.secondB]];write=(data,x)=>{[data.a,data.b]=x[0];if(double)data.c=x[0][2];[data.secondA,data.secondB]=x[1];};
  }else{space=values(expressionRows);read=data=>names.map(n=>data[n]);write=(data,x)=>names.forEach((n,i)=>data[n]=x[i]);}
  config=[m,d.profile,d.mode,d.activity,d.op1,d.op2,d.answerSlot,min,max,names,space.size.toString()];
  if((d.activity==='stones'||['river_take','river_story'].includes(d.illustrationContext))&&d.operandMax!==undefined)config.push(d.operandMax);
  if(['river_take','river_story'].includes(d.illustrationContext))config.push(d.illustrationContext);
  if(d.illustrationContext==='river_story'&&[2,3,4].includes(d.storyVersion))config.push(d.storyVersion);
 }else if(m==='task_variant'){
  if(String(d.mode).startsWith('shape')){const shapes=d.shapes||['circle','square','triangle'];if(d.mode==='shape_sort'){config=[m,d.mode,shapes];}else if(d.mode==='shape_build'){space=product(d.assembly.map(()=>values(shapes)));read=data=>data.assembly;write=(data,x)=>data.assembly=x;config=[m,d.mode,shapes,d.assembly.length];}else{fields(['targetShape'],[values(shapes)]);config=[m,d.mode,shapes];}}
  else{const sub=String(d.mode).includes('sub'),rows:number[][]=[];for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let c=0;c<=(String(d.mode).includes('two')||d.mode==='compare_expression'?20:0);c++){try{compileContent(id,m,{...d,a,b,c});rows.push(String(d.mode).includes('two')||d.mode==='compare_expression'?[a,b,c]:[a,b]);}catch{}}
   const names=String(d.mode).includes('two')||d.mode==='compare_expression'?['a','b','c']:['a','b'];space=values(rows);read=data=>names.map(n=>data[n]);write=(data,x)=>names.forEach((n,i)=>data[n]=x[i]);config=[m,d.mode,d.missing,d.operatorTarget,names,space.size.toString()];}
 }else if(m==='place_value'){
  if(d.mode==='build')fields(['target'],[integers(0,99)]);
  else if(d.mode==='grid'){fields(['start','missing'],[integers(0,Math.min(90,100-d.columns*d.rows)),integers(0,d.columns*d.rows-1)]);config=[m,d.mode,d.columns,d.rows];}
  else{supported=true;config=[m,d.mode,d.direction];}
 }else if(m==='clock_hour'){fields(['hour'],[integers(1,12)]);config=[m,d.mode];}
 else if(m==='calendar_day'){
  if(d.mode==='week'){if(d.task!=='sort')fields(['weekday'],[integers(0,6)]);config=[m,d.mode,d.task];}
  else{const names=d.mode==='lookup'&&d.task==='dateAtWeekday'?['firstWeekday','weekday','weekIndex']:['firstWeekday','day'],rows:number[][]=[];for(let first=0;first<7;first++)if(names.length===3){for(let wd=0;wd<7;wd++)for(let week=0;week<=4;week++){const n=week*7+wd-first+1;if(n>=1&&n<=d.daysInMonth)rows.push([first,wd,week]);}}else for(let day=1;day<=d.daysInMonth;day++){if(d.mode!=='lookup'&&d.relativeKind!=='weekday'&&(day+(d.direction==='yesterday'?-1:1)<1||day+(d.direction==='yesterday'?-1:1)>d.daysInMonth))continue;rows.push([first,day]);}space=values(rows);read=data=>names.map(n=>data[n]);write=(data,x)=>names.forEach((n,i)=>data[n]=x[i]);config=[m,d.mode,d.task,d.daysInMonth,d.direction,d.relativeKind,names];}
 }else if(m==='spatial_blocks'){
  if(d.mode==='build'){space=combinations(0,8,d.cells.length);read=data=>[...data.cells].sort((a,b)=>a-b);write=(data,x)=>data.cells=x;config=[m,d.mode,d.cells.length];}
  else if(d.mode==='position'){fields(['relation'],[values(['left','right','above','below','front','behind'])]);config=[m,d.mode];}
  else{const solids=d.solids||(d.solid==='cylinder'||d.solid==='cone'?SOLID_IDS:['cube','cuboid']);fields(['solid'],[values(solids)]);config=[m,d.mode,solids];}
 }else if(m==='measure_length'){
  if(d.mountainVersion===1&&MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===d.profile)){
   const variants=mountainActivityVariants(d);space=values(variants.map(v=>mountainActivityIdentity({...d,...v})));
   read=data=>mountainActivityIdentity(data);write=(data,x)=>Object.assign(data,variants[space.rank(x)===undefined?0:Number(space.rank(x))]);
   config=[m,d.profile,d.mountainVersion,d.mode,d.practiceMin,d.practiceMax];
  }else if(d.mountainVersion===1){
   const key=d.profile==='mountain-pole-compare'?'heights':'lengths';
   space=values(mountainPairs(d));read=data=>[...data[key]].sort((a,b)=>a-b);
   write=(data,x)=>{data[key]=[...x];};config=[m,d.profile,d.mountainVersion,d.axis,d.comparison,d.practiceRange];
  }else if(d.mode==='compare'){
   const combos=combinations(1,d.rulerMax,d.lengths.length),match=['match','application'].includes(d.task);space=match?product([combos,integers(0,d.lengths.length-1)]):combos;
   read=data=>{const lengths=[...data.lengths].sort((a,b)=>a-b);return match?[lengths,lengths.indexOf(data.length)]:lengths;};write=(data,x)=>{data.lengths=match?x[0]:x;if(match)data.length=data.lengths[x[1]];};config=[m,d.mode,d.task,d.rulerMax,d.lengths.length];
  }else{fields(['length'],[integers(1,d.rulerMax)]);config=[m,d.mode,d.rulerMax];}
 }else if(m==='review_manifest'){
  const children:PracticeSpace[]=d.questions.map((q:any,i:number)=>{const profile=q.profile?PHASE3_PROFILES.find(p=>p[0]===q.profile):undefined;const childBase={...base,levelId:id+':item:'+i,mechanicType:(profile?profile[2]:'task_variant') as any,gameplayData:profile?q.gameplayData:{...q,profile:PHASE3_PROFILES.find(p=>p[2]==='task_variant'&&p[3]===q.mode)?.[0],schemaVersion:1,shapes:q.shapes||d.shapes},deterministicValidation:{}};const child=exactPracticeSpace(childBase);return profile?projectQuestionSpace(childBase,child,q.questionIndex??0):child;});
  space=product(children.map(c=>integersRank(c.size)));read=data=>data.questions.map((q:any,i:number)=>children[i].rank({...base,mechanicType:(q.profile?PHASE3_PROFILES.find(p=>p[0]===q.profile)![2]:'task_variant') as any,gameplayData:q.profile?q.gameplayData:{...q,schemaVersion:1},deterministicValidation:{}}));write=(data,x)=>data.questions=data.questions.map((q:any,i:number)=>{const child=children[i].at(x[i]).gameplayData;return q.profile?{...q,gameplayData:child}:{...q,...child,profile:undefined};});config=[m,children.map(c=>c.id)];supported=children.every(c=>c.supported);
 }else if(m==='boss_review'){
  const steps=d.steps||base.deterministicValidation.steps;const children=steps.map((s:any)=>s.task==='count_mushrooms'?integers(1,10):s.task==='addition_puzzle'?pair(0,10,0,10,(a,b)=>a+b<=10):product([integers(0,10),integers(0,10)]));space=product(children);
  read=(data,v)=>(data.steps||v.steps).map((s:any)=>s.task==='count_mushrooms'?s.count??s.answer:(String(s.task==='addition_puzzle'?s.formula:s.statement).match(/\d+/g)||[]).slice(0,2).map(Number));
  write=(data,x)=>data.steps=steps.map((s:any,i:number)=>s.task==='count_mushrooms'?{step:s.step,task:s.task,count:x[i]}:s.task==='addition_puzzle'?{step:s.step,task:s.task,formula:`${x[i][0]} + ${x[i][1]}`}:{step:s.step,task:s.task,statement:`${x[i][0]} ${x[i][0]>x[i][1]?'>':x[i][0]<x[i][1]?'<':'='} ${x[i][1]}`});config=[m,steps.map((s:any)=>s.task)];
 }else{supported=false;config=[m,'fixed',d,base.deterministicValidation];}
 if(!supported||space.size===0n){space=values([null]);read=()=>null;write=()=>{};supported=false;config=[m,'fixed',d,base.deterministicValidation];}
 const identity=taskIdentity;
 const result:PracticeSpace={size:space.size,id:JSON.stringify(config),supported,identity,rank:level=>{try{if(!equal(taskIdentity(base).slice(0,2),taskIdentity(level).slice(0,2)))return;const rank=space.rank(read(level.gameplayData,level.deterministicValidation));if(rank===undefined)return;return equal(taskIdentity(result.at(rank)),taskIdentity(level))?rank:undefined;}catch{return;}},at:(rank,seed=0)=>{
  const data=clone(d);write(data,space.at(rank));
  if(!supported)return clone(base);
  if('layoutSeed'in data)data.layoutSeed=seed;
  if(m==='measure_length'&&data.mountainVersion===1&&!MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===data.profile)){if(data.profile==='mountain-pole-compare')data.columnOrder=(seed&1)?'b_left':'a_left';else data.rowOrder=(seed&1)?'b_first':'a_first';}
  if(m==='select_extreme'){let state=seed>>>0;const nums=data.options.map((o:any)=>o.value);for(let i=nums.length-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=Math.floor(state/4294967296*(i+1));[nums[i],nums[j]]=[nums[j],nums[i]];}data.options=data.options.map((o:any,i:number)=>({...o,value:nums[i]}));}
  const compiled=compileContent(id,m,data,'',base.nameVi);return {...clone(base),gameplayData:compiled.blueprint.gameplayData,deterministicValidation:compiled.blueprint.deterministicValidation,questionPromptVi:compiled.blueprint.questionPromptVi};
 }};
 if(cache.size>=64)cache.delete(cache.keys().next().value!);cache.set(cacheKey,result);return result;
}
function integersRank(size:bigint):Space<bigint>{return {size,at:r=>r,rank:r=>typeof r==='bigint'&&r>=0n&&r<size?r:undefined};}


/** Canonical task identity independent of the permitted range, revision and cosmetic layout. */
export function taskIdentity(level:PrebuiltLevelBlueprint):unknown[]{
 const d=level.gameplayData as Data,v=level.deterministicValidation as Data,m:string=level.mechanicType;
 let context:unknown=null,value:unknown;
 if(d.castleVersion===1)return [m,d.profile,castleIdentity(d)];
 if(m==='tap_count')value=d.targetCount;
 else if(m==='select_extreme'){context=d.target;value=d.options.map((o:any)=>o.value).sort((a:number,b:number)=>a-b);}
 else if(m==='count_by_category'){context=d.groups.map((g:any)=>g.groupId);value=d.groups.map((g:any)=>g.count);}
 else if(m==='count_life_shapes'){context=d.targetShapes;value=LIFE_SHAPES.map(shape=>d.objects.filter((o:any)=>o.shapeClass===shape).length);}
 else if(m==='count_composite'){context=d.family==='city-house'?[d.family,d.includeSquares]:[d.family,d.targetShapes,d.includeSquares];value=d.family==='city-house'?d.targetShapes:['triangle-fan','pentagon-house'].includes(d.family)?d.parts:[d.rows,d.columns].sort((a,b)=>a-b);}
 else if(m==='match_groups'){context=d.groups.map((g:any)=>g.groupId);value=d.groups.map((g:any)=>g.count);}
 else if(m==='match_picture_sum'){context=d.rows.map((r:any)=>r.rowId);value=d.rows.map((r:any)=>[r.a,r.b]);}
 else if(m==='sort'){context=[d.order||'asc',d.sequence?.length];value=d.sequence;}
 else if(m==='number_line'){context=d.sequence.length;value=[v.fullSequence||compileContent(level.levelId,m,d).blueprint.deterministicValidation.fullSequence,d.sequence.flatMap((n:unknown,i:number)=>n===null?[i]:[])];}
 else if(m==='puzzle_gate')value=[...d.targetSlots].sort();
 else if(m==='drag_drop'){context=d.removeCount!==undefined?'subtraction':'addition';value=[d.initialCount,d.removeCount??d.addCount];}
 else if(m==='story'||m==='compare_balance'&&typeof d.bearPears==='number'){context='story';value=[d.bearPears,d.hedgehogPears];}
 else if(m==='compare_balance'){const groups=typeof d.leftItemsCount==='number';context=groups?'groups':'numbers';value=groups?[d.leftItemsCount,d.rightItemsCount]:[d.leftValue,d.rightValue];}
 else if(m==='bus_trip'){context=d.mode;value=typeof d.stopIndex==='number'?[d.before,d.off,d.on]:[d.initial,d.stops.map((s:any)=>[s.off,s.on])];}
 else if(m==='task_variant'){
  context=[d.mode,d.activity,d.op1,d.op2,d.answerSlot,d.missing,d.operatorTarget];
  if(d.cityVersion===1){context=[d.mode,d.cityVersion];value=cityTask(d);}
  else if(d.riverVersion===1){context=[d.mode,d.riverVersion,d.operatorTarget,d.zeroCase,d.profile==='R02'?d.groups:null,...(d.profile==='R02'&&d.raftVersion!==undefined?[d.raftVersion]:[]),...(d.profile==='R01'&&d.leafVersion!==undefined?[d.leafVersion]:[]),...(d.profile==='R01'&&d.treeTokenAssetId!==undefined?[d.treeTokenAssetId]:[]),...(d.profile==='R03'&&d.harvestVersion!==undefined?[d.harvestVersion]:[]),...(d.observationVersion!==undefined?[d.observationVersion,d.treeTokenAssetId]:[])];value=[d.a,d.b,...(d.profile==='R04'?[d.secondA,d.secondB]:[])];}
  else if(d.adventureVersion===2)value=d.activity==='delivery'?d.orders.map((r:any)=>[r.a,r.b]):[d.a,d.b,...(d.mode==='two_ops'&&d.stage===undefined?[d.c]:[]),...(d.activity==='compare'?[d.secondA,d.secondB]:[])];
  else if(String(d.mode).startsWith('shape'))value=d.mode==='shape_count'?d.assembly.length:d.mode==='shape_build'?d.assembly:d.mode==='shape_sort'?d.shapes:d.targetShape;
  else value=[d.a,d.b,...((String(d.mode).includes('two')&&d.stage===undefined)||d.mode==='compare_expression'?[d.c]:[])];
 }else if(m==='place_value'){context=[d.mode,d.direction,d.mode==='grid'?d.columns:null,d.mode==='grid'?d.rows:null];value=d.mode==='build'?d.target:d.mode==='grid'?[d.start,d.missing]:null;}
 else if(m==='measure_length'&&d.mountainVersion===1&&MOUNTAIN_ACTIVITY_PROFILES.some(p=>p[0]===d.profile)){context=[d.profile,d.mountainVersion,d.mode];value=mountainActivityIdentity(d);}
 else if(m==='measure_length'){context=d.mountainVersion===1?[d.profile,d.mountainVersion,d.mode,d.axis,d.comparison]:[d.mode,d.task,d.slot??null];value=d.mountainVersion===1||d.mode==='compare'?[...(d.profile==='mountain-pole-compare'?d.heights:d.lengths)].sort((a,b)=>a-b):d.length;if(d.mode==='compare'&&['match','application'].includes(d.task))value=[value,d.length];}
 else if(m==='clock_hour'){context=d.mode;value=d.hour;}
 else if(m==='calendar_day'){context=[d.mode,d.task,d.direction,d.relativeKind,d.daysInMonth];value=d.mode==='week'?d.task==='sort'?null:d.weekday:d.mode==='lookup'&&d.task==='dateAtWeekday'?[d.firstWeekday,d.weekday,d.weekIndex]:[d.firstWeekday,d.day];}
 else if(m==='spatial_blocks'){context=[d.mode,d.task];value=d.mode==='build'?[...d.cells].sort((a,b)=>a-b):d.mode==='position'?d.relation:d.solid;}
 else if(m==='boss_review'){const steps=d.steps||v.steps;context=steps.map((s:any)=>s.task);value=steps.map((s:any)=>s.task==='count_mushrooms'?s.count??s.answer:(String(s.task==='addition_puzzle'?s.formula:s.statement).match(/\d+/g)||[]).slice(0,2).map(Number));}
 else if(m==='review_manifest'){
  context=d.questions.map((q:any)=>[q.profile,q.mode]);value=d.questions.map((q:any,i:number)=>{const p=q.profile?PHASE3_PROFILES.find(p=>p[0]===q.profile):undefined;const child={...level,levelId:level.levelId+':item:'+i,mechanicType:(p?p[2]:'task_variant') as any,gameplayData:p?q.gameplayData:{...q,schemaVersion:1,shapes:q.shapes||d.shapes},deterministicValidation:{}};return p?selectedQuestionIdentity(child,q.questionIndex??0):taskIdentity(child);});
 }else value=[d,v];
 return [m,context,value];
}

function selectedQuestionIdentity(base:PrebuiltLevelBlueprint,index:number){const q=compilePhase3(base.levelId,base.mechanicType,base.gameplayData).questions[index];if(!q)throw Error('Question index unavailable');return [taskIdentity({...base,gameplayData:q.data}),q.expected];}
/** Review only asks one child question: unseen later stops / unused quantities do not make it new. */
function projectQuestionSpace(base:PrebuiltLevelBlueprint,child:PracticeSpace,index:number):PracticeSpace{
 const questions=compilePhase3(base.levelId,base.mechanicType,base.gameplayData).questions;if(questions.length===1)return child;
 // The count after a fixed-length assembly is one task, irrespective of its cosmetic shapes.
 if(base.mechanicType==='task_variant'&&(base.gameplayData as Data).mode==='shape_build'&&index===1){const sample=child.at(0n),identity=(level:PrebuiltLevelBlueprint)=>selectedQuestionIdentity(level,index),key=JSON.stringify(identity(sample));return {size:1n,id:child.id+':question:'+index,at:rank=>{if(rank!==0n)throw Error('Practice rank out of range');return clone(sample);},rank:level=>JSON.stringify(identity(level))===key?0n:undefined,identity,supported:child.supported};}
 const records:PrebuiltLevelBlueprint[]=[],ranks=new Map<string,bigint>();
 const add=(candidate:PrebuiltLevelBlueprint)=>{const key=JSON.stringify(selectedQuestionIdentity(candidate,index));if(!ranks.has(key)){ranks.set(key,BigInt(records.length));records.push(candidate);}};
 if(base.mechanicType==='bus_trip'){
  const d=base.gameplayData as Data,options=(n:number)=>{const result:{off:number;on:number}[]=[];for(let off=0;off<=(d.mode==='boarding'?0:n);off++){const capacity=d.maxPassengers-(n-off);for(let on=0;on<=(d.mode==='exit'?0:capacity);on++)result.push({off,on});}return result;};
  let reachable=new Map<number,{initial:number;stops:{off:number;on:number}[]}>();for(let n=0;n<=d.maxPassengers;n++)reachable.set(n,{initial:n,stops:[]});
  for(let i=0;i<index;i++){const next=new Map<number,{initial:number;stops:{off:number;on:number}[]}>();for(const [n,path] of reachable)for(const stop of options(n))if(!next.has(n-stop.off+stop.on))next.set(n-stop.off+stop.on,{initial:path.initial,stops:[...path.stops,stop]});reachable=next;}
  for(const [n,path] of reachable)for(const stop of options(n)){let count=n-stop.off+stop.on;const stops=[...path.stops,stop];while(stops.length<d.stops.length){const s=options(count)[0];stops.push(s);count=count-s.off+s.on;}const data={...d,initial:path.initial,stops};const compiled=compileContent(base.levelId,base.mechanicType,data);add({...base,gameplayData:compiled.blueprint.gameplayData,deterministicValidation:compiled.blueprint.deterministicValidation});}
 }else for(let rank=0n;rank<child.size;rank++)add(child.at(rank));
 return {size:BigInt(records.length),id:child.id+':question:'+index,at:rank=>{if(rank<0n||rank>=BigInt(records.length))throw Error('Practice rank out of range');return clone(records[Number(rank)]);},rank:level=>{try{return ranks.get(JSON.stringify(selectedQuestionIdentity(level,index)));}catch{return;}},identity:level=>selectedQuestionIdentity(level,index),supported:child.supported};
}
