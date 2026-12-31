"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function setMemberRole(f:FormData) {
 const campaign=String(f.get("campaign")??""), user=String(f.get("user")??""), role=String(f.get("role")??"");
 if(!["master","player","observer"].includes(role)) redirect(`/campanha/${campaign}/configurar?msg=invalidRole`);
 const db=await createClient(); const {error}=await db.rpc("set_campaign_member_role",{c:campaign,target:user,new_role:role});
 revalidatePath(`/campanha/${campaign}/membros`); revalidatePath(`/campanha/${campaign}/configurar`);
 redirect(`/campanha/${campaign}/configurar?msg=${error?"roleFailed":"roleSaved"}`);
}
