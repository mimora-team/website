import { defaultLocale, localeDetails, type Locale } from "./config";

const externalPattern = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i;

function stripQueryAndHash(pathname: string): string {
  const [clean = "/"] = pathname.split(/[?#]/);
  return clean || "/";
}

/** Normalize a pathname to a route key without a trailing slash (except the root). */
function normalizePathname(pathname: string): string {
  const withoutTrailingSlash = stripQueryAndHash(pathname).replace(/\/+$/, "");
  return withoutTrailingSlash === "" ? "/" : withoutTrailingSlash;
}

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "fa";
}

/** Determine the locale of a request pathname. */
export function getLocaleFromPathname(pathname: string): Locale {
  const normalized = normalizePathname(pathname);
  if (normalized === "/fa" || normalized.startsWith("/fa/")) {
    return "fa";
  }
  return defaultLocale;
}

/**
 * Prefix an internal, root-relative English path (for example `/#contact` or
 * `/privacy/`) with the target locale prefix. External URLs, mailto links, and
 * plain `#anchors` are returned unchanged.
 */
export function localizePath(locale: Locale, path: string): string {
  if (externalPattern.test(path) || !path.startsWith("/")) {
    return path;
  }

  const parsed = new URL(path, "https://mimora.dev");
  const prefix = localeDetails[locale].prefix;
  const pathname = parsed.pathname;

  const localizedPathname = prefix
    ? pathname === "/"
      ? `${prefix}/`
      : `${prefix}${pathname}`
    : pathname;

  return `${localizedPathname}${parsed.search}${parsed.hash}`;
}

/**
 * Equivalent page pairs. Keys are normalized pathnames (no trailing slash).
 * Any path that is not listed here falls back to the target locale homepage.
 */
const routeEquivalents: Record<string, Record<Locale, string>> = {
  "/": { en: "/", fa: "/fa/" },
  "/fa": { en: "/", fa: "/fa/" },
  "/privacy": { en: "/privacy/", fa: "/fa/privacy/" },
  "/fa/privacy": { en: "/privacy/", fa: "/fa/privacy/" },
};

/**
 * Return the equivalent page in the target locale. If no equivalent route is
 * known, return that locale's homepage. Fragments are appended separately by
 * the language switcher so they survive the switch.
 */
export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const normalized = normalizePathname(pathname);
  const equivalent = routeEquivalents[normalized];

  if (equivalent) {
    return equivalent[targetLocale];
  }

  const prefix = localeDetails[targetLocale].prefix;
  return prefix ? `${prefix}/` : "/";
}
