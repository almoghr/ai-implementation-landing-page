import { enCopy } from "./en";
import { heCopy } from "./he";
import type { LandingCopy, Locale } from "./types";

const DICTIONARIES: Record<Locale, LandingCopy> = {
  he: heCopy,
  en: enCopy,
};

export function getCopy(locale: Locale): LandingCopy {
  return DICTIONARIES[locale];
}

export function getLocalePath(locale: Locale): string {
  return locale === "he" ? "/" : "/en";
}

export type { LandingCopy, Locale };
