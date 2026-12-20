import { Globe, Mail, MessageCircle, Phone } from "lucide-react";
import { getCopy, type LandingCopy, type Locale } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface PrestigeFooterProps {
  copy: LandingCopy["footer"];
  navCopy: LandingCopy["nav"];
  homeHref: string;
  currentLocale: Locale;
  onLocaleChange: (nextLocale: Locale) => void;
  onOpenLegal: (kind: "terms" | "privacy") => void;
}

export function PrestigeFooter({
  copy,
  navCopy,
  homeHref,
  currentLocale,
  onLocaleChange,
  onOpenLegal,
}: PrestigeFooterProps) {
  const nextLocale: Locale = currentLocale === "he" ? "en" : "he";
  const whatsappNumber = SITE_CONFIG.contactPhone.replace(/\D/g, "");
  const whatsappLabel = getCopy(currentLocale).ui.contact.whatsapp;
  const switchHref = currentLocale === "he" ? "/en" : "/";

  return (
    <footer className="border-t border-stone-200 bg-stone-50 px-5 py-16 transition-colors duration-200 sm:px-8 dark:border-white/10 dark:bg-[#0B0B0E]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          <div className="text-start">
            <a
              href={homeHref}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mb-4 inline-flex items-center gap-2.5"
            >
              <img
                src="/images/logo-light.png"
                alt={SITE_CONFIG.brandName}
                width={1456}
                height={262}
                loading="lazy"
                className="h-8 w-auto dark:hidden"
              />
              <img
                src="/images/logo-dark.png"
                alt={SITE_CONFIG.brandName}
                width={1456}
                height={262}
                loading="lazy"
                className="hidden h-8 w-auto dark:block"
              />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {copy.tagline}
            </p>
          </div>

          <div className="text-start">
            <h3 className="mb-4 text-sm font-semibold text-stone-900 dark:text-white">
              {copy.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-600 dark:text-stone-400">
              {navCopy.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-lux-gold-deep dark:hover:text-lux-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {copy.legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      const kind = link.href === "#privacy" ? "privacy" : link.href === "#terms" ? "terms" : null;
                      if (!kind) return;
                      e.preventDefault();
                      onOpenLegal(kind);
                    }}
                    className="transition-colors hover:text-lux-gold-deep dark:hover:text-lux-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-start">
            <h3 className="mb-4 text-sm font-semibold text-stone-900 dark:text-white">
              {copy.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-stone-600 dark:text-stone-400">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-lux-gold-deep dark:hover:text-lux-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-lux-gold-deep dark:text-lux-gold" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.contactEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.contactPhone}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-lux-gold-deep dark:hover:text-lux-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-lux-gold-deep dark:text-lux-gold" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.contactPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-lux-gold-deep dark:hover:text-lux-gold"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-lux-gold-deep dark:text-lux-gold" aria-hidden="true" />
                  <span>
                    {whatsappLabel} <span dir="ltr">{SITE_CONFIG.contactPhone}</span>
                  </span>
                </a>
              </li>
              <li className="pt-2">
                <span className="me-2 text-xs text-stone-500">
                  {copy.languageLabel}:
                </span>
                <a
                  href={switchHref}
                  aria-label={navCopy.languageSwitcher.ariaLabel}
                  onClick={(e) => {
                    e.preventDefault();
                    onLocaleChange(nextLocale);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-lux-gold/60 hover:text-lux-gold-deep dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:border-lux-gold/50 dark:hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{navCopy.languageSwitcher.label}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-200 pt-6 text-center text-xs text-stone-500 dark:border-white/10">
          <p>&copy; {copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
