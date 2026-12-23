import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { projects, timeline } from "@/content/portfolio";
import { PageHeader, SectionTitle } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { Timeline } from "@/components/timeline";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return { title: t.projects.title, description: t.projects.description, alternates: alternates(lang, "projects", locales) };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  const firstYear = Math.min(...timeline.map((e) => e.start), ...projects.map((p) => p.year));
  const stats = [
    { value: new Date().getUTCFullYear() - firstYear + 1, label: t.projects.yearsActive },
    { value: projects.length, label: t.projects.projectsShipped },
    {
      value: new Set([...projects.flatMap((p) => p.tags), ...timeline.flatMap((e) => e.tags ?? [])]).size,
      label: t.projects.technologies,
    },
  ];
  const sortedProjects = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.year - a.year);

  return (
    <>
      <PageHeader eyebrow={`${firstYear} — ${t.projects.present}`} title={t.projects.title} description={t.projects.description}>
        <dl className="animate-fade-up mt-12 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border [animation-delay:180ms]">
          {stats.map((s) => (
            <div key={s.label} className="bg-bg-elevated/90 px-4 py-5 backdrop-blur sm:px-6">
              <dt className="text-xs text-fg-subtle sm:text-sm">{s.label}</dt>
              <dd className="mt-1 font-mono text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {s.value}
                <span className="text-accent">+</span>
              </dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionTitle>{t.projects.featured}</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} locale={lang} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionTitle>{t.projects.timeline}</SectionTitle>
        <Timeline entries={timeline} locale={lang} />
      </section>
    </>
  );
}
