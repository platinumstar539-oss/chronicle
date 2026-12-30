import { createClient } from "@/lib/supabase/server";
import { DeleteSheet } from "@/components/delete-sheet";
import { addMember } from "../../campaign-actions";
import { saveFreeSheet } from "../../free-actions";
export async function FreeCampaign({ id, name, owner, msg }: { id: string; name: string; owner: boolean; msg?: string }) {
  const { data } = await (await createClient()).from("characters").select("id,name,sheet").eq("campaign_id", id).order("name");
  const form = (c?: { id: string; name: string; sheet: { text?: string } }) => (
    <form action={saveFreeSheet} className="mt-3 grid gap-2">
      <input type="hidden" name="campaign" value={id} /><input type="hidden" name="id" value={c?.id ?? ""} />
      <input name="name" required defaultValue={c?.name} placeholder="Nome do personagem" />
      <textarea name="text" rows={10} defaultValue={c?.sheet.text} placeholder="Escreva a ficha do seu sistema: atributos, poderes, história..." />
      <button className="bg-ink px-4 py-2 font-semibold text-bg">Salvar ficha</button>
    </form>
  );
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <a href="/painel" className="underline">Painel</a>
      <h1 className="mt-6 font-display text-5xl">{name}</h1>
      <p className="mt-3 text-muted">Sistema livre</p>
      <div className="mt-4 flex flex-wrap gap-5 text-xl">{[["mesa", "Mesa e mapa"], ["diario", "Missões e diário"], ["combate", "Combate"], ["chat", "Chat"]].map(([p, n]) => <a key={p} href={`/campanha/${id}/${p}`} className="underline">{n}</a>)}</div>
      {msg && <p role="status" className="mt-3">{msg === "added" ? "Jogador adicionado." : "Não existe conta com esse e-mail."}</p>}
      {owner && <form action={addMember} className="mt-6 flex flex-wrap gap-2"><input type="hidden" name="campaign" value={id} /><input name="email" type="email" required placeholder="E-mail do jogador" /><button className="underline">Adicionar jogador</button></form>}
      {data?.map((c) => <details key={c.id} className="card mt-6"><summary className="cursor-pointer text-xl">{c.name}</summary>{form(c)}<DeleteSheet campaign={id} id={c.id} label="Apagar ficha" /></details>)}
      <details className="mt-8"><summary className="cursor-pointer font-display text-3xl">Nova ficha</summary>{form()}</details>
    </main>
  );
}
