import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { themes } from "@/universes/themes";
import { deleteCampaign, removeMember, updateCampaign } from "../../../manage-actions";
export default async function Settings({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await createClient();
  const { data: c } = await db.from("campaigns").select("name,theme,owner_id").eq("id", id).maybeSingle();
  const { data: { user } } = await db.auth.getUser();
  if (!c || user?.id !== c.owner_id) notFound();
  const { data: players } = await db.rpc("campaign_players", { c: id });
  const hidden = <input type="hidden" name="campaign" value={id} />;
  return (
    <main className="mx-auto max-w-2xl px-6 py-8">
      <a href={`/campanha/${id}`} className="underline">Voltar à campanha</a>
      <h1 className="mt-4 font-display text-5xl">Configurar</h1>
      <fieldset><legend>Nome e tema</legend>
        <form action={updateCampaign} className="grid gap-2">{hidden}
          <input name="name" required maxLength={80} defaultValue={c.name} />
          <select name="theme" defaultValue={c.theme}>{Object.entries(themes).map(([k, t]) => <option key={k} value={k}>{t.name}</option>)}</select>
          <button className="bg-ink px-4 py-2 font-semibold text-bg">Salvar</button>
        </form>
      </fieldset>
      <fieldset><legend>Jogadores</legend>
        {(players as { id: string; email: string }[] | null)?.map((p) => <form key={p.id} action={removeMember} className="flex justify-between gap-3">{hidden}<span>{p.email}</span><button name="user" value={p.id} className="underline">Remover</button></form>)}
      </fieldset>
      <details className="card mt-8"><summary className="cursor-pointer">Apagar campanha</summary>
        <form action={deleteCampaign} className="mt-3">{hidden}<p>Apaga fichas, diário, mapa e tudo mais desta campanha. Não dá para desfazer.</p><button className="mt-3 bg-accent px-4 py-2 font-semibold">Apagar definitivamente</button></form>
      </details>
    </main>
  );
}
