import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getDictionary, type Locale } from "@/i18n/config";
import type { Project } from "@/content/portfolio";

export function ProjectCard({ project, locale, index }: { project: Project; locale: Locale; index: number }) {
  const t = getDictionary(locale);
  const { live, source } = project.links ?? {};

  return (
    <article className="reveal group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-border-strong">
      {/* Glow that appears on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-3/4 -translate-x-1/2 rounded-full bg-[var(--glow)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="relative flex items-center justify-between font-mono text-xs text-fg-subtle">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className="rounded-full border border-border px-2.5 py-0.5">{project.year}</span>
      </div>

      <h3 className="relative mt-8 font-display text-2xl font-semibold tracking-tight text-fg">{project.name}</h3>
      <p className="relative mt-2 flex-1 text-[15px] leading-relaxed text-fg-muted">{project.summary[locale]}</p>

      <ul className="relative mt-6 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-md bg-surface px-2 py-1 font-mono text-[11px] text-fg-muted">
            {tag}
          </li>
        ))}
      </ul>

      {(live || source) && (
        <div className="relative mt-6 flex items-center gap-4 border-t border-border pt-4 text-sm">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-fg transition-colors hover:text-accent"
            >
              {t.projects.links.live}
              <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          )}
          {source && (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-accent"
            >
              <FaGithub aria-hidden className="size-3.5" />
              {t.projects.links.source}
            </a>
          )}
        </div>
      )}
    </article>
  );
}
