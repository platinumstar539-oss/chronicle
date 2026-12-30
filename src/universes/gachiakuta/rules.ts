// Regras do usuário (dez/2026).
export const ATTRIBUTES = ["forca","agilidade","resistencia","percepcao","intelecto","presenca"] as const;
export type Attribute = (typeof ATTRIBUTES)[number];
export type Attributes = Record<Attribute, number>;
export const SKILL_KEYS = ["atletismo","acrobacia","luta","pontaria","furtividade","sobrevivencia","percepcaoP","investigacao","intuicao","conhecimento","medicina","tecnologia","persuasao","intimidacao","enganacao","reflexos","iniciativa","controleJinki","improvisacao","manutencao"] as const;
export type Skill = (typeof SKILL_KEYS)[number];
export type Skills = Partial<Record<Skill, number>>;
export const validAttributes = (a: Attributes) => ATTRIBUTES.map((k) => a[k]).sort().join() === "0,1,1,2,2,3";
export function validSkills(s: Skills, giver: boolean) {
  const v = Object.values(s);
  return v.every((n) => Number.isInteger(n) && n >= 0 && n <= 8) && v.reduce((t, n) => t + n, 0) <= (giver ? 20 : 22);
}
export const resources = (a: Attributes) => ({ vitalidade: 15 + a.resistencia * 5, folego: 10 + a.resistencia * 2, tensao: 10 + a.resistencia * 2 });
export const initiative = (d20: number, a: Attributes) => d20 + a.agilidade + a.percepcao;
export function resolveTest(d20: number, modifier: number, difficulty: number) {
  if (d20 === 1) return "falhaCritica";
  if (d20 === 20) return "sucessoCritico";
  const m = d20 + modifier - difficulty;
  return m >= 5 ? "sucessoSuperior" : m >= 0 ? "sucesso" : m <= -5 ? "falhaGrave" : "falha";
}
export const level = (xp: number) => Math.min(10, 1 + Math.floor(Math.max(0, xp) / 5));
