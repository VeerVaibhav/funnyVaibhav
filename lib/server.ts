import { env } from 'cloudflare:workers';
export function db() { if (!env.DB) throw new Error('Database unavailable'); return env.DB; }
export async function hash(value:string) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))).map(v=>v.toString(16).padStart(2,'0')).join(''); }
export async function authorized(req:Request) { const token=req.headers.get('cookie')?.match(/(?:^|; )connect_session_v2=([^;]+)/)?.[1]; if(!token) return false; return !!await db().prepare('SELECT token FROM sessions WHERE token = ? AND expires > ?').bind(await hash('session-v2:'+token),Date.now()).first(); }
export function sameOrigin(req:Request) { return req.headers.get('origin')===new URL(req.url).origin; }

export function missingVercelDatabase(){return process.env.VERCEL === '1' && (!process.env.CLOUDFLARE_ACCOUNT_ID || !process.env.CLOUDFLARE_D1_DATABASE_ID || !process.env.CLOUDFLARE_D1_API_TOKEN);}
