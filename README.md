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

- both themes on mobile and desktop;
- keyboard navigation, including the mobile menu and theme switch;
- `prefers-reduced-motion`;
- internal links and the email link;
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
  config/site.ts         Brand, SEO, nav, contact and social configuration
  data/                  Services, technology landscape, principles
  layouts/BaseLayout.astro
  components/            Header, Hero, sections, Footer, icons
  pages/                 index, privacy, 404
  styles/global.css      Design tokens, themes, layout and components
astro.config.mjs         Site URL, sitemap integration
```

Content is kept in `src/data/` and `src/config/site.ts`; presentation stays in
components and one global stylesheet.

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
- Page title and description live in `src/config/site.ts`; per-page overrides are passed through
  `BaseLayout`.
- `@astrojs/sitemap` generates `sitemap-index.xml` during the build.
- `public/robots.txt` references the sitemap.
- Organization structured data is generated in `src/layouts/BaseLayout.astro`. It contains no
  ratings, reviews, awards, certifications, or invented information.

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

Fonts are self-hosted in `public/fonts/` as latin variable WOFF2 files, sourced from the
[Fontsource](https://fontsource.org/) distributions of Manrope, Inter, and JetBrains Mono.
They are loaded from the site's own origin; there are no Google Fonts requests or third-party
scripts. The SIL Open Font License texts are included alongside the files. To update a font,
replace the WOFF2 file and keep the same path and `@font-face` weight range in
`src/styles/global.css`.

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
