import {
  BLEACH_ADVANCEMENT,
  BLEACH_RACIAL_TRAIT_BY_ORIGIN,
  BLEACH_TECHNIQUES,
  type BleachOrigin,
} from "./rules";
import { resolveBleachCombatEffect } from "./systems";

export type BleachCondition = "fullbringer" | "vizard" | "arrancar";
export type BleachResourceState = { name: string; current: number; max: number };
export type BleachCombatState = {
  origin: BleachOrigin;
  condition?: BleachCondition | "";
  attributes: Record<string, number>;
  skills?: Record<string, number>;
  resource: BleachResourceState;
  level: number;
  xp: number;
  activeForms?: string[];
  formDurations?: Record<string, number>;
  conditions?: string[];
  unlockedForms?: string[];
};
export type BleachActionResult =
  | { ok: true; state: BleachCombatState; message: string; roll?: { total: number; success: boolean } }
  | { ok: false; state: BleachCombatState; message: string };

const RESOURCE_BY_ORIGIN: Record<BleachOrigin, { name: string; key: string }> = {
  shinigami: { name: "Reiryoku", key: "controleEspiritual" },
  quincy: { name: "Reishi", key: "percepcao" },
  human: { name: "Foco", key: "intelecto" },
  hollow: { name: "Instinto", key: "resistencia" },
};

const TECHNIQUE_RULES: Record<string, { origins: BleachOrigin[]; conditions?: BleachCondition[]; cost: number; action: string; attribute: string; skill?: string; bonus?: number; defense?: number; duration?: number; unlock?: number }> = {
  "basic-zanjutsu": { origins: ["shinigami"], cost: 0, action: "principal", attribute: "forca", skill: "zanjutsu" },
  "shikai-release": { origins: ["shinigami"], cost: 3, action: "rapida", attribute: "controleEspiritual", unlock: 3, duration: 99 },
  "bankai-release": { origins: ["shinigami"], cost: 6, action: "rapida", attribute: "controleEspiritual", unlock: 8, duration: 99 },
  "vollstandig-release": { origins: ["quincy"], cost: 6, action: "rapida", attribute: "percepcao", unlock: 8, duration: 99 },
  shunpo: { origins: ["shinigami"], cost: 2, action: "movimento", attribute: "agilidade", skill: "hoho", bonus: 2 },
  "hado-basic": { origins: ["shinigami"], cost: 2, action: "principal", attribute: "controleEspiritual", skill: "kido" },
  bakudo: { origins: ["shinigami"], cost: 3, action: "principal", attribute: "controleEspiritual", skill: "kido", bonus: 2 },
  "spirit-arrow": { origins: ["quincy"], cost: 1, action: "principal", attribute: "percepcao", skill: "pontaria" },
  "reishi-construct": { origins: ["quincy"], cost: 3, action: "principal", attribute: "percepcao", skill: "reishi" },
  hirenkyaku: { origins: ["quincy"], cost: 2, action: "movimento", attribute: "agilidade", skill: "reishi", bonus: 2 },
  "blut-vene": { origins: ["quincy"], cost: 2, action: "rapida", attribute: "resistencia", defense: 2 },
  "blut-arterie": { origins: ["quincy"], cost: 2, action: "rapida", attribute: "forca", bonus: 2 },
  focus: { origins: ["human"], cost: 1, action: "rapida", attribute: "intelecto", bonus: 2 },
  "spirit-awareness": { origins: ["human"], cost: 0, action: "livre", attribute: "percepcao", skill: "percepcaoEspiritual" },
  improvised: { origins: ["human"], cost: 1, action: "principal", attribute: "intelecto" },
  cero: { origins: ["hollow"], cost: 3, action: "principal", attribute: "presenca" },
  sonido: { origins: ["hollow"], cost: 2, action: "movimento", attribute: "agilidade", bonus: 2 },
  hierro: { origins: ["hollow"], cost: 2, action: "rapida", attribute: "resistencia", defense: 2 },
  regeneration: { origins: ["hollow"], cost: 3, action: "principal", attribute: "resistencia" },
  resurreccion: { origins: ["hollow"], conditions: ["arrancar"], cost: 5, action: "rapida", attribute: "controleEspiritual", unlock: 6 },
  "fullbring-manifest": { origins: ["human"], conditions: ["fullbringer"], cost: 2, action: "rapida", attribute: "controleEspiritual", unlock: 2 },
  "fullbring-guard": { origins: ["human"], conditions: ["fullbringer"], cost: 2, action: "reacao", attribute: "resistencia" },
  "fullbring-technique": { origins: ["human"], conditions: ["fullbringer"], cost: 3, action: "principal", attribute: "controleEspiritual" },
  mask: { origins: ["shinigami"], conditions: ["vizard"], cost: 3, action: "rapida", attribute: "controleEspiritual", unlock: 4, duration: 3 },
  "hollow-cero": { origins: ["shinigami"], conditions: ["vizard"], cost: 3, action: "principal", attribute: "presenca", unlock: 4 },
};

