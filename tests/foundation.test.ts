import { expect, test } from "vitest";
import { dictionaries, toLocale } from "@/i18n";
import { universes } from "@/universes";
test("languages have the same keys", () =>
  expect(Object.keys(dictionaries.en).sort()).toEqual(Object.keys(dictionaries["pt-BR"]).sort()));
test("unknown locale falls back to pt-BR", () => expect(toLocale("xx")).toBe("pt-BR"));
test("universe ids are unique", () => expect(new Set(universes.map((u) => u.id)).size).toBe(universes.length));
