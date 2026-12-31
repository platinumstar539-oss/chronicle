"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
const text=(f:FormData,k:string)=>String(f.get(k)??"").trim();
const done=(f:FormData,page:string,error:{message:string}|null)=>{if(error)console.log("ERRO MESA:",error.message);revalidatePath(`/campanha/${text(f,"campaign")}/${page}`);};
export async function addToken(f:FormData){done(f,"mesa",(await(await createClient()).from("tokens").insert({campaign_id:text(f,"campaign"),name:text(f,"name"),map:text(f,"map")})).error);}
export async function removeToken(f:FormData){done(f,"mesa",(await(await createClient()).from("tokens").delete().eq("id",text(f,"id")).eq("campaign_id",text(f,"campaign"))).error);}
export async function moveToken(id:string,x:number,y:number){const {data}=await(await createClient()).from("tokens").update({x,y}).eq("id",id).select("id");return !!data?.length;}
export async function roll(f:FormData){
 const db=await createClient();let who=text(f,"who"),modifier=Math.trunc(Number(f.get("modifier")))||0;
 const {data:fighters}=await db.from("combatants").select("name,conditions").eq("campaign_id",text(f,"campaign"));
 const tired=fighters?.some(c=>c.name.toLowerCase()===who.toLowerCase()&&c.conditions.toLowerCase().includes("cansado"));
 if(tired&&f.has("physical")){modifier-=2;who+=" (Cansado -2)";}
 const character=text(f,"character")||null;
 const {error}=await db.rpc("roll_dice_for_character",{c:text(f,"campaign"),sides:Number(f.get("sides")),modifier,who,character_id_input:character});
 done(f,"mesa",error);
}
export async function removeRoll(f:FormData){const db=await createClient();const {error}=await db.from("rolls").delete().eq("id",Number(text(f,"id"))).eq("campaign_id",text(f,"campaign"));done(f,"mesa",error);}
export async function addEntry(f:FormData){done(f,"diario",(await(await createClient()).from("entries").insert({campaign_id:text(f,"campaign"),kind:text(f,"kind"),title:text(f,"title"),body:text(f,"body"),secret:f.has("secret")})).error);}
export async function removeEntry(f:FormData){done(f,"diario",(await(await createClient()).from("entries").delete().eq("id",text(f,"id"))).error);}
