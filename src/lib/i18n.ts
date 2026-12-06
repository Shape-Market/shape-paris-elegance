// Single source of truth for the site's languages.
// The same data is used at build time by scripts/prerender-languages.mjs (via languages.json).
import languages from "./languages.json";

export type Language = "fr" | "en" | "es" | "pt" | "zh";

export const LANGUAGES = Object.keys(languages) as Language[];
export const DEFAULT_LANGUAGE: Language = "fr";
export const STORAGE_KEY = "shapemarket-language";

export const isLanguage = (value: unknown): value is Language =>
  typeof value === "string" && (LANGUAGES as string[]).includes(value);

export const htmlLang = (lang: Language) => languages[lang].htmlLang;

/** Language to use when a visitor lands on "/" with no language in the URL. */
export const detectLanguage = (): Language => {
  try {
    const fromQuery = new URLSearchParams(window.location.search).get("lang");
    if (isLanguage(fromQuery)) return fromQuery;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    /* storage unavailable */
  }
  const browser = (navigator.language || "").slice(0, 2).toLowerCase();
  return isLanguage(browser) ? browser : DEFAULT_LANGUAGE;
};
