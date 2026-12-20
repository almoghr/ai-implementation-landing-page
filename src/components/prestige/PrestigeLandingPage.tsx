import { getCopy, type Locale, type Theme } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ScrollProgressBar } from "../motion/ScrollProgressBar";
import { PrestigeCtaBanner } from "./PrestigeCtaBanner";
import { PrestigeFaq } from "./PrestigeFaq";
import { PrestigeFeatures } from "./PrestigeFeatures";
import { PrestigeFooter } from "./PrestigeFooter";
import { PrestigeHero } from "./PrestigeHero";
import { PrestigeNavbar } from "./PrestigeNavbar";
import { PrestigePricing } from "./PrestigePricing";
import { PrestigeTestimonials } from "./PrestigeTestimonials";

export type PrestigeMotionMode = "editorial" | "exciting";

interface PrestigeLandingPageProps {
  locale: Locale;
  theme: Theme;
  routeBase?: "/prestige" | "/prestige2";
  motionMode?: PrestigeMotionMode;
  onLocaleChange: (nextLocale: Locale) => void;
  onToggleTheme: () => void;
}

export function PrestigeLandingPage({
  locale,
  theme,
  routeBase = "/prestige",
  motionMode = "editorial",
  onLocaleChange,
  onToggleTheme,
}: PrestigeLandingPageProps) {
  const copy = getCopy(locale);
  const homeHref = locale === "he" ? routeBase : `${routeBase}/en`;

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
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#141413] transition-colors duration-200 dark:bg-[#09090B] dark:text-stone-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollProgressBar variant="prestige" locale={locale} />
      <PrestigeNavbar
        copy={copy.nav}
        homeHref={homeHref}
        routeBase={routeBase}
        currentLocale={locale}
        theme={theme}
        onLocaleChange={onLocaleChange}
        onToggleTheme={onToggleTheme}
      />
      <main>
        <PrestigeHero
          copy={copy.hero}
          steps={copy.features.steps}
          locale={locale}
          motionMode={motionMode}
        />
        <PrestigeFeatures copy={copy.features} motionMode={motionMode} />
        <PrestigePricing copy={copy.pricing} motionMode={motionMode} />
        <PrestigeFaq
          copy={copy.faq}
          locale={locale}
          motionMode={motionMode}
        />
        <PrestigeTestimonials
          copy={copy.testimonials}
          motionMode={motionMode}
        />
        <PrestigeCtaBanner copy={copy.ctaBanner} motionMode={motionMode} />
      </main>
      <PrestigeFooter
        copy={copy.footer}
        navCopy={copy.nav}
        homeHref={homeHref}
        routeBase={routeBase}
        currentLocale={locale}
        onLocaleChange={onLocaleChange}
      />
    </div>
  );
}
