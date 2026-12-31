import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { themes } from "@/universes/themes";
import { deleteCampaign, removeMember, updateCampaign } from "../../../manage-actions";
import { setMemberRole } from "../membros/role-action";
export default async function Settings({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string }> }) {
  const { id } = await params; const { msg } = await searchParams;
  const db = await createClient();
  const { data: c } = await db.from("campaigns").select("name,theme,owner_id").eq("id", id).maybeSingle();
  const { data: { user } } = await db.auth.getUser();
  if (!c || user?.id !== c.owner_id) notFound();
  const { data: players } = await db.rpc("campaign_roster", { c: id });
  const hidden = <input type="hidden" name="campaign" value={id} />;
  return <main className="mx-auto max-w-2xl px-6 py-8"><a href={`/campanha/${id}`} className="underline">Voltar à campanha</a><h1 className="mt-4 font-display text-5xl">Configurar</h1>
    {msg==="roleSaved"&&<p role="status" className="mt-3 text-green-300">Permissão atualizada.</p>}{msg==="roleFailed"&&<p role="alert" className="mt-3 text-red-300">Não foi possível alterar a permissão.</p>}
    <fieldset><legend>Nome e tema</legend><form action={updateCampaign} className="grid gap-2">{hidden}<input name="name" required maxLength={80} defaultValue={c.name}/><select name="theme" defaultValue={c.theme}>{Object.entries(themes).map(([k,t])=><option key={k} value={k}>{t.name}</option>)}</select><button className="bg-ink px-4 py-2 font-semibold text-bg">Salvar</button></form></fieldset>
    <fieldset><legend>Participantes e permissões</legend><p className="mb-3 text-sm text-muted">O proprietário mantém controle total. Mestres podem administrar a campanha; jogadores editam suas fichas; observadores têm acesso de leitura.</p>
      {(players as {user_id:string;display_name:string;role:string;character_names:string[]}[]|null)?.filter(p=>p.role!=="owner").map(p=><div key={p.user_id} className="border-b border-muted py-3"><form action={setMemberRole} className="flex flex-wrap items-center gap-2">{hidden}<input type="hidden" name="user" value={p.user_id}/><span className="min-w-32 flex-1">{p.display_name}<small className="block text-muted">{p.character_names.join(", ")||"Sem personagem"}</small></span><select name="role" defaultValue={p.role} className="border border-muted bg-bg p-2"><option value="master">Mestre</option><option value="player">Jogador</option><option value="observer">Observador</option></select><button className="underline">Salvar papel</button></form><form action={removeMember} className="mt-2">{hidden}<button name="user" value={p.user_id} className="text-sm text-red-300 underline">Remover da campanha</button></form></div>)}
    </fieldset>
    <details className="card mt-8"><summary className="cursor-pointer">Apagar campanha</summary><form action={deleteCampaign} className="mt-3">{hidden}<p>Apaga fichas, diário, mapa e tudo mais desta campanha. Não dá para desfazer.</p><button className="mt-3 bg-accent px-4 py-2 font-semibold">Apagar definitivamente</button></form></details>
  </main>;
}
