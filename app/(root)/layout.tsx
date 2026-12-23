import type { Metadata } from "next";
import "../globals.css";
import { Providers } from "@/components/providers";
import { InlineScript } from "@/components/inline-script";
import { themeScript } from "@/lib/theme";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/site";
import { ICONS } from "@/lib/assets";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — Blog & Portfolio`,
  description: "Noah (NioZ) — blog & portfolio, in English and French.",
  icons: ICONS,
  alternates: {
    canonical: "/",
    languages: { "en-US": "/en/", "fr-FR": "/fr/", "x-default": "/" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fontVariables} dark`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-dvh antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
