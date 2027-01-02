export const ATTRIBUTES = ["forca","agilidade","vitalidade","inteligencia","percepcao"] as const;
export type Attribute = typeof ATTRIBUTES[number];
export const ATTRIBUTE_LABELS: Record<Attribute,string> = {forca:"Força",agilidade:"Agilidade",vitalidade:"Vitalidade",inteligencia:"Inteligência",percepcao:"Percepção"};
export const RANKS = ["E","D","C","B","A","S"] as const;
export const CLASSES = ["Combatente","Tanque","Assassino","Mago","Curandeiro","Suporte","Invocador","Especialista"] as const;
export const GATE_RANKS = ["E","D","C","B","A","S"] as const;
export const XP_TABLE = [0,100,250,450,700,1000,1400,1850,2350,2900,3500,4150,4850,5600,6400,7250,8150,9100,10100,11200] as const;
export const GATE_DIFFICULTY: Record<string,{dc:number;recommended:number}> = {E:{dc:8,recommended:1},D:{dc:11,recommended:2},C:{dc:14,recommended:4},B:{dc:17,recommended:7},A:{dc:20,recommended:11},S:{dc:24,recommended:16}};
export const STARTING_ATTRIBUTES: Record<Attribute,number> = {forca:2,agilidade:2,vitalidade:2,inteligencia:2,percepcao:2};
export const attributePoints = (a:Record<Attribute,number>) => Object.values(a).reduce((sum,n)=>sum+n,0);
export const validAttributes = (a:Record<Attribute,number>) => ATTRIBUTES.every(k=>Number.isInteger(a[k])&&a[k]>=0&&a[k]<=5)&&attributePoints(a)===12;
export const levelForXp = (xp:number) => {let level=1;for(let i=0;i<XP_TABLE.length;i++){if(xp>=XP_TABLE[i])level=i+1;}return level;};
export const rankForLevel = (level:number) => level>=16?"S":level>=11?"A":level>=7?"B":level>=4?"C":level>=2?"D":"E";
export const resources = (a:Record<Attribute,number>,level:number) => ({pv:30+a.vitalidade*8+level*3,pm:20+a.inteligencia*6+level*2,stamina:20+a.vitalidade*3+a.agilidade*2});
export const SYSTEM_SKILLS = [
 {name:"Percepção Aguçada",type:"Passiva",description:"Melhora a leitura de ameaças e pistas."},
 {name:"Aprimoramento",type:"Ativa",description:"Aumenta temporariamente um atributo físico."},
 {name:"Passo Rápido",type:"Ativa",description:"Permite reposicionamento ágil durante uma cena."},
 {name:"Análise",type:"Ativa",description:"Revela informações gerais sobre um alvo ou desafio."},
 {name:"Recuperação",type:"Passiva",description:"Melhora a recuperação entre cenas."}
] as const;
export const SHADOW_RANKS = ["Soldado","Elite","Cavaleiro","General","Marechal"] as const;

