import { requireCampaignManager } from "@/lib/campaign-access";
import { Refresh } from "@/components/refresh";
import { AvatarCombatGuide } from "../avatar-combat-guide";
import { addCharacter, addEnemy, endCombat, nextTurn, updateCombatant } from "../../../combat-actions";
const effects = { cansado: "Cansado: -2 em testes físicos exigentes", atordoado: "Atordoado: dificuldade em ações complexas", imobilizado: "Imobilizado: não se movimenta normalmente", ferido: "Ferido: penalidade conforme a gravidade", exausto: "Exausto: capacidade física reduzida", desorientado: "Desorientado: penalidade em percepção", "instável": "Instável: dificuldade para controlar movimentos" };
export default async function Combat({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await requireCampaignManager(id);
  const { data: campaign } = await db.from("campaigns").select("universe_id").eq("id", id).maybeSingle();
  const { data: gm } = await db.rpc("has_role", { c: id, roles: ["owner", "master"] });
  const { data: list } = await db.from("combatants").select().eq("campaign_id", id).order("initiative", { ascending: false }).order("id");
  const { data: state } = await db.from("combat_state").select("round").eq("campaign_id", id).maybeSingle();
  const { data: characters } = await db.from("characters").select("id,name,sheet").eq("campaign_id", id);
  const hidden = <input type="hidden" name="campaign" value={id} />;
  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <Refresh />
      {campaign?.universe_id === "avatar" && <AvatarCombatGuide />}
      {campaign?.universe_id === "solo-leveling" && <section className="mt-5 border border-cyan-300/40 bg-[#03111e] p-4 text-cyan-50 shadow-[0_0_20px_rgba(34,211,238,.12)]"><p className="text-xs tracking-[.25em] text-cyan-300">HUNTER COMBAT PROTOCOL</p><h2 className="mt-2 text-xl">Regras rápidas de confronto</h2><div className="mt-3 grid gap-3 sm:grid-cols-2"><p className="text-sm">Ação física: d20 + Força ou Agilidade, conforme a abordagem, contra a Defesa do alvo.</p><p className="text-sm">Ação mágica: d20 + Inteligência; habilidades consomem PM conforme o custo registrado.</p><p className="text-sm">Iniciativa: d20 + Agilidade + Percepção.</p><p className="text-sm">Defesa sugerida: 10 + Vitalidade + bônus de equipamento e efeitos.</p></div><p className="mt-3 text-xs text-cyan-100/60">Em seu turno: uma ação principal, um deslocamento e uma reação por rodada. O mestre determina testes opostos, condições e consequências narrativas.</p></section>}
      <a href={`/campanha/${id}`} className="underline">Voltar à campanha</a>
      <h1 className="mt-4 font-display text-5xl">Combate: rodada {state?.round ?? 1}</h1>
      {gm && <div className="mt-6 flex gap-5"><form action={nextTurn}>{hidden}<button className="bg-ink px-4 py-2 font-semibold text-bg">Próximo turno</button></form><form action={endCombat}>{hidden}<button className="underline">Encerrar combate</button></form></div>}
      {list?.map((c) => (
        <article key={c.id} className="card mt-6">
          <h2 className="font-display text-2xl">{c.turn && "▶ "}{c.name}</h2>
          <p>Iniciativa {c.initiative} · PV {c.hp}/{c.max_hp}{c.hp === 0 && " · incapacitado"}{c.conditions && ` · ${c.conditions}`}</p>
          {Object.entries(effects).filter(([k]) => c.conditions.toLowerCase().includes(k)).map(([k, v]) => <p key={k} className="text-accent">{v}</p>)}
          <meter className="w-full" min={0} max={c.max_hp} value={c.hp} />
          {gm && (
            <form action={updateCombatant} className="mt-2 flex flex-wrap gap-3">{hidden}<input type="hidden" name="id" value={c.id} />
              <input name="amount" type="number" min={0} placeholder="Pontos" className="w-24" />
              <input name="conditions" key={c.conditions} defaultValue={c.conditions} placeholder="Condições" />
              <button name="do" value="damage" className="underline">Dano</button><button name="do" value="heal" className="underline">Curar</button>
              <button name="do" value="save" className="underline">Salvar condição</button><button name="do" value="remove" className="text-muted underline">Remover</button>
            </form>
          )}
        </article>
      ))}
      {gm && (
        <>
          <fieldset hidden={!characters?.some((c) => c.sheet.attributes)}><legend>Entrar com ficha</legend>
            <form action={addCharacter} className="flex gap-3">{hidden}<select name="character">{characters?.filter((c) => c.sheet.attributes).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select><button className="underline">Adicionar</button></form>
          </fieldset>
          <fieldset><legend>Novo inimigo</legend>
            <form action={addEnemy} className="grid gap-2">{hidden}
              <input name="name" required placeholder="Nome" />
              <label>Vitalidade-base <input name="base" type="number" defaultValue={20} /></label>
              <label>Categoria <select name="multiplier">{[["Comum", 1], ["Reforçado", 1.5], ["Elite", 2], ["Chefe", 4], ["Chefe maior", 6]].map(([n, v]) => <option key={n} value={v}>{n} ×{v}</option>)}</select></label>
              <label>Defesa <input name="defense" type="number" defaultValue={12} /></label>
              <label>Bônus de iniciativa <input name="bonus" type="number" defaultValue={0} /></label>
              <button className="bg-ink px-4 py-2 font-semibold text-bg">Adicionar inimigo</button>
            </form>
          </fieldset>
        </>
      )}
    </main>
  );
}
