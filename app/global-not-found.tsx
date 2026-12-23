import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Providers } from "@/components/providers";
import { InlineScript } from "@/components/inline-script";
import { themeScript } from "@/lib/theme";
import { fontVariables } from "@/lib/fonts";
import { en } from "@/i18n/en";
import { fr } from "@/i18n/fr";
import { site } from "@/lib/site";
import { ICONS, MASCOT } from "@/lib/assets";

export const metadata: Metadata = {
  icons: ICONS,
  title: `404 — ${en.notFound.title} · ${fr.notFound.title}`,
};

// Unmatched URLs on GitHub Pages are served this page as out/404.html.
export default function GlobalNotFound() {
  const versions = [
    { lang: "en", t: en.notFound },
    { lang: "fr", t: fr.notFound },
  ];
  return (
    <html lang="en" className={`${fontVariables} dark`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-dvh antialiased">
        <Providers>
          <main className="relative grid min-h-dvh place-items-center overflow-hidden px-6 py-16">
            <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
            <div aria-hidden className="bg-glow pointer-events-none absolute inset-0" />
            <div className="relative w-full max-w-2xl text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">{site.name}</p>
              <div className="mt-6 flex items-center justify-center gap-2 sm:gap-4">
                <span aria-hidden className="text-gradient font-display text-8xl font-extrabold tracking-tighter sm:text-9xl">4</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MASCOT.small} alt="" width={128} height={128} className="bob size-24 -rotate-6 rounded-full object-cover ring-2 ring-accent sm:size-32" />
                <span aria-hidden className="text-gradient font-display text-8xl font-extrabold tracking-tighter sm:text-9xl">4</span>
              </div>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-6">
                {versions.map(({ lang, t }) => (
                  <section key={lang} lang={lang} className="rounded-2xl border border-border bg-bg-elevated/80 p-6 backdrop-blur">
                    <h1 className="font-display text-2xl font-bold tracking-tight text-fg">{t.title}</h1>
                    <p className="mt-2 text-sm text-fg-muted">{t.text}</p>
                    <Link
                      href={`/${lang}/`}
                      className="mt-5 inline-flex items-center rounded-full bg-accent-solid px-4 py-2 text-sm font-medium text-white transition-all hover:brightness-110"
                    >
                      {t.back}
                    </Link>
                  </section>
                ))}
              </div>
            </div>
          </main>
        </Providers>
      </body>
    </html>
  );
}
