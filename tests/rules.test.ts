import { expect, test } from "vitest";
import * as r from "@/universes/gachiakuta/rules";
const a = { forca: 3, agilidade: 2, resistencia: 2, percepcao: 1, intelecto: 1, presenca: 0 };
test("sheet math", () => {
  expect(r.validAttributes(a)).toBe(true);
  expect(r.validSkills({ luta: 8, reflexos: 8, medicina: 6 }, true)).toBe(false);
  expect(r.validSkills({ luta: 8, reflexos: 8, medicina: 6 }, false)).toBe(true);
  expect(r.resources(a)).toEqual({ vitalidade: 25, folego: 14, tensao: 14 });
  expect(r.initiative(10, a)).toBe(13);
});
