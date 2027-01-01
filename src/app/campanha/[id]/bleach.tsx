import { createClient } from "@/lib/supabase/server";
import { addMember, setApproved } from "../../campaign-actions";
import { activateBleachTechnique } from "../../bleach-actions";
import { CharacterImageUpload } from "@/components/character-image-upload";
import { BleachSheetForm } from "./bleach-sheet-form";
import { BLEACH_RACIAL_TRAIT_BY_ORIGIN } from "@/universes/bleach/rules";
import { availableBleachTechniques } from "@/universes/bleach/engine";
import { CampaignHeader } from "./campaign-header";
import { RadarChart } from "@/components/radar-chart";

type Row = { id: string; name: string; owner_id: string; approved: boolean; image_url: string | null; sheet: Record<string, any> };
const feedback: Record<string, string> = {
  saved: "Ficha salva.",
  failed: "Não foi possível salvar. Tente novamente.",
  invalid: "Há dados inválidos na ficha.",
  forbidden: "Você não tem permissão para essa ação.",
  "technique-used": "Técnica ativada e recurso atualizado.",
  "technique-failed": "A técnica não pôde ser ativada: confira origem, condição, nível e recurso disponível.",
  "power-invalid": "Poder inválido: preencha conceito, efeito, alcance, duração e uma limitação clara.",
};

