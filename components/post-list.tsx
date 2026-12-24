import Link from "next/link";
import { ArrowUpRight, Languages } from "lucide-react";
import { getDictionary, type Locale } from "@/i18n/config";
import { entryKey, type BlogEntry } from "@/lib/entries";
import { formatDate } from "@/lib/format";
import { localePath } from "@/lib/site";
import { CopyLinkIcon } from "./share";

const rowClass =
  "group relative -mx-4 grid grid-cols-[minmax(0,1fr)] gap-2 rounded-2xl px-4 py-6 transition-colors hover:bg-surface sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:gap-6";

function Badge({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <span
      title={title}
      className="ml-2 inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 align-middle font-mono text-[10px] font-medium uppercase tracking-wide text-fg-subtle"
    >
      {children}
    </span>
  );
}

export function PostRow({ entry, locale }: { entry: BlogEntry; locale: Locale }) {
  const t = getDictionary(locale);
  const untranslated = !entry.external && entry.locale !== locale;

  const body = (
    <>
      <div className="flex gap-3 pt-1 font-mono text-xs text-fg-subtle sm:flex-col sm:gap-1">
        {/* ls -l style: an external post is a symlink to where it lives. */}
        <span aria-hidden className="opacity-60">
          {entry.external ? "lrwxrwxrwx" : "-rw-r--r--"}
        </span>
        <time dateTime={entry.date}>{formatDate(entry.date, locale, "short")}</time>
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
          <span lang={untranslated ? entry.locale : undefined}>{entry.title}</span>
          {!entry.external && entry.draft && <Badge>draft</Badge>}
          {untranslated && (
            <Badge title={t.posts.untranslatedTitle}>
              <Languages aria-hidden className="size-3" />
              {t.posts.originalLanguage}
            </Badge>
          )}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-fg-muted" lang={untranslated ? entry.locale : undefined}>
          {entry.description}
        </p>
        {/* Right padding leaves room for the copy-link button, which sits outside the link. */}
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 pr-10 font-mono text-xs text-fg-subtle">
          {entry.external ? (
            <span className="inline-flex items-center gap-1.5 text-accent">
              {t.posts.externalOn} {entry.publisher}
              {entry.emoji && (
                <span aria-hidden className="font-sans text-sm leading-none">
                  {entry.emoji}
                </span>
              )}
            </span>
          ) : (
            <span>
              {entry.readingMinutes} {t.posts.minRead}
            </span>
          )}
          {entry.tags?.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </p>
      </div>
      <ArrowUpRight
        aria-hidden
        className="hidden size-5 text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
      />
    </>
  );

  const href = entry.external ? entry.url : localePath(locale, `posts/${entry.slug}`);
  const labels = { copyLink: t.posts.copyLink, linkCopied: t.posts.linkCopied, share: t.posts.share };

  return (
    <li className="reveal relative">
      {entry.external ? (
        <a href={href} className={rowClass}>
          {body}
        </a>
      ) : (
        <Link href={href} className={rowClass}>
          {body}
        </Link>
      )}
      <CopyLinkIcon url={href} labels={labels} className="absolute bottom-5 right-0 sm:-right-1.5" />
    </li>
  );
}

export function PostList({ entries, locale }: { entries: BlogEntry[]; locale: Locale }) {
  return (
    <ul className="divide-y divide-border">
      {entries.map((entry) => (
        <PostRow key={entryKey(entry)} entry={entry} locale={locale} />
      ))}
    </ul>
  );
}
