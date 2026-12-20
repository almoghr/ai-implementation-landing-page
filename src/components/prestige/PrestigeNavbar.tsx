import { useEffect, useState, type MouseEvent } from "react";
import { Globe, Moon, Sun } from "lucide-react";
import type { LandingCopy, Locale, Theme } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface PrestigeNavbarProps {
  copy: LandingCopy["nav"];
  homeHref: string;
  routeBase?: "/prestige" | "/prestige2";
  currentLocale: Locale;
  theme: Theme;
  onLocaleChange: (nextLocale: Locale) => void;
  onToggleTheme: () => void;
}

export function PrestigeNavbar({
  copy,
  homeHref,
  routeBase = "/prestige",
  currentLocale,
  theme,
  onLocaleChange,
  onToggleTheme,
}: PrestigeNavbarProps) {
  const [activeHash, setActiveHash] = useState<string>("");
  const nextLocale: Locale = currentLocale === "he" ? "en" : "he";
  const switchHref = currentLocale === "he" ? `${routeBase}/en` : routeBase;
  const themeLabel =
    theme === "dark"
      ? copy.themeToggle.switchToLight
      : copy.themeToggle.switchToDark;
  const monogram = SITE_CONFIG.brandName.trim().slice(0, 1).toUpperCase();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const sectionIds = copy.links
      .map((link) => link.href.replace(/^#/, ""))
      .filter(Boolean);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveHash("");
      }
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, [copy.links]);

  const handleSectionClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    setActiveHash(href);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-[#FAF9F6]/92 backdrop-blur-md transition-colors duration-200 dark:border-stone-800/90 dark:bg-[#09090B]/92">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8"
      >
        <a
          href={homeHref}
          onClick={(e) => {
            e.preventDefault();
            setActiveHash("");
            window.history.replaceState(null, "", homeHref);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex shrink-0 items-center gap-3 transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#9A7B3E]/50 bg-[#9A7B3E]/10 font-serif text-lg font-bold text-[#9A7B3E] dark:border-[#C8A96E]/50 dark:bg-[#C8A96E]/10 dark:text-[#C8A96E]"
          >
            {monogram}
          </span>
          <span
            dir="ltr"
            className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100"
          >
            {SITE_CONFIG.brandName}
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {copy.links.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.href)}
                aria-current={isActive ? "location" : undefined}
                className={`border-b-2 py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "border-[#9A7B3E] text-[#9A7B3E] dark:border-[#C8A96E] dark:text-[#C8A96E]"
                    : "border-transparent text-stone-700 hover:border-stone-300 hover:text-[#9A7B3E] dark:text-stone-200 dark:hover:border-stone-700 dark:hover:text-[#C8A96E]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-sm border border-stone-300 bg-white text-stone-700 transition-colors hover:border-[#9A7B3E]/60 hover:text-stone-950 dark:border-stone-800 dark:bg-[#121214] dark:text-stone-300 dark:hover:border-[#C8A96E]/60 dark:hover:text-stone-100"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#C8A96E]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#9A7B3E]" aria-hidden="true" />
            )}
          </button>

          <a
            href={switchHref}
            aria-label={copy.languageSwitcher.ariaLabel}
            onClick={(e) => {
              e.preventDefault();
              onLocaleChange(nextLocale);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 transition-colors hover:border-[#9A7B3E]/60 hover:text-stone-950 dark:border-stone-800 dark:bg-[#121214] dark:text-stone-300 dark:hover:border-[#C8A96E]/60 dark:hover:text-stone-100"
          >
            <Globe
              className="h-3.5 w-3.5 text-[#9A7B3E] dark:text-[#C8A96E]"
              aria-hidden="true"
            />
            <span>{copy.languageSwitcher.label}</span>
          </a>

          <a
            href={copy.cta.href}
            onClick={(e) => handleSectionClick(e, copy.cta.href)}
            className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#141413] px-4 py-2 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-stone-800 dark:bg-[#C8A96E] dark:text-[#09090B] dark:hover:bg-[#D8BC87]"
          >
            {copy.cta.label}
          </a>
        </div>
      </nav>

      {/* Compact section-scroll tab strip for mobile & tablet */}
      <div className="flex items-center justify-center gap-6 overflow-x-auto border-t border-stone-200/80 px-4 py-2 md:hidden dark:border-stone-800/80">
        {copy.links.map((link) => {
          const isActive = activeHash === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSectionClick(e, link.href)}
              aria-current={isActive ? "location" : undefined}
              className={`shrink-0 border-b-2 py-1 text-xs font-medium transition-colors duration-200 ${
                isActive
                  ? "border-[#9A7B3E] text-[#9A7B3E] dark:border-[#C8A96E] dark:text-[#C8A96E]"
                  : "border-transparent text-stone-600 hover:text-[#9A7B3E] dark:text-stone-300 dark:hover:text-[#C8A96E]"
              }`}
            >
              {link.label}
            </a>
          );
        })}
      </div>
    </header>
  );
}
