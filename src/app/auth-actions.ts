"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
const text=(f:FormData,k:string)=>String(f.get(k)??"").trim();
function registrationError(message:string) {
 const m=message.toLowerCase();
 if(m.includes("over_email_send_rate_limit")||m.includes("email rate limit")||m.includes("too many requests"))return "limite";
 if(m.includes("invalid invite")||m.includes("invite"))return "convite";
 if(m.includes("already registered")||m.includes("already been registered")||m.includes("user already"))return "existe";
 if(m.includes("password")&&(m.includes("weak")||m.includes("short")||m.includes("least")))return "senha";
 if(m.includes("email")&&(m.includes("invalid")||m.includes("valid")))return "email";
 return "cadastro";
}
export async function login(f:FormData) {
 const email=text(f,"email"),password=String(f.get("password")??"");
 if(!email||!password)redirect("/entrar?erro=login");
 const db=await createClient();
 const {error}=await db.auth.signInWithPassword({email,password});
 if(error) {
  const code=(error as {code?:string}).code??"";
  if(code==="email_not_confirmed"||error.message.toLowerCase().includes("email not confirmed"))redirect("/entrar?erro=nao-confirmado");
  if(code==="invalid_credentials"||error.message.toLowerCase().includes("invalid login credentials"))redirect("/entrar?erro=login");
  if(code==="too_many_requests"||error.message.toLowerCase().includes("rate limit"))redirect("/entrar?erro=limite-login");
  redirect("/entrar?erro=login");
 }
 revalidatePath("/", "layout");
 redirect("/painel");
}
export async function register(f:FormData) {
 const email=text(f,"email"),password=String(f.get("password")??""),invite=text(f,"invite");
 if(!email||!/^\S+@\S+\.\S+$/.test(email))redirect("/entrar?erro=email");
 if(password.length<8)redirect("/entrar?erro=senha");
 if(!invite)redirect("/entrar?erro=convite");
 const db=await createClient();
 const {data,error}=await db.auth.signUp({email,password,options:{data:{invite}}});
 if(error)redirect(`/entrar?erro=${registrationError(error.message)}`);
 if(data.session) {
  revalidatePath("/", "layout");
  redirect("/painel");
 }
 redirect("/entrar?erro=confirme");
}
export async function logout() {
 await(await createClient()).auth.signOut();
 revalidatePath("/", "layout");
 redirect("/entrar");
}
export async function createInvite() {
 await(await createClient()).from("invitations").insert({});
 revalidatePath("/painel");
}
export async function revokeInvite(f:FormData) {
 await(await createClient()).from("invitations").delete().eq("code",text(f,"code"));
 revalidatePath("/painel");
}
