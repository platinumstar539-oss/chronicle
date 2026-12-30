import { cast } from "../personagens/data";
import { Search, type Entry } from "./search";
const world: [string, string, number][] = [
  ["Esfera", "Cidade suspensa que descarta lixo no mundo abaixo, com sociedade marcada pela desigualdade.", 0],
  ["Solo (Abismo)", "Mundo inferior, onde cai o descarte e vivem comunidades entre zonas seguras e perigosas.", 0],
  ["Anima", "Energia ligada aos sentimentos depositados nos objetos. Está na base dos Jinkis e das feras de lixo.", 0],
  ["Instrumento Vital (Jinki)", "Objeto com ligação significativa com o portador, pelo qual um Giver manifesta um poder.", 0],
  ["Feras de lixo", "Criaturas do lixo que se regeneram; armas comuns não as eliminam de vez.", 0],
  ["Cleaners", "Organização que combate as feras de lixo e protege os habitantes do Solo.", 1],
  ["Raiders", "Organização antagonista dos Cleaners, com objetivos próprios.", 1],
];
export default function Encyclopedia() {
  const entries: Entry[] = [
    ...world.map(([title, text, spoiler]) => ({ title, text, spoiler, kind: "Mundo" })),
    ...cast.map(([name, , , , , , , , jinki]) => ({ title: name, text: `Jinki: ${jinki}. Ficha completa na página Personagens.`, spoiler: 2, kind: "Personagem (ficha do seu RPG)" })),
  ];
  return <main className="mx-auto max-w-3xl px-6 py-8"><h1 className="font-display text-5xl">Enciclopédia</h1><Search entries={entries} /></main>;
}
