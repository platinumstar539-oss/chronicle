"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function value(form:FormData,key:string){return String(form.get(key)??"").trim();}
async function requireAdmin(){
 const db=await createClient();
 const {data:{user}}=await db.auth.getUser();
 if(!user)redirect("/entrar");
 const {data:admin,error}=await db.rpc("is_admin");
 if(error||!admin)redirect("/painel");
 return db;
}
export async function changeMemberRole(form:FormData){
 const db=await requireAdmin();
 const campaign=value(form,"campaign"),target=value(form,"user"),role=value(form,"role");
 if(!campaign||!target||!["master","player","observer"].includes(role))redirect("/administracao?erro=dados");
 const {error}=await db.rpc("admin_set_member_role",{c:campaign,target,new_role:role});
 revalidatePath("/administracao");revalidatePath("/painel");revalidatePath(`/campanha/${campaign}`);
 redirect(error?"/administracao?erro=permissao":"/administracao?ok=role");
}
export async function removeCampaignMember(form:FormData){
 const db=await requireAdmin();
 const campaign=value(form,"campaign"),target=value(form,"user");
 if(!campaign||!target)redirect("/administracao?erro=dados");
 const {error}=await db.rpc("admin_remove_member",{c:campaign,target});
 revalidatePath("/administracao");revalidatePath("/painel");revalidatePath(`/campanha/${campaign}`);
 redirect(error?"/administracao?erro=remocao":"/administracao?ok=removed");
}
