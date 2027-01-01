"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
const val=(f:FormData,k:string)=>String(f.get(k)??"").trim();

export async function sendGlobalMessage(f:FormData){
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const body=val(f,"body");const file=f.get("image");
 let image_url:string|null=null;
 if(file instanceof File && file.size>0){
  if(!["image/jpeg","image/png","image/webp","image/gif"].includes(file.type)||file.size>8*1024*1024)redirect("/chat?erro=imagem");
  const ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":file.type==="image/gif"?"gif":"jpg";
  const path=`${user.id}/${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const {error}=await db.storage.from("chronicle-chat").upload(path,file,{contentType:file.type,upsert:false});
  if(error)redirect("/chat?erro=upload");
  image_url=db.storage.from("chronicle-chat").getPublicUrl(path).data.publicUrl;
 }
 if(!body&&!image_url)redirect("/chat");
 const {error}=await db.from("global_messages").insert({body, image_url, author:String(user.user_metadata?.display_name??user.user_metadata?.name??user.email?.split("@")[0]??"Jogador")});
 if(error)redirect("/chat?erro=enviar");
 revalidatePath("/chat");redirect("/chat");
}

export async function addRelationship(f:FormData){
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const campaign=val(f,"campaign"),from=val(f,"from_character"),to=val(f,"to_character"),kind=val(f,"kind"),level=Math.max(1,Math.min(5,Number(f.get("level"))||1)),note=val(f,"note");
 const {data:member}=await db.from("campaign_members").select("role").eq("campaign_id",campaign).eq("user_id",user.id).maybeSingle();
 if(!member||member.role==="observer")redirect(`/campanha/${campaign}/social`);
 const [{data:a},{data:b}]=await Promise.all([db.from("characters").select("owner_id").eq("id",from).eq("campaign_id",campaign).maybeSingle(),db.from("characters").select("id").eq("id",to).eq("campaign_id",campaign).maybeSingle()]);
 if(!a||!b||(!(member.role==="owner"||member.role==="master")&&a.owner_id!==user.id))redirect(`/campanha/${campaign}/social?erro=permissao`);
 if(from===to)redirect(`/campanha/${campaign}/social?erro=igual`);
 const {error}=await db.from("character_relationships").upsert({campaign_id:campaign,from_character_id:from,to_character_id:to,kind,level,note,created_by:user.id},{onConflict:"from_character_id,to_character_id,kind"});
 revalidatePath(`/campanha/${campaign}/social`);redirect(`/campanha/${campaign}/social?erro=${error?"salvar":"ok"}`);
}

export async function setCampaignLocation(f:FormData){
 const campaign=val(f,"campaign"),location=val(f,"location"),db=await createClient();
 const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:gm}=await db.rpc("has_role",{c:campaign,roles:["owner","master"]});
 if(!gm)redirect(`/campanha/${campaign}/mapa`);
 await db.from("campaigns").update({active_map:location}).eq("id",campaign);
 revalidatePath(`/campanha/${campaign}/mapa`);redirect(`/campanha/${campaign}/mapa`);
}
