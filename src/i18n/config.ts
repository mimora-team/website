export const locales = ["en", "fa"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export type Direction = "ltr" | "rtl";

export interface LocaleDetails {
  /** Short label shown in the language switcher. */
  label: string;
  /** Language name written in the language itself. */
  name: string;
  /** Value for the `lang` attribute. */
  htmlLang: string;
  /** Value for the `dir` attribute. */
  dir: Direction;
  /** Open Graph locale value. */
  ogLocale: string;
  /** URL path prefix, without a trailing slash. Empty for the default locale. */
  prefix: string;
  /** Value for `hreflang` links. */
  hreflang: string;
}

export const localeDetails: Record<Locale, LocaleDetails> = {
  en: {
    label: "EN",
    name: "English",
    htmlLang: "en",
    dir: "ltr",
    ogLocale: "en_US",
    prefix: "",
    hreflang: "en",
  },
  fa: {
    label: "FA",
    name: "فارسی",
    htmlLang: "fa",
    dir: "rtl",
    ogLocale: "fa_IR",
    prefix: "/fa",
    hreflang: "fa",
  },
};
