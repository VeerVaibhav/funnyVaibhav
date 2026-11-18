import {db,hash,authorized,sameOrigin} from '@/lib/server';
const passwordHash='ae4fd58987d704edec7d407df0cc1046c5cf7de69b96ed6606fdfbc073c63542';
export async function GET(req:Request){return Response.json({authenticated:await authorized(req)},{headers:{'Cache-Control':'no-store'}})}
export async function POST(req:Request){
 if(!sameOrigin(req))return new Response(null,{status:403});
 const ip=await hash(req.headers.get('cf-connecting-ip')||'local');const now=Date.now();
 const attempt=await db().prepare('SELECT count,until FROM attempts WHERE ip=?').bind(ip).first<{count:number,until:number}>();
 if(attempt&&attempt.until>now&&attempt.count>=5)return Response.json({error:'Too many attempts. Try again in 15 minutes.'},{status:429});
 let body;try{body=await req.json() as {password:string}}catch{return new Response(null,{status:400})}
 if(typeof body.password!=='string'||body.password.length>200||await hash('yoru-admin-v1:'+body.password)!==passwordHash){
 await db().prepare('INSERT INTO attempts(ip,count,until) VALUES(?,?,?) ON CONFLICT(ip) DO UPDATE SET count=excluded.count,until=excluded.until').bind(ip,attempt&&attempt.until>now?attempt.count+1:1,attempt&&attempt.until>now?attempt.until:now+900000).run();
 return Response.json({error:'That password doesn’t match. Try again.'},{status:401});}
 await db().batch([db().prepare('DELETE FROM attempts WHERE ip=?').bind(ip),db().prepare('DELETE FROM sessions WHERE expires<?').bind(now)]);
 const token=crypto.randomUUID()+crypto.randomUUID();
 await db().prepare('INSERT INTO sessions(token,expires) VALUES(?,?)').bind(await hash(token),now+86400000).run();
 return Response.json({ok:true},{headers:{'Set-Cookie':'yoru_session='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400'+(new URL(req.url).protocol==='https:'?'; Secure':'')}});
}
export async function DELETE(req:Request){if(!sameOrigin(req))return new Response(null,{status:403});const token=req.headers.get('cookie')?.match(/(?:^|; )yoru_session=([^;]+)/)?.[1];if(token)await db().prepare('DELETE FROM sessions WHERE token=?').bind(await hash(token)).run();return Response.json({ok:true},{headers:{'Set-Cookie':'yoru_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0'}});}

