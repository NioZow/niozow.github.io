import Link from "next/link";
import { ArrowUpRight, Languages } from "lucide-react";
import { getDictionary, type Locale } from "@/i18n/config";
import { entryKey, type BlogEntry } from "@/lib/entries";
import { formatDate } from "@/lib/format";
import { localePath } from "@/lib/site";

const rowClass =
  "group relative -mx-4 grid gap-2 rounded-2xl px-4 py-6 transition-colors hover:bg-surface sm:grid-cols-[9rem_1fr_auto] sm:gap-6";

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
      <time dateTime={entry.date} className="pt-1 font-mono text-xs text-fg-subtle">
        {formatDate(entry.date, locale, "short")}
      </time>
      <div className="min-w-0">
        <h3 className="font-display text-xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
          <span lang={untranslated ? entry.locale : undefined}>{entry.title}</span>
          {!entry.external && entry.draft && <Badge>draft</Badge>}
          {untranslated && (
            <Badge title={t.blog.untranslatedTitle}>
              <Languages aria-hidden className="size-3" />
              {t.blog.originalLanguage}
            </Badge>
          )}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-fg-muted" lang={untranslated ? entry.locale : undefined}>
          {entry.description}
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
          {entry.external ? (
            <span className="inline-flex items-center gap-1.5 text-accent">
              {t.blog.externalOn} {entry.publisher}
              {entry.emoji && (
                <span aria-hidden className="font-sans text-sm leading-none">
                  {entry.emoji}
                </span>
              )}
            </span>
          ) : (
            <span>
              {entry.readingMinutes} {t.blog.minRead}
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

  return (
    <li className="reveal">
      {entry.external ? (
        <a href={entry.url} className={rowClass}>
          {body}
        </a>
      ) : (
        <Link href={localePath(locale, `blog/${entry.slug}`)} className={rowClass}>
          {body}
        </Link>
      )}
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
