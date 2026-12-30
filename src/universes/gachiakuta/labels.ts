const zip = (v: string) => Object.fromEntries("forca,agilidade,resistencia,percepcao,intelecto,presenca,atletismo,acrobacia,luta,pontaria,furtividade,sobrevivencia,percepcaoP,investigacao,intuicao,conhecimento,medicina,tecnologia,persuasao,intimidacao,enganacao,reflexos,iniciativa,controleJinki,improvisacao,manutencao".split(",").map((k, i) => [k, v.split(",")[i]]));
export const labels = {
  "pt-BR": zip("Força,Agilidade,Resistência,Percepção,Intelecto,Presença,Atletismo,Acrobacia,Luta,Pontaria,Furtividade,Sobrevivência,Percepção (perícia),Investigação,Intuição,Conhecimento,Medicina,Tecnologia,Persuasão,Intimidação,Enganação,Reflexos,Iniciativa,Controle de Jinki,Improvisação,Manutenção"),
  en: zip("Strength,Agility,Endurance,Perception,Intellect,Presence,Athletics,Acrobatics,Fighting,Aim,Stealth,Survival,Awareness,Investigation,Insight,Knowledge,Medicine,Technology,Persuasion,Intimidation,Deception,Reflexes,Initiative,Jinki control,Improvisation,Maintenance"),
};
export const infoFields = ["idade","altura","origem","organizacao","ocupacao","personalidade","historia","objetivo"] as const;
export const infoLabels: Record<string, string> = { idade:"Idade", altura:"Altura", origem:"Origem", organizacao:"Organização", ocupacao:"Ocupação", personalidade:"Personalidade", historia:"História", objetivo:"Objetivo", nivel:"Nível", xp:"XP acumulado", dinheiro:"Dinheiro" };
export const progressFields = ["nivel","xp","dinheiro"] as const;
