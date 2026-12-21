import { useEffect, useState } from "react";
import { PrestigeLandingPage } from "@/components/prestige/PrestigeLandingPage";
import { getCopy, getLocalePath, type Locale, type Theme } from "@/content";

function readLocaleFromLocation(): Locale {
  if (typeof window === "undefined") {
    return "he";
  }
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  return path === "/en" || path.startsWith("/en/") ? "en" : "he";
}

function readInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }
  try {
    return window.localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.content = content;
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(readLocaleFromLocation);
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    const handlePopState = () => {
      setLocale(readLocaleFromLocation());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      window.localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }, [theme]);

  useEffect(() => {
    const copy = getCopy(locale);
    document.documentElement.lang = copy.locale;
    document.documentElement.dir = copy.dir;
    document.title = copy.meta.title;

    setMetaContent('meta[name="description"]', copy.meta.description);
    setMetaContent('meta[property="og:title"]', copy.meta.title);
    setMetaContent('meta[property="og:description"]', copy.meta.description);
    setMetaContent('meta[property="og:locale"]', copy.meta.ogLocale);
    setMetaContent(
      'meta[property="og:locale:alternate"]',
      copy.meta.alternateOgLocale,
    );
    setMetaContent('meta[name="twitter:title"]', copy.meta.title);
    setMetaContent('meta[name="twitter:description"]', copy.meta.description);
  }, [locale]);

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    const nextPath = getLocalePath(nextLocale);
    window.history.pushState({}, "", nextPath);
    setLocale(nextLocale);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <PrestigeLandingPage
      locale={locale}
      theme={theme}
      onLocaleChange={handleLocaleChange}
      onToggleTheme={handleToggleTheme}
    />
  );
}
