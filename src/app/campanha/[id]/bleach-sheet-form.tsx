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

 <h3 className="font-display text-2xl">Trilha específica da origem</h3>
 {true?<div className="grid gap-2 sm:grid-cols-2">
  <label>Divisão<select name="division" defaultValue={s.powers?.division??""} className={box}><option value="">Ainda não definida</option>{Array.from({length:13},(_,i)=><option key={i+1} value={String(i+1)}>{i+1}ª Divisão</option>)}</select></label>
  <label>Posto<select name="rank" defaultValue={s.powers?.rank??"unseated"} className={box}><option value="academy">Academia</option><option value="unseated">Sem assento</option><option value="seated">Oficial de assento</option><option value="lieutenant">Tenente</option><option value="captain">Capitão</option></select></label>
  <label>Nome da Zanpakutō<input name="zanpakutoName" defaultValue={s.powers?.zanpakutoName??""} className={box}/></label>
  <label>Espírito e mundo interior<textarea name="innerSpirit" rows={2} defaultValue={s.powers?.innerSpirit??""} className={box}/></label>
  <label>Comando de liberação<input name="releaseCommand" defaultValue={s.powers?.releaseCommand??""} className={box}/></label>
  <label>Estágio<select name="zanpakutoStage" defaultValue={s.powers?.zanpakutoStage??"sealed"} className={box}><option value="sealed">Forma selada</option><option value="shikai">Shikai</option><option value="bankai">Bankai</option></select></label>
  <label>Conceito e efeito do Shikai<textarea name="shikai" rows={2} defaultValue={s.powers?.shikai??""} className={box}/></label>
  <label>Conceito e efeito do Bankai<textarea name="bankai" rows={2} defaultValue={s.powers?.bankai??""} className={box}/></label>
 </div>:null}
 {true?<div className="grid gap-2 sm:grid-cols-2">
  <label>Linhagem / tradição<input name="quincyLineage" defaultValue={s.powers?.quincyLineage??""} className={box}/></label>
  <label>Blut dominado<select name="blutType" defaultValue={s.powers?.blutType??"none"} className={box}><option value="none">Ainda não domina</option><option value="vene">Blut Vene</option><option value="arterie">Blut Arterie</option><option value="both">Ambos, alternados</option></select></label>
  <label>Arma espiritual<input name="quincyWeapon" defaultValue={s.powers?.quincyWeapon??""} className={box}/></label>
  <label>Schrift (se concedida na história)<input name="schrift" defaultValue={s.powers?.schrift??""} className={box}/></label>
  <label>Vollständig / evolução<textarea name="vollstandig" rows={2} defaultValue={s.powers?.vollstandig??""} className={box}/></label>
 </div>:null}
 {true?<div className="grid gap-2 sm:grid-cols-2">
  <label>Classificação<select name="hollowClass" defaultValue={s.powers?.hollowClass??"common"} className={box}><option value="common">Hollow comum</option><option value="gillian">Gillian</option><option value="adjuchas">Adjuchas</option><option value="vastolorde">Vasto Lorde</option></select></label>
  <label>Máscara / aparência<textarea name="hollowMask" rows={2} defaultValue={s.powers?.hollowMask??""} className={box}/></label>
  <label>Tipo de Cero<input name="ceroType" defaultValue={s.powers?.ceroType??""} className={box}/></label>
  <label>Resurrección / nome e comando<textarea name="resurreccion" rows={2} defaultValue={s.powers?.resurreccion??""} className={box}/></label>
 </div>:null}
 {true?<label>Manifestação do Fullbring<textarea name="fullbring" rows={2} defaultValue={s.powers?.fullbring??""} className={box}/></label>:null}
 {true?<label>Limitações e técnicas Hollow da máscara<textarea name="vizardLimits" rows={2} defaultValue={s.powers?.vizardLimits??""} className={box}/></label>:null}
 <p className="text-xs text-muted">Apenas o Mestre aprova desbloqueios de Shikai, Bankai, Schrift, Vollständig, classes avançadas de Hollow, Resurrección e domínio de Fullbring. Preencher o campo não concede automaticamente a transformação.</p>
 <h3 className="font-display text-2xl">Criador de poder personalizado</h3>
 <p className="text-sm text-muted">Descreva uma habilidade original. O sistema valida custo, alcance, duração e limitação. Criações de jogadores ficam pendentes até aprovação do Mestre.</p>
 <div className="grid gap-2 sm:grid-cols-2">
  <label>Nome<input name="customPowerName" maxLength={60} className={box}/></label>
  <label>Origem<select name="customPowerOrigin" className={box}><option value="any">Compatível com qualquer origem</option><option value="shinigami">Shinigami</option><option value="quincy">Quincy</option><option value="hollow">Hollow</option><option value="human">Humano / Fullbringer</option></select></label>
  <label>Tipo de ação<select name="customPowerAction" className={box}><option value="principal">Principal</option><option value="rapida">Rápida</option><option value="movimento">Movimento</option><option value="reacao">Reação</option></select></label>
  <label>Custo de recurso<input type="number" name="customPowerCost" min="0" max="20" defaultValue="2" className={box}/></label>
  <label>Conceito<textarea name="customPowerConcept" rows={2} maxLength={500} className={box}/></label>
  <label>Efeito mecânico<textarea name="customPowerEffect" rows={2} maxLength={700} className={box}/></label>
  <label>Alcance / condição<input name="customPowerRange" maxLength={120} className={box}/></label>
  <label>Duração<input name="customPowerDuration" maxLength={120} className={box}/></label>
  <label className="sm:col-span-2">Limitação e contrajogo<textarea name="customPowerLimitation" rows={2} maxLength={400} className={box}/></label>
 </div>
 <h3 className="font-display text-2xl">Recurso e progressão</h3><label>Recurso atual<input type="number" name="resourceCurrent" min="0" defaultValue={s.resource?.current??10} className={box}/></label>
 <div className="grid grid-cols-2 gap-2"><label>Nível<input type="number" name="level" min="1" max="10" defaultValue={s.progression?.level??1} readOnly={!gm} className={box}/></label><label>XP<input type="number" name="xp" min="0" defaultValue={s.progression?.xp??0} readOnly={!gm} className={box}/></label></div>
 <button className="mt-2 w-fit bg-ink px-5 py-3 font-semibold text-bg">{character?"Salvar alterações":"Criar personagem"}</button></form>;
}
