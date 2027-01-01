/** Fire Force — regras próprias de campanha. Valores são adaptação jogável, não estatísticas oficiais. */
export const FIRE_FORCE_GENERATIONS = [
 {id:"first",name:"Primeira geração",summary:"Pessoas que se tornaram Infernais; não escolhem pirocinese convencional."},
 {id:"second",name:"Segunda geração",summary:"Controla e redireciona chamas já existentes; não cria fogo do nada."},
 {id:"third",name:"Terceira geração",summary:"Gera e controla sua própria combustão; poder nasce de uma manifestação individual."},
 {id:"hybrid",name:"Manifestação híbrida",summary:"Combinação excepcional aprovada pelo Mestre; não é uma geração comum."},
] as const;
export const FIRE_FORCE_COMPANIES = Array.from({length:8},(_,i)=>({id:String(i+1),name:`Companhia Especial de Bombeiros ${i+1}`}));
export const FIRE_FORCE_ROLES = ["Soldado","Oficial","Capitão","Comandante","Pesquisador","Médico","Civil aliado"] as const;
export const FIRE_FORCE_ATTRIBUTES = ["forca","agilidade","resistencia","percepcao","intelecto","controle","presenca"] as const;
export const FIRE_FORCE_SKILLS = ["pirocinese","combate","mobilidade","pontaria","controle","percepcao","investigacao","medicina","tecnologia","estrategia","atletismo","persuasao"] as const;
export const FIRE_FORCE_RESOURCES = {heat:"Calor",stamina:"Fôlego",adolla:"Sincronia Adolla"} as const;
export const FIRE_FORCE_SUBSYSTEMS = {
 second:"Segunda geração manipula fogo presente; cada técnica exige uma fonte acessível, alcance e limite de controle.",
 third:"Terceira geração cria combustão; cada poder registra manifestação, custo de Calor, alcance, efeito e risco de superaquecimento.",
 infernal:"Infernais são ameaças/NPCs por padrão. Personagem infernal requer premissa de campanha e aprovação do Mestre.",
 adolla:"Adolla Burst e Adolla Link são fenômenos raros, narrativos e independentes da geração. Grace depende de vínculo e circunstância canônica específica.",
 combat:"Teste: 1d20 + atributo + perícia contra CD. Técnicas gastam Calor; calor excessivo causa Exaustão e reduz precisão/controle até recuperação.",
};
export const FIRE_FORCE_TECHNIQUES = [
 {id:"jet",name:"Propulsão",generation:"third",cost:2,effect:"Impulso curto para reposicionamento; exige chama ou propulsor compatível."},
 {id:"flame-shot",name:"Disparo de chama",generation:"third",cost:2,effect:"Ataque à distância; dano base 1d8 + Controle."},
 {id:"flame-control",name:"Redirecionar chama",generation:"second",cost:2,effect:"Muda direção ou forma de fogo existente; não cria combustível."},
 {id:"heat-wall",name:"Barreira térmica",generation:"second",cost:3,effect:"Reduz dano de um ataque de fogo ou cria zona de negação breve."},
 {id:"burst-step",name:"Passo explosivo",generation:"third",cost:3,effect:"Movimento explosivo e evasão; requer espaço e controle."},
 {id:"thermal-sense",name:"Leitura térmica",generation:"second",cost:1,effect:"Lê padrões de calor próximos; não revela automaticamente identidade."},
] as const;
export const FIRE_FORCE_ADOLLA = [
 {id:"burst",name:"Adolla Burst",requirement:"Evento raro definido pelo cânone e conquistado por marco narrativo."},
 {id:"link",name:"Adolla Link",requirement:"Conexão involuntária ou induzida sob condições específicas; pode causar sobrecarga."},
 {id:"grace",name:"Grace",requirement:"Condição excepcional associada a Evangelista/Adolla; nunca desbloqueio inicial."},
] as const;
export const FIRE_FORCE_PROGRESSION = [
 {level:1,xp:0,reward:"Geração, manifestação inicial e companhia (se aplicável)"},
 {level:2,xp:100,reward:"Nova técnica ou perícia"},
 {level:3,xp:250,reward:"Aprimoramento de controle"},
 {level:4,xp:450,reward:"Marco de treinamento ou especialização"},
 {level:5,xp:700,reward:"Aprimoramento de atributo"},
 {level:6,xp:1000,reward:"Técnica avançada mediante marco narrativo"},
 {level:7,xp:1400,reward:"Domínio de estilo e nova técnica"},
 {level:8,xp:1900,reward:"Marco excepcional; Adolla apenas se justificado pelo cânone"},
] as const;
