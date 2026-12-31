import { requireCampaignManager } from "@/lib/campaign-access";
import { addEntry, removeEntry } from "../../../table-actions";
export default async function Journal({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await requireCampaignManager(id);
  const { data: gm } = await db.rpc("has_role", { c: id, roles: ["owner", "master"] });
  const { data: list } = await db.from("entries").select().eq("campaign_id", id).order("created_at", { ascending: false });
  const hidden = <input type="hidden" name="campaign" value={id} />;
  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <a href={`/campanha/${id}`} className="underline">Voltar à campanha</a>
      <h1 className="mt-4 font-display text-5xl">Missões e Diário</h1>
      {gm && (
        <form action={addEntry} className="mt-6 grid gap-2">{hidden}
          <select name="kind"><option value="missao">Missão</option><option value="diario">Diário</option><option value="npc">NPC</option><option value="item">Item</option><option value="evento">Linha do tempo</option></select>
          <input name="title" required placeholder="Título" /><textarea name="body" rows={4} placeholder="Descrição" />
          <label><input type="checkbox" name="secret" /> Só o mestre vê</label>
          <button className="bg-ink px-4 py-2 font-semibold text-bg">Salvar</button>
        </form>
      )}
      {list?.map((e) => (
        <article key={e.id} className="card mt-6">
          <h2 className="font-display text-2xl">{({ missao: "Missão", diario: "Diário", npc: "NPC", item: "Item", evento: "Linha do tempo" } as Record<string, string>)[e.kind]}: {e.title}{e.secret && " (secreto)"}</h2>
          <p className="mt-2 whitespace-pre-line">{e.body}</p>
          {gm && <form action={removeEntry}>{hidden}<button name="id" value={e.id} className="mt-2 text-muted underline">Excluir</button></form>}
        </article>
      ))}
    </main>
  );
}
