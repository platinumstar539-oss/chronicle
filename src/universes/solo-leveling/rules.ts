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
