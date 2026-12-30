"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { themes } from "@/universes/themes";
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const done = (f: FormData, error?: { message: string } | null) => { if (error) console.log("ERRO:", error.message); revalidatePath(`/campanha/${text(f, "campaign")}`, "layout"); };
export async function deleteSheet(f: FormData) {
  done(f, (await (await createClient()).from("characters").delete().eq("id", text(f, "id"))).error);
}
export async function updateCampaign(f: FormData) {
  const theme = text(f, "theme");
  done(f, (await (await createClient()).from("campaigns").update({ name: text(f, "name"), theme: theme in themes ? theme : "vermelho" }).eq("id", text(f, "campaign"))).error);
}
export async function removeMember(f: FormData) {
  done(f, (await (await createClient()).from("campaign_members").delete().eq("campaign_id", text(f, "campaign")).eq("user_id", text(f, "user"))).error);
}
export async function deleteCampaign(f: FormData) {
  const { error } = await (await createClient()).from("campaigns").delete().eq("id", text(f, "campaign"));
  if (error) console.log("ERRO:", error.message);
  redirect("/painel");
}
