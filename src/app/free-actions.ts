"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
const text=(f:FormData,k:string)=>String(f.get(k)??"").trim();
export async function saveFreeSheet(f:FormData) {
 const db=await createClient(),id=text(f,"id"),campaign=text(f,"campaign"),name=text(f,"name"),body=text(f,"text");
 const {data:{user}}=await db.auth.getUser();
 if(!user)redirect("/entrar");
 if(!campaign||!name||name.length>80||body.length>20000)redirect(`/campanha/${campaign}?msg=invalid`);
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member||member.role==="observer")redirect("/painel");
 const gm=member.role==="owner"||member.role==="master";
 if(id) {
  const {data:existing}=await db.from("characters").select("owner_id,campaign_id").eq("id",id).maybeSingle();
  if(!existing||existing.campaign_id!==campaign||(!gm&&existing.owner_id!==user.id))redirect(`/campanha/${campaign}?msg=forbidden`);
 }
 const row={name,sheet:{text:body}};
 const result=id?await db.from("characters").update(row).eq("id",id).eq("campaign_id",campaign):await db.from("characters").insert({...row,campaign_id:campaign,owner_id:user.id});
 if(result.error)redirect(`/campanha/${campaign}?msg=failed`);
 revalidatePath(`/campanha/${campaign}`);
 redirect(`/campanha/${campaign}?msg=saved`);
}
