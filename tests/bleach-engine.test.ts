import { describe, expect, it } from "vitest";
import {
  awardBleachXp,
  createBleachCombatState,
  normalizeBleachResource,
  recoverBleachResource,
  useBleachTechnique,
} from "@/universes/bleach/engine";

const shinigami = () => createBleachCombatState({
  origin: "shinigami",
  attributes: { forca: 2, agilidade: 2, resistencia: 2, percepcao: 2, intelecto: 2, controleEspiritual: 3, presenca: 3 },
  skills: { zanjutsu: 2, kido: 2, hoho: 2 },
  level: 3,
  xp: 0,
  resourceCurrent: 30,
});

describe("Bleach engine", () => {
  it("clamps current resource to the calculated maximum", () => {
    const resource = normalizeBleachResource("quincy", { percepcao: 2 }, 1, 999);
    expect(resource.current).toBe(resource.max);
    expect(resource.name).toBe("Reishi");
  });

  it("does not recover above the resource maximum", () => {
    const state = shinigami();
    const recovered = recoverBleachResource(state, 100);
    expect(recovered.resource.current).toBe(recovered.resource.max);
  });

  it("rejects a technique from another origin", () => {
    const result = useBleachTechnique({ ...shinigami(), origin: "quincy" }, "shunpo");
    expect(result.ok).toBe(false);
    expect(result.message).toContain("origem");
  });

  it("spends the correct resource for a valid technique", () => {
    const state = shinigami();
    const result = useBleachTechnique(state, "hado-basic");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.state.resource.current).toBe(state.resource.current - 2);
  });

  it("requires the correct special condition for Fullbring", () => {
    const state = createBleachCombatState({
      origin: "human",
      condition: "",
      attributes: { intelecto: 2, controleEspiritual: 2 },
      level: 3,
      xp: 0,
      resourceCurrent: 20,
    });
    const result = useBleachTechnique(state, "fullbring-manifest");
    expect(result.ok).toBe(false);
    expect(result.message).toContain("condição");
  });

  it("advances levels only when XP thresholds are reached", () => {
    const state = { ...shinigami(), level: 1 };
    const next = awardBleachXp(state, 100);
    expect(next.level).toBe(2);
    expect(next.xp).toBe(100);
  });
});
