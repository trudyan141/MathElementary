import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function base32(bytes: Buffer) { let bits=0, value=0, out=''; for(const byte of bytes){value=(value<<8)|byte;bits+=8;while(bits>=5){out+=alphabet[(value >>> (bits-5))&31];bits-=5;}} if(bits)out+=alphabet[(value<<(5-bits))&31];return out; }
function decode(secret:string) { let bits=0,value=0;const bytes:number[]=[];for(const ch of secret){const n=alphabet.indexOf(ch);if(n<0)throw Error('Invalid TOTP secret');value=(value<<5)|n;bits+=5;if(bits>=8){bytes.push((value>>>(bits-8))&255);bits-=8;}}return Buffer.from(bytes); }
export function totp(secret:string,counter:number) {const b=Buffer.alloc(8);b.writeBigUInt64BE(BigInt(counter));const mac=createHmac('sha1',decode(secret)).update(b).digest();const offset=mac[19]&15;return ((mac.readUInt32BE(offset)&0x7fffffff)%1_000_000).toString().padStart(6,'0');}
export function verifyTotp(secret:string,code:string,lastCounter:number,now=Date.now()) {if(!/^\d{6}$/.test(code))return null;const c=Math.floor(now/30_000);for(const n of [c-1,c,c+1]){if(n>lastCounter&&timingSafeEqual(Buffer.from(code),Buffer.from(totp(secret,n))))return n;}return null;}
function key(){const secret=process.env.BETTER_AUTH_SECRET;if(!secret)throw Error('MFA unavailable');return createHash('sha256').update('math-admin-totp-v1:'+secret).digest();}
export function encryptSecret(secret:string){const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key(),iv);return (()=>{const data=Buffer.concat([cipher.update(secret,'utf8'),cipher.final()]);return Buffer.concat([iv,cipher.getAuthTag(),data]).toString('base64');})();}
export function decryptSecret(value:string){const b=Buffer.from(value,'base64'),cipher=createDecipheriv('aes-256-gcm',key(),b.subarray(0,12));cipher.setAuthTag(b.subarray(12,28));return Buffer.concat([cipher.update(b.subarray(28)),cipher.final()]).toString('utf8');}
export const digest=(value:string)=>createHash('sha256').update(value).digest('hex');
export const newSecret=()=>base32(randomBytes(20));