export function resourceMaximum(origin: BleachOrigin, attributes: Record<string, number>, level: number): number {
  const key = RESOURCE_BY_ORIGIN[origin].key;
  return Math.max(1, 10 + (attributes[key] ?? 0) * 3 + Math.max(1, level));
}

export function normalizeBleachResource(origin: BleachOrigin, attributes: Record<string, number>, level: number, current: number): BleachResourceState {
  const max = resourceMaximum(origin, attributes, level);
  return { name: RESOURCE_BY_ORIGIN[origin].name, max, current: Math.max(0, Math.min(max, Math.trunc(current))) };
}

export function createBleachCombatState(input: Omit<BleachCombatState, "resource"> & { resourceCurrent?: number }): BleachCombatState {
  const { resourceCurrent = 10, ...rest } = input;
  return { ...rest, resource: normalizeBleachResource(input.origin, input.attributes, input.level, resourceCurrent), activeForms: input.activeForms ?? [], formDurations: input.formDurations ?? {}, conditions: input.conditions ?? [] };
}

export function availableBleachTechniques(state: BleachCombatState) {
  return Object.values(BLEACH_TECHNIQUES).flat().filter((technique) => {
    const rule = TECHNIQUE_RULES[technique.id];
    const requiredForm: Record<string, string> = {
      "shikai-release": "shikai", "bankai-release": "bankai",
      "vollstandig-release": "vollstandig", mask: "vizard-mask",
      resurreccion: "resurreccion",
    };
    const required = requiredForm[technique.id];
    const formUnlocked = !required || state.unlockedForms?.includes(required);
    return !!rule && !!formUnlocked && rule.origins.includes(state.origin) && (!rule.conditions || (!!state.condition && rule.conditions.includes(state.condition))) && (!rule.unlock || state.level >= rule.unlock);
  });
}

export function advanceBleachRound(state: BleachCombatState): BleachCombatState {
  const durations = { ...(state.formDurations ?? {}) };
  const activeForms = [...(state.activeForms ?? [])];
  const conditions = [...(state.conditions ?? [])];
  for (const [form, remaining] of Object.entries(durations)) {
    const next = remaining - 1;
    if (next <= 0) {
      delete durations[form];
      const index = activeForms.indexOf(form);
      if (index >= 0) activeForms.splice(index, 1);
      if (form === "vizard-mask" && !conditions.includes("Exausto")) conditions.push("Exausto");
    } else durations[form] = next;
  }
  return { ...state, activeForms, formDurations: durations, conditions };
}

export function recoverBleachResource(state: BleachCombatState, amount: number): BleachCombatState {
  const gain = Number.isFinite(amount) ? Math.max(0, Math.trunc(amount)) : 0;
  return { ...state, resource: { ...state.resource, current: Math.min(state.resource.max, state.resource.current + gain) } };
}

export function rollBleachCheck(state: BleachCombatState, attribute: string, skill?: string, die = 10, difficulty = 15) {
  const safeDie = Math.max(1, Math.min(100, Math.trunc(die)));
  const natural = Math.floor(Math.random() * safeDie) + 1;
  const total = natural + (state.attributes[attribute] ?? 0) + (skill ? (state.skills?.[skill] ?? 0) : 0);
  return { natural, total, success: total >= difficulty };
}

