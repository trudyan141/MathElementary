import { createHmac, timingSafeEqual } from 'node:crypto';
export interface PreviewTicket { sessionId:string;userId:string;sessionHash:string;versionId:string;contentHash:string;runtimeRevision:string;expiresAt:number }
function sign(payload:string){const key=process.env.BETTER_AUTH_SECRET;if(!key)throw Error('PREVIEW_AUTH_UNAVAILABLE');return createHmac('sha256',key).update('admin-preview-v1:'+payload).digest('base64url');}
/** Read-only start uses a signed ticket; only MFA-protected acceptance persists proof. */
export function issuePreviewTicket(ticket:PreviewTicket){const payload=Buffer.from(JSON.stringify(ticket)).toString('base64url');return payload+'.'+sign(payload);}
export function verifyPreviewTicket(token:unknown):PreviewTicket {
 if(typeof token!=='string'||token.length>4096)throw Error('Preview ticket unavailable');
 const parts=token.split('.');if(parts.length!==2)throw Error('Invalid preview ticket');
 const signature=Buffer.from(parts[1],'base64url'),expected=Buffer.from(sign(parts[0]),'base64url');
 if(signature.length!==expected.length||!timingSafeEqual(signature,expected))throw Error('Invalid preview ticket');
 const ticket=JSON.parse(Buffer.from(parts[0],'base64url').toString());if(!Number.isFinite(ticket.expiresAt)||ticket.expiresAt<=Date.now())throw Error('Preview expired');return ticket;
}
