"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { ATTRIBUTES, SKILL_KEYS } from "@/universes/gachiakuta/rules";
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const done = (path: string, error?: { message: string } | null) => { if (error) console.log("ERRO:", error.message); revalidatePath(path); };
const inv = (f: FormData) => `/campanha/${text(f, "campaign")}/inventario/${text(f, "character")}`;
const bestiary = (f: FormData) => `/campanha/${text(f, "campaign")}/criaturas`;
export async function addItem(f: FormData) {
  done(inv(f), (await (await createClient()).from("items").insert({ character_id: text(f, "character"), name: text(f, "name"), qty: Math.max(0, Math.trunc(Number(f.get("qty"))) || 0), notes: text(f, "notes") })).error);
}
export async function removeItem(f: FormData) {
  done(inv(f), (await (await createClient()).from("items").delete().eq("id", text(f, "id"))).error);
}
// Só o mestre consegue gravar "progress": o banco ignora o resto.
export async function evolve(f: FormData) {
  const db = await createClient();
  const { data: gm } = await db.rpc("has_role", { c: text(f, "campaign"), roles: ["owner", "master"] });
  const { data: c } = await db.from("characters").select("sheet,progress").eq("id", text(f, "character")).single();
  if (!gm || !c) return;
  const sheet = c.sheet, p = { ...c.progress }, what = text(f, "what");
  let points = Number(p.pontos) || 0;
  if (what === "xp") p.xp = String((Number(p.xp) || 0) + (Math.trunc(Number(f.get("xp"))) || 0));
  else if (what === "level") { p.nivel = String((Number(p.nivel) || 1) + 1); points += 2; }
  else if (what === "jinki" && points >= 2) points -= 2;
  else if ((ATTRIBUTES as readonly string[]).includes(what) && points >= 1 && sheet.attributes[what] < 4) { sheet.attributes[what]++; points--; }
  else if ((SKILL_KEYS as readonly string[]).includes(what) && points >= 1 && (sheet.skills[what] ?? 0) < 8) { sheet.skills[what] = (sheet.skills[what] ?? 0) + 1; points--; }
  p.pontos = String(points);
  done(inv(f), (await db.from("characters").update({ sheet, progress: p }).eq("id", text(f, "character"))).error);
}
export async function addCreature(f: FormData) {
  const data = Object.fromEntries(["categoria", "local", "comportamento", "vitalidade", "defesa", "movimento", "ataque", "dano", "habilidades", "resistencias", "fraquezas", "xp", "recompensas"].map((k) => [k, text(f, k)]));
  done(bestiary(f), (await (await createClient()).from("creatures").insert({ campaign_id: text(f, "campaign"), name: text(f, "name"), data, secret: f.has("secret") })).error);
}
export async function creatureAction(f: FormData) {
  const db = await createClient(), id = text(f, "id");
  if (text(f, "do") === "remove") return done(bestiary(f), (await db.from("creatures").delete().eq("id", id)).error);
  const { data: c } = await db.from("creatures").select().eq("id", id).single();
  if (!c) return;
  const mult = ({ Comum: 1, "Reforçado": 1.5, Elite: 2, Chefe: 4, "Chefe maior": 6 } as Record<string, number>)[c.data.categoria] ?? 1;
  const hp = Math.max(1, Math.round((Number(c.data.vitalidade) || 1) * mult));
  done(bestiary(f), (await db.from("combatants").insert({ campaign_id: c.campaign_id, name: c.name, hp, max_hp: hp, defense: Math.trunc(Number(c.data.defesa)) || 10, initiative: 1 + Math.floor(Math.random() * 20) })).error);
}
export async function setMap(f: FormData) {
  done(`/campanha/${text(f, "campaign")}/mesa`, (await (await createClient()).from("campaigns").update({ active_map: text(f, "map") }).eq("id", text(f, "campaign"))).error);
}
