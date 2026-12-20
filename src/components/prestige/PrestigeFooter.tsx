import { Globe, Mail, Phone } from "lucide-react";
import type { LandingCopy, Locale } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface PrestigeFooterProps {
  copy: LandingCopy["footer"];
  navCopy: LandingCopy["nav"];
  homeHref: string;
  routeBase?: "/prestige" | "/prestige2";
  currentLocale: Locale;
  onLocaleChange: (nextLocale: Locale) => void;
}

export function PrestigeFooter({
  copy,
  navCopy,
  homeHref,
  routeBase = "/prestige",
  currentLocale,
  onLocaleChange,
}: PrestigeFooterProps) {
  const nextLocale: Locale = currentLocale === "he" ? "en" : "he";
  const switchHref = currentLocale === "he" ? `${routeBase}/en` : routeBase;
  const monogram = SITE_CONFIG.brandName.trim().slice(0, 1).toUpperCase();

  return (
    <footer className="border-t border-stone-200 bg-[#FAF9F6] px-5 py-16 transition-colors duration-200 sm:px-8 dark:border-stone-800 dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          <div className="text-start">
            <a
              href={homeHref}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#9A7B3E]/50 bg-[#9A7B3E]/10 font-serif text-base font-bold text-[#9A7B3E] dark:border-[#C8A96E]/50 dark:bg-[#C8A96E]/10 dark:text-[#C8A96E]"
              >
                {monogram}
              </span>
              <span
                dir="ltr"
                className="font-serif text-lg font-bold text-[#141413] dark:text-stone-100"
              >
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {copy.tagline}
            </p>
          </div>

          <div className="text-start">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
              {copy.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-600 dark:text-stone-400">
              {navCopy.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#141413] dark:hover:text-stone-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {copy.legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#141413] dark:hover:text-stone-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-start">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
              {copy.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-stone-600 dark:text-stone-400">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#141413] dark:hover:text-stone-100"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#9A7B3E] dark:text-[#C8A96E]"
                    aria-hidden="true"
                  />
                  <span dir="ltr">{SITE_CONFIG.contactEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.contactPhone}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#141413] dark:hover:text-stone-100"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#9A7B3E] dark:text-[#C8A96E]"
                    aria-hidden="true"
                  />
                  <span dir="ltr">{SITE_CONFIG.contactPhone}</span>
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
                  className="inline-flex items-center gap-1.5 rounded-sm border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#9A7B3E]/60 hover:text-[#141413] dark:border-stone-800 dark:bg-[#121214] dark:text-stone-300 dark:hover:border-[#C8A96E]/60 dark:hover:text-stone-100"
                >
                  <Globe
                    className="h-3.5 w-3.5 text-[#9A7B3E] dark:text-[#C8A96E]"
                    aria-hidden="true"
                  />
                  <span>{navCopy.languageSwitcher.label}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-200 pt-6 text-center text-xs text-stone-500 dark:border-stone-800/80">
          <p>&copy; {copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
