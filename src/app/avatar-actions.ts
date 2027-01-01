"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { NATIONS,ATTRIBUTES,SKILLS,validAttributes,validSkills,type Nation,type Attributes,type Skills } from "@/universes/avatar/rules";
const str=(f:FormData,k:string)=>String(f.get(k)??"").trim();
const num=(f:FormData,k:string)=>Number(f.get(k)??0);
export async function saveAvatarCharacter(f:FormData){
 const campaign=str(f,"campaign"),id=str(f,"id"),name=str(f,"name"),db=await createClient();
 const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member||member.role==="observer")redirect("/painel");
 const gm=member.role==="owner"||member.role==="master";
 let previous:Record<string,any>={};
 if(id){const {data:old}=await db.from("characters").select("owner_id,campaign_id,sheet").eq("id",id).maybeSingle();if(!old||old.campaign_id!==campaign||(!gm&&old.owner_id!==user.id))redirect(`/campanha/${campaign}?msg=forbidden`);previous=old.sheet??{};}
 const nation=str(f,"nation") as Nation;
 const attributes=Object.fromEntries(ATTRIBUTES.map(k=>[k,num(f,k)])) as Attributes;
 const skills=Object.fromEntries(SKILLS.map(k=>[k,num(f,k)])) as Skills;
 const validNation=(NATIONS as readonly string[]).includes(nation);
 const valid=gm?Object.values(attributes).every(v=>Number.isInteger(v)&&v>=0&&v<=8)&&Object.values(skills).every(v=>Number.isInteger(v)&&v>=0&&v<=10):validAttributes(attributes)&&validSkills(skills);
 if(!name||name.length>80||!validNation||!valid||str(f,"bending").length>80)redirect(`/campanha/${campaign}?msg=invalid`);
 const path=str(f,"path")||"bender";
 if(path!=="bender"&&path!=="non_bender")redirect(`/campanha/${campaign}?msg=invalid`);
 const bending=path==="non_bender"?"Não dobrador":str(f,"bending");
 const unlocked=gm?str(f,"unlocked").split(",").map(x=>x.trim()).filter(Boolean).slice(0,20):(previous.unlocked??[]);
 const sheet={...previous,path,nation,bending,unlocked,avatarState:gm?str(f,"avatarState")==="true":(previous.avatarState??false),attributes,skills,profile:{age:str(f,"age"),origin:str(f,"origin"),appearance:str(f,"appearance"),personality:str(f,"personality"),history:str(f,"history"),goal:str(f,"goal")},level:gm?Math.max(1,num(f,"level")||1):(previous.level??1),xp:gm?Math.max(0,num(f,"xp")):(previous.xp??0),techniques:str(f,"techniques"),specialization:str(f,"specialization"),notes:str(f,"notes")};
 const row={name,sheet};
 const result=id?await db.from("characters").update(row).eq("id",id).eq("campaign_id",campaign):await db.from("characters").insert({...row,campaign_id:campaign,owner_id:user.id});
 revalidatePath(`/campanha/${campaign}`);redirect(`/campanha/${campaign}?msg=${result.error?"failed":"saved"}`);
}
