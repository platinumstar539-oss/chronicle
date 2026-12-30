import type { CSSProperties } from "react";
import { createClient } from "@/lib/supabase/server";
import { themes } from "@/universes/themes";
export default async function CampaignLayout({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await createClient();
  const { data: c } = await db.from("campaigns").select("theme,owner_id").eq("id", id).maybeSingle();
  const { data: { user } } = await db.auth.getUser();
  const theme = themes[c?.theme ?? ""] ?? themes.vermelho;
  return (
    <div className="min-h-screen bg-bg" style={{ "--accent": theme.accent, "--bg": theme.bg } as CSSProperties}>
      <div className="h-2 bg-accent" />
      {c && user?.id === c.owner_id && <p className="px-6 pt-3 text-right"><a href={`/campanha/${id}/configurar`} className="underline">Configurar campanha</a></p>}
      {children}
    </div>
  );
}
