export type SocialIconName = "github" | "x";
export type SocialLink = { label: string; href: string; icon: SocialIconName };

/**
 * Central, locale-neutral site configuration.
 *
 * Localized content (navigation, metadata, descriptions) lives in
 * `src/i18n/translations/`.
 *
 * PLACEHOLDERS TO REVIEW BEFORE LAUNCH:
 * - `email` below is a documented placeholder. Replace it with the real
 *   studio address in this file. It is used by the contact section, footer
 *   and structured data.
 * - `socialLinks` lists official profiles. Add only real profiles; empty
 *   entries are never rendered.
 * - `gamesUrl` is referenced from the header and footer navigation.
 */
export const site = {
  name: "Mimora",
  url: "https://mimora.dev",
  gamesUrl: "https://games.mimora.dev",
  email: "hello@mimora.dev", // PLACEHOLDER — replace with the real address before launch.
  socialLinks: [
    { label: "GitHub", href: "https://github.com/mimora-team", icon: "github" },
    { label: "X", href: "https://x.com/MimoraDev", icon: "x" },
  ] as SocialLink[],
  ogImage: "/og-image.png",
} as const;
