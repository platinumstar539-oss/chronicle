"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
export function GalleryImageUpload({slug,initialUrl}:{slug:string;initialUrl?:string|null}) {
 const [url,setUrl]=useState(initialUrl??"");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 async function upload(file?:File) {
  if(!file)return;
  if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>5*1024*1024){setMessage("Use PNG, JPG ou WEBP de até 5 MB.");return;}
  setBusy(true);setMessage("");
  try {
   const db=createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
   const ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg";
   const path=`${slug}/${crypto.randomUUID()}.${ext}`;
   const {error}=await db.storage.from("chronicle-gallery").upload(path,file,{upsert:true,contentType:file.type});
   if(error)throw error;
   const {data}=db.storage.from("chronicle-gallery").getPublicUrl(path);
   const {data:{user}}=await db.auth.getUser();
   const {error:saveError}=await db.from("character_gallery_images").upsert({slug,image_url:data.publicUrl,updated_by:user?.id},{onConflict:"slug"});
   if(saveError)throw saveError;
   setUrl(data.publicUrl);setMessage("Imagem da galeria atualizada.");
  } catch(e) {setMessage(e instanceof Error?e.message:"Não foi possível enviar a imagem.");}
  finally {setBusy(false);}
 }
 return <div className="mt-3 grid gap-2 border-t border-muted pt-3">
  {url&&<img src={url} alt="Imagem cadastrada" className="max-h-48 max-w-48 object-contain object-left"/>}
  <label className="text-sm">Adicionar ou trocar imagem
   <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e=>void upload(e.target.files?.[0])} className="mt-1 block w-full text-sm"/>
  </label>
  {message&&<p role="status" className="text-xs text-muted">{message}</p>}
 </div>;
}
