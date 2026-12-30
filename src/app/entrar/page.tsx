import { cookies } from "next/headers";
import { dictionaries, toLocale } from "@/i18n";
import { login, register } from "../auth-actions";
const input = "mt-1 block w-full border border-muted bg-bg p-2";
const button = "mt-4 bg-ink px-4 py-2 font-semibold text-bg";
export default async function Enter({ searchParams }: { searchParams: Promise<{ erro?: string; convite?: string }> }) {
  const t = dictionaries[toLocale((await cookies()).get("locale")?.value)];
  const { erro, convite } = await searchParams;
  const message = erro === "login" ? t.badLogin : erro === "cadastro" ? t.badRegister : erro === "confirme" ? t.confirmEmail : null;
  const fields = (
    <>
      <label className="mt-3 block">{t.email}<input className={input} name="email" type="email" required autoComplete="email" /></label>
      <label className="mt-3 block">{t.password}<input className={input} name="password" type="password" required minLength={8} /></label>
    </>
  );
  return (
    <main className="mx-auto max-w-sm px-6 py-10">
      {message && <p role="alert" className="border-l-4 border-accent p-3">{message}</p>}
      <form action={login}><h1 className="mt-6 font-display text-4xl">{t.enter}</h1>{fields}<button className={button}>{t.enter}</button></form>
      <form action={register}><h2 className="mt-12 font-display text-4xl">{t.register}</h2>
        <label className="mt-3 block">{t.invite}<input className={input} name="invite" required defaultValue={convite} /></label>
        {fields}<button className={button}>{t.register}</button></form>
    </main>
  );
}
