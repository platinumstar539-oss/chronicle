import { notFound,redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function MasterTools({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:campaign}=await db.from("campaigns").select("name,universe_id").eq("id",id).maybeSingle();if(!campaign)notFound();
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",id).eq("user_id",user.id).maybeSingle();
 if(!member||!["owner","master"].includes(member.role))notFound();
 return <main className="mx-auto max-w-4xl px-6 py-10"><a href={`/campanha/${id}`} className="underline">Voltar à campanha</a><p className="mt-5 text-xs uppercase tracking-widest text-accent">Painel de administração</p><h1 className="mt-2 font-display text-5xl">Ferramentas do mestre</h1><p className="mt-2 text-muted">{campaign.name}</p>
 <div className="mt-8 grid gap-4 sm:grid-cols-2">
 <a className="card block" href={`/campanha/${id}/membros`}><h2 className="font-display text-2xl">Participantes</h2><p className="mt-2 text-sm text-muted">Acompanhe quem está na campanha, seus personagens e os papéis de cada pessoa.</p></a>
 <a className="card block" href={`/campanha/${id}/criaturas`}><h2 className="font-display text-2xl">NPCs e criaturas</h2><p className="mt-2 text-sm text-muted">Cadastre figurantes, civis, combatentes, usuários de Nen, especialistas e grandes ameaças.</p></a>
 <a className="card block" href={`/campanha/${id}/combate`}><h2 className="font-display text-2xl">Encontros e combate</h2><p className="mt-2 text-sm text-muted">Prepare adversários, acompanhe iniciativa, recursos e condições.</p></a>
 <a className="card block" href={`/campanha/${id}/diario`}><h2 className="font-display text-2xl">Missões e segredos</h2><p className="mt-2 text-sm text-muted">Organize objetivos, informações públicas e conteúdo secreto para o grupo.</p></a>
 <a className="card block" href={`/campanha/${id}/regras`}><h2 className="font-display text-2xl">Regras de Hunter × Hunter</h2><p className="mt-2 text-sm text-muted">Consulte atributos, Nen, Hatsu, combate e progressão.</p></a>
 <a className="card block" href="/mestre/ia"><h2 className="font-display text-2xl">Chronicle AI</h2><p className="mt-2 text-sm text-muted">Planeje NPCs, encontros, habilidades e sessões com o assistente.</p></a>
 </div><p className="mt-6 text-sm text-muted">Aprovação de Hatsu e alterações de progressão devem continuar sob decisão do mestre.</p></main>;
}
