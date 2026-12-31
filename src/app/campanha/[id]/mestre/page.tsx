import { notFound,redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { approveBleachMilestone } from "@/app/bleach-master-actions";
import { BLEACH_MILESTONES } from "@/universes/bleach/systems";
export default async function MasterTools({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:campaign}=await db.from("campaigns").select("name,universe_id").eq("id",id).maybeSingle();if(!campaign)notFound();
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",id).eq("user_id",user.id).maybeSingle();
 if(!member||!["owner","master"].includes(member.role))notFound();
 const {data:bleachCharacters}=campaign.universe_id==="bleach"?await db.from("characters").select("id,name,sheet").eq("campaign_id",id).order("name"): {data:[]};
 return <main className="mx-auto max-w-4xl px-6 py-10"><a href={`/campanha/${id}`} className="underline">Voltar à campanha</a><p className="mt-5 text-xs uppercase tracking-widest text-accent">Painel de administração</p><h1 className="mt-2 font-display text-5xl">Ferramentas do mestre</h1><p className="mt-2 text-muted">{campaign.name}</p>
 <div className="mt-8 grid gap-4 sm:grid-cols-2">
 <a className="card block" href={`/campanha/${id}/membros`}><h2 className="font-display text-2xl">Participantes</h2><p className="mt-2 text-sm text-muted">Acompanhe quem está na campanha, seus personagens e os papéis de cada pessoa.</p></a>
 <a className="card block" href={`/campanha/${id}/criaturas`}><h2 className="font-display text-2xl">NPCs e criaturas</h2><p className="mt-2 text-sm text-muted">Cadastre figurantes, civis, combatentes, usuários de Nen, especialistas e grandes ameaças.</p></a>
 <a className="card block" href={`/campanha/${id}/combate`}><h2 className="font-display text-2xl">Encontros e combate</h2><p className="mt-2 text-sm text-muted">Prepare adversários, acompanhe iniciativa, recursos e condições.</p></a>
 <a className="card block" href={`/campanha/${id}/diario`}><h2 className="font-display text-2xl">Missões e segredos</h2><p className="mt-2 text-sm text-muted">Organize objetivos, informações públicas e conteúdo secreto para o grupo.</p></a>
 <a className="card block" href={`/campanha/${id}/regras`}><h2 className="font-display text-2xl">Regras de Hunter × Hunter</h2><p className="mt-2 text-sm text-muted">Consulte atributos, Nen, Hatsu, combate e progressão.</p></a>
 <a className="card block" href="/mestre/ia"><h2 className="font-display text-2xl">Chronicle AI</h2><p className="mt-2 text-sm text-muted">Planeje NPCs, encontros, habilidades e sessões com o assistente.</p></a>
 </div>
 {campaign.universe_id==="bleach"&&<section className="card mt-8"><p className="text-xs uppercase tracking-widest text-accent">Bleach · progressão</p><h2 className="mt-2 font-display text-3xl">Aprovar marcos e transformações</h2><p className="mt-2 text-sm text-muted">Apenas o Mestre pode liberar estes marcos. O nível mínimo é verificado no servidor; a justificativa narrativa deve ser confirmada na mesa.</p>
 {(bleachCharacters??[]).filter((character:any)=>character.sheet?.system==="bleach").map((character:any)=><article key={character.id} className="mt-5 border-t border-white/15 pt-4"><h3 className="font-display text-2xl">{character.name}</h3><p className="text-sm text-muted">{character.sheet.origin} · Nível {character.sheet.progression?.level??1} · Liberados: {(character.sheet.unlockedForms??[]).join(", ")||"nenhum"}</p><form action={approveBleachMilestone} className="mt-3 flex flex-wrap items-end gap-2"><input type="hidden" name="campaign" value={id}/><input type="hidden" name="character" value={character.id}/><label className="min-w-48 flex-1 text-sm">Marco<select name="milestone" className="mt-1 block w-full border border-muted bg-bg p-2">{Object.entries(BLEACH_MILESTONES).map(([key,value])=><option key={key} value={key}>{value.label} · Nv. {value.minLevel}</option>)}</select></label><button className="bg-ink px-4 py-2 font-semibold text-bg">Aprovar marco</button></form></article>)}
 </section>}
<p className="mt-6 text-sm text-muted">Aprovações de evolução e alterações de progressão permanecem sob decisão do Mestre.</p></main>;
}
