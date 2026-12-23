import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { InlineScript } from "@/components/inline-script";
import { ErrorScreen, errorText } from "@/components/error-screen";
import { themeScript } from "@/lib/theme";
import { fontVariables } from "@/lib/fonts";
import { ICONS } from "@/lib/assets";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  icons: ICONS,
  title: `404 — ${errorText.notFound.title} · ${site.title}`,
};

// Unmatched URLs on GitHub Pages are served this page as out/404.html.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontVariables} dark`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-dvh antialiased">
        <Providers>
          <ErrorScreen kind="notFound" fullScreen />
        </Providers>
      </body>
    </html>
  );
}
