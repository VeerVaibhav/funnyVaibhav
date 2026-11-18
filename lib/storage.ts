import {currentConfig} from './config';
export function missingDatabase(){return !process.env.SUPABASE_URL || !(process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY)}
async function request(table:string,query:string,method='GET',body?:unknown){
 const key=process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(missingDatabase())throw new Error('Set SUPABASE_URL and SUPABASE_SECRET_KEY to connect admin storage.');
 const headers:Record<string,string>={apikey:key!,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'};
 if(!key!.startsWith('sb_secret_'))headers.Authorization='Bearer '+key;
 const response=await fetch(process.env.SUPABASE_URL+'/rest/v1/'+table+'?'+query,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store'});
 if(!response.ok)throw new Error('Supabase storage request failed ('+response.status+'). Check environment variables and apply the Supabase migration.');
 return method==='GET'?response.json() as Promise<Record<string,any>[]>:[];
}
export const storage={
 async profile(){const rows=await request('settings','id=eq.profile&select=value');return currentConfig(rows[0]?.value?JSON.parse(rows[0].value):null)},
 saveProfile(value:unknown){return request('settings','on_conflict=id','POST',{id:'profile',value:JSON.stringify(value)})},
 async session(token:string){const rows=await request('sessions','token=eq.'+encodeURIComponent(token)+'&expires=gt.'+Date.now()+'&select=token');return !!rows.length},
 async attempt(ip:string){const rows=await request('attempts','ip=eq.'+ip+'&select=count,until');return rows[0] as {count:number;until:number}|undefined},
 saveAttempt(ip:string,count:number,until:number){return request('attempts','on_conflict=ip','POST',{ip,count,until})},
 clearAttempt(ip:string){return request('attempts','ip=eq.'+ip,'DELETE')},
 clearExpired(now:number){return request('sessions','expires=lt.'+now,'DELETE')},
 saveSession(token:string,expires:number){return request('sessions','','POST',{token,expires})},
 deleteSession(token:string){return request('sessions','token=eq.'+encodeURIComponent(token),'DELETE')}
};

