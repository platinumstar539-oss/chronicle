import { art } from "@/components/art";
import { GalleryImageUpload } from "@/components/gallery-image-upload";
import { createClient } from "@/lib/supabase/server";
import { BLEACH_CHARACTERS } from "@/universes/bleach/characters";
import { BLEACH_CANON_ABILITIES } from "@/universes/bleach/canon-abilities";
import { BLEACH_SKILLS } from "@/universes/bleach/rules";

const originLabels: Record<string, string> = {
  shinigami: "Shinigami",
  quincy: "Quincy",
  human: "Humano desperto",
  hollow: "Hollow",
};
const conditionLabels: Record<string, string> = {
  fullbringer: "Fullbringer",
  vizard: "Vizard",
  arrancar: "Arrancar",
};
const attributeLabels = [
  ["forca", "FOR"], ["agilidade", "AGI"], ["resistencia", "RES"],
  ["percepcao", "PER"], ["intelecto", "INT"],
  ["controleEspiritual", "CE"], ["presenca", "PRE"],
] as const;

export default async function BleachCharactersPage() {
  const db = await createClient();
  const [{ data: gallery }, { data: canManage }] = await Promise.all([
    db.from("character_gallery_images").select("slug,image_url"),
    db.rpc("is_admin"),
  ]);
  const uploaded = new Map((gallery ?? []).map((item) => [item.slug, item.image_url]));

  return (
    <main className="mx-auto max-w-6xl px-5 py-8">
      <a href="/" className="text-accent">← Chronicle</a>
      <h1 className="mt-5 font-display text-5xl sm:text-6xl">Bleach — Personagens</h1>
      <p className="mt-3 max-w-3xl text-muted">
        Fichas mecânicas de referência para o Mestre. Os valores são adaptações de campanha,
        não números oficiais. Personagens canônicos podem ultrapassar os limites de criação dos jogadores.
      </p>
      <p className="mt-4"><a className="text-accent underline" href="/bleach/shinigami">Abrir regras completas do Caminho Shinigami →</a></p>
      <p className="mt-3 border-l-4 border-accent pl-4 text-sm">
        Ichigo Kurosaki foi intencionalmente excluído: nesta campanha, os protagonistas são os personagens dos jogadores.
      </p>

      <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
        {BLEACH_CHARACTERS.map((character) => {
          const image = uploaded.get(character.id) || art(character.id);
          return (
            <article key={character.id} id={character.id} className="card overflow-hidden">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-3xl text-accent">{character.name}</h2>
                  <p className="mt-1 text-sm">NV {character.level} — {character.tier}</p>
                  <p className="mt-1 text-xs text-muted">{character.version}</p>
                </div>
                <div className="text-right text-xs text-muted">
                  <p>{originLabels[character.origin]}</p>
                  {character.condition && <p>{conditionLabels[character.condition]}</p>}
                </div>
              </div>

              {image ? (
                <img src={image} alt={character.name} loading="lazy" className="mt-4 max-h-80 w-full bg-black/20 object-contain object-left" />
              ) : (
                <div className="mt-4 flex min-h-48 items-center justify-center border border-dashed border-muted bg-black/10 px-4 text-center text-sm text-muted">
                  Imagem ainda não cadastrada para este personagem.
                  {canManage ? " Abra a ficha completa para adicionar a imagem." : ""}
                </div>
              )}

              <p className="mt-3 text-sm text-muted">{character.role} · {character.affiliation}</p>
              <dl className="mt-4 grid grid-cols-4 gap-y-3 text-center sm:grid-cols-7">
                {attributeLabels.map(([key, label]) => (
                  <div key={key}>
                    <dt className="text-xs text-muted">{label}</dt>
                    <dd className="text-lg font-semibold">{character.attributes[key]}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm font-semibold">
                PV {character.pv} · DEF {character.defense} · {character.resourceName} {character.resource} · Fôlego {character.breath}
              </p>

              <details className="mt-4 border-t border-muted pt-3">
                <summary className="cursor-pointer text-sm font-semibold text-accent">Ver ficha completa</summary>
                <p className="mt-3 text-sm">{character.profile}</p>
                <h3 className="mt-4 font-semibold">Características marcantes</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  {character.signature.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <h3 className="mt-4 font-semibold">Técnicas e habilidades — resumo da ficha</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  {character.techniques.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <section className="mt-5 border-t border-muted pt-4">
                  <h3 className="font-semibold">Catálogo canônico de habilidades</h3>
                  <p className="mt-1 text-xs text-muted">Separado da adaptação mecânica. A cronologia indica quando a habilidade aparece; conteúdo de romances oficiais está identificado à parte.</p>
                  <div className="mt-3 space-y-3">
                    {(BLEACH_CANON_ABILITIES[character.id] ?? []).map((ability) => <div key={ability.name} className="border-l-2 border-accent/70 pl-3">
                      <div className="flex flex-wrap items-center gap-2"><b className="text-sm">{ability.name}</b><span className="text-[10px] uppercase tracking-wider text-muted">{ability.status==="demonstrada"?"Demonstrada":ability.status==="confirmada_sem_demonstração"?"Confirmada, ainda não demonstrada":"Não confirmada"}</span></div>
                      <p className="mt-1 text-sm text-muted">{ability.description}</p>
                      <p className="mt-1 text-xs text-muted">Cronologia: {ability.chronology} · Fonte: {ability.source}</p>
                    </div>)}
                  </div>
                </section>
                <h3 className="mt-5 font-semibold">Perícias</h3>
                <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
                  {BLEACH_SKILLS.map(([key, label]) => (
                    <div key={key} className="flex items-center justify-between gap-2 border-b border-muted/50 pb-1 text-sm">
                      <dt className="text-muted">{label}</dt>
                      <dd className="font-semibold tabular-nums">{character.skills[key] ?? 0}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm"><b>Uso em campanha:</b> {character.campaignUse}</p>
                <p className="mt-3 text-xs text-muted">
                  Os valores representam esta versão do personagem e podem ser ajustados pelo Mestre conforme a continuidade escolhida.
                </p>
                {canManage && <GalleryImageUpload slug={character.id} initialUrl={uploaded.get(character.id) ?? null} />}
              </details>
            </article>
          );
        })}
      </div>
    </main>
  );
}
