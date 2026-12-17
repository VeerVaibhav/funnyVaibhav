import {hash,authorized,sameOrigin,missingDatabase,sessionTokenHash} from '@/lib/server';
import {storage} from '@/lib/storage';
const defaultPasswordHash='ef0f9e8eb5edaf60405b317b83e0a6d57be79ddc39dec969ac355da25cbd85ca';
async function getActivePasswordHash(){return (await storage.passwordHash())||defaultPasswordHash}
export async function GET(req:Request){try{return Response.json({authenticated:await authorized(req)},{headers:{'Cache-Control':'no-store'}})}catch{return Response.json({authenticated:false},{headers:{'Cache-Control':'no-store'}})}}
export async function POST(req:Request){
 if(missingDatabase())return Response.json({error:'Admin storage is not connected. Add DATABASE_URL in Vercel and redeploy.'},{status:503});
 if(!sameOrigin(req))return new Response(null,{status:403});
 const ip=await hash(req.headers.get('x-real-ip')||req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'local');const now=Date.now();
 const attempt=await storage.attempt(ip);
 if(attempt&&attempt.until>now&&attempt.count>=5)return Response.json({error:'Too many attempts. Try again in 15 minutes.'},{status:429});
 let body;try{body=await req.json() as {password:string}}catch{return new Response(null,{status:400})}
 if(typeof body.password!=='string'||body.password.length>200||await hash('connect-admin-v2:'+body.password)!==await getActivePasswordHash()){
 await storage.saveAttempt(ip,attempt&&attempt.until>now?attempt.count+1:1,attempt&&attempt.until>now?attempt.until:now+900000);
 return Response.json({error:'That password doesn’t match. Try again.'},{status:401});}
 await Promise.all([storage.clearAttempt(ip),storage.clearExpired(now)]);
 const token=crypto.randomUUID()+crypto.randomUUID();
 await storage.saveSession(await hash('session-v2:'+token),now+86400000);
 return Response.json({ok:true},{headers:{'Set-Cookie':'connect_session_v2='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400'+(new URL(req.url).protocol==='https:'?'; Secure':'')}});
}
export async function PUT(req:Request){
 if(missingDatabase())return Response.json({error:'Admin storage is not connected. Add DATABASE_URL in Vercel and redeploy.'},{status:503});
 if(!sameOrigin(req))return new Response(null,{status:403});
 const currentToken=await sessionTokenHash(req);
 if(!currentToken||!(await storage.session(currentToken)))return Response.json({error:'Please sign in again.'},{status:401});
 let body;try{body=await req.json() as {currentPassword?:unknown;newPassword?:unknown}}catch{return new Response(null,{status:400})}
 if(typeof body.currentPassword!=='string'||body.currentPassword.length>200||typeof body.newPassword!=='string'||body.newPassword.length>200){
  return Response.json({error:'Enter both your current and new password.'},{status:400});
 }
 if(body.newPassword.length<6)return Response.json({error:'Choose a new password with at least 6 characters.'},{status:400});
 if(await hash('connect-admin-v2:'+body.currentPassword)!==await getActivePasswordHash()){
  return Response.json({error:'Current password doesn’t match.'},{status:401});
 }
 await storage.savePasswordHash(await hash('connect-admin-v2:'+body.newPassword));
 await storage.clearOtherSessions(currentToken);
 return Response.json({ok:true});
}
export async function DELETE(req:Request){if(!sameOrigin(req))return new Response(null,{status:403});const token=req.headers.get('cookie')?.match(/(?:^|; )connect_session_v2=([^;]+)/)?.[1];if(token)await storage.deleteSession(await hash('session-v2:'+token));return Response.json({ok:true},{headers:{'Set-Cookie':'connect_session_v2=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0'}});}
