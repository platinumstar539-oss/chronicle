"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BLEACH_ATTRIBUTES, BLEACH_RACIAL_TRAIT_BY_ORIGIN, BLEACH_SKILLS, type BleachOrigin } from "@/universes/bleach/rules";
import { applyBleachRacialTrait, normalizeBleachResource, resolveBleachTechniqueCombat, useBleachTechnique } from "@/universes/bleach/engine";
import { validateBleachPower } from "@/universes/bleach/systems";

const str = (f: FormData, key: string) => String(f.get(key) ?? "").trim();
const num = (f: FormData, key: string, fallback = 0) => {
  const value = Number(f.get(key));
  return Number.isFinite(value) ? Math.trunc(value) : fallback;
};

export async function saveBleachCharacter(form: FormData) {
  const campaign = str(form, "campaign");
  const id = str(form, "id");
  const name = str(form, "name");
  const originValue = str(form, "origin");
  const origins: BleachOrigin[] = ["shinigami", "quincy", "human", "hollow"];

  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: member } = await db.from("campaign_members")
    .select("role").eq("campaign_id", campaign).eq("user_id", user.id).maybeSingle();
  if (!member || member.role === "observer") redirect("/painel");
  const isMaster = member.role === "owner" || member.role === "master";

  const { data: campaignRow } = await db.from("campaigns")
    .select("universe_id").eq("id", campaign).maybeSingle();
  if (campaignRow?.universe_id !== "bleach") redirect("/painel");

  let previous: Record<string, any> = {};
  if (id) {
    const { data: existing } = await db.from("characters")
      .select("owner_id,campaign_id,sheet").eq("id", id).maybeSingle();
    if (!existing || existing.campaign_id !== campaign || (!isMaster && existing.owner_id !== user.id)) {
      redirect(`/campanha/${campaign}?msg=forbidden`);
    }
    previous = existing.sheet ?? {};
  }

  if (!origins.includes(originValue as BleachOrigin)) redirect(`/campanha/${campaign}?msg=invalid`);
  const origin = originValue as BleachOrigin;
  const trait = BLEACH_RACIAL_TRAIT_BY_ORIGIN[origin];
  const baseAttributes = Object.fromEntries(BLEACH_ATTRIBUTES.map((key) => [key, num(form, key, 1)])) as Record<string, number>;
  const attributeValues = Object.values(baseAttributes);
  const attributesAreValid = attributeValues.every((value) =>
    Number.isInteger(value) && value >= 0 && value <= (isMaster ? 10 : 5)
  ) && (isMaster || attributeValues.reduce((sum, value) => sum + value, 0) <= 14);

  const skills = Object.fromEntries(BLEACH_SKILLS.map(([key]) => [key, num(form, key, 0)]));
  const skillsAreValid = Object.values(skills).every((value) =>
    Number.isInteger(value) && value >= 0 && value <= (isMaster ? 10 : 5)
  );
  if (!name || name.length > 80 || !attributesAreValid || !skillsAreValid) {
    redirect(`/campanha/${campaign}?msg=invalid`);
  }

  const conditionValue = str(form, "condition");
  const validCondition =
    !conditionValue ||
    (conditionValue === "fullbringer" && origin === "human") ||
    (conditionValue === "vizard" && origin === "shinigami") ||
    (conditionValue === "arrancar" && origin === "hollow");
  if (!validCondition) redirect(`/campanha/${campaign}?msg=invalid`);
  if (!isMaster && ["vizard", "arrancar"].includes(conditionValue) && previous.condition !== conditionValue) {
    redirect(`/campanha/${campaign}?msg=forbidden`);
  }

  const attributes = applyBleachRacialTrait(origin, baseAttributes);
  const level = isMaster
    ? Math.max(1, Math.min(10, num(form, "level", 1)))
    : Math.max(1, Math.min(10, previous.progression?.level ?? 1));
  const xp = isMaster
    ? Math.max(0, num(form, "xp", 0))
    : Math.max(0, previous.progression?.xp ?? 0);
  const resource = normalizeBleachResource(origin, attributes, level, num(form, "resourceCurrent", 10));
  const maskControl = Math.max(0, Math.min(3, num(form, "maskControl", 0)));
  const powerDraft = {
    name: str(form, "customPowerName"), concept: str(form, "customPowerConcept"),
    effect: str(form, "customPowerEffect"), action: str(form, "customPowerAction") as "principal"|"rapida"|"movimento"|"reacao",
    cost: num(form, "customPowerCost", 0), range: str(form, "customPowerRange"),
    duration: str(form, "customPowerDuration"), limitation: str(form, "customPowerLimitation"),
    origin: str(form, "customPowerOrigin") as BleachOrigin|"any",
  };
  const hasPowerDraft = !!(powerDraft.name || powerDraft.concept || powerDraft.effect || powerDraft.range || powerDraft.duration || powerDraft.limitation);
  const powerValidation = hasPowerDraft ? validateBleachPower(powerDraft) : null;
  if (powerValidation && !powerValidation.ok) redirect(`/campanha/${campaign}?msg=power-invalid`);
  const customPowers = [...(previous.customPowers ?? [])];
  if (powerValidation?.ok) customPowers.push({ ...powerValidation.power, id: crypto.randomUUID(), status: isMaster ? "approved" : "pending", createdBy: user.id });

  const submittedPowers = {
    weapon: str(form, "weapon"), personalPower: str(form, "personalPower"),
    techniques: str(form, "techniques"), object: str(form, "object"), maskControl,
    division: str(form, "division"), rank: str(form, "rank"),
    zanpakutoName: str(form, "zanpakutoName"), innerSpirit: str(form, "innerSpirit"),
    releaseCommand: str(form, "releaseCommand"), zanpakutoStage: str(form, "zanpakutoStage"),
    shikai: str(form, "shikai"), bankai: str(form, "bankai"),
    quincyLineage: str(form, "quincyLineage"), blutType: str(form, "blutType"),
    quincyWeapon: str(form, "quincyWeapon"), schrift: str(form, "schrift"), vollstandig: str(form, "vollstandig"),
    hollowClass: str(form, "hollowClass"), hollowMask: str(form, "hollowMask"),
    ceroType: str(form, "ceroType"), resurreccion: str(form, "resurreccion"),
    fullbring: str(form, "fullbring"), vizardLimits: str(form, "vizardLimits"),
  };
  const powers = isMaster ? submittedPowers : {
    ...submittedPowers,
    rank: previous.powers?.rank ?? "unseated",
    zanpakutoStage: previous.powers?.zanpakutoStage ?? "sealed",
    schrift: previous.powers?.schrift ?? "",
    vollstandig: previous.powers?.vollstandig ?? "",
    hollowClass: previous.powers?.hollowClass ?? "common",
    resurreccion: previous.powers?.resurreccion ?? "",
  };

  const sheet = {
    ...previous,
    system: "bleach",
    origin,
    condition: conditionValue,
    baseAttributes,
    attributes,
    skills,
    profile: Object.fromEntries(["age", "appearance", "personality", "history", "affiliation"].map((key) => [key, str(form, key)])),
    resource,
    powers,
    customPowers,
    unlockedForms: isMaster
      ? [...new Set([...(previous.unlockedForms ?? []), ...(powers.zanpakutoStage === "bankai" ? ["shikai", "bankai"] : powers.zanpakutoStage === "shikai" ? ["shikai"] : [])])]
      : (previous.unlockedForms ?? []),
    progression: { level, xp },
    racial: { attribute: trait.attribute, bonus: trait.bonus, passive: trait.passive },
  };

  const result = id
    ? await db.from("characters").update({ name, sheet }).eq("id", id).eq("campaign_id", campaign)
    : await db.from("characters").insert({ name, sheet, campaign_id: campaign, owner_id: user.id });

  if (result.error) console.error("Bleach sheet save:", result.error.message);
  revalidatePath(`/campanha/${campaign}`);
  redirect(`/campanha/${campaign}?msg=${result.error ? "failed" : "saved"}`);
}

