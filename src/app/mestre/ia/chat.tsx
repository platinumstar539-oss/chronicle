"use client";

import { FormEvent, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const welcome: Message = {
  role: "assistant",
  content: "Olá, mestre! Sou a Chronicle AI. Posso ajudar a criar NPCs, inimigos, missões, encontros, histórias e organizar suas ideias. O que vamos preparar?",
};

export default function ChronicleAIChat() {
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || busy) return;

    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setDraft("");
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/chronicle-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12).filter((message) => message !== welcome) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível falar com a IA.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado. Tente novamente.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="overflow-hidden border-2 border-white bg-[#101112] shadow-[8px_8px_0_rgb(var(--accent))]">
      <div className="flex items-center justify-between border-b-2 border-white bg-[#1b1c1e] px-4 py-3">
        <div>
          <p className="font-display text-xl">Sala de planejamento</p>
          <p className="text-xs text-muted">Assistente de campanha</p>
        </div>
        <span className="flex items-center gap-2 text-xs text-green-300"><span className="h-2 w-2 rounded-full bg-green-400" /> PRONTA</span>
      </div>

      <div className="flex min-h-[360px] max-h-[58vh] flex-col gap-4 overflow-y-auto p-4 sm:p-6" aria-live="polite">
        {messages.map((message, index) => (
          <div key={`${index}-${message.role}`} className={`max-w-[92%] whitespace-pre-wrap border-2 px-4 py-3 sm:max-w-[82%] ${message.role === "user" ? "ml-auto border-accent bg-[#242020]" : "mr-auto border-white/50 bg-[#1b1c1e]"}`}>
            <p className="mb-2 text-[10px] uppercase tracking-[.2em] text-accent">{message.role === "user" ? "Mestre" : "Chronicle AI"}</p>
            <p className="text-sm leading-6">{message.content}</p>
          </div>
        ))}
        {busy && <div className="mr-auto border border-white/40 px-4 py-3 text-sm text-muted">Chronicle AI está preparando a resposta...</div>}
        {error && <p role="alert" className="border-l-4 border-red-400 bg-red-950/30 px-3 py-2 text-sm text-red-200">{error}</p>}
      </div>

      <form onSubmit={send} className="border-t-2 border-white bg-[#1b1c1e] p-3 sm:p-4">
        <label htmlFor="chronicle-prompt" className="mb-2 block text-xs uppercase tracking-widest text-muted">Sua instrução</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <textarea id="chronicle-prompt" value={draft} onChange={(event) => setDraft(event.target.value)} rows={3} maxLength={6000} placeholder="Ex.: Crie um NPC comerciante para uma região perigosa..." className="min-h-[76px] flex-1 resize-y border border-white/40 bg-black p-3 text-sm text-white outline-none focus:border-accent" disabled={busy} />
          <button type="submit" disabled={busy || !draft.trim()} className="min-h-12 border-2 border-accent bg-accent px-6 font-display text-xl text-black disabled:cursor-not-allowed disabled:opacity-40">Enviar</button>
        </div>
        <p className="mt-2 text-[11px] text-muted">Não envie senhas, chaves de API ou dados pessoais.</p>
      </form>
    </section>
  );
}
