"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { moveToken } from "../../../table-actions";
export type Token = { id: string; name: string; x: number; y: number; image?: string };
export function Map({ tokens, background }: { tokens: Token[]; background?: string }) {
  const [list, setList] = useState(tokens);
  const [error, setError] = useState("");
  const dragging = useRef<string | null>(null);
  const router = useRouter();
  useEffect(() => { if (!dragging.current) setList(tokens); }, [tokens]);
  // Atualiza a cada 3 s para ver os movimentos dos outros.
  useEffect(() => { const i = setInterval(() => { if (!dragging.current) router.refresh(); }, 3000); return () => clearInterval(i); }, [router]);
  const clamp = (n: number) => Math.min(100, Math.max(0, n));
  const place = (id: string, x: number, y: number) => setList((l) => l.map((t) => (t.id === id ? { ...t, x: clamp(x), y: clamp(y) } : t)));
  // Centraliza no quadrado: a grade tem 32 x 18.
  const snap = (n: number, cells: number) => ((Math.min(cells - 1, Math.floor((n / 100) * cells)) + 0.5) * 100) / cells;
  const save = async (raw: Token) => {
    const t = { ...raw, x: snap(raw.x, 32), y: snap(raw.y, 18) };
    place(t.id, t.x, t.y);
    const ok = await moveToken(t.id, t.x, t.y);
    setError(ok ? "" : "Você não pode mover esse ícone.");
    router.refresh();
    if (!ok) setList(tokens);
  };
  return (
    <>
      <p role="alert">{error}</p>
      <div className="relative mt-2 aspect-video w-full touch-none select-none overflow-hidden border-4 border-ink bg-cover bg-center"
        style={{ backgroundImage: background ? `url(${background})` : "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)", backgroundSize: background ? "cover" : "5% 8.9%" }}>
        {list.map((t) => (
          <button key={t.id} aria-label={t.name} className="absolute -translate-x-1/2 -translate-y-1/2 cursor-grab text-center" style={{ left: `${t.x}%`, top: `${t.y}%` }}
            onPointerDown={(e) => { dragging.current = t.id; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerMove={(e) => {
              if (dragging.current !== t.id) return;
              const r = e.currentTarget.parentElement!.getBoundingClientRect();
              place(t.id, ((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
            }}
            onPointerUp={() => { if (dragging.current !== t.id) return; dragging.current = null; save(t); }}
            onPointerCancel={() => { dragging.current = null; setList(tokens); }}
            onKeyDown={(e) => {
              const d = ({ ArrowLeft: [-3.125, 0], ArrowRight: [3.125, 0], ArrowUp: [0, -5.556], ArrowDown: [0, 5.556] } as Record<string, number[]>)[e.key];
              if (!d) return;
              e.preventDefault();
              const next = { ...t, x: clamp(t.x + d[0]), y: clamp(t.y + d[1]) };
              place(t.id, next.x, next.y); save(next);
            }}>
            {t.image ? <img src={t.image} alt="" draggable={false} className="h-12 w-12 rounded-full border-2 border-accent object-cover object-top" />
              : <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-accent font-display text-xl">{t.name.slice(0, 2)}</span>}
            <span className="bg-black px-1 text-xs">{t.name}</span>
          </button>
        ))}
      </div>
    </>
  );
}
