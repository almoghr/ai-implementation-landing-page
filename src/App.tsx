import { useEffect, useState } from "react";
import { LandingPage } from "@/components/LandingPage";
import { getCopy, getLocalePath, type Locale } from "@/content";

function readLocaleFromLocation(): Locale {
  if (typeof window === "undefined") {
    return "he";
  }
  const path = window.location.pathname.toLowerCase();
  return path === "/en" || path.startsWith("/en/") ? "en" : "he";
}

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.content = content;
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(readLocaleFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      setLocale(readLocaleFromLocation());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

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

  return <LandingPage locale={locale} onLocaleChange={handleLocaleChange} />;
}