export async function BleachCampaign({ id, name, gm, userId, owner, canCreate, msg }: {
  id: string; name: string; gm: boolean; userId: string; owner: boolean; canCreate: boolean; msg?: string;
}) {
  const db=await createClient();
  let query=db.from("characters").select("id,name,owner_id,approved,image_url,sheet").eq("campaign_id",id);
  if(!gm)query=query.eq("owner_id",userId);
  const {data}=await query.order("name");
  const characters = (data ?? []) as Row[];

  return <main className="mx-auto max-w-5xl px-6 py-10">
    <CampaignHeader campaignId={id} name={name} universe="bleach" actions={gm?[{href:`/campanha/${id}/regras`,label:"Livro de regras",detail:"Regras, raças e técnicas espirituais"},{href:`/campanha/${id}/combate`,label:"Combate",detail:"Encontros, turnos e combatentes"},{href:`/campanha/${id}/mapa`,label:"Mapa do mundo",detail:"Karakura, Soul Society e Hueco Mundo"},{href:`/campanha/${id}/social`,label:"Relações",detail:"Amizades, afetos e rivalidades"},{href:"/bleach/personagens",label:"Personagens canônicos",detail:"Fichas completas e habilidades por cronologia"}]:[]}>
      {owner?<form action={addMember} className="flex flex-col gap-3 sm:flex-row sm:items-center"><input type="hidden" name="campaign" value={id}/><label className="min-w-0 flex-1 text-sm text-muted">E-mail do participante<input name="email" type="email" required placeholder="nome@exemplo.com" className="mt-1 block w-full"/></label><button className="min-h-10 border border-accent px-4 py-2 font-semibold transition hover:bg-accent hover:text-black">+ Adicionar participante</button></form>:<p className="text-sm text-muted">Apenas o responsável pela campanha pode convidar participantes.</p>}
    </CampaignHeader>
    {msg && feedback[msg] && <p role="status" className="card mb-5">{feedback[msg]}</p>}

    <section className="mt-8 grid gap-4">
      {characters.map((character) => {
        const sheet = character.sheet ?? {};
        const attributes = sheet.attributes ?? {};
        const trait = BLEACH_RACIAL_TRAIT_BY_ORIGIN[sheet.origin as keyof typeof BLEACH_RACIAL_TRAIT_BY_ORIGIN];
        const level = sheet.progression?.level ?? 1;
        const techniques = trait ? availableBleachTechniques({
          origin: sheet.origin,
          condition: sheet.condition ?? "",
          attributes,
          skills: sheet.skills ?? {},
          resource: sheet.resource ?? { name: "Reiryoku", current: 0, max: 0 },
          level,
          xp: sheet.progression?.xp ?? 0,
          activeForms: sheet.activeForms ?? [],
          formDurations: sheet.formDurations ?? {},
          conditions: sheet.conditions ?? [],
        }) : [];

        return <details key={character.id} className="card">
          <summary className="flex cursor-pointer items-center gap-3 text-xl">
            {character.image_url
              ? <img src={character.image_url} alt="" className="h-12 w-12 rounded object-cover" />
              : <span className="grid h-12 w-12 place-items-center border border-muted text-xs text-muted">Sem imagem</span>}
            <span>{character.name}<small className="block text-sm text-muted">
              {character.approved ? "Aprovado" : "Pendente"} · {sheet.origin ?? "Origem não definida"}
            </small></span>
          </summary>

          <div className="mt-4 grid gap-3">
            <p><b>Condição:</b> {sheet.condition || "Nenhuma"} · <b>Nível:</b> {level} · <b>XP:</b> {sheet.progression?.xp ?? 0}</p>
            <p><b>Passiva racial:</b> {trait?.passive.name ?? "—"} — {trait?.passive.description ?? ""}</p>
            <p><b>Atributos finais:</b> {Object.entries(attributes).map(([key, value]) => `${key} ${value}`).join(" · ")}</p>
            <RadarChart theme="bleach" max={10} values={attributes} labels={{forca:"Força",agilidade:"Agilidade",resistencia:"Resistência",percepcao:"Percepção",intelecto:"Intelecto",controleEspiritual:"Controle Espiritual",presenca:"Presença"}} />
            <p><b>Recurso:</b> {sheet.resource?.name ?? "—"} {sheet.resource?.current ?? 0}/{sheet.resource?.max ?? 0}</p>
            <p><b>Formas ativas:</b> {(sheet.activeForms ?? []).join(", ") || "Nenhuma"}</p>
            <p><b>Condições:</b> {(sheet.conditions ?? []).join(", ") || "Nenhuma"}</p>
            <p><b>Poder individual:</b> {sheet.powers?.personalPower || "Não registrado"}</p>
            <p><b>Técnicas anotadas:</b> {sheet.powers?.techniques || "Não registradas"}</p>
            {(sheet.customPowers??[]).length>0&&<div><b>Poderes personalizados:</b>{sheet.customPowers.map((power:any)=><p key={power.id} className="mt-1 text-sm">{power.name} · {power.status==="approved"?"Aprovado":"Aguardando Mestre"} · custo {power.cost} — {power.effect}</p>)}</div>}
            {sheet.origin==="shinigami"&&<div className="border-l-2 border-accent pl-3 text-sm"><b>Trilha Shinigami:</b> {sheet.powers?.division?sheet.powers.division+"ª Divisão":"Divisão não definida"} · {sheet.powers?.rank??"Posto não definido"}<p><b>Zanpakutō:</b> {sheet.powers?.zanpakutoName||"Sem nome"} · {sheet.powers?.zanpakutoStage??"sealed"}</p><p><b>Espírito:</b> {sheet.powers?.innerSpirit||"Não registrado"}</p><p><b>Shikai:</b> {sheet.powers?.shikai||"Não registrado"}</p><p><b>Bankai:</b> {sheet.powers?.bankai||"Não registrado"}</p></div>}
            {sheet.origin==="quincy"&&<div className="border-l-2 border-accent pl-3 text-sm"><b>Trilha Quincy:</b> {sheet.powers?.quincyLineage||"Linhagem não definida"} · Blut: {sheet.powers?.blutType||"none"}<p><b>Arma:</b> {sheet.powers?.quincyWeapon||"Não registrada"}</p><p><b>Schrift:</b> {sheet.powers?.schrift||"Não concedida"}</p><p><b>Vollständig:</b> {sheet.powers?.vollstandig||"Não registrado"}</p></div>}
            {sheet.origin==="hollow"&&<div className="border-l-2 border-accent pl-3 text-sm"><b>Trilha Hollow:</b> {sheet.powers?.hollowClass||"common"}<p><b>Máscara:</b> {sheet.powers?.hollowMask||"Não registrada"}</p><p><b>Cero:</b> {sheet.powers?.ceroType||"Não definido"}</p><p><b>Resurrección:</b> {sheet.powers?.resurreccion||"Não registrada"}</p></div>}
            {sheet.condition==="fullbringer"&&<p><b>Fullbring:</b> {sheet.powers?.object||"Objeto não definido"} · {sheet.powers?.fullbring||"Manifestação não registrada"}</p>}
            {sheet.condition==="vizard"&&<p><b>Máscara Vizard:</b> Controle {sheet.powers?.maskControl??0}/3 · {sheet.powers?.vizardLimits||"Limitações não registradas"}</p>}
            {sheet.lastTechnique && <p role="status"><b>Última técnica:</b> {sheet.lastTechnique.message}</p>}
            {sheet.lastCombatEffect?.ok && <p className="border-l-2 border-accent pl-3 text-sm"><b>Resultado mecânico:</b> {sheet.lastCombatEffect.success?"Sucesso":"Falha"} · Total {sheet.lastCombatEffect.total}{sheet.lastCombatEffect.damage?` · Dano ${sheet.lastCombatEffect.damage}`:""}{sheet.lastCombatEffect.healing?` · Cura ${sheet.lastCombatEffect.healing}`:""}{sheet.lastCombatEffect.defenseBonus?` · Defesa +${sheet.lastCombatEffect.defenseBonus}`:""}{sheet.lastCombatEffect.condition?` · Condição: ${sheet.lastCombatEffect.condition}`:""}{sheet.lastCombatEffect.movementMeters?` · Movimento ${sheet.lastCombatEffect.movementMeters} m`:""}</p>}
            <p><b>História:</b> {sheet.profile?.history || "Não registrada"}</p>
          </div>

          {(character.owner_id === userId || gm) && <form action={activateBleachTechnique} className="mt-4 flex flex-wrap items-end gap-2 border-t border-muted pt-4">
            <input type="hidden" name="campaign" value={id} />
            <input type="hidden" name="character" value={character.id} />
            <label className="min-w-0 flex-1">Técnica espiritual
              <select name="technique" required className="mt-1 block w-full border border-muted bg-bg p-2" disabled={techniques.length === 0}>
                {techniques.length === 0
                  ? <option value="">Nenhuma técnica disponível</option>
                  : techniques.map((technique) => <option key={technique.id} value={technique.id}>{technique.name} · {technique.cost} recurso · {technique.action}</option>)}
              </select>
            </label>
            <button disabled={techniques.length === 0} className="bg-ink px-4 py-2 font-semibold text-bg disabled:opacity-50">Ativar técnica</button>
          </form>}

          {(character.owner_id === userId || gm) && <CharacterImageUpload campaignId={id} characterId={character.id} initialUrl={character.image_url} />}
          {(character.owner_id === userId || gm) && <details className="mt-4 border-t border-muted pt-3">
            <summary className="cursor-pointer underline">Editar ficha</summary>
            <BleachSheetForm campaign={id} character={character} gm={gm} />
          </details>}
          {gm && <form action={setApproved} className="mt-3">
            <input type="hidden" name="campaign" value={id} />
            <input type="hidden" name="id" value={character.id} />
            <button name="approved" value={String(!character.approved)} className="underline">
              {character.approved ? "Retirar aprovação" : "Aprovar ficha"}
            </button>
          </form>}
        </details>;
      })}
    </section>

    {canCreate && <details className="card mt-8">
      <summary className="cursor-pointer font-display text-3xl">Criar personagem</summary>
      <BleachSheetForm campaign={id} gm={gm} />
    </details>}
  </main>;
}
