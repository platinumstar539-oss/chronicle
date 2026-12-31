"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { ATTRIBUTES,SKILLS,NEN_CATEGORIES,validAttributes,validSkills,validNenDomains,resources,type Attributes,type Skills,type NenCategory } from "@/universes/hunter-x-hunter/rules";
const str=(f:FormData,k:string)=>String(f.get(k)??"").trim();
const num=(f:FormData,k:string,fallback:number)=>{const n=Number(f.get(k));return Number.isFinite(n)?Math.trunc(n):fallback;};
export async function saveHunterCharacter(f:FormData) {
 const campaign=str(f,"campaign"),id=str(f,"id"),name=str(f,"name");
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:membership}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!membership)redirect("/painel");
 const gm=["owner","master"].includes(membership.role);
 if(f.has("approved")) {
  if(!gm)redirect(`/campanha/${campaign}`);
  const {error}=await db.from("characters").update({approved:str(f,"approved")==="true"}).eq("id",id).eq("campaign_id",campaign);
  revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${error?"?msg=failed":"?msg=saved"}`);
 }
 if(membership.role==="observer")redirect(`/campanha/${campaign}`);
 if(id) {
  const {data:existing}=await db.from("characters").select("owner_id,campaign_id,sheet").eq("id",id).maybeSingle();
  if(!existing||existing.campaign_id!==campaign||(!gm&&existing.owner_id!==user.id))redirect(`/campanha/${campaign}?msg=forbidden`);
 }
 const attributes=Object.fromEntries(ATTRIBUTES.map(k=>[k,num(f,k,0)])) as Attributes;
 const skills=Object.fromEntries(SKILLS.map(([k])=>[k,num(f,k,0)])) as Skills;
 const primary=str(f,"nenPrimary") as NenCategory|"";
 const domains=Object.fromEntries(NEN_CATEGORIES.map(k=>[k,num(f,`nen_${k}`,0)])) as Record<NenCategory,number>;
 const valid=gm
  ?Object.values(attributes).every(v=>Number.isInteger(v)&&v>=0&&v<=8)&&Object.values(skills).every(v=>Number.isInteger(v)&&v>=0&&v<=12)
  :validAttributes(attributes)&&validSkills(skills);
 const nenValid=primary?validNenDomains(primary,domains):Object.values(domains).every(v=>v===0);
 const pc=num(f,"hatsuPC",10);
 if(!name||name.length>80||!valid||!nenValid||pc<0||pc>50)redirect(`/campanha/${campaign}?msg=invalid`);
 const previous=id?(await db.from("characters").select("sheet").eq("id",id).eq("campaign_id",campaign).maybeSingle()).data?.sheet??{}:{};
 const base=resources(attributes);
 const sheet={
  ...previous,attributes,skills,
  profile:Object.fromEntries(["age","origin","appearance","personality","history","goals","license"].map(k=>[k,str(f,k)])),
  nen:{primary:primary||null,domains,principles:str(f,"nenPrinciples"),advanced:str(f,"nenAdvanced")},
  hatsu:{name:str(f,"hatsuName"),concept:str(f,"hatsuConcept"),activation:str(f,"hatsuActivation"),effect:str(f,"hatsuEffect"),range:str(f,"hatsuRange"),duration:str(f,"hatsuDuration"),auraCost:str(f,"hatsuAuraCost"),conditions:str(f,"hatsuConditions"),restrictions:str(f,"hatsuRestrictions"),pc},
  level:gm?Math.max(1,num(f,"level",previous.level??1)):(previous.level??1),
  xp:gm?Math.max(0,num(f,"xp",previous.xp??0)):(previous.xp??0),
  currentPv:gm?num(f,"currentPv",previous.currentPv??base.pv):(previous.currentPv??base.pv),
  currentPa:gm?num(f,"currentPa",previous.currentPa??base.pa):(previous.currentPa??base.pa),
  fatigue:gm?Math.min(6,Math.max(0,num(f,"fatigue",previous.fatigue??0))):(previous.fatigue??0)
 };
 const row={name,sheet};
 const result=id?await db.from("characters").update(row).eq("id",id).eq("campaign_id",campaign):await db.from("characters").insert({...row,campaign_id:campaign,owner_id:user.id});
 if(result.error)console.error("Hunter sheet save:",result.error.message);
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${result.error?"?msg=failed":"?msg=saved"}`);
}
