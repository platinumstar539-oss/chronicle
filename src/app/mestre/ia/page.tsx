import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ChronicleAIChat from "./chat";

export const metadata = { title: "Chronicle AI | Chronicle" };

export default async function ChronicleAIPage() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: memberships, error } = await db
    .from("campaign_members")
    .select("campaign_id, role")
    .eq("user_id", user.id)
    .in("role", ["owner", "master"])
    .limit(1);

  const canUse = !error && Boolean(memberships?.length);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[.25em] text-accent">Assistente do mestre</p>
          <h1 className="mt-2 font-display text-5xl">Chronicle AI</h1>
          <p className="mt-4 max-w-2xl text-muted">Planeje sessões, desenvolva personagens e organize ideias para suas campanhas.</p>
        </div>
        <span className="border border-accent px-3 py-2 text-xs uppercase tracking-widest text-accent">Prévia · Fase 1</span>
      </div>
      {canUse ? (
        <ChronicleAIChat />
      ) : (
        <section className="card mt-8">
          <h2 className="font-display text-2xl">Acesso exclusivo para mestres</h2>
          <p className="mt-3 text-muted">Entre em uma campanha como proprietário ou mestre para utilizar a Chronicle AI.</p>
          {error && <p className="mt-3 text-sm text-red-300">Não foi possível verificar suas permissões. Tente novamente.</p>}
          <a href="/painel" className="mt-5 inline-block border border-accent px-4 py-2 text-accent">Ir para o painel</a>
        </section>
      )}
      <p className="mt-6 text-xs text-muted">Nesta primeira fase, a IA conversa e ajuda a produzir conteúdo. Ela ainda não altera fichas, campanhas ou arquivos automaticamente.</p>
    </main>
  );
}
