import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function requireCampaignManager(id:string){
 const db=await createClient();
 const {data:{user}}=await db.auth.getUser();
 if(!user)redirect("/entrar");
 const {data:allowed}=await db.rpc("has_role",{c:id,roles:["owner","master"]});
 if(!allowed)redirect(`/campanha/${id}`);
 return db;
}
