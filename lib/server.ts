import {storage} from './storage';
export {missingDatabase} from './storage';
export async function hash(value:string) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))).map(v=>v.toString(16).padStart(2,'0')).join(''); }
export async function sessionTokenHash(req:Request) { const token=req.headers.get('cookie')?.match(/(?:^|; )connect_session_v2=([^;]+)/)?.[1];return token?hash('session-v2:'+token):null; }
export async function authorized(req:Request) { const tokenHash=await sessionTokenHash(req);return tokenHash?storage.session(tokenHash):false; }
export function sameOrigin(req:Request) { return req.headers.get('origin')===new URL(req.url).origin; }
