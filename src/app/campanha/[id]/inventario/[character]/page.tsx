import { createClient } from "@/lib/supabase/server";
import { labels } from "@/universes/gachiakuta/labels";
import { ATTRIBUTES, SKILL_KEYS } from "@/universes/gachiakuta/rules";
import { addItem, evolve, removeItem } from "../../../../extra-actions";
export default async function Inventory({ params }: { params: Promise<{ id: string; character: string }> }) {
  const { id, character } = await params;
  const db = await createClient();
  const { data: gm } = await db.rpc("has_role", { c: id, roles: ["owner", "master"] });
  const { data: c } = await db.from("characters").select("name,progress,owner_id").eq("id", character).single();
  const { data: items } = await db.from("items").select().eq("character_id", character).order("name");
  const hidden = <><input type="hidden" name="campaign" value={id} /><input type="hidden" name="character" value={character} /></>;
  if (!c || (!gm && c.owner_id!== (await db.auth.getUser()).data.user?.id)) return <main className="p-8">Ficha não encontrada.</main>;
  const L = labels["pt-BR"];
  return (
    <main className="mx-auto max-w-2xl px-6 py-8">
      <a href={`/campanha/${id}`} className="underline">Voltar à campanha</a>
      <h1 className="mt-4 font-display text-5xl">{c.name}</h1>
      <fieldset><legend>Inventário</legend>
        {items?.map((i) => <form key={i.id} action={removeItem} className="flex justify-between gap-3">{hidden}<span>{i.qty}× {i.name}{i.notes && `: ${i.notes}`}</span><button name="id" value={i.id} className="text-muted underline">Remover</button></form>)}
        <form action={addItem} className="mt-3 flex flex-wrap gap-2">{hidden}<input name="name" required placeholder="Item" /><input name="qty" type="number" min={0} defaultValue={1} className="w-20" /><input name="notes" placeholder="Observação" /><button className="underline">Adicionar</button></form>
      </fieldset>
      <fieldset><legend>Evolução</legend>
        <p>Nível {c.progress?.nivel || 1} · XP {c.progress?.xp || 0} · Pontos de desenvolvimento {c.progress?.pontos || 0}</p>
        {gm && <>
          <form action={evolve} className="mt-3 flex flex-wrap gap-2">{hidden}<input name="xp" type="number" defaultValue={1} className="w-20" /><button name="what" value="xp" className="underline">Dar XP</button><button name="what" value="level" className="underline">Subir nível (+2 pontos)</button></form>
          <form action={evolve} className="mt-3 flex flex-wrap gap-2">{hidden}
            <select name="what">{[...ATTRIBUTES, ...SKILL_KEYS].map((k) => <option key={k} value={k}>+1 {L[k]} (1 ponto)</option>)}<option value="jinki">Habilidade de Jinki ou recurso (2 pontos)</option></select>
            <button className="underline">Gastar</button>
          </form>
        </>}
      </fieldset>
    </main>
  );
}
