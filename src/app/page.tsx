import { Banner } from "@/components/banner";
import { AnimeCampaignGrid } from "@/components/anime-campaigns";
import { cookies } from "next/headers";
import { dictionaries, toLocale } from "@/i18n";
import { setLocale } from "@/i18n/actions";

export default async function Home() {
  const locale = toLocale((await cookies()).get("locale")?.value);
  const t = dictionaries[locale];
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <form action={setLocale} aria-label={t.language} className="flex justify-end gap-4">
        {Object.keys(dictionaries).map((l) => (
          <button key={l} name="locale" value={l} aria-pressed={l === locale}
            className="py-2 text-muted aria-pressed:text-ink aria-pressed:underline">{l}</button>
        ))}
      </form>
      <Banner name="inicio" />
      <h1 className="mt-16 font-display text-7xl sm:text-9xl">Chronicle</h1>
      <p className="mt-3 max-w-md text-xl">{t.tagline}</p>
      <p className="mt-2 text-muted">{t.private}</p>
      <a href="/entrar" className="mt-6 inline-block bg-ink px-5 py-2 font-semibold text-bg">{t.enter}</a>
      <AnimeCampaignGrid />
    </main>
  );
}
