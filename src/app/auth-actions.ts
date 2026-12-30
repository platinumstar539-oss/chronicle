"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
export async function login(f: FormData) {
  const db = await createClient();
  const { error } = await db.auth.signInWithPassword({ email: text(f, "email"), password: String(f.get("password")) });
  if (error) console.log("ERRO LOGIN:", error.message);
  redirect(error ? "/entrar?erro=login" : "/painel");
}
export async function register(f: FormData) {
  const db = await createClient();
  const { data, error } = await db.auth.signUp({ email: text(f, "email"), password: String(f.get("password")),
    options: { data: { invite: text(f, "invite") } } });
  redirect(error ? "/entrar?erro=cadastro" : data.session ? "/painel" : "/entrar?erro=confirme");
}
export async function logout() {
  await (await createClient()).auth.signOut();
  redirect("/entrar");
}
// A permissão é verificada pelo RLS no banco.
export async function createInvite() {
  await (await createClient()).from("invitations").insert({});
  revalidatePath("/painel");
}
export async function revokeInvite(f: FormData) {
  await (await createClient()).from("invitations").delete().eq("code", text(f, "code"));
  revalidatePath("/painel");
}
