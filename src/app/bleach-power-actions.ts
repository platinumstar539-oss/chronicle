"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function reviewBleachCustomPower(form:FormData){
 const campaign=String(form.get("campaign")??""); const characterId=String(form.get("character")??""); const powerId=String(form.get("power")??""); const decision=String(form.get("decision")??"");
 if(!campaign||!characterId||!powerId||!["approved","rejected"].includes(decision))redirect("/painel");
 const db=await createClient(); const {data:{user}}=await db.auth.getUser(); if(!user)redirect("/entrar");
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member||!["owner","master"].includes(member.role))redirect(`/campanha/${campaign}`);
 const {data:character}=await db.from("characters").select("sheet").eq("id",characterId).eq("campaign_id",campaign).maybeSingle(); if(!character)redirect(`/campanha/${campaign}/mestre`);
 const sheet=(character.sheet??{}) as Record<string,any>; if(sheet.system!=="bleach")redirect(`/campanha/${campaign}/mestre`);
 const customPowers=(sheet.customPowers??[]).map((power:any)=>power.id===powerId?{...power,status:decision,reviewedBy:user.id,reviewedAt:new Date().toISOString()}:power);
 const {error}=await db.from("characters").update({sheet:{...sheet,customPowers}}).eq("id",characterId).eq("campaign_id",campaign);
 if(error)redirect(`/campanha/${campaign}/mestre?msg=power-review-failed`);
 revalidatePath(`/campanha/${campaign}`); revalidatePath(`/campanha/${campaign}/mestre`); redirect(`/campanha/${campaign}/mestre?msg=power-reviewed`);
}
