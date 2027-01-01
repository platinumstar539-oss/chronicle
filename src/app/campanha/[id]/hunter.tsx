import { createClient } from "@/lib/supabase/server";
import { ATTRIBUTES,SKILLS,resources } from "@/universes/hunter-x-hunter/rules";
import { saveHunterCharacter } from "../../hunter-actions";
import { addMember } from "../../campaign-actions";
import { CharacterImageUpload } from "@/components/character-image-upload";
import { HunterSheetForm } from "./hunter-sheet-form";
import { CampaignHeader } from "./campaign-header";
import { RadarChart } from "@/components/radar-chart";
type Row={id:string;name:string;owner_id:string;approved:boolean;image_url:string|null;sheet:Record<string,any>};
export async function HunterCampaign({id,name,gm,userId,owner,canCreate}:{id:string;name:string;gm:boolean;userId:string;owner:boolean;canCreate:boolean}) {
 const db=await createClient();
 let query=db.from("characters").select("id,name,owner_id,approved,image_url,sheet").eq("campaign_id",id);
 if(!gm)query=query.eq("owner_id",userId);
 const {data}=await query.order("name");
 const characters=(data??[]) as Row[];
 return <main className="mx-auto max-w-5xl px-6 py-10">
  <CampaignHeader campaignId={id} name={name} universe="hunter-x-hunter" actions={gm?[{href:`/campanha/${id}/regras`,label:"Livro de regras",detail:"Nen, categorias e progressão"},{href:`/campanha/${id}/combate`,label:"Combate",detail:"Iniciativa, turnos e condições"},{href:`/campanha/${id}/mapa`,label:"Mapa do mundo",detail:"Yorknew, Arena Celestial e Greed Island"},{href:`/campanha/${id}/social`,label:"Relações",detail:"Amizades, afetos e rivalidades"}]:[]}>{owner?<form action={addMember} className="flex flex-col gap-3 sm:flex-row sm:items-center"><input type="hidden" name="campaign" value={id}/><label className="min-w-0 flex-1 text-sm text-muted">E-mail do participante<input name="email" type="email" required placeholder="nome@exemplo.com" className="mt-1 block w-full"/></label><button className="min-h-10 border border-accent px-4 py-2 font-semibold hover:bg-accent hover:text-black">+ Adicionar participante</button></form>:<p className="text-sm text-muted">Convites são gerenciados pelo responsável da campanha.</p>}</CampaignHeader>
  <section className="mt-8 grid gap-4">{characters.map(c=>{const a=c.sheet.attributes??{};const r=resources({for:a.for??0,agi:a.agi??0,vig:a.vig??0,int:a.int??0,per:a.per??0,tec:a.tec??0,esp:a.esp??0,pre:a.pre??0});return <details key={c.id} className="card">
   <summary className="flex cursor-pointer items-center gap-3 text-xl">{c.image_url?<img src={c.image_url} alt="" className="h-12 w-12 rounded object-cover"/>:<span className="grid h-12 w-12 place-items-center border border-muted text-xs text-muted">Sem imagem</span>}<span>{c.name}<small className="block text-sm text-muted">{c.approved?"Aprovado":"Pendente"}</small></span></summary>
   <div className="mt-4 grid gap-4 md:grid-cols-[180px_1fr]"><div><h3 className="font-display text-2xl">{c.name}</h3><p className="mt-2">Nível {c.sheet.level??1} · XP {c.sheet.xp??0} · PV {c.sheet.currentPv??r.pv}/{r.pv} · PA {c.sheet.currentPa??r.pa}/{r.pa} · Fadiga {c.sheet.fatigue??0}/6</p>
    <p className="mt-2">Afinidade: {c.sheet.nen?.primary??"A descobrir"} · Domínio: {c.sheet.nen?.domains?.[c.sheet.nen?.primary]??0}/5</p>
    <p className="mt-2 text-sm text-muted">Atributos: {ATTRIBUTES.map(k=>`${k.toUpperCase()} ${a[k]??0}`).join(" · ")}</p>
    <RadarChart theme="hunter" max={3} values={a} labels={{for:"Força",agi:"Agilidade",vig:"Vigor",int:"Intelecto",per:"Percepção",tec:"Técnica",esp:"Espírito",pre:"Presença"}} />
    <p className="mt-2 text-sm text-muted">Perícias: {SKILLS.filter(([k])=>(c.sheet.skills?.[k]??0)>0).map(([k,l])=>`${l} +${c.sheet.skills[k]}`).join(" · ")||"Nenhuma distribuída"}</p>
    <p className="mt-2 text-sm"><b>Hatsu:</b> {c.sheet.hatsu?.name||"Ainda não registrado"} — {c.sheet.hatsu?.concept||""}</p>
    <p className="mt-2 text-sm"><b>História:</b> {c.sheet.profile?.history||"Não registrada"}</p>
   </div></div>
   {(c.owner_id===userId||gm)&&<CharacterImageUpload campaignId={id} characterId={c.id} initialUrl={c.image_url}/>}
   {(c.owner_id===userId||gm)&&<details className="mt-4 border-t border-muted pt-3"><summary className="cursor-pointer underline">Editar ficha</summary><HunterSheetForm campaign={id} character={c} gm={gm}/></details>}
   {gm&&<form action={saveHunterCharacter} className="mt-4"><input type="hidden" name="campaign" value={id}/><input type="hidden" name="id" value={c.id}/><input type="hidden" name="approved" value={String(!c.approved)}/><button className="underline">{c.approved?"Retirar aprovação":"Aprovar ficha"}</button></form>}
  </details>})}</section>
  {canCreate&&<details className="card mt-8"><summary className="cursor-pointer font-display text-3xl">Criar personagem</summary><HunterSheetForm campaign={id} gm={gm}/></details>}
 </main>;
}
