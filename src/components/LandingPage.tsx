import { getCopy, getLocalePath, type Locale, type Theme } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { CtaBanner } from "./CtaBanner";
import { Faq } from "./Faq";
import { Features } from "./Features";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { ScrollProgressBar } from "./motion/ScrollProgressBar";
import { Navbar } from "./Navbar";
import { Pricing } from "./Pricing";
import { Testimonials } from "./Testimonials";

interface LandingPageProps {
  locale: Locale;
  theme: Theme;
  onLocaleChange: (nextLocale: Locale) => void;
  onToggleTheme: () => void;
}

export function LandingPage({
  locale,
  theme,
  onLocaleChange,
  onToggleTheme,
}: LandingPageProps) {
  const copy = getCopy(locale);
  const homeHref = getLocalePath(locale);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    inLanguage: locale,
    email: SITE_CONFIG.contactEmail,
    telephone: SITE_CONFIG.contactPhone,
    sameAs: [SITE_CONFIG.social.linkedin, SITE_CONFIG.social.github].filter(
      Boolean,
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollProgressBar variant="default" locale={locale} />
      <Navbar
        copy={copy.nav}
        homeHref={homeHref}
        currentLocale={locale}
        theme={theme}
        onLocaleChange={onLocaleChange}
        onToggleTheme={onToggleTheme}
      />
      <main>
        <Hero copy={copy.hero} />
        <Features copy={copy.features} />
        <Pricing copy={copy.pricing} />
        <Faq copy={copy.faq} locale={locale} />
        <Testimonials copy={copy.testimonials} />
        <CtaBanner copy={copy.ctaBanner} />
      </main>
      <Footer
        copy={copy.footer}
        navCopy={copy.nav}
        homeHref={homeHref}
        currentLocale={locale}
        onLocaleChange={onLocaleChange}
      />
    </>
  );
}
