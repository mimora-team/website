# Mimora — official website

The official static website for **Mimora**, an independent software engineering studio.
Built with Astro and TypeScript, with no backend, database, CMS, or client-side framework.

**Wisdom meets engineering.**

---

## Requirements

- Node.js **22 or newer** (developed on Node 24)
- npm 10 or newer

## Install and develop

```bash
npm install
npm run dev
```

The development server prints a local URL (normally `http://localhost:4321`).

## Build and preview

```bash
npm run build
npm run preview
```

The production output is written to `dist/` as plain static files.

## Quality checks

```bash
npm run check       # Astro + TypeScript diagnostics
npm run build       # production build
```

Before shipping, verify:

- both themes on mobile and desktop in English and Persian;
- keyboard navigation, including the mobile menu, language switch, and theme switch;
- `prefers-reduced-motion`;
- internal links, language-switch links, and the email link;
- `/`, `/privacy/`, `/fa/`, and `/fa/privacy/`;
- Lighthouse performance, accessibility, best practices, and SEO;
- that no placeholder contact details remain.

---

## Project structure

```
public/
  brand/                 Provided brand asset package v1.1 (source of truth)
  images/brand/          Optimized WebP derivatives used by the site
  images/patterns/       Layered ripple pattern (derived from the supplied SVG)
  icons/                 App icons and favicon PNG
  fonts/                 Self-hosted variable fonts + OFL licenses
  apple-touch-icon.png
  favicon.ico
  og-image.png           1200 × 630 social sharing image
  robots.txt
  site.webmanifest
src/
  config/site.ts         Locale-neutral brand, contact and social configuration
  i18n/
    config.ts            Supported locales and locale metadata
    types.ts             Typed translation contract
    routing.ts           Locale detection, localized paths, route equivalents
    utils.ts             Translation access and locale helpers
    translations/
      en.ts              English translations
      fa.ts              Persian translations
      index.ts           Locale → translation map
  layouts/BaseLayout.astro
  components/            Header, language switcher, Hero, sections, Footer, icons
  components/pages/      Shared page compositions used by both locales
  pages/                 English routes plus /fa/ Persian routes
  styles/global.css      Design tokens, themes, typography, layout and components
astro.config.mjs         Site URL, localized sitemap integration
```

Brand-neutral configuration lives in `src/config/site.ts`. All user-visible text,
navigation labels, metadata, and structured-data descriptions live in
`src/i18n/translations/`; presentation components are shared between locales.

---

## Multilingual support (English + Persian)

The site is statically generated in two languages:

| Locale | Language | Direction | Home | Privacy |
| --- | --- | --- | --- | --- |
| `en` (default) | English | `ltr` | `/` | `/privacy/` |
| `fa` | فارسی | `rtl` | `/fa/` | `/fa/privacy/` |

English keeps the existing root URLs. Persian lives under the `/fa/` prefix.
Both locales are pre-rendered at build time; there is no server-side language
detection or automatic redirect based on browser settings or IP address.
Visitors choose their language explicitly.

### Translation files

- `src/i18n/config.ts` — supported locales (`locales`), default locale, and
  per-locale metadata (`lang`, `dir`, Open Graph locale, URL prefix, `hreflang`).
- `src/i18n/types.ts` — the `Translation` interface shared by every locale.
- `src/i18n/translations/en.ts` — English content.
- `src/i18n/translations/fa.ts` — Persian content.
- `src/i18n/translations/index.ts` — maps each locale to its dictionary.
- `src/i18n/utils.ts` — `getTranslations`, digit localization, and re-exports.
- `src/i18n/routing.ts` — locale detection, `localizePath`, and the
  equivalent-route map used by the language switcher.

Each locale file is typed as `Translation`, so missing or mismatched keys fail
`npm run check`. Navigation items store canonical English paths (for example
`/#services`); `localizePath()` adds the locale prefix when rendering links.

### Updating translations

1. Edit the relevant keys in both `src/i18n/translations/en.ts` and
   `src/i18n/translations/fa.ts`.
2. Keep technology names, product names, brand names, URLs, email addresses,
   and social handles in their original form.
3. Keep metadata titles/descriptions localized in `seo`, `privacy.meta*`, and
   `notFound.meta*`.
