import type { MetadataRoute } from "next";
import { localeTags, locales, type Locale } from "@/i18n/config";
import { getNativePosts } from "@/lib/posts";
import { parseDate } from "@/lib/format";
import { absoluteUrl, localePath } from "@/lib/site";

export const dynamic = "force-static";

function languages(path: string, available: readonly Locale[]) {
  return Object.fromEntries(available.map((l) => [localeTags[l], absoluteUrl(localePath(l, path))]));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "blog", "projects", "about"];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of pages) {
      entries.push({
        url: absoluteUrl(localePath(locale, page)),
        alternates: { languages: languages(page, locales) },
      });
    }
  }

  const postsByLocale = await Promise.all(locales.map((l) => getNativePosts(l)));
  locales.forEach((locale, i) => {
    for (const post of postsByLocale[i]) {
      const path = `blog/${post.slug}`;
      const available = locales.filter((_, j) => postsByLocale[j].some((p) => p.slug === post.slug));
      entries.push({
        url: absoluteUrl(localePath(locale, path)),
        lastModified: parseDate(post.updated ?? post.date),
        alternates: { languages: languages(path, available) },
      });
    }
  });

  return entries;
}
