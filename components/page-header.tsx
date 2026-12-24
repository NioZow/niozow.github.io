import { Prompt } from "./terminal";
import { Typed } from "./typed";

export function PageHeader({
  eyebrow,
  command,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  /** A shell command shown as a prompt above the title, such as `ls -l posts/`. */
  command?: string;
  title: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-border">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pt-24">
        {command && <Prompt command={command} className="animate-fade-up" />}
        {eyebrow && (
          <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        )}
        <h1 className="animate-fade-up mt-3 font-display text-5xl font-bold tracking-tight font-condensed text-fg [animation-delay:60ms] sm:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="animate-fade-up mt-5 max-w-2xl text-lg text-fg-muted [animation-delay:120ms]">{description}</p>
        )}
        {children}
      </div>
    </div>
  );
}

export function SectionTitle({
  children,
  action,
  command,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
  /** The shell command this section "runs", shown above the title. */
  command?: string;
}) {
  return (
    <div className="relative mb-8 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-b border-border pb-4">
      <div className="min-w-0">
        {command && (
          <code aria-hidden className="block font-mono text-xs text-fg-subtle">
            <span className="text-accent">$</span> <Typed text={command} delay={250} />
          </code>
        )}
        <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight font-condensed text-fg sm:text-4xl">
          {children}
          <span aria-hidden className="text-accent">.</span>
        </h2>
      </div>
      {action}
      {/* Accent segment over the hairline, drawn in as the section scrolls into view. */}
      <span aria-hidden className="draw-line absolute -bottom-px left-0 h-0.5 w-16 bg-accent" />
    </div>
  );
}
