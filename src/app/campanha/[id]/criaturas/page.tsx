import { requireCampaignManager } from "@/lib/campaign-access";
import { addCreature, creatureAction } from "../../../extra-actions";
const fields = [["local", "Localização"], ["comportamento", "Comportamento"], ["vitalidade", "Vitalidade-base"], ["defesa", "Defesa"], ["movimento", "Movimento"], ["ataque", "Ataque"], ["dano", "Dano"], ["habilidades", "Habilidades"], ["resistencias", "Resistências"], ["fraquezas", "Fraquezas"], ["xp", "XP"], ["recompensas", "Recompensas"]];
export default async function Creatures({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await requireCampaignManager(id);
  const { data: gm } = await db.rpc("has_role", { c: id, roles: ["owner", "master"] });
  const { data: list } = await db.from("creatures").select().eq("campaign_id", id).order("name");
  const hidden = <input type="hidden" name="campaign" value={id} />;
  return (
    <main className="mx-auto max-w-2xl px-6 py-8">
      <a href={`/campanha/${id}`} className="underline">Voltar à campanha</a>
      <h1 className="mt-4 font-display text-5xl">Criaturas e NPCs</h1>
      {list?.map((c) => (
        <details key={c.id} className="card mt-6"><summary className="cursor-pointer text-xl">{c.name} · {c.data.categoria}{c.secret && " (secreto)"}</summary>
          {fields.map(([k, l]) => c.data[k] && <p key={k} className="mt-1 whitespace-pre-line"><b>{l}:</b> {c.data[k]}</p>)}
          {gm && <form action={creatureAction} className="mt-3 flex gap-4">{hidden}<input type="hidden" name="id" value={c.id} /><button name="do" value="fight" className="underline">Pôr no combate</button><button name="do" value="remove" className="text-muted underline">Excluir</button></form>}
        </details>
      ))}
      {gm && (
        <fieldset><legend>Nova ficha</legend>
          <form action={addCreature} className="grid gap-2">{hidden}
            <input name="name" required placeholder="Nome" />
            <select name="categoria">{["NPC", "Comum", "Reforçado", "Elite", "Chefe", "Chefe maior"].map((n) => <option key={n}>{n}</option>)}</select>
            {fields.map(([k, l]) => <textarea key={k} name={k} rows={1} placeholder={l} />)}
            <label><input type="checkbox" name="secret" defaultChecked /> Só o mestre vê</label>
            <button className="bg-ink px-4 py-2 font-semibold text-bg">Salvar</button>
          </form>
        </fieldset>
      )}
    </main>
  );
}
