"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BLEACH_MILESTONES, type BleachMilestone } from "@/universes/bleach/systems";
const allowed = new Set(Object.keys(BLEACH_MILESTONES));
export async function approveBleachMilestone(form: FormData) {
 const campaign=String(form.get("campaign")??""); const characterId=String(form.get("character")??""); const milestone=String(form.get("milestone")??"") as BleachMilestone;
 if(!campaign||!characterId||!allowed.has(milestone)) redirect("/painel");
 const db=await createClient(); const {data:{user}}=await db.auth.getUser(); if(!user) redirect("/entrar");
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member||!["owner","master"].includes(member.role)) redirect(`/campanha/${campaign}`);
 const {data:character}=await db.from("characters").select("id,sheet").eq("id",characterId).eq("campaign_id",campaign).maybeSingle();
 if(!character) redirect(`/campanha/${campaign}/mestre`);
 const sheet=(character.sheet??{}) as Record<string,any>; if(sheet.system!=="bleach") redirect(`/campanha/${campaign}/mestre`);
 const rule=BLEACH_MILESTONES[milestone]; const level=Number(sheet.progression?.level??1);
 if(!rule.origin.includes(sheet.origin)||level<rule.minLevel) redirect(`/campanha/${campaign}/mestre?msg=milestone-ineligible`);
 const unlocked=new Set<string>(sheet.unlockedForms??[]); unlocked.add(milestone);
 const condition=milestone==="arrancar"?"arrancar":milestone==="vizard-mask"?"vizard":sheet.condition??"";
 const {error}=await db.from("characters").update({sheet:{...sheet,condition,unlockedForms:[...unlocked],milestoneHistory:[...(sheet.milestoneHistory??[]),{id:milestone,label:rule.label,approvedBy:user.id,approvedAt:new Date().toISOString()}]}}).eq("id",characterId).eq("campaign_id",campaign);
 if(error) redirect(`/campanha/${campaign}/mestre?msg=milestone-failed`);
 revalidatePath(`/campanha/${campaign}`); revalidatePath(`/campanha/${campaign}/mestre`); redirect(`/campanha/${campaign}/mestre?msg=milestone-approved`);
}
