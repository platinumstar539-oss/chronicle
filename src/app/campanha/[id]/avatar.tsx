import { createClient } from "@/lib/supabase/server";
import { CampaignHeader } from "./campaign-header";
import { RadarChart } from "@/components/radar-chart";
import { CharacterImageUpload } from "@/components/character-image-upload";
import { DeleteSheet } from "@/components/delete-sheet";
import { saveAvatarCharacter } from "../../avatar-actions";
import { addMember } from "../../campaign-actions";
import { art } from "@/components/art";
import { GalleryImageUpload } from "@/components/gallery-image-upload";
import { AVATAR_NPCS } from "@/universes/avatar/characters";
import { NATIONS,NATION_LABELS,BENDING,ATTRIBUTES,SKILLS,SKILL_LABELS,resources,LORE_NOTE,type Nation } from "@/universes/avatar/rules";
type AvatarRow={id:string;name:string;owner_id:string;approved:boolean;image_url:string|null;sheet:Record<string,any>};
export async function AvatarCampaign({id,name,gm,userId,owner,canCreate,msg}:{id:string;name:string;gm:boolean;userId:string;owner:boolean;canCreate:boolean;msg?:string}){
 const db=await createClient();const [{data:gallery},{data:canManage}]=await Promise.all([db.from("character_gallery_images").select("slug,image_url"),db.rpc("is_admin")]);const uploaded=new Map((gallery??[]).map((x:{slug:string;image_url:string})=>[x.slug,x.image_url]));let query=db.from("characters").select("id,name,owner_id,approved,image_url,sheet").eq("campaign_id",id);if(!gm)query=query.eq("owner_id",userId);const {data}=await query.order("name");
 const characters=(data??[]) as AvatarRow[];
 const form=(c?:AvatarRow)=><form action={saveAvatarCharacter} className="mt-4 grid gap-3">
  <input type="hidden" name="campaign" value={id}/><input type="hidden" name="id" value={c?.id??""}/>
  <label className="text-sm">Nome do personagem<input name="name" required maxLength={80} defaultValue={c?.name} className="mt-1 block w-full border border-muted bg-bg p-2"/></label>
  <label className="text-sm">Caminho<select name="path" defaultValue={c?.sheet.path??"bender"} className="mt-1 block w-full border border-muted bg-bg p-2"><option value="bender">Dobrador</option><option value="non_bender">Não dobrador</option></select></label>
  <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Nação<select name="nation" defaultValue={c?.sheet.nation??"tribo_da_agua"} className="mt-1 block w-full border border-muted bg-bg p-2">{NATIONS.map(n=><option key={n} value={n}>{NATION_LABELS[n]}</option>)}</select></label><label className="text-sm">Estilo / dobra principal<input name="bending" defaultValue={c?.sheet.bending} placeholder="Ex.: Dobra de Terra" className="mt-1 block w-full border border-muted bg-bg p-2"/></label></div>
  <fieldset className="border border-muted p-3"><legend className="px-2 font-display text-xl">Atributos (9 pontos · máximo 3)</legend><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{ATTRIBUTES.map(k=><label key={k} className="text-xs uppercase text-muted">{k}<input name={k} type="number" min="0" max="3" defaultValue={c?.sheet.attributes?.[k]??(k==="forca"||k==="agilidade"||k==="vigor"?2:1)} className="mt-1 block w-full border border-muted bg-bg p-2 text-base"/></label>)}</div></fieldset>
  <fieldset className="border border-muted p-3"><legend className="px-2 font-display text-xl">Perícias (18 pontos · máximo 5)</legend><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{SKILLS.map(k=><label key={k} className="text-xs text-muted">{SKILL_LABELS[k]}<input name={k} type="number" min="0" max="5" defaultValue={c?.sheet.skills?.[k]??0} className="mt-1 block w-full border border-muted bg-bg p-2 text-base"/></label>)}</div></fieldset>
  <div className="grid gap-3 sm:grid-cols-2">{[["age","Idade"],["origin","Origem"],["specialization","Especialização"],["goal","Objetivo"]].map(([k,l])=><label key={k} className="text-sm">{l}<input name={k} defaultValue={c?.sheet.profile?.[k]??c?.sheet[k]??""} className="mt-1 block w-full border border-muted bg-bg p-2"/></label>)}</div>
  <label className="text-sm">Personalidade e aparência<textarea name="personality" defaultValue={c?.sheet.profile?.personality} rows={2} className="mt-1 block w-full border border-muted bg-bg p-2"/></label>
  <label className="text-sm">História<textarea name="history" defaultValue={c?.sheet.profile?.history} rows={3} className="mt-1 block w-full border border-muted bg-bg p-2"/></label>
  <label className="text-sm">Técnicas conhecidas (uma por linha)<textarea name="techniques" defaultValue={c?.sheet.techniques} rows={4} className="mt-1 block w-full border border-muted bg-bg p-2" placeholder="Nome — efeito — custo — limite"/></label>
  <label className="text-sm">Anotações<textarea name="notes" defaultValue={c?.sheet.notes} rows={2} className="mt-1 block w-full border border-muted bg-bg p-2"/></label>
  {gm&&<><label className="text-sm">Desbloqueios aprovados (IDs separados por vírgula)<input name="unlocked" defaultValue={(c?.sheet.unlocked??[]).join(",")} placeholder="earth_metal, fire_lightning" className="mt-1 block w-full border border-muted bg-bg p-2"/></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" name="avatarState" value="true" defaultChecked={c?.sheet.avatarState??false}/> Estado Avatar desbloqueado (aprovação narrativa)</label><div className="grid grid-cols-2 gap-3"><label className="text-sm">Nível<input name="level" type="number" min="1" defaultValue={c?.sheet.level??1} className="mt-1 block w-full border border-muted bg-bg p-2"/></label><label className="text-sm">XP<input name="xp" type="number" min="0" defaultValue={c?.sheet.xp??0} className="mt-1 block w-full border border-muted bg-bg p-2"/></label></div></>}
  <button className="w-fit border border-accent bg-accent px-5 py-2 font-bold text-black">Salvar ficha</button>
 </form>;
 return <main className="mx-auto max-w-5xl px-6 py-10">
  <CampaignHeader campaignId={id} name={name} universe="avatar" actions={gm?[{href:`/campanha/${id}/combate`,label:"Combate",detail:"Turnos, iniciativa e técnicas de dobra"},{href:`/campanha/${id}/mapa`,label:"Mapa das nações",detail:"Quatro nações e locais canônicos"},{href:`/campanha/${id}/social`,label:"Relações",detail:"Amizades, afetos e rivalidades"},{href:`/campanha/${id}/membros`,label:"Participantes",detail:"Jogadores e permissões"},{href:`/campanha/${id}/regras`,label:"Livro de regras",detail:"Nações, dobras e progressão"}]:[]}>{owner?<form action={addMember} className="flex flex-col gap-3 sm:flex-row sm:items-center"><input type="hidden" name="campaign" value={id}/><label className="min-w-0 flex-1 text-sm text-muted">E-mail do participante<input name="email" type="email" required placeholder="nome@exemplo.com" className="mt-1 block w-full"/></label><button className="min-h-10 border border-accent px-4 py-2 font-semibold hover:bg-accent hover:text-black">+ Adicionar participante</button></form>:<p className="text-sm text-muted">Crie e gerencie suas próprias fichas.</p>}</CampaignHeader>
  {msg&&<p role="status" className="mb-5 border-l-4 border-accent p-3">{msg==="saved"?"Ficha salva.":msg==="failed"?"Não foi possível salvar a ficha.":msg==="invalid"?"Confira os atributos: são 9 pontos, máximo 3 por atributo; perícias usam até 18 pontos.":msg==="forbidden"?"Você não pode editar esta ficha.":msg==="added"?"Participante adicionado.":msg==="noAccount"?"Não existe conta com esse e-mail.":""}</p>}
  <section className="card mt-8">
   <h2 className="font-display text-3xl">Personagens canônicos</h2>
   <p className="mt-1 text-sm text-muted">Fichas de referência por versão da cronologia. Os números são adaptações mecânicas do Chronicle.</p>
   <div className="mt-4 grid gap-3 sm:grid-cols-2">
    {AVATAR_NPCS.map(npc=>{const image=uploaded.get(npc.id)||art(npc.id);return <details key={npc.id} className="border border-white/15 bg-black/25 p-3">
     <summary className="cursor-pointer font-display text-xl">{npc.name}<small className="block font-sans text-xs text-muted">{npc.version} · {npc.tier}</small></summary>
     {image?<img src={image} alt={npc.name} loading="lazy" className="mt-3 max-h-64 w-full object-contain"/>:<div className="mt-3 grid min-h-28 place-items-center border border-dashed border-muted text-xs text-muted">Imagem ainda não cadastrada</div>}
     <div className="mt-3 grid gap-2 text-sm"><p><b>Nação:</b> {npc.nation} · <b>Perfil:</b> {npc.path}</p><p><b>Nível:</b> {npc.level} · <b>PV:</b> {npc.hp} · <b>DEF:</b> {npc.defense} · <b>Energia:</b> {npc.energy}</p><p><b>Atributos:</b> {Object.entries(npc.attributes).map(([k,v])=>`${k} ${v}`).join(" · ")}</p><p><b>Estilo:</b> {npc.style}</p><p><b>Técnicas:</b> {npc.signature.join(" · ")}</p><p><b>Uso em campanha:</b> {npc.campaignRole}</p></div>
     {canManage&&<GalleryImageUpload slug={npc.id} initialUrl={uploaded.get(npc.id)??null}/>}
    </details>})}
   </div>
  </section>
  <section className="grid gap-4">{characters.map(c=>{const a=c.sheet.attributes??{};const r=resources({forca:a.forca??0,agilidade:a.agilidade??0,vigor:a.vigor??0,percepcao:a.percepcao??0,intelecto:a.intelecto??0,espirito:a.espirito??0});return <details key={c.id} className="card"><summary className="flex cursor-pointer items-center gap-3">{c.image_url?<img src={c.image_url} alt="" className="h-14 w-14 object-cover"/>:<span className="grid h-14 w-14 place-items-center border border-muted text-xs">SEM FOTO</span>}<span><b className="font-display text-2xl">{c.name}</b><small className="block text-muted">{NATION_LABELS[c.sheet.nation as Nation]??"Nação não definida"} · Nível {c.sheet.level??1} · {c.approved?"Aprovado":"Pendente"}</small></span></summary>
   <div className="mt-4 grid gap-3 sm:grid-cols-3"><p>PV {c.sheet.currentPv??r.pv} · Defesa {r.defesa}</p><p>Energia {c.sheet.currentEnergy??r.energia}</p><p>Dobra: {c.sheet.bending||"Não definida"}</p></div>
   <p className="mt-3 text-sm"><b>Atributos:</b> {ATTRIBUTES.map(k=>`${k.toUpperCase()} ${a[k]??0}`).join(" · ")}</p>
   <RadarChart theme="avatar" max={3} values={a} labels={{forca:"Força",agilidade:"Agilidade",vigor:"Vigor",percepcao:"Percepção",intelecto:"Intelecto",espirito:"Espírito"}} />
   <p className="mt-2 text-sm"><b>Caminho:</b> {c.sheet.path==="non_bender"?"Não dobrador": "Dobrador"} · <b>Desbloqueios:</b> {(c.sheet.unlocked??[]).join(", ")||"Nenhum"} · <b>Estado Avatar:</b> {c.sheet.avatarState?"Desbloqueado":"Não desbloqueado"}</p>
   <p className="mt-2 text-sm"><b>Perícias:</b> {SKILLS.filter(k=>(c.sheet.skills?.[k]??0)>0).map(k=>`${SKILL_LABELS[k]} +${c.sheet.skills[k]}`).join(" · ")||"Nenhuma"}</p>
   {c.sheet.techniques&&<p className="mt-2 whitespace-pre-wrap text-sm"><b>Técnicas:</b> {c.sheet.techniques}</p>}
   {c.sheet.profile?.history&&<p className="mt-2 text-sm"><b>História:</b> {c.sheet.profile.history}</p>}
   {(c.owner_id===userId||gm)&&<CharacterImageUpload campaignId={id} characterId={c.id} initialUrl={c.image_url}/>}
   {(c.owner_id===userId||gm)&&<details className="mt-4 border-t border-muted pt-3"><summary className="cursor-pointer underline">Editar ficha</summary>{form(c)}</details>}
   {(c.owner_id===userId||gm)&&<DeleteSheet campaign={id} id={c.id} label="Apagar ficha"/>}
  </details>})}</section>
  {canCreate&&<details className="card mt-8"><summary className="cursor-pointer font-display text-3xl">Criar personagem</summary>{form()}</details>}
  <p className="mt-6 text-xs text-muted">{LORE_NOTE}</p>
 </main>;
}
