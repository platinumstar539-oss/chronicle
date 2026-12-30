import { Doc } from "@/components/doc";
export default function Page() {
  return <Doc title="Regras" image="regras" items={[
    ["Testes", "1d20 + Atributo + Perícia\nExemplo: utilizo um ataque corpo a corpo e erro, é a vez do outro me bater e quero esquivar: 1d20 + Atributo (Agilidade) + Perícia (Reflexos).\nExistem perícias parecidas com atributos porque os dois são somados."],
    ["Recursos básicos", "Vitalidade máxima: 15 + (RES × 5)\nFôlego máximo: 10 + (RES × 2)\nIniciativa: 1d20 + AGI + PER\nTensão: 10 + (RES × 2)"],
    ["Condições", "Cansado: redução de 2 em testes físicos exigentes\nAtordoado: dificuldade para executar ações complexas\nImobilizado: não consegue se movimentar normalmente\nFerido: penalidades conforme a gravidade\nExausto: redução da capacidade física\nDesorientado: penalidade em testes de percepção\nInstável: dificuldade para controlar movimentos"],
    ["Pontos de desenvolvimento", "A cada nível, o personagem recebe 2 pontos de desenvolvimento.\n+1 em perícia\n+1 em atributo\nNova habilidade de Jinki: 2 pontos + requisito narrativo\nMelhorar habilidade existente: 2 pontos + requisito narrativo\nAumentar limite de recurso: 2 pontos + aprovação\nAtributos: máximo 4. Habilidades dependem do domínio do Jinki e do que ele é."],
    ["Poderes Jinki", "Simples: 3\nModerada: 2\nAvançada: 2\nExtraordinária: 1\nCada jogador possui 1 técnica simples de Jinki no início."],
    ["Recuperação", "Pausa de 10 minutos: 2 Fôlego\nDescanso de 1 hora: 4 Fôlego e 1 Foco\nDescanso completo: recupera todos os recursos\nAtendimento médico: recuperação de Vitalidade conforme tratamento"],
    ["Manutenção", "Novo: 100%\nUtilizado: 75%\nDanificado: 50%\nCrítico: 25%\nQuebrado: 0%\nA durabilidade é reduzida quando o equipamento sofre danos ou é usado em situações extremas. Dependendo do estado, recebe desvantagem e chance de perder o Jinki."],
    ["Ajuda entre jogadores", "Um personagem pode ajudar outro em um teste. Precisa justificar como está ajudando. O ajudado recebe +2. Apenas um personagem pode conceder esse bônus por teste."],
    ["Combinar Jinkis", "Ambos precisam estar conscientes, os instrumentos precisam ser compatíveis com a ação, cada um paga seu próprio custo e o mestre precisa aprovar o efeito.\nBônus de cooperação: +2 no teste principal.\nNão é permitido somar duas habilidades completas para criar um efeito ilimitado."],
    ["Dois itens", "É permitido, porém a progressão é muito mais lenta que o normal, embora a força aumente um pouco mais. Para obter dois itens, o mestre gira um dado."],
  ]} />;
}
