import { Globe, Mail, MessageCircle, Phone, Sparkles } from "lucide-react";
import type { LandingCopy, Locale } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface FooterProps {
  copy: LandingCopy["footer"];
  navCopy: LandingCopy["nav"];
  homeHref: string;
  currentLocale: Locale;
  onLocaleChange: (nextLocale: Locale) => void;
}

export function Footer({
  copy,
  navCopy,
  homeHref,
  currentLocale,
  onLocaleChange,
}: FooterProps) {
  const nextLocale: Locale = currentLocale === "he" ? "en" : "he";

  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-4 py-14 transition-colors duration-200 sm:px-6 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          <div className="text-start">
            <a
              href={homeHref}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mb-4 inline-flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span dir="ltr">{SITE_CONFIG.brandName}</span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {copy.tagline}
            </p>
          </div>

          <div className="text-start">
            <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
              {copy.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-600 dark:text-gray-400">
              {navCopy.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gray-900 dark:hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {copy.legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gray-900 dark:hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-start">
            <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
              {copy.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-gray-900 dark:hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                    aria-hidden="true"
                  />
                  <span dir="ltr">{SITE_CONFIG.contactEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.contactPhone}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-gray-900 dark:hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                    aria-hidden="true"
                  />
                  <span dir="ltr">{SITE_CONFIG.contactPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gray-900 dark:hover:text-white"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                  <span dir="ltr">{SITE_CONFIG.contactPhone}</span>
                </a>
              </li>
              <li className="pt-2">
                <span className="me-2 text-xs text-gray-500">
                  {copy.languageLabel}:
                </span>
                <a
                  href={navCopy.languageSwitcher.href}
                  aria-label={navCopy.languageSwitcher.ariaLabel}
                  onClick={(e) => {
                    e.preventDefault();
                    onLocaleChange(nextLocale);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-gray-300 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-gray-700 dark:hover:text-white"
                >
                  <Globe
                    className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400"
                    aria-hidden="true"
                  />
                  <span>{navCopy.languageSwitcher.label}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 text-center text-xs text-gray-500 dark:border-gray-800/80">
          <p>&copy; {copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
