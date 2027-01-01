import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Refresh } from "@/components/refresh";
import { sendGlobalMessage } from "../social-actions";
export default async function GlobalChat({searchParams}:{searchParams:Promise<{erro?:string}>}){
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/entrar");
 const {data:messages}=await db.from("global_messages").select("id,user_id,author,body,image_url,created_at").order("id",{ascending:false}).limit(100);
 const {erro}=await searchParams;
 return <main className="mx-auto max-w-3xl px-4 py-7 sm:px-6">
  <Refresh/><a href="/painel" className="text-sm underline">Voltar ao Painel</a>
  <header className="mt-5 border-l-8 border-accent bg-[#17181a] p-5 shadow-[5px_5px_0_rgb(var(--accent))]"><p className="text-xs tracking-[.25em] text-accent">CHRONICLE COMMUNITY</p><h1 className="mt-2 font-display text-5xl">Chat global</h1><p className="mt-2 text-sm text-muted">Converse com outros membros do Chronicle, compartilhe imagens e troque ideias.</p></header>
  {erro&&<p role="alert" className="mt-4 border border-red-500/50 p-3 text-sm">{erro==="imagem"?"A imagem precisa ser JPG, PNG, WEBP ou GIF e ter até 8 MB.":erro==="upload"?"Não foi possível enviar a imagem.": "Não foi possível enviar a mensagem."}</p>}
  <ol className="mt-6 flex max-h-[58vh] flex-col-reverse gap-3 overflow-y-auto rounded-xl border border-muted bg-black/30 p-3">{(messages??[]).map(m=><li key={m.id} className={`max-w-[92%] rounded-xl border border-white/10 p-3 ${m.user_id===user.id?"self-end bg-accent/10":"self-start bg-[#17181a]"}`}><p className="break-all text-xs font-semibold text-accent">{m.author}</p>{m.body&&<p className="mt-1 whitespace-pre-wrap break-words text-sm">{m.body}</p>}{m.image_url&&<a href={m.image_url} target="_blank" rel="noreferrer"><img src={m.image_url} alt="Imagem compartilhada no chat" className="mt-2 max-h-72 max-w-full rounded-lg object-contain"/></a>}<time className="mt-2 block text-right text-[10px] text-muted">{new Date(m.created_at).toLocaleString("pt-BR")}</time></li>)}</ol>
  <form action={sendGlobalMessage} encType="multipart/form-data" className="sticky bottom-2 mt-4 grid gap-2 rounded-xl border border-muted bg-[#17181a] p-3 shadow-xl"><label className="text-xs text-muted">Mensagem<textarea name="body" maxLength={2000} rows={2} placeholder="Escreva para a comunidade..." className="mt-1 block w-full resize-y"/></label><div className="flex flex-wrap items-center justify-between gap-3"><label className="text-sm text-muted">Imagem (até 8 MB)<input type="file" name="image" accept="image/png,image/jpeg,image/webp,image/gif" className="mt-1 block max-w-full text-xs"/></label><button className="bg-ink px-5 py-2 font-semibold text-bg">Enviar</button></div></form>
 </main>;
}
