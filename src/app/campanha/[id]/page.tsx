import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { dictionaries,toLocale } from "@/i18n";
import { createClient } from "@/lib/supabase/server";
import { labels } from "@/universes/gachiakuta/labels";
import { addMember,setApproved } from "../../campaign-actions";
import { FreeCampaign } from "./free";
import { HunterCampaign } from "./hunter";
import { DeleteSheet } from "@/components/delete-sheet";
import { CharacterImageUpload } from "@/components/character-image-upload";
import { Sheet,type Character } from "./ficha";
import { BleachCampaign } from "./bleach";
import { AvatarCampaign } from "./avatar";
import { CampaignHeader } from "./campaign-header";
import { FireForceCampaign } from "./fire-force";
import { SoloLevelingCampaign } from "./solo-leveling";
import { CampaignJoinCard } from "./join-card";
export default async function Campaign({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{msg?:string}>}) {
 const locale=toLocale((await cookies()).get("locale")?.value),t=dictionaries[locale];const {id}=await params;const {msg}=await searchParams;
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:campaignRow}=await db.from("campaigns").select().eq("id",id).maybeSingle();
 const {data:admin}=await db.rpc("is_admin");
 const {data:visible}=campaignRow?{data:null}:await db.rpc("chronicle_visible_campaigns");
 const campaign=campaignRow??(visible??[]).find((item:{id:string})=>item.id===id)??null;
 if(!campaign)notFound();
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",id).eq("user_id",user.id).maybeSingle();
 // The administrator who owns a campaign remains its owner even if a membership read is temporarily unavailable.
 const me=member??(admin&&campaign.owner_id===user.id?{role:"owner" as const}:null);
 if(!me){const {data:requests}=await db.rpc("my_campaign_join_requests");const request=(requests??[]).find((r:{campaign_id:string})=>r.campaign_id===id);return <CampaignJoinCard campaignId={id} campaignName={campaign.name} status={request?.status}/>;}
 if(campaign.universe_id==="avatar")return <AvatarCampaign id={id} name={campaign.name} gm={me.role==="owner"||me.role==="master"} userId={user.id} owner={me.role==="owner"} canCreate={me.role!=="observer"} msg={msg}/>;
 if(campaign.universe_id==="fire-force")return <FireForceCampaign id={id} name={campaign.name} gm={me.role==="owner"||me.role==="master"} userId={user.id} canCreate={me.role!=="observer"} msg={msg}/>;
 if(campaign.universe_id==="bleach")return <BleachCampaign id={id} name={campaign.name} gm={me.role==="owner"||me.role==="master"} userId={user.id} owner={me.role==="owner"} canCreate={me.role!=="observer"} msg={msg}/>;
 if(campaign.universe_id==="hunter-x-hunter")return <HunterCampaign id={id} name={campaign.name} gm={me.role==="owner"||me.role==="master"} userId={user.id} owner={me.role==="owner"} canCreate={me.role!=="observer"}/>;
 if(campaign.universe_id==="solo-leveling")return <SoloLevelingCampaign id={id} name={campaign.name} gm={me.role==="owner"||me.role==="master"} userId={user.id} canCreate={me.role!=="observer"} msg={msg}/>;
 const gm=me.role==="owner"||me.role==="master";
 const {data:allCharacters}=await db.from("characters").select().eq("campaign_id",id).order("name");
 const characters=gm?allCharacters:(allCharacters??[]).filter(character=>character.owner_id===user.id);
 if(campaign.universe_id!=="gachiakuta")return <FreeCampaign id={id} name={campaign.name} owner={me.role==="owner"} gm={gm} userId={user.id} canCreate={me.role!=="observer"} msg={msg}/>;
 const message=msg==="added"?t.added:msg==="noAccount"?t.noAccount:msg==="invalid"?t.invalidSheet:msg==="saved"?t.saved:msg==="failed"?t.failed:msg==="forbidden"?"Você não tem permissão para editar esta ficha.":null;
 return <main className="mx-auto max-w-5xl px-6 py-10"><a href="/painel" className="mb-5 inline-block text-sm text-muted underline">{t.panel}</a>
 <CampaignHeader campaignId={id} name={campaign.name} universe="gachiakuta" actions={gm?[{href:`/campanha/${id}/combate`,label:"Combate",detail:"Encontros, turnos e combatentes"},{href:`/campanha/${id}/mapa`,label:"Mapa do Abismo",detail:"A Esfera, a Fronteira e o Abismo"},{href:`/campanha/${id}/social`,label:"Relações",detail:"Amizades, afetos e rivalidades"},{href:`/campanha/${id}/membros`,label:"Participantes",detail:"Membros e permissões da campanha"},{href:"/personagens",label:"Personagens canônicos",detail:"Fichas e habilidades da obra"}]:[]}>{me.role==="owner"?<form action={addMember} className="flex flex-col gap-3 sm:flex-row sm:items-center"><input type="hidden" name="campaign" value={id}/><label className="min-w-0 flex-1 text-sm text-muted">{t.addPlayer}<input name="email" type="email" required placeholder="nome@exemplo.com" className="mt-1 block w-full"/></label><button className="min-h-10 border border-accent px-4 py-2 font-semibold hover:bg-accent hover:text-black">+ {t.addPlayer}</button></form>:<p className="text-sm text-muted">Convites são gerenciados pelo responsável da campanha.</p>}</CampaignHeader>
 {message&&<p role="status" className="card mb-5">{message}</p>}
 {(characters as Character[]|null)?.map(c=><details key={c.id} className="mt-6 border-l-4 border-accent pl-3">
  <summary className="flex cursor-pointer items-center gap-3 py-2 text-xl">{c.image_url?<img src={c.image_url} alt="" className="h-12 w-12 rounded object-cover"/>:<span className="grid h-12 w-12 place-items-center border border-muted text-xs text-muted">Sem imagem</span>}<span>{c.name}<small className="block text-sm text-muted">{c.approved?t.approved:t.pending}</small></span></summary>
  {(c.owner_id===user.id||gm)&&<CharacterImageUpload campaignId={id} characterId={c.id} initialUrl={c.image_url}/>}
  {c.owner_id===user.id&&c.sheet.giver!==false&&<a href={`/campanha/${id}/instrumento/${c.id}`} className="mt-2 block underline">{t.instrument}</a>}
  {(c.owner_id===user.id||gm)&&<a href={`/campanha/${id}/inventario/${c.id}`} className="mt-2 block underline">Inventário e evolução</a>}
  {gm&&<form action={setApproved} className="mt-2"><input type="hidden" name="campaign" value={id}/><input type="hidden" name="id" value={c.id}/><button name="approved" value={String(!c.approved)} className="underline">{c.approved?t.unapprove:t.approve}</button></form>}
  {(c.owner_id===user.id||gm)&&<DeleteSheet campaign={id} id={c.id} label={gm?"Reprovar e apagar ficha":"Apagar ficha"}/>} {(c.owner_id===user.id||gm)&&<Sheet campaign={id} t={t} label={labels[locale]} c={c} gm={gm}/>}
 </details>)}
 {me.role!=="observer"&&<details className="mt-8"><summary className="cursor-pointer font-display text-3xl">{t.newSheet}</summary><Sheet campaign={id} t={t} label={labels[locale]} gm={gm}/></details>}</main>;
}
