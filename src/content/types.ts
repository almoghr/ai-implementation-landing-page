export type Locale = "he" | "en";
export type Theme = "dark" | "light";

export interface LandingCopy {
  locale: Locale;
  dir: "rtl" | "ltr";
  ui: UiCopy;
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
    /** Section links shown on the prestige page (includes the new sections). */
    prestigeLinks: { label: string; href: string }[];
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
  solutions: {
    badge: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
  };
  calculator: {
    badge: string;
    title: string;
    subtitle: string;
    costMode: { label: string; monthly: string; hourly: string };
    inputs: Record<
      "employees" | "weeklyHours" | "savingRate" | "monthlyCost" | "hourlyCost" | "hoursPerMonth",
      CalculatorField
    >;
    derivedHourlyLabel: string;
    errors: Record<"empty" | "negative" | "invalid" | "notInteger" | "outOfRange" | "zeroHours", string>;
    estimateBadge: string;
    results: Record<"monthlyHours" | "monthlyValue" | "annualValue", CalculatorField>;
    ctaLabel: string;
    disclaimer: string;
  };
  about: {
    badge: string;
    title: string;
    intro: string[];
    strengths: string[];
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
      description?: string;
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

/** Interface strings used by components (labels, messages, validation). */
export interface CalculatorField {
  label: string;
  unit: string;
  help?: string;
}

export interface LegalDoc {
  title: string;
  sections: { heading: string; body: string[] }[];
}

export interface LegalCopy {
  close: string;
  updated: string;
  terms: LegalDoc;
  privacy: LegalDoc;
}

export interface UiCopy {
  skipLink: string;
  legal: LegalCopy;
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    message: string;
    consent: string;
    submit: string;
    sending: string;
    required: string;
    invalidEmail: string;
    consentRequired: string;
    success: string;
    mailto: string;
    error: string;
    mailSubject: string;
    whatsapp: string;
    mailLabels: {
      name: string;
      email: string;
      phone: string;
      company: string;
      message: string;
    };
  };
  accessibility: {
    open: string;
    title: string;
    close: string;
    textSize: string;
    decrease: string;
    increase: string;
    contrast: string;
    links: string;
    motion: string;
    reset: string;
    stepLabels: string[];
  };
  carousel: {
    prev: string;
    next: string;
    /** Use {n} and {total} as placeholders. */
    slide: string;
  };
}

