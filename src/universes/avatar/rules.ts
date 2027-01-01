export const NATIONS = ["tribo_da_agua","reino_da_terra","nacao_do_fogo","nacoes_do_ar"] as const;
export type Nation = typeof NATIONS[number];
export const NATION_LABELS: Record<Nation,string> = {
 tribo_da_agua:"Tribos da Água", reino_da_terra:"Reino da Terra", nacao_do_fogo:"Nação do Fogo", nacoes_do_ar:"Nômades do Ar"
};
export const BENDING: Record<Nation,string[]> = {
 tribo_da_agua:["Dobra de Água","Dobra de Cura","Dobra de Sangue*","Dobra de Plantas","Dobra de Gelo"],
 reino_da_terra:["Dobra de Terra","Dobra de Metal","Dobra de Areia","Dobra de Lava*","Dobra de Vidro*"],
 nacao_do_fogo:["Dobra de Fogo","Dobra de Raios","Redirecionamento de Raios","Combustão*"],
 nacoes_do_ar:["Dobra de Ar","Projeção Espiritual","Voo*"]
};
export const ATTRIBUTES=["forca","agilidade","vigor","percepcao","intelecto","espirito"] as const;
export type Attribute=typeof ATTRIBUTES[number];
export type Attributes=Record<Attribute,number>;
export const SKILLS=["atletismo","acrobacia","luta","furtividade","sobrevivencia","percepcao","investigacao","medicina","conhecimento","persuasao","intimidacao","disciplina","estrategia","oficio"] as const;
export type Skill=typeof SKILLS[number];
export type Skills=Partial<Record<Skill,number>>;
export const SKILL_LABELS:Record<Skill,string>={atletismo:"Atletismo",acrobacia:"Acrobacia",luta:"Combate",furtividade:"Furtividade",sobrevivencia:"Sobrevivência",percepcao:"Percepção",investigacao:"Investigação",medicina:"Medicina",conhecimento:"Conhecimento",persuasao:"Persuasão",intimidacao:"Intimidação",disciplina:"Disciplina",estrategia:"Estratégia",oficio:"Ofício"};
export const validAttributes=(a:Attributes)=>ATTRIBUTES.every(k=>Number.isInteger(a[k])&&a[k]>=0&&a[k]<=3)&&Object.values(a).reduce((s,n)=>s+n,0)===9;
export const validSkills=(s:Skills)=>Object.values(s).every(n=>Number.isInteger(n)&&n!>=0&&n!<=5)&&Object.values(s).reduce((t,n)=>t+(n??0),0)<=18;
export const resources=(a:Attributes)=>({pv:12+a.vigor*4,energia:8+a.espirito*3,defesa:10+a.vigor+a.percepcao,iniciativa:a.agilidade+a.percepcao});
export type Technique={name:string;style:"forma"|"defesa"|"controle"|"movimento"|"especial";cost:number;effect:string;limit:string};
export const resolveTest=(d20:number,modifier:number,difficulty:number)=>d20===1?"falha_critica":d20===20?"sucesso_critico":d20+modifier>=difficulty+5?"sucesso_superior":d20+modifier>=difficulty?"sucesso":d20+modifier<=difficulty-5?"falha_grave":"falha";
export const bendingCost=(tier:number)=>Math.max(1,Math.min(8,1+Math.floor(tier/2)));
export const ADVANCEMENT=[
 {level:1,xp:0,label:"Iniciante"},{level:2,xp:5,label:"Praticante"},{level:3,xp:12,label:"Dobrador treinado"},{level:4,xp:21,label:"Especialista"},{level:5,xp:32,label:"Mestre em formação"},{level:6,xp:45,label:"Mestre"}
] as const;
export const levelFromXp=(xp:number)=>[...ADVANCEMENT].reverse().find(x=>xp>=x.xp)?.level??1;
export const SPECIALIZATION_RULES={
 water:"Água: adaptação, fluxo, defesa e cura; cura exige treinamento e não substitui medicina.",
 earth:"Terra: firmeza, leitura de vibrações e controle de terreno; metal exige domínio avançado.",
 fire:"Fogo: pressão, mobilidade e geração de calor; raios são uma especialização rara e avançada.",
 air:"Ar: evasão, mobilidade e redirecionamento; votos dos Nômades do Ar orientam o uso não letal."
} as const;
export const LORE_NOTE="Técnicas marcadas com * são raras, avançadas ou dependentes de condições narrativas. Sangue, lava, combustão e voo não são escolhas iniciais.";
