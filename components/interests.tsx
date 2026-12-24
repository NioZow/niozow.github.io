import type { Locale } from "@/i18n/config";
import type { Interest } from "@/content/whoami";

/** One card per interest: icon, title, a paragraph or more, and tags. */
export function Interests({ items, locale }: { items: Interest[]; locale: Locale }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map(({ icon: Icon, title, description, tags }, i) => (
        <article
          key={title.en}
          className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated p-6 shadow-card transition-colors duration-300 hover:border-border-strong sm:p-8"
        >
          {/* Red edge that lights up on hover */}
          <span
            aria-hidden
            className="absolute inset-y-6 left-0 w-0.5 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100"
          />
          <div className="flex items-center gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <Icon aria-hidden className="size-5" />
            </span>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-fg">{title[locale]}</h3>
            <span aria-hidden className="ml-auto font-mono text-xs text-fg-subtle">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="mt-5 flex-1 space-y-3 text-[15px] leading-relaxed text-fg-muted">
            {description[locale].split(/\n\s*\n/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {tags?.length ? (
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <li key={tag} className="rounded-md bg-surface px-2 py-1 font-mono text-[11px] text-fg-muted">
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}
