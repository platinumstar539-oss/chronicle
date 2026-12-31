import { createClient } from "@/lib/supabase/server";
import { DeleteSheet } from "@/components/delete-sheet";
import { CharacterImageUpload } from "@/components/character-image-upload";
import { addMember } from "../../campaign-actions";
import { saveFreeSheet } from "../../free-actions";
type FreeCharacter={id:string;name:string;owner_id:string;image_url:string|null;sheet:{text?:string}};
export async function FreeCampaign({ id, name, owner, gm, userId, msg }: { id:string;name:string;owner:boolean;gm:boolean;userId:string;msg?:string }) {
  const { data } = await (await createClient()).from("characters").select("id,name,owner_id,image_url,sheet").eq("campaign_id",id).order("name");
  const form=(c?:FreeCharacter)=><form action={saveFreeSheet} className="mt-3 grid gap-2">
    <input type="hidden" name="campaign" value={id}/><input type="hidden" name="id" value={c?.id??""}/>
    <input name="name" required defaultValue={c?.name} placeholder="Nome do personagem"/>
    <textarea name="text" rows={10} defaultValue={c?.sheet?.text} placeholder="Escreva a ficha do seu sistema: atributos, poderes, história..."/>
    <button className="bg-ink px-4 py-2 font-semibold text-bg">Salvar ficha</button>
  </form>;
  return <main className="mx-auto max-w-2xl px-6 py-10">
    <h1 className="mt-6 font-display text-5xl">{name}</h1><p className="mt-3 text-muted">Sistema livre</p>
    {msg&&<p role="status" className="mt-3">{msg==="added"?"Jogador adicionado.":"Não existe conta com esse e-mail."}</p>}
    {owner&&<form action={addMember} className="mt-6 flex flex-wrap gap-2"><input type="hidden" name="campaign" value={id}/><input name="email" type="email" required placeholder="E-mail do jogador"/><button className="underline">Adicionar jogador</button></form>}
    {((data??[]) as FreeCharacter[]).map(c=><details key={c.id} className="card mt-6">
      <summary className="cursor-pointer text-xl">{c.name}</summary>
      {(c.owner_id===userId||gm)&&<CharacterImageUpload campaignId={id} characterId={c.id} initialUrl={c.image_url}/>}
      {form(c)}{(gm||c.owner_id===userId)&&<DeleteSheet campaign={id} id={c.id} label="Apagar ficha"/>}
    </details>)}
    <details className="mt-8"><summary className="cursor-pointer font-display text-3xl">Nova ficha</summary>{form()}</details>
  </main>;
}
