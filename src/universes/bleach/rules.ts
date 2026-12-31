/**
 * Bleach — estrutura inicial de referência para fichas e progressão.
 * Os dados separam conceitos do cânone de trilhas opcionais de jogo.
 * Não representam uma escala universal de poder.
 */

export const BLEACH_ORIGINS = [
  { id: "shinigami", label: "Shinigami", description: "Almas com poderes espirituais que atuam como ceifadores e protetores do equilíbrio entre mundos." },
  { id: "quincy", label: "Quincy", description: "Humanos espiritualmente conscientes que manipulam partículas espirituais (reishi)." },
  { id: "hollow", label: "Hollow", description: "Almas que perderam o coração e se tornaram espíritos predatórios; possuem caminhos evolutivos próprios." },
  { id: "fullbringer", label: "Fullbringer", description: "Humanos capazes de manifestar Fullbring por meio de sua ligação com objetos e matéria." },
  { id: "human", label: "Humano espiritualmente desperto", description: "Humano com percepção ou capacidades espirituais; não equivale automaticamente a uma das origens acima." },
] as const;
export type BleachOrigin = typeof BLEACH_ORIGINS[number]["id"];

/**
 * Benefícios raciais básicos de criação.
 * Fullbringer é uma manifestação/aptidão de humanos, não uma raça separada:
 * personagens Fullbringer recebem o benefício de Humano e usam as regras de Fullbring.
 */
export const BLEACH_RACIAL_TRAITS = [
  {
    origin: "shinigami",
    attribute: "presenca",
    bonus: 1,
    passive: {
      id: "spiritual-pressure",
      name: "Pressão Espiritual",
      description: "Sua presença espiritual pode pressionar seres de poder espiritual claramente inferior. Não causa controle automático nem substitui testes ou decisões do mestre.",
    },
  },
  {
    origin: "quincy",
    attribute: "percepcao",
    bonus: 1,
    passive: {
      id: "reishi-sensing",
      name: "Manipulação de Reishi",
      description: "Percebe e consegue absorver partículas espirituais disponíveis no ambiente para alimentar técnicas Quincy, respeitando os limites e a disponibilidade de Reishi da cena.",
    },
  },
  {
    origin: "human",
    attribute: "intelecto",
    bonus: 1,
    passive: {
      id: "adaptability",
      name: "Adaptabilidade",
      description: "Uma vez por cena, pode receber uma vantagem circunstancial em um teste ligado a compreender, aprender ou se adaptar a uma situação nova, a critério do mestre.",
    },
  },
  {
    origin: "hollow",
    attribute: "resistencia",
    bonus: 1,
    passive: {
      id: "predatory-instinct",
      name: "Instinto Predatório",
      description: "Consegue perceber presenças espirituais próximas e identificar sinais gerais de ameaça, mas não revela automaticamente identidade, intenção ou poder exato.",
    },
  },
] as const;

export type BleachRacialTrait = typeof BLEACH_RACIAL_TRAITS[number];
export const BLEACH_RACIAL_TRAIT_BY_ORIGIN = Object.fromEntries(
  BLEACH_RACIAL_TRAITS.map((trait) => [trait.origin, trait]),
) as Record<BleachOrigin, BleachRacialTrait>;


export const SHINIGAMI_PATHS = [
  { id: "academy", label: "Academia", kind: "formacao" },
  { id: "unseated", label: "Sem assento", kind: "posto" },
  { id: "seated", label: "Oficial de assento", kind: "posto" },
  { id: "lieutenant", label: "Tenente", kind: "posto" },
  { id: "captain", label: "Capitão", kind: "posto" },
] as const;

/**
 * Hierarquia resumida: Menos é uma classe de Hollow.
 * Gillian, Adjuchas e Vasto Lorde são classificações dentro dos Menos,
 * não três degraus obrigatórios para todo personagem.
 * Arrancar é uma condição/ramificação distinta, não um estágio universal.
 */
export const HOLLOW_PATHS = [
  { id: "hollow", label: "Hollow comum", branch: "base" },
  {
    id: "menos", label: "Menos", branch: "evolucao",
    classifications: [
      { id: "gillian", label: "Gillian" },
      { id: "adjuchas", label: "Adjuchas" },
      { id: "vastolorde", label: "Vasto Lorde" },
    ],
  },
  { id: "arrancar", label: "Arrancar", branch: "transformacao" },
] as const;
export const HOLLOW_EVOLUTION_NOTES = [
  "Nem todo Hollow alcança a classe Menos.",
  "Gillian, Adjuchas e Vasto Lorde são classificações dentro dos Menos; a transição entre elas não é garantida nem automática.",
  "Arrancar descreve Hollows que romperam parte de sua máscara e adquiriram características semelhantes às de Shinigami; não é simplesmente o próximo estágio obrigatório de todo Hollow.",
] as const;

export const SHINIGAMI_ABILITIES = [
  { id: "zanjutsu", label: "Zanjutsu", group: "combate" },
  { id: "hoho", label: "Hohō", group: "movimento" },
  { id: "hakuda", label: "Hakuda", group: "combate" },
  { id: "kido", label: "Kidō", group: "tecnica" },
  { id: "zanpakuto", label: "Zanpakutō", group: "poder" },
] as const;

export const ZANPAKUTO_STAGES = [
  { id: "sealed", label: "Forma selada" },
  { id: "shikai", label: "Shikai", requirement: "Despertar e estabelecer comunicação com o espírito da Zanpakutō." },
  { id: "bankai", label: "Bankai", requirement: "Conquistar e dominar a materialização/subjugação do espírito; marco raro e avançado." },
] as const;

export const QUINCY_ABILITIES = [
  { id: "reishi", label: "Manipulação de Reishi" },
  { id: "spirit-construct", label: "Construtos espirituais de Reishi" },
  { id: "blut", label: "Blut" },
  { id: "hirenkyaku", label: "Hirenkyaku" },
  { id: "schrift", label: "Schrift (poder individual)" },
  { id: "vollstandig", label: "Vollständig (forma avançada)" },
] as const;

export const FULLBRING_STAGES = [
  { id: "awakening", label: "Despertar" },
  { id: "control", label: "Controle" },
  { id: "mastery", label: "Domínio" },
] as const;

export const BLEACH_ATTRIBUTES = [
  "forca", "agilidade", "resistencia", "percepcao",
  "intelecto", "controleEspiritual", "presenca",
] as const;
export type BleachAttribute = typeof BLEACH_ATTRIBUTES[number];
export type BleachAttributes = Record<BleachAttribute, number>;

export const BLEACH_COMBAT_RESOURCES = {
  spiritualPower: "Poder espiritual",
  spiritualControl: "Controle espiritual",
  vitality: "Vitalidade",
} as const;

export const BLEACH_RULES_NOTES = [
  "As origens têm recursos, aptidões e progressões próprias; não compartilham uma árvore universal.",
  "Cargos da Soul Society são posições institucionais, não níveis automáticos de força.",
  "Schrift é um poder individual Quincy, não uma lista de classes intercambiáveis.",
  "Subtipos e transformações exigem condições narrativas e aprovação do mestre.",
  "Personagens híbridos ou com múltiplas origens devem ser tratados como exceções narrativas, não como opção padrão de criação.",
] as const;
