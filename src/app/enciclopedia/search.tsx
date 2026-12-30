"use client";
import { useState } from "react";
export type Entry = { title: string; text: string; kind: string; spoiler: number };
const clean = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
export function Search({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState(0);
  const found = entries.filter((e) => e.spoiler <= level && clean(e.title + " " + e.text).includes(clean(query)));
  return (
    <>
      <div className="mt-6 flex flex-wrap gap-3">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Pesquisar" aria-label="Pesquisar" className="flex-1" />
        <select value={level} onChange={(e) => setLevel(Number(e.target.value))} aria-label="Spoilers"><option value={0}>Sem spoilers</option><option value={1}>Spoilers moderados</option><option value={2}>Todos os spoilers</option></select>
      </div>
      <p className="mt-3 text-muted">{found.length} registro(s)</p>
      {found.map((e) => <article key={e.kind + e.title} className="card mt-6"><h2 className="font-display text-2xl">{e.title}</h2><p className="text-accent">{e.kind}</p><p className="mt-2">{e.text}</p></article>)}
    </>
  );
}
