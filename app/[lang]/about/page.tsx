import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaXTwitter } from "react-icons/fa6";
import { getDictionary, isLocale, locales } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHeader, SectionTitle } from "@/components/page-header";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return { title: t.about.title, description: t.about.description, alternates: alternates(lang, "about", locales) };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  const links = [
    { href: site.socials.github, label: "GitHub", handle: "@niozow", Icon: FaGithub },
    { href: site.socials.twitter, label: "X (Twitter)", handle: "@niozow", Icon: FaXTwitter },
    { href: site.socials.email, label: "Email", handle: site.socials.email.replace("mailto:", ""), Icon: Mail },
  ];

  return (
    <>
      <PageHeader eyebrow={`${site.author} · ${site.name}`} title={t.about.title} description={t.about.description} />
      <div className="mx-auto grid max-w-6xl gap-16 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="prose">
          <p>{t.about.intro}</p>
          <h2 id="contact">{t.about.contact}</h2>
          <p>{t.about.contactText}</p>
        </div>
        <aside>
          <SectionTitle>{t.about.elsewhere}</SectionTitle>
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
      </div>
    </>
  );
}
