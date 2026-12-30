"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { instrumentFields, masterFields, techniqueFields } from "@/universes/gachiakuta/instrument";
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const pick = (f: FormData, keys: readonly string[]) => Object.fromEntries(keys.map((k) => [k, text(f, k)]));
function back(f: FormData, error: { message: string } | null): never {
  if (error) console.log("ERRO INSTRUMENTO:", error.message);
  redirect(`/campanha/${text(f, "campaign")}/instrumento/${text(f, "character")}?msg=${error ? "failed" : "ok"}`);
}
export async function saveInstrument(f: FormData) {
  const { error } = await (await createClient()).from("vital_instruments")
    .upsert({ character_id: text(f, "character"), data: pick(f, instrumentFields), ...(f.has("wear") ? { gm: pick(f, masterFields) } : {}) });
  back(f, error);
}
export async function saveTechnique(f: FormData) {
  const db = await createClient(), id = text(f, "id");
  const row = { character_id: text(f, "character"), cost: Number(f.get("cost")), data: pick(f, techniqueFields) };
  const { error } = id ? await db.from("techniques").update(row).eq("id", id) : await db.from("techniques").insert(row);
  back(f, error);
}
// O banco ignora a aprovação vinda de quem não é mestre.
export async function approve(f: FormData) {
  const db = await createClient(), approved = text(f, "approved") === "true", id = text(f, "id");
  const { error } = id ? await db.from("techniques").update({ approved }).eq("id", id)
    : await db.from("vital_instruments").update({ approved }).eq("character_id", text(f, "character"));
  back(f, error);
}
