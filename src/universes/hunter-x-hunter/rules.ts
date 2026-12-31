export const ATTRIBUTES = ["for","agi","vig","int","per","tec","esp","pre"] as const;
export type Attribute = (typeof ATTRIBUTES)[number];
export type Attributes = Record<Attribute, number>;
export const ATTRIBUTE_LABELS: Record<Attribute,string> = {
  for:"Força",agi:"Agilidade",vig:"Vigor",int:"Intelecto",per:"Percepção",tec:"Técnica",esp:"Espírito",pre:"Presença"
};
export const SKILLS = [
  ["atletismo","Atletismo","for"],["luta","Luta","for"],["resistencia","Resistência","vig"],
  ["acrobacia","Acrobacia","agi"],["furtividade","Furtividade","agi"],["reflexos","Reflexos","agi"],
  ["pontaria","Pontaria","tec"],["armas","Armas","tec"],["precisao","Precisão","tec"],
  ["investigacao","Investigação","int"],["conhecimento","Conhecimento","int"],["estrategia","Estratégia","int"],
  ["percepcao","Percepção","per"],["sobrevivencia","Sobrevivência","per"],["intuicao","Intuição","per"],
  ["controleAura","Controle de Aura","tec"],["analiseNen","Análise de Nen","per"],
  ["concentracao","Concentração","esp"],["determinacao","Determinação","esp"],
  ["persuasao","Persuasão","pre"],["enganacao","Enganação","pre"],["intimidacao","Intimidação","pre"],
  ["negociacao","Negociação","pre"],["medicina","Medicina","int"]
] as const;
export type SkillKey = typeof SKILLS[number][0];
export type Skills = Record<SkillKey,number>;
export const NEN_CATEGORIES = ["Reforço","Emissão","Transformação","Materialização","Manipulação","Especialização"] as const;
export type NenCategory = typeof NEN_CATEGORIES[number];
export const NEN_DOMAINS = ["Desconhecido","Desperto","Aprendiz","Treinado","Avançado","Mestre"] as const;
export const XP_LEVELS = [0,100,250,450,700,1000,1350,1750,2200,2700,3250,3850,4500,5200,6000] as const;
export const DIFFICULTIES = [{label:"Muito fácil",dc:6},{label:"Fácil",dc:10},{label:"Moderada",dc:14},{label:"Difícil",dc:18},{label:"Muito difícil",dc:22},{label:"Extrema",dc:26},{label:"Extraordinária",dc:30}] as const;
export const resources = (a:Attributes) => ({pv:20+a.vig*5,pa:15+a.esp*4+a.tec*2});
export const validAttributes = (a:Attributes) => Object.values(a).every(v=>Number.isInteger(v)&&v>=0&&v<=3)&&Object.values(a).reduce((s,v)=>s+v,0)===12;
export const validSkills = (s:Skills) => Object.values(s).every(v=>Number.isInteger(v)&&v>=0&&v<=4)&&Object.values(s).reduce((a,b)=>a+b,0)===24;
export const validNenDomains = (category:NenCategory, domains:Record<NenCategory,number>) => {
  if (Object.values(domains).some(v=>!Number.isInteger(v)||v<0||v>5)) return false;
  if (category==="Especialização") return true;
  return NEN_CATEGORIES.every(c=>c===category ? true : domains[c]<=1);
};
export const affinityEfficiency = (category:NenCategory, primary:NenCategory) => {
  if (primary==="Especialização") return 100;
  if (category===primary) return 100;
  const adjacent:Record<string,string[]> = {
    "Reforço":["Emissão","Transformação"],"Emissão":["Reforço","Manipulação"],
    "Transformação":["Reforço","Materialização"],"Materialização":["Transformação","Manipulação"],
    "Manipulação":["Materialização","Emissão"]
  };
  if (adjacent[primary]?.includes(category)) return 80;
  return category==="Especialização" ? 0 : 60;
};
