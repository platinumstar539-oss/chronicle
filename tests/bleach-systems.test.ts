import { describe, expect, it } from "vitest";
import { canRequestBleachMilestone, resolveBleachCombatEffect, validateBleachPower } from "@/universes/bleach/systems";
import { createBleachCombatState, useBleachTechnique } from "@/universes/bleach/engine";

describe("Bleach four systems", () => {
  it("requires complete limitations and effect details for custom powers", () => {
    const result = validateBleachPower({ name:"", concept:"", effect:"", action:"principal", cost:2, range:"", duration:"", limitation:"", origin:"any" });
    expect(result.ok).toBe(false);
  });
  it("accepts a bounded custom power", () => {
    const result = validateBleachPower({ name:"Lâmina de Reishi", concept:"Condensa reishi numa lâmina curta.", effect:"Realiza um ataque corpo a corpo usando Percepção e Reishi.", action:"principal", cost:3, range:"Corpo a corpo", duration:"Um ataque", limitation:"Não funciona sem partículas espirituais disponíveis.", origin:"quincy" });
    expect(result.ok).toBe(true);
  });
  it("checks milestone origin and level before approval", () => {
    expect(canRequestBleachMilestone("shinigami",3,"shikai")).toBe(true);
    expect(canRequestBleachMilestone("quincy",8,"shikai")).toBe(false);
    expect(canRequestBleachMilestone("quincy",7,"vollstandig")).toBe(false);
  });
  it("calculates damage only when an attack check meets defense", () => {
    const miss = resolveBleachCombatEffect({kind:"attack",roll:2,attribute:1,defense:15,baseDamage:8,description:"Hadō"});
    const hit = resolveBleachCombatEffect({kind:"attack",roll:15,attribute:2,defense:15,baseDamage:8,description:"Hadō"});
    expect(miss.success).toBe(false);
    expect(miss.damage).toBe(0);
    expect(hit.success).toBe(true);
    expect(hit.damage).toBe(8);
  });
  it("does not allow Shikai activation before GM approval", () => {
    const state=createBleachCombatState({origin:"shinigami",attributes:{controleEspiritual:3},level:3,xp:0,resourceCurrent:20});
    const result=useBleachTechnique(state,"shikai-release");
    expect(result.ok).toBe(false);
    expect(result.message).toContain("Mestre");
  });
  it("allows Shikai after GM approval", () => {
    const state=createBleachCombatState({origin:"shinigami",attributes:{controleEspiritual:3},level:3,xp:0,resourceCurrent:20,unlockedForms:["shikai"]});
    const result=useBleachTechnique(state,"shikai-release");
    expect(result.ok).toBe(true);
  });
});