export async function activateBleachTechnique(form: FormData) {
  const campaign = str(form, "campaign");
  const characterId = str(form, "character");
  const techniqueId = str(form, "technique");
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: member } = await db.from("campaign_members")
    .select("role").eq("campaign_id", campaign).eq("user_id", user.id).maybeSingle();
  if (!member || member.role === "observer") redirect("/painel");
  const isMaster = member.role === "owner" || member.role === "master";

  const { data: character } = await db.from("characters")
    .select("id,owner_id,campaign_id,sheet")
    .eq("id", characterId).eq("campaign_id", campaign).maybeSingle();
  if (!character || (!isMaster && character.owner_id !== user.id)) {
    redirect(`/campanha/${campaign}?msg=forbidden`);
  }

  const sheet = character.sheet ?? {};
  if (sheet.system !== "bleach" || !["shinigami", "quincy", "human", "hollow"].includes(sheet.origin)) {
    redirect(`/campanha/${campaign}?msg=invalid`);
  }

  const state = {
    origin: sheet.origin,
    condition: sheet.condition ?? "",
    attributes: sheet.attributes ?? {},
    skills: sheet.skills ?? {},
    resource: sheet.resource ?? { name: "Reiryoku", current: 0, max: 0 },
    level: sheet.progression?.level ?? 1,
    xp: sheet.progression?.xp ?? 0,
    activeForms: sheet.activeForms ?? [],
    formDurations: sheet.formDurations ?? {},
    conditions: sheet.conditions ?? [],
    unlockedForms: sheet.unlockedForms ?? [],
  };
  const result = useBleachTechnique(state, techniqueId);
  if (!result.ok) redirect(`/campanha/${campaign}?msg=technique-failed`);

  const combatEffect = resolveBleachTechniqueCombat(result.state, techniqueId);
  const updatedSheet = {
    ...sheet,
    resource: result.state.resource,
    activeForms: result.state.activeForms,
    formDurations: result.state.formDurations,
    conditions: result.state.conditions,
    lastTechnique: { id: techniqueId, usedAt: new Date().toISOString(), message: result.message },
    lastCombatEffect: combatEffect.ok ? combatEffect : null,
  };
  const { error } = await db.from("characters").update({ sheet: updatedSheet })
    .eq("id", characterId).eq("campaign_id", campaign);
  if (error) {
    console.error("Bleach technique:", error.message);
    redirect(`/campanha/${campaign}?msg=failed`);
  }
  revalidatePath(`/campanha/${campaign}`);
  redirect(`/campanha/${campaign}?msg=technique-used`);
}
