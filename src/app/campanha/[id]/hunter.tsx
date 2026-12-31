import { createClient } from "@/lib/supabase/server";
import { ATTRIBUTES,SKILLS,resources } from "@/universes/hunter-x-hunter/rules";
import { saveHunterCharacter } from "../../hunter-actions";
import { addMember } from "../../campaign-actions";
import { CharacterImageUpload } from "@/components/character-image-upload";
import { HunterSheetForm } from "./hunter-sheet-form";
type Row={id:string;name:string;owner_id:string;approved:boolean;image_url:string|null;sheet:Record<string,any>};
export async function HunterCampaign({id,name,gm,userId,owner,canCreate}:{id:string;name:string;gm:boolean;userId:string;owner:boolean;canCreate:boolean}) {
 const db=await createClient();
 const {data}=await db.from("characters").select("id,name,owner_id,approved,image_url,sheet").eq("campaign_id",id).order("name");
 const characters=(data??[]) as Row[];
 return <main className="mx-auto max-w-5xl px-6 py-10">
  <a href="/painel" className="underline">Painel</a><h1 className="mt-5 font-display text-5xl">{name}</h1><p className="mt-2 text-muted">Hunter × Hunter · D20 · Nen</p>
  <nav className="mt-5 flex flex-wrap gap-5">
   <a className="underline" href={`/campanha/${id}/membros`}>Participantes</a><a className="underline" href={`/campanha/${id}/regras`}>Regras</a>
   {gm&&<a className="underline" href={`/campanha/${id}/mestre`}>Ferramentas do mestre</a>}
   {owner&&<a className="underline" href={`/campanha/${id}/configurar`}>Configurar permissões</a>}
   <a className="underline" href={`/campanha/${id}/mesa`}>Mesa</a><a className="underline" href={`/campanha/${id}/combate`}>Combate</a><a className="underline" href={`/campanha/${id}/diario`}>Missões e diário</a><a className="underline" href={`/campanha/${id}/chat`}>Chat</a>
  </nav>
  {owner&&<form action={addMember} className="mt-5 flex flex-wrap gap-2"><input type="hidden" name="campaign" value={id}/><input name="email" type="email" required placeholder="E-mail do participante" className="border border-muted bg-bg p-2"/><button className="underline">Adicionar participante</button></form>}
  <section className="mt-8 grid gap-4">{characters.map(c=>{const a=c.sheet.attributes??{};const r=resources({for:a.for??0,agi:a.agi??0,vig:a.vig??0,int:a.int??0,per:a.per??0,tec:a.tec??0,esp:a.esp??0,pre:a.pre??0});return <details key={c.id} className="card">
   <summary className="cursor-pointer text-xl">{c.name} <span className="text-sm text-muted">· {c.approved?"Aprovado":"Pendente"}</span></summary>
   <div className="mt-4 grid gap-4 md:grid-cols-[180px_1fr]">{c.image_url?<img src={c.image_url} alt={c.name} className="h-44 w-44 object-cover"/>:<div className="grid h-44 w-44 place-items-center border border-muted text-muted">Sem imagem</div>}
    <div><h3 className="font-display text-2xl">{c.name}</h3><p className="mt-2">Nível {c.sheet.level??1} · XP {c.sheet.xp??0} · PV {c.sheet.currentPv??r.pv}/{r.pv} · PA {c.sheet.currentPa??r.pa}/{r.pa} · Fadiga {c.sheet.fatigue??0}/6</p>
     <p className="mt-2">Afinidade: {c.sheet.nen?.primary??"A descobrir"} · Domínio: {c.sheet.nen?.domains?.[c.sheet.nen?.primary]??0}/5</p>
     <p className="mt-2 text-sm text-muted">Atributos: {ATTRIBUTES.map(k=>`${k.toUpperCase()} ${a[k]??0}`).join(" · ")}</p>
     <p className="mt-2 text-sm text-muted">Perícias: {SKILLS.filter(([k])=>(c.sheet.skills?.[k]??0)>0).map(([k,l])=>`${l} +${c.sheet.skills[k]}`).join(" · ")||"Nenhuma distribuída"}</p>
     <p className="mt-2 text-sm"><b>Hatsu:</b> {c.sheet.hatsu?.name||"Ainda não registrado"} — {c.sheet.hatsu?.concept||""}</p>
     <p className="mt-2 text-sm"><b>História:</b> {c.sheet.profile?.history||"Não registrada"}</p>
    </div>
   </div>
   {(c.owner_id===userId||gm)&&<CharacterImageUpload campaignId={id} characterId={c.id} initialUrl={c.image_url}/>}
   {(c.owner_id===userId||gm)&&<details className="mt-4 border-t border-muted pt-3"><summary className="cursor-pointer underline">Editar ficha</summary><HunterSheetForm campaign={id} character={c} gm={gm}/></details>}
   {gm&&<form action={saveHunterCharacter} className="mt-4"><input type="hidden" name="campaign" value={id}/><input type="hidden" name="id" value={c.id}/><input type="hidden" name="approved" value={String(!c.approved)}/><button className="underline">{c.approved?"Retirar aprovação":"Aprovar ficha"}</button></form>}
  </details>})}</section>
  {canCreate&&<details className="card mt-8"><summary className="cursor-pointer font-display text-3xl">Criar personagem</summary><HunterSheetForm campaign={id} gm={gm}/></details>}
 </main>;
}
