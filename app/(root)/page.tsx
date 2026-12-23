import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LOCALE_STORAGE_KEY, defaultLocale, locales, localeNames } from "@/i18n/config";
import { site } from "@/lib/site";
import { InlineScript } from "@/components/inline-script";

// Runs before paint: saved choice, then browser languages, then the default.
const redirectScript = `(function(){try{
var l=${JSON.stringify(locales)},s=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});
if(l.indexOf(s)<0){s=null;var n=navigator.languages||[navigator.language];
for(var i=0;i<n.length&&!s;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(l.indexOf(c)>=0)s=c;}}
location.replace("/"+(s||${JSON.stringify(defaultLocale)})+"/");
}catch(e){}})();`;

export default function LanguageChooser() {
  return (
    <>
      <InlineScript html={redirectScript} />
      <main className="relative grid min-h-dvh place-items-center overflow-hidden px-6">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden className="bg-glow pointer-events-none absolute inset-0" />
        <div className="relative text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">{site.name}</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Choose a language · Choisir une langue
          </h1>
          <ul className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            {locales.map((locale) => (
              <li key={locale}>
                <Link
                  href={`/${locale}/`}
                  hrefLang={locale}
                  lang={locale}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-bg-elevated px-6 py-3 font-medium text-fg transition-colors hover:border-accent sm:w-auto"
                >
                  {localeNames[locale]}
                  <ArrowRight aria-hidden className="size-4 text-accent transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
