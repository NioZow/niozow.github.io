import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Languages } from "lucide-react";
import { getDictionary, isLocale, otherLocale, type Locale } from "@/i18n/config";
import { getPost, getPostLocales, getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { alternates } from "@/lib/seo";
import { localePath, site } from "@/lib/site";
import { MASCOT } from "@/lib/assets";
import { TableOfContents } from "@/components/toc";
import { CopyLabelsProvider } from "@/components/mdx/copy-labels";
import { ShareButtons } from "@/components/share";

export const dynamicParams = false;

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) return [];
  return (await getPosts(params.lang)).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/posts/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const result = await getPost(lang, slug);
  if (!result) return {};
  const { post } = result;
  const available = await getPostLocales(slug);
  // An untranslated post shown in another language points search engines at the original.
  const seo = alternates(post.locale, `posts/${slug}`, available);
  return {
    title: post.title,
    description: post.description,
    alternates: seo,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.author],
      tags: post.tags,
      url: localePath(lang, `posts/${slug}`),
      images: [{ url: MASCOT.og, width: 1200, height: 630, alt: site.name }],
    },
  };
}

function Meta({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5">{children}</span>;
}

export default async function PostPage({ params }: PageProps<"/[lang]/posts/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const result = await getPost(lang, slug);
  if (!result) notFound();
  const { post, Content } = result;
  const t = getDictionary(lang);

  const posts = await getPosts(lang);
  const index = posts.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? posts[index - 1] : null;
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : null;

  const other: Locale = otherLocale(lang);
  const untranslated = post.locale !== lang;
  const translated = !untranslated && (await getPostLocales(slug)).includes(other);
  const contentLang = untranslated ? post.locale : undefined;
  const url = localePath(lang, `posts/${slug}`);
  const shareLabels = { copyLink: t.posts.copyLink, linkCopied: t.posts.linkCopied, share: t.posts.share };

  return (
    <>
      <div aria-hidden className="reading-progress fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent" />

      <article>
        <header className="relative overflow-hidden border-b border-border">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
          <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-20">
            <Link
              href={localePath(lang, "posts")}
              className="group inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" />
              {t.posts.backToPosts}
            </Link>

            {post.tags && post.tags.length > 0 && (
              <ul className="animate-fade-up mt-10 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
                    #{tag}
                  </li>
                ))}
              </ul>
            )}

            <h1 lang={contentLang} className="blur-on-scroll mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight font-condensed text-fg text-balance sm:text-6xl">
              {/* Each word comes into focus in turn (see .blur-word in globals.css). */}
              {post.title.split(" ").map((word, i, words) => (
                <span key={i}>
                  <span className="blur-word" style={{ "--i": i } as React.CSSProperties}>
                    {word}
                  </span>
                  {i < words.length - 1 && " "}
                </span>
              ))}
            </h1>
            <p lang={contentLang} className="animate-fade-up mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted text-pretty [animation-delay:120ms] sm:text-xl">
              {post.description}
            </p>

            <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-fg-muted [animation-delay:180ms]">
              <Meta>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MASCOT.small} alt="" width={32} height={32} className="size-8 rounded-full object-cover ring-1 ring-border" />
                <span className="font-medium text-fg">
                  {site.author} <span className="text-fg-subtle">· {site.name}</span>
                </span>
              </Meta>
              <Meta>
                <span className="sr-only">{t.posts.publishedOn}</span>
                <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              </Meta>
              <Meta>
                <Clock aria-hidden className="size-4" />
                {post.readingMinutes} {t.posts.minRead}
              </Meta>
              {translated && (
                <Link
                  href={localePath(other, `posts/${slug}`)}
                  hrefLang={other}
                  className="inline-flex items-center gap-1.5 text-accent hover:underline"
                >
                  <Languages aria-hidden className="size-4" />
                  {t.posts.readIn}
                </Link>
              )}
              <ShareButtons url={url} title={post.title} labels={shareLabels} className="sm:ml-auto" />
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div className="min-w-0">
            {untranslated && (
              // Same font size as .prose so 70ch lines up with the article's width.
              <div className="mx-auto max-w-[70ch] text-[1.0625rem] md:text-lg lg:mx-0">
              <aside className="mb-10 flex gap-3 rounded-2xl border border-accent/30 bg-accent-soft px-5 py-4 text-sm leading-relaxed">
                <Languages aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold text-fg">{t.posts.untranslatedTitle}</p>
                  <p className="mt-1 text-fg-muted">{t.posts.untranslatedNotice}</p>
                </div>
              </aside>
              </div>
            )}
            <div className="prose mx-auto w-full lg:mx-0" lang={contentLang}>
              <CopyLabelsProvider labels={{ copy: t.posts.copy, copied: t.posts.copied }}>
                <Content />
              </CopyLabelsProvider>
            </div>
            <div className="mx-auto mt-14 flex max-w-[70ch] flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-[1.0625rem] md:text-lg lg:mx-0">
              <p className="font-display text-lg font-semibold tracking-tight text-fg">{t.posts.sharePrompt}</p>
              <ShareButtons url={url} title={post.title} labels={shareLabels} />
            </div>
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <TableOfContents headings={post.headings} title={t.posts.onThisPage} />
            </div>
          </aside>
        </div>
      </article>

      {(newer || older) && (
        <nav aria-label={`${t.posts.previous} / ${t.posts.next}`} className="mx-auto mt-6 grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6">
          {older ? (
            <Link href={localePath(lang, `posts/${older.slug}`)} className="group rounded-2xl border border-border bg-bg-elevated p-5 transition-colors hover:border-border-strong">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-subtle">
                <ArrowLeft aria-hidden className="size-3.5" /> {t.posts.previous}
              </span>
              <span className="mt-2 block font-semibold text-fg transition-colors group-hover:text-accent">{older.title}</span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {newer && (
            <Link href={localePath(lang, `posts/${newer.slug}`)} className="group rounded-2xl border border-border bg-bg-elevated p-5 text-right transition-colors hover:border-border-strong">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-subtle">
                {t.posts.next} <ArrowRight aria-hidden className="size-3.5" />
              </span>
              <span className="mt-2 block font-semibold text-fg transition-colors group-hover:text-accent">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
