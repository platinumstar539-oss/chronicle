"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
export async function saveFreeSheet(f: FormData) {
  const db = await createClient(), id = text(f, "id"), campaign = text(f, "campaign");
  const row = { name: text(f, "name"), sheet: { text: text(f, "text") } };
  const { error } = id ? await db.from("characters").update(row).eq("id", id) : await db.from("characters").insert({ ...row, campaign_id: campaign });
  if (error) console.log("ERRO FICHA:", error.message);
  revalidatePath(`/campanha/${campaign}`);
}
