import { createClient } from "@/lib/supabase/server";
import { addMember } from "../../campaign-actions";
import { setApproved } from "../../campaign-actions";
import { CharacterImageUpload } from "@/components/character-image-upload";
import { BleachSheetForm } from "./bleach-sheet-form";
import { BLEACH_RACIAL_TRAIT_BY_ORIGIN } from "@/universes/bleach/rules";
type Row={id:string;name:string;owner_id:string;approved:boolean;image_url:string|null;sheet:Record<string,any>};
export async function BleachCampaign({id,name,gm,userId,owner,canCreate}:{id:string;name:string;gm:boolean;userId:string;owner:boolean;canCreate:boolean}) {
 const {data}=await(await createClient()).from("characters").select("id,name,owner_id,approved,image_url,sheet").eq("campaign_id",id).order("name");
 const characters=(data??[]) as Row[];
 return <main className="mx-auto max-w-5xl px-6 py-10"><h1 className="mt-5 font-display text-5xl">{name}</h1><p className="mt-2 text-muted">Bleach · Fichas de personagem</p><a className="mt-2 inline-block underline" href={`/campanha/${id}/regras`}>Abrir livro de regras e técnicas</a>
 {owner&&<form action={addMember} className="mt-5 flex flex-wrap gap-2"><input type="hidden" name="campaign" value={id}/><input name="email" type="email" required placeholder="E-mail do participante" className="border border-muted bg-bg p-2"/><button className="underline">Adicionar participante</button></form>}
 <section className="mt-8 grid gap-4">{characters.map(c=>{const s=c.sheet??{},a=s.attributes??{},trait=(BLEACH_RACIAL_TRAIT_BY_ORIGIN as any)[s.origin];return <details key={c.id} className="card"><summary className="flex cursor-pointer items-center gap-3 text-xl">{c.image_url?<img src={c.image_url} alt="" className="h-12 w-12 rounded object-cover"/>:<span className="grid h-12 w-12 place-items-center border border-muted text-xs text-muted">Sem imagem</span>}<span>{c.name}<small className="block text-sm text-muted">{c.approved?"Aprovado":"Pendente"} · {s.origin??"Origem não definida"}</small></span></summary>
 <div className="mt-4 grid gap-3"><p><b>Condição:</b> {s.condition||"Nenhuma"} · <b>Nível:</b> {s.progression?.level??1} · <b>XP:</b> {s.progression?.xp??0}</p>
 <p><b>Passiva racial:</b> {trait?.passive.name??"—"} — {trait?.passive.description??""}</p><p><b>Atributos finais:</b> {Object.entries(a).map(([k,v])=>`${k} ${v}`).join(" · ")}</p><p><b>Recurso:</b> {s.resource?.name??"—"} {s.resource?.current??0}/{s.resource?.max??0}</p><p><b>Poder:</b> {s.powers?.personalPower||"Não registrado"}</p><p><b>Técnicas:</b> {s.powers?.techniques||"Não registradas"}</p><p><b>História:</b> {s.profile?.history||"Não registrada"}</p></div>
 {(c.owner_id===userId||gm)&&<CharacterImageUpload campaignId={id} characterId={c.id} initialUrl={c.image_url}/>}
 {(c.owner_id===userId||gm)&&<details className="mt-4 border-t border-muted pt-3"><summary className="cursor-pointer underline">Editar ficha</summary><BleachSheetForm campaign={id} character={c} gm={gm}/></details>}
 {gm&&<form action={setApproved} className="mt-3"><input type="hidden" name="campaign" value={id}/><input type="hidden" name="id" value={c.id}/><button name="approved" value={String(!c.approved)} className="underline">{c.approved?"Retirar aprovação":"Aprovar ficha"}</button></form>}
 </details>})}</section>
 {canCreate&&<details className="card mt-8"><summary className="cursor-pointer font-display text-3xl">Criar personagem</summary><BleachSheetForm campaign={id} gm={gm}/></details>}
 </main>;
}
