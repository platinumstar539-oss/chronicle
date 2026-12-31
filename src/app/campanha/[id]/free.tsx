import { createClient } from "@/lib/supabase/server";
import { DeleteSheet } from "@/components/delete-sheet";
import { CharacterImageUpload } from "@/components/character-image-upload";
import { addMember } from "../../campaign-actions";
import { saveFreeSheet } from "../../free-actions";
type FreeCharacter={id:string;name:string;owner_id:string;image_url:string|null;sheet:{text?:string}};
export async function FreeCampaign({id,name,owner,gm,userId,canCreate,msg}:{id:string;name:string;owner:boolean;gm:boolean;userId:string;canCreate:boolean;msg?:string}) {
 const {data}=await(await createClient()).from("characters").select("id,name,owner_id,image_url,sheet").eq("campaign_id",id).order("name");
 const form=(c?:FreeCharacter)=><form action={saveFreeSheet} className="mt-3 grid gap-2"><input type="hidden" name="campaign" value={id}/><input type="hidden" name="id" value={c?.id??""}/><label>Nome<input name="name" required maxLength={80} defaultValue={c?.name} placeholder="Nome do personagem" className="mt-1 block w-full border border-muted bg-bg p-2"/></label><label>Ficha<textarea name="text" rows={10} maxLength={20000} defaultValue={c?.sheet?.text} placeholder="Atributos, poderes, história e anotações..." className="mt-1 block w-full border border-muted bg-bg p-2"/></label><button className="w-fit bg-ink px-4 py-2 font-semibold text-bg">Salvar ficha</button></form>;
 const feedback=msg==="saved"?"Ficha salva.":msg==="failed"?"Não foi possível salvar a ficha.":msg==="invalid"?"Confira o nome e o tamanho da ficha.":msg==="forbidden"?"Você não tem permissão para editar esta ficha.":msg==="added"?"Participante adicionado.":msg==="noAccount"?"Não existe conta com esse e-mail.":null;
 return <main className="mx-auto max-w-2xl px-6 py-10"><h1 className="mt-6 font-display text-5xl">{name}</h1><p className="mt-3 text-muted">Sistema livre</p>
  {feedback&&<p role="status" className="mt-3 border-l-4 border-accent p-3">{feedback}</p>}
  {owner&&<form action={addMember} className="mt-6 flex flex-wrap gap-2"><input type="hidden" name="campaign" value={id}/><input name="email" type="email" required placeholder="E-mail do jogador"/><button className="underline">Adicionar jogador</button></form>}
  {((data??[]) as FreeCharacter[]).map(c=><details key={c.id} className="card mt-6"><summary className="flex cursor-pointer items-center gap-3 text-xl">{c.image_url?<img src={c.image_url} alt="" className="h-12 w-12 rounded object-cover"/>:<span className="grid h-12 w-12 place-items-center border border-muted text-xs text-muted">Sem imagem</span>}<span>{c.name}</span></summary>{(c.owner_id===userId||gm)&&<CharacterImageUpload campaignId={id} characterId={c.id} initialUrl={c.image_url}/>}{(c.owner_id===userId||gm)&&form(c)}{(gm||c.owner_id===userId)&&<DeleteSheet campaign={id} id={c.id} label="Apagar ficha"/>}</details>)}
  {canCreate&&<details className="mt-8"><summary className="cursor-pointer font-display text-3xl">Nova ficha</summary>{form()}</details>}
 </main>;
}
