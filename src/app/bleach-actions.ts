"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BLEACH_ATTRIBUTES, BLEACH_RACIAL_TRAIT_BY_ORIGIN, BLEACH_SKILLS } from "@/universes/bleach/rules";
const str=(f:FormData,k:string)=>String(f.get(k)??"").trim();
const num=(f:FormData,k:string,d=0)=>{const n=Number(f.get(k));return Number.isFinite(n)?Math.trunc(n):d;};
export async function saveBleachCharacter(f:FormData) {
 const campaign=str(f,"campaign"),id=str(f,"id"),name=str(f,"name"),origin=str(f,"origin");
 const db=await createClient(),{data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member||member.role==="observer")redirect("/painel");
 const gm=member.role==="owner"||member.role==="master";
 const {data:campaignRow}=await db.from("campaigns").select("universe_id").eq("id",campaign).maybeSingle();
 if(campaignRow?.universe_id!=="bleach")redirect("/painel");
 let previous:any={};
 if(id){const {data:existing}=await db.from("characters").select("owner_id,campaign_id,sheet").eq("id",id).maybeSingle();if(!existing||existing.campaign_id!==campaign||(!gm&&existing.owner_id!==user.id))redirect(`/campanha/${campaign}?msg=forbidden`);previous=existing.sheet??{};}
 if(!["shinigami","quincy","human","hollow"].includes(origin))redirect(`/campanha/${campaign}?msg=invalid`);
 const trait=(BLEACH_RACIAL_TRAIT_BY_ORIGIN as any)[origin];
 const baseAttributes=Object.fromEntries(BLEACH_ATTRIBUTES.map(k=>[k,num(f,k,1)])) as Record<string,number>;
 const valid=Object.values(baseAttributes).every(v=>Number.isInteger(v)&&v>=0&&v<=(gm?10:5)) && (gm||Object.values(baseAttributes).reduce((a,b)=>a+b,0)<=14);
 const skills=Object.fromEntries(BLEACH_SKILLS.map(([k])=>[k,num(f,k,0)]));
 if(!name||name.length>80||!valid||Object.values(skills).some(v=>!Number.isInteger(v)||v<0||v>(gm?10:5)))redirect(`/campanha/${campaign}?msg=invalid`);
 const attributes={...baseAttributes,[trait.attribute]:baseAttributes[trait.attribute]+trait.bonus};
 const condition=str(f,"condition");
 const compatible=(!condition)||(condition==="fullbringer"&&origin==="human")||(condition==="vizard"&&origin==="shinigami")||(condition==="arrancar"&&origin==="hollow");
 if(!compatible)redirect(`/campanha/${campaign}?msg=invalid`);
 const sheet={...previous,system:"bleach",origin,condition,baseAttributes,attributes,skills,
  profile:Object.fromEntries(["age","appearance","personality","history","affiliation"].map(k=>[k,str(f,k)])),
  resource:{name:({shinigami:"Reiryoku",quincy:"Reishi",human:"Foco",hollow:"Instinto"} as Record<string,string>)[origin],current:num(f,"resourceCurrent",10),max:10+((baseAttributes[({shinigami:"controleEspiritual",quincy:"percepcao",human:"intelecto",hollow:"resistencia"} as Record<string,string>)[origin]]??1)*3)+Math.max(1,num(f,"level",1))},
  powers:{weapon:str(f,"weapon"),personalPower:str(f,"personalPower"),techniques:str(f,"techniques"),object:str(f,"object"),maskControl:num(f,"maskControl",0)},
  progression:{level:gm?Math.max(1,num(f,"level",1)):(previous.progression?.level??1),xp:gm?Math.max(0,num(f,"xp",0)):(previous.progression?.xp??0)},
  racial:{attribute:trait.attribute,bonus:trait.bonus,passive:trait.passive}
 };
 const result=id?await db.from("characters").update({name,sheet}).eq("id",id).eq("campaign_id",campaign):await db.from("characters").insert({name,sheet,campaign_id:campaign,owner_id:user.id});
 if(result.error)console.error("Bleach sheet save:",result.error.message);
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}?msg=${result.error?"failed":"saved"}`);
}
