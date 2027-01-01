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
export async function reviewCampaignJoinRequest(form:FormData){
 const db=await requireAdmin();
 const request=value(form,"request"),decision=value(form,"decision");
 if(!request||!["approved","rejected"].includes(decision))redirect("/administracao?erro=solicitacao");
 const {error}=await db.rpc("admin_review_campaign_request",{request_id:request,decision});
 revalidatePath("/administracao");revalidatePath("/painel");
 redirect(error?"/administracao?erro=solicitacao":`/administracao?ok=${decision==="approved"?"join-approved":"join-rejected"}`);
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

export async function changeAccountRole(form:FormData){
 const db=await requireAdmin();
 const target=value(form,"user"),role=value(form,"role");
 if(!target||!["master","player"].includes(role))redirect("/administracao?erro=dados");
 const {error}=await db.rpc("admin_set_account_role",{target,new_role:role});
 revalidatePath("/administracao");revalidatePath("/painel");
 redirect(error?"/administracao?erro=papel":"/administracao?ok=account-role");
}

export async function setAccountSuspension(form:FormData){
 const db=await requireAdmin();
 const target=value(form,"user"),suspend=value(form,"suspend")==="true";
 if(!target)redirect("/administracao?erro=dados");
 const {error}=await db.rpc("admin_set_user_ban",{target,should_ban:suspend});
 revalidatePath("/administracao");revalidatePath("/painel");
 redirect(error?"/administracao?erro=suspensao":`/administracao?ok=${suspend?"suspended":"reactivated"}`);
}
