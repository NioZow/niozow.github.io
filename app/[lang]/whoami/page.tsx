import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaXTwitter } from "react-icons/fa6";
import { getDictionary, isLocale, locales } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { site } from "@/lib/site";
import { getPosts } from "@/lib/posts";
import { projects, timeline } from "@/content/portfolio";
import { PageHeader, SectionTitle } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { Timeline } from "@/components/timeline";
import { Fastfetch, IdSession } from "@/components/terminal";
import { Interests } from "@/components/interests";
import { interests } from "@/content/whoami";

export async function generateMetadata({ params }: PageProps<"/[lang]/whoami">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return { title: t.whoami.title, description: t.whoami.description, alternates: alternates(lang, "whoami", locales) };
}

export default async function WhoamiPage({ params }: PageProps<"/[lang]/whoami">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const postCount = (await getPosts(lang)).length;

  const firstYear = Math.min(...timeline.map((e) => e.start), ...projects.map((p) => p.year));
  const stats = [
    {
      label: t.whoami.inInfosec,
      value: new Date().getUTCFullYear() - firstYear + 1,
      unit: t.whoami.years,
      note: t.whoami.startedAt,
    },
    { label: t.projects.projectsShipped, value: projects.length, unit: "+" },
  ];
  const sortedProjects = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.year - a.year);

  const links = [
    { href: site.socials.github, label: "GitHub", handle: "@niozow", Icon: FaGithub },
    { href: site.socials.twitter, label: "X (Twitter)", handle: "@niozow", Icon: FaXTwitter },
    { href: site.socials.email, label: "Email", handle: site.socials.email.replace("mailto:", ""), Icon: Mail },
  ];

  return (
    <>
      <PageHeader command="whoami" title={
          <>
            {site.author}{" "}
            <span className="align-middle font-mono text-[0.4em] font-normal tracking-normal text-fg-subtle">{t.whoami.aka}</span>{" "}
            {site.name}
            <span className="text-accent">.</span>
          </>
        } description={t.whoami.intro}>
        <div className="animate-fade-up mt-8 space-y-1 [animation-delay:160ms]">
          {/* `id` types after `whoami`, then its output appears. */}
          <IdSession delay={800} />
        </div>
        <dl className="animate-fade-up mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border [animation-delay:220ms]">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col bg-bg-elevated/90 px-4 py-5 backdrop-blur sm:px-6">
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle">{s.label}</dt>
              <dd className="mt-2 flex items-baseline gap-2 font-mono text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {s.value}
                <span className={s.unit === "+" ? "-ml-2 text-accent" : "font-display text-lg font-medium tracking-normal text-accent sm:text-xl"}>
                  {s.unit}
                </span>
              </dd>
              {s.note && (
                <dd className="mt-2 flex items-center gap-2 text-sm text-fg-muted">
                  <span aria-hidden className="h-px w-4 bg-accent" />
                  {s.note}
                </dd>
              )}
            </div>
          ))}
        </dl>
      </PageHeader>

      <section className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0">
          <SectionTitle command="fastfetch">{t.whoami.setup}</SectionTitle>
          <Fastfetch locale={lang} postCount={postCount} uptimeLabel={t.whoami.years} />
        </div>
        <aside id="contact">
          <SectionTitle command={`finger ${site.author.toLowerCase()}`}>{t.whoami.contact}</SectionTitle>
          <p className="mb-6 text-fg-muted">{t.whoami.contactText}</p>
          <ul className="space-y-3">
            {links.map(({ href, label, handle, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-bg-elevated p-4 transition-all hover:-translate-y-0.5 hover:border-border-strong"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-surface text-fg-muted transition-colors group-hover:text-accent">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-fg">{label}</span>
                    <span className="block truncate font-mono text-xs text-fg-subtle">{handle}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-4 text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionTitle command="cat ~/.interests">{t.whoami.interests}</SectionTitle>
        <Interests items={interests} locale={lang} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionTitle command="ls ~/projects">{t.projects.featured}</SectionTitle>
        <p className="-mt-4 mb-8 text-fg-muted">{t.projects.publicNote}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} locale={lang} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionTitle command="history">{t.projects.timeline}</SectionTitle>
        <Timeline entries={timeline} locale={lang} />
      </section>
    </>
  );
}
