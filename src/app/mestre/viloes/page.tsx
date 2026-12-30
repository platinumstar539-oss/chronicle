import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
const items = [
  ["Nera, a Colecionadora de Nomes (S)", "Arquiva objetos descartados e as histórias de quem os perdeu. Jinki: Índice, um livro de registro. Técnicas: Marca de Inventário, Página Rasgada, Catálogo Cruzado.\nLimites: não lê pensamentos nem rastreia o que nunca observou. Fraqueza: subestima vínculos que não se arquivam."],
  ["Brask, o Rei do Desmonte (A+)", "Lidera um grupo numa zona industrial abandonada. Jinki: Marco, placas de sinalização. Técnicas: Linha de Bloqueio, Muralha de Retalho, Zona de Desmonte.\nLimites: não cria matéria e precisa de material solto. Fraqueza: a necessidade de controle o torna previsível."],
  ["Madrela, a Costureira de Sucatas (A)", "Abriga esquecidos, mas exige obediência. Jinki: Remendo, carretel de linha grossa. Técnicas: Ponto de União, Bainha Protetora, Costura de Emergência.\nLimites: não controla corpos; os remendos cedem. Fraqueza: confunde proteção com posse."],
  ["O Eco (S*)", "Presença que repete sons e fragmentos antigos; ninguém sabe o que é. Manifestações: Repetição, Falso Caminho, Memória de Sucata.\nLimites: não prevê o futuro nem cria informação nova."],
  ["Aventura: Ecos da Sucata", "2 a 3 sessões, 2 a 4 jogadores. Materiais sumiram de uma área de descarte.\n1. O pedido.\n2. A área de descarte: pistas e marcas.\n3. Descoberta: uma criatura reúne materiais.\n4. Conter, afastar, compreender ou contornar.\n5. Consequências e XP."],
  ["Segredo da aventura", "A criatura junta materiais num ponto específico, talvez como reação ao ambiente, não por maldade. O motivo é descoberto na investigação."],
];
export default async function Villains() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/entrar");
  const { data } = await db.from("campaign_members").select("role").eq("user_id", user.id).in("role", ["owner", "master"]).limit(1);
  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <h1 className="font-display text-5xl">Vilões e aventura</h1>
      {data?.length ? items.map(([title, text]) => <details key={title} className="card mt-6"><summary className="cursor-pointer font-display text-2xl">{title}</summary><p className="mt-2 whitespace-pre-line">{text}</p></details>)
        : <p className="mt-6">Disponível para quem mestra uma campanha.</p>}
    </main>
  );
}
