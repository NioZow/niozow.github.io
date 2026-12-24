import Link from "next/link";
import { MASCOT } from "@/lib/assets";
import { site } from "@/lib/site";
import { MissingPath } from "./missing-path";
import { Typed } from "./typed";

/** Error pages are in English only, whatever the language of the page that failed. */
export const errorText = {
  notFound: {
    code: "404",
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
  },
  error: {
    code: "500",
    title: "Something went wrong",
    text: "This page crashed while loading. Trying again usually helps.",
    command: "./render-page",
    output: "zsh: segmentation fault (core dumped)  ./render-page",
  },
  back: "Back to home",
  retry: "Try again",
} as const;

const button =
  "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-all";

/**
 * The shared look of every error page: the code with Tux as its middle digit,
 * a failed shell command, then the message and actions.
 */
export function ErrorScreen({
  kind,
  onRetry,
  fullScreen = false,
}: {
  kind: "notFound" | "error";
  /** Shows a "Try again" button. */
  onRetry?: () => void;
  /** Fill the viewport (pages without the site's header and footer). */
  fullScreen?: boolean;
}) {
  const t = errorText[kind];
  const [first, , last] = t.code.split("");

  return (
    <main
      lang="en"
      className={`relative grid place-items-center overflow-hidden px-6 py-16 ${fullScreen ? "min-h-dvh" : "min-h-[70dvh]"}`}
    >
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0" />
      <div className="relative w-full max-w-xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">{site.name}</p>
        <p aria-hidden className="mt-4 font-mono text-sm text-fg-muted">
          {kind === "notFound" ? (
            <MissingPath />
          ) : (
            <>
              <span className="text-accent">$</span> <Typed text={errorText.error.command} delay={200} />
              <br />
              <span className="animate-fade-up inline-block text-fg-subtle [animation-delay:1000ms]">
                {errorText.error.output}
              </span>
            </>
          )}
        </p>
        <div aria-hidden className="mt-6 flex items-center justify-center gap-2 sm:gap-4">
          <span className="text-gradient font-display text-8xl font-extrabold tracking-tighter sm:text-9xl">{first}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOT.small}
            alt=""
            width={128}
            height={128}
            className="bob size-24 -rotate-6 rounded-full object-cover ring-2 ring-accent sm:size-32"
          />
          <span className="text-gradient font-display text-8xl font-extrabold tracking-tighter sm:text-9xl">{last}</span>
        </div>
        <section className="mt-10 rounded-2xl border border-border bg-bg-elevated/80 p-6 backdrop-blur">
          <h1 className="font-display text-2xl font-bold tracking-tight text-fg">
            <span className="sr-only">{t.code} — </span>
            {t.title}
          </h1>
          <p className="mt-2 text-sm text-fg-muted">{t.text}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className={`${button} bg-accent-solid text-white hover:brightness-110`}
              >
                {errorText.retry}
              </button>
            )}
            <Link
              href="/en/"
              className={`${button} ${
                onRetry
                  ? "border border-border bg-bg-elevated text-fg hover:border-border-strong"
                  : "bg-accent-solid text-white hover:brightness-110"
              }`}
            >
              {errorText.back}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
