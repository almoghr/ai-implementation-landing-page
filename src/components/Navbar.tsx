import { Globe, Sparkles } from "lucide-react";
import type { LandingCopy, Locale } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface NavbarProps {
  copy: LandingCopy["nav"];
  homeHref: string;
  currentLocale: Locale;
  onLocaleChange: (nextLocale: Locale) => void;
}

export function Navbar({
  copy,
  homeHref,
  currentLocale,
  onLocaleChange,
}: NavbarProps) {
  const nextLocale: Locale = currentLocale === "he" ? "en" : "he";

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800/80 bg-gray-950/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6"
      >
        <a
          href={homeHref}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex shrink-0 items-center gap-2 text-lg font-bold text-white transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/15 text-violet-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span dir="ltr">{SITE_CONFIG.brandName}</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {copy.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={copy.languageSwitcher.href}
            aria-label={copy.languageSwitcher.ariaLabel}
            onClick={(e) => {
              e.preventDefault();
              onLocaleChange(nextLocale);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-gray-800 bg-gray-900/70 px-3 py-1.5 text-sm font-medium text-gray-200 transition-colors hover:border-gray-700 hover:bg-gray-900 hover:text-white"
          >
            <Globe className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <span>{copy.languageSwitcher.label}</span>
          </a>

          <a
            href={copy.cta.href}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-violet-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500 sm:px-4"
          >
            {copy.cta.label}
          </a>
        </div>
      </nav>
    </header>
  );
}
