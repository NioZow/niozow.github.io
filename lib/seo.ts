import type { Metadata } from "next";
import { defaultLocale, localeTags, type Locale } from "@/i18n/config";
import { localePath } from "./site";

/**
 * Canonical and hreflang links for a page that exists at `path` in `available` languages.
 * Only languages that really have the page are listed.
 */
export function alternates(
  locale: Locale,
  path: string,
  available: readonly Locale[],
): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of available) languages[localeTags[l]] = localePath(l, path);
  const fallback = available.includes(defaultLocale) ? defaultLocale : available[0];
  if (available.length > 1) languages["x-default"] = localePath(fallback, path);
  return { canonical: localePath(locale, path), languages };
}
