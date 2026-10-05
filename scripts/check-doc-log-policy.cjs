const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),central='docs/CHANGELOG.md';
const skip=new Set(['node_modules','.git','.next','dist','.cache','.venv','__pycache__']);
const files=[];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(e.isDirectory()&&!skip.has(e.name))walk(path.join(dir,e.name));else if(e.isFile()&&e.name.endsWith('.md'))files.push(path.join(dir,e.name));}}
walk(root);
const errors=[];
// Match implementation-event headings, not dated specifications, assets or rules.
const event=/^#{1,6}\s+(?:Checkpoint\b|Sông — (?:tile|preview|lưu\/publish|API)|Triển khai tiếp sau Founder|Snapshot API\/cache chuẩn bị rollout|Invalidation\b|Historical .*delivery log)/i;
for(const file of files){const rel=path.relative(root,file).replaceAll(path.sep,'/');if(rel===central||rel.endsWith('.prompt.md'))continue;
 let fence=false;fs.readFileSync(file,'utf8').split('\n').forEach((line,i)=>{if(/^\s*(```|~~~)/.test(line)){fence=!fence;return;}if(!fence&&event.test(line))errors.push(`${rel}:${i+1}: progress heading belongs in ${central}`);});
}
const text=fs.readFileSync(path.join(root,central),'utf8');
const ids=[...text.matchAll(/<a id="([^"]+)"/g)].map(m=>m[1]);if(new Set(ids).size!==ids.length)errors.push('Duplicate stable log anchor');
for(const file of files){const rel=path.relative(root,file).replaceAll(path.sep,'/');const body=fs.readFileSync(file,'utf8');for(const m of body.matchAll(/\]\(([^\s)]+CHANGELOG\.md|CHANGELOG\.md)#([^\s)]+)\)/g)){if(!ids.includes(m[2])&&!['cách-đọc-và-ghi','trạng-thái-sông-hiện-hành','lịch-sử-được-tập-trung'].includes(m[2]))errors.push(`${rel}: missing central log anchor ${m[2]}`);}}
// Only the non-secret versioned example template; never scan actual ENV files.
const example=fs.readFileSync(path.join(root,'.env.example'),'utf8');
example.split('\n').forEach((line,i)=>{if(!/^\s*#/.test(line))return;if(/no (?:new|additional) (?:env|environment)|không có (?:biến|env) mới|pnpm check:|phase\d-v\d|Founder.*QA|\b20\d\d-\d\d-\d\d.*(?:Admin|runtime|game|tile|gallery)/i.test(line))errors.push(`.env.example:${i+1}: task log is not ENV guidance`);});
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`PASS: ${files.length} Markdown files scanned; implementation-log markers centralized, ${ids.length} unique stable anchors and migrated log links valid; ENV example contains no task-log markers. No actual ENV files read.`);
