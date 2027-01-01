import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { changeAccountRole,changeMemberRole,removeCampaignMember,reviewCampaignJoinRequest,setAccountSuspension } from "./actions";

type Membership={campaign_id:string;campaign_name:string;universe_id:string;role:"owner"|"master"|"player"|"observer"};
type AdminUser={user_id:string;email:string;display_name:string;created_at:string;last_sign_in_at:string|null;banned_until:string|null;account_role:"player"|"master";campaign_memberships:Membership[]};
const date=(value:string|null)=>value?new Intl.DateTimeFormat("pt-BR",{dateStyle:"short",timeStyle:"short"}).format(new Date(value)):"Nunca";
const roleName=(role:string)=>(({owner:"Dono",master:"Mestre",player:"Jogador",observer:"Observador"} as Record<string,string>)[role]??role);
export default async function Administration({searchParams}:{searchParams:Promise<{ok?:string;erro?:string}>}){
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:admin}=await db.rpc("is_admin");if(!admin)redirect("/painel");
 const [{data:users,error},{data:campaigns},{data:joinRequests},{data:activity}]=await Promise.all([
  db.rpc("admin_list_users"),
  db.from("campaigns").select("id,name,universe_id").order("name"),
  db.rpc("admin_list_campaign_join_requests"),
  db.rpc("admin_list_activity")
 ]);
 if(error)throw new Error("Não foi possível carregar a administração de usuários.");
 const list=(users??[]) as AdminUser[],params=await searchParams;
 return <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
  <a href="/painel" className="text-sm text-muted underline">← Voltar ao painel</a>
  <p className="mt-8 text-xs font-semibold tracking-[.28em] text-accent">CHRONICLE · CONTROLE CENTRAL</p>
  <div className="mt-2 flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-display text-5xl">Administração</h1><p className="mt-2 text-sm text-muted">Área privada do administrador principal. Gerencie contas e acessos às campanhas.</p></div><div className="border border-accent/50 bg-black/40 px-5 py-3"><p className="text-xs uppercase tracking-widest text-muted">Contas registradas</p><strong className="font-display text-3xl">{list.length}</strong></div></div>
  {params.ok&&<p role="status" className="mt-5 border border-green-500/40 bg-green-950/20 p-3 text-sm">{params.ok==="account-role"?"Papel padrão da conta atualizado.":params.ok==="suspended"?"Conta suspensa.":params.ok==="reactivated"?"Conta reativada.":params.ok==="role"?"Permissão atualizada.":params.ok==="join-approved"?"Solicitação aprovada.":params.ok==="join-rejected"?"Solicitação recusada.":"Participante removido da campanha."}</p>}
  {params.erro&&<p role="alert" className="mt-5 border border-red-500/40 bg-red-950/20 p-3 text-sm">Não foi possível concluir a ação. Confira a permissão e tente novamente.</p>}
  <section className="mt-8 grid gap-3 sm:grid-cols-3">
   <div className="card !p-4"><p className="text-xs uppercase tracking-widest text-muted">Contas</p><strong className="font-display text-3xl">{list.length}</strong></div>
   <div className="card !p-4"><p className="text-xs uppercase tracking-widest text-muted">Campanhas</p><strong className="font-display text-3xl">{campaigns?.length??0}</strong></div>
   <div className="card !p-4"><p className="text-xs uppercase tracking-widest text-muted">Participações</p><strong className="font-display text-3xl">{list.reduce((n,u)=>n+u.campaign_memberships.length,0)}</strong></div>
  </section>
  <section className="mt-8"><div className="mb-4 flex items-center justify-between gap-3"><h2 className="font-display text-3xl">Solicitações para participar</h2><span className="text-xs text-muted">{joinRequests?.length??0} pendente(s)</span></div>
   {joinRequests?.length?<div className="space-y-3">{joinRequests.map((r:{id:string;campaign_id:string;campaign_name:string;user_id:string;email:string;display_name:string;created_at:string})=><article key={r.id} className="border border-accent/40 bg-black/40 p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-display text-xl">{r.display_name||"Sem nome"}</h3><p className="text-sm text-muted">{r.email}</p><p className="mt-2 text-sm">Campanha: <b>{r.campaign_name}</b></p><p className="text-xs text-muted">Solicitado em {date(r.created_at)}</p></div><div className="flex gap-2"><form action={reviewCampaignJoinRequest}><input type="hidden" name="request" value={r.id}/><input type="hidden" name="decision" value="approved"/><button className="bg-ink px-3 py-2 text-sm font-semibold text-bg">Aprovar</button></form><form action={reviewCampaignJoinRequest}><input type="hidden" name="request" value={r.id}/><input type="hidden" name="decision" value="rejected"/><button className="border border-red-400/50 px-3 py-2 text-sm text-red-300">Recusar</button></form></div></div></article>)}</div>:<p className="border border-white/10 p-4 text-sm text-muted">Nenhuma solicitação aguardando aprovação.</p>}
  </section>
  <section className="mt-8"><div className="mb-4 flex items-center justify-between gap-3"><h2 className="font-display text-3xl">Pessoas e contas</h2><span className="text-xs text-muted">Ordenado por cadastro mais recente</span></div>
   <div className="space-y-3">{list.map(person=><article key={person.user_id} className="border border-white/15 bg-black/40 p-4 sm:p-5">
    <div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><h3 className="break-words font-display text-2xl">{person.display_name||"Sem nome"}</h3><p className="break-all text-sm text-muted">{person.email||"E-mail indisponível"}</p>
    <div className="mt-3 flex flex-wrap items-center gap-2">
     <span className="text-xs uppercase tracking-widest text-muted">Papel padrão</span>
     {person.user_id===user.id?<span className="border border-accent/40 px-2 py-1 text-xs text-accent">Administrador principal</span>:<form action={changeAccountRole} className="flex flex-wrap items-center gap-2"><input type="hidden" name="user" value={person.user_id}/><select name="role" defaultValue={person.account_role} aria-label={`Papel padrão de ${person.email}`} className="border border-white/20 bg-black px-2 py-2 text-sm"><option value="player">Jogador</option><option value="master">Mestre</option></select><button className="border border-accent px-3 py-2 text-xs font-semibold text-accent hover:bg-accent hover:text-black">Salvar papel</button></form>}
    </div>
    <p className="mt-2 text-xs text-muted">Cadastro: {date(person.created_at)} · Último login: {date(person.last_sign_in_at)}</p></div><div className="flex flex-wrap items-center gap-2"><span className={person.banned_until&&new Date(person.banned_until)>new Date()?"border border-red-400/40 px-3 py-1 text-xs text-red-300":"border border-green-400/30 px-3 py-1 text-xs text-green-300"}>{person.banned_until&&new Date(person.banned_until)>new Date()?"Acesso suspenso":"Conta ativa"}</span>{person.user_id!==user.id&&<form action={setAccountSuspension}><input type="hidden" name="user" value={person.user_id}/><input type="hidden" name="suspend" value={String(!(person.banned_until&&new Date(person.banned_until)>new Date()))}/><button className="border border-red-400/40 px-3 py-1 text-xs text-red-300">{person.banned_until&&new Date(person.banned_until)>new Date()?"Reativar conta":"Suspender conta"}</button></form>}</div></div>
    <div className="mt-4 border-t border-white/10 pt-3"><p className="text-xs font-semibold uppercase tracking-widest text-accent">Campanhas ({person.campaign_memberships.length})</p>
     {person.campaign_memberships.length?<div className="mt-2 space-y-2">{person.campaign_memberships.map(m=><div key={m.campaign_id} className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black/30 p-3"><div className="min-w-0"><a href={`/campanha/${m.campaign_id}`} className="font-semibold hover:text-accent">{m.campaign_name}</a><p className="text-xs text-muted">{m.universe_id} · {roleName(m.role)}</p></div>{m.role!=="owner"&&<div className="flex flex-wrap items-center gap-2"><form action={changeMemberRole} className="flex flex-wrap items-center gap-2"><input type="hidden" name="campaign" value={m.campaign_id}/><input type="hidden" name="user" value={person.user_id}/><select name="role" defaultValue={m.role} aria-label={`Permissão de ${person.display_name} em ${m.campaign_name}`} className="border border-white/20 bg-black px-2 py-2 text-sm"><option value="player">Jogador</option><option value="master">Mestre</option><option value="observer">Observador</option></select><button className="border border-accent px-3 py-2 text-xs font-semibold text-accent hover:bg-accent hover:text-black">Salvar</button></form><form action={removeCampaignMember}><input type="hidden" name="campaign" value={m.campaign_id}/><input type="hidden" name="user" value={person.user_id}/><button className="border border-red-400/50 px-3 py-2 text-xs text-red-300 hover:bg-red-950/40">Remover</button></form></div>}</div>)}</div>:<p className="mt-2 text-sm text-muted">Ainda não entrou em nenhuma campanha.</p>}
    </div>
   </article>)}</div>
  </section>
  <section className="mt-10">
   <div className="mb-4 flex items-center justify-between gap-3"><h2 className="font-display text-3xl">Histórico administrativo</h2><span className="text-xs text-muted">Últimas 100 ações</span></div>
   {activity?.length?<div className="space-y-2">{activity.map((entry:{id:number;actor_email:string|null;target_email:string|null;action:string;details:Record<string,unknown>;created_at:string})=><article key={entry.id} className="border border-white/10 bg-black/30 p-3 text-sm"><p className="font-semibold">{entry.action==="account_role_changed"?"Papel alterado":entry.action==="account_suspended"?"Conta suspensa":entry.action==="account_reactivated"?"Conta reativada":entry.action}</p><p className="mt-1 break-all text-muted">{entry.actor_email||"Administrador"} → {entry.target_email||"Conta indisponível"}</p><p className="mt-1 text-xs text-muted">{date(entry.created_at)}{entry.details.role? ` · ${entry.details.role==="master"?"Mestre":"Jogador"}`:""}</p></article>)}</div>:<p className="border border-white/10 p-4 text-sm text-muted">Nenhuma ação administrativa registrada ainda.</p>}
  </section>
 </main>
}
