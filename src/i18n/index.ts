import pt from "./pt-BR.json";
import en from "./en.json";
export const dictionaries = { "pt-BR": pt, en } satisfies Record<string, typeof pt>;
export type Dictionary = typeof pt;
export type Locale = keyof typeof dictionaries;
export const toLocale = (v: unknown): Locale => (v === "en" ? "en" : "pt-BR");
