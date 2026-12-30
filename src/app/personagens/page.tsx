import { art, Collage } from "@/components/art";
import { cast } from "./data";
export default function Characters() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="font-display text-6xl">Fichas de Personagens</h1>
      <Collage />
      <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
        {cast.map(([name, level, attrs, pv, def, breath, bond, skills, jinki, details]) => {
          const slug = name.toLowerCase(), image = art(slug);
          return (
            <article key={name} id={slug} className="card">
              <h2 className="font-display text-4xl text-accent">{name}</h2>
              {level && <p>NV {level}</p>}
              {image ? <img src={image} alt={name} loading="lazy" className="mt-3 w-full" /> : <p className="mt-3 border-2 border-dashed border-muted p-6 text-center text-muted">personagens/{slug}.png ou .gif</p>}
              <dl className="mt-3 grid grid-cols-6 text-center">{attrs.split("/").map((v, i) => <div key={i}><dt className="text-muted">{["FOR", "AGI", "RES", "PER", "INT", "PRE"][i]}</dt><dd className="text-xl font-semibold">{v}</dd></div>)}</dl>
              <p className="mt-3 font-semibold">{pv && `PV ${pv} · DEF ${def} · `}Fôlego {breath} · Vínculo {bond}</p>
              <details className="mt-3"><summary className="cursor-pointer text-accent">Ver ficha completa</summary>
                <p className="mt-2"><b>Perícias:</b> {skills}.</p><p><b>Jinki:</b> {jinki}.</p>
                {details.split(";").map((d) => <p key={d} className="mt-2">{d}</p>)}
              </details>
            </article>
          );
        })}
      </div>
    </main>
  );
}
