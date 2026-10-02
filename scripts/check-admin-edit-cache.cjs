const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
const ts = require('../apps/web/node_modules/typescript');
const { QueryClient } = require('../apps/web/node_modules/@tanstack/react-query');
function load(file, globals = {}, replacements = {}) {
 const module = { exports: {} };
 const source = ts.transpileModule(fs.readFileSync(file,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
 vm.runInNewContext(source, {module,exports:module.exports,require:id=>replacements[id] ?? require('../apps/web/node_modules/'+id),console,Response,AbortController,Buffer,URL,URLSearchParams,...globals}, {filename:file});
 return module.exports;
}
async function run() {
 // Exercise the real mutation callback with a fresh cached game detail.
 let mutationOptions, revision = 'v1';
 const editClient = new QueryClient({defaultOptions:{queries:{staleTime:60_000,retry:false,gcTime:Infinity}}});
 const react = require('../apps/web/node_modules/react');
 const queryLib = require('../apps/web/node_modules/@tanstack/react-query');
 const edits = load('apps/web/src/lib/admin-query.tsx', {}, {
  '@/src/components/ui/button': {Button:()=>null},
  '@/src/components/admin/ui': {Notice:()=>null,LoadingSkeleton:()=>null},
  react: {...react, useContext: () => ({userId:'owner-a'})},
  '@tanstack/react-query': {...queryLib, useQueryClient: () => editClient, useMutation: options => {mutationOptions=options;return options;}},
 });
 edits.useAdminMutation();
 const detailKey = edits.adminKeys.resource('owner-a','/api/admin/games/game12');
 let detailReads=0;
 const detailQuery={queryKey:detailKey,queryFn:async()=>{detailReads++;return {activeVersionId:revision};}};
 await editClient.fetchQuery(detailQuery);
 editClient.setQueryData(edits.adminKeys.resource('owner-b','/api/admin/games/game12'),{activeVersionId:'foreign'});
 revision='v2';
 await mutationOptions.onSuccess(null,{url:'/api/admin/games/game12',init:{method:'PUT'}});
 assert.equal(editClient.getQueryData(detailKey).activeVersionId,'v2','Save must refresh inactive Edit/Preview cache before navigation');
 await editClient.fetchQuery(detailQuery);
 assert.equal(detailReads,2);
 assert.equal(editClient.getQueryData(edits.adminKeys.resource('owner-b','/api/admin/games/game12')).activeVersionId,'foreign');
 await mutationOptions.onSuccess(null,{url:'/api/admin/games/game12/preview',init:{method:'POST'}});
 assert.equal(detailReads,2,'Preview start/accept must not refetch the authoring form');
 revision='v3';
 await mutationOptions.onSuccess(null,{url:'/api/admin/games/game12',init:{method:'PATCH'}});
 assert.equal(editClient.getQueryData(detailKey).activeVersionId,'v3');
 editClient.clear();
 console.log('PASS: saved game revision refreshes inactive Edit/Preview detail immediately, isolates owners and skips preview tickets.');

}
run().catch(error => {console.error(error);process.exitCode=1;});
