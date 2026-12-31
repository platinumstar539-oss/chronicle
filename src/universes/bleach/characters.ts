/**
 * Personagens canônicos de Bleach para consulta do mestre.
 * São referências narrativas, não fichas numéricas balanceadas.
 * A versão/época de cada personagem deve ser escolhida pela campanha.
 * Ichigo Kurosaki é intencionalmente excluído: os jogadores são os protagonistas.
 */
export type BleachCharacter = {
  id: string;
  name: string;
  origin: "shinigami" | "quincy" | "human" | "hollow";
  condition?: "fullbringer" | "vizard" | "arrancar";
  affiliation: string;
  role: string;
  profile: string;
  signature: string[];
  campaignUse: string;
  mechanicalStatus: "referencia-narrativa";
};

export const BLEACH_CHARACTERS: BleachCharacter[] = [
  {
    id: "rukia-kuchiki", name: "Rukia Kuchiki", origin: "shinigami",
    affiliation: "Gotei 13 — 13ª Divisão",
    role: "Shinigami e oficial da 13ª Divisão",
    profile: "Reservada, determinada e comprometida com seus deveres. Sua trajetória conecta o Mundo dos Vivos à Soul Society.",
    signature: ["Poder espiritual de natureza gélida", "Disciplina e técnica", "Crescimento por experiência e responsabilidade"],
    campaignUse: "Aliada, contato da Soul Society ou personagem de missão.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "renji-abarai", name: "Renji Abarai", origin: "shinigami",
    affiliation: "Gotei 13 — 6ª Divisão",
    role: "Tenente da 6ª Divisão",
    profile: "Impulsivo e competitivo, mas profundamente leal. Sua evolução é marcada por esforço, rivalidade e vínculos pessoais.",
    signature: ["Grande energia espiritual", "Estilo de combate de pressão", "Determinação e evolução técnica"],
    campaignUse: "Aliado, rival amistoso ou representante de uma divisão.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "uryu-ishida", name: "Uryū Ishida", origin: "quincy",
    affiliation: "Quincy",
    role: "Quincy e estrategista",
    profile: "Inteligente, orgulhoso e metódico. Valoriza a tradição Quincy e costuma analisar a situação antes de agir.",
    signature: ["Manipulação de reishi", "Percepção e precisão", "Planejamento e análise"],
    campaignUse: "Aliado Quincy, rival ideológico ou elo com famílias Quincy.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "orihime-inoue", name: "Orihime Inoue", origin: "human",
    affiliation: "Mundo dos Vivos",
    role: "Humana espiritualmente desperta",
    profile: "Gentil, criativa e empática. Seu poder desperta a partir de sua ligação emocional com pessoas importantes.",
    signature: ["Poder espiritual de rejeição de fenômenos", "Proteção e suporte", "Vontade de preservar os outros"],
    campaignUse: "Aliada de suporte, personagem civil central ou contato no Mundo dos Vivos.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "yasutora-sado", name: "Yasutora Sado (Chad)", origin: "human", condition: "fullbringer",
    affiliation: "Mundo dos Vivos",
    role: "Humano com poderes de Fullbring",
    profile: "Calmo, leal e protetor. Evita conflitos desnecessários e usa sua força para defender quem considera importante.",
    signature: ["Fullbring manifestado no corpo", "Resistência e força espiritual", "Proteção de aliados"],
    campaignUse: "Aliado resistente ou referência para personagens Fullbringer.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "kisuke-urahara", name: "Kisuke Urahara", origin: "shinigami",
    affiliation: "Mundo dos Vivos; antigo capitão da 12ª Divisão",
    role: "Pesquisador, estrategista e mentor",
    profile: "Descontraído na superfície, mas extremamente observador e preparado. Foi capitão da 12ª Divisão e ligado ao desenvolvimento científico da Soul Society.",
    signature: ["Conhecimento espiritual e científico", "Preparação e estratégia", "Versatilidade de técnicas"],
    campaignUse: "Mentor, fornecedor de informação ou articulador de missões.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "yoruichi-shihoin", name: "Yoruichi Shihōin", origin: "shinigami",
    affiliation: "Antiga 2ª Divisão e Força Especial",
    role: "Ex-capitã e especialista em Hohō",
    profile: "Confiante, livre e provocadora. Foi líder de uma das principais estruturas de operações especiais da Soul Society.",
    signature: ["Domínio excepcional de Hohō", "Combate corporal espiritual", "Mobilidade e infiltração ficcionais"],
    campaignUse: "Instrutora, aliada experiente ou avaliadora de personagens.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "byakuya-kuchiki", name: "Byakuya Kuchiki", origin: "shinigami",
    affiliation: "Gotei 13 — 6ª Divisão; clã Kuchiki",
    role: "Capitão da 6ª Divisão",
    profile: "Nobre, disciplinado e contido. Coloca dever e honra em primeiro plano, embora sua visão mude ao longo da história.",
    signature: ["Controle espiritual refinado", "Técnicas de ampla área", "Disciplina e autoridade"],
    campaignUse: "Autoridade da Soul Society, aliado exigente ou antagonista circunstancial.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "toshiro-hitsugaya", name: "Tōshirō Hitsugaya", origin: "shinigami",
    affiliation: "Gotei 13 — 10ª Divisão",
    role: "Capitão da 10ª Divisão",
    profile: "Prodígio disciplinado, sério e responsável. Combina talento natural com forte senso de dever.",
    signature: ["Poder espiritual de natureza gélida", "Controle técnico", "Liderança e raciocínio tático"],
    campaignUse: "Capitão aliado, autoridade ou referência de talento precoce.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "kenpachi-zaraki", name: "Kenpachi Zaraki", origin: "shinigami",
    affiliation: "Gotei 13 — 11ª Divisão",
    role: "Capitão da 11ª Divisão",
    profile: "Procura desafios à altura e valoriza confrontos diretos. Sua presença é associada a enorme pressão espiritual.",
    signature: ["Pressão espiritual extraordinária", "Resistência excepcional", "Instinto de combate"],
    campaignUse: "Desafio de alto nível, força da Soul Society ou encontro especial.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "sosuke-aizen", name: "Sōsuke Aizen", origin: "shinigami",
    affiliation: "Antigo capitão da 5ª Divisão",
    role: "Antagonista e estrategista",
    profile: "Extremamente inteligente, paciente e manipulador. Seus planos envolvem diferentes facções e os limites do poder espiritual.",
    signature: ["Percepção e manipulação de informação", "Planejamento de longo prazo", "Poder espiritual elevado"],
    campaignUse: "Antagonista de campanha, ameaça estratégica ou figura histórica.",
    mechanicalStatus: "referencia-narrativa"
  },
  {
    id: "yhwach", name: "Yhwach", origin: "quincy",
    affiliation: "Wandenreich",
    role: "Líder Quincy",
    profile: "Figura central do Wandenreich e soberano Quincy. Sua influência transforma o conflito entre Quincy e Shinigami em uma ameaça global.",
    signature: ["Poder Quincy de escala excepcional", "Autoridade sobre o Wandenreich", "Capacidade de alterar o rumo de conflitos"],
    campaignUse: "Antagonista de fim de campanha ou referência histórica de poder.",
    mechanicalStatus: "referencia-narrativa"
  }
];
