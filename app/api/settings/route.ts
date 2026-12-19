import { authorized, sameOrigin, missingDatabase } from '@/lib/server';
import { defaults, themes, Theme, ThemeEnabled } from '@/lib/config';
import {storage} from '@/lib/storage';
import { z } from 'zod';
const url=z.string().max(2048).refine(v=>/^(https?:\/\/|mailto:)/i.test(v),'Use an https, http, or mailto link');
const themeWeightsShape = Object.fromEntries(themes.map((t)=>[t,z.number().min(0).max(100).default(defaults.themeWeights[t])])) as Record<Theme, z.ZodDefault<z.ZodNumber>>;
const themeEnabledShape = Object.fromEntries(themes.map((t)=>[t,z.boolean().default(defaults.themeEnabled[t])])) as Record<Theme, z.ZodDefault<z.ZodBoolean>>;
const schema=z.object({name:z.string().min(1).max(60),handle:z.string().max(60),bio:z.string().max(500),tagline:z.string().max(200),avatar:z.union([z.literal(''),z.string().url().refine(v=>v.startsWith('https://'))]),accent:z.string().regex(/^#[0-9a-f]{6}$/i),theme:z.enum(themes),themeShuffle:z.boolean().default(false),themeShuffleEqual:z.boolean().default(true),themeWeights:z.object(themeWeightsShape).default({...defaults.themeWeights}),themeEnabled:z.object(themeEnabledShape).default({...defaults.themeEnabled} as ThemeEnabled),petals:z.boolean(),intensity:z.number().min(0).max(100),status:z.string().max(100),footer:z.string().max(200),links:z.array(z.object({id:z.string().max(100),title:z.string().min(1).max(100),subtitle:z.string().max(200),url,icon:z.enum(['sparkles','instagram','github','music','mail','globe','youtube','heart','linkedin','chat']),featured:z.boolean(),visible:z.boolean()})).max(40)});
export async function GET(){
 if(missingDatabase())return Response.json(defaults,{headers:{'Cache-Control':'no-store'}});
 try{return Response.json(await storage.profile(),{headers:{'Cache-Control':'no-store'}})}
 catch(err){console.error('Database unavailable, falling back to default profile:',err);return Response.json(defaults,{headers:{'Cache-Control':'no-store'}})}
}
export async function PUT(req:Request){ if(!sameOrigin(req)||!await authorized(req)) return Response.json({error:'Please sign in again.'},{status:401}); const raw=await req.text(); if(raw.length>100000)return new Response(null,{status:413}); let body;try{body=JSON.parse(raw)}catch{return Response.json({error:'Invalid data'},{status:400})};const result=schema.safeParse(body); if(!result.success)return Response.json({error:result.error.issues[0].message},{status:400}); await storage.saveProfile({...result.data,linksRevision:2,profileRevision:3});return Response.json({ok:true}); }

