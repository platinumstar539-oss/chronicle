"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { infoFields, progressFields } from "@/universes/gachiakuta/labels";
import { ATTRIBUTES, SKILL_KEYS, validAttributes, validSkills, type Attributes, type Skills } from "@/universes/gachiakuta/rules";
const text=(f:FormData,k:string)=>String(f.get(k)??"").trim();
export async function requestCampaignParticipation(f:FormData) {
 const campaign=text(f,"campaign"),db=await createClient();
 const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:visible}=await db.rpc("chronicle_visible_campaigns");
 if(!(visible??[]).some((c:{id:string})=>c.id===campaign))redirect("/painel");
 const {data:members}=await db.rpc("my_campaign_memberships");
 if((members??[]).some((m:{campaign_id:string})=>m.campaign_id===campaign))redirect(`/campanha/${campaign}`);
 const {data:requests}=await db.rpc("my_campaign_join_requests");
 const existing=(requests??[]).find((r:{campaign_id:string})=>r.campaign_id===campaign);
 if(existing?.status==="pending")redirect(`/campanha/${campaign}?msg=request-pending`);
 const {error}=await db.from("campaign_join_requests").insert({campaign_id:campaign,user_id:user.id,status:"pending"});
 revalidatePath("/painel");revalidatePath("/administracao");
 redirect(`/campanha/${campaign}?msg=${error?"request-failed":"request-pending"}`);
}
export async function createCampaign(f:FormData) {
 const db=await createClient(),universe=text(f,"universe");
 const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:admin}=await db.rpc("is_admin");if(!admin)redirect("/painel");
 const {data,error}=await db.from("campaigns").insert({name:text(f,"name"),universe_id:["hunter-x-hunter","bleach","avatar","fire-force","blue-lock","solo-leveling","livre"].includes(universe)?universe:"gachiakuta"}).select("id").single();
 if(error) {
  console.error("ERRO CAMPANHA:",error.message);
  redirect("/painel?erro=criar-campanha");
 }
 if(!data?.id) redirect("/painel?erro=criar-campanha");
 revalidatePath("/painel");
 redirect(`/campanha/${data.id}`);
}
export async function addMember(f:FormData) {
 const id=text(f,"campaign");const {data,error}=await(await createClient()).rpc("add_member",{c:id,member_email:text(f,"email")});
 if(error)console.log("ERRO JOGADOR:",error.message);redirect(`/campanha/${id}?msg=${data?"added":"noAccount"}`);
}
export async function saveCharacter(f:FormData) {
 const campaign=text(f,"campaign"),id=text(f,"id"),name=text(f,"name"),db=await createClient();
 const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member||member.role==="observer")redirect("/painel");
 const gm=member.role==="owner"||member.role==="master";
 if(id) {
  const {data:existing}=await db.from("characters").select("owner_id,campaign_id").eq("id",id).maybeSingle();
  if(!existing||existing.campaign_id!==campaign||(!gm&&existing.owner_id!==user.id))redirect(`/campanha/${campaign}?msg=forbidden`);
 }
 const attributes=Object.fromEntries(ATTRIBUTES.map(k=>[k,Number(f.get(k))])) as Attributes;
 const skills=Object.fromEntries(SKILL_KEYS.map(k=>[k,Number(f.get(k)??0)])) as Skills;
 const giver=f.get("giver")==="on";
 const attrsValid=Object.values(attributes).every(n=>Number.isInteger(n)&&n>=0&&n<=(gm?4:3))&&(gm||validAttributes(attributes));
 const skillsValid=Object.values(skills).every(n=>Number.isInteger(n)&&n>=0&&n<=8)&&(gm||validSkills(skills,giver));
 if(!name||name.length>80||!attrsValid||!skillsValid)redirect(`/campanha/${campaign}?msg=invalid`);
 const info=Object.fromEntries(infoFields.map(k=>[k,text(f,k)]));
 const progress=Object.fromEntries(progressFields.map(k=>[k,text(f,k)]));progress.condicoes=f.getAll("cond").join(", ");
 const weapon=Object.fromEntries(["nome","tipo","descricao","dano","durabilidade"].map(k=>[k,text(f,"w_"+k)]));
 const row={name,sheet:{attributes,skills,info,giver,weapon},...(gm?{progress}:{})};
 const result=id?await db.from("characters").update(row).eq("id",id).eq("campaign_id",campaign):await db.from("characters").insert({...row,campaign_id:campaign,owner_id:user.id});
 if(result.error)console.log("ERRO FICHA:",result.error.message);
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}?msg=${result.error?"failed":"saved"}`);
}
export async function setApproved(f:FormData) {
 const campaign=text(f,"campaign"),id=text(f,"id"),db=await createClient();
 const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:gm}=await db.rpc("has_role",{c:campaign,roles:["owner","master"]});
 if(!gm)redirect(`/campanha/${campaign}`);
 await db.from("characters").update({approved:text(f,"approved")==="true"}).eq("id",id).eq("campaign_id",campaign);
 revalidatePath(`/campanha/${campaign}`);
}

export async function saveFireForceCharacter(f:FormData){
 const campaign=text(f,"campaign"),id=text(f,"id"),name=text(f,"name"),db=await createClient();
 const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member||member.role==="observer")redirect("/painel");
 const gm=member.role==="owner"||member.role==="master";
 if(id){const {data:existing}=await db.from("characters").select("owner_id,campaign_id").eq("id",id).maybeSingle();if(!existing||existing.campaign_id!==campaign||(!gm&&existing.owner_id!==user.id))redirect(`/campanha/${campaign}?msg=forbidden`);}
 const generation=text(f,"generation"),company=text(f,"company");
 if(name.length<2||name.length>80||!["first","second","third","hybrid","none"].includes(generation)||!["1","2","3","4","5","6","7","8","White-Clad","Civil"].includes(company))redirect(`/campanha/${campaign}?msg=invalid`);
 const attributes=Object.fromEntries(["forca","agilidade","resistencia","percepcao","intelecto","controle","presenca"].map(k=>[k,Math.max(0,Math.min(30,Number(f.get(k))||0))]));
 const sheet={universe:"fire-force",generation,company,role:text(f,"role"),manifestation:text(f,"manifestation"),specialty:text(f,"specialty"),adolla:text(f,"adolla"),history:text(f,"history"),attributes,resource:{name:generation==="none"?"Fôlego":"Calor",current:10,max:10},techniques:[]};
 const row={name,sheet,...(gm?{}:{approved:false})};
 const result=id?await db.from("characters").update(row).eq("id",id).eq("campaign_id",campaign):await db.from("characters").insert({...row,campaign_id:campaign,owner_id:user.id});
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}?msg=${result.error?"failed":"saved"}`);
}
