import type { Dictionary } from "@/i18n";
import { ATTRIBUTES, SKILL_KEYS, resources, type Attributes, type Skills } from "@/universes/gachiakuta/rules";
import { infoFields, infoLabels, progressFields } from "@/universes/gachiakuta/labels";
import { attributeHelp, conditions, help, options } from "@/universes/gachiakuta/sheet-content";
import { saveCharacter } from "../../campaign-actions";
type Text = Record<string, string>;
export type Character = { id: string; name: string; approved: boolean; progress: Text; sheet: { attributes: Attributes; skills: Skills; info?: Text; giver?: boolean; weapon?: Text } };
const box = "block w-full border border-muted bg-bg p-2";
export function Sheet({ campaign, t, label, c, gm }: { campaign: string; t: Dictionary; label: Text; c?: Character; gm: boolean }) {
  const a = c?.sheet.attributes, r = a && resources(a);
  return (
    <form action={saveCharacter} className="mt-3">
      <input type="hidden" name="campaign" value={campaign} /><input type="hidden" name="id" value={c?.id ?? ""} />
      <fieldset><legend>Identidade</legend>
      <label className="block">{t.name}<input name="name" required defaultValue={c?.name} className={box} /></label>
      {infoFields.map((k) => (
        <label key={k} className="mt-2 block">{infoLabels[k]}
          {options[k] ? <><input name={k} list={k} defaultValue={c?.sheet.info?.[k]} className={box} /><datalist id={k}>{options[k].map((o) => <option key={o} value={o} />)}</datalist></>
            : <textarea name={k} rows={k === "historia" ? 4 : 1} defaultValue={c?.sheet.info?.[k]} className={box} />}
          {help[k] && <small className="block whitespace-pre-line text-muted">{help[k]}</small>}
        </label>
      ))}
      </fieldset>
      <fieldset><legend>Atributos e recursos</legend>
      <label className="block"><input type="checkbox" name="giver" defaultChecked={c?.sheet.giver ?? true} /> Giver<small className="block whitespace-pre-line text-muted">{help.giver}</small></label>
      {r && <p className="mt-2 text-muted">Vitalidade {r.vitalidade} · Fôlego {r.folego} · Tensão {r.tensao}</p>}
      <p className="mt-3">{t.attrRule}</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{ATTRIBUTES.map((k, i) => <label key={k}>{label[k]}<input type="number" name={k} min={0} max={gm ? 4 : 3} defaultValue={a?.[k] ?? [3, 2, 2, 1, 1, 0][i]} className={box} /><small className="block text-muted">{attributeHelp[k]}</small></label>)}</div>
      </fieldset>
      <fieldset><legend>Perícias</legend>
      <p>{t.skillRule}</p>
      {[["Físicas", "atletismo acrobacia luta pontaria furtividade reflexos iniciativa"], ["Mentais", "sobrevivencia percepcaoP investigacao intuicao conhecimento medicina"], ["Sociais", "persuasao intimidacao enganacao"], ["Técnicas", "tecnologia controleJinki improvisacao manutencao"]].map(([group, keys]) => <div key={group}><h3 className="mt-3 font-display text-2xl text-accent">{group}</h3><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{SKILL_KEYS.filter((k) => keys.split(" ").includes(k)).map((k) => <label key={k}>{label[k]}<input type="number" name={k} min={0} max={8} defaultValue={c?.sheet.skills?.[k] ?? 0} className={box} /></label>)}</div></div>)}
      </fieldset>
      <fieldset><legend>Minha arma / equipamento</legend>
        {[["nome", "Nome"], ["tipo", "Tipo de objeto"], ["descricao", "Aparência e história"], ["dano", "Dano (combine com o mestre)"], ["durabilidade", "Durabilidade"]].map(([k, l]) => <label key={k} className="mt-2 block">{l}<input name={"w_" + k} defaultValue={c?.sheet.weapon?.[k]} className={box} /></label>)}
        <p className="mt-2 text-muted">Giver: depois de salvar, crie o Jinki pelo link “Instrumento Vital” no topo da ficha.</p>
      </fieldset>
      <fieldset><legend>Progresso</legend>
      {progressFields.map((k) => <label key={k} className="mt-2 block">{infoLabels[k]}<input name={k} readOnly={!gm} defaultValue={c?.progress?.[k]} className={box} /></label>)}
      </fieldset>
      <fieldset disabled={!gm}><legend>Condições (mestre)</legend>
        {conditions.map((n) => <label key={n} className="mr-4 inline-block"><input type="checkbox" name="cond" value={n} defaultChecked={c?.progress?.condicoes?.includes(n)} /> {n}</label>)}
      </fieldset>
      <button className="mt-4 bg-ink px-4 py-2 font-semibold text-bg">{t.save}</button>
    </form>
  );
}
