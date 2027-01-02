import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { dictionaries, toLocale } from "@/i18n";
import { createClient } from "@/lib/supabase/server";
import { AnimeCampaignCover } from "@/components/anime-campaigns";
import { createCampaign,requestCampaignParticipation } from "../campaign-actions";
import { createInvite, revokeInvite } from "../auth-actions";
export default async function Panel({searchParams}:{searchParams:Promise<{erro?:string}>}) {
  const params = await searchParams;
  const t = dictionaries[toLocale((await cookies()).get("locale")?.value)];
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");
  const { data: admin } = await db.rpc("is_admin");
  const { data: invites } = admin ? await db.from("invitations").select().is("used_at", null).order("expires_at") : { data: [] };
  const [{ data: campaigns },{data: memberships},{data: requests}] = await Promise.all([db.rpc("chronicle_visible_campaigns"),db.rpc("my_campaign_memberships"),db.rpc("my_campaign_join_requests")]);
  const memberIds=new Set((memberships??[]).map((m:{campaign_id:string})=>m.campaign_id));
  const requestByCampaign=new Map((requests??[]).map((r:{campaign_id:string;status:string})=>[r.campaign_id,r.status]));
  const host = (await headers()).get("host") ?? "";
  const origin = `${host.startsWith("localhost") ? "http" : "https"}://${host}`;
  return <main className="mx-auto max-w-4xl px-6 py-10">
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div><p className="text-xs font-semibold tracking-[.25em] text-accent">CHRONICLE MULTIVERSE</p><h1 className="mt-2 font-display text-5xl">{t.panel}</h1></div>
      {admin&&<a href="/administracao" className="group flex items-center gap-3 border border-accent/70 bg-black/50 px-4 py-3 transition hover:bg-accent/10"><span className="grid size-10 place-items-center border border-accent text-accent"><span className="text-xl">⚙</span></span><span className="flex flex-col"><span className="text-xs uppercase tracking-widest text-muted">Acesso exclusivo</span><strong className="font-display text-xl">Administração</strong></span><span className="ml-2 text-accent">→</span></a>}
      <a href="/conta" className="group flex items-center gap-3 border border-white/20 bg-black/50 px-4 py-3 transition hover:border-accent">
        <span className="grid size-10 place-items-center bg-white text-xl font-bold text-black">C</span>
        <span className="flex flex-col"><span className="text-xs uppercase tracking-widest text-muted">Área pessoal</span><strong className="font-display text-xl">Minha conta</strong></span>
        <span className="ml-2 text-accent transition group-hover:translate-x-1">→</span>
      </a>
    </div>
    {params.erro === "criar-campanha" && <p role="alert" className="mt-5 border border-red-500/50 bg-red-950/30 p-3 text-sm">Não foi possível criar a campanha. Verifique o nome e tente novamente. Se o problema continuar, envie esta mensagem ao administrador do Chronicle.</p>}
    <a href="/chat" className="mt-5 flex items-center justify-between gap-4 border border-accent bg-[#17181a] p-4 shadow-[5px_5px_0_rgb(var(--accent))] transition hover:bg-accent/10"><span><span className="block text-xs tracking-[.2em] text-accent">CHRONICLE COMMUNITY</span><strong className="mt-1 block font-display text-2xl">Chat da comunidade</strong><span className="mt-1 block text-sm text-muted">Converse fora das campanhas e compartilhe imagens.</span></span><span className="text-3xl text-accent">→</span></a>
    <section className="card mt-8 !p-4 sm:!p-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-xs font-semibold tracking-[.25em] text-accent">CHRONICLE MULTIVERSE</p><h2 className="font-display text-4xl">{t.campaigns}</h2></div>
        <span className="text-sm text-muted">{campaigns?.length ?? 0} campanha(s)</span>
      </div>
      {campaigns?.length ? <div className="grid gap-3 sm:grid-cols-2">
        {campaigns.map((c: { id: string; name: string; universe_id: string })=><div key={c.id} className="flex min-w-0 gap-4 border border-white/15 bg-black/40 p-3 transition hover:border-accent">
          <AnimeCampaignCover universe={c.universe_id}/>
          <span className="flex min-w-0 flex-1 flex-col justify-center"><strong className="font-display text-2xl leading-tight">{c.name}</strong><span className="mt-1 text-xs uppercase tracking-wider text-muted">{c.universe_id === "solo-leveling" ? "Solo Leveling" : c.universe_id === "hunter-x-hunter" ? "Hunter × Hunter" : c.universe_id === "blue-lock" ? "Blue Lock" : c.universe_id === "bleach" ? "Bleach" : c.universe_id === "avatar" ? "Avatar: A Lenda de Aang" : c.universe_id === "fire-force" ? "Fire Force" : c.universe_id === "livre" ? "Sistema livre" : "Gachiakuta"}</span><span className="mt-3 text-sm text-accent">{memberIds.has(c.id)?"Você participa desta campanha":requestByCampaign.get(c.id)==="pending"?"Solicitação enviada":requestByCampaign.get(c.id)==="rejected"?"Solicitação recusada":"Vagas para participação"}</span></span>
          {memberIds.has(c.id)?<a href={`/campanha/${c.id}`} className="self-center whitespace-nowrap text-sm text-accent underline">Abrir →</a>:requestByCampaign.get(c.id)==="pending"||requestByCampaign.get(c.id)==="rejected"?null:<form action={requestCampaignParticipation} className="self-center"><input type="hidden" name="campaign" value={c.id}/><button className="border border-accent px-3 py-2 text-xs font-semibold text-accent hover:bg-accent hover:text-black">Participar</button></form>}
        </div>)}
      </div> : <p className="text-sm text-muted">Você ainda não participa de nenhuma campanha.</p>}
      {admin&&<form action={createCampaign} className="mt-6 flex flex-wrap gap-2 border-t border-white/15 pt-5">
        <input name="name" required maxLength={80} aria-label={t.name} placeholder={t.name} className="min-w-0 flex-1 border border-muted bg-bg p-2"/>
        <select name="universe" aria-label="Sistema"><option value="gachiakuta">Gachiakuta</option><option value="bleach">Bleach</option><option value="avatar">Avatar: A Lenda de Aang</option><option value="fire-force">Fire Force</option><option value="blue-lock">Blue Lock</option><option value="hunter-x-hunter">Hunter × Hunter</option><option value="solo-leveling">Solo Leveling</option><option value="livre">Sistema livre</option></select>
        <button className="bg-ink px-4 py-2 font-semibold text-bg">{t.createCampaign}</button>
      </form>}
    </section>
    {admin&&<section className="mt-8"><h2 className="font-display text-3xl">{t.invites}</h2><form action={createInvite}><button className="mt-3 bg-ink px-4 py-2 font-semibold text-bg">{t.createInvite}</button></form>
      {invites?.map(i=><form key={i.code} action={revokeInvite} className="mt-4 border-l-4 border-accent pl-3"><code className="break-all">{i.code}</code><p className="mt-1 break-all">Link: {origin}/entrar?convite={i.code}</p><p className="text-muted">{t.expires} {new Date(i.expires_at).toISOString().slice(0,10)}</p><button name="code" value={i.code} className="underline">{t.revoke}</button></form>)}
    </section>}
  </main>;
}
