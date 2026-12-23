import fs from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";
import GithubSlugger from "github-slugger";
import { locales, type Locale } from "@/i18n/config";
import { parseDate } from "./format";

export type PostMetadata = {
  title: string;
  description: string;
  /** `YYYY-MM-DD` */
  date: string;
  /** Optional `YYYY-MM-DD` of the last significant edit. */
  updated?: string;
  tags?: string[];
  draft?: boolean;
};

export type Heading = { id: string; text: string; depth: 2 | 3 };

export type Post = PostMetadata & {
  slug: string;
  /** Language the post is written in. */
  locale: Locale;
  readingMinutes: number;
  headings: Heading[];
};

type MdxModule = { default: ComponentType; metadata: PostMetadata };

const CONTENT_DIR = path.join(process.cwd(), "content", "posts");
const showDrafts = process.env.NODE_ENV !== "production";

async function listSlugs(locale: Locale): Promise<string[]> {
  try {
    const files = await fs.readdir(path.join(CONTENT_DIR, locale));
    return files.filter((f) => f.endsWith(".mdx")).map((f) => f.slice(0, -4));
  } catch {
    return [];
  }
}

async function importPost(locale: Locale, slug: string): Promise<MdxModule> {
  return import(`@/content/posts/${locale}/${slug}.mdx`);
}

/** Strips the MDX metadata export, imports, JSX and code so only prose is counted. */
function proseOf(source: string): string {
  return source
    .replace(/^export const metadata = \{[\s\S]*?^\}\s*$/m, "")
    .replace(/^(import|export) .*$/gm, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ");
}

function readingMinutes(source: string): number {
  const words = proseOf(source).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Plain text of a markdown heading, the way rehype-slug sees it. */
function headingText(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function extractHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let inFence = false;
  for (const line of source.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = headingText(match[2]);
    // Slug every heading, in order, so ids match rehype-slug's.
    const id = slugger.slug(text);
    const depth = match[1].length;
    if (depth === 2 || depth === 3) headings.push({ id, text, depth });
  }
  return headings;
}

async function loadPost(locale: Locale, slug: string): Promise<Post> {
  const [mod, source] = await Promise.all([
    importPost(locale, slug),
    fs.readFile(path.join(CONTENT_DIR, locale, `${slug}.mdx`), "utf8"),
  ]);
  return {
    ...mod.metadata,
    slug,
    locale,
    readingMinutes: readingMinutes(source),
    headings: extractHeadings(source),
  };
}

function byDateDesc(a: { date: string }, b: { date: string }): number {
  return parseDate(b.date).getTime() - parseDate(a.date).getTime();
}

/** Posts written in a language, newest first. Drafts are only shown in `next dev`. */
export async function getNativePosts(locale: Locale): Promise<Post[]> {
  const slugs = await listSlugs(locale);
  const posts = await Promise.all(slugs.map((slug) => loadPost(locale, slug)));
  return posts.filter((post) => showDrafts || !post.draft).sort(byDateDesc);
}

/**
 * Posts shown on a language's pages, newest first: its own posts, plus posts
 * written in another language that have no translation yet. Check
 * `post.locale !== locale` to tell those apart.
 */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const native = await getNativePosts(locale);
  const slugs = new Set(native.map((p) => p.slug));
  const untranslated: Post[] = [];
  for (const other of locales) {
    if (other === locale) continue;
    for (const post of await getNativePosts(other)) {
      if (slugs.has(post.slug)) continue;
      slugs.add(post.slug);
      untranslated.push(post);
    }
  }
  return [...native, ...untranslated].sort(byDateDesc);
}

/** A post for a language's page: its own version, or the original if it is not translated. */
export async function getPost(
  locale: Locale,
  slug: string,
): Promise<{ post: Post; Content: ComponentType } | null> {
  const post = (await getPosts(locale)).find((p) => p.slug === slug);
  if (!post) return null;
  const mod = await importPost(post.locale, slug);
  return { post, Content: mod.default };
}

/** Languages in which this slug is really written (translations, not fallbacks). */
export async function getPostLocales(slug: string): Promise<Locale[]> {
  const found = await Promise.all(
    locales.map(async (locale) =>
      (await getNativePosts(locale)).some((p) => p.slug === slug) ? locale : null,
    ),
  );
  return found.filter((l): l is Locale => l !== null);
}

/** Slugs that have a page in each language, used by the language switcher. */
export async function getSlugIndex(): Promise<Record<Locale, string[]>> {
  const entries = await Promise.all(
    locales.map(async (locale) => [
      locale,
      (await getPosts(locale)).map((p) => p.slug),
    ]),
  );
  return Object.fromEntries(entries) as Record<Locale, string[]>;
}
