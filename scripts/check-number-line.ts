import assert from 'node:assert/strict';
import {compileContent,numberLineOptions} from '../packages/shared-types/src/content-runtime';
import {practiceBlueprint} from '../packages/shared-types/src/practice';
import {builderPayload,extractBuilderValues,DEFAULT_BUILDER_VALUES} from '../apps/web/src/lib/game-builder';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import vm from 'node:vm';
import ts from '../apps/game/node_modules/typescript';
// Isolate the real lesson model from the browser API transport, without a browser or ENV files.
const modelURL=new URL('../apps/game/src/models/lessonSession.ts',import.meta.url);
const modelRequire=createRequire(modelURL);
const modelExports:{exports:any}={exports:{}};
const modelCode=ts.transpileModule(readFileSync(modelURL,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
vm.runInNewContext(modelCode,{exports:modelExports.exports,module:modelExports,require:(name:string)=>name==='./regionPath'?{blueprintForLevel:()=>undefined}:modelRequire(name),Math,Map,Set});
const {LessonSession}=modelExports.exports;
for(const length of [2,4,10,20])for(const count of [1,2,3,length-1].filter(n=>n<length)){
 const positions=Array.from({length:count},(_,i)=>i+1);
 const payload=builderPayload('number-line',{...DEFAULT_BUILDER_VALUES,start:0,length,missing:1,missingPositions:positions});
 const compiled=compileContent('admin-stones','number_line',payload);
 assert.equal(compiled.questions.length,count);
 assert.deepEqual(builderPayload('number-line',extractBuilderValues('number-line',payload)),payload);
 for(const q of compiled.questions){assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(q.options.includes(q.expected));}
 const session=new LessonSession('admin-stones',undefined,undefined,true,0,compiled.blueprint);
 const first=session.current;
 assert.equal(session.answer(first.options.find(n=>n!==first.expected)!).correct,false);
 assert.equal(session.current.id,first.id);
 while(!session.finished){const q=session.current;assert.equal(session.answer(q.expected).correct,true);}
 assert.equal(session.outcomes.size,count);
 const retry=new LessonSession('admin-stones',[first.id],undefined,true,0,compiled.blueprint);
 assert.equal(retry.active.length,1);assert.equal(retry.current.data.stoneIndex,0);
 for(let seed=0;seed<40;seed++){
  const descriptor={version:2 as const,levelId:'admin-stones',seed};
  const next=practiceBlueprint('admin-stones',descriptor,compiled.blueprint);
  assert.equal((next.gameplayData.sequence as unknown[]).filter(n=>n===null).length,count);
  assert.deepEqual(next,practiceBlueprint('admin-stones',descriptor,compiled.blueprint));
  assert.equal(compileContent('admin-stones','number_line',next.gameplayData).questions.length,count);
 }
}
for(const sequence of [[null,null],[1,2],[1,null,4],[98,null,null]])assert.throws(()=>compileContent('bad','number_line',{sequence,options:[0,1,2]}));
for(const n of [0,99])assert.equal(new Set(numberLineOptions(n)).size,3);
const legacy=compileContent('nf_008','number_line',{sequence:[4,5,null,7],options:[3,6,8]});
assert.equal(legacy.questions[0].id,'nf_008:answer');assert.deepEqual(legacy.questions[0].options,[3,6,8]);
console.log('PASS: 1/multiple/19 missing stones, Admin roundtrip, sequential answers, wrong/retry IDs, deterministic replay count, boundaries and legacy compatibility.');
