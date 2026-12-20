import { SITE_CONFIG } from "@/lib/site-config";
import type { LandingCopy } from "./types";

const currentYear = new Date().getFullYear();

export const enCopy: LandingCopy = {
  locale: "en",
  dir: "ltr",
  meta: {
    // ~55 chars
    title: `Practical AI Integration & Automation | ${SITE_CONFIG.brandName}`,
    // ~155 chars
    description:
      "Hands-on AI workflows, tool integrations, and team training that save SMBs hours every week—without hiring a tech team. Book a free discovery call today.",
    ogLocale: "en_US",
    alternateOgLocale: "he_IL",
    ogImageAlt: `${SITE_CONFIG.brandName} — Practical AI Integration for SMBs`,
  },
  nav: {
    links: [
      { label: "How It Works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    languageSwitcher: {
      label: "עברית",
      href: "/",
      ariaLabel: "החלפת שפה לעברית",
    },
    themeToggle: {
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    cta: {
      label: "Book a Free Call",
      href: SITE_CONFIG.bookingUrl,
    },
  },
  hero: {
    badge: "Practical AI for SMBs (5–100 employees)",
    // PAS: Problem -> Agitate -> Solution
    headlineLine1: "Your team is still losing hours to manual work.",
    headlineHighlight: "Put practical AI to work—without hiring engineers.",
    subheadline:
      "Most business owners know AI can cut busywork, yet get stuck sorting through endless tools, privacy concerns, and half-baked experiments while repetitive tasks quietly drain your team every week. We audit your workflows, integrate custom AI automations into the tools you already use, and train your staff to adopt them from day one.",
    primaryCta: "Book a Free Discovery Call",
    secondaryCta: "See How It Works",
    microCopy: "No obligation · Focused discovery call tailored to your operations",
    visualAlt: "Diagram showing AI-powered workflow automation connecting core business tools",
  },
  features: {
    badge: "How It Works",
    title: "A clear 3-step rollout—from workflow audit to daily adoption",
    subtitle:
      "No generic workshops or tools abandoned after a week. We partner with you hands-on across three practical stages.",
    steps: [
      {
        stepLabel: "Step 01 · Audit",
        title: "Workflow Audit & Roadmap",
        description:
          "We start by mapping your day-to-day processes across sales, customer support, invoicing, scheduling, reporting, and internal ops—pinpointing where hours are wasted and where AI delivers real operational value.",
        bullets: [
          "Focused interviews with owners and ops leads to map real workflows",
          "Prioritized roadmap based on effort, impact, and tool readiness",
          "Clear security, permissions, and human-review boundaries upfront",
        ],
        imageSrc: "/images/feature-audit.svg",
        imageAlt: "Workflow audit visual highlighting operational bottlenecks and priorities",
      },
      {
        stepLabel: "Step 02 · Implement",
        title: "Custom Automation & Tool Integration",
        description:
          "Instead of ripping out software your team relies on, we build AI workflows and automations directly inside your existing stack—CRM, email, messaging, calendars, spreadsheets, and invoicing tools.",
        bullets: [
          "Tailored automations aligned with your SOPs and brand tone",
          "Data-access controls and guardrails for sensitive business records",
          "Thorough testing before launch so your team trusts the output",
        ],
        imageSrc: "/images/feature-automation.svg",
        imageAlt: "Custom AI automation pipelines connecting business tools",
      },
      {
        stepLabel: "Step 03 · Adopt",
        title: "Team Training & Adoption",
        description:
          "An automation only saves time when people actually use it. We train each role on their exact daily workflow in plain, non-technical language until the new process feels effortless.",
        bullets: [
          "Hands-on, role-specific training (sales, support, ops, leadership)",
          "Concise, plain-language playbooks your team can reference anytime",
          "Post-launch check-ins to refine edge cases and keep adoption strong",
        ],
        imageSrc: "/images/feature-training.svg",
        imageAlt: "Team training and AI adoption checklist visual",
      },
    ],
  },
  pricing: {
    badge: "Pricing & Engagements",
    title: "Start with the engagement that fits your business today",
    subtitle:
      "Final scope depends on the number of workflows and tools involved. Placeholder pricing below will be replaced with tailored proposals.",
    popularBadge: "Most Popular",
    disclaimer:
      "Prices shown are placeholders (excluding applicable taxes) and do not constitute a binding quote. Final terms are scoped after your discovery call.",
    tiers: [
      {
        name: "AI Audit & Roadmap",
        tagline: "One-time diagnostic & action plan",
        price: "₪X",
        period: "one-time",
        description:
          "Ideal for owners who want clarity on the highest-ROI workflows before committing to full implementation.",
        features: [
          "Mapping of up to 5 core business workflows",
          "Existing tool readiness & data privacy review",
          "Prioritized implementation roadmap by business impact",
          "Executive summary & walkthrough session with leadership",
        ],
        ctaLabel: "Book an Audit Call",
        ctaHref: SITE_CONFIG.bookingUrl,
      },
      {
        name: "Implementation & Automation",
        tagline: "Done-for-you build & onboarding",
        price: "₪X",
        period: "/mo or project-based",
        description:
          "Our core engagement: we design, integrate, test, and roll out custom AI workflows—plus train your team.",
        features: [
          "Everything in AI Audit & Roadmap",
          "Custom AI workflows integrated into your existing tools",
          "Access controls, approval steps & privacy guardrails",
          "Hands-on team training and clear operational playbooks",
          "Close support throughout the initial rollout period",
        ],
        ctaLabel: "Book a Consultation",
        ctaHref: SITE_CONFIG.bookingUrl,
        highlighted: true,
      },
      {
        name: "Ongoing AI Partner",
        tagline: "Retainer for continuous optimization",
        price: "Custom",
        description:
          "For growing businesses that want an ongoing partner to optimize existing workflows, ship new automations, and onboard new hires.",
        features: [
          "Continuous monitoring and tuning of live automations",
          "New workflow builds as operational needs evolve",
          "Guidance on emerging AI tools and model updates",
          "Onboarding sessions for new staff & advisory support",
        ],
        ctaLabel: "Talk to Us",
        ctaHref: SITE_CONFIG.bookingUrl,
      },
    ],
  },
  faq: {
    badge: "FAQ",
    title: "Common questions before getting started",
    subtitle: "Straight answers on data privacy, rollout timelines, and technical skill requirements.",
    items: [
      {
        question: "How do you handle data privacy and security for our business?",
        answer:
          "Security is built into the design from day one. Before connecting any AI tool, we classify sensitive data, configure business-tier privacy settings and access permissions, minimize unnecessary exposure of personally identifiable data, and add human-in-the-loop review steps before anything is sent externally.",
      },
      {
        question: "How long does setup take before our team sees working workflows?",
        answer:
          "Timelines depend on complexity and the number of systems involved. An audit and roadmap typically take several days to two weeks, followed by phased rollout of your first automations so your team adopts them smoothly without disrupting daily operations.",
      },
      {
        question: "Does our staff need technical or coding skills?",
        answer:
          "Not at all. We design workflows directly inside tools your team already knows—email, CRM, messaging, spreadsheets, and scheduling—and deliver practical, jargon-free training tailored to each role.",
      },
      {
        question: "Will we have to replace our existing software stack?",
        answer:
          "In most cases, no. Our approach prioritizes integrating AI and automation with the tools you already pay for, recommending new software only when it clearly solves a gap or simplifies operations.",
      },
      {
        question: "How do we get started, and is the discovery call free?",
        answer:
          "The initial discovery call is completely free and carries no obligation. We review how your business operates today, identify repetitive bottlenecks, and determine whether an audit or full implementation makes sense.",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials (Placeholder)",
    title: "Ready for verified client stories",
    subtitle:
      "This section is structured for approved customer feedback once collected—no fabricated metrics or quotes.",
    placeholderNotice:
      "Placeholder content: replace these cards with real, consented client quotes, names, and roles before publishing.",
    items: [
      {
        quote:
          "[Client quote placeholder: briefly describe the manual workflow bottleneck, what was implemented, and how daily operations changed for the team.]",
        name: "[Full Name]",
        role: "[Owner / CEO]",
        company: "[Company Name · Industry]",
      },
      {
        quote:
          "[Client quote placeholder: highlight how non-technical staff adopted the new AI workflow comfortably while keeping full control over quality and customer data.]",
        name: "[Full Name]",
        role: "[Operations Manager]",
        company: "[Company Name · Team Size]",
      },
      {
        quote:
          "[Client quote placeholder: note the clarity of the upfront audit, smooth integration with existing tools, and responsive support during rollout.]",
        name: "[Full Name]",
        role: "[Co-Founder]",
        company: "[Company Name · Location]",
      },
    ],
  },
  ctaBanner: {
    badge: "Next Step",
    title: "Let’s map where AI will actually save your team hours",
    subtitle:
      "Book a short, zero-pressure discovery call to review your current workflows, spot practical opportunities, and decide if working together is the right fit.",
    primaryCta: "Book a Free Discovery Call",
    secondaryCta: "Compare Plans",
    trustSignals: [
      "No obligation and no system access required on the first call",
      "Built around the tools your business already uses",
      "Privacy-first setup with plain-language team training",
    ],
  },
  footer: {
    tagline:
      "Practical AI integration and automation for small and mid-sized businesses—without hiring a tech team.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    legalLinks: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
    ],
    languageLabel: "Language",
    copyright: `${currentYear} ${SITE_CONFIG.brandName}. All rights reserved.`,
  },
  notFound: {
    title: "Page not found",
    description: "The link may be outdated or moved. Head back to the Hebrew or English home page.",
    homeHeCta: "Hebrew Home (עברית)",
    homeEnCta: "English Home",
  },
};
