import type { CSSProperties } from "react";
import { createClient } from "@/lib/supabase/server";
import { themes } from "@/universes/themes";
export default async function CampaignLayout({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await createClient();
  const { data: c } = await db.from("campaigns").select("theme,owner_id,universe_id").eq("id", id).maybeSingle();
  const { data: { user } } = await db.auth.getUser();
  const { data: member } = await db.from("campaign_members").select("role").eq("campaign_id",id).eq("user_id",user?.id??"").maybeSingle();
  const theme = themes[c?.theme ?? ""] ?? themes.vermelho;
  const gm = member?.role === "owner" || member?.role === "master";
  const links = gm ? [
    ["", "Visão geral"], ["membros", "Participantes"], ["mesa", "Mesa e mapa"],
    ["diario", "Missões e diário"], ["combate", "Combate"], ["chat", "Chat"],
    ["criaturas", "Criaturas e NPCs"]
  ] : [["", "Minhas fichas"]];
  if (c?.universe_id === "avatar" && gm) links.push(["regras","Livro de regras de Avatar"]);
  if (c?.universe_id === "bleach" && gm) { links.push(["regras","Regras de Bleach"]); links.push(["mestre","Ferramentas do mestre"]); }
  if (c?.universe_id === "solo-leveling" && gm) { links.push(["regras","Protocolo do Sistema"]); links.push(["mestre","Painel do Sistema"]); }
  if (c?.universe_id === "hunter-x-hunter" && gm) {
    links.push(["regras","Regras de HxH"]);
    links.push(["mestre","Ferramentas do mestre"]);
  }
  return (
    <div className="min-h-screen bg-bg" style={{ "--accent": theme.accent, "--bg": theme.bg } as CSSProperties}>
      <div className="h-2 bg-accent" />
      {c && member && <header className="sticky top-0 z-30 border-b-2 border-ink bg-bg/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <a href="/painel" className="font-display text-xl underline">Painel</a>
          <nav aria-label="Painéis da campanha" className="flex flex-wrap gap-2">
            {links.map(([path,label])=><a key={path} href={`/campanha/${id}${path?"/"+path:""}`} className="border border-muted px-3 py-2 text-sm hover:border-accent hover:text-accent">{label}</a>)}
            {member.role === "owner" && <a href={`/campanha/${id}/configurar`} className="border border-accent px-3 py-2 text-sm">Configurar</a>}
          </nav>
        </div>
      </header>}
      {children}
    </div>
  );
}
