import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { dictionaries, toLocale } from "@/i18n";
import { createClient } from "@/lib/supabase/server";
import { labels } from "@/universes/gachiakuta/labels";
import { addMember, setApproved } from "../../campaign-actions";
import { FreeCampaign } from "./free";
import { HunterCampaign } from "./hunter";
import { DeleteSheet } from "@/components/delete-sheet";
import { Sheet, type Character } from "./ficha";
export default async function Campaign({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string }> }) {
  const locale = toLocale((await cookies()).get("locale")?.value);
  const t = dictionaries[locale];
  const { id } = await params;
  const { msg } = await searchParams;
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");
  const { data: campaign } = await db.from("campaigns").select().eq("id", id).single();
  if (!campaign) notFound();
  const { data: me } = await db.from("campaign_members").select("role").eq("campaign_id", id).eq("user_id", user.id).single();
  if (!me) notFound();
  if (campaign.universe_id === "hunter-x-hunter") return <HunterCampaign id={id} name={campaign.name} gm={me.role === "owner" || me.role === "master"} userId={user.id} />;
  const { data: characters } = await db.from("characters").select().eq("campaign_id", id).order("name");
  const gm = me.role === "owner" || me.role === "master";
  if (campaign.universe_id !== "gachiakuta") return <FreeCampaign id={id} name={campaign.name} owner={me.role === "owner"} msg={msg} />;
  const message = msg === "added" ? t.added : msg === "noAccount" ? t.noAccount : msg === "invalid" ? t.invalidSheet : msg === "saved" ? t.saved : msg === "failed" ? t.failed : null;
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <a href="/painel" className="underline">{t.panel}</a>
      <h1 className="mt-6 font-display text-5xl">{campaign.name}</h1>
      <div className="mt-4 flex flex-wrap gap-5 text-xl"><a href={`/campanha/${id}/membros`} className="underline">Participantes</a><a href={`/campanha/${id}/mesa`} className="underline">Mesa e mapa</a><a href={`/campanha/${id}/diario`} className="underline">Missões e diário</a><a href={`/campanha/${id}/combate`} className="underline">Combate</a><a href={`/campanha/${id}/chat`} className="underline">Chat</a><a href={`/campanha/${id}/criaturas`} className="underline">Criaturas e NPCs</a></div>
      {message && <p role="status" className="mt-3 border-l-4 border-accent p-3">{message}</p>}
      {me.role === "owner" && <form action={addMember} className="mt-6 flex flex-wrap gap-2"><input type="hidden" name="campaign" value={id} /><input name="email" type="email" required aria-label={t.addPlayer} placeholder={t.addPlayer} className="border border-muted bg-bg p-2" /><button className="underline">{t.addPlayer}</button></form>}
      {(characters as Character[] | null)?.map((c) => (
        <details key={c.id} className="mt-6 border-l-4 border-accent pl-3">
          <summary className="cursor-pointer text-xl">{c.name}: {c.approved ? t.approved : t.pending}</summary>
          {c.sheet.giver !== false && <a href={`/campanha/${id}/instrumento/${c.id}`} className="mt-2 block underline">{t.instrument}</a>}
          <a href={`/campanha/${id}/inventario/${c.id}`} className="mt-2 block underline">Inventário e evolução</a>
          {gm && <form action={setApproved} className="mt-2"><input type="hidden" name="campaign" value={id} /><input type="hidden" name="id" value={c.id} /><button name="approved" value={String(!c.approved)} className="underline">{c.approved ? t.unapprove : t.approve}</button></form>}
          <DeleteSheet campaign={id} id={c.id} label={gm ? "Reprovar e apagar ficha" : "Apagar ficha"} />
          <Sheet campaign={id} t={t} label={labels[locale]} c={c} gm={gm} />
        </details>
      ))}
      <details className="mt-8"><summary className="cursor-pointer font-display text-3xl">{t.newSheet}</summary><Sheet campaign={id} t={t} label={labels[locale]} gm={gm} /></details>
    </main>
  );
}
