/** Chronicle — Caminho Shinigami. Regras originais de campanha inspiradas em Bleach. */
export const SHINIGAMI_RANKS = [
 {id:"academy",name:"Estudante da Academia",authority:"Sem autoridade de patrulha independente.",access:"Fundamentos de Zanjutsu, Hakuda, Hohō, Kidō e teoria espiritual."},
 {id:"unseated",name:"Shinigami sem assento",authority:"Executa missões autorizadas.",access:"Zanpakutō selada e atuação supervisionada."},
 {id:"seated",name:"Oficial de assento",authority:"Pode liderar pequenas operações.",access:"Responsabilidade por equipe ou função especializada."},
 {id:"lieutenant",name:"Tenente",authority:"Coordena a divisão na ausência do capitão.",access:"Comando operacional adjunto."},
 {id:"captain",name:"Capitão",authority:"Autoridade máxima de uma divisão.",access:"Comando de divisão; normalmente domina Bankai, com exceções narrativas raras."}
] as const;
export const SHINIGAMI_ACADEMY_CURRICULUM = [
 {id:"zanjutsu",name:"Zanjutsu",focus:"Postura, saque, cortes, defesa, distância e combate com Zanpakutō."},
 {id:"hakuda",name:"Hakuda",focus:"Combate desarmado, quedas, bloqueios, agarrões e curta distância."},
 {id:"hoho",name:"Hohō",focus:"Movimentação, Shunpo, equilíbrio, perseguição e reposicionamento."},
 {id:"kido",name:"Kidō",focus:"Hadō, Bakudō, Kaidō, encantamentos, precisão e controle espiritual."},
 {id:"reiryoku",name:"Teoria espiritual",focus:"Reiryoku, Reishi, percepção, pressão espiritual e mundos."},
 {id:"tactics",name:"Tática e dever",focus:"Patrulha, trabalho em equipe, protocolos, estratégia e proteção de almas."}
] as const;
export const SHINIGAMI_DIVISIONS = [
 {number:1,focus:"Comando, coordenação e estratégia do Gotei 13."},
 {number:2,focus:"Operações especiais, infiltração, captura e mobilidade."},
 {number:3,focus:"Operações de campo e missões gerais."},
 {number:4,focus:"Medicina, Kaidō, resgate e logística."},
 {number:5,focus:"Operações versáteis, Kidō e coordenação."},
 {number:6,focus:"Disciplina, tradição, comando e operações formais."},
 {number:7,focus:"Proteção, combate de linha e defesa de aliados."},
 {number:8,focus:"Apoio tático e operações variadas."},
 {number:9,focus:"Investigação, segurança e comunicação."},
 {number:10,focus:"Patrulha, resposta rápida e operações de campo."},
 {number:11,focus:"Combate direto e especialização em Zanjutsu."},
 {number:12,focus:"Pesquisa, desenvolvimento e análise de fenômenos espirituais."},
 {number:13,focus:"Patrulha do Mundo dos Vivos e proteção do equilíbrio das almas."}
] as const;
export const SHINIGAMI_ZANPAKUTO_CREATION = [
 {step:1,title:"Conceito",detail:"Tema, imagem, elemento ou ideia central descrita em uma frase."},
 {step:2,title:"Espírito interior",detail:"Aparência, personalidade, mundo interior, desejo e conflito. O espírito não precisa obedecer ao portador."},
 {step:3,title:"Forma selada",detail:"Aparência e estilo de arma; não concede poderes especiais automaticamente."},
 {step:4,title:"Comando",detail:"Frase curta que representa a relação com o espírito; sem bônus mecânico por si só."},
 {step:5,title:"Shikai",detail:"Uma alteração principal e até dois efeitos derivados. Registre alcance, alvos, duração, custo, teste e limite."},
 {step:6,title:"Bankai",detail:"Evolução do mesmo conceito. Exige materialização/subjugação, treinamento e marco narrativo."}
] as const;
export const SHINIGAMI_RELEASE_RULES = [
 {stage:"sealed",name:"Forma selada",unlock:"Criação do personagem.",cost:"Sem custo de liberação.",effect:"Arma funcional e técnicas básicas de Zanjutsu."},
 {stage:"shikai",name:"Shikai",unlock:"Despertar do espírito, comando e marco narrativo aprovado pelo Mestre.",cost:"3 Reiryoku para liberar; dura uma cena.",effect:"Ativa o poder central da Zanpakutō; um efeito principal por vez."},
 {stage:"bankai",name:"Bankai",unlock:"Materializar e subjugar/estabelecer domínio com o espírito, além de treino e marco narrativo.",cost:"6 Reiryoku para liberar; manutenção excepcional definida na ficha.",effect:"Evolui o conceito do Shikai; pode alterar arma, corpo, campo ou regras de combate."}
] as const;
export const SHINIGAMI_KIDO = {
 categories:[{id:"hado",name:"Hadō",purpose:"Ataque, impacto, energia e destruição."},{id:"bakudo",name:"Bakudō",purpose:"Barreiras, contenção, selamento, rastreio e utilidade."},{id:"kaido",name:"Kaidō",purpose:"Primeiros socorros, estabilização e cura espiritual."}],
 ranks:[{rank:"1–30",name:"Básico",dc:12,cost:2,effect:"Efeito localizado e curto."},{rank:"31–60",name:"Intermediário",dc:16,cost:4,effect:"Efeito forte, área pequena ou contenção relevante."},{rank:"61–80",name:"Avançado",dc:20,cost:6,effect:"Efeito complexo, área maior ou múltiplos alvos."},{rank:"81–99",name:"Mestre",dc:25,cost:9,effect:"Efeito extremo; requer treino especializado e aprovação."}],
 casting:"Teste = d20 + Controle Espiritual + Kidō contra CD. Falha consome metade do custo (arredondado para cima); falha crítica pode gerar complicação.",
 incantation:"Encantamento completo concede +2; conjuração sem encantamento sofre -2 quando o feitiço permitir.",
 healing:"Kaidō estabiliza e recupera Vitalidade conforme o grau; não remove automaticamente sequelas ou efeitos irreversíveis."
} as const;
export const SHINIGAMI_HOHO = {
 shunpo:"Shunpo básico: 2 Reiryoku e ação de movimento para deslocar até 12 m sem provocar reação por movimento.",
 advanced:"Especialista pode ampliar distância, carregar aliado ou encadear deslocamentos; cada benefício extra custa +2 Reiryoku e exige teste de Hohō.",
 limits:"Não atravessa barreiras seladas, não ignora contenções e não é teleporte literal."
} as const;
export const SHINIGAMI_SPECIALIZATIONS = [
 {id:"swordsman",name:"Espadachim",benefit:"Uma vez por rodada, ao usar Zanjutsu, troca 2 de dano por +2 Defesa até o próximo turno, ou o inverso."},
 {id:"kido-master",name:"Especialista em Kidō",benefit:"Uma vez por cena reduz em 1 o custo de um Kidō (mínimo 1), exceto Bankai e efeitos supremos."},
 {id:"flash-step",name:"Especialista em Hohō",benefit:"Uma vez por rodada, após Shunpo, recebe +2 no próximo teste de esquiva ou reposicionamento."},
 {id:"hand-to-hand",name:"Especialista em Hakuda",benefit:"Uma vez por rodada, após acertar Hakuda, pode empurrar ou desequilibrar o alvo vencendo teste resistido."},
 {id:"medic",name:"Kaidō e suporte",benefit:"Recebe +2 no teste para estabilizar ou tratar um aliado com Kaidō."}
] as const;
export const SHINIGAMI_MILESTONES = [
 {milestone:"Graduação na Academia",requirements:"Conclusão do treinamento e avaliação.",reward:"Acesso à forma selada e funções de Shinigami."},
 {milestone:"Primeira comunicação",requirements:"Treino, introspecção e cena significativa com o espírito.",reward:"Acesso à busca pelo Shikai; não garante liberação."},
 {milestone:"Despertar do Shikai",requirements:"Comando, compreensão inicial do espírito e marco narrativo.",reward:"Liberação Shikai e efeito pessoal aprovado."},
 {milestone:"Materialização",requirements:"Treinamento dedicado e capacidade de manifestar o espírito.",reward:"Inicia a conquista do Bankai."},
 {milestone:"Subjugação/domínio",requirements:"Confronto ou vínculo resolvido com o espírito e avaliação do Mestre.",reward:"Bankai desbloqueado se a história justificar."},
 {milestone:"Reconhecimento institucional",requirements:"Feitos, confiança e nomeação pela Soul Society.",reward:"Promoção de posto; não aumenta automaticamente o poder."}
] as const;
export const SHINIGAMI_BALANCE_RULES = [
 "Posto não equivale a nível: autoridade institucional e força são medidas separadas.",
 "Shikai e Bankai não são recompensas automáticas por XP; exigem treino e marcos narrativos.",
 "Cada Zanpakutō começa com um conceito central; efeitos extras devem derivar dele.",
 "Não conceda imunidade absoluta, controle mental irrestrito, morte instantânea ou manipulação temporal sem custos, condições e contrajogo.",
 "Bankai amplia o conceito existente e não apaga limitações que definem a identidade do poder.",
 "Personagens canônicos podem exceder limites de jogadores, mas a ficha deve indicar arco/versão."
] as const;
