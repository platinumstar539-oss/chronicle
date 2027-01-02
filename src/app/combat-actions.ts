"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { initiative, resources } from "@/universes/gachiakuta/rules";
import { resources as hunterResources } from "@/universes/solo-leveling/rules";
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const num = (f: FormData, k: string) => Math.trunc(Number(f.get(k))) || 0;
const d20 = () => 1 + Math.floor(Math.random() * 20);
const done = (f: FormData, page: string, error?: { message: string } | null) => {
  if (error) console.log("ERRO COMBATE:", error.message);
  revalidatePath(`/campanha/${text(f, "campaign")}/${page}`);
};
export async function addCharacter(f: FormData) {
  const db = await createClient();
  const campaign=text(f,"campaign");
  const {data:world}=await db.from("campaigns").select("universe_id").eq("id",campaign).maybeSingle();
  const { data: c } = await db.from("characters").select("name,sheet").eq("id", text(f, "character")).eq("campaign_id",campaign).single();
  if (!c) return;
  const a=c.sheet.attributes??{};
  const hunter=world?.universe_id==="solo-leveling";
  const hp=hunter?hunterResources({forca:a.forca??2,agilidade:a.agilidade??2,vitalidade:a.vitalidade??2,inteligencia:a.inteligencia??2,percepcao:a.percepcao??2},c.sheet.level??1).pv:resources(a).vitalidade;
  const init=hunter?d20()+(a.agilidade??0)+(a.percepcao??0):initiative(d20(),a);
  done(f,"combate",(await db.from("combatants").insert({campaign_id:campaign,name:c.name,hp,max_hp:hp,initiative:init})).error);
}
export async function addEnemy(f: FormData) {
  const hp = Math.max(1, Math.round(num(f, "base") * Number(f.get("multiplier"))));
  done(f, "combate", (await (await createClient()).from("combatants").insert({ campaign_id: text(f, "campaign"), name: text(f, "name"), hp, max_hp: hp, defense: num(f, "defense"), initiative: d20() + num(f, "bonus") })).error);
}
export async function updateCombatant(f: FormData) {
  const db = await createClient(), id = text(f, "id");
  if (text(f, "do") === "remove") return done(f, "combate", (await db.from("combatants").delete().eq("id", id)).error);
  const { data: c } = await db.from("combatants").select("hp,max_hp").eq("id", id).single();
  if (!c) return;
  const change = num(f, "amount") * (text(f, "do") === "damage" ? -1 : text(f, "do") === "heal" ? 1 : 0);
  done(f, "combate", (await db.from("combatants").update({ hp: Math.min(c.max_hp, Math.max(0, c.hp + change)), conditions: text(f, "conditions") }).eq("id", id)).error);
}
export async function nextTurn(f: FormData) {
  const db = await createClient(), campaign_id = text(f, "campaign");
  const { data: list } = await db.from("combatants").select("id,turn").eq("campaign_id", campaign_id).order("initiative", { ascending: false }).order("id");
  if (!list?.length) return;
  const current = list.findIndex((c) => c.turn), next = (current + 1) % list.length;
  const { data: state } = await db.from("combat_state").select("round").eq("campaign_id", campaign_id).maybeSingle();
  await db.from("combat_state").upsert({ campaign_id, round: current >= 0 && next === 0 ? (state?.round ?? 1) + 1 : (state?.round ?? 1) });
  await db.from("combatants").update({ turn: false }).eq("campaign_id", campaign_id);
  done(f, "combate", (await db.from("combatants").update({ turn: true }).eq("id", list[next].id)).error);
}
export async function endCombat(f: FormData) {
  const db = await createClient(), id = text(f, "campaign");
  await db.from("combat_state").delete().eq("campaign_id", id);
  done(f, "combate", (await db.from("combatants").delete().eq("campaign_id", id)).error);
}
export async function sendMessage(f: FormData) {
  done(f, "chat", (await (await createClient()).from("messages").insert({ campaign_id: text(f, "campaign"), body: text(f, "body"), channel: text(f, "channel") || "geral" })).error);
}
