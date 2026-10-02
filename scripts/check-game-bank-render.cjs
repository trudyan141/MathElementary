const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ts=require('../apps/web/node_modules/typescript');
const source=ts.transpileModule(fs.readFileSync('apps/web/src/app/(admin)/games/page.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
for(const grade of ['', '1','2']){
 const module={exports:{}};let stateIndex=0;
 const nodes=[{node_id:'g1',grade_level:1,region_id:'number_forest',target_skill_id:'count',skill_name_vi:'Đếm lớp 1'},{node_id:'g2',grade_level:2,region_id:'number_forest',target_skill_id:'count2',skill_name_vi:'Đếm lớp 2'}];
 const jsx=(type,props)=>({type,props});
 vm.runInNewContext(source,{module,exports:module.exports,encodeURIComponent,require:id=>{
  if(id==='react')return {useState:initial=>[stateIndex++===0?grade:initial,()=>{}]};
  if(id==='react/jsx-runtime')return {jsx,jsxs:jsx,Fragment:'fragment'};
  if(id==='@/src/lib/admin-query')return {useAdminQuery:()=>({data:{curriculumNodes:nodes,regions:[{region_id:"number_forest",name_vi:"Rừng Số Học",grade_level:1}]}}),useAdminPaged:()=>({isPending:false,isError:false,data:{games:[]}}),useAdminMutation:()=>({})};
  return new Proxy({},{get:(_,key)=>key});
 }});
 const tree=module.exports.default();const selects=[];
 function walk(node){if(!node||typeof node!=='object')return;if(Array.isArray(node)){node.forEach(walk);return;}if(node.type==='select')selects.push(node);walk(node.props?.children);}
 walk(tree);const skill=selects.find(n=>n.props['aria-label']==='Lọc kỹ năng');assert.ok(skill);
 assert.equal(skill.props.disabled,!grade);
 const region=selects.find(n=>n.props["aria-label"]==="Lọc vùng đất");assert.ok(region);assert.equal(region.props.disabled,!grade);assert.equal(region.props.children[1].length,grade==="1"?1:0);
 const options=skill.props.children[1];assert.equal(options.length,grade?1:0);
 if(grade)assert.equal(options[0].props.children,`Đếm lớp ${grade}`);
}
console.log('PASS: Game Bank renders with loaded curriculum for no grade, Grade 1 and Grade 2; dependent skill options match.');
