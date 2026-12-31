import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { dictionaries, toLocale } from "@/i18n";
import { createClient } from "@/lib/supabase/server";
import { fieldLabels, instrumentFields, masterFields, roles, techniqueFields } from "@/universes/gachiakuta/instrument";
import { jinkiGuide } from "@/universes/gachiakuta/sheet-content";
import { Banner } from "@/components/banner";
import { approve, saveInstrument, saveTechnique } from "../../../../instrument-actions";
const box = "block w-full border border-muted bg-bg p-2";
export default async function Instrument({ params, searchParams }: { params: Promise<{ id: string; character: string }>; searchParams: Promise<{ msg?: string }> }) {
  const locale = toLocale((await cookies()).get("locale")?.value);
  const t = dictionaries[locale], L = fieldLabels[locale];
  const { id, character } = await params;
  const { msg } = await searchParams;
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");
  const { data: c } = await db.from("characters").select("name,owner_id").eq("id", character).eq("campaign_id", id).single();
  if (!c || (c.owner_id!==user.id && !((await db.rpc("has_role",{c:id,roles:["owner","master"]})).data))) notFound();
  const { data: me } = await db.from("campaign_members").select("role").eq("campaign_id", id).eq("user_id", user.id).single();
  const { data: vi } = await db.from("vital_instruments").select().eq("character_id", character).maybeSingle();
  const { data: list } = await db.from("techniques").select().eq("character_id", character);
  const gm = me?.role === "owner" || me?.role === "master";
  const hidden = <><input type="hidden" name="campaign" value={id} /><input type="hidden" name="character" value={character} /></>;
  const fields = (keys: readonly (keyof typeof L)[], data: Record<string, string> = {}) => keys.map((k) => (
    <label key={k} className="mt-2 block">{L[k]}
      {k === "role" ? <select name={k} defaultValue={data[k]} className={box}>{roles[locale].map((r, i) => <option key={r} value={roles["pt-BR"][i]}>{r}</option>)}</select>
        : k === "name" ? <input name={k} required defaultValue={data[k]} className={box} />
        : <textarea name={k} rows={2} defaultValue={data[k]} className={box} />}
    </label>
  ));
  const status = (approved: boolean, techniqueId = "") => (
    <form action={approve} className="mt-3 flex gap-4">{hidden}<input type="hidden" name="id" value={techniqueId} />
      <strong>{approved ? t.approved : t.pending}</strong>
      {gm && <button name="approved" value={String(!approved)} className="underline">{approved ? t.unapprove : t.approve}</button>}
    </form>
  );
  const technique = (x?: { id: string; cost: number; data: Record<string, string> }) => (
    <form action={saveTechnique} className="mt-2">{hidden}<input type="hidden" name="id" value={x?.id ?? ""} />
      {fields(techniqueFields, x?.data)}
      <label className="mt-2 block">{t.cost}<select name="cost" defaultValue={x?.cost ?? 1} className={box}>{[1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}</select></label>
      <button className="mt-3 bg-ink px-4 py-2 font-semibold text-bg">{t.saveTechnique}</button>
    </form>
  );
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <a href={`/campanha/${id}`} className="underline">{t.back}</a>
      <h1 className="mt-6 font-display text-5xl">{t.instrument}: {c.name}</h1>
      {msg && <p role="status" className="mt-3 border-l-4 border-accent p-3">{msg === "ok" ? t.done : t.failed}</p>}
      <Banner name="jinki" />
      <details className="card mt-4"><summary className="cursor-pointer">Como criar um Jinki</summary><p className="mt-2 whitespace-pre-line">{jinkiGuide}</p></details>
      {vi && status(vi.approved)}
      <form action={saveInstrument}>{hidden}{fields(instrumentFields, vi?.data)}
        {gm ? fields(masterFields, vi?.gm) : masterFields.map((k) => <p key={k} className="mt-2 text-muted">{L[k]}: {vi?.gm?.[k] || "-"}</p>)}
        <button className="mt-3 bg-ink px-4 py-2 font-semibold text-bg">{t.saveInstrument}</button>
      </form>
      <h2 className="mt-10 font-display text-3xl">{t.techniques}</h2>
      {list?.map((x) => (
        <details key={x.id} className="mt-4 border-l-4 border-accent pl-3">
          <summary className="cursor-pointer">{x.data.name} ({t.bond} {x.cost})</summary>
          {status(x.approved, x.id)}{technique(x)}
        </details>
      ))}
      <details className="mt-6"><summary className="cursor-pointer text-xl">{t.newTechnique}</summary>{technique()}</details>
    </main>
  );
}
