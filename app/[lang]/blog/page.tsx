import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Rss } from "lucide-react";
import { getDictionary, isLocale, locales } from "@/i18n/config";
import { getEntries, type BlogEntry } from "@/lib/entries";
import { alternates } from "@/lib/seo";
import { parseDate } from "@/lib/format";
import { PageHeader } from "@/components/page-header";
import { PostList } from "@/components/post-list";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return { title: t.blog.title, description: t.blog.description, alternates: alternates(lang, "blog", locales) };
}

export default async function BlogIndex({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const posts = await getEntries(lang);

  const byYear = new Map<number, BlogEntry[]>();
  for (const post of posts) {
    const year = parseDate(post.date).getUTCFullYear();
    byYear.set(year, [...(byYear.get(year) ?? []), post]);
  }

  return (
    <>
      <PageHeader eyebrow={`${posts.length} ${t.blog.posts}`} title={t.blog.title} description={t.blog.description}>
        <a
          href={`/${lang}/feed.xml`}
          className="animate-fade-up mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-4 py-2 text-sm text-fg-muted transition-colors [animation-delay:180ms] hover:border-border-strong hover:text-fg"
        >
          <Rss aria-hidden className="size-4 text-accent" />
          {t.blog.rss}
        </a>
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {posts.length === 0 && <p className="text-fg-muted">{t.blog.empty}</p>}
        {[...byYear.entries()].map(([year, list]) => (
          <section key={year} className="grid gap-2 border-b border-border py-8 last:border-0 md:grid-cols-[8rem_1fr]">
            <h2 className="pt-6 font-mono text-sm text-fg-subtle md:sticky md:top-24 md:self-start">{year}</h2>
            <PostList entries={list} locale={lang} />
          </section>
        ))}
      </div>
    </>
  );
}
