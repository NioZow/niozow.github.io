import Link from "next/link";
import { getDictionary, type Locale } from "@/i18n/config";
import { localePath, site } from "@/lib/site";
import { getSlugIndex } from "@/lib/posts";
import { MASCOT } from "@/lib/assets";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link
      href={localePath(locale)}
      className="group inline-flex items-center gap-2.5 tracking-tight text-fg"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={MASCOT.small}
        alt=""
        width={32}
        height={32}
        className="size-8 rounded-full object-cover ring-1 ring-border transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
      />
      <span className="font-display text-lg font-bold">
        {site.name}
        <span className="text-accent">.</span>
      </span>
    </Link>
  );
}

export async function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const slugIndex = await getSlugIndex();
  const items = [
    { href: localePath(locale, "blog"), label: t.nav.blog },
    { href: localePath(locale, "projects"), label: t.nav.projects },
    { href: localePath(locale, "about"), label: t.nav.about },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/75 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo locale={locale} />
        <div className="hidden md:block">
          <NavLinks items={items} label={t.nav.mainNav} />
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher
            locale={locale}
            slugIndex={slugIndex}
            label={t.language.label}
          />
          <ThemeToggle labels={t.theme} />
        </div>
      </div>
      {/* Small screens: navigation on its own scrollable row. */}
      <div className="-mt-1 overflow-x-auto px-2 pb-2 md:hidden">
        <NavLinks items={items} label={t.nav.mainNav} />
      </div>
    </header>
  );
}
