export const SITE_URL = "https://andeanstays.com";
export const SITE_NAME = "Andean Stays";
export const DEFAULT_LOCALE = "en" as const;
export const LOCALES = ["en", "es"] as const;

export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function journalBase(locale: Locale): "journal" | "revista" {
  return locale === "es" ? "revista" : "journal";
}
