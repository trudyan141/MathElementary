import {readFile,writeFile,mkdir} from 'node:fs/promises';
import '../apps/web/scripts/env.mjs';
import {createHash} from 'node:crypto';
const seed=JSON.parse(await readFile(new URL('../docs/seed-levels-phase1.json',import.meta.url),'utf8'));
const prompts=[...new Set([...seed.levels.map(level=>level.questionPromptVi),'Đúng rồi!','Không sao, mình cùng luyện thêm nhé.','Con đếm những cây nấm rồi chọn số nhé.','Con gộp năm và ba được mấy?','Con chọn dấu cho hai nhóm bằng nhau nhé.','Hình tròn','Hình vuông','Hình tam giác','Hình chữ nhật','Mình tìm hình giống chiếc ổ nhé.'])];
if(process.argv.includes('--dry-run')){console.log(`${prompts.length} approved vi-VN prompts ready; no network request`);process.exit(0);}
if(!process.env.GOOGLE_CLOUD_API_KEY)throw new Error('Set GOOGLE_CLOUD_API_KEY locally before voice generation');
const output=new URL('../apps/game/public/assets/shared/audio/',import.meta.url);await mkdir(output,{recursive:true});
let manifest={};try{manifest=JSON.parse(await readFile(new URL('voice-manifest.json',output),'utf8'));}catch{}
for(const text of prompts){
 const name=createHash('sha256').update(text).digest('hex').slice(0,20)+'.mp3';if(manifest[text])continue;
 const response=await fetch('https://texttospeech.googleapis.com/v1/text:synthesize',{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':process.env.GOOGLE_CLOUD_API_KEY},body:JSON.stringify({input:{text},voice:{languageCode:'vi-VN',ssmlGender:'FEMALE'},audioConfig:{audioEncoding:'MP3',speakingRate:.9}})});
 if(!response.ok)throw new Error(`Voice generation failed (${response.status}); generated files preserved`);
 const body=await response.json();if(typeof body.audioContent!=='string')throw new Error('No audio returned');
 await writeFile(new URL(name,output),Buffer.from(body.audioContent,'base64'));manifest[text]='/assets/shared/audio/'+name;
 await writeFile(new URL('voice-manifest.json',output),JSON.stringify(manifest,null,2)+'\n');
}
console.log(`Saved ${Object.keys(manifest).length} reusable Vietnamese voice files`);
