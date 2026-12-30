import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { dictionaries, toLocale } from "@/i18n";
import { createClient } from "@/lib/supabase/server";
import { createCampaign } from "../campaign-actions";
import { createInvite, logout, revokeInvite } from "../auth-actions";
export default async function Panel() {
  const t = dictionaries[toLocale((await cookies()).get("locale")?.value)];
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");
  const { data: admin } = await db.rpc("is_admin");
  const { data: invites } = admin ? await db.from("invitations").select().is("used_at", null).order("expires_at") : { data: [] };
  const { data: campaigns } = await db.from("campaigns").select("id,name").order("name");
  const host = (await headers()).get("host") ?? "";
  const origin = `${host.startsWith("localhost") ? "http" : "https"}://${host}`;
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <form action={logout} className="flex justify-between gap-4"><span>{user.email}</span><button className="underline">{t.logout}</button></form>
      <h1 className="mt-10 font-display text-5xl">{t.panel}</h1>
      <a href="/regras" className="mt-3 inline-block underline">Regras / Rules</a>
      <section className="mt-8">
        <h2 className="font-display text-3xl">{t.campaigns}</h2>
        {campaigns?.map((c) => <a key={c.id} href={`/campanha/${c.id}`} className="mt-2 block underline">{c.name}</a>)}
        <form action={createCampaign} className="mt-3 flex flex-wrap gap-2">
          <input name="name" required maxLength={80} aria-label={t.name} placeholder={t.name} className="border border-muted bg-bg p-2" />
          <select name="universe" aria-label="Sistema"><option value="gachiakuta">Gachiakuta</option><option value="livre">Sistema livre</option></select>
          <button className="bg-ink px-4 py-2 font-semibold text-bg">{t.createCampaign}</button>
        </form>
      </section>
      {admin && (
        <section className="mt-8">
          <h2 className="font-display text-3xl">{t.invites}</h2>
          <form action={createInvite}><button className="mt-3 bg-ink px-4 py-2 font-semibold text-bg">{t.createInvite}</button></form>
          {invites?.map((i) => (
            <form key={i.code} action={revokeInvite} className="mt-4 border-l-4 border-accent pl-3">
              <code className="break-all">{i.code}</code>
              <p className="mt-1 break-all">Link: {origin}/entrar?convite={i.code}</p>
              <p className="text-muted">{t.expires} {new Date(i.expires_at).toISOString().slice(0, 10)}</p>
              <button name="code" value={i.code} className="underline">{t.revoke}</button>
            </form>
          ))}
        </section>
      )}
    </main>
  );
}
