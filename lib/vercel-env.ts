// Next.js resolves Cloudflare's native binding to this HTTP adapter on Vercel.
// Vinext continues to use the real cloudflare:workers module.
type Query = {sql:string;params:unknown[]};
async function execute(queries:Query[]) {
 const account=process.env.CLOUDFLARE_ACCOUNT_ID;
 const database=process.env.CLOUDFLARE_D1_DATABASE_ID;
 const token=process.env.CLOUDFLARE_D1_API_TOKEN;
 if(!account||!database||!token) throw new Error('Set CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_D1_DATABASE_ID and CLOUDFLARE_D1_API_TOKEN in Vercel to enable admin storage.');
 const response=await fetch('https://api.cloudflare.com/client/v4/accounts/'+encodeURIComponent(account)+'/d1/database/'+encodeURIComponent(database)+'/query',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(queries),cache:'no-store'});
 const data=await response.json() as {success:boolean;result:{success:boolean;results:Record<string,unknown>[];meta:unknown}[]};
 if(!response.ok||!data.success||data.result.some(r=>!r.success))throw new Error('D1 request failed. Check the Vercel database configuration.');
 return data.result;
}
class Statement {
 constructor(public sql:string,public params:unknown[]=[]){ }
 bind(...params:unknown[]){return new Statement(this.sql,params)}
 async first<T>(){return (await execute([this]))[0].results[0] as T|undefined ?? null}
 async run(){return (await execute([this]))[0]}
}
export const env={DB:{prepare(sql:string){return new Statement(sql)},batch(statements:Statement[]){return execute(statements)}}};
