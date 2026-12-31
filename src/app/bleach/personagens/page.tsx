import { BLEACH_CHARACTERS } from "@/universes/bleach/characters";

const originLabels: Record<string, string> = {
  shinigami: "Shinigami",
  quincy: "Quincy",
  fullbringer: "Fullbringer",
  human: "Humano espiritualmente desperto",
  hollow: "Hollow"
};

export default function BleachCharactersPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <a href="/" className="text-accent">← Chronicle</a>
      <h1 className="mt-5 font-display text-6xl">Bleach — Personagens</h1>
      <p className="mt-3 max-w-3xl text-muted">
        Biblioteca de personagens canônicos para consulta do mestre. Estas fichas registram origem,
        afiliação, perfil narrativo e características marcantes. Os valores numéricos e níveis de
        desafio serão definidos depois que as regras próprias de Bleach estiverem fechadas.
      </p>
      <p className="mt-3 border-l-4 border-accent pl-4">
        Ichigo Kurosaki foi intencionalmente excluído. Nesta campanha, os protagonistas são os personagens dos jogadores.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {BLEACH_CHARACTERS.map((character) => (
          <article key={character.id} id={character.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h2 className="font-display text-3xl text-accent">{character.name}</h2>
              <span className="border border-accent px-2 py-1 text-xs">{originLabels[character.origin]}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{character.role} · {character.affiliation}</p>
            <p className="mt-4">{character.profile}</p>
            <h3 className="mt-4 font-semibold">Características marcantes</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {character.signature.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-4"><b>Uso em campanha:</b> {character.campaignUse}</p>
            <p className="mt-3 text-xs text-muted">Ficha narrativa — estatísticas mecânicas em elaboração.</p>
          </article>
        ))}
      </div>
    </main>
  );
}
