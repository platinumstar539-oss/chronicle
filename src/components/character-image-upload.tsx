"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
const bucket="chronicle-characters";
function storedPath(url:string) {
 const marker=`/storage/v1/object/public/${bucket}/`;
 const index=url.indexOf(marker);
 return index<0?null:decodeURIComponent(url.slice(index+marker.length));
}
export function CharacterImageUpload({campaignId,characterId,initialUrl}:{campaignId:string;characterId:string;initialUrl?:string|null}) {
 const [url,setUrl]=useState(initialUrl??"");
 const [urlInput,setUrlInput]=useState(initialUrl??"");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const client=()=>createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
 async function link(next:string|null) {
  const db=client(),oldPath=storedPath(url);
  const {error}=await db.from("characters").update({image_url:next}).eq("id",characterId).eq("campaign_id",campaignId);
  if(error)throw error;
  setUrl(next??"");setUrlInput(next??"");
  if(oldPath&&oldPath!==storedPath(next??"")) {
   const {error:removeError}=await db.storage.from(bucket).remove([oldPath]);
   if(removeError)setMessage("Imagem atualizada, mas o arquivo antigo não pôde ser removido.");
  }
 }
 async function saveUrl() {
  const value=urlInput.trim();
  if(!/^https:\/\//i.test(value)){setMessage("Informe um endereço HTTPS válido.");return;}
  setBusy(true);setMessage("");
  try {await link(value);setMessage("Endereço da imagem salvo.");}
  catch(e){setMessage(e instanceof Error?e.message:"Não foi possível atualizar a imagem.");}
  finally{setBusy(false);}
 }
 async function upload(file?:File) {
  if(!file)return;
  if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>5*1024*1024){setMessage("Use PNG, JPG ou WEBP de até 5 MB.");return;}
  setBusy(true);setMessage("");
  const db=client(),ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg";
  const path=`${campaignId}/${characterId}/${crypto.randomUUID()}.${ext}`;
  try {
   const {error}=await db.storage.from(bucket).upload(path,file,{upsert:false,contentType:file.type});
   if(error)throw error;
   const {data}=db.storage.from(bucket).getPublicUrl(path);
   try {await link(data.publicUrl);setMessage("Imagem enviada e vinculada à ficha.");}
   catch(e){await db.storage.from(bucket).remove([path]);throw e;}
  } catch(e){setMessage(e instanceof Error?e.message:"Não foi possível enviar a imagem. Confira as permissões da campanha.");}
  finally{setBusy(false);}
 }
 async function remove() {
  setBusy(true);setMessage("");
  try {await link(null);setMessage("Imagem removida da ficha.");}
  catch(e){setMessage(e instanceof Error?e.message:"Não foi possível remover a imagem.");}
  finally{setBusy(false);}
 }
 return <section className="mt-3 grid max-w-xl gap-3 border-t border-muted pt-3">
  <h3 className="font-semibold">Imagem do personagem</h3>
  {url?<img src={url} alt="Retrato do personagem" className="max-h-64 max-w-64 border border-muted object-contain object-left"/>:<p className="text-sm text-muted">Nenhuma imagem cadastrada.</p>}
  <label className="text-sm">Enviar imagem do dispositivo (PNG, JPG ou WEBP, até 5 MB)
   <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e=>{void upload(e.target.files?.[0]);e.currentTarget.value="";}} className="mt-1 block w-full text-sm"/>
  </label>
  <label className="text-sm">Ou usar endereço de imagem
   <input type="url" value={urlInput} onChange={e=>setUrlInput(e.target.value)} placeholder="https://..." disabled={busy} className="mt-1 block w-full"/>
  </label>
  <div className="flex flex-wrap gap-3">
   <button type="button" disabled={busy||!/^https:\/\//i.test(urlInput.trim())} onClick={()=>void saveUrl()} className="border border-muted px-3 py-2 text-sm underline disabled:opacity-40">Salvar endereço</button>
   {url&&<button type="button" disabled={busy} onClick={()=>void remove()} className="border border-muted px-3 py-2 text-sm underline disabled:opacity-40">Remover imagem</button>}
  </div>
  {message&&<p role="status" aria-live="polite" className="text-xs text-muted">{message}</p>}
 </section>;
}
