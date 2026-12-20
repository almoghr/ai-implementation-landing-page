export type Locale = "he" | "en";
export type Theme = "dark" | "light";

export interface LandingCopy {
  locale: Locale;
  dir: "rtl" | "ltr";
  meta: {
    title: string;
    description: string;
    ogLocale: "he_IL" | "en_US";
    alternateOgLocale: "en_US" | "he_IL";
    ogImageAlt: string;
  };
  nav: {
    links: { label: string; href: string }[];
    languageSwitcher: { label: string; href: string; ariaLabel: string };
    themeToggle: { switchToLight: string; switchToDark: string };
    cta: { label: string; href: string };
  };
  hero: {
    badge: string;
    headlineLine1: string;
    headlineHighlight: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    microCopy: string;
    visualAlt: string;
  };
  features: {
    badge: string;
    title: string;
    subtitle: string;
    steps: {
      stepLabel: string;
      title: string;
      description: string;
      bullets: string[];
      imageSrc: string;
      imageAlt: string;
    }[];
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    disclaimer: string;
    tiers: {
      name: string;
      tagline: string;
      price: string;
      period?: string;
      description: string;
      features: string[];
      ctaLabel: string;
      ctaHref: string;
      highlighted?: boolean;
    }[];
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    placeholderNotice: string;
    items: {
      quote: string;
      name: string;
      role: string;
      company: string;
    }[];
  };
  ctaBanner: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustSignals: string[];
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    legalLinks: { label: string; href: string }[];
    languageLabel: string;
    copyright: string;
  };
  notFound: {
    title: string;
    description: string;
    homeHeCta: string;
    homeEnCta: string;
  };
}
