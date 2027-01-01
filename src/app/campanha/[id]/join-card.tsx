import { requestCampaignParticipation } from "../../campaign-actions";
export function CampaignJoinCard({campaignId,campaignName,status}:{campaignId:string;campaignName:string;status?:string}) {
 const label=status==="pending"?"Sua solicitação está aguardando aprovação.":status==="rejected"?"Sua solicitação anterior foi recusada. Fale com o administrador se precisar de uma nova análise.":null;
 return <main className="mx-auto max-w-3xl px-6 py-12">
  <a href="/painel" className="text-sm text-muted underline">← Voltar ao painel</a>
  <section className="card mt-8 !p-6">
   <p className="text-xs font-semibold tracking-[.25em] text-accent">CHRONICLE · PARTICIPAÇÃO</p>
   <h1 className="mt-2 font-display text-4xl">{campaignName}</h1>
   <p className="mt-3 text-sm text-muted">Peça acesso a esta campanha. Depois da aprovação do administrador, você poderá criar e administrar somente a sua própria ficha.</p>
   {label?<p role="status" className="mt-5 border border-accent/50 p-3 text-sm">{label}</p>:<form action={requestCampaignParticipation} className="mt-6"><input type="hidden" name="campaign" value={campaignId}/><button className="bg-ink px-5 py-3 font-semibold text-bg">Participar da campanha →</button></form>}
   <p className="mt-5 text-xs text-muted">A participação não concede acesso à administração, às regras privadas ou às fichas de outros jogadores.</p>
  </section>
 </main>;
}
