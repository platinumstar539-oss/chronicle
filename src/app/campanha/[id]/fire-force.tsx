import { createClient } from "@/lib/supabase/server";
import { saveFireForceCharacter,setApproved } from "../../campaign-actions";
import { CampaignHeader } from "./campaign-header";
import { FIRE_FORCE_CHARACTERS,FIRE_FORCE_GENERATIONS,FIRE_FORCE_COMPANIES,FIRE_FORCE_TECHNIQUES,FIRE_FORCE_ADOLLA } from "@/universes/fire-force/rules";
type Row={id:string;name:string;owner_id:string;approved:boolean;sheet:Record<string,any>;image_url:string|null};
export async function FireForceCampaign({id,name,gm,userId,canCreate,msg}:{id:string;name:string;gm:boolean;userId:string;canCreate:boolean;msg?:string}){
 const db=await createClient();let query=db.from("characters").select("id,name,owner_id,approved,image_url,sheet").eq("campaign_id",id);if(!gm)query=query.eq("owner_id",userId);const {data}=await query.order("name");const rows=(data??[]) as Row[];
 return <main className="mx-auto max-w-5xl px-6 py-10">
 <CampaignHeader name={name} universe="fire-force" actions={gm?[{href:`/campanha/${id}/combate`,label:"Combate",detail:"Encontros e combatentes"}]:[]}>{<p className="text-sm text-muted">Fire Force · Companhias especiais e pirocinese</p>}</CampaignHeader>
 {msg&&<p role="status" className="card mt-5">{msg==="saved"?"Ficha salva.":msg==="failed"?"Não foi possível salvar a ficha.":msg==="invalid"?"Confira os dados obrigatórios.":"Ação não permitida."}</p>}
 <section className="mt-8 grid gap-4">{rows.map(c=>{const s=c.sheet??{};return <details key={c.id} className="card"><summary className="cursor-pointer font-display text-2xl">{c.name}<small className="ml-3 font-sans text-sm text-muted">{c.approved?"Aprovado":"Pendente"} · {FIRE_FORCE_GENERATIONS.find(g=>g.id===s.generation)?.name??"Geração não definida"}</small></summary>
 <div className="mt-4 grid gap-2 text-sm"><p><b>Companhia:</b> {s.company==="White-Clad"?"White-Clad":s.company==="Civil"?"Civil":s.company?FIRE_FORCE_COMPANIES.find(x=>x.id===s.company)?.name:"Não definida"}</p><p><b>Função:</b> {s.role||"Não definida"}</p><p><b>Manifestação:</b> {s.manifestation||"Não registrada"}</p><p><b>Especialidade:</b> {s.specialty||"Não registrada"}</p><p><b>Adolla:</b> {s.adolla||"Nenhuma manifestação registrada"}</p><p><b>Atributos:</b> {Object.entries(s.attributes??{}).map(([k,v])=>`${k} ${v}`).join(" · ")}</p><p><b>História:</b> {s.history||"Não registrada"}</p></div>
 {(c.owner_id===userId||gm)&&<details className="mt-4 border-t border-muted pt-3"><summary className="cursor-pointer underline">Editar ficha</summary><FireForceSheetForm campaign={id} character={c}/></details>}
 {gm&&<form action={setApproved} className="mt-3"><input type="hidden" name="campaign" value={id}/><input type="hidden" name="id" value={c.id}/><button name="approved" value={String(!c.approved)} className="underline">{c.approved?"Retirar aprovação":"Aprovar ficha"}</button></form>}
 </details>})}</section>
 {canCreate&&<details className="card mt-8"><summary className="cursor-pointer font-display text-3xl">Criar personagem</summary><FireForceSheetForm campaign={id}/></details>}
 </main>;
}
function FireForceSheetForm({campaign,character}:{campaign:string;character?:Row}){
 const s=character?.sheet??{};const attrs=s.attributes??{};
 return <form action={saveFireForceCharacter} className="mt-5 grid gap-4"><input type="hidden" name="campaign" value={campaign}/><input type="hidden" name="id" value={character?.id??""}/>
 <label>Nome do personagem<input name="name" required maxLength={80} defaultValue={character?.name??""} className="mt-1 block w-full"/></label>
 <div className="grid gap-3 sm:grid-cols-2"><label>Geração<select name="generation" defaultValue={s.generation??"third"} className="mt-1 block w-full">{FIRE_FORCE_GENERATIONS.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}<option value="none">Sem pirocinese</option></select></label><label>Companhia<select name="company" defaultValue={s.company??"8"} className="mt-1 block w-full">{FIRE_FORCE_COMPANIES.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}<option value="White-Clad">White-Clad</option><option value="Civil">Civil / independente</option></select></label></div>
 <label>Função / patente<input name="role" defaultValue={s.role??"Soldado"} className="mt-1 block w-full"/></label>
 <label>Manifestação pirocinética<textarea name="manifestation" defaultValue={s.manifestation??""} placeholder="Descreva como o poder funciona, alcance e limitações." className="mt-1 block min-h-20 w-full"/></label>
 <label>Especialidade<input name="specialty" defaultValue={s.specialty??""} placeholder="Combate, suporte, resgate, investigação..." className="mt-1 block w-full"/></label>
 <label>Adolla / fenômeno raro<input name="adolla" defaultValue={s.adolla??""} placeholder="Não concedido por padrão; requer aprovação narrativa." className="mt-1 block w-full"/></label>
 <fieldset><legend className="mb-2 font-semibold">Atributos</legend><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{["forca","agilidade","resistencia","percepcao","intelecto","controle","presenca"].map(k=><label key={k} className="text-sm capitalize">{k}<input type="number" min="0" max="30" name={k} defaultValue={attrs[k]??1} className="mt-1 block w-full"/></label>)}</div></fieldset>
 <label>História<textarea name="history" defaultValue={s.history??""} className="mt-1 block min-h-24 w-full"/></label>
 <button className="w-fit bg-ink px-5 py-3 font-semibold text-bg">{character?"Salvar alterações":"Criar ficha"}</button>
 <p className="text-xs text-muted">A criação de ficha não concede acesso a personagens de outros jogadores. Poderes especiais e fenômenos Adolla dependem de aprovação do Mestre.</p>
 </form>;
}
