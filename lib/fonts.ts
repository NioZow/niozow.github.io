import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

// Fonts come from npm packages, not from Google Fonts at build time, so the
// build works offline (including the sandboxed `nix build`).

/** Display face for titles and headings: variable weight (200–800) and width (75–100). */
export const bricolage = localFont({
  src: "../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

/** Body text (`--font-geist-sans`) and code (`--font-geist-mono`). */
export const geistSans = GeistSans;
export const geistMono = GeistMono;

export const fontVariables = `${bricolage.variable} ${geistSans.variable} ${geistMono.variable}`;
