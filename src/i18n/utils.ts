import type { Locale } from "./config";
import { translations } from "./translations";
import type { Translation } from "./types";

export * from "./config";
export * from "./routing";

/** Return the translation dictionary for a locale. */
export function getTranslations(locale: Locale): Translation {
  return translations[locale];
}

/** Alias kept for ergonomics inside Astro components. */
export const useTranslations = getTranslations;

const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

/** Convert Latin digits to Persian digits when rendering Persian content. */
export function localizeDigits(value: string | number, locale: Locale): string {
  const text = String(value);
  if (locale !== "fa") {
    return text;
  }
  return text.replace(/\d/g, (digit) => persianDigits[Number(digit)] ?? digit);
}
