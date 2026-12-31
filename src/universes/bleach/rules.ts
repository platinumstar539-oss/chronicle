/**
 * Bleach — estrutura inicial de referência para fichas e progressão.
 * Os dados separam conceitos do cânone de trilhas opcionais de jogo.
 * Não representam uma escala universal de poder.
 */

export const BLEACH_ORIGINS = [
  { id: "shinigami", label: "Shinigami", description: "Almas com poderes espirituais que atuam como ceifadores e protetores do equilíbrio entre mundos." },
  { id: "quincy", label: "Quincy", description: "Humanos espiritualmente conscientes que manipulam partículas espirituais (reishi)." },
  { id: "hollow", label: "Hollow", description: "Almas que perderam o coração e se tornaram espíritos predatórios; possuem caminhos evolutivos próprios." },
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


/* Chronicle Bleach RPG — regras jogáveis iniciais. Valores são adaptação de mesa, não números do cânone. */
export const BLEACH_RACE_RULES = {
  shinigami: { resource: "Reiryoku", recovery: "Recupera 1d6 + Controle Espiritual ao fim de uma cena segura; pausa completa restaura o total.", combat: "Versátil: alterna Zanpakutō, Kidō, Hakuda e Hohō.", techniques: ["Zanjutsu","Hakuda","Hohō","Kidō","Zanpakutō"], progression: ["Forma selada","Shikai","Bankai"] },
  quincy: { resource: "Reishi", recovery: "Recupera 1d6 + Percepção quando há Reishi acessível; em ambiente pobre, recuperação é reduzida.", combat: "Constrói armas e projéteis; escolhe Blut Vene defensivo ou Blut Arterie ofensivo, nunca ambos.", techniques: ["Arma espiritual","Hirenkyaku","Blut Vene","Blut Arterie","Técnica pessoal"], progression: ["Manipulação básica","Técnicas avançadas","Schrift concedida pela história","Vollständig excepcional"] },
  human: { resource: "Foco", recovery: "Recupera 1d6 + Intelecto após pausa curta; poderes despertos podem alterar o método.", combat: "Sem pacote sobrenatural automático; usa perícias, equipamento e poderes despertos aprovados.", techniques: ["Percepção espiritual","Treinamento","Equipamento","Poder desperto"], progression: ["Despertar espiritual","Treinamento","Desenvolvimento individual"] },
  hollow: { resource: "Instinto", recovery: "Recupera 1d6 + Resistência ao absorver energia de fonte válida ou após repouso seguro.", combat: "Predatório: combina força, Hierro, Sonído, Cero e características individuais.", techniques: ["Cero","Hierro","Sonído","Regeneração (quando apropriada)","Poder individual"], progression: ["Hollow","Menos (Gillian, Adjuchas ou Vasto Lorde)","Arrancar como ramificação"] },
} as const;

export const BLEACH_CONDITIONS = [
  { id: "fullbringer", label: "Fullbringer", base: "human", description: "Humano com Fullbring: vínculo com um objeto significativo e manifestação de sua alma." },
  { id: "vizard", label: "Vizard", base: "shinigami", description: "Shinigami que manifesta poderes Hollow; máscara temporária com custo e risco narrativo." },
  { id: "arrancar", label: "Arrancar", base: "hollow", description: "Hollow que rompeu parte da máscara e adquiriu características semelhantes às de Shinigami." },
] as const;

export const BLEACH_SUBSYSTEMS = {
  shinigami: { name: "Caminho Shinigami", tracks: ["Zanjutsu","Hakuda","Hohō","Kidō","Zanpakutō"], release: [{name:"Forma selada",cost:0},{name:"Shikai",cost:3},{name:"Bankai",cost:6}], kido: "Kidō divide-se em Hadō (ataque), Bakudō (contenção/utilidade) e Kaidō (cura). Cada feitiço registra efeito, alcance, duração e custo." },
  quincy: { name: "Caminho Quincy", tracks: ["Reishi","Arma espiritual","Hirenkyaku","Blut","Técnica pessoal"], blut: "Ative Blut Vene ou Blut Arterie como ação rápida, pagando 2 Reishi; Vene concede +2 Defesa; Arterie concede +2 dano em um ataque Quincy. Não acumulam.", schrift: "Schrift não é escolha genérica: exige concessão narrativa e poder individual aprovado.", vollstandig: "Vollständig custa 6 Reishi para ativar e 2 por rodada; efeitos definidos na ficha." },
  fullbringer: { name: "Fullbring", tracks: ["Objeto de vínculo","Despertar","Manifestação","Domínio"], rules: "Escolha um objeto significativo. Poder deriva do vínculo e registra efeito, alcance, duração, custo, condição e limite. Efeitos amplos exigem custos e restrições proporcionais." },
  hollow: { name: "Hollow e Arrancar", tracks: ["Classe","Máscara","Cero","Hierro","Sonído","Poder individual"], rules: "Menos é uma classe; Gillian, Adjuchas e Vasto Lorde são classificações, não degraus garantidos. Arrancar é ramificação. Resurrección custa 5 Instinto e dura uma cena." },
  vizard: { name: "Hollowficação Vizard", tracks: ["Controle da máscara","Duração","Técnicas Hollow"], rules: "Ativar máscara custa 3 Reiryoku e ação rápida. Enquanto ativa, recebe +2 em um teste ofensivo ou defensivo por rodada; dura até 3 rodadas inicialmente. Ao terminar, recebe 1 nível de Exaustão." },
} as const;

export const BLEACH_COMBAT = {
  test: "Teste = d20 + atributo + perícia aplicável contra CD ou Defesa.",
  initiative: "Iniciativa = d20 + Agilidade + Percepção.",
  turn: "Por turno: 1 ação principal, 1 movimento, 1 ação rápida e 1 reação por rodada.",
  defense: "Defesa = 10 + Agilidade + bônus. Uma reação defensiva concede +2 contra um ataque.",
  resources: "Recurso máximo = 10 + (atributo-chave × 3) + nível. A raça define recurso e recuperação.",
  damage: "Ataque simples: 1d6 + atributo aplicável. Técnica: 1d8 + atributo-chave, custo 2; área, controle ou duração elevam o custo.",
  conditions: ["Exposto: -2 Defesa até o próximo turno","Atordoado: perde ação rápida","Imobilizado: não pode usar movimento","Desorientado: -2 Percepção","Exausto: -2 em testes físicos"],
} as const;

export const BLEACH_ADVANCEMENT = [
  {level:1,xp:0,reward:"Criação; passiva racial; técnica inicial"},{level:2,xp:100,reward:"Nova técnica ou +1 perícia"},{level:3,xp:250,reward:"Aprimorar técnica ou recurso"},{level:4,xp:450,reward:"Marco de origem; nova técnica"},{level:5,xp:700,reward:"Aprimoramento de atributo"},{level:6,xp:1000,reward:"Marco avançado; transformação elegível"},{level:7,xp:1400,reward:"Nova técnica e especialização"},{level:8,xp:1900,reward:"Marco maior; aprimoramento de técnica"},{level:9,xp:2500,reward:"Aprimoramento de atributo"},{level:10,xp:3200,reward:"Domínio lendário; transformação excepcional"},
] as const;

export const BLEACH_SKILLS = [
  ["zanjutsu","Zanjutsu"],["hakuda","Hakuda"],["hoho","Hohō"],["kido","Kidō"],["reishi","Manipulação de Reishi"],["pontaria","Pontaria"],["furtividade","Furtividade"],["percepcaoEspiritual","Percepção espiritual"],["investigacao","Investigação"],["controle","Controle espiritual"],["atletismo","Atletismo"],["persuasao","Persuasão"],
] as const;

export const BLEACH_DEFAULT_ATTRIBUTES: BleachAttributes = { forca:1,agilidade:1,resistencia:1,percepcao:1,intelecto:1,controleEspiritual:1,presenca:1 };


export const BLEACH_TECHNIQUES = {
  shinigami: [
    {id:"basic-zanjutsu",name:"Corte da Zanpakutō",cost:0,action:"Principal",effect:"Ataque corpo a corpo padrão; dano 1d6 + Força ou Agilidade."},
    {id:"shunpo",name:"Shunpo",cost:2,action:"Movimento",effect:"Reposiciona-se até 12 m sem provocar reação de movimento."},
    {id:"hado-basic",name:"Hadō",cost:2,action:"Principal",effect:"Ataque espiritual à distância; dano 1d8 + Controle Espiritual."},
    {id:"bakudo",name:"Bakudō",cost:3,action:"Principal",effect:"Alvo faz teste resistido; em falha fica Imobilizado até o fim do próximo turno."},
    {id:"shikai-release",name:"Liberar Shikai",cost:3,action:"Rápida",effect:"Ativa o efeito pessoal da Zanpakutō por uma cena; requer Shikai desbloqueado."},
    {id:"bankai-release",name:"Liberar Bankai",cost:6,action:"Rápida",effect:"Ativa o Bankai por uma cena; requer Bankai conquistado e aprovado pelo Mestre."},
    {id:"vollstandig-release",name:"Ativar Vollständig",cost:6,action:"Rápida",effect:"Ativa a forma Vollständig por uma cena; exige marco aprovado pelo Mestre."},
  ],
  quincy: [
    {id:"spirit-arrow",name:"Heilig Pfeil",cost:1,action:"Principal",effect:"Ataque à distância; dano 1d8 + Percepção."},
    {id:"reishi-construct",name:"Construto de Reishi",cost:3,action:"Principal",effect:"Cria uma ferramenta ou barreira simples por uma cena; resistência e limites definidos pelo Mestre."},
    {id:"hirenkyaku",name:"Hirenkyaku",cost:2,action:"Movimento",effect:"Desloca-se até 12 m e recebe +2 Defesa até o próximo turno."},
    {id:"blut-vene",name:"Blut Vene",cost:2,action:"Rápida",effect:"Recebe +2 Defesa até o próximo turno; não pode manter Blut Arterie simultaneamente."},
    {id:"blut-arterie",name:"Blut Arterie",cost:2,action:"Rápida",effect:"Próximo ataque Quincy causa +2 dano; encerra Blut Vene."},
    {id:"reishi-construct",name:"Construto de Reishi",cost:3,action:"Principal",effect:"Cria uma ferramenta ou barreira simples por uma cena; o mestre define resistência e limites."},
  ],
  human: [
    {id:"focus",name:"Foco",cost:1,action:"Rápida",effect:"Recebe +2 no próximo teste de Percepção, Intelecto ou Controle até o fim do turno seguinte."},
    {id:"spirit-awareness",name:"Percepção Espiritual",cost:0,action:"Livre",effect:"Tenta localizar uma presença espiritual próxima; não revela identidade ou intenção automaticamente."},
    {id:"improvised",name:"Improvisar",cost:1,action:"Principal",effect:"Usa ambiente ou equipamento comum para criar uma vantagem circunstancial aprovada pelo mestre."},
  ],
  hollow: [
    {id:"cero",name:"Cero",cost:3,action:"Principal",effect:"Ataque espiritual à distância; dano 1d10 + Presença. Exige abertura e linha de visão."},
    {id:"sonido",name:"Sonído",cost:2,action:"Movimento",effect:"Desloca-se até 12 m; recebe +2 no próximo ataque corpo a corpo até o fim do turno."},
    {id:"hierro",name:"Hierro",cost:2,action:"Rápida",effect:"Recebe +2 Defesa até o início do próximo turno."},
    {id:"regeneration",name:"Regeneração",cost:3,action:"Principal",effect:"Recupera 1d6 + Resistência de Vitalidade; não funciona em ferimentos ou danos que a ficção torne irreversíveis."},
    {id:"resurreccion",name:"Resurrección",cost:5,action:"Rápida",effect:"Arrancar libera sua forma por uma cena; poderes e bônus são definidos na ficha e aprovados pelo mestre."},
  ],
  fullbringer: [
    {id:"fullbring-manifest",name:"Manifestação",cost:2,action:"Rápida",effect:"Manifesta o vínculo com o objeto e habilita o efeito pessoal por uma cena."},
    {id:"fullbring-guard",name:"Defesa do Objeto",cost:2,action:"Reação",effect:"Reduz em 1d6 o dano recebido quando o objeto manifestado puder justificar a defesa."},
    {id:"fullbring-technique",name:"Técnica de Fullbring",cost:3,action:"Principal",effect:"Executa o efeito único aprovado para o personagem; alcance, alvo e duração são definidos na ficha."},
  ],
  vizard: [
    {id:"mask",name:"Máscara Vizard",cost:3,action:"Rápida",effect:"Ativa máscara por até 3 rodadas; +2 em um teste ofensivo ou defensivo por rodada; ao terminar recebe Exaustão."},
    {id:"hollow-cero",name:"Cero Vizard",cost:3,action:"Principal",effect:"Enquanto a máscara estiver ativa, realiza Cero com dano 1d10 + Presença."},
  ],
} as const;

export const BLEACH_MASTER_GUIDE = [
  "Crie poderes individuais com um efeito central claro, alcance, duração, custo, condição de ativação e limite.",
  "Não permita que uma técnica substitua todas as perícias ou resolva qualquer situação sem custo.",
  "Transformações exigem desbloqueio narrativo, treinamento e aprovação; nível ou XP não as concede automaticamente.",
  "Schrift é específico de personagens escolhidos pela história, não uma opção universal para todo Quincy.",
  "A classificação Hollow e a condição Arrancar não são uma escada automática; exija justificativa narrativa.",
  "Para encontros, compare função e recursos dos personagens, não apenas nível: controlador, atacante, defensor, suporte e especialista.",
  "Personagens canônicos devem ser ajustados à época da campanha; não misture versões de arcos diferentes na mesma ficha.",
] as const;

export const BLEACH_ORIGIN_PROGRESSION = {
  shinigami: [
    "Academia: fundamentos de Zanjutsu, Hakuda, Hohō, Kidō e teoria espiritual.",
    "Shinigami sem assento: patrulhas e missões supervisionadas; Zanpakutō selada.",
    "Oficial de assento: especialização e liderança de pequenas equipes.",
    "Tenente: coordenação de operações; técnicas avançadas e responsabilidade de divisão.",
    "Capitão: nomeação institucional e domínio excepcional; Bankai é comum, mas não requisito universal absoluto."
  ],
  quincy: [
    "Despertar: percepção e coleta de Reishi; formação de arma espiritual.",
    "Treinado: Heilig Pfeil, construtos e Hirenkyaku.",
    "Domínio de Blut: Vene e Arterie são alternados, nunca simultâneos.",
    "Schrift: poder individual concedido por evento narrativo específico, não seleção livre.",
    "Vollständig: transformação rara que exige domínio, condição e aprovação do Mestre."
  ],
  hollow: [
    "Hollow comum: máscara, instinto, Cero inicial ou característica individual conforme conceito.",
    "Menos Gillian: massa coletiva e identidade instável; não é destino obrigatório.",
    "Adjuchas: identidade individual mais forte e evolução predatória; requer marco narrativo.",
    "Vasto Lorde: classificação excepcional, não recompensa automática por XP.",
    "Arrancar: ramificação por ruptura da máscara; ganha Zanpakutō/Resurrección e não precisa percorrer todas as classificações."
  ],
  fullbringer: [
    "Vínculo: escolha de objeto significativo e explique a ligação espiritual.",
    "Despertar: primeira manifestação limitada, com efeito e condição claros.",
    "Controle: melhora precisão, alcance ou consistência; escolha uma melhoria por marco.",
    "Domínio: aplicações derivadas do mesmo conceito, mantendo limites e contrajogo."
  ],
  vizard: [
    "Hollowficação: evento narrativo e sobrevivência ao processo; não é opção inicial automática.",
    "Máscara instável: duração curta, custo de Reiryoku e Exaustão ao terminar.",
    "Controle: aumenta duração ou reduz penalidade, uma melhoria por marco.",
    "Domínio: técnicas Hollow compatíveis com a Zanpakutō e identidade do personagem."
  ]
} as const;

export const BLEACH_ADVANCED_TECHNIQUE_GUIDE = [
  {name:"Cero",path:"Hollow/Arrancar/Vizard",effect:"Disparo concentrado de energia espiritual; ataque direto, linha de visão e custo elevado."},
  {name:"Bala",path:"Hollow/Arrancar",effect:"Disparo rápido de menor impacto; pode ser usado para pressionar ou interromper."},
  {name:"Hierro",path:"Hollow/Arrancar",effect:"Reforço defensivo passivo; não concede imunidade e pode ser superado por ataques superiores."},
  {name:"Sonído",path:"Hollow/Arrancar",effect:"Deslocamento explosivo; não atravessa selos ou barreiras."},
  {name:"Pesquisa",path:"Hollow/Arrancar",effect:"Leitura geral de presenças espirituais; não revela automaticamente identidade ou ficha."},
  {name:"Garganta",path:"Arrancar/Hollow",effect:"Travessia entre espaços por abertura espiritual; requer condições de cenário e autorização do Mestre."},
  {name:"Heilig Pfeil",path:"Quincy",effect:"Projétil de Reishi com precisão e alcance definidos pela perícia e equipamento."},
  {name:"Blut Vene / Arterie",path:"Quincy",effect:"Defesa ou ataque reforçado; alternância exclusiva, sem acumular."},
  {name:"Fullbring",path:"Fullbringer",effect:"Manipula a alma de um objeto ligado ao usuário; não permite qualquer efeito sem relação com o vínculo."},
  {name:"Kaidō",path:"Shinigami",effect:"Estabilização e cura gradual; não apaga sequelas automaticamente."}
] as const;
