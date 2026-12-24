import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDictionary, type Locale } from "@/i18n/config";
import { localePath } from "@/lib/site";
import type { TimelineEntry } from "@/content/portfolio";

function range(entry: TimelineEntry, present: string) {
  if (entry.end === undefined || entry.end === entry.start) return String(entry.start);
  return `${entry.start} — ${entry.end === null ? present : entry.end}`;
}

/**
 * Vertical timeline, grouped by start year, newest first. Within a year, entries keep
 * the order of the source list (Array.prototype.sort is stable).
 */
export function Timeline({ entries, locale }: { entries: TimelineEntry[]; locale: Locale }) {
  const t = getDictionary(locale);
  const sorted = [...entries].sort((a, b) => b.start - a.start);
  const groups = new Map<number, TimelineEntry[]>();
  for (const entry of sorted) {
    const list = groups.get(entry.start) ?? [];
    list.push(entry);
    groups.set(entry.start, list);
  }

  return (
    <ol className="relative">
      {/* The line */}
      <div
        aria-hidden
        className="absolute bottom-0 left-[11px] top-2 w-px bg-gradient-to-b from-accent via-border-strong to-transparent md:left-[calc(11rem+11px)]"
      />
      {[...groups.entries()].map(([year, items]) => (
        <li key={year} className="timeline-year-group relative grid grid-cols-[minmax(0,1fr)] gap-4 pb-14 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-0">
          <div className="pl-10 md:pl-0">
            <p
              className="timeline-year font-display text-6xl font-extrabold leading-none tracking-tighter md:sticky md:top-28 md:text-7xl"
              aria-hidden
            >
              {year}
            </p>
          </div>
          <ul className="space-y-6">
            {items.map((entry, i) => {
              const ongoing = entry.end === null;
              return (
                <li key={i} className="reveal relative pl-10 md:pl-12">
                  {/* Dot */}
                  <span
                    aria-hidden
                    className={`absolute left-0 top-6 grid size-[23px] place-items-center rounded-full border bg-bg ${
                      ongoing ? "border-accent" : "border-border-strong"
                    }`}
                  >
                    <span className={`size-2 rounded-full ${ongoing ? "animate-pulse bg-accent shadow-[0_0_12px_var(--accent)]" : "bg-fg-subtle"}`} />
                  </span>
                  <article className="group rounded-2xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
                    <p className="font-mono text-xs text-fg-subtle">{range(entry, t.projects.present)}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-fg">{entry.title[locale]}</h3>
                    {entry.place && <p className="mt-0.5 text-sm text-fg-muted">{entry.place}</p>}
                    <p className="mt-3 leading-relaxed text-fg-muted">{entry.description[locale]}</p>
                    {entry.link && (
                      <Link
                        href={localePath(locale, entry.link.path)}
                        className="group/link mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                      >
                        {entry.link.label[locale]}
                        <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
                      </Link>
                    )}
                  </article>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ol>
  );
}
