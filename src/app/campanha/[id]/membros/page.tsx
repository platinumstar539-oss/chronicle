import { requireCampaignManager } from "@/lib/campaign-access";
import { notFound } from "next/navigation";
export default async function Members({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;const db=await requireCampaignManager(id);
 const {data:campaign}=await db.from("campaigns").select("name").eq("id",id).maybeSingle();if(!campaign)notFound();
 const {data:roster,error}=await db.rpc("campaign_roster",{c:id});
 const {data:characters}=await db.from("characters").select("id,name,owner_id,image_url,sheet").eq("campaign_id",id);
 const {data:rolls}=await db.from("rolls").select("id,result,user_id,character_id,created_at").eq("campaign_id",id).order("id",{ascending:false}).limit(50);
 if(error)return <main className="mx-auto max-w-3xl px-6 py-10"><a href={`/campanha/${id}`} className="underline">Voltar</a><h1 className="mt-5 font-display text-4xl">Participantes</h1><p className="mt-4 text-red-300">Não foi possível carregar os participantes. A migração 0014 precisa ser aplicada no Supabase.</p></main>;
 return <main className="mx-auto max-w-3xl px-6 py-10"><a href={`/campanha/${id}`} className="underline">Voltar à campanha</a><h1 className="mt-5 font-display text-5xl">Participantes</h1><p className="mt-2 text-muted">{campaign.name} · {roster?.length??0} participantes</p>
 <div className="mt-8 grid gap-4">{(roster??[]).map((m:{user_id:string;display_name:string;role:string;character_names:string[]})=><article key={m.user_id} className="card"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-2xl">{m.display_name}</h2><span className="border border-accent px-3 py-1 text-xs uppercase tracking-widest text-accent">{({owner:"Proprietário",master:"Mestre",player:"Jogador",observer:"Observador"} as Record<string,string>)[m.role]??m.role}</span></div>
 {(characters??[]).filter(ch=>ch.owner_id===m.user_id).map(ch=><div key={ch.id} className="mt-4 grid gap-3 border-t border-muted pt-3 sm:grid-cols-[96px_1fr]">{ch.image_url?<img src={ch.image_url} alt={ch.name} className="h-24 w-24 object-cover"/>:<div className="grid h-24 w-24 place-items-center border border-muted text-xs text-muted">Sem imagem</div>}<div><h3 className="font-display text-xl">{ch.name}</h3><p className="text-sm text-muted">Nível {ch.sheet?.level??1} · XP {ch.sheet?.xp??0} · Nen: {ch.sheet?.nen?.primary??"A descobrir"}</p><p className="mt-1 text-xs text-muted">{Object.entries(ch.sheet?.attributes??{}).map(([k,v])=>`${k.toUpperCase()} ${v}`).join(" · ")}</p><ul className="mt-2 text-sm">{(rolls??[]).filter(r=>r.character_id===ch.id).slice(0,5).map(r=><li key={r.id}>{r.result}</li>)}</ul></div></div>)}
 {!m.character_names.length&&<p className="mt-2 text-sm text-muted">Ainda não possui personagem nesta campanha.</p>}
 </article>)}</div></main>;
}
