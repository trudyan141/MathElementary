import sharp from 'sharp';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('./public/assets/phase1/', import.meta.url));
const names = ['addition-village','subtraction-river','shape-city','measurement-mountain','time-castle'];
await mkdir(root + 'derivatives', {recursive:true});
const records = [];
for (const name of names) {
  const source = 'props/nature/island-' + name + '.png', output = 'derivatives/island-' + name + '-gray-v1.png';
  const original = await readFile(root + source);
  const {data,info} = await sharp(original).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  // CSS grayscale(100%) brightness(.92) contrast(.95), in sRGB. Alpha unchanged.
  for (let i=0;i<data.length;i+=4) {
    const gray=Math.round(Math.max(0,Math.min(255,(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])*.92*.95+255*.025)));
    data[i]=data[i+1]=data[i+2]=gray;
  }
  const bytes=await sharp(data,{raw:info}).png().toBuffer(); await writeFile(root+output,bytes);
  records.push({source,output,sourceSha256:createHash('sha256').update(original).digest('hex'),width:info.width,height:info.height,alphaPreserved:true,transform:'grayscale(100%) brightness(.92) contrast(.95)'});
}
await writeFile(root+'derivatives/map-gray-provenance.json',JSON.stringify(records,null,2)+'\n');
console.log('Prepared five map grayscale derivatives from canonical sprites; alpha and dimensions preserved.');
