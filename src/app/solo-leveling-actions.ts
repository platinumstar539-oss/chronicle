"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ATTRIBUTES,SHADOW_TIERS,validAttributes,levelForXp,resources } from "@/universes/solo-leveling/rules";
const s=(f:FormData,k:string)=>String(f.get(k)??"").trim();
const n=(f:FormData,k:string,d=0)=>{const v=Number(f.get(k));return Number.isFinite(v)?Math.trunc(v):d;};
async function access(campaign:string) {
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member)redirect("/painel");
 return {db,user,member,gm:["owner","master"].includes(member.role)};
}
export async function saveSoloLevelingCharacter(f:FormData) {
 const campaign=s(f,"campaign"),id=s(f,"id"),name=s(f,"name"),{db,user,member,gm}=await access(campaign);
 if(member.role==="observer")redirect(`/campanha/${campaign}`);
 const attributes=Object.fromEntries(ATTRIBUTES.map(k=>[k,n(f,k)])) as Record<(typeof ATTRIBUTES)[number],number>;
 if(name.length<2||name.length>80||(gm&&!ATTRIBUTES.every(k=>Number.isInteger(attributes[k])&&attributes[k]>=0&&attributes[k]<=20)))redirect(`/campanha/${campaign}?msg=invalid`);
 let previous:any={};
 if(id){const {data}=await db.from("characters").select("owner_id,campaign_id,sheet").eq("id",id).maybeSingle();if(!data||data.campaign_id!==campaign||(!gm&&data.owner_id!==user.id))redirect(`/campanha/${campaign}?msg=forbidden`);previous=data.sheet??{};}
 if(!gm){
  if(!id&&!validAttributes(attributes))redirect(`/campanha/${campaign}?msg=invalid`);
  if(id){
   const old=previous.attributes??{},delta=ATTRIBUTES.reduce((sum,k)=>sum+(attributes[k]-(old[k]??0)),0);
   if(ATTRIBUTES.some(k=>attributes[k]<(old[k]??0)||attributes[k]>20)||delta<0||delta>(previous.availablePoints??0))redirect(`/campanha/${campaign}?msg=invalid`);
   previous.availablePoints=Math.max(0,(previous.availablePoints??0)-delta);
  }
 }
 const level=gm?Math.max(1,Math.min(20,n(f,"level",previous.level??1))):(previous.level??1);
 const xp=gm?Math.max(0,n(f,"xp",previous.xp??0)):(previous.xp??0);
 const stats=resources(attributes,level);
 const sheet={...previous,universe:"solo-leveling",profile:{age:s(f,"age"),origin:s(f,"origin"),personality:s(f,"personality"),history:s(f,"history")},attributes,level,xp,rank:gm?(s(f,"rank")||previous.rank||"E"):(previous.rank??"E"),systemAwakened:gm?f.get("systemAwakened")==="on":(previous.systemAwakened??false),class:gm?(s(f,"class")||previous.class||"A definir"):(previous.class||"A definir"),hunterType:s(f,"hunterType")||previous.hunterType||"A definir",currentPv:gm?n(f,"currentPv",stats.pv):(previous.currentPv??stats.pv),maxPv:stats.pv,currentPm:gm?n(f,"currentPm",stats.pm):(previous.currentPm??stats.pm),maxPm:stats.pm,stamina:stats.stamina,skills:gm?s(f,"skills").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,30):(previous.skills??[]),equipment:gm?s(f,"equipment").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,30):(previous.equipment??[]),inventory:gm?s(f,"inventory").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,60):(previous.inventory??[]),shadowUnlocked:previous.shadowUnlocked??false,shadows:previous.shadows??[],awakeningEvaluated:gm?f.get("awakeningEvaluated")==="on":(previous.awakeningEvaluated??false),availablePoints:previous.availablePoints??0};
 const row={name,sheet};
 const result=id?await db.from("characters").update(row).eq("id",id).eq("campaign_id",campaign):await db.from("characters").insert({...row,campaign_id:campaign,owner_id:user.id});
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${result.error?"?msg=failed":"?msg=saved"}`);
}
export async function createSoloLevelingRecord(f:FormData) {
 const campaign=s(f,"campaign"),kind=s(f,"kind"),title=s(f,"title"),{db,user,gm}=await access(campaign);
 if(!gm)redirect(`/campanha/${campaign}`);
 if(!["gate","mission","guild","monster","item","skill","raid","event"].includes(kind)||title.length<2||title.length>100)redirect(`/campanha/${campaign}?msg=invalid`);
 const payload=kind==="gate"?{rank:s(f,"rank"),location:s(f,"location"),boss:s(f,"boss"),recommendedLevel:n(f,"recommendedLevel",1),rewardXp:n(f,"rewardXp",50),notes:s(f,"notes")}:kind==="mission"?{category:s(f,"category"),objective:s(f,"objective"),rewardXp:n(f,"rewardXp",25),reward:s(f,"reward"),notes:s(f,"notes")}:kind==="monster"?{rank:s(f,"rank"),role:s(f,"role"),hp:n(f,"hp",20),defense:n(f,"defense",10),xp:n(f,"monsterXp",10),habitat:s(f,"habitat"),traits:s(f,"traits"),notes:s(f,"notes")}:kind==="item"?{rank:s(f,"rank"),slot:s(f,"slot"),bonus:s(f,"bonus"),effect:s(f,"effect"),quantity:n(f,"quantity",1)}:kind==="skill"?{category:s(f,"category"),rank:s(f,"rank"),cost:n(f,"cost"),effect:s(f,"effect"),limitation:s(f,"limitation")}:kind==="raid"?{gate:s(f,"gate"),teamSize:n(f,"teamSize",4),phases:s(f,"phases"),reward:s(f,"reward"),notes:s(f,"notes")}:kind==="guild"?{description:s(f,"notes"),roles:s(f,"phases"),reward:s(f,"reward")}:kind==="event"?{category:s(f,"category"),description:s(f,"notes"),location:s(f,"location"),reward:s(f,"reward")}:{description:s(f,"notes")};
 const status=kind==="gate"?(s(f,"status")||"detected"):"open";
 const {error}=await db.from("solo_leveling_records").insert({campaign_id:campaign,kind,title,payload,created_by:user.id,is_secret:f.get("secret")==="on",status});
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${error?"?msg=failed":"?msg=saved"}`);
}
export async function updateSoloLevelingRecord(f:FormData) {
 const campaign=s(f,"campaign"),id=s(f,"id"),status=s(f,"status"),{db,gm}=await access(campaign);
 if(!gm||!["open","active","completed","failed","closed","pending","approved","rejected","detected","unstable","break"].includes(status))redirect(`/campanha/${campaign}`);
 const {error}=await db.from("solo_leveling_records").update({status}).eq("id",id).eq("campaign_id",campaign);
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${error?"?msg=failed":"?msg=saved"}`);
}
export async function awardSoloLevelingXp(f:FormData) {
 const campaign=s(f,"campaign"),id=s(f,"id"),amount=n(f,"amount"),{db,gm}=await access(campaign);
 if(!gm||amount<0||amount>5000)redirect(`/campanha/${campaign}`);
 const {data}=await db.from("characters").select("sheet").eq("id",id).eq("campaign_id",campaign).maybeSingle();
 if(!data)redirect(`/campanha/${campaign}`);
 const sheet=data.sheet??{};if(!sheet.systemAwakened)redirect(`/campanha/${campaign}?msg=system-locked`);const xp=Math.max(0,(sheet.xp??0)+amount),level=Math.min(20,levelForXp(xp)),oldLevel=sheet.level??1,availablePoints=(sheet.availablePoints??0)+Math.max(0,level-oldLevel)*3;
 const stats=resources(sheet.attributes??{forca:2,agilidade:2,vitalidade:2,inteligencia:2,percepcao:2},level);
 const {error}=await db.from("characters").update({sheet:{...sheet,xp,level,availablePoints,maxPv:stats.pv,maxPm:stats.pm,currentPv:Math.min(sheet.currentPv??stats.pv,stats.pv),currentPm:Math.min(sheet.currentPm??stats.pm,stats.pm)}}).eq("id",id).eq("campaign_id",campaign);
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${error?"?msg=failed":"?msg=saved"}`);
}
export async function saveSoloLevelingShadows(f:FormData) {
 const campaign=s(f,"campaign"),id=s(f,"id"),{db,gm}=await access(campaign);if(!gm)redirect(`/campanha/${campaign}`);
 const {data}=await db.from("characters").select("sheet").eq("id",id).eq("campaign_id",campaign).maybeSingle();if(!data)redirect(`/campanha/${campaign}`);
 const sheet=data.sheet??{},shadows=s(f,"shadows").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,30).map((line,i)=>{const [name,rank="Soldado"]=line.split("|").map(x=>x.trim());return {name,rank:SHADOW_TIERS.includes(rank as any)?rank:"Soldado",level:1,order:i+1};});
 const {error}=await db.from("characters").update({sheet:{...sheet,shadowUnlocked:f.get("unlocked")==="on",shadows}}).eq("id",id).eq("campaign_id",campaign);
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${error?"?msg=failed":"?msg=saved"}`);
}

export async function requestSoloLevelingShadow(f:FormData) {
 const campaign=s(f,"campaign"),id=s(f,"character"),target=s(f,"target"),{db,user,gm}=await access(campaign);
 if(gm||target.length<2||target.length>80)redirect(`/campanha/${campaign}?msg=invalid`);
 const {data:character}=await db.from("characters").select("name,owner_id,sheet").eq("id",id).eq("campaign_id",campaign).maybeSingle();
 if(!character||character.owner_id!==user.id||!character.sheet?.shadowUnlocked)redirect(`/campanha/${campaign}?msg=forbidden`);
 const {error}=await db.from("solo_leveling_records").insert({campaign_id:campaign,kind:"shadow_request",title:`Extração: ${target}`,payload:{characterId:id,characterName:character.name,target},created_by:user.id,status:"pending",is_secret:false});
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${error?"?msg=failed":"?msg=saved"}`);
}

export async function requestSoloLevelingAwakening(f:FormData) {
 const campaign=s(f,"campaign"),id=s(f,"character"),{db,user,gm}=await access(campaign);
 if(gm)redirect(`/campanha/${campaign}`);
 const {data:character}=await db.from("characters").select("name,owner_id,sheet").eq("id",id).eq("campaign_id",campaign).maybeSingle();
 if(!character||character.owner_id!==user.id||character.sheet?.awakeningEvaluated)redirect(`/campanha/${campaign}?msg=forbidden`);
 const {data:existing}=await db.from("solo_leveling_records").select("id").eq("campaign_id",campaign).eq("kind","awakening_request").eq("status","pending").contains("payload",{characterId:id}).limit(1);
 if(existing?.length)redirect(`/campanha/${campaign}?msg=saved`);
 const {error}=await db.from("solo_leveling_records").insert({campaign_id:campaign,kind:"awakening_request",title:`Avaliação de despertar: ${character.name}`,payload:{characterId:id,characterName:character.name},created_by:user.id,status:"pending",is_secret:false});
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}${error?"?msg=failed":"?msg=saved"}`);
}
