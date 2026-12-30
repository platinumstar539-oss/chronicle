import { Doc } from "@/components/doc";
export default function Page() {
  return <><p className="px-6 pt-6"><a href="/mestre/viloes" className="underline">Vilões e aventura</a></p><Doc title="Mestre" image="mestre" items={[
    ["Organizações próprias", "O mestre pode criar organizações com: nome, história, liderança, objetivos, integrantes, território e relações políticas."],
    ["Dinheiro", "A moeda é definida pela região e pela organização da campanha. O mestre controla recompensas, comércio, contratos, materiais, reparos e serviços."],
    ["Tipos de missão", "Exploração: XP e descobertas\nEliminação: XP e materiais\nInvestigação: XP e informações\nProteção: XP e reputação\nRecuperação: XP e recursos\nSobrevivência: XP e recompensas especiais\nMissão principal: progressão da campanha"],
    ["Classificados", "Grau 5: muito baixo\nGrau 4: baixo\nGrau 3: moderado\nGrau 2: alto, Estado de Jinki\nGrau 1: muito alto, Jinki Fundido\nGrau Excepcional: estado completo com habilidades"],
    ["Vida dos inimigos", "Comum ×1\nReforçado ×1,5\nElite ×2\nChefe ×4\nChefe maior ×6\nO multiplicador é aplicado à Vitalidade-base definida pelo mestre."],
    ["Ficha de inimigo", "Nome:\nCategoria:\nLocalização:\nComportamento:\nVitalidade:\nDefesa:\nMovimento:\nAtaque:\nDano:\nHabilidades:\nResistências:\nFraquezas:\nXP:\nRecompensas:"],
  ]} /></>;
}
