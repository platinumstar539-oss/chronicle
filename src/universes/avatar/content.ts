import type { Nation, Technique } from "./rules";
export type BendingPath="water"|"earth"|"fire"|"air"|"non_bender";
export type Unlock={id:string;name:string;path:BendingPath;level:number;requirements:string[];risk?:string};
export type AvatarTechnique=Technique&{id:string;path:BendingPath;level:number;range:string;duration:string};
const t=(id:string,name:string,path:BendingPath,style:Technique["style"],cost:number,level:number,range:string,effect:string,limit:string,duration="Instantâneo"):AvatarTechnique=>({id,name,path,style,cost,level,range,duration,effect,limit});
export const TECHNIQUES:AvatarTechnique[]=[
t("water_whip","Chicote de Água","water","forma",1,1,"6 m","Modela água em um chicote; teste de dobra causa dano leve ou desarma objeto pequeno.","Precisa de água disponível."),
t("water_wall","Muralha Fluida","water","defesa",2,1,"3 m","Ergue uma barreira que reduz um ataque recebido.","A barreira cede a impactos fortes e calor intenso.","1 rodada"),
t("water_wave","Onda Impulsora","water","controle",3,2,"8 m","Empurra alvos e altera posições no campo.","Exige volume de água suficiente."),
t("water_heal","Água Restauradora","water","especial",3,3,"Toque","Estabiliza ferimentos e recupera PV conforme teste de Medicina ou dobra.","Não regenera membros nem remove condições graves sem cena de tratamento."),
t("water_ice","Lâmina de Gelo","water","forma",2,2,"5 m","Congela água em forma cortante ou ferramenta.","Precisa de água e tempo para moldar."),
t("earth_wall","Muralha de Terra","earth","defesa",2,1,"4 m","Ergue cobertura sólida que bloqueia linha de visão e reduz dano.","Precisa de solo ou rocha acessível.","Até ser quebrada"),
t("earth_boulder","Projétil de Rocha","earth","forma",2,1,"12 m","Arremessa rocha; sucesso causa dano moderado e pode interromper movimento.","Precisa de material disponível."),
t("earth_sense","Sentido Sísmico","earth","especial",1,2,"Raio 8 m","Percebe vibrações de criaturas em contato com o solo.","Não funciona bem sobre superfícies suspensas ou muito instáveis.","Concentração"),
t("earth_bind","Prisão de Pedra","earth","controle",3,3,"6 m","Ergue pedra ao redor dos pés do alvo; pode aplicar Imobilizado.","Alvo pode resistir com teste de Força ou Atletismo."),
t("earth_metal","Dobra de Metal","earth","especial",3,4,"6 m","Manipula metal trabalhável para mover, prender ou deformar objetos.","Exige treinamento específico e metal adequado."),
t("fire_burst","Explosão de Fogo","fire","forma",2,1,"8 m","Rajada de fogo com dano moderado.","Alcance e potência sofrem com chuva intensa."),
t("fire_propulsion","Propulsão Ígnea","fire","movimento",2,2,"Pessoal","Impulsiona salto ou deslocamento curto.","Não concede voo sustentado; requer espaço e controle."),
t("fire_arc","Arco de Chamas","fire","controle",3,2,"6 m","Cria zona de calor que dificulta avanço e protege passagem.","Pode atingir aliados e incendiar materiais."),
t("fire_lightning","Geração de Raios","fire","especial",5,5,"Linha 15 m","Canaliza descarga de alta potência após preparação e teste difícil.","Técnica rara; falha pode causar exaustão e exige treino narrativo."),
t("fire_redirect","Redirecionar Raio","fire","defesa",4,5,"Pessoal","Redireciona uma descarga elétrica recebida para direção segura.","Requer treinamento específico, postura e oportunidade; não anula automaticamente."),
t("air_blast","Rajada de Ar","air","forma",1,1,"8 m","Rajada que causa dano leve ou empurra um alvo.","Dano reduzido contra cobertura pesada."),
t("air_glide","Planar","air","movimento",1,1,"Pessoal","Usa corrente de ar para reduzir queda e cruzar pequenos vãos.","Não permite voo livre sustentado."),
t("air_sphere","Esfera de Ar","air","defesa",2,2,"Pessoal","Correntes circulares desviam projéteis leves e dificultam aproximação.","Exige concentração; ataques pesados atravessam."),
t("air_vacuum","Vórtice de Ar","air","controle",3,3,"Raio 5 m","Cria corrente que desloca objetos leves e desequilibra alvos.","Não remove o ar de pulmões nem incapacita automaticamente."),
t("air_flight","Voo Livre","air","especial",5,6,"Pessoal","Permite voo sustentado por domínio excepcional do ar.","Desbloqueio narrativo extraordinário; incompatível com apego material profundo na tradição mostrada.")
];
{id:"water_plant",name:"Dobra de Plantas",path:"water",level:3,requirements:["Treinar com um mestre ou comunidade que manipule água em plantas","Demonstrar controle fino de água em matéria orgânica"]},
{id:"water_blood",name:"Dobra de Sangue",path:"water",level:6,requirements:["Aprovação explícita do mestre","Evento narrativo extremo e domínio avançado de água"],risk:"Técnica coercitiva e excepcional; não é permitida como poder inicial nem garante controle inevitável."},
{id:"earth_sand",name:"Dobra de Areia",path:"earth",level:2,requirements:["Treinar em ambiente arenoso","Aprender a sentir e conduzir partículas soltas"]},
{id:"earth_metal",name:"Dobra de Metal",path:"earth",level:4,requirements:["Nível 4 ou superior","Treinamento específico e cena de descoberta do controle das impurezas"]},
{id:"earth_lava",name:"Dobra de Lava",path:"earth",level:6,requirements:["Aprovação do mestre","Condição rara e arco narrativo próprio"],risk:"Especialização excepcional, não uma escolha automática por nível."},
{id:"earth_glass",name:"Dobra de Vidro",path:"earth",level:5,requirements:["Treinamento avançado de precisão","Acesso a material e demonstração em jogo"]},
{id:"fire_lightning",name:"Dobra de Raios",path:"fire",level:5,requirements:["Domínio avançado de fogo","Treinamento de separação de energias e disciplina emocional"]},
{id:"fire_combustion",name:"Combustão",path:"fire",level:6,requirements:["Traço excepcional aprovado pelo mestre","Arco narrativo e controle muito avançado"],risk:"Não é aprendida por treino comum nem deve ser escolhida livremente na criação."},
{id:"air_spirit",name:"Projeção Espiritual",path:"air",level:4,requirements:["Treinamento espiritual específico","Disciplina e cena de separação consciente"]},
{id:"air_flight",name:"Voo Livre",path:"air",level:6,requirements:["Condição narrativa extraordinária","Domínio excepcional da dobra de ar"],risk:"Não é simplesmente uma técnica comprada com XP."},
{id:"air_flight","Voo Livre","air",6,["Condição narrativa extraordinária","Domínio excepcional da dobra de ar"],risk:"Não é simplesmente uma técnica comprada com XP."}
];
export const NON_BENDER_PATHS=[
{id:"warrior",name:"Guerreiro Marcial",summary:"Combate técnico, postura, leitura de ritmo e uso de armas.",features:["Postura defensiva: reação para reduzir dano uma vez por rodada.","Contra-ataque: após defender com sucesso, reposiciona-se ou pressiona o adversário.","Especialização em arma: escolha uma família de armas e receba vantagem narrativa ao utilizá-la."]},
{id:"chi_blocker",name:"Bloqueador de Chi",summary:"Precisão, mobilidade e interrupção temporária do fluxo físico do oponente.",features:["Golpe de pressão: em acerto, pode impor Desorientado ou Instável.","Sequência acrobática: deslocamento curto antes ou depois de ataque.","Exige contato próximo; armadura, distância e resistência podem impedir o efeito."]},
{id:"engineer",name:"Engenheiro e Inventor",summary:"Ferramentas, armadilhas, veículos e soluções técnicas.",features:["Preparar equipamento útil entre cenas.","Criar dispositivo com custo, tempo, materiais e risco definidos pelo mestre.","Não cria soluções ilimitadas nem substitui perícias de outros personagens."]},
{id:"strategist",name:"Estrategista",summary:"Leitura de campo, coordenação, investigação e liderança.",features:["Analisar adversário para revelar uma abertura plausível.","Coordenar aliado: bônus situacional quando a equipe segue um plano.","Preparação exige informação e tempo; não prevê o futuro."]}
] as const;
export const AVATAR_STATE={name:"Estado Avatar",unlock:["Ser reconhecido como Avatar na história e ter vínculo com o ciclo de vidas passadas.","Desbloquear acesso ao Estado por orientação, crise ou marco narrativo aprovado pelo mestre."],cost:6,benefit:"Por até 3 rodadas, recebe +2 em testes de dobra e pode usar técnicas de grande escala aprovadas; cada uso consome energia e pode gerar exaustão.",limit:"Não é forma inicial nem desbloqueio por XP isolado. Perda de controle, consequências emocionais e risco narrativo são decididos em conjunto com o mestre.",mastery:"Domínio completo permite ativação voluntária e controle consistente, após arco de treinamento."} as const;
export const NATION_PATHS:Record<Nation,BendingPath>={tribo_da_agua:"water",reino_da_terra:"earth",nacao_do_fogo:"fire",nacoes_do_ar:"air"};
export function availableTechniques(path:BendingPath,level:number,unlocked:string[]=[]){return TECHNIQUES.filter(x=>x.path===path&&x.level<=level&&(x.level<4||unlocked.includes(x.id)));}
export function bendingTestBonus(attribute:number,skill:number,environmental:number=0){return attribute+skill+Math.max(-2,Math.min(2,environmental));}
export function resolveAvatarAttack(total:number,defense:number,technique:AvatarTechnique){const success=total>=defense;return {success,damage:success?Math.max(1,Math.ceil(technique.cost/2)+Math.max(0,total-defense-4)):0,margin:total-defense,condition:success&&technique.style==="controle"?"Instável":null};}
