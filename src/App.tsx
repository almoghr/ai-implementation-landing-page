import { useEffect, useState } from "react";
import { LandingPage } from "@/components/LandingPage";
import { PrestigeLandingPage } from "@/components/prestige/PrestigeLandingPage";
import { getCopy, type Locale, type Theme } from "@/content";

type RouteVariant = "default" | "prestige" | "prestige2";

interface RouteState {
  variant: RouteVariant;
  locale: Locale;
}

function readRouteFromLocation(): RouteState {
  if (typeof window === "undefined") {
    return { variant: "default", locale: "he" };
  }
  const path = window.location.pathname.toLowerCase();
  if (path === "/prestige2/en" || path.startsWith("/prestige2/en/")) {
    return { variant: "prestige2", locale: "en" };
  }
  if (path === "/prestige2" || path.startsWith("/prestige2/")) {
    return { variant: "prestige2", locale: "he" };
  }
  if (path === "/prestige/en" || path.startsWith("/prestige/en/")) {
    return { variant: "prestige", locale: "en" };
  }
  if (path === "/prestige" || path.startsWith("/prestige/")) {
    return { variant: "prestige", locale: "he" };
  }
  if (path === "/en" || path.startsWith("/en/")) {
    return { variant: "default", locale: "en" };
  }
  return { variant: "default", locale: "he" };
}

function buildRoutePath(variant: RouteVariant, locale: Locale): string {
  if (variant === "prestige2") {
    return locale === "he" ? "/prestige2" : "/prestige2/en";
  }
  if (variant === "prestige") {
    return locale === "he" ? "/prestige" : "/prestige/en";
  }
  return locale === "he" ? "/" : "/en";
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
  const [route, setRoute] = useState<RouteState>(readRouteFromLocation);
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(readRouteFromLocation());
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
    const copy = getCopy(route.locale);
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
  }, [route.locale]);

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === route.locale) return;
    const nextPath = buildRoutePath(route.variant, nextLocale);
    window.history.pushState({}, "", nextPath);
    setRoute((prev) => ({ ...prev, locale: nextLocale }));
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  if (route.variant === "prestige2") {
    return (
      <PrestigeLandingPage
        key="prestige2"
        locale={route.locale}
        theme={theme}
        routeBase="/prestige2"
        motionMode="exciting"
        onLocaleChange={handleLocaleChange}
        onToggleTheme={handleToggleTheme}
      />
    );
  }

  if (route.variant === "prestige") {
    return (
      <PrestigeLandingPage
        key="prestige"
        locale={route.locale}
        theme={theme}
        routeBase="/prestige"
        motionMode="editorial"
        onLocaleChange={handleLocaleChange}
        onToggleTheme={handleToggleTheme}
      />
    );
  }

  return (
    <LandingPage
      locale={route.locale}
      theme={theme}
      onLocaleChange={handleLocaleChange}
      onToggleTheme={handleToggleTheme}
    />
  );
}
