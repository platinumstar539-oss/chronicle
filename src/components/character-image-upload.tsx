"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
export function CharacterImageUpload({campaignId,characterId,initialUrl}:{campaignId:string;characterId:string;initialUrl?:string|null}) {
 const [url,setUrl]=useState(initialUrl??""); const [busy,setBusy]=useState(false); const [message,setMessage]=useState("");
 async function upload(file?:File) {
  if(!file)return;
  if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>5*1024*1024){setMessage("Use PNG, JPG ou WEBP de até 5 MB.");return;}
  setBusy(true);setMessage("");
  try {
   const supabase=createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
   const ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg";
   const path=`${campaignId}/${characterId}/${crypto.randomUUID()}.${ext}`;
   const {error}=await supabase.storage.from("chronicle-characters").upload(path,file,{upsert:true,contentType:file.type});
   if(error)throw error;
   const {data}=supabase.storage.from("chronicle-characters").getPublicUrl(path);
   const {error:saveError}=await supabase.from("characters").update({image_url:data.publicUrl}).eq("id",characterId).eq("campaign_id",campaignId);
   if(saveError)throw saveError;
   setUrl(data.publicUrl);setMessage("Imagem atualizada.");
  } catch(e) {setMessage(e instanceof Error?e.message:"Não foi possível enviar a imagem. Verifique se a migração 0014 foi aplicada.");}
  finally{setBusy(false);}
 }
 return <div className="mt-3 grid gap-2"><label className="text-sm">Imagem do personagem<input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e=>void upload(e.target.files?.[0])} className="mt-1 block w-full text-sm"/></label>{url&&<img src={url} alt="Retrato do personagem" className="h-40 w-40 border border-muted object-cover"/>}{message&&<p role="status" className="text-xs text-muted">{message}</p>}</div>;
}
