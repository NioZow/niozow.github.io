import type { Locale } from "@/i18n/config";
import { externalPosts } from "@/content/external";
import { getPosts, type Post } from "./posts";
import { parseDate } from "./format";

/** A post published elsewhere, resolved for one language. */
export type ExternalEntry = {
  external: true;
  id: string;
  date: string;
  publisher: string;
  emoji?: string;
  title: string;
  description: string;
  url: string;
  tags?: string[];
};

/** One row of a blog list: a post of this site, or one published elsewhere. */
export type BlogEntry = (Post & { external?: false }) | ExternalEntry;

export function entryKey(entry: BlogEntry): string {
  return entry.external ? entry.id : entry.slug;
}

/** Every post shown on a language's blog, this site's and external ones, newest first. */
export async function getEntries(locale: Locale): Promise<BlogEntry[]> {
  const external: ExternalEntry[] = externalPosts.map((p) => ({
    external: true,
    id: p.id,
    date: p.date,
    publisher: p.publisher,
    emoji: p.emoji,
    title: p.title[locale],
    description: p.description[locale],
    url: p.url[locale],
    tags: p.tags,
  }));
  return [...(await getPosts(locale)), ...external].sort(
    (a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime(),
  );
}
