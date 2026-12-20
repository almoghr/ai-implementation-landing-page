import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Globe, Moon, Sun } from "lucide-react";
import type { LandingCopy, Locale, Theme } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface PrestigeNavbarProps {
  copy: LandingCopy["nav"];
  homeHref: string;
  currentLocale: Locale;
  theme: Theme;
  onLocaleChange: (nextLocale: Locale) => void;
  onToggleTheme: () => void;
}

export function PrestigeNavbar({
  copy,
  homeHref,
  currentLocale,
  theme,
  onLocaleChange,
  onToggleTheme,
}: PrestigeNavbarProps) {
  const [activeHash, setActiveHash] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const nextLocale: Locale = currentLocale === "he" ? "en" : "he";
  const switchHref = currentLocale === "he" ? "/en" : "/";
  const themeLabel =
    theme === "dark"
      ? copy.themeToggle.switchToLight
      : copy.themeToggle.switchToDark;

  // Publish the real header height so section anchors land below it.
  // The header grows on phones (CTA row + section strip).
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const publish = () =>
      document.documentElement.style.setProperty("--prestige-header-h", `${header.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  // Compact, shadowed header once the page has been scrolled.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const pillLinkClass = (isActive: boolean) =>
    `whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
        : "text-stone-600 hover:bg-stone-900/5 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/10 dark:hover:text-white"
    }`;

  const iconButtonClass =
    "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition-colors hover:border-lux-gold/60 hover:text-lux-gold-deep dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:border-lux-gold/50 dark:hover:text-white";

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-[box-shadow,background-color,border-color] duration-300 ${
        scrolled
          ? "border-stone-200 bg-white/90 shadow-lg shadow-black/5 dark:border-white/10 dark:bg-[#0B0B0E]/90"
          : "border-transparent bg-[#FBFAF7]/80 dark:bg-[#0B0B0E]/60"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
      >
        <a
          href={homeHref}
          onClick={(e) => {
            e.preventDefault();
            setActiveHash("");
            window.history.replaceState(null, "", homeHref);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex shrink-0 items-center transition-opacity hover:opacity-80"
        >
          <img
            src="/images/logo-light.png"
            alt={SITE_CONFIG.brandName}
            width={1456}
            height={262}
            className="h-7 w-auto dark:hidden sm:h-9"
          />
          <img
            src="/images/logo-dark.png"
            alt={SITE_CONFIG.brandName}
            width={1456}
            height={262}
            className="hidden h-7 w-auto dark:block sm:h-9"
          />
        </a>

        {/* Desktop section pill: only at widths where all six labels fit on one line */}
        <div className="hidden items-center gap-1 rounded-full border border-stone-200 bg-white/80 p-1 shadow-sm xl:flex dark:border-white/10 dark:bg-white/5">
          {copy.links.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.href)}
                aria-current={isActive ? "location" : undefined}
                className={pillLinkClass(isActive)}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className={iconButtonClass}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={switchHref}
            aria-label={copy.languageSwitcher.ariaLabel}
            onClick={(e) => {
              e.preventDefault();
              onLocaleChange(nextLocale);
            }}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-stone-200 bg-white px-3 text-sm font-medium text-stone-700 transition-colors hover:border-lux-gold/60 hover:text-lux-gold-deep dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:border-lux-gold/50 dark:hover:text-white sm:px-3.5"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{copy.languageSwitcher.label}</span>
          </a>

          <a
            href={copy.cta.href}
            onClick={(e) => handleSectionClick(e, copy.cta.href)}
            className="hidden h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-lux-ink px-5 text-sm font-semibold text-white shadow-md shadow-lux-gold/20 transition-colors hover:bg-lux-gold-deep dark:bg-lux-gold dark:text-lux-ink dark:hover:bg-lux-gold-light sm:inline-flex"
          >
            {copy.cta.label}
          </a>
        </div>
      </nav>

      {/* Phone-only CTA: full width so the label never gets clipped */}
      <div className="px-4 pb-3 sm:hidden">
        <a
          href={copy.cta.href}
          onClick={(e) => handleSectionClick(e, copy.cta.href)}
          className="flex h-11 w-full items-center justify-center rounded-full bg-lux-ink text-sm font-semibold text-white shadow-md shadow-lux-gold/20 transition-colors hover:bg-lux-gold-deep dark:bg-lux-gold dark:text-lux-ink dark:hover:bg-lux-gold-light"
        >
          {copy.cta.label}
        </a>
      </div>

      {/* Section strip for tablet & mobile */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-t border-stone-200/70 px-4 py-2 xl:hidden dark:border-white/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {copy.links.map((link) => {
          const isActive = activeHash === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSectionClick(e, link.href)}
              aria-current={isActive ? "location" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                isActive
                  ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                  : "text-stone-600 hover:bg-stone-900/5 dark:text-stone-300 dark:hover:bg-white/10"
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
