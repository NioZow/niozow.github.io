import type { Locale } from "@/i18n/config";

export const site = {
  /** Production URL, used for canonical, hreflang, feeds and the sitemap. No trailing slash. */
  url: "https://nioz.fr",
  name: "NioZ",
  /** The browser tab title, and the suffix of every page title. */
  title: "NioZ's blog",
  author: "Noah",
  socials: {
    github: "https://github.com/niozow",
    twitter: "https://x.com/niozow",
    email: "mailto:hi@nioz.fr",
  },
} as const;

/** Every date on the site is formatted in this zone so the build is deterministic. */
export const TIME_ZONE = "Europe/Paris";

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}
