/**
 * Fichas de referência de Bleach.
 * Números são uma adaptação mecânica de campanha e representam a versão indicada,
 * não estatísticas oficiais. Personagens canônicos podem exceder limites de criação.
 * Ichigo é excluído por decisão da campanha: os protagonistas são os jogadores.
 */
export type BleachOrigin = "shinigami" | "quincy" | "human" | "hollow";
export type BleachCharacter = {
  id: string;
  name: string;
  version: string;
  origin: BleachOrigin;
  condition?: "fullbringer" | "vizard" | "arrancar";
  affiliation: string;
  role: string;
  level: number;
  tier: string;
  attributes: {
    forca: number;
    agilidade: number;
    resistencia: number;
    percepcao: number;
    intelecto: number;
    controleEspiritual: number;
    presenca: number;
  };
  pv: number;
  defense: number;
  resourceName: string;
  resource: number;
  breath: number;
  profile: string;
  signature: string[];
  techniques: string[];
  campaignUse: string;
};

export const BLEACH_CHARACTERS: BleachCharacter[] = [
  {
    id: "rukia-kuchiki", name: "Rukia Kuchiki", version: "Arco da Guerra Sangrenta", origin: "shinigami",
    affiliation: "Gotei 13 — 13ª Divisão", role: "Shinigami e oficial da 13ª Divisão",
    level: 13, tier: "Capitã — excepcional", attributes: { forca: 8, agilidade: 12, resistencia: 10, percepcao: 12, intelecto: 12, controleEspiritual: 15, presenca: 13 },
    pv: 76, defense: 22, resourceName: "Reiryoku", resource: 48, breath: 28,
    profile: "Reservada e determinada. Sua Zanpakutō manipula temperaturas extremamente baixas, exigindo controle e precisão.",
    signature: ["Sode no Shirayuki", "Controle de temperatura", "Técnicas de congelamento"],
    techniques: ["Zanjutsu", "Kidō", "Hohō", "Shikai: Sode no Shirayuki", "Bankai: Hakka no Togame"],
    campaignUse: "Aliada, contato da Soul Society ou personagem de missão."
  },
  {
    id: "renji-abarai", name: "Renji Abarai", version: "Arco da Guerra Sangrenta", origin: "shinigami",
    affiliation: "Gotei 13 — 6ª Divisão", role: "Tenente da 6ª Divisão",
    level: 15, tier: "Elite", attributes: { forca: 15, agilidade: 12, resistencia: 14, percepcao: 11, intelecto: 10, controleEspiritual: 15, presenca: 13 },
    pv: 92, defense: 23, resourceName: "Reiryoku", resource: 52, breath: 32,
    profile: "Impulsivo e competitivo, mas profundamente leal. Seu estilo combina alcance, força e pressão contínua.",
    signature: ["Zabimaru", "Combate de médio alcance", "Grande força física"],
    techniques: ["Zanjutsu", "Hohō", "Shikai: Zabimaru", "Bankai: Sōō Zabimaru"],
    campaignUse: "Aliado, rival ou representante de uma divisão."
  },
  {
    id: "uryu-ishida", name: "Uryū Ishida", version: "Arco da Guerra Sangrenta", origin: "quincy",
    affiliation: "Quincy — Wandenreich", role: "Quincy de poder excepcional",
    level: 16, tier: "Elite", attributes: { forca: 9, agilidade: 14, resistencia: 11, percepcao: 16, intelecto: 16, controleEspiritual: 16, presenca: 13 },
    pv: 78, defense: 22, resourceName: "Reishi", resource: 58, breath: 30,
    profile: "Inteligente, orgulhoso e metódico. Combina precisão, análise e técnicas Quincy de alto nível.",
    signature: ["Manipulação de Reishi", "Precisão excepcional", "Antítese (The Antithesis)"],
    techniques: ["Arco espiritual", "Hirenkyaku", "Blut", "Schrift: A — The Antithesis"],
    campaignUse: "Aliado Quincy, rival ideológico ou antagonista estratégico."
  },
  {
    id: "orihime-inoue", name: "Orihime Inoue", version: "Arco da Guerra Sangrenta", origin: "human",
    affiliation: "Mundo dos Vivos", role: "Humana espiritualmente desperta",
    level: 14, tier: "Excepcional — suporte", attributes: { forca: 5, agilidade: 9, resistencia: 11, percepcao: 14, intelecto: 13, controleEspiritual: 17, presenca: 14 },
    pv: 68, defense: 21, resourceName: "Foco", resource: 52, breath: 26,
    profile: "Gentil e empática. Seu poder rejeita fenômenos, permitindo defesa e restauração em escala extraordinária.",
    signature: ["Shun Shun Rikka", "Santen Kesshun", "Sōten Kisshun"],
    techniques: ["Santen Kesshun", "Sōten Kisshun", "Koten Zanshun"],
    campaignUse: "Aliada de suporte, proteção ou objetivo central de missão."
  },
  {
    id: "yasutora-sado", name: "Yasutora Sado (Chad)", version: "Arco da Guerra Sangrenta", origin: "human", condition: "fullbringer",
    affiliation: "Mundo dos Vivos", role: "Humano com poderes de Fullbring",
    level: 13, tier: "Excepcional", attributes: { forca: 16, agilidade: 9, resistencia: 16, percepcao: 10, intelecto: 9, controleEspiritual: 13, presenca: 13 },
    pv: 92, defense: 23, resourceName: "Foco", resource: 46, breath: 34,
    profile: "Calmo, leal e protetor. Seu Fullbring concentra poder nos braços para golpes de enorme impacto.",
    signature: ["Brazo Derecha de Gigante", "Brazo Izquierda del Diablo", "Força e resistência"],
    techniques: ["Fullbring: braço direito", "Fullbring: braço esquerdo", "Golpes de impacto"],
    campaignUse: "Aliado resistente ou referência para personagens Fullbringer."
  },
  {
    id: "kisuke-urahara", name: "Kisuke Urahara", version: "Arco da Guerra Sangrenta", origin: "shinigami",
    affiliation: "Mundo dos Vivos; antigo capitão da 12ª Divisão", role: "Pesquisador, estrategista e mentor",
    level: 19, tier: "Ameaça máxima", attributes: { forca: 11, agilidade: 15, resistencia: 13, percepcao: 18, intelecto: 20, controleEspiritual: 18, presenca: 16 },
    pv: 104, defense: 25, resourceName: "Reiryoku", resource: 64, breath: 36,
    profile: "Descontraído na superfície, mas extremamente observador e preparado. Sua inteligência e versatilidade tornam-no perigoso.",
    signature: ["Benihime", "Kidō avançado", "Preparação e estratégia", "Bankai: Kannonbiraki Benihime Aratame"],
    techniques: ["Zanjutsu", "Kidō avançado", "Shikai: Benihime", "Bankai: Kannonbiraki Benihime Aratame"],
    campaignUse: "Mentor, fornecedor de informação ou articulador de missões."
  },
  {
    id: "yoruichi-shihoin", name: "Yoruichi Shihōin", version: "Arco da Guerra Sangrenta", origin: "shinigami",
    affiliation: "Antiga 2ª Divisão e Força Especial", role: "Ex-capitã e especialista em Hohō",
    level: 19, tier: "Ameaça máxima", attributes: { forca: 15, agilidade: 20, resistencia: 15, percepcao: 17, intelecto: 15, controleEspiritual: 17, presenca: 16 },
    pv: 105, defense: 27, resourceName: "Reiryoku", resource: 62, breath: 38,
    profile: "Confiante e livre. Especialista em velocidade, combate corporal e transformação de energia espiritual.",
    signature: ["Shunkō", "Hohō excepcional", "Shunko: Raijin Senkei"],
    techniques: ["Hohō", "Hakuda", "Shunkō", "Shunkō: Raijin Senkei"],
    campaignUse: "Instrutora, aliada experiente ou avaliadora."
  },
  {
    id: "byakuya-kuchiki", name: "Byakuya Kuchiki", version: "Arco da Guerra Sangrenta", origin: "shinigami",
    affiliation: "Gotei 13 — 6ª Divisão; clã Kuchiki", role: "Capitão da 6ª Divisão",
    level: 18, tier: "Ameaça máxima", attributes: { forca: 13, agilidade: 16, resistencia: 14, percepcao: 16, intelecto: 16, controleEspiritual: 18, presenca: 17 },
    pv: 98, defense: 26, resourceName: "Reiryoku", resource: 62, breath: 36,
    profile: "Nobre, disciplinado e contido. Seu domínio da Senbonzakura combina precisão, defesa e ataques de ampla área.",
    signature: ["Senbonzakura", "Senbonzakura Kageyoshi", "Senkei", "Shūkei: Hakuteiken"],
    techniques: ["Zanjutsu", "Hohō", "Kidō", "Shikai: Senbonzakura", "Bankai: Senbonzakura Kageyoshi"],
    campaignUse: "Autoridade da Soul Society, aliado exigente ou antagonista circunstancial."
  },
  {
    id: "toshiro-hitsugaya", name: "Tōshirō Hitsugaya", version: "Arco da Guerra Sangrenta — forma adulta", origin: "shinigami",
    affiliation: "Gotei 13 — 10ª Divisão", role: "Capitão da 10ª Divisão",
    level: 19, tier: "Ameaça máxima", attributes: { forca: 14, agilidade: 16, resistencia: 15, percepcao: 17, intelecto: 18, controleEspiritual: 19, presenca: 17 },
    pv: 106, defense: 26, resourceName: "Reiryoku", resource: 68, breath: 37,
    profile: "Prodígio disciplinado. Seu poder gélido alcança escala extrema quando completa a maturação de sua Bankai.",
    signature: ["Hyōrinmaru", "Daiguren Hyōrinmaru", "Controle de gelo e clima"],
    techniques: ["Zanjutsu", "Kidō", "Shikai: Hyōrinmaru", "Bankai: Daiguren Hyōrinmaru"],
    campaignUse: "Capitão aliado, autoridade ou desafio de alto nível."
  },
  {
    id: "kenpachi-zaraki", name: "Kenpachi Zaraki", version: "Arco da Guerra Sangrenta", origin: "shinigami",
    affiliation: "Gotei 13 — 11ª Divisão", role: "Capitão da 11ª Divisão",
    level: 20, tier: "Ameaça máxima — monstruoso", attributes: { forca: 22, agilidade: 16, resistencia: 22, percepcao: 13, intelecto: 9, controleEspiritual: 20, presenca: 21 },
    pv: 145, defense: 28, resourceName: "Reiryoku", resource: 72, breath: 48,
    profile: "Procura desafios à altura. Sua força, resistência e pressão espiritual estão muito acima dos padrões comuns.",
    signature: ["Nozarashi", "Força física monstruosa", "Shikai", "Bankai"],
    techniques: ["Zanjutsu", "Shikai: Nozarashi", "Bankai", "Combate brutal"],
    campaignUse: "Desafio de alto nível, força da Soul Society ou encontro especial."
  },
  {
    id: "sosuke-aizen", name: "Sōsuke Aizen", version: "Pós-Hōgyoku", origin: "shinigami",
    affiliation: "Antigo capitão da 5ª Divisão", role: "Antagonista e estrategista",
    level: 20, tier: "Ameaça máxima — transcendente", attributes: { forca: 18, agilidade: 19, resistencia: 22, percepcao: 22, intelecto: 24, controleEspiritual: 25, presenca: 24 },
    pv: 155, defense: 30, resourceName: "Reiryoku", resource: 90, breath: 50,
    profile: "Intelecto, poder espiritual e capacidade de manipulação extraordinários. A adaptação considera sua condição pós-Hōgyoku.",
    signature: ["Kyōka Suigetsu", "Hipnose completa", "Kidō de alto nível", "Imensa pressão espiritual"],
    techniques: ["Zanjutsu", "Kidō avançado", "Kyōka Suigetsu", "Hipnose completa", "Regeneração e evolução pelo Hōgyoku"],
    campaignUse: "Antagonista de campanha, ameaça estratégica ou figura histórica."
  },
  {
    id: "yhwach", name: "Yhwach", version: "Poder completo — fim da obra", origin: "quincy",
    affiliation: "Wandenreich", role: "Soberano Quincy",
    level: 25, tier: "Transcendente", attributes: { forca: 23, agilidade: 21, resistencia: 25, percepcao: 25, intelecto: 25, controleEspiritual: 28, presenca: 28 },
    pv: 190, defense: 32, resourceName: "Reishi", resource: 110, breath: 60,
    profile: "Soberano Quincy com poder de escala extrema. Sua habilidade de perceber e alterar futuros torna-o uma ameaça fora da escala comum.",
    signature: ["The Almighty", "Absorção de poder", "Autoridade sobre o Wandenreich"],
    techniques: ["Manipulação de Reishi", "Blut", "Sankt Altar", "Schrift: A — The Almighty"],
    campaignUse: "Antagonista final ou referência máxima de poder."
  },
  {
    id: "shinji-hirako", name: "Shinji Hirako", version: "Arco da Guerra Sangrenta", origin: "shinigami", condition: "vizard",
    affiliation: "Gotei 13 — 5ª Divisão", role: "Capitão e Vizard",
    level: 17, tier: "Elite", attributes: { forca: 12, agilidade: 15, resistencia: 13, percepcao: 16, intelecto: 17, controleEspiritual: 17, presenca: 16 },
    pv: 91, defense: 24, resourceName: "Reiryoku", resource: 58, breath: 34,
    profile: "Irônico e experiente. Combina técnicas de Shinigami com poderes Hollow e uma Zanpakutō que inverte a percepção dos sentidos.",
    signature: ["Sakanade", "Máscara Hollow", "Sakasama Yokoshima Happō Fusagari"],
    techniques: ["Zanjutsu", "Kidō", "Shikai: Sakanade", "Máscara Vizard", "Cero"],
    campaignUse: "Capitão aliado, instrutor Vizard ou adversário técnico."
  },
  {
    id: "grimmjow-jaegerjaquez", name: "Grimmjow Jaegerjaquez", version: "Pós-timeskip", origin: "hollow", condition: "arrancar",
    affiliation: "Hueco Mundo — Arrancar", role: "Arrancar e antigo Sexta Espada",
    level: 18, tier: "Ameaça máxima", attributes: { forca: 19, agilidade: 20, resistencia: 18, percepcao: 15, intelecto: 12, controleEspiritual: 18, presenca: 19 },
    pv: 118, defense: 27, resourceName: "Instinto", resource: 64, breath: 42,
    profile: "Agressivo, orgulhoso e feroz. Seu estilo privilegia velocidade, força e pressão ofensiva.",
    signature: ["Pantera", "Cero", "Hierro", "Sonído"],
    techniques: ["Cero", "Hierro", "Sonído", "Pesquisa", "Resurrección: Pantera"],
    campaignUse: "Rival, antagonista de combate ou aliado imprevisível."
  },
  {
    id: "ulquiorra-cifer", name: "Ulquiorra Cifer", version: "Segunda Etapa", origin: "hollow", condition: "arrancar",
    affiliation: "Hueco Mundo — antigo Cuarta Espada", role: "Arrancar de alto nível",
    level: 20, tier: "Ameaça máxima — monstruoso", attributes: { forca: 19, agilidade: 21, resistencia: 21, percepcao: 22, intelecto: 18, controleEspiritual: 23, presenca: 22 },
    pv: 142, defense: 29, resourceName: "Instinto", resource: 76, breath: 46,
    profile: "Frio e analítico. Sua Segunda Etapa amplia drasticamente atributos, regeneração e poder destrutivo.",
    signature: ["Cero Oscuras", "Lanza del Relámpago", "Regeneração", "Segunda Etapa"],
    techniques: ["Cero", "Hierro", "Sonído", "Regeneração", "Resurrección: Murciélago", "Segunda Etapa"],
    campaignUse: "Ameaça de alto nível ou antagonista de arco."
  }
];
