import { getCopy, type Locale, type Theme } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ScrollProgressBar } from "../motion/ScrollProgressBar";
import { useState } from "react";
import { PrestigeAccessibilityMenu } from "./PrestigeAccessibilityMenu";
import { PrestigeWhatsappButton } from "./PrestigeWhatsappButton";
import { PrestigeContactForm } from "./PrestigeContactForm";
import { PrestigeTestimonials } from "./PrestigeTestimonials";
import { PrestigeCtaBanner } from "./PrestigeCtaBanner";
import { PrestigeFaq } from "./PrestigeFaq";
import { PrestigeFeatures } from "./PrestigeFeatures";
import { PrestigeFooter } from "./PrestigeFooter";
import { PrestigeHero } from "./PrestigeHero";
import { PrestigeLegalDialog, type LegalKind } from "./PrestigeLegalDialog";
import { PrestigeNavbar } from "./PrestigeNavbar";
import { PrestigePricing } from "./PrestigePricing";
import { PrestigeSolutions } from "./PrestigeSolutions";
import { PrestigeSavingsCalculator } from "./PrestigeSavingsCalculator";
import { PrestigeAbout } from "./PrestigeAbout";

interface PrestigeLandingPageProps {
  locale: Locale;
  theme: Theme;
  onLocaleChange: (nextLocale: Locale) => void;
  onToggleTheme: () => void;
}

export function PrestigeLandingPage({
  locale,
  theme,
  onLocaleChange,
  onToggleTheme,
}: PrestigeLandingPageProps) {
  const copy = getCopy(locale);
  const homeHref = locale === "he" ? "/" : "/en";
  const [legalKind, setLegalKind] = useState<LegalKind | null>(null);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.siteUrl}${homeHref}`,
    inLanguage: locale,
    email: SITE_CONFIG.contactEmail,
    telephone: SITE_CONFIG.contactPhone,
    sameAs: [SITE_CONFIG.social.linkedin, SITE_CONFIG.social.github].filter(
      Boolean,
    ),
  };

  return (
    <div className="prestige-page min-h-screen overflow-x-clip bg-white text-stone-900 transition-colors duration-200 dark:bg-[#0B0B0E] dark:text-stone-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-lux-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-lux-gold dark:focus:text-lux-ink"
      >
        {copy.ui.skipLink}
      </a>
      <ScrollProgressBar variant="prestige" locale={locale} />
      <PrestigeNavbar
        copy={{
          ...copy.nav,
          links: copy.nav.prestigeLinks,
          cta: { ...copy.nav.cta, href: SITE_CONFIG.prestigeContactHref },
        }}
        homeHref={homeHref}
        currentLocale={locale}
        theme={theme}
        onLocaleChange={onLocaleChange}
        onToggleTheme={onToggleTheme}
      />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <PrestigeHero copy={copy.hero} />
        <PrestigeSolutions copy={copy.solutions} />
        <PrestigeSavingsCalculator copy={copy.calculator} locale={locale} />
        <PrestigeAbout copy={copy.about} />
        <PrestigeFeatures copy={copy.features} />
        <PrestigePricing copy={copy.pricing} />
        <PrestigeFaq copy={copy.faq} locale={locale} />
        <PrestigeTestimonials copy={copy.testimonials} locale={locale} />
        <PrestigeContactForm locale={locale} />
        <PrestigeCtaBanner copy={copy.ctaBanner} />
      </main>
      <PrestigeFooter
        copy={copy.footer}
        navCopy={{ ...copy.nav, links: copy.nav.prestigeLinks }}
        homeHref={homeHref}
        currentLocale={locale}
        onLocaleChange={onLocaleChange}
        onOpenLegal={setLegalKind}
      />
      {legalKind && (
        <PrestigeLegalDialog kind={legalKind} locale={locale} onClose={() => setLegalKind(null)} />
      )}
      <div className="fixed bottom-4 end-4 z-[70] flex flex-col items-end gap-3">
        <PrestigeWhatsappButton locale={locale} />
        <PrestigeAccessibilityMenu locale={locale} />
      </div>
    </div>
  );
}
