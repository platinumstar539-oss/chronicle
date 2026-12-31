import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "../auth-actions";

export default async function AccountPage() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");

  const created = user.created_at
    ? new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date(user.created_at))
    : "—";

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <a href="/painel" className="text-sm text-muted transition hover:text-accent">← Voltar ao painel</a>
      <p className="mt-8 text-xs font-semibold tracking-[.28em] text-accent">CHRONICLE · ÁREA PESSOAL</p>
      <h1 className="mt-3 font-display text-5xl">Minha conta</h1>
      <p className="mt-5 max-w-xl text-muted">Gerencie o acesso à sua conta Chronicle. As informações da conta ficam separadas das campanhas.</p>

      <section className="card mt-8 !p-5 sm:!p-7">
        <div className="flex items-center gap-4 border-b border-white/15 pb-5">
          <span className="grid size-14 shrink-0 place-items-center border-2 border-black bg-white font-display text-3xl text-black shadow-[4px_4px_0_rgb(var(--accent))]">
            {(user.email?.[0] ?? "C").toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[.2em] text-muted">Conta conectada</p>
            <h2 className="mt-1 break-all font-body text-lg normal-case tracking-normal">{user.email}</h2>
          </div>
        </div>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><dt className="text-xs uppercase tracking-widest text-muted">Acesso</dt><dd className="mt-1 font-semibold">Autenticado</dd></div>
          <div><dt className="text-xs uppercase tracking-widest text-muted">Conta criada em</dt><dd className="mt-1 font-semibold">{created}</dd></div>
        </dl>
      </section>

      <section className="mt-6 border border-white/15 bg-black/40 p-5">
        <h2 className="font-display text-2xl">Sessão</h2>
        <p className="mt-1 text-sm text-muted">Encerre sua sessão neste dispositivo. Você poderá entrar novamente com seu e-mail e senha.</p>
        <form action={logout} className="mt-5">
          <button className="border border-accent px-5 py-2 font-semibold text-accent transition hover:bg-accent hover:text-black">Sair da conta</button>
        </form>
      </section>
    </main>
  );
}