export function useBleachTechnique(state: BleachCombatState, techniqueId: string, difficulty = 15): BleachActionResult {
  const rule = TECHNIQUE_RULES[techniqueId];
  const publicTechnique = Object.values(BLEACH_TECHNIQUES).flat().find((t) => t.id === techniqueId);
  if (!rule || !publicTechnique) return { ok: false, state, message: "Técnica desconhecida." };
  if (!rule.origins.includes(state.origin)) return { ok: false, state, message: "Esta técnica não pertence à origem do personagem." };
  if (rule.conditions && (!state.condition || !rule.conditions.includes(state.condition))) return { ok: false, state, message: "A condição necessária não está ativa na ficha." };
  if (rule.unlock && state.level < rule.unlock) return { ok: false, state, message: "O personagem ainda não alcançou o marco de progressão desta técnica." };
  if (techniqueId === "shikai-release" && !state.unlockedForms?.includes("shikai")) return { ok: false, state, message: "Shikai ainda não foi aprovado e desbloqueado pelo Mestre." };
  if (techniqueId === "bankai-release" && !state.unlockedForms?.includes("bankai")) return { ok: false, state, message: "Bankai ainda não foi aprovado e desbloqueado pelo Mestre." };
  if (techniqueId === "mask" && !state.unlockedForms?.includes("vizard-mask")) return { ok: false, state, message: "A máscara Vizard ainda não foi aprovada pelo Mestre." };
  if (techniqueId === "resurreccion" && !state.unlockedForms?.includes("resurreccion")) return { ok: false, state, message: "Resurrección ainda não foi aprovada pelo Mestre." };
  if (techniqueId === "vollstandig-release" && !state.unlockedForms?.includes("vollstandig")) return { ok: false, state, message: "Vollständig ainda não foi aprovada pelo Mestre." };
  if (state.resource.current < rule.cost) return { ok: false, state, message: "Recurso insuficiente." };
  if (techniqueId === "blut-vene" && state.activeForms?.includes("blut-arterie")) return { ok: false, state, message: "Blut Vene e Blut Arterie não podem ficar ativos ao mesmo tempo." };
  if (techniqueId === "blut-arterie" && state.activeForms?.includes("blut-vene")) return { ok: false, state, message: "Blut Arterie e Blut Vene não podem ficar ativos ao mesmo tempo." };
  if (techniqueId === "hollow-cero" && !state.activeForms?.includes("vizard-mask")) return { ok: false, state, message: "Cero Vizard exige a máscara ativa." };

  const resource = { ...state.resource, current: state.resource.current - rule.cost };
  let activeForms = [...(state.activeForms ?? [])];
  if (techniqueId === "blut-vene" || techniqueId === "blut-arterie") {
    activeForms = activeForms.filter((x) => x !== "blut-vene" && x !== "blut-arterie");
    activeForms.push(techniqueId);
  }
  const formDurations = { ...(state.formDurations ?? {}) };
  if (techniqueId === "mask") { activeForms.push("vizard-mask"); formDurations["vizard-mask"] = 3; }
  if (techniqueId === "shikai-release") { activeForms = activeForms.filter((x) => x !== "bankai"); activeForms.push("shikai"); formDurations.shikai = 99; }
  if (techniqueId === "bankai-release") { activeForms = activeForms.filter((x) => x !== "shikai"); activeForms.push("bankai"); formDurations.bankai = 99; }
  if (techniqueId === "vollstandig-release") { activeForms.push("vollstandig"); formDurations.vollstandig = 99; }
  if (techniqueId === "resurreccion") activeForms.push("resurreccion");
  if (techniqueId === "fullbring-manifest") activeForms.push("fullbring-manifested");

  const next = { ...state, resource, activeForms, formDurations };
  if (techniqueId === "regeneration") return { ok: true, state: next, message: "Técnica ativada. Recupere Vitalidade em 1d6 + Resistência (rolagem feita pelo mestre)." };
  if (techniqueId === "fullbring-guard") return { ok: true, state: next, message: "Defesa de Fullbring preparada: reduza 1d6 do próximo dano válido." };
  if (techniqueId === "mask") return { ok: true, state: next, message: "Máscara Vizard ativada por até 3 rodadas. Ao terminar, aplique Exaustão." };
  if (techniqueId === "shikai-release") return { ok: true, state: next, message: "Shikai liberado. Aplique o efeito pessoal aprovado na ficha." };
  if (techniqueId === "bankai-release") return { ok: true, state: next, message: "Bankai liberado. Aplique os efeitos e limitações aprovados na ficha." };
  if (techniqueId === "vollstandig-release") return { ok: true, state: next, message: "Vollständig liberada. Aplique os efeitos e limitações aprovados na ficha." };
  if (techniqueId === "reishi-construct") return { ok: true, state: next, message: "Construto de Reishi criado; registre a forma e sua resistência com o Mestre." };
  if (techniqueId === "resurreccion") return { ok: true, state: next, message: "Resurrección ativada. Use os efeitos pessoais aprovados na ficha." };
  if (["blut-vene", "hierro"].includes(techniqueId)) return { ok: true, state: next, message: "Defesa ativada; recebe +2 Defesa até o início do próximo turno." };
  if (techniqueId === "blut-arterie") return { ok: true, state: next, message: "Blut Arterie ativado; o próximo ataque Quincy recebe +2 dano." };

  const roll = rollBleachCheck(next, rule.attribute, rule.skill, 20, difficulty);
  return { ok: true, state: next, message: roll.success ? "Teste da técnica bem-sucedido." : "Teste da técnica não alcançou a dificuldade.", roll: { total: roll.total, success: roll.success } };
}

