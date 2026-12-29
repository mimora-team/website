export type NavItem = {
  label: string;
  href: string;
};

export type ServiceIcon =
  | "systems"
  | "network"
  | "performance"
  | "industrial"
  | "multimedia"
  | "backend"
  | "platform";

export type ServiceContent = {
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
  icon: ServiceIcon;
  note?: string;
};

export type ServiceGroupContent = {
  label: string;
  services: ServiceContent[];
};

export type PrincipleGlyph =
  | "understanding"
  | "design"
  | "precision"
  | "evolution";

export type PrincipleContent = {
  number: string;
  title: string;
  description: string;
  glyph: PrincipleGlyph;
};

export type TechnologyGroupContent = {
  label: string;
  items: string[];
};

export interface Translation {
  seo: {
    title: string;
    description: string;
    tagline: string;
    statement: string;
    ogImageAlt: string;
    knowsAbout: string[];
  };
  nav: NavItem[];
  common: {
    studioDescriptor: string;
    statementLine1: string;
    statementLine2: string;
    startConversation: string;
    skipToContent: string;
    games: string;
  };
  a11y: {
    primaryNav: string;
    mobileNav: string;
    footerNav: string;
    aboutPanel: string;
    workingPrinciples: string;
    professionalProfiles: string;
    capabilities: (serviceTitle: string) => string;
  };
  language: {
    label: string;
    switchTo: {
      en: string;
      fa: string;
    };
  };
  theme: {
    label: string;
    switchToDark: string;
    switchToLight: string;
  };
  header: {
    menu: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    lede: string;
    primaryCta: string;
    secondaryCta: string;
    focusLabel: string;
    focusItems: string[];
    emblemAlt: string;
    wellNoteTop: string;
    wellNoteSide: string;
    captionIndex: string;
    captionText: string;
  };
  intro: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    paragraphs: string[];
    values: string[];
  };
  services: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    aside: string;
    discussProblem: string;
    disciplines: (count: string) => string;
    groups: ServiceGroupContent[];
    ctaText: string;
    ctaLink: string;
  };
  approach: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    aside: string;
    principles: PrincipleContent[];
  };
  technologies: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    aside: string;
    groups: TechnologyGroupContent[];
    note: string;
  };
  about: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    paragraphs: string[];
    note: string;
    markLabel: string;
    quoteLines: string[];
    terms: Array<{ term: string; description: string }>;
  };
  contact: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    lede: string;
    emailLabel: string;
    guidanceTitle: string;
    guidance: string[];
  };
  footer: {
    navigateLabel: string;
    contactLabel: string;
    privacy: string;
    rights: (year: string) => string;
    descriptor: string;
  };
  privacy: {
    metaTitle: string;
    metaDescription: string;
    label: string;
    title: string;
    intro: string;
    storage: {
      heading: string;
      beforeCode: string;
      betweenCodes: string;
      afterCode: string;
    };
    notDo: {
      heading: string;
      items: string[];
    };
    email: {
      heading: string;
      body: string;
    };
    external: {
      heading: string;
      body: string;
    };
    questions: {
      heading: string;
      beforeLink: string;
      afterLink: string;
    };
    updated: string;
    backHome: string;
  };
  notFound: {
    metaTitle: string;
    metaDescription: string;
    errorCode: string;
    title: string;
    intro: string;
    returnHome: string;
    exploreCapabilities: string;
  };
}
