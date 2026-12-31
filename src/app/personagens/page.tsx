import { art } from "@/components/art";
import { GalleryImageUpload } from "@/components/gallery-image-upload";
import { createClient } from "@/lib/supabase/server";
import { cast } from "./data";
import { GACHIAKUTA_CANON_ABILITIES } from "@/universes/gachiakuta/canon-abilities";
export default async function Characters() {
  const db=await createClient();
  const [{data:gallery},{data:canManage}]=await Promise.all([
    db.from("character_gallery_images").select("slug,image_url"),
    db.rpc("is_admin")
  ]);
  const uploaded=new Map((gallery??[]).map(item=>[item.slug,item.image_url]));
  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="font-display text-6xl">Fichas de Personagens</h1>
      <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
        {cast.map(([name, level, attrs, pv, def, breath, bond, skills, jinki, details]) => {
          const slug=name.toLowerCase(),image=uploaded.get(slug)||art(slug);
          return (
            <article key={name} id={slug} className="card">
              <h2 className="font-display text-4xl text-accent">{name}</h2>
              {level&&<p>NV {level}</p>}
              {image&&<img src={image} alt={name} loading="lazy" className="mt-3 max-h-80 w-full object-contain object-left"/>}
              <dl className="mt-3 grid grid-cols-6 text-center">{attrs.split("/").map((v,i)=><div key={i}><dt className="text-muted">{["FOR","AGI","RES","PER","INT","PRE"][i]}</dt><dd className="text-xl font-semibold">{v}</dd></div>)}</dl>
              <p className="mt-3 font-semibold">{pv&&`PV ${pv} · DEF ${def} · `}Fôlego {breath} · Vínculo {bond}</p>
              <details className="mt-3"><summary className="cursor-pointer text-accent">Ver ficha completa</summary>
                <p className="mt-2"><b>Perícias:</b> {skills}.</p><p><b>Jinki:</b> {jinki}.</p>
                {details.split(";").map(d=><p key={d} className="mt-2">{d}</p>)}
                <section className="mt-5 border-t border-muted pt-4">
                  <h3 className="font-semibold">Habilidades canônicas — mangá/anime</h3>
                  <p className="mt-1 text-xs text-muted">Este catálogo registra apenas o que foi confirmado. Não transforma estimativas antigas da ficha em poderes oficiais.</p>
                  <div className="mt-3 space-y-3">
                    {(GACHIAKUTA_CANON_ABILITIES[slug]??[]).map(ability=><div key={ability.name} className="border-l-2 border-accent/70 pl-3">
                      <div className="flex flex-wrap items-center gap-2"><b className="text-sm">{ability.name}</b><span className="text-[10px] uppercase tracking-wider text-muted">{ability.status==="demonstrada"?"Demonstrada":ability.status==="confirmada_sem_demonstração"?"Confirmada, ainda não demonstrada":"Não confirmada"}</span></div>
                      <p className="mt-1 text-sm text-muted">{ability.description}</p>
                      <p className="mt-1 text-xs text-muted">Cronologia: {ability.chronology} · Fonte: {ability.source}</p>
                    </div>)}
                  </div>
                </section>
                {canManage&&<GalleryImageUpload slug={slug} initialUrl={uploaded.get(slug)??null}/>}
              </details>
            </article>
          );
        })}
      </div>
    </main>
  );
}
