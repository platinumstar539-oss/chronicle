import { Doc } from "@/components/doc";
export default function Page() {
  return <Doc title="O Mundo" image="mundo" items={[
    ["Sistema de Anima", "A Anima é a energia relacionada aos sentimentos e às ligações depositadas nos objetos. Ela está na base dos Instrumentos Vitais e das feras de lixo.\nObjetos comuns não são automaticamente Jinkis. Um objeto precisa desenvolver uma ligação significativa com seu portador, e o despertar depende dessa relação. O poder está relacionado à identidade do objeto e à Anima, e o uso pode gerar consequências. A força de um instrumento não depende apenas de tamanho ou aparência."],
    ["Feras de lixo", "Armas comuns não são suficientes para eliminá-las definitivamente, devido à capacidade de regeneração."],
    ["Cleaners (zeladores)", "Organização que combate as feras de lixo e atua na proteção dos habitantes do Solo. Os personagens poderão integrar equipes e receber missões."],
    ["Raiders (vagabundos / saqueadores)", "Organização antagonista dos Cleaners, com objetivos próprios. Sua participação pode envolver conflitos, alianças e acontecimentos importantes."],
    ["Independentes", "Personagens que não pertencem a uma organização. Podem trabalhar individualmente, aceitar contratos e estabelecer alianças."],
    ["Regiões", "Seguras: locais de descanso, comércio e recuperação.\nExploráveis: recursos e ameaças moderadas.\nPerigosas: ameaças elevadas.\nExtremas: desafios excepcionais."],
    ["Watchman Series", "Equipamentos excepcionais, separados dos Jinkis comuns e super raros. Caso o personagem queira nascer com um item da série, o mestre gira um d100 e define se ele irá possuir."],
  ]} />;
}
