"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { infoFields, progressFields } from "@/universes/gachiakuta/labels";
import { ATTRIBUTES, SKILL_KEYS, validAttributes, validSkills, type Attributes, type Skills } from "@/universes/gachiakuta/rules";
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function createCampaign(f: FormData) {
  const db = await createClient();
  const { data, error } = await db.from("campaigns").insert({ name: text(f, "name"), universe_id: text(f, "universe") === "livre" ? "livre" : "gachiakuta" }).select("id").single();
  if (error) console.log("ERRO CAMPANHA:", error.message);
  redirect(data ? `/campanha/${data.id}` : "/painel");
}
export async function addMember(f: FormData) {
  const id = text(f, "campaign");
  const { data, error } = await (await createClient()).rpc("add_member", { c: id, member_email: text(f, "email") });
  if (error) console.log("ERRO JOGADOR:", error.message);
  redirect(`/campanha/${id}?msg=${data ? "added" : "noAccount"}`);
}
export async function saveCharacter(f: FormData) {
  const campaign = text(f, "campaign"), id = text(f, "id"), name = text(f, "name");
  const attributes = Object.fromEntries(ATTRIBUTES.map((k) => [k, Number(f.get(k))])) as Attributes;
  const skills = Object.fromEntries(SKILL_KEYS.map((k) => [k, Number(f.get(k) ?? 0)])) as Skills;
  const giver = f.get("giver") === "on";
  const db = await createClient();
  const { data: gm } = await db.rpc("has_role", { c: campaign, roles: ["owner", "master"] });
  // O mestre pode evoluir a ficha além das regras de criação.
  const valid = gm ? Object.values(attributes).every((n) => n >= 0 && n <= 4) : validAttributes(attributes) && validSkills(skills, giver);
  if (!name || !valid) redirect(`/campanha/${campaign}?msg=invalid`);
  const info = Object.fromEntries(infoFields.map((k) => [k, text(f, k)]));
  const progress = Object.fromEntries(progressFields.map((k) => [k, text(f, k)]));
  progress.condicoes = f.getAll("cond").join(", ");
  const weapon = Object.fromEntries(["nome", "tipo", "descricao", "dano", "durabilidade"].map((k) => [k, text(f, "w_" + k)]));
  const row = { name, sheet: { attributes, skills, info, giver, weapon }, ...(gm ? { progress } : {}) };
  const { error } = id ? await db.from("characters").update(row).eq("id", id) : await db.from("characters").insert({ ...row, campaign_id: campaign });
  if (error) console.log("ERRO FICHA:", error.message);
  redirect(`/campanha/${campaign}?msg=${error ? "failed" : "saved"}`);
}
export async function setApproved(f: FormData) {
  await (await createClient()).from("characters").update({ approved: text(f, "approved") === "true" }).eq("id", text(f, "id"));
  revalidatePath(`/campanha/${text(f, "campaign")}`);
}
