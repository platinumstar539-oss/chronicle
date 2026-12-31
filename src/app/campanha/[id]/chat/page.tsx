import { requireCampaignManager } from "@/lib/campaign-access";
import { Refresh } from "@/components/refresh";
import { sendMessage } from "../../../combat-actions";
const channels: Record<string, string> = { geral: "Geral", historia: "História", avisos: "Avisos", duvidas: "Dúvidas", planejamento: "Planejamento", offtopic: "Off-topic" };
export default async function Chat({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ canal?: string }> }) {
  const { canal } = await searchParams;
  const channel = canal && canal in channels ? canal : "geral";
  const { id } = await params;
  const db = await requireCampaignManager(id);
  const { data } = await db.from("messages").select().eq("campaign_id", id).eq("channel", channel).order("id", { ascending: false }).limit(50);
  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <Refresh />
      <a href={`/campanha/${id}`} className="underline">Voltar à campanha</a>
      <h1 className="mt-4 font-display text-5xl">Chat</h1>
      <nav className="mt-4 flex flex-wrap gap-2">{Object.entries(channels).map(([k, n]) => <a key={k} href={`?canal=${k}`} aria-current={k === channel ? "page" : undefined} className="border-2 border-ink px-3 py-1 aria-[current=page]:bg-accent">{n}</a>)}</nav>
      <ul className="card mt-6 flex max-h-[60vh] flex-col-reverse overflow-y-auto">{data?.map((m) => <li key={m.id} className="break-words py-1"><b className="text-accent">{m.author}:</b> {m.body}</li>)}</ul>
      <form action={sendMessage} className="mt-4 flex gap-3"><input type="hidden" name="campaign" value={id} /><input type="hidden" name="channel" value={channel} /><input name="body" required maxLength={1000} className="flex-1" placeholder="Mensagem" /><button className="bg-ink px-4 py-2 font-semibold text-bg">Enviar</button></form>
    </main>
  );
}
