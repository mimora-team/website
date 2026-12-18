export type NavItem = { label: string; href: string };
export type SocialIconName = "github" | "x";
export type SocialLink = { label: string; href: string; icon: SocialIconName };

/**
 * Central configuration.
 *
 * PLACEHOLDERS TO REVIEW BEFORE LAUNCH:
 * - `email` below is a documented placeholder. Replace it with the real
 *   studio address in this file. It is used by the contact section, footer
 *   and structured data.
 * - `socialLinks` lists official profiles. Add only real profiles; empty
 *   entries are never rendered.
 */
export const site = {
  name: "Mimora",
  url: "https://mimora.dev",
  title: "Mimora — Software Engineering & Systems Development",
  description:
    "Mimora is an independent software engineering studio specializing in systems programming, distributed architectures, performance engineering, industrial software, and cross-platform applications.",
  tagline: "Wisdom meets engineering.",
  statement: "Built on wisdom. Driven by curiosity.",
  email: "hello@mimora.dev", // PLACEHOLDER — replace with the real address before launch.
  socialLinks: [
    { label: "GitHub", href: "https://github.com/mimora-team", icon: "github" },
    { label: "X", href: "https://x.com/MimoraDev", icon: "x" },
  ] as SocialLink[],
  nav: [
    { label: "Home", href: "/#home" },
    { label: "Services", href: "/#services" },
    { label: "Approach", href: "/#approach" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
  ogImage: "/og-image.png",
  ogImageAlt:
    "Mimora emblem and wordmark on a midnight navy field, with concentric well ripples.",
} as const;
