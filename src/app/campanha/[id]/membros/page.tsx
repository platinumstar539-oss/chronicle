import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function Members({params}:{params:Promise<{id:string}>}) {
 const {id}=await params; const db=await createClient();
 const {data:campaign}=await db.from("campaigns").select("name").eq("id",id).maybeSingle();
 if(!campaign) notFound();
 const {data:roster,error}=await db.rpc("campaign_roster",{c:id});
 if(error) return <main className="mx-auto max-w-3xl px-6 py-10"><a href={`/campanha/${id}`} className="underline">Voltar</a><h1 className="mt-5 font-display text-4xl">Participantes</h1><p className="mt-4 text-red-300">Não foi possível carregar os participantes. A migração 0014 precisa ser aplicada no Supabase.</p></main>;
 return <main className="mx-auto max-w-3xl px-6 py-10"><a href={`/campanha/${id}`} className="underline">Voltar à campanha</a><h1 className="mt-5 font-display text-5xl">Participantes</h1><p className="mt-2 text-muted">{campaign.name} · {roster?.length??0} participantes</p><div className="mt-8 grid gap-3">{(roster??[]).map((m:{user_id:string;display_name:string;role:string;character_names:string[]})=><article key={m.user_id} className="card"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-2xl">{m.display_name}</h2><span className="border border-accent px-3 py-1 text-xs uppercase tracking-widest text-accent">{({owner:"Proprietário",master:"Mestre",player:"Jogador",observer:"Observador"} as Record<string,string>)[m.role]??m.role}</span></div><p className="mt-2 text-sm text-muted">{m.character_names.length?m.character_names.join(" · "):"Ainda não possui personagem nesta campanha."}</p></article>)}</div></main>;
}
