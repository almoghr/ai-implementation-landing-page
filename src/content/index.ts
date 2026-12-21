import { SITE_CONFIG } from "@/lib/site-config";
import enJson from "./en.json";
import heJson from "./he.json";
import type { LandingCopy, Locale, Theme } from "./types";

const currentYear = String(new Date().getFullYear());

// Fill the {brandName} and {year} placeholders used in the JSON files.
function fillPlaceholders(value: unknown): unknown {
  if (typeof value === "string") {
    return value
      .replaceAll("{brandName}", SITE_CONFIG.brandName)
      .replaceAll("{contactEmail}", SITE_CONFIG.contactEmail)
      .replaceAll("{contactPhone}", SITE_CONFIG.contactPhone)
      .replaceAll("{year}", currentYear);
  }
  if (Array.isArray(value)) return value.map(fillPlaceholders);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, fillPlaceholders(item)]),
    );
  }
  return value;
}

const DICTIONARIES: Record<Locale, LandingCopy> = {
  he: fillPlaceholders(heJson) as LandingCopy,
  en: fillPlaceholders(enJson) as LandingCopy,
};

export function getCopy(locale: Locale): LandingCopy {
  return DICTIONARIES[locale];
}

export function getLocalePath(locale: Locale): string {
  return locale === "he" ? "/" : "/en";
}

/** Replaces {name} placeholders in a text template, e.g. "{n} of {total}". */
export function formatText(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export type { LandingCopy, Locale, Theme };
