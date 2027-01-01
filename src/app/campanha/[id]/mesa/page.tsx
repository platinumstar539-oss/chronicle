import { requireCampaignManager } from "@/lib/campaign-access";
import { art } from "@/components/art";
import { addToken,removeToken,roll,removeRoll } from "../../../table-actions";
import { maps } from "@/universes/gachiakuta/maps";
import { setMap } from "../../../extra-actions";
import { Map } from "./map";
export default async function Table({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;const db=await requireCampaignManager(id);
 const {data:campaign}=await db.from("campaigns").select("universe_id,active_map,owner_id").eq("id",id).single();
 const {data:{user}}=await db.auth.getUser();const owner=user?.id===campaign?.owner_id;
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",id).eq("user_id",user?.id??"").maybeSingle();
 const canRoll=["owner","master","player"].includes(member?.role??"");const gm=["owner","master"].includes(member?.role??"");
 const free=campaign?.universe_id!=="gachiakuta";const current=free?"livre":campaign.active_map in maps?campaign.active_map:"sede";
 const {data:tokens}=await db.from("tokens").select("id,name,x,y,owner_id").eq("campaign_id",id).eq("map",current);
 const {data:rolls}=await db.from("rolls").select("id,result,character_id,user_id").eq("campaign_id",id).order("id",{ascending:false}).limit(20);
 const {data:allCharacters}=await db.from("characters").select("id,name,owner_id").eq("campaign_id",id).order("name");
 const characters=gm?allCharacters:(allCharacters??[]).filter(c=>c.owner_id===user?.id);const hidden=<input type="hidden" name="campaign" value={id}/>;
 return <main className="mx-auto max-w-5xl px-4 py-8"><h1 className="font-display text-5xl">Mesa e mapa</h1>
 {!free&&(owner?<form action={setMap} className="mt-4 flex flex-wrap gap-2"><input type="hidden" name="campaign" value={id}/>{Object.entries(maps).map(([k,n])=><button key={k} name="map" value={k} aria-pressed={k===current} className="border-2 border-ink px-3 py-1 font-display text-lg aria-pressed:bg-accent">{n}</button>)}</form>:<p className="mt-4 font-display text-2xl">{maps[current]}</p>)}
 <section className="card mt-5"><h2 className="font-display text-2xl">Mapa</h2><Map key={current} background={free?undefined:`/imagens/mapas/${current}.svg`} tokens={(tokens??[]).map(t=>({...t,image:free?undefined:art(t.name.toLowerCase().replace(/[^a-z0-9]/g,""))}))}/>
 <form action={addToken} className="mt-4 flex flex-wrap gap-2">{hidden}<input type="hidden" name="map" value={current}/><input name="name" required maxLength={20} placeholder="Nome do personagem"/><button className="bg-ink px-3 py-2 text-bg">Adicionar ícone</button></form>
 <div className="mt-3 flex flex-wrap gap-2">{tokens?.map(t=><form key={t.id} action={removeToken}>{hidden}<button name="id" value={t.id} disabled={!gm&&t.owner_id!==user?.id} className="border border-muted px-3 py-2 text-sm underline disabled:opacity-40">Remover {t.name}</button></form>)}</div></section>
 <section className="card mt-5"><h2 className="font-display text-2xl">Dados</h2>{canRoll&&<form action={roll} className="mt-3 flex flex-wrap gap-2">{hidden}<input name="who" required placeholder="Quem rola"/><select name="character" defaultValue=""><option value="">Sem personagem vinculado</option>{characters?.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select><select name="sides" defaultValue="20">{[4,6,8,10,12,20,100].map(n=><option key={n} value={n}>d{n}</option>)}</select><label>Atributo + perícia <input name="modifier" type="number" defaultValue={0} className="w-20"/></label><label><input type="checkbox" name="physical"/> Teste físico exigente</label><button className="bg-ink px-4 py-2 font-semibold text-bg">Rolar</button></form>}
 <ul className="mt-3 grid gap-2">{rolls?.map(r=><li key={r.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-muted py-2"><span>{r.result}{r.character_id&&<span className="text-muted"> · personagem vinculado</span>}</span>{(gm||r.user_id===user?.id)&&<form action={removeRoll}>{hidden}<button name="id" value={r.id} className="text-sm underline">Remover rolagem</button></form>}</li>)}</ul></section></main>;
}
