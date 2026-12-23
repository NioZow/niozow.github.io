import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { Providers } from "@/components/providers";
import { InlineScript } from "@/components/inline-script";
import { themeScript } from "@/lib/theme";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { fontVariables } from "@/lib/fonts";
import { getDictionary, isLocale, localeTags, locales } from "@/i18n/config";
import { site } from "@/lib/site";
import { ICONS, MASCOT } from "@/lib/assets";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s · ${site.name}` },
    description: t.meta.description,
    authors: [{ name: site.author }],
    icons: ICONS,
    openGraph: {
      siteName: site.name,
      locale: localeTags[lang].replace("-", "_"),
      type: "website",
      images: [{ url: MASCOT.og, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", creator: "@niozow", images: [MASCOT.og] },
    alternates: {
      types: { "application/rss+xml": [{ url: `/${lang}/feed.xml`, title: `${site.name} (${lang.toUpperCase()})` }] },
    },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={`${fontVariables} dark`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only z-50 rounded-full bg-accent-solid px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {t.nav.skipToContent}
          </a>
          <Header locale={lang} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer locale={lang} />
        </Providers>
      </body>
    </html>
  );
}
