import { Rss } from "lucide-react";
import { FaGithub, FaXTwitter } from "react-icons/fa6";
import { Mail } from "lucide-react";
import { getDictionary, type Locale } from "@/i18n/config";
import { site } from "@/lib/site";

export function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { href: site.socials.github, label: "GitHub", Icon: FaGithub },
    { href: site.socials.twitter, label: "X (Twitter)", Icon: FaXTwitter },
    { href: site.socials.email, label: "Email", Icon: Mail },
  ];
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            className="grid size-9 place-items-center rounded-full text-fg-muted transition-colors hover:bg-surface hover:text-accent"
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <Icon aria-hidden className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const year = new Date().getUTCFullYear();
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {site.author} · {site.name}. {t.footer.rights}
        </p>
        <div className="flex items-center gap-1">
          <SocialLinks />
          <a
            href={`/${locale}/feed.xml`}
            aria-label={t.posts.rss}
            title={t.posts.rss}
            className="grid size-9 place-items-center rounded-full text-fg-muted transition-colors hover:bg-surface hover:text-accent"
          >
            <Rss aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
