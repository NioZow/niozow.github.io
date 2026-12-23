"use client";

import "./globals.css";
import { Providers } from "@/components/providers";
import { ErrorScreen, errorText } from "@/components/error-screen";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/site";

// Replaces the root layout when it fails itself, so it brings its own <html> and <body>.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className={`${fontVariables} dark`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <title>{`${errorText.error.code} — ${errorText.error.title} · ${site.title}`}</title>
      </head>
      <body className="min-h-dvh antialiased">
        {/* Only ever rendered in the browser, where Providers re-applies the saved theme. */}
        <Providers>
          <ErrorScreen kind="error" onRetry={retry} fullScreen />
        </Providers>
      </body>
    </html>
  );
}