4. Run `npm run check` and `npm run build`.

### How language switching works

`src/components/LanguageSwitcher.astro` renders `EN` and `FA` links using
`getAlternatePath()` from `src/i18n/routing.ts`. The route map in that file
pairs equivalent pages (`/` ↔ `/fa/`, `/privacy/` ↔ `/fa/privacy/`). If a page
has no known equivalent, the link falls back to the target locale homepage.
The active language is marked with `aria-current` and styled distinctly.

A small client script updates the links with the current URL fragment
(`#services`, `#contact`, etc.) so section anchors survive the switch, and it
recomputes equivalents from the actual browser pathname. The links still work
without JavaScript (without fragment preservation). Language preference is not
stored in cookies or storage; the URL is the source of truth, and the theme
preference key (`mimora-theme`) is shared across both locales.

### Adding a new language

1. Add the locale code to `locales` and its metadata to `localeDetails` in
   `src/i18n/config.ts` (`label`, `name`, `htmlLang`, `dir`, `ogLocale`,
   `prefix`, `hreflang`).
2. Create `src/i18n/translations/<locale>.ts` implementing the `Translation`
   type, and register it in `src/i18n/translations/index.ts`.
3. Add route wrappers under `src/pages/<prefix>/` that render the shared page
   components (`HomePage`, `PrivacyPage`, `NotFoundPage`) with the new locale.
4. Add the equivalent paths to `routeEquivalents` in `src/i18n/routing.ts`.
5. Add the locale to the sitemap `i18n` option in `astro.config.mjs`.
6. If the language needs a script-specific font, add self-hosted WOFF2 files
   and `@font-face` rules in `src/styles/global.css`, plus preloads in
   `src/layouts/BaseLayout.astro`.
7. Run `npm run check` and `npm run build`, then verify the new routes, RTL/LTR
   layout, metadata, and language switching.

No existing component needs to be rewritten for a new language; components
read from the typed dictionary for the active locale.

---

## Configure before launch

### Contact email — placeholder

`src/config/site.ts` contains a documented placeholder:

```ts
email: "hello@mimora.dev", // PLACEHOLDER — replace with the real address before launch.
```

Replace it with the real studio address. The value drives the contact section, footer,
structured data, and privacy page. No phone number, physical address, or social account is
invented anywhere.

### Professional profiles

`socialLinks` is empty because no official profiles were supplied:

```ts
socialLinks: [] as SocialLink[],
```

Add only real profiles, for example:

```ts
socialLinks: [
  { label: "GitHub", href: "https://github.com/your-handle" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/your-page" },
],
```

The contact and footer sections automatically show the links when the array is non-empty.
The values are also emitted as `sameAs` in the organization structured data.

### Contact form integration point

**There is no fake form.** The site intentionally uses a direct `mailto:` link because no form
backend exists. If a form is added later:

1. Add a `<form>` in `src/components/Contact.astro` pointing at a real endpoint.
2. Add the endpoint handler (for example a Cloudflare Pages Function or serverless function).
3. Add server-side validation, spam protection, and a success/error state.
4. Update `src/pages/privacy.astro` to describe what the form collects and where it is sent.
5. Document the endpoint and its data handling in this README.

Until then, the email link is the contact path, and it works as a normal `mailto:` link.

### Domain and SEO

- Canonical domain: `https://mimora.dev`
- Configured in `astro.config.mjs` (`site`) and `src/config/site.ts` (`url`).
- Update **both** if the production domain changes.
- Page title and description live in each locale's translation file (`seo`, plus per-page keys).
- `BaseLayout` emits localized titles/descriptions, Open Graph and Twitter metadata,
  `og:locale` (`en_US` / `fa_IR`), canonical URLs, and `hreflang` alternates for `en`, `fa`,
  and `x-default` (pointing to English).
- `@astrojs/sitemap` generates `sitemap-index.xml` during the build with alternate language
  links for both locales.
- `public/robots.txt` references the sitemap.
- Organization structured data is generated in `src/layouts/BaseLayout.astro` with localized
  description, slogan, `knowsAbout`, and language information. It contains no ratings, reviews,
  awards, certifications, or invented information.

### Social sharing image

