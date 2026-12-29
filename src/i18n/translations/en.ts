import type { Translation } from "../types";

export const en: Translation = {
  seo: {
    title: "Mimora — Software Engineering & Systems Development",
    description:
      "Mimora is an independent software engineering studio specializing in systems programming, distributed architectures, performance engineering, industrial software, and cross-platform applications.",
    tagline: "Wisdom meets engineering.",
    statement: "Built on wisdom. Driven by curiosity.",
    ogImageAlt:
      "Mimora emblem and wordmark on a midnight navy field, with concentric well ripples.",
    knowsAbout: [
      "Systems programming",
      "Network programming",
      "Distributed systems",
      "Performance engineering",
      "Industrial software",
      "GPU and multimedia engineering",
      "Backend engineering",
      "Cross-platform applications",
    ],
  },
  nav: [
    { label: "Home", href: "/#home" },
    { label: "Services", href: "/#services" },
    { label: "Approach", href: "/#approach" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
  common: {
    studioDescriptor: "Independent software engineering studio",
    statementLine1: "Built on wisdom.",
    statementLine2: "Driven by curiosity.",
    startConversation: "Start a conversation",
    skipToContent: "Skip to content",
    games: "Games",
  },
  a11y: {
    primaryNav: "Primary navigation",
    mobileNav: "Mobile navigation",
    footerNav: "Footer navigation",
    aboutPanel: "The meaning behind the Mimora name",
    workingPrinciples: "Working principles",
    professionalProfiles: "Professional profiles",
    capabilities: (serviceTitle) => `Capabilities: ${serviceTitle}`,
  },
  language: {
    label: "Language",
    switchTo: {
      en: "Switch to English",
      fa: "Switch to Persian",
    },
  },
  theme: {
    label: "Switch color theme",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
  },
  header: {
    menu: "Menu",
  },
  hero: {
    eyebrow: "Independent software engineering studio",
    titleLine1: "Wisdom meets",
    titleLine2: "engineering",
    lede: "We design and build thoughtful software for complex engineering challenges — from high-performance systems and distributed architectures to intelligent applications and industrial solutions.",
    primaryCta: "Explore our capabilities",
    secondaryCta: "Start a conversation",
    focusLabel: "Focus",
    focusItems: ["Systems", "Networks", "Performance", "Applied engineering"],
    emblemAlt: "Mimir, keeper of wisdom, beside the Well of Wisdom",
    wellNoteTop: "The Well of Wisdom",
    wellNoteSide: "Mimir / 01",
    captionIndex: "Fig. 01",
    captionText: "Knowledge expanded from a single point.",
  },
  intro: {
    label: "Introduction",
    titleLine1: "Engineering",
    titleLine2: "with purpose.",
    lead: "Good software begins with a deep understanding of the problem.",
    paragraphs: [
      "At Mimora, we combine systems-level thinking, engineering discipline, and curiosity to develop reliable, efficient, and maintainable software.",
      "From low-level infrastructure to sophisticated applications, we focus on making complex technology work better — without adding unnecessary complexity.",
    ],
    values: [
      "Deep understanding",
      "Disciplined engineering",
      "Curious by default",
    ],
  },
  services: {
    label: "Capabilities",
    titleLine1: "Where engineering",
    titleLine2: "meets complexity.",
    aside: "Seven disciplines, one standard: software that behaves well under real constraints. We work where performance, reliability, and system boundaries matter.",
    discussProblem: "Discuss a problem",
    disciplines: (count) => `${count} disciplines`,
    groups: [
      {
        label: "Systems & infrastructure",
        services: [
          {
            number: "01",
            title: "Systems Programming",
            summary:
              "Software that works close to the machine, where memory, time, and resources are design constraints rather than afterthoughts.",
            capabilities: [
              "C / C++",
              "Linux systems",
              "High-performance",
              "Concurrency",
              "Memory & resources",
              "Cross-platform",
              "Low-level integration",
            ],
            icon: "systems",
          },
          {
            number: "02",
            title: "Network Programming & Distributed Systems",
            summary:
              "Network services and distributed architectures built for concurrency, correct communication, and predictable behavior under load.",
            capabilities: [
              "TCP/IP",
              "High-concurrency services",
              "IPC",
              "Protocols",
              "Client–server",
              "Distributed architecture",
              "Reliability",
            ],
            icon: "network",
          },
          {
            number: "03",
            title: "Performance Engineering",
            summary:
              "Measure first, then make demanding software faster, leaner, and more scalable without trading away correctness.",
            capabilities: [
              "Profiling",
              "CPU & memory",
              "Synchronization",
              "Low latency",
              "Resource utilization",
              "Bottleneck analysis",
              "GPU acceleration",
            ],
            icon: "performance",
          },
          {
            number: "04",
            title: "Backend & Platform Engineering",
            summary:
              "The services and infrastructure that hold a product together: clear APIs, sound data flow, and dependable deployment.",
            capabilities: [
              "REST APIs",
              "Microservices",
              "C++ / Rust / Go",
              "Auth integration",
              "Distributed services",
              "RPC & serialization",
              "Database integration",
              "Containers",
            ],
            icon: "backend",
          },
        ],
      },
      {
        label: "Applied engineering",
        services: [
          {
            number: "05",
            title: "Industrial & Control Systems",
            summary:
              "Software for connected industrial environments, from real-time data flow to monitoring and control applications.",
            capabilities: [
              "Distributed control",
              "Modbus & MQTT",
              "PLC integration",
              "Monitoring & control",
              "Real-time data",
              "Hardware/software integration",
            ],
            icon: "industrial",
            note: "Software integration only — Mimora does not manufacture industrial hardware or PLC devices.",
          },
          {
            number: "06",
            title: "Multimedia & GPU Engineering",
            summary:
              "Pipelines and applications that move pixels, frames, and media efficiently across CPU and GPU.",
            capabilities: [
              "GPU-accelerated processing",
              "OpenCL / CUDA / Metal",
              "Video pipelines",
              "Multimedia applications",
              "Cross-platform plugins",
              "CPU/GPU optimization",
              "Media workflow integration",
            ],
            icon: "multimedia",
          },
          {
            number: "07",
            title: "Cross-platform Applications",
            summary:
              "Native applications that feel at home on every desktop, mobile platform, and engineering workstation.",
            capabilities: [
              "Qt & Qt/QML",
              "Desktop applications",
              "Mobile integration",
              "Cross-platform architecture",
              "Native system integration",
              "Developer tools",
            ],
            icon: "platform",
          },
        ],
      },
    ],
    ctaText: "A difficult problem often crosses disciplines. Our work does too.",
    ctaLink: "Tell us what you are building",
  },
  approach: {
    label: "Approach",
    titleLine1: "How we approach",
    titleLine2: "engineering.",
    aside: "Engineering is a sequence of decisions. We make them deliberately — from the first question to the final measurement.",
    principles: [
      {
        number: "01",
        title: "Understand deeply.",
        description:
          "Start by understanding the actual problem, its constraints, and the environment it has to operate in.",
        glyph: "understanding",
      },
      {
        number: "02",
        title: "Design thoughtfully.",
        description:
          "Build solutions around sound architecture, maintainability, and clear engineering principles.",
        glyph: "design",
      },
      {
        number: "03",
        title: "Engineer precisely.",
        description:
          "Pay attention to performance, reliability, correctness, and the efficient use of resources.",
        glyph: "precision",
      },
      {
        number: "04",
        title: "Evolve continuously.",
        description:
          "Learn, measure, improve, and adapt as requirements and operating conditions change.",
        glyph: "evolution",
      },
    ],
  },
  technologies: {
    label: "Technology landscape",
    titleLine1: "Tools are chosen",
    titleLine2: "for the problem.",
    aside: "The stack follows the problem, not the other way around. These are the tools and platforms we work with — not a fixed recipe for every project.",
    groups: [
      {
        label: "Languages",
        items: ["C", "C++", "Rust", "Go", "Python", "TypeScript"],
      },
      {
        label: "Platforms",
        items: ["Linux", "Windows", "macOS", "Android"],
      },
      {
        label: "Frameworks",
        items: ["Qt", "Qt/QML", "Node.js", "NestJS"],
      },
      {
        label: "Networking & communication",
        items: ["TCP/IP", "IPC", "WebRTC", "Matrix", "MQTT", "Modbus"],
      },
      {
        label: "Graphics & acceleration",
        items: ["OpenCL", "CUDA", "Metal"],
      },
      {
        label: "Infrastructure & tooling",
        items: ["Docker", "CMake", "Git", "Protobuf", "Cap'n Proto"],
      },
    ],
    note: "A representation of technical capability, not a claim that every technology is used in every engagement. The right tool is chosen for the problem.",
  },
  about: {
    label: "About Mimora",
    titleLine1: "Curiosity is where",
    titleLine2: "good engineering begins.",
    paragraphs: [
      "Inspired by Mimir, the keeper of wisdom in Norse mythology, Mimora takes its identity from the pursuit of knowledge and the value of understanding.",
      "The Well of Wisdom represents curiosity and continuous discovery. Its ripples symbolize how knowledge grows, connects ideas, and creates meaningful impact.",
      "We bring this philosophy into software engineering: understand deeply, think critically, and build with purpose.",
    ],
    note: "The name is a reminder, not a theme. Our work is modern, practical, and grounded in the problem at hand.",
    markLabel: "Mimir / Keeper of Wisdom",
    quoteLines: ["Ancient symbolism,", "expressed through", "modern geometry."],
    terms: [
      { term: "Wisdom", description: "Experience applied with judgment." },
      { term: "Discovery", description: "Curiosity turned into understanding." },
      { term: "Craft", description: "Engineering that respects constraints." },
    ],
  },
  contact: {
    label: "Contact",
    titleLine1: "Have a complex",
    titleLine2: "problem to solve?",
    lede: "Let's explore what thoughtful engineering can make possible.",
    emailLabel: "Email",
    guidanceTitle: "Helpful context",
    guidance: [
      "The problem and the environment it lives in",
      "Constraints that matter: performance, reliability, compatibility",
      "Your current stack, team, and timeframe",
    ],
  },
  footer: {
    navigateLabel: "Navigate",
    contactLabel: "Contact",
    privacy: "Privacy",
    rights: (year) => `© ${year} Mimora. All rights reserved.`,
    descriptor: "Independent software engineering studio",
  },
  privacy: {
    metaTitle: "Privacy — Mimora",
    metaDescription:
      "How Mimora handles information on this website: no analytics, no advertising, and no tracking. Your theme preference stays in your browser.",
    label: "Privacy",
    title: "A quiet website.",
    intro:
      "This site is deliberately simple. It does not profile visitors, sell attention, or load third-party tracking scripts. Here is exactly what that means.",
    storage: {
      heading: "What this site stores",
      beforeCode:
        "The only information stored in your browser is your theme preference — light or dark. It is kept in ",
      betweenCodes: " under the key ",
      afterCode: " and never leaves your device.",
    },
    notDo: {
      heading: "What this site does not do",
      items: [
        "No analytics or visitor profiling.",
        "No advertising, tracking pixels, or third-party embeds.",
        "No cookies.",
        "No account creation or forms that transmit data to a server.",
      ],
    },
    email: {
      heading: "If you send an email",
      body: "If you contact Mimora by email, we receive the message and the address you send from. We use them only to read and respond to your message. Email is handled by your provider and ours, not by this website.",
    },
    external: {
      heading: "External links",
      body: "Links to external websites are governed by those sites' own privacy practices. This site does not control them.",
    },
    questions: {
      heading: "Questions",
      beforeLink: "For any question about this notice, write to ",
      afterLink: ".",
    },
    updated: "Last updated: 12 December 2026.",
    backHome: "Back to home",
  },
  notFound: {
    metaTitle: "Page not found — Mimora",
    metaDescription: "The page you requested does not exist.",
    errorCode: "404 / NOT FOUND",
    title: "This path leads nowhere.",
    intro:
      "The page you are looking for may have moved, or it may never have existed. The useful things are still within reach.",
    returnHome: "Return home",
    exploreCapabilities: "Explore capabilities",
  },
};
