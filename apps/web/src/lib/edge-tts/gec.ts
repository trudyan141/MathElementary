/**
 * LGPL-3.0-only. TypeScript adaptation of rany2/edge-tts src/edge_tts/drm.py.
 * Upstream bd44c1d1aaebdc1db7f47456ee12431b42ec7cac; adapted 2026-10-17.
 * Copyright rany <rany@riseup.net> and upstream contributors.
 * Source: https://github.com/rany2/edge-tts/tree/bd44c1d1aaebdc1db7f47456ee12431b42ec7cac
 * Licenses and corresponding source are alongside this file.
 */
const SHA256_INITIAL = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
const SHA256_STATE = [4255104674, 2435071207, 3192492180, 3442351626, 1811967817, 79508907, 4272990180, 66059218];
const SHA256_SCHEDULE = [3945054110, 358115615, 2696978146, 217723578, 2787307148, 3520959633, 3235718560, 4192668342, 4039316851, 1884868174, 1904797190, 15051571, 3529027680, 1920361828];
const SHA256_ROUND_CONSTANTS = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
const CS64_COEFFICIENTS = [[3895366065, 3005677776], [1155409094, 2296378653], [1005282748, 693190712], [3365689651, 3005795295], [2367603217, 3557143765], [827258325, 652566332], [3911487921, 1618477510], [4037392853, 2192753147], [101076211, 4199654362], [3665427040, 545047652], [3201434976, 1010595059], [2314848760, 3536931681], [905590982, 3137643201], [3410617286, 3311559015]];

const rol16 = (x: number) => ((x << 16) | (x >>> 16)) >>> 0;
const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
const sigma0 = (x: number) => (rotr(x, 7) ^ rotr(x, 18) ^ (x >>> 3)) >>> 0;
const sigma1 = (x: number) => (rotr(x, 17) ^ rotr(x, 19) ^ (x >>> 10)) >>> 0;
const mul = (x: number, y: number) => Math.imul(x, y) >>> 0;
function expand(w: number[], start = 16) {
  for (let i = start; i < 64; i++) w[i] = (sigma1(w[i-2]) + w[i-7] + sigma0(w[i-15]) + w[i-16]) >>> 0;
}
function rounds(state: number[], w: number[], start = 0) {
  let [a,b,c,d,e,f,g,h] = state;
  for (let i = start; i < 64; i++) {
    const k = start === 14 && i === 14 ? 0xC9DC06A7 : SHA256_ROUND_CONSTANTS[i];
    const t1 = (h + (rotr(e,6)^rotr(e,11)^rotr(e,25)) + (g^(e&(f^g))) + k + w[i]) >>> 0;
    const t2 = ((rotr(a,2)^rotr(a,13)^rotr(a,22)) + ((a&b)|(c&(a|b)))) >>> 0;
    [a,b,c,d,e,f,g,h] = [(t1+t2)>>>0,a,b,c,(d+t1)>>>0,e,f,g];
  }
  return [a,b,c,d,e,f,g,h];
}
function digest(data: Buffer): Buffer {
  const w = Array<number>(14).fill(0);
  w.push(data.readUIntBE(0,3), data.readUInt32BE(3));
  for (let i=16;i<30;i++) {
    let v=SHA256_SCHEDULE[i-16];
    if(i-2>=14) v+=(sigma1(w[i-2])^(i===16?0x000B92C0:0))>>>0;
    if(i-7>=14) v+=w[i-7];
    if(i-15>=14) v+=(sigma0(w[i-15])^(i===29?0x059C0B80:0))>>>0;
    w.push(v>>>0);
  }
  w.push((sigma1(w[28])+w[23]+sigma0(w[15])+w[14]+0xC9DC06A7-SHA256_ROUND_CONSTANTS[14])>>>0);
  expand(w,31);
  let state=rounds(SHA256_STATE,w,14).map((v,i)=>(v+SHA256_INITIAL[i])>>>0);
  const length=57+data.length;
  const padded=Buffer.concat([data.subarray(7),Buffer.from([0x80]),Buffer.alloc(((55-length)%64+64)%64),Buffer.alloc(8)]);
  padded.writeBigUInt64BE(BigInt(length*8),padded.length-8);
  for(let offset=0;offset<padded.length;offset+=64){
    const words=Array.from({length:16},(_,i)=>padded.readUInt32BE(offset+i*4));
    expand(words);state=rounds(state,words).map((v,i)=>(v+state[i])>>>0);
  }
  const result=Buffer.alloc(32);state.forEach((v,i)=>result.writeUInt32BE(v,i*4));return result;
}
function cs64(data: Buffer, hash: Buffer): Buffer {
  const a=(hash.readUInt32LE(0)|1)>>>0,b=(hash.readUInt32LE(4)|1)>>>0;
  const factors=[mul(a,0x82893933),mul(b,0x82893933)];
  const terms=CS64_COEFFICIENTS.map(([coefficient],i)=>mul(coefficient,factors[i%2]));
  const offsets=CS64_COEFFICIENTS.map(([,offset])=>offset);
  const input=Buffer.concat([Buffer.from([0]),data]);
  const padded=Buffer.alloc(Math.ceil(input.length/8)*8);input.copy(padded);
  for(let i=0;i<padded.length/4;i++){
    const word=padded.readUInt32LE(i*4);
    let term=mul(word,i%2===0?a:b),offset=mul(rol16(word),i%2===0?0xEF0569FB:0xC31713DB);
    if(i===0){term=(term+mul(0xF2F90B1A,factors[0]))>>>0;offset=(offset+0x0B1A0000)>>>0;}
    terms.push(term);offsets.push(offset);
  }
  let swapAcc=0,swapLast=0,state=0,acc=0;
  for(let i=0;i<terms.length;i+=2){
    const x=terms[i],y=terms[i+1];
    let t=rol16((offsets[i]+x)>>>0),q=mul(t,0x76F50F34);
    swapAcc=(swapAcc+mul(rol16(q),0xC3EFEA97)+q)>>>0;
    t=rol16((offsets[i+1]+y)>>>0);q=mul(t,0x1881CE3C);
    swapLast=(mul(rol16(q),0x35BD1EC9)+q)>>>0;swapAcc=(swapAcc+swapLast)>>>0;
    state=(mul(state,a)+x)>>>0;
    for(const k of [0xCF98B111,0x87085B9F,0x12CEB96D,0x257E1D83])state=mul(rol16(state),k);
    acc=(acc+state)>>>0;t=(mul(state,b)+y)>>>0;
    for(const k of [0xA27416F5,0xD38396FF,0x7C932B89,0xBFA49F69])t=mul(rol16(t),k);
    state=t;acc=(acc+state)>>>0;
  }
  const result=Buffer.alloc(8);result.writeUInt32LE((swapLast^state)>>>0,0);result.writeUInt32LE((swapAcc^acc)>>>0,4);return result;
}
export function generateSecMsGec(unixSeconds = Date.now()/1000): string {
  const seconds=unixSeconds+11644473600;
  const ticks=BigInt(Math.floor(seconds-seconds%300))*10000000n;
  const data=Buffer.from(ticks.toString()+'6A5AA1D4EAFF4E9FB37E23D68491D6F4','ascii');
  const hash=digest(data);return cs64(data,hash).toString('hex').toUpperCase()+'-'+hash.toString('hex').toUpperCase();
}
