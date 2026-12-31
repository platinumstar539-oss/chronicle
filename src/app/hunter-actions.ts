"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { ATTRIBUTES,SKILLS,NEN_CATEGORIES,validAttributes,validSkills,validNenDomains,type Attributes,type Skills,type NenCategory } from "@/universes/hunter-x-hunter/rules";
const str=(f:FormData,k:string)=>String(f.get(k)??"").trim();
export async function saveHunterCharacter(f:FormData) {
 const campaign=str(f,"campaign"),id=str(f,"id"),name=str(f,"name");
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:membership}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!membership)redirect("/painel");
 if(f.has("approved")) {
  if(!["owner","master"].includes(membership.role))redirect(`/campanha/${campaign}`);
  const {error}=await db.from("characters").update({approved:str(f,"approved")==="true"}).eq("id",id).eq("campaign_id",campaign);
  revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${error?"?msg=failed":"?msg=saved"}`);
 }
 const gm=["owner","master"].includes(membership.role);
 const attributes=Object.fromEntries(ATTRIBUTES.map(k=>[k,Number(f.get(k)??0)])) as Attributes;
 const skills=Object.fromEntries(SKILLS.map(([k])=>[k,Number(f.get(k)??0)])) as Skills;
 const primary=str(f,"nenPrimary") as NenCategory|"";const domains=Object.fromEntries(NEN_CATEGORIES.map(k=>[k,Number(f.get(`nen_${k}`)??0)])) as Record<NenCategory,number>;
 const valid=gm?Object.values(attributes).every(v=>Number.isInteger(v)&&v>=0&&v<=8)&&Object.values(skills).every(v=>Number.isInteger(v)&&v>=0&&v<=12):validAttributes(attributes)&&validSkills(skills);
 const nenValid=primary?validNenDomains(primary,domains):Object.values(domains).every(v=>v===0);
 if(!name||!valid||!nenValid)redirect(`/campanha/${campaign}?msg=invalid`);
 const row={name,campaign_id:campaign,sheet:{attributes,skills,nen:{primary:primary||null,domains},hatsu:str(f,"hatsu"),level:1,xp:0}};
 const result=id?await db.from("characters").update({name,sheet:row.sheet}).eq("id",id).eq("campaign_id",campaign):await db.from("characters").insert(row);
 if(result.error)console.error("Hunter sheet save:",result.error.message);
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${result.error?"?msg=failed":"?msg=saved"}`);
}
