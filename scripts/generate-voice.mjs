/** Warm fixed common phrases only. Questions are always synthesized from their actual runtime text. */
const prompts = ['Xin chào bạn nhỏ.','Đúng rồi!','Không sao, mình cùng luyện thêm nhé.','không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
if (process.argv.includes('--dry-run')) { console.log(JSON.stringify({providers:['edge','approved-browser'],prompts,mode:'worker-memory-cache; no video, seed question recording, Google key or ENV reads'},null,2)); }
else {
  const arg=process.argv.find(v=>v.startsWith('--api-origin='));const origin=arg?.slice('--api-origin='.length)||'http://localhost:3000';
  const url=new URL(origin);if(!['http:','https:'].includes(url.protocol)||url.username||url.password)throw Error('Provide a plain API origin without credentials');
  const config=await fetch(new URL('/api/voice/config',url)).then(async r=>{if(!r.ok)throw Error('Configuration unavailable; apply migration first');return r.json();});
  let warmed=0;
  for (const text of prompts) {
    const response=await fetch(new URL('/api/voice',url),{method:'POST',headers:{'Content-Type':'application/json',Origin:url.origin},body:JSON.stringify({text,revision:config.revision}),signal:AbortSignal.timeout(config.policy.deadlineMs+2000)});
    if(!response.ok)throw Error('Voice worker unavailable');await response.arrayBuffer();warmed++;
  }
  console.log(`Warmed ${warmed} common phrases for policy ${config.revision}; game questions remain dynamic.`);
}
