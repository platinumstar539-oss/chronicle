import { requireCampaignManager } from "@/lib/campaign-access";
import { Refresh } from "@/components/refresh";
import { addCharacter, addEnemy, endCombat, nextTurn, updateCombatant } from "../../../combat-actions";
import { AvatarCombatGuide } from "../avatar-combat-guide";
const effects = { cansado: "Cansado: -2 em testes físicos exigentes", atordoado: "Atordoado: dificuldade em ações complexas", imobilizado: "Imobilizado: não se movimenta normalmente", ferido: "Ferido: penalidade conforme a gravidade", exausto: "Exausto: capacidade física reduzida", desorientado: "Desorientado: penalidade em percepção", "instável": "Instável: dificuldade para controlar movimentos" };
export default async function Combat({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await requireCampaignManager(id);
  const { data: campaign } = await db.from("campaigns").select("universe_id").eq("id", id).maybeSingle();\n  const { data: gm } = await db.rpc("has_role", { c: id, roles: ["owner", "master"] });
  const { data: list } = await db.from("combatants").select().eq("campaign_id", id).order("initiative", { ascending: false }).order("id");
  const { data: state } = await db.from("combat_state").select("round").eq("campaign_id", id).maybeSingle();
  const { data: characters } = await db.from("characters").select("id,name,sheet").eq("campaign_id", id);
  const hidden = <input type="hidden" name="campaign" value={id} />;
  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <Refresh />\n      {campaign?.universe_id === "avatar" && <AvatarCombatGuide />}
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