export function awardBleachXp(state: BleachCombatState, amount: number): BleachCombatState {
  const xp = state.xp + Math.max(0, Math.trunc(amount));
  let level = state.level;
  while (level < 10 && xp >= (BLEACH_ADVANCEMENT.find((x) => x.level === level + 1)?.xp ?? Infinity)) level += 1;
  const resource = normalizeBleachResource(state.origin, state.attributes, level, state.resource.current);
  return { ...state, xp, level, resource };
}

export function applyBleachRacialTrait(origin: BleachOrigin, base: Record<string, number>) {
  const trait = BLEACH_RACIAL_TRAIT_BY_ORIGIN[origin];
  return { ...base, [trait.attribute]: (base[trait.attribute] ?? 0) + trait.bonus };
}

export function resolveBleachTechniqueCombat(state: BleachCombatState, techniqueId: string, targetDefense = 10) {
 const map: Record<string,{kind:"attack"|"defense"|"heal"|"control"|"movement";attribute:string;skill?:string;baseDamage?:number;baseHealing?:number;defenseBonus?:number;condition?:string;movementMeters?:number;description:string}> = {
  "basic-zanjutsu":{kind:"attack",attribute:"forca",skill:"zanjutsu",baseDamage:6,description:"Corte de Zanpakutō."},
  "hado-basic":{kind:"attack",attribute:"controleEspiritual",skill:"kido",baseDamage:8,description:"Hadō."},
  bakudo:{kind:"control",attribute:"controleEspiritual",skill:"kido",condition:"Imobilizado",description:"Bakudō: contenção."},
  "spirit-arrow":{kind:"attack",attribute:"percepcao",skill:"pontaria",baseDamage:8,description:"Heilig Pfeil."},
  cero:{kind:"attack",attribute:"presenca",baseDamage:10,description:"Cero."},
  "hollow-cero":{kind:"attack",attribute:"presenca",baseDamage:10,description:"Cero Vizard."},
  regeneration:{kind:"heal",attribute:"resistencia",baseHealing:6,description:"Regeneração Hollow."},
  "fullbring-guard":{kind:"defense",attribute:"resistencia",defenseBonus:6,description:"Defesa do Fullbring."},
  shunpo:{kind:"movement",attribute:"agilidade",skill:"hoho",movementMeters:12,description:"Shunpo."},
  sonido:{kind:"movement",attribute:"agilidade",movementMeters:12,description:"Sonído."},
  hirenkyaku:{kind:"movement",attribute:"agilidade",skill:"reishi",movementMeters:12,description:"Hirenkyaku."},
 };
 const rule=map[techniqueId]; if(!rule) return {ok:false as const,message:"Esta técnica usa efeito narrativo aprovado pelo Mestre."};
 const check=rollBleachCheck(state,rule.attribute,rule.skill,20,rule.kind==="attack"?targetDefense:10);
 const result=resolveBleachCombatEffect({...rule,roll:check.natural,attribute:state.attributes[rule.attribute]??0,skill:rule.skill?state.skills?.[rule.skill]??0:0,defense:targetDefense});
 return {ok:true as const,...result};
}
