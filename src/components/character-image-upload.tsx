"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
export function CharacterImageUpload({campaignId,characterId,initialUrl}:{campaignId:string;characterId:string;initialUrl?:string|null}) {
 const [url,setUrl]=useState(initialUrl??"");
 const [urlInput,setUrlInput]=useState(initialUrl??"");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const supabase=()=>createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
 async function saveUrl(next:string|null) {
  setBusy(true);setMessage("");
  try {
   const {error}=await supabase().from("characters").update({image_url:next}).eq("id",characterId).eq("campaign_id",campaignId);
   if(error)throw error;
   setUrl(next??"");setUrlInput(next??"");setMessage(next?"Imagem vinculada.":"Imagem removida.");
  } catch(e) {setMessage(e instanceof Error?e.message:"Não foi possível atualizar a imagem.");}
  finally {setBusy(false);}
 }
 async function upload(file?:File) {
  if(!file)return;
  if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>5*1024*1024){setMessage("Use PNG, JPG ou WEBP de até 5 MB.");return;}
  setBusy(true);setMessage("");
  try {
   const client=supabase();
   const ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg";
   const path=`${campaignId}/${characterId}/${crypto.randomUUID()}.${ext}`;
   const {error}=await client.storage.from("chronicle-characters").upload(path,file,{upsert:true,contentType:file.type});
   if(error)throw error;
   const {data}=client.storage.from("chronicle-characters").getPublicUrl(path);
   const {error:saveError}=await client.from("characters").update({image_url:data.publicUrl}).eq("id",characterId).eq("campaign_id",campaignId);
   if(saveError)throw saveError;
   setUrl(data.publicUrl);setUrlInput(data.publicUrl);setMessage("Imagem enviada e vinculada à ficha.");
  } catch(e) {setMessage(e instanceof Error?e.message:"Não foi possível enviar a imagem. Verifique as permissões do armazenamento.");}
  finally {setBusy(false);}
 }
 return <section className="mt-3 grid max-w-xl gap-3 border-t border-muted pt-3">
  <h3 className="font-semibold">Imagem do personagem</h3>
  {url&&<img src={url} alt="Retrato do personagem" className="max-h-64 max-w-64 border border-muted object-contain object-left"/>}
  <label className="text-sm">Enviar imagem do dispositivo (PNG, JPG ou WEBP, até 5 MB)
   <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e=>void upload(e.target.files?.[0])} className="mt-1 block w-full text-sm"/>
  </label>
  <label className="text-sm">Ou usar endereço de imagem
   <input type="url" value={urlInput} onChange={e=>setUrlInput(e.target.value)} placeholder="https://..." disabled={busy} className="mt-1 block w-full"/>
  </label>
  <div className="flex flex-wrap gap-3">
   <button type="button" disabled={busy||!/^https:\/\//i.test(urlInput)} onClick={()=>void saveUrl(urlInput.trim())} className="border border-muted px-3 py-2 text-sm underline disabled:opacity-40">Salvar endereço</button>
   {url&&<button type="button" disabled={busy} onClick={()=>void saveUrl(null)} className="border border-muted px-3 py-2 text-sm underline disabled:opacity-40">Remover imagem</button>}
  </div>
  {message&&<p role="status" className="text-xs text-muted">{message}</p>}
 </section>;
}
