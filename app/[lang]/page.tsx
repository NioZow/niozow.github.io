import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getDictionary, isLocale, locales } from "@/i18n/config";
import { getEntries } from "@/lib/entries";
import { localePath, site } from "@/lib/site";
import { alternates } from "@/lib/seo";
import { projects } from "@/content/portfolio";
import { PostList } from "@/components/post-list";
import { ProjectCard } from "@/components/project-card";
import { SectionTitle } from "@/components/page-header";
import { SocialLinks } from "@/components/footer";
import { MorphName } from "@/components/morph-name";
import { Mascot } from "@/components/mascot";
import { Fastfetch, IdSession } from "@/components/terminal";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { alternates: alternates(lang, "", locales) };
}

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-accent">
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const entries = await getEntries(lang);
  const posts = entries.slice(0, 4);
  const postCount = entries.filter((e) => !e.external).length;
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden className="bg-glow pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:pb-28">
          <div>
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated/70 px-3 py-1 font-mono text-xs text-fg-muted backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {t.home.eyebrow}
            </p>
            <h1 className="mt-8">
              <span className="animate-fade-up block font-display text-2xl font-medium tracking-tight text-fg-muted [animation-delay:60ms] sm:text-3xl">
                {t.home.greeting}
              </span>
              <MorphName
                text={site.name}
                className="mt-1 block font-display text-[clamp(5rem,20vw,11rem)] leading-[0.9] tracking-[-0.04em] text-fg [&>.morph-letter:last-child]:text-accent"
              />
            </h1>
            <p className="animate-fade-up mt-8 max-w-xl text-lg leading-relaxed text-fg-muted [animation-delay:300ms] sm:text-xl">
              {t.home.tagline}
            </p>
            <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-3 [animation-delay:380ms]">
              <Link
                href={localePath(lang, "posts")}
                className="group inline-flex items-center gap-2 rounded-full bg-accent-solid px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_30px_-8px_var(--glow)] transition-all hover:brightness-110"
              >
                {t.home.ctaPosts}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={localePath(lang, "whoami")}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-5 py-2.5 font-mono text-sm font-medium text-fg transition-colors hover:border-border-strong"
              >
                <span className="text-accent">$</span> whoami
              </Link>
              <SocialLinks className="ml-1" />
            </div>
          </div>
          <div className="animate-fade-up mx-auto w-64 [animation-delay:200ms] sm:w-80 lg:w-full">
            <Mascot alt={t.home.mascotAlt} />
          </div>
        </div>
      </section>

      {/* Latest posts */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionTitle command="ls -t ~/posts | head -4" action={<MoreLink href={localePath(lang, "posts")}>{t.home.allPosts}</MoreLink>}>
          {t.home.latestPosts}
        </SectionTitle>
        {posts.length ? <PostList entries={posts} locale={lang} /> : <p className="text-fg-muted">{t.posts.empty}</p>}
      </section>

      {/* Quick whoami */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionTitle command="whoami" action={<MoreLink href={localePath(lang, "whoami")}>{t.home.moreAboutMe}</MoreLink>}>
          {t.home.whoami}
        </SectionTitle>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-fg-muted">{t.whoami.intro}</p>
            <IdSession />
          </div>
          <Fastfetch locale={lang} postCount={postCount} uptimeLabel={t.whoami.years} />
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionTitle command="ls ~/projects" action={<MoreLink href={localePath(lang, "whoami")}>{t.home.moreAboutMe}</MoreLink>}>
          {t.home.featuredProjects}
        </SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} locale={lang} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
