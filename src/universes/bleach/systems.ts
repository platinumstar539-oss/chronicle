import type { BleachOrigin } from "./rules";

export type BleachPowerDraft = {
  name: string;
  concept: string;
  effect: string;
  action: "principal" | "rapida" | "movimento" | "reacao";
  cost: number;
  range: string;
  duration: string;
  limitation: string;
  origin: BleachOrigin | "any";
};

export type BleachPowerValidation = { ok: true; power: BleachPowerDraft } | { ok: false; errors: string[] };

export function validateBleachPower(input: BleachPowerDraft): BleachPowerValidation {
  const errors: string[] = [];
  if (input.name.trim().length < 2 || input.name.length > 60) errors.push("Nome deve ter entre 2 e 60 caracteres.");
  if (!["principal", "rapida", "movimento", "reacao"].includes(input.action)) errors.push("Tipo de ação inválido.");
  if (!["any", "shinigami", "quincy", "hollow", "human"].includes(input.origin)) errors.push("Origem inválida.");
  if (input.concept.trim().length < 10 || input.concept.length > 500) errors.push("Descreva o conceito em 10 a 500 caracteres.");
  if (input.effect.trim().length < 10 || input.effect.length > 700) errors.push("Descreva o efeito em 10 a 700 caracteres.");
  if (!Number.isInteger(input.cost) || input.cost < 0 || input.cost > 20) errors.push("Custo deve ser um número inteiro entre 0 e 20.");
  if (!input.range.trim() || input.range.length > 120) errors.push("Informe alcance ou condição de alcance (até 120 caracteres).");
  if (!input.duration.trim() || input.duration.length > 120) errors.push("Informe duração (até 120 caracteres).");
  if (input.limitation.trim().length < 8 || input.limitation.length > 400) errors.push("Toda habilidade precisa de uma limitação explícita (8 a 400 caracteres).");
  return errors.length ? { ok: false, errors } : { ok: true, power: { ...input, name: input.name.trim(), concept: input.concept.trim(), effect: input.effect.trim(), range: input.range.trim(), duration: input.duration.trim(), limitation: input.limitation.trim() } };
}

export type BleachMilestone = "shikai" | "bankai" | "schrift" | "vollstandig" | "adjuchas" | "vastolorde" | "arrancar" | "resurreccion" | "fullbring-control" | "fullbring-mastery" | "vizard-mask" | "vizard-mastery";

export const BLEACH_MILESTONES: Record<BleachMilestone, { label: string; origin: BleachOrigin[]; minLevel: number; requirement: string }> = {
  shikai: { label: "Shikai", origin: ["shinigami"], minLevel: 3, requirement: "Treinamento e comunicação real com o espírito da Zanpakutō." },
  bankai: { label: "Bankai", origin: ["shinigami"], minLevel: 8, requirement: "Materializar e subjugar/compreender o espírito; arco narrativo próprio." },
  schrift: { label: "Schrift", origin: ["quincy"], minLevel: 5, requirement: "Concessão narrativa por fonte apropriada; não é escolha livre." },
  vollstandig: { label: "Vollständig", origin: ["quincy"], minLevel: 8, requirement: "Domínio Quincy e evento de evolução aprovado." },
  adjuchas: { label: "Adjuchas", origin: ["hollow"], minLevel: 4, requirement: "Sobreviver à evolução Menos e preservar identidade individual." },
  vastolorde: { label: "Vasto Lorde", origin: ["hollow"], minLevel: 8, requirement: "Evolução excepcional, rara e comprovada em campanha." },
  arrancar: { label: "Arrancar", origin: ["hollow"], minLevel: 5, requirement: "Ruptura da máscara e mudança de condição aprovada pelo Mestre." },
  resurreccion: { label: "Resurrección", origin: ["hollow"], minLevel: 6, requirement: "Ser Arrancar e despertar a liberação pessoal." },
  "fullbring-control": { label: "Controle de Fullbring", origin: ["human"], minLevel: 3, requirement: "Dominar a manifestação ligada ao objeto de vínculo." },
  "fullbring-mastery": { label: "Domínio de Fullbring", origin: ["human"], minLevel: 7, requirement: "Demonstrar aplicações consistentes e limites claros." },
  "vizard-mask": { label: "Máscara Vizard", origin: ["shinigami"], minLevel: 4, requirement: "Hollowficação vivida na história e sobrevivência ao processo." },
  "vizard-mastery": { label: "Domínio Vizard", origin: ["shinigami"], minLevel: 7, requirement: "Controle estável da máscara e das técnicas Hollow." },
};

export function canRequestBleachMilestone(origin: BleachOrigin, level: number, milestone: BleachMilestone) {
  const rule = BLEACH_MILESTONES[milestone];
  return rule.origin.includes(origin) && level >= rule.minLevel;
}

export type BleachCombatEffect = {
  kind: "attack" | "defense" | "heal" | "control" | "movement" | "utility";
  damage?: number;
  healing?: number;
  defenseBonus?: number;
  condition?: string;
  movementMeters?: number;
  description: string;
};

export function resolveBleachCombatEffect(input: {
  kind: BleachCombatEffect["kind"];
  roll: number;
  attribute: number;
  skill?: number;
  defense?: number;
  baseDamage?: number;
  baseHealing?: number;
  defenseBonus?: number;
  condition?: string;
  movementMeters?: number;
  description: string;
}) {
  const total = input.roll + input.attribute + (input.skill ?? 0);
  const success = input.kind === "attack" ? total >= (input.defense ?? 10) : total >= 10;
  const margin = success && input.kind === "attack" ? Math.max(0, total - (input.defense ?? 10)) : 0;
  const damage = success && input.kind === "attack" ? Math.max(0, (input.baseDamage ?? 0) + Math.floor(margin / 5)) : 0;
  return {
    total,
    success,
    damage,
    healing: success && input.kind === "heal" ? Math.max(0, input.baseHealing ?? 0) : 0,
    defenseBonus: success && input.kind === "defense" ? Math.max(0, input.defenseBonus ?? 0) : 0,
    condition: success && input.kind === "control" ? input.condition : undefined,
    movementMeters: success && input.kind === "movement" ? Math.max(0, input.movementMeters ?? 0) : 0,
    description: input.description,
  };
}