`public/og-image.png` is a 1200 × 630 branded export. Replace it with a new 1200 × 630 image if
the message changes. The editable starting point is `public/brand/social/open-graph-template.svg`.

---

## Brand assets

The supplied package is preserved in `public/brand/`. The site uses:

| Purpose | Source | Site derivative |
| --- | --- | --- |
| Hero emblem | `logos/mimora-approved-emblem-transparent.png` | `public/images/brand/emblem.webp` |
| Header wordmark (light surface) | `logos/mimora-approved-lockup-light.png` (cropped) | `public/images/brand/wordmark-light.webp` |
| Header wordmark (dark surface) | `logos/mimora-approved-wordmark-transparent.png` | `public/images/brand/wordmark-dark.webp` |
| About panel mark | approved emblem (cropped light/navy variants) | `public/images/brand/mark-light.webp`, `mark-dark.webp` |
| Footer lockup | `logos/mimora-approved-lockup-transparent.png` | `public/images/brand/lockup-dark.webp` |
| App icons / favicons | `logos/mimora-icon-512.png`, `logos/apple-touch-icon.png` | `public/icons/`, `public/favicon.ico` |
| Graphic patterns | `patterns/engineering-grid.svg`, `patterns/ripple-field.svg` | Used directly / layered derivative in `public/images/patterns/` |

The artwork is **not** redrawn or replaced. The WebP files are resized/compressed derivatives of the
approved raster assets. Preserve logo proportions and clear space; do not stretch, crop the mark,
add effects, or substitute the exploratory `vector-study-*` files.

Regenerate derivatives if the approved artwork changes (ImageMagick):

```bash
# Hero emblem
magick public/brand/logos/mimora-approved-emblem-transparent.png -strip -quality 90 \
  public/images/brand/emblem.webp

# Dark-surface wordmark
magick public/brand/logos/mimora-approved-wordmark-transparent.png -trim +repage -strip -resize 640x \
  public/images/brand/wordmark-dark.webp

# Footer lockup
magick public/brand/logos/mimora-approved-lockup-transparent.png -strip -resize 520x \
  public/images/brand/lockup-dark.webp
```

Light-surface and cropped variants follow the same principle: crop or resize the supplied artwork,
never redraw it. For large-format print, embroidery, or trademark filing, commission the faithful
vector redraw recommended by the brand package.

Fonts are self-hosted in `public/fonts/` as variable WOFF2 files, sourced from the
[Fontsource](https://fontsource.org/) distributions of Manrope, Inter, and JetBrains Mono for
English, and Vazirmatn (Arabic and Latin subsets) for Persian. They are loaded from the site's
own origin; there are no Google Fonts requests or third-party scripts. The SIL Open Font License
texts are included alongside the files. To update a font, replace the WOFF2 file and keep the
same path and `@font-face` weight range in `src/styles/global.css`.

---

## Themes, motion, and accessibility

- Theme tokens live at the top of `src/styles/global.css` (`:root` and `[data-theme="dark"]`).
- A small inline script in `BaseLayout.astro` applies the stored or system theme before paint.
- The preference is stored in `localStorage` under `mimora-theme`.
- The switch updates the accessible label, `<meta name="theme-color">`, and persisted preference.
- Motion uses CSS only: hero entrance, slow well ripples, and scroll-driven section reveals.
- `prefers-reduced-motion` disables entrance and reveal motion; the site remains complete.
- The mobile navigation is a native `<details>` disclosure, with a small enhancement for closing
  on link activation and Escape.
- The site avoids third-party scripts, analytics, cookies, and tracking.

---

## Deployment

The build is fully static and can be deployed to any static host.

### Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22+

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

### Vercel

- Framework preset: Astro
- Output directory: `dist`

### Any static host

Upload the contents of `dist/`. Ensure the host serves `/404.html` for missing paths and preserves
the `/brand/` and `/images/` paths.

`public/_headers` provides conservative security and caching headers for hosts that support the
`_headers` convention (Cloudflare Pages, Netlify). It can be removed for hosts that do not.

---

## Content constraints

The site deliberately contains no invented clients, case studies, testimonials, team members,
founding dates, certifications, awards, phone numbers, physical addresses, or social accounts.
Services describe capabilities, not claims about every engagement. Keep it that way when editing.