export const HUNTER_ARCHETYPES = [
 {name:"Combatente",role:"Dano",description:"Especialista em confronto direto."},
 {name:"Tanque",role:"Defesa",description:"Protege aliados e sustenta a linha de frente."},
 {name:"Assassino",role:"Mobilidade",description:"Prioriza velocidade e oportunidades."},
 {name:"Mago",role:"Mana",description:"Canaliza energia mágica em efeitos e controle."},
 {name:"Curandeiro",role:"Suporte",description:"Recupera aliados e remove condições."},
 {name:"Suporte",role:"Utilidade",description:"Amplia a eficiência e coordenação do grupo."},
 {name:"Invocador",role:"Invocações",description:"Coordena entidades auxiliares."},
 {name:"Especialista",role:"Versátil",description:"Possui uma habilidade singular."}
] as const;
export const HUNTER_SKILLS = [
 {name:"Golpe Concentrado",category:"Ativa",rank:"E",cost:3,description:"Ação ofensiva focada em um alvo."},
 {name:"Passo Rápido",category:"Ativa",rank:"D",cost:4,description:"Reposicionamento para criar vantagem."},
 {name:"Barreira de Mana",category:"Ativa",rank:"C",cost:5,description:"Reduz o impacto de uma ameaça sobre um aliado."},
 {name:"Pulso Mágico",category:"Ativa",rank:"C",cost:5,description:"Onda de energia para controle de área."},
 {name:"Sentidos Aguçados",category:"Passiva",rank:"E",cost:0,description:"Melhora a percepção de perigos e rastros."},
 {name:"Recuperação Acelerada",category:"Passiva",rank:"B",cost:0,description:"Aprimora a recuperação entre cenas."},
 {name:"Domínio de Mana",category:"Passiva",rank:"A",cost:0,description:"Aumenta o controle e a eficiência das habilidades."},
 {name:"Despertar Arcano",category:"Ultimate",rank:"S",cost:10,description:"Libera temporariamente o potencial máximo."}
] as const;
export const BESTIARY = [
 {name:"Goblin",rank:"E",role:"Comum",hp:18,defense:10,xp:12,habitat:"Ruínas e cavernas",traits:"Ágil; costuma agir em grupo."},
 {name:"Lobo Mágico",rank:"E",role:"Predador",hp:24,defense:12,xp:16,habitat:"Florestas e cavernas",traits:"Rastreio; investidas."},
 {name:"Lycan",rank:"D",role:"Predador",hp:38,defense:13,xp:28,habitat:"Dungeons subterrâneas",traits:"Velocidade; sentidos aguçados."},
 {name:"Aranha Gigante",rank:"D",role:"Monstro",hp:42,defense:14,xp:30,habitat:"Cavernas",traits:"Teias; emboscada."},
 {name:"Cavaleiro Esqueleto",rank:"C",role:"Elite",hp:68,defense:16,xp:55,habitat:"Criptas",traits:"Resistência; disciplina."},
 {name:"Mago Orc",rank:"B",role:"Elite",hp:92,defense:17,xp:85,habitat:"Fortalezas",traits:"Magia; liderança."},
 {name:"Elfo de Gelo",rank:"A",role:"Elite",hp:120,defense:19,xp:130,habitat:"Dungeons congeladas",traits:"Controle de área; mobilidade."},
 {name:"Formiga Alada",rank:"A",role:"Predador",hp:135,defense:20,xp:145,habitat:"Ilhas e ninhos",traits:"Voo; coordenação de enxame."},
 {name:"Demônio Nobre",rank:"A",role:"Elite",hp:155,defense:21,xp:170,habitat:"Castelos demoníacos",traits:"Mana elevada; resistência."},
 {name:"Guardião de Portal",rank:"S",role:"Chefe",hp:260,defense:24,xp:320,habitat:"Portais instáveis",traits:"Padrões especiais; grande resistência."}
] as const;
export const EQUIPMENT_CATALOG = [
 {name:"Anel de Mana",slot:"Acessório",rank:"E",bonus:"+2 PM máximo",effect:"Amplia a reserva de mana."},
 {name:"Pingente de Vitalidade",slot:"Acessório",rank:"D",bonus:"+4 PV máximo",effect:"Aumenta a resistência."},
 {name:"Manto do Vigia",slot:"Armadura",rank:"C",bonus:"+1 Defesa",effect:"Proteção leve contra ameaças mágicas."},
 {name:"Grevas do Vento",slot:"Armadura",rank:"B",bonus:"+1 Iniciativa",effect:"Favorece deslocamentos rápidos."},
 {name:"Núcleo de Mana",slot:"Material",rank:"C",bonus:"Material de aprimoramento",effect:"Uso em receitas definidas pelo mestre."},
 {name:"Poção de Recuperação",slot:"Consumível",rank:"E",bonus:"Recupera 10 PV",effect:"Uso único, conforme regras da campanha."}
] as const;
export const SHADOW_TIERS = ["Soldado","Elite","Cavaleiro","Cavaleiro de Elite","General","Marechal","Grande Marechal"] as const;
export const SHADOW_RULES = {baseSlots:3,slotsPerMilestone:2,rankUpRequirement:"O mestre aprova após marcos narrativos e feitos relevantes.",loyalty:"Sombras seguem ordens e recebem funções; não substituem os demais jogadores."} as const;
export const GUILD_ROLES = ["Mestre da Guilda","Vice-mestre","Recrutador","Líder de Equipe","Membro","Associado"] as const;
export const GATE_STATES = ["Detectado","Aberto","Incursão em andamento","Instável","Concluído","Ruptura"] as const;
export const RAID_RULES = {teamSize:{min:2,max:8},phases:["Reconhecimento","Entrada","Exploração","Chefe","Extração"],failure:"Uma incursão fracassada pode gerar consequências narrativas definidas pelo mestre."} as const;
