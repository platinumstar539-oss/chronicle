import { saveBleachCharacter } from "../../bleach-actions";
import { BLEACH_ATTRIBUTES,BLEACH_RACIAL_TRAITS,BLEACH_CONDITIONS,BLEACH_SKILLS } from "@/universes/bleach/rules";
type Row={id:string;name:string;sheet:Record<string,any>};
const box="mt-1 block w-full border border-muted bg-bg p-2";
export function BleachSheetForm({campaign,character,gm}:{campaign:string;character?:Row;gm:boolean}) {
 const s=character?.sheet??{},base=s.baseAttributes??s.attributes??{};
 return <form action={saveBleachCharacter} className="mt-4 grid gap-3"><input type="hidden" name="campaign" value={campaign}/><input type="hidden" name="id" value={character?.id??""}/>
 <label>Nome<input name="name" required maxLength={80} defaultValue={character?.name??""} className={box}/></label>
 <h3 className="font-display text-2xl">Origem e condição</h3><label>Raça<select name="origin" defaultValue={s.origin??"shinigami"} className={box}>{BLEACH_RACIAL_TRAITS.map(x=><option key={x.origin} value={x.origin}>{x.origin==="human"?"Humano":x.origin[0].toUpperCase()+x.origin.slice(1)}</option>)}</select></label>
 <label>Condição especial<select name="condition" defaultValue={s.condition??""} className={box}><option value="">Nenhuma</option>{BLEACH_CONDITIONS.map(x=><option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
 <p className="text-sm text-muted">Fullbringer usa origem Humano; Vizard usa Shinigami; Arrancar usa Hollow. A passiva e o +1 racial são aplicados automaticamente ao salvar.</p>
 <h3 className="font-display text-2xl">Identidade</h3><div className="grid gap-2 sm:grid-cols-2">{[["age","Idade"],["appearance","Aparência"],["personality","Personalidade"],["history","História"],["affiliation","Afiliação"]].map(([k,l])=><label key={k}>{l}<textarea name={k} rows={k==="history"?3:1} defaultValue={s.profile?.[k]??""} className={box}/></label>)}</div>
 <h3 className="font-display text-2xl">Atributos base</h3><p className="text-sm text-muted">Distribua até 14 pontos, máximo 5 por atributo. O bônus racial de +1 é somado automaticamente e não consome esses pontos.</p><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{BLEACH_ATTRIBUTES.map(k=><label key={k}>{({forca:"Força",agilidade:"Agilidade",resistencia:"Resistência",percepcao:"Percepção",intelecto:"Intelecto",controleEspiritual:"Controle espiritual",presenca:"Presença"} as Record<string,string>)[k]}<input type="number" name={k} min="0" max={gm?10:5} defaultValue={base[k]??1} className={box}/></label>)}</div>
 <h3 className="font-display text-2xl">Perícias</h3><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{BLEACH_SKILLS.map(([k,l])=><label key={k}>{l}<input type="number" name={k} min="0" max={gm?10:5} defaultValue={s.skills?.[k]??0} className={box}/></label>)}</div>
 <h3 className="font-display text-2xl">Poderes e técnicas</h3>{[["weapon","Arma / Zanpakutō / construto"],["personalPower","Poder individual / Schrift / Fullbring"],["techniques","Técnicas conhecidas"],["object","Objeto de vínculo (Fullbringer)"]].map(([k,l])=><label key={k}>{l}<textarea name={k} rows={2} defaultValue={s.powers?.[k]??""} className={box}/></label>)}
 <label>Controle da máscara Vizard (0–3)<input type="number" name="maskControl" min="0" max="3" defaultValue={s.powers?.maskControl??0} className={box}/></label>
 <h3 className="font-display text-2xl">Recurso e progressão</h3><label>Recurso atual<input type="number" name="resourceCurrent" min="0" defaultValue={s.resource?.current??10} className={box}/></label>
 <div className="grid grid-cols-2 gap-2"><label>Nível<input type="number" name="level" min="1" max="10" defaultValue={s.progression?.level??1} readOnly={!gm} className={box}/></label><label>XP<input type="number" name="xp" min="0" defaultValue={s.progression?.xp??0} readOnly={!gm} className={box}/></label></div>
 <button className="mt-2 w-fit bg-ink px-5 py-3 font-semibold text-bg">{character?"Salvar alterações":"Criar personagem"}</button></form>;
}
