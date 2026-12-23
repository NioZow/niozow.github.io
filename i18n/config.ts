import { en, type Dictionary } from "./en";
import { fr } from "./fr";

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Key used in localStorage to remember the visitor's language choice. */
export const LOCALE_STORAGE_KEY = "nioz-lang";

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

/** BCP 47 tags used for `Intl`, `og:locale` and `hreflang`. */
export const localeTags: Record<Locale, string> = {
  en: "en-US",
  fr: "fr-FR",
};

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
};
